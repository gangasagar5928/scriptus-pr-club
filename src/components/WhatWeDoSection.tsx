"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  MessagesSquare,
  FolderGit2,
  ClipboardList,
  Building2,
  Users,
  FileText,
  ChevronRight,
  Layers,
  X,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { SiteContent, ResponsibilityItem } from "@/types";

interface WhatWeDoSectionProps {
  content: SiteContent;
}

const RESPONSIBILITY_DETAILS: Record<
  string,
  {
    overview: string;
    duties: string[];
    stakeholders: string[];
    deliverables: string[];
  }
> = {
  "Administrative Coordination": {
    overview:
      "Scriptus acts as the official liaison between student organizing teams and college governance, handling procedural clearances, budget sanctions, venue allocations, and approvals across GCET and GEI.",
    duties: [
      "Process formal event sanction requests and route them through departmental HODs and Dean Academics",
      "Liaise with Dean Student Welfare (DSW) and Proctorial Board for security protocols and crowd clearances",
      "Coordinate venue reservations across auditoriums, seminar halls, and grounds to prevent scheduling conflicts",
      "Facilitate requisition requests for campus facilities, AV equipment, lighting, and power backup",
    ],
    stakeholders: ["Dean Student Welfare", "HODs & Academic Deans", "Estate & Security Office", "Student Societies"],
    deliverables: ["Signed Approval Dossiers", "Sanctioned Venue Permits", "Equipment Clearances"],
  },
  "Official Communication": {
    overview:
      "Scriptus serves as the central communication desk for formal notices, institutional announcements, guest relations, and structured correspondence across campus bodies.",
    duties: [
      "Draft, review, and issue official college circulars, event notices, and inter-departmental announcements",
      "Manage official Scriptus PR communication desks and formal email correspondence",
      "Coordinate formal invitations and hospitality protocols for keynote speakers and visiting guests",
      "Align messaging between technical councils, cultural societies, and college leadership",
    ],
    stakeholders: ["College Directorate", "Invited Guests", "Department Councils", "Student Community"],
    deliverables: ["Official Campus Circulars", "Formal Invitation Packets", "Press Briefs"],
  },
  Documentation: {
    overview:
      "Scriptus maintains audit-ready campus records, approval histories, protocol templates, and activity archives required for institutional records and accreditation reviews.",
    duties: [
      "Maintain a centralized archive of signed approvals, event proposals, and administrative circulars",
      "Track event participant registries, attendance counts, and certificate issuance records",
      "Standardize official templates, letterheads, and document formats across college societies",
      "Supply historical activity portfolios and compliance records for annual NAAC and NBA reviews",
    ],
    stakeholders: ["IQAC & NAAC Cells", "Faculty Coordinators", "Society Heads", "Audit Officers"],
    deliverables: ["Accreditation Dossiers", "Event Archive", "Letterhead Templates"],
  },
  "Event Reporting": {
    overview:
      "Following every major campus event, Scriptus compiles post-event reports, media archives, budget reconciliation notes, and summary briefs for college publications.",
    duties: [
      "Coordinate ground-level photography, videography, and official media capture during campus events",
      "Compile Post-Event Reports (PER) covering objectives, attendance counts, and outcomes",
      "Write summary briefs for college newsletters, annual magazines, and social updates",
      "Review participant feedback to document operational improvements for subsequent events",
    ],
    stakeholders: ["Editorial Board", "Department Committees", "Alumni Association", "Sponsors"],
    deliverables: ["Post-Event Reports", "Media Archives", "Newsletter Briefs"],
  },
  "Organizational Support": {
    overview:
      "Scriptus provides structural governance, stage protocol support, and on-ground coordination so student-led programs meet campus safety and administrative standards.",
    duties: [
      "Brief student event organizers and volunteers on administrative procedures and campus protocol",
      "Coordinate guest reception, green-room logistics, and stage sequence during college gatherings",
      "Resolve real-time operational bottlenecks between organizing committees and support staff",
      "Ensure compliance with campus health, safety, fire regulations, and emergency contingencies",
    ],
    stakeholders: ["Organizing Committees", "Chief Guests", "Hospitality Desk", "Campus Operations"],
    deliverables: ["Protocol Checklists", "Ground Management Plans", "Guest Schedules"],
  },
};

export default function WhatWeDoSection({ content }: WhatWeDoSectionProps) {
  const [selectedResp, setSelectedResp] = useState<ResponsibilityItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedResp(null);
      }
    };
    if (selectedResp) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedResp]);

  const getIcon = (iconName: string) => {
    const cls = "w-4 h-4 text-[#aaa398]";
    switch (iconName) {
      case "ShieldCheck":
        return <ShieldCheck className={cls} strokeWidth={1.5} />;
      case "MessagesSquare":
        return <MessagesSquare className={cls} strokeWidth={1.5} />;
      case "FolderGit2":
        return <FolderGit2 className={cls} strokeWidth={1.5} />;
      case "ClipboardList":
        return <ClipboardList className={cls} strokeWidth={1.5} />;
      case "Building2":
        return <Building2 className={cls} strokeWidth={1.5} />;
      default:
        return <Layers className={cls} strokeWidth={1.5} />;
    }
  };

  const getDetail = (title: string) => {
    for (const [key, val] of Object.entries(RESPONSIBILITY_DETAILS)) {
      if (
        title.toLowerCase().includes(key.toLowerCase()) ||
        key.toLowerCase().includes(title.toLowerCase())
      ) {
        return val;
      }
    }
    return {
      overview:
        "Scriptus handles this function with structured institutional workflow across faculty mentors, administration, and student societies.",
      duties: [
        "Facilitate procedural approvals and administrative clearance",
        "Maintain formal correspondence across college desks",
        "Ensure compliance with institutional documentation standards",
        "Deliver verified post-activity reports to college authorities",
      ],
      stakeholders: ["Dean Office", "Faculty Mentors", "Student Societies", "Administration"],
      deliverables: ["Official Approvals", "Verified Documentation", "Archival Logs"],
    };
  };

  const responsibilities = content.responsibilities || [];

  return (
    <section
      id="what-we-do"
      className="py-20 lg:py-24 px-6 border-b border-[#efe9de]/[0.08]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-4 w-px bg-[#c9a449]" aria-hidden="true" />
            <span className="font-mono text-[12px] text-[#d8b96a] tabular-nums">
              01 · Mandate &amp; workflow
            </span>
          </div>
          <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.15] tracking-[-0.02em] font-normal text-[#efe9de] mb-3">
            {content.aboutSubtitle || "What We Do"}
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#aaa398]">
            Scriptus connects student organizations, faculty mentors, and college administration across GCET and GEI. We manage formal event permissions, official circulars, documentation, and institutional representation
          </p>
        </div>

        {/* Connectivity Architecture Panel */}
        <div className="mb-16 bg-[#1c1a18] border border-[#efe9de]/[0.08] rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#efe9de]/[0.08]">
            <h3 className="text-[16px] font-medium text-[#efe9de]">
              How Scriptus connects campus stakeholders
            </h3>
            <span className="font-mono text-[12px] text-[#8a847a]">
              Three-desk clearance path
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {/* Step 1 */}
            <div className="bg-[#161513] border border-[#efe9de]/[0.08] rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-lg bg-[#262421] border border-[#efe9de]/[0.08] flex items-center justify-center">
                    <Users className="w-4 h-4 text-[#aaa398]" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-[12px] text-[#8a847a] tabular-nums">
                    Stage 01
                  </span>
                </div>
                <h4 className="text-[15px] font-medium text-[#efe9de] mb-1.5">
                  Students &amp; clubs
                </h4>
                <p className="text-[13px] leading-[1.55] text-[#aaa398]">
                  Event proposals, club fests, and cross-branch initiatives seeking formal clearance
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#efe9de]/[0.06] flex items-center justify-between text-[12px] text-[#8a847a]">
                <span>Proposals &amp; requisitions</span>
                <ArrowRight className="w-3.5 h-3.5 hidden md:block" strokeWidth={1.5} />
              </div>
            </div>

            {/* Step 2: Scriptus Hub */}
            <div className="bg-[#262421]/70 border border-[#efe9de]/[0.14] border-t-2 border-t-[#c9a449] rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-lg bg-[#1c1a18] border border-[#c9a449]/40 flex items-center justify-center">
                    <FileText className="w-4 h-4 text-[#d8b96a]" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-[12px] text-[#d8b96a] tabular-nums">
                    Central bridge
                  </span>
                </div>
                <h4 className="text-[15px] font-medium text-[#efe9de] mb-1.5">
                  Scriptus PR desk
                </h4>
                <p className="text-[13px] leading-[1.55] text-[#aaa398]">
                  Vetting documents, routing official correspondence, tracking approvals, and filing reports
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#efe9de]/[0.08] flex items-center justify-between text-[12px] text-[#d8b96a]">
                <span>Verification &amp; dispatch</span>
                <ArrowRight className="w-3.5 h-3.5 hidden md:block" strokeWidth={1.5} />
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-[#161513] border border-[#efe9de]/[0.08] rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-lg bg-[#262421] border border-[#efe9de]/[0.08] flex items-center justify-center">
                    <Building2 className="w-4 h-4 text-[#aaa398]" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-[12px] text-[#8a847a] tabular-nums">
                    Stage 03
                  </span>
                </div>
                <h4 className="text-[15px] font-medium text-[#efe9de] mb-1.5">
                  Faculty &amp; administration
                </h4>
                <p className="text-[13px] leading-[1.55] text-[#aaa398]">
                  HODs, deans, security, venue in-charges, and college directorate issuing formal sanctions
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#efe9de]/[0.06] text-[12px] text-[#8a847a]">
                Signed sanctions &amp; governance
              </div>
            </div>
          </div>
        </div>

        {/* 5 Core Responsibilities (1 wide featured + 2x2 grid = balanced layout) */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
            <div>
              <h3 className="font-serif text-[24px] sm:text-[28px] leading-[1.2] tracking-[-0.015em] font-normal text-[#efe9de]">
                {content.responsibilitiesTitle || "Core responsibilities"}
              </h3>
            </div>
            <p className="text-[13px] text-[#8a847a] max-w-md">
              Select any operation to inspect stakeholders, workflow steps, and deliverables
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {responsibilities.map((resp, idx) => {
              const isLead = idx === 0;
              return (
                <button
                  key={resp.id || idx}
                  onClick={() => setSelectedResp(resp)}
                  type="button"
                  className={`group text-left bg-[#1c1a18] hover:bg-[#22201d] border border-[#efe9de]/[0.08] hover:border-[#efe9de]/[0.18] rounded-xl p-6 transition-colors duration-150 ease-unslop focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a449] cursor-pointer flex flex-col justify-between ${
                    isLead ? "md:col-span-2 border-l-2 border-l-[#c9a449]" : ""
                  }`}
                >
                  <div className={isLead ? "md:flex md:items-start md:justify-between md:gap-8" : ""}>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-[#262421] border border-[#efe9de]/[0.08] flex items-center justify-center shrink-0">
                            {getIcon(resp.icon)}
                          </div>
                          <span className="font-mono text-[12px] text-[#8a847a] tabular-nums">
                            0{idx + 1}
                          </span>
                        </div>
                        {!isLead && (
                          <ChevronRight
                            className="w-4 h-4 text-[#8a847a] group-hover:text-[#efe9de] transition-colors duration-150"
                            strokeWidth={1.5}
                          />
                        )}
                      </div>

                      <h4 className="text-[17px] font-medium text-[#efe9de] mb-2">
                        {resp.title}
                      </h4>
                      <p className="text-[14px] leading-[1.6] text-[#aaa398] max-w-2xl">
                        {resp.description}
                      </p>
                    </div>

                    {isLead && (
                      <div className="mt-4 md:mt-0 md:self-end shrink-0 flex items-center gap-2 text-[13px] font-medium text-[#d8b96a]">
                        <span>View protocol</span>
                        <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                    )}
                  </div>

                  {!isLead && (
                    <div className="mt-5 pt-3 border-t border-[#efe9de]/[0.06] flex items-center justify-between text-[13px] text-[#8a847a] group-hover:text-[#efe9de] transition-colors duration-150">
                      <span>View protocol</span>
                      <span className="font-mono text-[12px] tabular-nums">
                        {getDetail(resp.title).deliverables.length} deliverables
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Protocol Detail Modal */}
      {selectedResp && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#12110f]/85 backdrop-blur-sm"
          onClick={() => setSelectedResp(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#1c1a18] border border-[#efe9de]/[0.14] border-t-2 border-t-[#c9a449] rounded-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedResp(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-lg bg-[#262421] hover:bg-[#302d29] border border-[#efe9de]/[0.08] text-[#aaa398] hover:text-[#efe9de] flex items-center justify-center transition-colors duration-150 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <div className="flex items-start gap-4 mb-6 pr-10">
              <div className="w-10 h-10 rounded-lg bg-[#262421] border border-[#efe9de]/[0.08] flex items-center justify-center shrink-0">
                {getIcon(selectedResp.icon)}
              </div>
              <div>
                <div className="font-mono text-[12px] text-[#d8b96a] mb-1">
                  Protocol specification
                </div>
                <h3 className="font-serif text-[26px] leading-[1.15] font-normal text-[#efe9de]">
                  {selectedResp.title}
                </h3>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-[#161513] border border-[#efe9de]/[0.08] rounded-xl p-4">
                <div className="text-[12px] font-medium text-[#8a847a] mb-1.5">
                  Overview
                </div>
                <p className="text-[14px] text-[#efe9de] leading-[1.6]">
                  {getDetail(selectedResp.title).overview}
                </p>
              </div>

              <div>
                <div className="text-[12px] font-medium text-[#8a847a] mb-3">
                  Core execution duties
                </div>
                <ul className="space-y-2">
                  {getDetail(selectedResp.title).duties.map((duty, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[14px] text-[#aaa398] bg-[#161513] p-3 rounded-lg border border-[#efe9de]/[0.06]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#d8b96a] shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span className="leading-[1.55]">{duty}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#161513] border border-[#efe9de]/[0.08] p-4 rounded-xl">
                  <div className="text-[12px] font-medium text-[#8a847a] mb-2.5">
                    Primary stakeholders
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {getDetail(selectedResp.title).stakeholders.map((s, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md text-[12px] bg-[#262421] border border-[#efe9de]/[0.08] text-[#efe9de]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-[#161513] border border-[#efe9de]/[0.08] p-4 rounded-xl">
                  <div className="text-[12px] font-medium text-[#8a847a] mb-2.5">
                    Official deliverables
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {getDetail(selectedResp.title).deliverables.map((d, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md text-[12px] bg-[#262421] border border-[#c9a449]/30 text-[#d8b96a]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#efe9de]/[0.08] flex items-center justify-between">
              <span className="font-mono text-[12px] text-[#8a847a]">
                Scriptus PR Protocol · GCET &amp; GEI
              </span>
              <button
                type="button"
                onClick={() => setSelectedResp(null)}
                className="h-9 px-4 rounded-lg text-[13px] font-medium bg-[#efe9de] text-[#12110f] hover:bg-white transition-colors duration-150 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
