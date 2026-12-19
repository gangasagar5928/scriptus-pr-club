"use client";

import React from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiteContent, SiteSettings } from "@/types";
import { scrollToSection } from "@/lib/scroll";

interface HeroSectionProps {
  content: SiteContent;
  settings: SiteSettings;
}

const DISPATCH_STEPS = [
  {
    code: "01",
    desk: "Student club proposal",
    detail: "Event brief, budget & venue slot",
    status: "Verified",
  },
  {
    code: "02",
    desk: "Departmental HOD",
    detail: "Academic schedule & faculty endorsement",
    status: "Signed",
  },
  {
    code: "03",
    desk: "Dean Student Welfare",
    detail: "Auditorium, AV & crowd protocol",
    status: "Cleared",
  },
  {
    code: "04",
    desk: "Post-event dossier",
    detail: "Attendance log, press brief & archive",
    status: "Filed",
  },
];

export default function HeroSection({ content, settings }: HeroSectionProps) {
  return (
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 px-6 border-b border-[#efe9de]/[0.08] overflow-hidden">
      {/* Subtle stationery fountain pen visual on right edge, blended seamlessly into #161513 */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute right-0 top-0 h-full w-full lg:w-[62%] opacity-[0.22]"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 85% at 72% 48%, #000 35%, transparent 92%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 85% at 72% 48%, #000 35%, transparent 92%)",
          }}
        >
          <Image
            src="/hero-pen.webp"
            alt="Fountain pen resting on cream stationery paper"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#161513] via-[#161513]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161513] via-transparent to-[#161513]/60" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
        {/* Left: Editorial headline, factual summary, primary & secondary CTAs */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-4 w-px bg-[#c9a449]" aria-hidden="true" />
            <span className="font-mono text-[12px] text-[#aaa398] tracking-[0.01em]">
              Official PR Club · GCET &amp; GEI, Greater Noida
            </span>
          </div>

          <h1 className="font-serif text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.04] tracking-[-0.025em] font-normal text-[#efe9de] mb-5">
            Campus clearances and student outreach for GCET
          </h1>

          <p className="text-[17px] sm:text-[18px] leading-[1.6] text-[#aaa398] max-w-[34rem] mb-8">
            Scriptus is the student-led Public Relations Club of Galgotias College of Engineering &amp; Technology. We coordinate faculty approvals, official notices, venue permits, and event records across campus.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("registration")}
              className="h-11 px-5 rounded-lg text-[14px] font-medium text-[#12110f] bg-[#efe9de] hover:bg-white transition-colors duration-150 ease-unslop active:scale-[0.98] inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a449] cursor-pointer"
            >
              <span>{content.primaryCta || "Join Scriptus"}</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("heads")}
              className="h-11 px-5 rounded-lg text-[14px] font-medium text-[#efe9de] bg-[#262421] hover:bg-[#2f2c28] border border-[#efe9de]/[0.1] transition-colors duration-150 ease-unslop active:scale-[0.98] inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a449] cursor-pointer"
            >
              <span>Meet our team</span>
              <ArrowDown className="w-4 h-4 text-[#aaa398]" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Right: Signature moment — Scriptus Approval & Dispatch Dossier */}
        <div className="lg:col-span-5">
          <div className="bg-[#1c1a18]/95 border border-[#efe9de]/[0.09] rounded-2xl p-6 border-t-2 border-t-[#c9a449]">
            <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-[#efe9de]/[0.08]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-[#efe9de]/[0.14] bg-[#12110f] shrink-0">
                  <Image
                    src={settings.logoUrl || "/logo.jpg"}
                    alt="Scriptus seal"
                    width={36}
                    height={36}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
                <div>
                  <div className="text-[14px] font-medium text-[#efe9de]">
                    Clearance dossier
                  </div>
                  <div className="font-mono text-[12px] text-[#8a847a] tabular-nums">
                    GCET · Student Activity Centre
                  </div>
                </div>
              </div>
              <span className="font-mono text-[12px] text-[#d8b96a] tabular-nums shrink-0 whitespace-nowrap">
                4 stages
              </span>
            </div>

            <div className="space-y-2">
              {DISPATCH_STEPS.map((step) => (
                <div
                  key={step.code}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg bg-[#262421]/60 border border-[#efe9de]/[0.05]"
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-mono text-[12px] text-[#d8b96a] tabular-nums shrink-0">
                      {step.code}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium text-[#efe9de] truncate">
                        {step.desk}
                      </div>
                      <div className="text-[12px] text-[#8a847a] truncate">
                        {step.detail}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-[#aaa398] shrink-0 tabular-nums">
                    {step.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-[#efe9de]/[0.08] flex items-center justify-between text-[12px]">
              <span className="text-[#8a847a]">Contact desk</span>
              <span className="font-mono text-[#aaa398]">
                {settings.contactEmail || "Scriptus.gcet@gmail.com"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
