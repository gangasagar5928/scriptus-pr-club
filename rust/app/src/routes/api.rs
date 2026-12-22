use crate::routes::auth::is_request_authenticated;
use crate::routes::AppState;
use axum::extract::{Multipart, Query, State};
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::Json;
use axum_extra::extract::CookieJar;
use scriptus_core::auth::epoch_millis_now;
use scriptus_core::store::{add_log_entry, get_database, save_database};
use scriptus_types::{MemberCategory, SiteContent, SiteSettings, TeamMember};
use serde::Deserialize;
use serde_json::{json, Map, Value};
use std::collections::HashMap;
use std::path::Path;
use tokio::fs;

#[derive(Deserialize)]
pub struct TeamQuery {
    pub category: Option<String>,
    pub published: Option<String>,
}

fn unauthorized() -> (StatusCode, Json<Value>) {
    (
        StatusCode::UNAUTHORIZED,
        Json(json!({ "error": "Unauthorized" })),
    )
}

fn merge_json_object<T: serde::Serialize + serde::de::DeserializeOwned>(
    current: &T,
    patch: Value,
) -> Result<T, serde_json::Error> {
    let mut base = serde_json::to_value(current)?;
    if let (Some(base_obj), Some(patch_obj)) = (base.as_object_mut(), patch.as_object()) {
        for (k, v) in patch_obj {
            base_obj.insert(k.clone(), v.clone());
        }
    }
    serde_json::from_value(base)
}

pub async fn get_content(State(state): State<AppState>) -> Json<Value> {
    let db = get_database(&state.db_path());
    Json(json!({ "content": db.content }))
}

pub async fn post_content(
    State(state): State<AppState>,
    jar: CookieJar,
    Json(patch): Json<Value>,
) -> impl IntoResponse {
    if !is_request_authenticated(&jar) {
        return unauthorized();
    }
    let db_path = state.db_path();
    let mut db = get_database(&db_path);
    match merge_json_object::<SiteContent>(&db.content, patch) {
        Ok(merged) => {
            db.content = merged;
            if save_database(&db_path, &db).is_err() {
                return (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(json!({ "error": "Failed to update content" })),
                );
            }
            let _ = add_log_entry(
                &db_path,
                "CONTENT_UPDATE",
                "Updated website content and responsibilities section",
                None,
            );
            (
                StatusCode::OK,
                Json(json!({ "success": true, "content": db.content })),
            )
        }
        Err(_) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(json!({ "error": "Failed to update content" })),
        ),
    }
}

pub async fn get_settings(State(state): State<AppState>) -> Json<Value> {
    let db = get_database(&state.db_path());
    Json(json!({ "settings": db.settings, "logs": db.logs }))
}

pub async fn post_settings(
    State(state): State<AppState>,
    jar: CookieJar,
    Json(patch): Json<Value>,
) -> impl IntoResponse {
    if !is_request_authenticated(&jar) {
        return unauthorized();
    }
    let db_path = state.db_path();
    let mut db = get_database(&db_path);
    match merge_json_object::<SiteSettings>(&db.settings, patch) {
        Ok(merged) => {
            db.settings = merged;
            if save_database(&db_path, &db).is_err() {
                return (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(json!({ "error": "Failed to update settings" })),
                );
            }
            let state_str = match db.settings.registration_status {
                scriptus_types::RegistrationStatus::Open => "open",
                scriptus_types::RegistrationStatus::Closed => "closed",
                scriptus_types::RegistrationStatus::ComingSoon => "coming_soon",
            };
            let _ = add_log_entry(
                &db_path,
                "SETTINGS_UPDATE",
                &format!("Updated settings: registration state is '{state_str}'"),
                None,
            );
            (
                StatusCode::OK,
                Json(json!({ "success": true, "settings": db.settings })),
            )
        }
        Err(_) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(json!({ "error": "Failed to update settings" })),
        ),
    }
}

pub async fn get_team(
    State(state): State<AppState>,
    Query(query): Query<TeamQuery>,
) -> Json<Value> {
    let db = get_database(&state.db_path());
    let mut list = db.members;
    if let Some(cat) = query.category.as_deref() {
        list.retain(|m| match m.category {
            MemberCategory::Head => cat == "head",
            MemberCategory::Coordinator => cat == "coordinator",
        });
    }
    if query.published.as_deref() == Some("true") {
        list.retain(|m| m.published);
    }
    list.sort_by_key(|m| m.order);
    Json(json!({ "members": list }))
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TeamActionPayload {
    pub action: String,
    pub member: Option<Value>,
    pub member_id: Option<String>,
    pub order_map: Option<HashMap<String, i64>>,
}

pub async fn post_team(
    State(state): State<AppState>,
    jar: CookieJar,
    Json(payload): Json<TeamActionPayload>,
) -> impl IntoResponse {
    if !is_request_authenticated(&jar) {
        return unauthorized();
    }
    let db_path = state.db_path();
    let mut db = get_database(&db_path);

    match payload.action.as_str() {
        "create" => {
            let mut obj = payload
                .member
                .and_then(|v| v.as_object().cloned())
                .unwrap_or_else(Map::new);
            let next_order = db.members.iter().map(|m| m.order).max().unwrap_or(0) + 1;
            obj.insert(
                "id".to_owned(),
                json!(format!("member-{}", epoch_millis_now())),
            );
            obj.insert("order".to_owned(), json!(next_order));
            if !obj.contains_key("published") {
                obj.insert("published".to_owned(), json!(true));
            }
            let Ok(new_member) = serde_json::from_value::<TeamMember>(Value::Object(obj)) else {
                return (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(json!({ "error": "Operation failed" })),
                );
            };
            let cat_str = if new_member.category == MemberCategory::Head {
                "head"
            } else {
                "coordinator"
            };
            let log_msg = format!("Added team member: {} ({cat_str})", new_member.name);
            db.members.push(new_member.clone());
            if save_database(&db_path, &db).is_err() {
                return (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(json!({ "error": "Operation failed" })),
                );
            }
            let _ = add_log_entry(&db_path, "TEAM_CREATE", &log_msg, None);
            (
                StatusCode::OK,
                Json(json!({ "success": true, "member": new_member, "members": db.members })),
            )
        }
        "update" => {
            let Some(member_val) = payload.member else {
                return (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(json!({ "error": "Operation failed" })),
                );
            };
            let Some(target_id) = member_val
                .get("id")
                .and_then(Value::as_str)
                .map(str::to_owned)
            else {
                return (
                    StatusCode::NOT_FOUND,
                    Json(json!({ "error": "Member not found" })),
                );
            };
            let Some(idx) = db.members.iter().position(|m| m.id == target_id) else {
                return (
                    StatusCode::NOT_FOUND,
                    Json(json!({ "error": "Member not found" })),
                );
            };
            let Ok(merged) = merge_json_object::<TeamMember>(&db.members[idx], member_val) else {
                return (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(json!({ "error": "Operation failed" })),
                );
            };
            let name_copy = merged.name.clone();
            db.members[idx] = merged.clone();
            if save_database(&db_path, &db).is_err() {
                return (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(json!({ "error": "Operation failed" })),
                );
            }
            let _ = add_log_entry(
                &db_path,
                "TEAM_UPDATE",
                &format!("Updated team member: {name_copy}"),
                None,
            );
            (
                StatusCode::OK,
                Json(json!({ "success": true, "member": merged, "members": db.members })),
            )
        }
        "delete" => {
            let member_id = payload.member_id.unwrap_or_default();
            let target_name = db
                .members
                .iter()
                .find(|m| m.id == member_id)
                .map_or_else(|| member_id.clone(), |m| m.name.clone());
            db.members.retain(|m| m.id != member_id);
            if save_database(&db_path, &db).is_err() {
                return (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(json!({ "error": "Operation failed" })),
                );
            }
            let _ = add_log_entry(
                &db_path,
                "TEAM_DELETE",
                &format!("Removed team member: {target_name}"),
                None,
            );
            (
                StatusCode::OK,
                Json(json!({ "success": true, "members": db.members })),
            )
        }
        "reorder" => {
            if let Some(order_map) = payload.order_map {
                for m in &mut db.members {
                    if let Some(&ord) = order_map.get(&m.id) {
                        m.order = ord;
                    }
                }
                db.members.sort_by_key(|m| m.order);
                if save_database(&db_path, &db).is_err() {
                    return (
                        StatusCode::INTERNAL_SERVER_ERROR,
                        Json(json!({ "error": "Operation failed" })),
                    );
                }
                let _ = add_log_entry(
                    &db_path,
                    "TEAM_REORDER",
                    "Updated team member display order",
                    None,
                );
            }
            (
                StatusCode::OK,
                Json(json!({ "success": true, "members": db.members })),
            )
        }
        _ => (
            StatusCode::BAD_REQUEST,
            Json(json!({ "error": "Invalid action" })),
        ),
    }
}

pub async fn post_upload(
    State(state): State<AppState>,
    jar: CookieJar,
    mut multipart: Multipart,
) -> impl IntoResponse {
    if !is_request_authenticated(&jar) {
        return unauthorized();
    }

    while let Ok(Some(field)) = multipart.next_field().await {
        if field.name() != Some("file") {
            continue;
        }
        let orig_name = field.file_name().unwrap_or("upload.jpg").to_owned();
        let Ok(bytes) = field.bytes().await else {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(json!({ "error": "File upload failed" })),
            );
        };

        let uploads_dir = state.root.join("public").join("uploads");
        if fs::create_dir_all(&uploads_dir).await.is_err() {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(json!({ "error": "File upload failed" })),
            );
        }

        let orig_path = Path::new(&orig_name);
        let ext = orig_path
            .extension()
            .and_then(|e| e.to_str())
            .map(|e| format!(".{e}"))
            .unwrap_or_else(|| ".jpg".to_owned());
        let stem = orig_path
            .file_stem()
            .and_then(|s| s.to_str())
            .unwrap_or("upload");
        let sanitized: String = stem
            .chars()
            .map(|c| {
                if c.is_ascii_alphanumeric() || c == '_' || c == '-' {
                    c
                } else {
                    '_'
                }
            })
            .collect();
        let unique_name = format!("{sanitized}_{}{ext}", epoch_millis_now());
        let file_path = uploads_dir.join(&unique_name);

        if fs::write(&file_path, &bytes).await.is_err() {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(json!({ "error": "File upload failed" })),
            );
        }
        return (
            StatusCode::OK,
            Json(json!({ "success": true, "url": format!("/uploads/{unique_name}") })),
        );
    }

    (
        StatusCode::BAD_REQUEST,
        Json(json!({ "error": "No file provided" })),
    )
}
