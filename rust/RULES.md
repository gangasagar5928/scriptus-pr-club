# Scriptus Port Rules

- Keep `db.json` camelCase field names and optional null/omitted fields compatible with existing `src/data/db.json`.
- Decode URI-encoded session tokens (`%2E` / `%2B` / `%2F`) before verifying `base64.sig` HMAC signatures, matching `decodeURIComponent(token)` in `src/lib/auth.ts:26`.
- Truncate audit log IDs or arbitrary strings strictly at valid UTF-8 character boundaries (never raw byte slicing on UTF-8).
- Match `Math.random().toString(36).substring(2, 6)`-style unique log suffixes deterministically under test clocks and safely under production clocks.
- Never `unwrap()`, `expect()`, or `panic!` on external I/O, malformed JSON, invalid tokens, or upload payloads; return typed `Err` / proper HTTP 4xx/5xx status codes.
- Keep `public/_headers` CSP (`default-src 'self'`, `script-src 'self' 'unsafe-inline'`) compatible with generated static HTML/JS outputs.
