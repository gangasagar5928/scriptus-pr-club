"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteSettings } from "@/types";

interface RegistrationSectionProps {
  settings: SiteSettings;
}

const BENEFITS = [
  {
    code: "01",
    title: "Administrative insight",
    description:
      "Learn how official college clearances, venue requests, and faculty approvals move through campus offices",
  },
  {
    code: "02",
    title: "Campus-wide network",
    description:
      "Work alongside student societies, branch coordinators, faculty mentors, and academic leadership",
  },
  {
    code: "03",
    title: "Documented portfolio",
    description:
      "Build verifiable event reporting experience, formal correspondence records, and PR tenure credit",
  },
];

export default function RegistrationSection({ settings }: RegistrationSectionProps) {
  const status = settings.registrationStatus || "open";

  return (
    <section
      id="registration"
      className="py-20 lg:py-24 px-6 border-b border-[#efe9de]/[0.08]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="bg-[#1c1a18] border border-[#efe9de]/[0.08] border-l-2 border-l-[#c9a449] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Heading, Status & Action */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-4 w-px bg-[#c9a449]" aria-hidden="true" />
              <span className="font-mono text-[12px] text-[#d8b96a] tabular-nums">
                04 · Recruitment
              </span>
              <span className="text-[#8a847a]">·</span>
              {status === "open" && (
                <span className="inline-flex items-center gap-2 font-mono text-[12px] text-[#4cc38a]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4cc38a]" />
                  <span>{settings.registrationDeadline || "Registrations open"}</span>
                </span>
              )}
              {status === "closed" && (
                <span className="inline-flex items-center gap-2 font-mono text-[12px] text-[#e5484d]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e5484d]" />
                  <span>Registrations closed</span>
                </span>
              )}
              {status === "coming_soon" && (
                <span className="inline-flex items-center gap-2 font-mono text-[12px] text-[#d8b96a]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d8b96a]" />
                  <span>Opening soon</span>
                </span>
              )}
            </div>

            <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.15] tracking-[-0.02em] font-normal text-[#efe9de] mb-3">
              {settings.registrationHeading || "Become a part of Scriptus"}
            </h2>

            <p className="text-[15px] leading-[1.6] text-[#aaa398] max-w-xl mb-8">
              {settings.registrationDescription ||
                "Interested in contributing to campus communication, event coordination, and official club activities at GCET and GEI? Submit your interest through our official registration form."}
            </p>

            {status === "open" && (
              <div>
                <a
                  href={settings.registrationUrl || "https://forms.google.com"}
                  target="_blank"
                  rel="noopener noreferrer external"
                  className="h-11 px-5 rounded-lg text-[14px] font-medium text-[#12110f] bg-[#efe9de] hover:bg-white transition-colors duration-150 ease-unslop active:scale-[0.98] inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a449]"
                >
                  <span>{settings.registrationButtonText || "Complete registration form"}</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </a>
                <p className="text-[12px] text-[#8a847a] mt-3">
                  Opens external form on a third-party platform ·{" "}
                  <Link
                    href="/privacy/"
                    className="text-[#aaa398] hover:text-[#efe9de] underline underline-offset-2 transition-colors"
                  >
                    Privacy policy
                  </Link>
                </p>
              </div>
            )}

            {status === "closed" && (
              <div className="bg-[#161513] border border-[#efe9de]/[0.08] rounded-xl p-5 max-w-lg">
                <p className="text-[14px] text-[#aaa398] leading-[1.6]">
                  {settings.closedMessage ||
                    "Registrations are currently closed for this term. Follow club announcements for upcoming cycles."}
                </p>
                {settings.contactEmail && (
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="mt-3 inline-block font-mono text-[12px] text-[#d8b96a] hover:text-[#efe9de] transition-colors"
                  >
                    {settings.contactEmail}
                  </a>
                )}
              </div>
            )}

            {status === "coming_soon" && (
              <div className="bg-[#161513] border border-[#efe9de]/[0.08] rounded-xl p-5 max-w-lg">
                <p className="text-[14px] text-[#aaa398] leading-[1.6]">
                  {settings.comingSoonMessage ||
                    "The recruitment cycle for the upcoming academic year will open shortly."}
                </p>
              </div>
            )}
          </div>

          {/* Right: 3 Structured Takeaways */}
          <div className="lg:col-span-5 space-y-3">
            {BENEFITS.map((item) => (
              <div
                key={item.code}
                className="bg-[#161513] border border-[#efe9de]/[0.06] rounded-xl p-4 flex items-start gap-3"
              >
                <span className="font-mono text-[12px] text-[#d8b96a] tabular-nums mt-0.5 shrink-0">
                  {item.code}
                </span>
                <div>
                  <h3 className="text-[14px] font-medium text-[#efe9de] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[#aaa398] leading-[1.5]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
