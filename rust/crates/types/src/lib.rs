use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum MemberCategory {
    Head,
    Coordinator,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TeamMember {
    pub id: String,
    pub name: String,
    pub designation: String,
    pub category: MemberCategory,
    pub department: String,
    pub image: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub bio: Option<String>,
    pub order: i64,
    pub published: bool,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub email: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub linkedin: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub twitter: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub instagram: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub github: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ResponsibilityItem {
    pub id: String,
    pub title: String,
    pub description: String,
    pub icon: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct StatItem {
    pub id: String,
    pub label: String,
    pub value: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub helper: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SiteContent {
    pub hero_badge: String,
    pub hero_title: String,
    pub hero_tagline: String,
    pub hero_description: String,
    pub primary_cta: String,
    pub secondary_cta: String,
    pub about_title: String,
    pub about_subtitle: String,
    pub about_description: String,
    pub responsibilities_title: String,
    pub responsibilities_subtitle: String,
    #[serde(default)]
    pub responsibilities: Vec<ResponsibilityItem>,
    #[serde(default)]
    pub stats: Vec<StatItem>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum RegistrationStatus {
    Open,
    Closed,
    ComingSoon,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SiteSettings {
    pub registration_status: RegistrationStatus,
    pub registration_url: String,
    pub registration_heading: String,
    pub registration_description: String,
    pub registration_button_text: String,
    pub registration_deadline: String,
    pub closed_message: String,
    pub coming_soon_message: String,
    pub club_name: String,
    pub college_name: String,
    pub contact_email: String,
    pub location: String,
    pub logo_url: String,
    #[serde(default)]
    pub instagram_url: String,
    #[serde(default)]
    pub linkedin_url: String,
    #[serde(default)]
    pub twitter_url: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ChangeLogEntry {
    pub id: String,
    pub timestamp: String,
    pub user: String,
    pub action: String,
    pub details: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct DatabaseSchema {
    pub content: SiteContent,
    #[serde(default)]
    pub members: Vec<TeamMember>,
    pub settings: SiteSettings,
    #[serde(default)]
    pub logs: Vec<ChangeLogEntry>,
}

/// Safe UTF-8 string truncation helper for display or ID generation.
#[must_use]
pub fn truncate_chars(input: &str, max_chars: usize) -> &str {
    match input.char_indices().nth(max_chars) {
        Some((idx, _)) => &input[..idx],
        None => input,
    }
}
