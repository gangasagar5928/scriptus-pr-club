# Domain Glossary

| JS/TS Symbol (`src/`) | Rust Symbol (`rust/`) | Meaning |
| --- | --- | --- |
| `MemberCategory` | `scriptus_types::MemberCategory` | `"head"` or `"coordinator"` |
| `TeamMember` | `scriptus_types::TeamMember` | Roster entry: `id`, `name`, `designation`, `category`, `department`, `image`, `bio`, optional social links, `order`, `published` |
| `ResponsibilityItem` | `scriptus_types::ResponsibilityItem` | PR & Governance pillar rendered on `/` (`id`, `title`, `description`, `icon`) |
| `StatItem` | `scriptus_types::StatItem` | Campus metric item (`id`, `label`, `value`) |
| `SiteContent` | `scriptus_types::SiteContent` | Hero/about/responsibilities/stats copy |
| `RegistrationStatus` | `scriptus_types::RegistrationStatus` | `"open"` \| `"closed"` \| `"coming_soon"` |
| `SiteSettings` | `scriptus_types::SiteSettings` | Contact info, social URLs, registration state & external form URL |
| `ChangeLogEntry` | `scriptus_types::ChangeLogEntry` | Admin audit log item (`id`, `timestamp`, `action`, `user`, `details`) |
| `DatabaseSchema` | `scriptus_types::DatabaseSchema` | Root `src/data/db.json` document |
| `getDatabase` / `saveDatabase` / `addLogEntry` | `scriptus_core::store::{get_database, save_database, add_log_entry}` | JSON persistence + bounded audit log (`max 50`) |
| `checkAdminCredentials` / `createSessionToken` / `verifySessionToken` | `scriptus_core::auth::{check_admin_credentials, create_session_token, verify_session_token}` | Constant-time password/HMAC check & cookie token signing |
