# Scriptus Whole-App Rust Migration Map

- **Goal**: Pure Rust local CMS server (`axum`) + deterministic static site generator (`askama`) outputting `rust/out/` for Cloudflare Workers Static Assets (`https://club.scriptus-gcet.workers.dev`). Original TypeScript/Next app kept untouched as reference.
- **Decisions Index**: [DECISIONS.md](DECISIONS.md) (`ADR-001` .. `ADR-004`)
- **Glossary**: [GLOSSARY.md](GLOSSARY.md)
- **Port Rules**: [RULES.md](RULES.md)

## Units & Status

| Wave | Original Unit | Target Crate / Module | Status | Notes |
| --- | --- | --- | --- | --- |
| 0 | `src/types/` | `rust/crates/types` | done | `MemberCategory`, `TeamMember`, `SiteContent`, `SiteSettings`, `DatabaseSchema` |
| 0 | `scripts/deploy-firebase.js`, `src/lib/firebase.ts` | dropped | done | Superseded per ADR-003 |
| 1 | `src/lib/store.ts`, `src/lib/auth.ts` | `rust/crates/core` | done | `5` unit tests pass (`auth` + `store`) |
| 2 | `src/app/api/auth/{check,login,logout}` | `rust/app/src/routes/auth.rs` | done | Tested end-to-end (`200`, cookie, `401`) |
| 2 | `src/app/api/{content,settings,team,upload}` | `rust/app/src/routes/api.rs` | done | JSON merge, team CRUD/reorder, multipart upload |
| 3 | `src/app/`, `src/app/{privacy,terms}`, `src/components/*` | `rust/app/src/ssg.rs` + `templates/` | done | Askama SSR/SSG + Tailwind CSS + vanilla JS islands + self-hosted `.woff2` |
| 3 | `src/app/login`, `src/app/admin/*` | `rust/app/src/routes/pages.rs` + `templates/{login,admin}.html` | done | Auth-gated SSR admin & login |
| 3 | `scripts/build-static.js` | `scriptus-app export --out rust/out` | done | Direct clean static export (`rust/out/`) |
