# Architecture Decision Records (Rust Migration)

## ADR-001: Target Architecture (Local Axum CMS + Static SSG to Cloudflare Workers Assets)
Status: accepted (2026-12-23)
Context: Public site serves static HTML/CSS/JS + media on Cloudflare Workers Static Assets (`https://club.scriptus-gcet.workers.dev`), built from `src/data/db.json`. Admin CMS and `/api/*` routes run locally against `src/data/db.json` and `public/uploads/`.
Decision: Build pure Rust workspace (`rust/`) containing:
1. `scriptus-types`: shared domain schema (`src/types/index.ts`)
2. `scriptus-core`: persistence (`src/data/db.json`), HMAC-SHA256 session auth, URL/slug helpers (`src/lib/*`)
3. `scriptus-app`: dual-mode `axum` admin server + HTTP front door + `askama` SSR/SSG generator emitting `out/` directly without Next.js temp-folder moving (`scripts/build-static.js`).
Consequences: Preserves zero-latency static deployment on Cloudflare Workers Assets while removing Node/Next runtime dependency for backend, auth, and SSG build.

## ADR-002: UI Rendering and CSS Build
Status: accepted (2026-12-23)
Context: `rust-anything` classifies 10 Next/React/Framer UI directories (`18` files) as `keep` units. Interactive client behavior on public routes is limited to 4 lightweight controls (Navbar drawer/scroll, WhatWeDo protocol modal, Team live search filter, Footer scroll-top).
Decision: Replace React/Next UI templates with compile-time `askama` HTML templates matching Warm Ink & Brass palette (`#12110f`, `#161513`, `#1c1a18`, `#262421`, `#efe9de`, `#c9a449`), compiled Tailwind CSS (`styles.css`), and ~2KB dependency-free vanilla JS (`app.js`). Admin UI templates served by local `axum` server match existing `/login` + `/admin/*` flows.
Consequences: Eliminates client React hydration bundle and Wasm download overhead on public site.

## ADR-003: Dead Legacy Scope Exclusion
Status: accepted (2026-12-23)
Context: `scripts/deploy-firebase.js` and `src/lib/firebase.ts` belong to suspended Firebase Hosting targets and are unused by public routes (`src/lib/firebase.ts` returns `null` when env vars are unset).
Decision: Drop Firebase deploy script and Firebase client SDK from the Rust application. Keep original TypeScript sources intact as reference until user approves cutover.
Consequences: Removes unused `firebase` dependency obligation cleanly.

## ADR-004: Auth Cookie & JSON Compatibility
Status: accepted (2026-12-23)
Context: Existing admin portal relies on cookie `scriptus_admin_token` (`httpOnly`, `sameSite=lax`, 7-day expiry, signed `HMAC-SHA256` payload) and exact JSON schemas in `src/data/db.json` and `/api/*` endpoints.
Decision: Preserve exact `db.json` camelCase JSON schema, `/api/*` JSON contracts, HTTP status codes, and HMAC-SHA256 token format (`base64.sig` + URI-decode safety) across Next and Rust.
Consequences: Existing `src/data/db.json` and admin client sessions remain 100% compatible across switch-over.
