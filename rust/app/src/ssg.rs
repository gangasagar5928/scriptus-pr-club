use crate::routes::pages::{render_robots_txt, render_sitemap_xml};
use crate::templates::{build_home_template, build_privacy_template, build_terms_template};
use askama::Template;
use scriptus_core::store::{db_path_from_root, get_database};
use std::fs;
use std::io;
use std::path::Path;

fn render_tpl<T: Template>(tpl: &T) -> io::Result<String> {
    tpl.render().map_err(io::Error::other)
}

pub fn export_static_site(root: &Path, out_dir: &Path) -> io::Result<()> {
    let db = get_database(&db_path_from_root(root));

    if out_dir.exists() {
        fs::remove_dir_all(out_dir)?;
    }
    fs::create_dir_all(out_dir)?;
    fs::create_dir_all(out_dir.join("privacy"))?;
    fs::create_dir_all(out_dir.join("terms"))?;
    fs::create_dir_all(out_dir.join("assets"))?;
    fs::create_dir_all(out_dir.join("fonts"))?;

    let home_html = render_tpl(&build_home_template(&db, 2026))?;
    let privacy_html = render_tpl(&build_privacy_template(db.settings.clone(), 2026))?;
    let terms_html = render_tpl(&build_terms_template(db.settings.clone(), 2026))?;

    fs::write(out_dir.join("index.html"), home_html)?;
    fs::write(out_dir.join("privacy").join("index.html"), privacy_html)?;
    fs::write(out_dir.join("terms").join("index.html"), terms_html)?;
    fs::write(out_dir.join("robots.txt"), render_robots_txt())?;
    fs::write(out_dir.join("sitemap.xml"), render_sitemap_xml())?;

    let public_dir = root.join("public");
    if public_dir.exists() {
        copy_dir_recursive(&public_dir, out_dir)?;
    }

    let assets_src = root.join("rust").join("app").join("assets");
    copy_if_exists(
        &assets_src.join("styles.css"),
        &out_dir.join("assets").join("styles.css"),
    )?;
    copy_if_exists(
        &assets_src.join("app.js"),
        &out_dir.join("assets").join("app.js"),
    )?;
    let fonts_src = assets_src.join("fonts");
    if fonts_src.exists() {
        copy_dir_recursive(&fonts_src, &out_dir.join("fonts"))?;
    }

    Ok(())
}

fn copy_if_exists(src: &Path, dst: &Path) -> io::Result<()> {
    if src.exists() {
        fs::copy(src, dst)?;
    }
    Ok(())
}

fn copy_dir_recursive(src: &Path, dst: &Path) -> io::Result<()> {
    fs::create_dir_all(dst)?;
    for entry in fs::read_dir(src)? {
        let entry = entry?;
        let path = entry.path();
        let target = dst.join(entry.file_name());
        if path.is_dir() {
            copy_dir_recursive(&path, &target)?;
        } else {
            fs::copy(&path, &target)?;
        }
    }
    Ok(())
}
