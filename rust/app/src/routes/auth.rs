use crate::routes::AppState;
use axum::extract::State;
use axum::http::{HeaderMap, StatusCode};
use axum::response::IntoResponse;
use axum::Json;
use axum_extra::extract::cookie::{Cookie, CookieJar, SameSite};
use scriptus_core::auth::{
    check_admin_credentials, create_session_token, verify_session_token, SESSION_COOKIE_NAME,
    SESSION_MAX_AGE_SECS,
};
use scriptus_core::store::add_log_entry;
use serde::Deserialize;
use serde_json::{json, Value};

#[derive(Deserialize)]
pub struct LoginPayload {
    pub email: Option<String>,
    pub password: Option<String>,
}

pub fn is_request_authenticated(jar: &CookieJar) -> bool {
    let token = jar.get(SESSION_COOKIE_NAME).map(Cookie::value);
    verify_session_token(token)
}

pub async fn auth_check(jar: CookieJar) -> Json<Value> {
    Json(json!({ "authenticated": is_request_authenticated(&jar) }))
}

pub async fn auth_login(
    State(state): State<AppState>,
    headers: HeaderMap,
    jar: CookieJar,
    Json(payload): Json<LoginPayload>,
) -> impl IntoResponse {
    let email = payload.email.unwrap_or_default();
    let password = payload.password.unwrap_or_default();
    if email.is_empty() || password.is_empty() {
        return (
            StatusCode::BAD_REQUEST,
            jar,
            Json(json!({ "error": "Email and password are required" })),
        );
    }
    if !check_admin_credentials(&email, &password) {
        return (
            StatusCode::UNAUTHORIZED,
            jar,
            Json(json!({ "error": "Invalid admin credentials" })),
        );
    }

    let token = create_session_token(&email);
    let _ = add_log_entry(
        &state.db_path(),
        "LOGIN",
        &format!("Admin user {email} logged in successfully"),
        Some(&email),
    );

    let is_https = headers
        .get("x-forwarded-proto")
        .and_then(|v| v.to_str().ok())
        .is_some_and(|p| p.eq_ignore_ascii_case("https"));

    let cookie = Cookie::build((SESSION_COOKIE_NAME, token))
        .http_only(true)
        .secure(is_https)
        .same_site(SameSite::Lax)
        .path("/")
        .max_age(time::Duration::seconds(
            i64::try_from(SESSION_MAX_AGE_SECS).unwrap_or(604_800),
        ))
        .build();

    (
        StatusCode::OK,
        jar.add(cookie),
        Json(json!({ "success": true, "message": "Authentication successful" })),
    )
}

pub async fn auth_logout(jar: CookieJar) -> impl IntoResponse {
    let mut removal = Cookie::from(SESSION_COOKIE_NAME);
    removal.set_path("/");
    (
        StatusCode::OK,
        jar.remove(removal),
        Json(json!({ "success": true, "message": "Logged out" })),
    )
}
