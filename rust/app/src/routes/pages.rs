use crate::routes::auth::is_request_authenticated;
use crate::routes::AppState;
use crate::templates::{
    build_admin_template, build_home_template, build_privacy_template, build_terms_template,
    site_url, LoginTemplate,
};
use askama::Template;
use axum::extract::State;
use axum::http::{header, StatusCode};
use axum::response::{Html, IntoResponse, Redirect, Response};
use axum::Json;
use axum_extra::extract::CookieJar;
use scriptus_core::store::get_database;
use serde_json::{json, Value};

fn render_html<T: Template>(tpl: &T) -> Response {
    match tpl.render() {
        Ok(html) => Html(html).into_response(),
        Err(_) => (StatusCode::INTERNAL_SERVER_ERROR, "Template render error").into_response(),
    }
}

pub async fn health() -> Json<Value> {
    Json(json!({ "status": "ok" }))
}

pub async fn home_page(State(state): State<AppState>) -> Response {
    let db = get_database(&state.db_path());
    render_html(&build_home_template(&db, 2026))
}

pub async fn privacy_page(State(state): State<AppState>) -> Response {
    let db = get_database(&state.db_path());
    render_html(&build_privacy_template(db.settings, 2026))
}

pub async fn terms_page(State(state): State<AppState>) -> Response {
    let db = get_database(&state.db_path());
    render_html(&build_terms_template(db.settings, 2026))
}

pub async fn login_page(State(state): State<AppState>, jar: CookieJar) -> Response {
    if is_request_authenticated(&jar) {
        return Redirect::to("/admin").into_response();
    }
    let db = get_database(&state.db_path());
    render_html(&LoginTemplate {
        club_name: db.settings.club_name,
    })
}

async fn render_admin_section(state: AppState, jar: CookieJar, section: &str) -> Response {
    if !is_request_authenticated(&jar) {
        return Redirect::to("/login").into_response();
    }
    let db = get_database(&state.db_path());
    render_html(&build_admin_template(&db, section))
}

pub async fn admin_overview(State(state): State<AppState>, jar: CookieJar) -> Response {
    render_admin_section(state, jar, "overview").await
}

pub async fn admin_content(State(state): State<AppState>, jar: CookieJar) -> Response {
    render_admin_section(state, jar, "content").await
}

pub async fn admin_team(State(state): State<AppState>, jar: CookieJar) -> Response {
    render_admin_section(state, jar, "team").await
}

pub async fn admin_registration(State(state): State<AppState>, jar: CookieJar) -> Response {
    render_admin_section(state, jar, "registration").await
}

pub async fn admin_branding(State(state): State<AppState>, jar: CookieJar) -> Response {
    render_admin_section(state, jar, "branding").await
}

#[must_use]
pub fn render_robots_txt() -> String {
    let base = site_url();
    format!(
        "User-Agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\nDisallow: /login/\n\nUser-Agent: Googlebot\nAllow: /\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: {base}/sitemap.xml\n"
    )
}

#[must_use]
pub fn render_sitemap_xml() -> String {
    let base = site_url();
    format!(
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n\
<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n\
  <url>\n\
    <loc>{base}/</loc>\n\
    <lastmod>2026-12-22T00:00:00.000Z</lastmod>\n\
    <changefreq>weekly</changefreq>\n\
    <priority>1.0</priority>\n\
  </url>\n\
  <url>\n\
    <loc>{base}/privacy/</loc>\n\
    <lastmod>2026-12-22T00:00:00.000Z</lastmod>\n\
    <changefreq>monthly</changefreq>\n\
    <priority>0.6</priority>\n\
  </url>\n\
  <url>\n\
    <loc>{base}/terms/</loc>\n\
    <lastmod>2026-12-22T00:00:00.000Z</lastmod>\n\
    <changefreq>monthly</changefreq>\n\
    <priority>0.6</priority>\n\
  </url>\n\
</urlset>\n"
    )
}

pub async fn robots_txt() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "text/plain; charset=utf-8")],
        render_robots_txt(),
    )
}

pub async fn sitemap_xml() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "application/xml; charset=utf-8")],
        render_sitemap_xml(),
    )
}
