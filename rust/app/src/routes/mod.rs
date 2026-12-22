pub mod api;
pub mod auth;
pub mod pages;

use axum::routing::{get, post};
use axum::Router;
use scriptus_core::store::db_path_from_root;
use std::path::PathBuf;
use tower_http::services::ServeDir;

#[derive(Clone)]
pub struct AppState {
    pub root: PathBuf,
}

impl AppState {
    #[must_use]
    pub fn db_path(&self) -> PathBuf {
        db_path_from_root(&self.root)
    }
}

pub fn build_router(root: PathBuf) -> Router {
    let assets_dir = root.join("rust").join("app").join("assets");
    let fonts_dir = assets_dir.join("fonts");
    let public_dir = root.join("public");
    let state = AppState { root };

    Router::new()
        .route("/health", get(pages::health))
        .route("/", get(pages::home_page))
        .route("/privacy", get(pages::privacy_page))
        .route("/privacy/", get(pages::privacy_page))
        .route("/terms", get(pages::terms_page))
        .route("/terms/", get(pages::terms_page))
        .route("/robots.txt", get(pages::robots_txt))
        .route("/sitemap.xml", get(pages::sitemap_xml))
        .route("/login", get(pages::login_page))
        .route("/login/", get(pages::login_page))
        .route("/admin", get(pages::admin_overview))
        .route("/admin/", get(pages::admin_overview))
        .route("/admin/content", get(pages::admin_content))
        .route("/admin/team", get(pages::admin_team))
        .route("/admin/registration", get(pages::admin_registration))
        .route("/admin/branding", get(pages::admin_branding))
        .route("/api/auth/check", get(auth::auth_check))
        .route("/api/auth/login", post(auth::auth_login))
        .route("/api/auth/logout", post(auth::auth_logout))
        .route(
            "/api/content",
            get(api::get_content).post(api::post_content),
        )
        .route(
            "/api/settings",
            get(api::get_settings).post(api::post_settings),
        )
        .route("/api/team", get(api::get_team).post(api::post_team))
        .route("/api/upload", post(api::post_upload))
        .nest_service("/assets", ServeDir::new(assets_dir))
        .nest_service("/fonts", ServeDir::new(fonts_dir))
        .fallback_service(ServeDir::new(public_dir))
        .with_state(state)
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::body::Body;
    use axum::http::{header, Request, StatusCode};
    use http_body_util::BodyExt;
    use scriptus_core::auth::epoch_millis_now;
    use scriptus_core::store::{db_path_from_root, default_database, save_database};
    use serde_json::Value;
    use tower::ServiceExt;

    fn repo_root() -> PathBuf {
        PathBuf::from(env!("CARGO_MANIFEST_DIR"))
            .parent()
            .expect("rust dir")
            .parent()
            .expect("repo root")
            .to_path_buf()
    }

    #[tokio::test]
    async fn public_routes_and_metadata_match_spec() {
        let app = build_router(repo_root());

        for path in [
            "/",
            "/privacy/",
            "/terms/",
            "/robots.txt",
            "/sitemap.xml",
            "/health",
        ] {
            let res = app
                .clone()
                .oneshot(
                    Request::builder()
                        .uri(path)
                        .body(Body::empty())
                        .expect("req"),
                )
                .await
                .expect("resp");
            assert_eq!(res.status(), StatusCode::OK, "expected 200 for {path}");
        }

        let home_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/")
                    .body(Body::empty())
                    .expect("req"),
            )
            .await
            .expect("home resp");
        let body = String::from_utf8(
            home_res
                .into_body()
                .collect()
                .await
                .expect("body")
                .to_bytes()
                .to_vec(),
        )
        .expect("utf8");
        assert!(body.contains("Clearance dossier"));
        assert!(body.contains("Club Heads"));
        assert!(body.contains("Club Coordinators"));
        assert!(!body.contains("President"));
    }

    #[tokio::test]
    async fn auth_and_protected_mutations_work_end_to_end() {
        let temp_root =
            std::env::temp_dir().join(format!("scriptus_app_test_{}", epoch_millis_now()));
        let mut db = default_database();
        db.settings.contact_email = "Scriptus.gcet@gmail.com".to_owned();
        save_database(&db_path_from_root(&temp_root), &db).expect("seed db");

        let app = build_router(temp_root.clone());

        // Unauthenticated POST returns 401
        let unauth_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/settings")
                    .header(header::CONTENT_TYPE, "application/json")
                    .body(Body::from(r#"{"registrationStatus":"closed"}"#))
                    .expect("req"),
            )
            .await
            .expect("resp");
        assert_eq!(unauth_res.status(), StatusCode::UNAUTHORIZED);

        // Login returns 200 + Set-Cookie
        let login_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/auth/login")
                    .header(header::CONTENT_TYPE, "application/json")
                    .body(Body::from(
                        r#"{"email":"Scriptus.gcet@gmail.com","password":"scriptus2026"}"#,
                    ))
                    .expect("req"),
            )
            .await
            .expect("resp");
        assert_eq!(login_res.status(), StatusCode::OK);
        let set_cookie = login_res
            .headers()
            .get(header::SET_COOKIE)
            .expect("cookie header")
            .to_str()
            .expect("ascii")
            .split(';')
            .next()
            .expect("pair")
            .to_owned();

        // Auth check with cookie returns true
        let check_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/auth/check")
                    .header(header::COOKIE, &set_cookie)
                    .body(Body::empty())
                    .expect("req"),
            )
            .await
            .expect("resp");
        let check_json: Value = serde_json::from_slice(
            &check_res
                .into_body()
                .collect()
                .await
                .expect("body")
                .to_bytes(),
        )
        .expect("json");
        assert_eq!(check_json["authenticated"], true);

        // Authenticated team create works
        let create_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/team")
                    .header(header::CONTENT_TYPE, "application/json")
                    .header(header::COOKIE, &set_cookie)
                    .body(Body::from(
                        r#"{"action":"create","member":{"name":"Test Member","designation":"Coordinator","category":"coordinator","department":"CSE","image":"/logo.jpg","published":true}}"#,
                    ))
                    .expect("req"),
            )
            .await
            .expect("resp");
        assert_eq!(create_res.status(), StatusCode::OK);

        let _ = std::fs::remove_dir_all(&temp_root);
    }
}
