use askama::Template;
use scriptus_types::{
    ChangeLogEntry, DatabaseSchema, MemberCategory, RegistrationStatus, ResponsibilityItem,
    SiteContent, SiteSettings, TeamMember,
};
use serde::Serialize;

pub const DEFAULT_SITE_URL: &str = "https://club.scriptus-gcet.workers.dev";

#[must_use]
pub fn site_url() -> String {
    std::env::var("NEXT_PUBLIC_SITE_URL")
        .or_else(|_| std::env::var("SITE_URL"))
        .unwrap_or_else(|_| DEFAULT_SITE_URL.to_owned())
}

#[derive(Debug, Clone, Serialize)]
pub struct ResponsibilityDetail {
    pub title: String,
    pub overview: String,
    pub duties: Vec<&'static str>,
    pub stakeholders: Vec<&'static str>,
    pub deliverables: Vec<&'static str>,
}

#[derive(Debug, Clone)]
pub struct ResponsibilityView {
    pub code: String,
    pub is_lead: bool,
    pub title: String,
    pub description: String,
    pub icon: String,
    pub deliverables_count: usize,
    pub detail_json: String,
}

#[derive(Debug, Clone)]
pub struct TeamMemberView {
    pub name: String,
    pub designation: String,
    pub department: String,
    pub image: String,
    pub has_photo: bool,
    pub initials: String,
    pub bio: String,
    pub search_key: String,
    pub instagram: String,
    pub linkedin: String,
    pub github: String,
    pub twitter: String,
    pub email: String,
}

#[derive(Debug, Clone)]
pub struct SectionDoc {
    pub code: &'static str,
    pub title: &'static str,
    pub paragraphs: Vec<&'static str>,
}

#[derive(Template)]
#[template(path = "home.html")]
pub struct HomeTemplate {
    pub site_url: String,
    pub json_ld: String,
    pub current_year: i32,
    pub content: SiteContent,
    pub settings: SiteSettings,
    pub registration_status: &'static str,
    pub heads: Vec<TeamMemberView>,
    pub coordinators: Vec<TeamMemberView>,
    pub coordinator_count: usize,
    pub responsibilities: Vec<ResponsibilityView>,
}

#[derive(Template)]
#[template(path = "privacy.html")]
pub struct PrivacyTemplate {
    pub site_url: String,
    pub current_year: i32,
    pub settings: SiteSettings,
    pub sections: Vec<SectionDoc>,
}

#[derive(Template)]
#[template(path = "terms.html")]
pub struct TermsTemplate {
    pub site_url: String,
    pub current_year: i32,
    pub settings: SiteSettings,
    pub items: Vec<SectionDoc>,
}

#[derive(Template)]
#[template(path = "login.html")]
pub struct LoginTemplate {
    pub club_name: String,
}

#[derive(Template)]
#[template(path = "admin.html")]
pub struct AdminTemplate {
    pub active_section: String,
    pub status_label: &'static str,
    pub status_badge_class: &'static str,
    pub total_members: usize,
    pub heads_count: usize,
    pub coordinators_count: usize,
    pub published_count: usize,
    pub responsibilities_count: usize,
    pub stats_count: usize,
    pub logs: Vec<ChangeLogEntry>,
    pub db_json: String,
}

#[must_use]
pub fn build_home_template(db: &DatabaseSchema, current_year: i32) -> HomeTemplate {
    let url = site_url();
    let json_ld = build_json_ld(&url);
    let mut published: Vec<&TeamMember> = db.members.iter().filter(|m| m.published).collect();
    published.sort_by_key(|m| m.order);

    let heads = published
        .iter()
        .filter(|m| m.category == MemberCategory::Head)
        .map(|m| to_member_view(m))
        .collect();

    let coordinators: Vec<TeamMemberView> = published
        .iter()
        .filter(|m| m.category == MemberCategory::Coordinator)
        .map(|m| to_member_view(m))
        .collect();
    let coordinator_count = coordinators.len();

    let responsibilities = db
        .content
        .responsibilities
        .iter()
        .enumerate()
        .map(|(idx, item)| to_responsibility_view(idx, item))
        .collect();

    let registration_status = match db.settings.registration_status {
        RegistrationStatus::Open => "open",
        RegistrationStatus::Closed => "closed",
        RegistrationStatus::ComingSoon => "coming_soon",
    };

    HomeTemplate {
        site_url: url,
        json_ld,
        current_year,
        content: db.content.clone(),
        settings: db.settings.clone(),
        registration_status,
        heads,
        coordinators,
        coordinator_count,
        responsibilities,
    }
}

#[must_use]
pub fn build_privacy_template(settings: SiteSettings, current_year: i32) -> PrivacyTemplate {
    PrivacyTemplate {
        site_url: site_url(),
        current_year,
        settings,
        sections: vec![
            SectionDoc {
                code: "01",
                title: "Operator identity & scope",
                paragraphs: vec![
                    "This website is operated by Scriptus, an autonomous student-run Public Relations Club at Galgotias College of Engineering & Technology (GCET • GEI), Knowledge Park II, Greater Noida, UP 201310.",
                    "It functions strictly as an informational showcase for student coordination workflows, club leadership, and event reporting. It is not the official university student portal, ERP system, or administrative login service.",
                ],
            },
            SectionDoc {
                code: "02",
                title: "Zero cookies, analytics & ad tracking",
                paragraphs: vec![
                    "This static website sets zero first-party tracking cookies, loads zero third-party advertising networks, and embeds zero analytics scripts or Google Tag Manager containers.",
                    "In accordance with Google Consent Mode frameworks heading into 2027, no behavioral profiling, ad personalization (ad_storage, analytics_storage, ad_user_data, ad_personalization), or cross-site tracking signals are collected or transmitted by this site. Fonts and assets are served locally from the same origin.",
                ],
            },
            SectionDoc {
                code: "03",
                title: "Hosting infrastructure & security headers",
                paragraphs: vec![
                    "The site is served as static files over Cloudflare Workers Static Assets (club.scriptus-gcet.workers.dev). Cloudflare processes transient HTTP connection metadata (such as IP address and request headers) at the network edge strictly for availability, DDoS mitigation, and TLS transport security.",
                    "Responses enforce strict transport security, clickjacking protection (X-Frame-Options: DENY), strict referrer policy, disabled sensor permissions, and Content Security Policy rules aligned with modern Chrome 2027 cryptographic and security standards.",
                ],
            },
            SectionDoc {
                code: "04",
                title: "External links & recruitment forms",
                paragraphs: vec![
                    "Coordinator social profiles (Instagram, LinkedIn, GitHub, X/Twitter) and the club recruitment button link to external third-party platforms operated independently of Scriptus.",
                    "When opening an external Google Form or third-party service, that platform's own privacy policy applies—including Google's updated cross-service and AI personalization settings if you are signed into a Google account. Never submit university portal passwords or sensitive financial data on external club forms.",
                ],
            },
            SectionDoc {
                code: "05",
                title: "Public directory & AI crawler transparency",
                paragraphs: vec![
                    "Coordinator names, academic branches, portraits, and public social handles listed on this site are published with member consent for campus outreach. Standard search engine indexing rules are published in /robots.txt and /sitemap.xml.",
                    "Because publicly accessible web pages may be indexed by search engines and automated AI training crawlers under platform policies effective in 2027, Scriptus publishes only non-sensitive club role details and never displays personal phone numbers, residential addresses, or private student IDs.",
                ],
            },
            SectionDoc {
                code: "06",
                title: "Corrections & removal requests",
                paragraphs: vec![
                    "Any student coordinator, faculty member, or visitor may request updates, corrections, or immediate removal of their name, portrait, or social link by emailing Scriptus.gcet@gmail.com.",
                ],
            },
        ],
    }
}

#[must_use]
pub fn build_terms_template(settings: SiteSettings, current_year: i32) -> TermsTemplate {
    TermsTemplate {
        site_url: site_url(),
        current_year,
        settings,
        items: vec![
            SectionDoc {
                code: "01",
                title: "Third-party service & institutional relationship",
                paragraphs: vec![
                    "This website (club.scriptus-gcet.workers.dev) is independently operated on Cloudflare Workers by student members of Scriptus, an autonomous student society at Galgotias College of Engineering & Technology (GCET • GEI). It is not an official university enterprise portal, does not represent central campus IT infrastructure, and does not provide university account authentication.",
                ],
            },
            SectionDoc {
                code: "02",
                title: "Zero credential or software prompts",
                paragraphs: vec![
                    "This public website never requests student login passwords, email credentials, OTPs, payment details, or software downloads. Any recruitment intake is routed transparently through clearly labeled outbound links.",
                ],
            },
            SectionDoc {
                code: "03",
                title: "Informational purpose & accuracy",
                paragraphs: vec![
                    "Clearance stages, protocol outlines, and coordinator directories reflect student club coordination workflows and are maintained for informational clarity. Official institutional circulars and sanctions remain governed by college administration.",
                ],
            },
            SectionDoc {
                code: "04",
                title: "Contact & compliance",
                paragraphs: vec![
                    "Report inaccurate listings, dead links, or policy questions directly to Scriptus.gcet@gmail.com.",
                ],
            },
        ],
    }
}

#[must_use]
pub fn build_admin_template(db: &DatabaseSchema, active_section: &str) -> AdminTemplate {
    let heads_count = db
        .members
        .iter()
        .filter(|m| m.category == MemberCategory::Head)
        .count();
    let coordinators_count = db
        .members
        .iter()
        .filter(|m| m.category == MemberCategory::Coordinator)
        .count();
    let published_count = db.members.iter().filter(|m| m.published).count();
    let (status_label, status_badge_class) = match db.settings.registration_status {
        RegistrationStatus::Open => ("OPEN", "text-emerald-400"),
        RegistrationStatus::Closed => ("CLOSED", "text-rose-400"),
        RegistrationStatus::ComingSoon => ("COMING SOON", "text-amber-400"),
    };
    let db_json = serde_json::to_string(db).unwrap_or_else(|_| "{}".to_owned());

    AdminTemplate {
        active_section: active_section.to_owned(),
        status_label,
        status_badge_class,
        total_members: db.members.len(),
        heads_count,
        coordinators_count,
        published_count,
        responsibilities_count: db.content.responsibilities.len(),
        stats_count: db.content.stats.len(),
        logs: db.logs.iter().take(10).cloned().collect(),
        db_json,
    }
}

fn to_member_view(m: &TeamMember) -> TeamMemberView {
    let initials: String = m
        .name
        .split_whitespace()
        .filter_map(|word| word.chars().next())
        .take(2)
        .collect();
    let search_key = format!("{} {} {}", m.name, m.department, m.designation).to_lowercase();
    TeamMemberView {
        name: m.name.clone(),
        designation: m.designation.clone(),
        department: m.department.clone(),
        image: m.image.clone(),
        has_photo: !m.image.is_empty() && m.image != "/logo.jpg",
        initials,
        bio: m.bio.clone().unwrap_or_default(),
        search_key,
        instagram: m.instagram.clone().unwrap_or_default(),
        linkedin: m.linkedin.clone().unwrap_or_default(),
        github: m.github.clone().unwrap_or_default(),
        twitter: m.twitter.clone().unwrap_or_default(),
        email: m.email.clone().unwrap_or_default(),
    }
}

fn to_responsibility_view(idx: usize, item: &ResponsibilityItem) -> ResponsibilityView {
    let detail = lookup_responsibility_detail(&item.title);
    let deliverables_count = detail.deliverables.len();
    let detail_json = serde_json::to_string(&detail).unwrap_or_else(|_| "{}".to_owned());
    ResponsibilityView {
        code: format!("{:02}", idx + 1),
        is_lead: idx == 0,
        title: item.title.clone(),
        description: item.description.clone(),
        icon: item.icon.clone(),
        deliverables_count,
        detail_json,
    }
}

struct PresetDetail {
    key: &'static str,
    overview: &'static str,
    duties: &'static [&'static str],
    stakeholders: &'static [&'static str],
    deliverables: &'static [&'static str],
}

fn lookup_responsibility_detail(title: &str) -> ResponsibilityDetail {
    let lower = title.to_lowercase();
    let presets = [
        PresetDetail {
            key: "Administrative Coordination",
            overview: "Scriptus acts as the official liaison between student organizing teams and college governance, handling procedural clearances, budget sanctions, venue allocations, and approvals across GCET and GEI.",
            duties: &[
                "Process formal event sanction requests and route them through departmental HODs and Dean Academics",
                "Liaise with Dean Student Welfare (DSW) and Proctorial Board for security protocols and crowd clearances",
                "Coordinate venue reservations across auditoriums, seminar halls, and grounds to prevent scheduling conflicts",
                "Facilitate requisition requests for campus facilities, AV equipment, lighting, and power backup",
            ],
            stakeholders: &["Dean Student Welfare", "HODs & Academic Deans", "Estate & Security Office", "Student Societies"],
            deliverables: &["Signed Approval Dossiers", "Sanctioned Venue Permits", "Equipment Clearances"],
        },
        PresetDetail {
            key: "Official Communication",
            overview: "Scriptus serves as the central communication desk for formal notices, institutional announcements, guest relations, and structured correspondence across campus bodies.",
            duties: &[
                "Draft, review, and issue official college circulars, event notices, and inter-departmental announcements",
                "Manage official Scriptus PR communication desks and formal email correspondence",
                "Coordinate formal invitations and hospitality protocols for keynote speakers and visiting guests",
                "Align messaging between technical councils, cultural societies, and college leadership",
            ],
            stakeholders: &["College Directorate", "Invited Guests", "Department Councils", "Student Community"],
            deliverables: &["Official Campus Circulars", "Formal Invitation Packets", "Press Briefs"],
        },
        PresetDetail {
            key: "Documentation",
            overview: "Scriptus maintains audit-ready campus records, approval histories, protocol templates, and activity archives required for institutional records and accreditation reviews.",
            duties: &[
                "Maintain a centralized archive of signed approvals, event proposals, and administrative circulars",
                "Track event participant registries, attendance counts, and certificate issuance records",
                "Standardize official templates, letterheads, and document formats across college societies",
                "Supply historical activity portfolios and compliance records for annual NAAC and NBA reviews",
            ],
            stakeholders: &["IQAC & NAAC Cells", "Faculty Coordinators", "Society Heads", "Audit Officers"],
            deliverables: &["Accreditation Dossiers", "Event Archive", "Letterhead Templates"],
        },
        PresetDetail {
            key: "Event Reporting",
            overview: "Following every major campus event, Scriptus compiles post-event reports, media archives, budget reconciliation notes, and summary briefs for college publications.",
            duties: &[
                "Coordinate ground-level photography, videography, and official media capture during campus events",
                "Compile Post-Event Reports (PER) covering objectives, attendance counts, and outcomes",
                "Write summary briefs for college newsletters, annual magazines, and social updates",
                "Review participant feedback to document operational improvements for subsequent events",
            ],
            stakeholders: &["Editorial Board", "Department Committees", "Alumni Association", "Sponsors"],
            deliverables: &["Post-Event Reports", "Media Archives", "Newsletter Briefs"],
        },
        PresetDetail {
            key: "Organizational Support",
            overview: "Scriptus provides structural governance, stage protocol support, and on-ground coordination so student-led programs meet campus safety and administrative standards.",
            duties: &[
                "Brief student event organizers and volunteers on administrative procedures and campus protocol",
                "Coordinate guest reception, green-room logistics, and stage sequence during college gatherings",
                "Resolve real-time operational bottlenecks between organizing committees and support staff",
                "Ensure compliance with campus health, safety, fire regulations, and emergency contingencies",
            ],
            stakeholders: &["Organizing Committees", "Chief Guests", "Hospitality Desk", "Campus Operations"],
            deliverables: &["Protocol Checklists", "Ground Management Plans", "Guest Schedules"],
        },
    ];

    for p in &presets {
        let key_lower = p.key.to_lowercase();
        if lower.contains(&key_lower) || key_lower.contains(&lower) {
            return ResponsibilityDetail {
                title: title.to_owned(),
                overview: p.overview.to_owned(),
                duties: p.duties.to_vec(),
                stakeholders: p.stakeholders.to_vec(),
                deliverables: p.deliverables.to_vec(),
            };
        }
    }

    ResponsibilityDetail {
        title: title.to_owned(),
        overview: "Scriptus handles this function with structured institutional workflow across faculty mentors, administration, and student societies.".to_owned(),
        duties: vec![
            "Facilitate procedural approvals and administrative clearance",
            "Maintain formal correspondence across college desks",
            "Ensure compliance with institutional documentation standards",
            "Deliver verified post-activity reports to college authorities",
        ],
        stakeholders: vec!["Dean Office", "Faculty Mentors", "Student Societies", "Administration"],
        deliverables: vec!["Official Approvals", "Verified Documentation", "Archival Logs"],
    }
}

fn build_json_ld(site_url: &str) -> String {
    let val = serde_json::json!({
        "@context": "https://schema.org",
        "@graph": [{
            "@type": "Organization",
            "@id": format!("{site_url}/#organization"),
            "name": "Scriptus — Student Public Relations Club",
            "alternateName": [
                "Scriptus GCET",
                "Scriptus GEI",
                "PR Club GCET",
                "Public Relations Club Galgotias"
            ],
            "url": site_url,
            "logo": format!("{site_url}/logo.jpg"),
            "email": "Scriptus.gcet@gmail.com",
            "description": "Autonomous student-led Public Relations Club of Galgotias College of Engineering and Technology (GCET) & Galgotias Educational Institutions (GEI).",
            "sameAs": [
                "https://instagram.com/scriptus_pr",
                "https://linkedin.com/company/scriptus-pr",
                "https://twitter.com/scriptus_pr"
            ]
        }]
    });
    serde_json::to_string(&val).unwrap_or_else(|_| "{}".to_owned())
}
