use crate::auth::epoch_millis_now;
use chrono::{SecondsFormat, Utc};
use scriptus_types::{
    ChangeLogEntry, DatabaseSchema, RegistrationStatus, SiteContent, SiteSettings,
};
use std::fs;
use std::io;
use std::path::{Path, PathBuf};

#[must_use]
pub fn db_path_from_root(root: &Path) -> PathBuf {
    root.join("src").join("data").join("db.json")
}

#[must_use]
pub fn default_database() -> DatabaseSchema {
    DatabaseSchema {
        content: SiteContent {
            hero_badge: "Official Public Relations Club".to_owned(),
            hero_title: "Scriptus".to_owned(),
            hero_tagline: "Connecting People. Communicating Purpose.".to_owned(),
            hero_description: "Scriptus is the Public Relations Club dedicated to strengthening communication between students, faculty and college administration.".to_owned(),
            primary_cta: "Join Scriptus".to_owned(),
            secondary_cta: "Meet Our Team".to_owned(),
            about_title: "Bridging The Campus Ecosystem".to_owned(),
            about_subtitle: "What We Do".to_owned(),
            about_description: "Scriptus serves as a bridge between the club, faculty and college administration.".to_owned(),
            responsibilities_title: "Core Responsibilities".to_owned(),
            responsibilities_subtitle: "Institutional excellence and coordination.".to_owned(),
            responsibilities: Vec::new(),
            stats: Vec::new(),
        },
        members: Vec::new(),
        settings: SiteSettings {
            registration_status: RegistrationStatus::Open,
            registration_url: "https://forms.google.com".to_owned(),
            registration_heading: "Become a Part of Scriptus".to_owned(),
            registration_description: "Register your interest through our official form.".to_owned(),
            registration_button_text: "Complete Registration Form".to_owned(),
            registration_deadline: "Active".to_owned(),
            closed_message: "Registrations are currently closed.".to_owned(),
            coming_soon_message: "Registrations will open soon.".to_owned(),
            club_name: "Scriptus".to_owned(),
            college_name: "College PR Club".to_owned(),
            contact_email: "prclub.scriptus@college.edu".to_owned(),
            location: "Main Campus".to_owned(),
            logo_url: "/logo.jpg".to_owned(),
            instagram_url: String::new(),
            linkedin_url: String::new(),
            twitter_url: String::new(),
        },
        logs: Vec::new(),
    }
}

#[must_use]
pub fn get_database(db_path: &Path) -> DatabaseSchema {
    match fs::read_to_string(db_path) {
        Ok(raw) => {
            serde_json::from_str::<DatabaseSchema>(&raw).unwrap_or_else(|_| default_database())
        }
        Err(_) => default_database(),
    }
}

pub fn save_database(db_path: &Path, data: &DatabaseSchema) -> io::Result<()> {
    if let Some(parent) = db_path.parent() {
        if !parent.exists() {
            fs::create_dir_all(parent)?;
        }
    }
    let formatted = serde_json::to_string_pretty(data)
        .map_err(|err| io::Error::new(io::ErrorKind::InvalidData, err))?;
    let tmp_path = db_path.with_extension("json.tmp");
    fs::write(&tmp_path, formatted)?;
    fs::rename(&tmp_path, db_path)?;
    Ok(())
}

pub fn add_log_entry(
    db_path: &Path,
    action: &str,
    details: &str,
    user: Option<&str>,
) -> io::Result<()> {
    let mut db = get_database(db_path);
    let now_ms = epoch_millis_now();
    let entry = ChangeLogEntry {
        id: format!("log-{now_ms}"),
        timestamp: Utc::now().to_rfc3339_opts(SecondsFormat::Millis, true),
        user: user.unwrap_or("Admin").to_owned(),
        action: action.to_owned(),
        details: details.to_owned(),
    };
    db.logs.insert(0, entry);
    db.logs.truncate(50);
    save_database(db_path, &db)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn fallback_database_matches_defaults() {
        let missing = Path::new("nonexistent-path-for-test/db.json");
        let db = get_database(missing);
        assert_eq!(db.content.hero_title, "Scriptus");
        assert_eq!(db.settings.registration_status, RegistrationStatus::Open);
        assert!(db.logs.is_empty());
    }

    #[test]
    fn save_and_log_cap_at_50() {
        let temp_dir = std::env::temp_dir().join(format!("scriptus_test_{}", epoch_millis_now()));
        let db_path = db_path_from_root(&temp_dir);
        let initial = default_database();
        save_database(&db_path, &initial).expect("write test db");

        for idx in 0..55 {
            add_log_entry(&db_path, "TEST", &format!("event {idx}"), Some("Tester"))
                .expect("append log");
        }
        let loaded = get_database(&db_path);
        assert_eq!(loaded.logs.len(), 50);
        assert_eq!(loaded.logs[0].details, "event 54");
        let _ = fs::remove_dir_all(&temp_dir);
    }
}
