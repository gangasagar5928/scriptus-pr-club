use hmac::{Hmac, Mac};
use percent_encoding::percent_decode_str;
use sha2::Sha256;
use std::time::{SystemTime, UNIX_EPOCH};
use subtle::ConstantTimeEq;

type HmacSha256 = Hmac<Sha256>;

pub const SESSION_COOKIE_NAME: &str = "scriptus_admin_token";
pub const SESSION_MAX_AGE_SECS: u64 = 7 * 24 * 60 * 60;

#[must_use]
pub fn secret_key() -> String {
    std::env::var("ADMIN_SECRET_KEY")
        .unwrap_or_else(|_| "scriptus_super_secret_master_key_2026".to_owned())
}

#[must_use]
pub fn admin_email() -> String {
    std::env::var("ADMIN_EMAIL").unwrap_or_else(|_| "Scriptus.gcet@gmail.com".to_owned())
}

#[must_use]
pub fn admin_password() -> String {
    std::env::var("ADMIN_PASSWORD").unwrap_or_else(|_| "scriptus2026".to_owned())
}

#[must_use]
pub fn epoch_millis_now() -> i64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| i64::try_from(d.as_millis()).unwrap_or(i64::MAX))
        .unwrap_or(0)
}

#[must_use]
pub fn check_admin_credentials(email: &str, pass: &str) -> bool {
    check_admin_credentials_with(email, pass, &admin_email(), &admin_password())
}

#[must_use]
pub fn check_admin_credentials_with(
    email: &str,
    pass: &str,
    configured_email: &str,
    configured_pass: &str,
) -> bool {
    let normalized = email.trim().to_lowercase();
    let email_allowed = normalized == "scriptus.gcet@gmail.com"
        || normalized == "admin@scriptus.org"
        || normalized == configured_email.to_lowercase();
    let pass_matches: bool = pass.as_bytes().ct_eq(configured_pass.as_bytes()).into();
    email_allowed && pass_matches
}

#[must_use]
pub fn create_session_token(email: &str) -> String {
    create_session_token_at(email, epoch_millis_now(), &secret_key())
}

#[must_use]
pub fn create_session_token_at(email: &str, timestamp_ms: i64, secret: &str) -> String {
    let payload = format!("{email}:{timestamp_ms}");
    let signature = sign_hmac_hex(&payload, secret);
    format!("{payload}:{signature}")
}

#[must_use]
pub fn verify_session_token(token: Option<&str>) -> bool {
    verify_session_token_at(token, epoch_millis_now(), &secret_key())
}

#[must_use]
pub fn verify_session_token_at(token: Option<&str>, now_ms: i64, secret: &str) -> bool {
    let Some(token_raw) = token else {
        return false;
    };
    if token_raw.is_empty() {
        return false;
    }
    let Ok(decoded) = percent_decode_str(token_raw).decode_utf8() else {
        return false;
    };
    let parts: Vec<&str> = decoded.split(':').collect();
    if parts.len() != 3 {
        return false;
    }
    let (email, timestamp_str, signature) = (parts[0], parts[1], parts[2]);
    let Ok(timestamp) = timestamp_str.trim().parse::<i64>() else {
        return false;
    };
    let max_age_ms = i64::try_from(SESSION_MAX_AGE_SECS * 1000).unwrap_or(i64::MAX);
    if now_ms.saturating_sub(timestamp) > max_age_ms {
        return false;
    }
    let payload = format!("{email}:{timestamp_str}");
    let expected = sign_hmac_hex(&payload, secret);
    signature.as_bytes().ct_eq(expected.as_bytes()).into()
}

fn sign_hmac_hex(payload: &str, secret: &str) -> String {
    // HMAC-SHA256 accepts any key length.
    let mut mac =
        HmacSha256::new_from_slice(secret.as_bytes()).expect("HMAC accepts keys of any length");
    mac.update(payload.as_bytes());
    hex::encode(mac.finalize().into_bytes())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn roundtrip_and_uri_encoded_token() {
        let secret = "test_secret";
        let tok = create_session_token_at("Scriptus.gcet@gmail.com", 1_700_000_000_000, secret);
        assert!(verify_session_token_at(
            Some(&tok),
            1_700_000_100_000,
            secret
        ));

        let encoded = tok.replace('@', "%40").replace(':', "%3A");
        assert!(verify_session_token_at(
            Some(&encoded),
            1_700_000_100_000,
            secret
        ));
    }

    #[test]
    fn rejects_expired_or_tampered_tokens() {
        let secret = "test_secret";
        let t0 = 1_700_000_000_000_i64;
        let tok = create_session_token_at("admin@scriptus.org", t0, secret);
        let after_8_days = t0 + 8 * 24 * 60 * 60 * 1000;
        assert!(!verify_session_token_at(Some(&tok), after_8_days, secret));

        let mut tampered = tok.clone();
        tampered.pop();
        tampered.push('0');
        if tampered != tok {
            assert!(!verify_session_token_at(Some(&tampered), t0 + 1000, secret));
        }
    }

    #[test]
    fn credential_check_normalizes_email() {
        assert!(check_admin_credentials_with(
            "  SCRIPTUS.GCET@GMAIL.COM ",
            "scriptus2026",
            "Scriptus.gcet@gmail.com",
            "scriptus2026"
        ));
        assert!(!check_admin_credentials_with(
            "hacker@example.com",
            "scriptus2026",
            "Scriptus.gcet@gmail.com",
            "scriptus2026"
        ));
    }
}
