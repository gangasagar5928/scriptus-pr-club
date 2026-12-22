import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy and data handling disclosure for Scriptus — Student Public Relations Club (GCET • GEI), aligned with 2027 web privacy and Safe Browsing transparency standards.",
  alternates: {
    canonical: "/privacy/",
  },
};

const POLICY_SECTIONS = [
  {
    code: "01",
    title: "Operator identity & scope",
    body: [
      "This website is operated by Scriptus, an autonomous student-run Public Relations Club at Galgotias College of Engineering & Technology (GCET • GEI), Knowledge Park II, Greater Noida, UP 201310.",
      "It functions strictly as an informational showcase for student coordination workflows, club leadership, and event reporting. It is not the official university student portal, ERP system, or administrative login service.",
    ],
  },
  {
    code: "02",
    title: "Zero cookies, analytics & ad tracking",
    body: [
      "This static website sets zero first-party tracking cookies, loads zero third-party advertising networks, and embeds zero analytics scripts or Google Tag Manager containers.",
      "In accordance with Google Consent Mode frameworks heading into 2027, no behavioral profiling, ad personalization (ad_storage, analytics_storage, ad_user_data, ad_personalization), or cross-site tracking signals are collected or transmitted by this site. Fonts and assets are served locally from the same origin.",
    ],
  },
  {
    code: "03",
    title: "Hosting infrastructure & security headers",
    body: [
      "The site is served as static files over Cloudflare Workers Static Assets (club.scriptus-gcet.workers.dev). Cloudflare processes transient HTTP connection metadata (such as IP address and request headers) at the network edge strictly for availability, DDoS mitigation, and TLS transport security.",
      "Responses enforce strict transport security, clickjacking protection (X-Frame-Options: DENY), strict referrer policy, disabled sensor permissions, and Content Security Policy rules aligned with modern Chrome 2027 cryptographic and security standards.",
    ],
  },
  {
    code: "04",
    title: "External links & recruitment forms",
    body: [
      "Coordinator social profiles (Instagram, LinkedIn, GitHub, X/Twitter) and the club recruitment button link to external third-party platforms operated independently of Scriptus.",
      "When opening an external Google Form or third-party service, that platform's own privacy policy applies—including Google's updated cross-service and AI personalization settings if you are signed into a Google account. Never submit university portal passwords or sensitive financial data on external club forms.",
    ],
  },
  {
    code: "05",
    title: "Public directory & AI crawler transparency",
    body: [
      "Coordinator names, academic branches, portraits, and public social handles listed on this site are published with member consent for campus outreach. Standard search engine indexing rules are published in /robots.txt and /sitemap.xml.",
      "Because publicly accessible web pages may be indexed by search engines and automated AI training crawlers under platform policies effective in 2027, Scriptus publishes only non-sensitive club role details and never displays personal phone numbers, residential addresses, or private student IDs.",
    ],
  },
  {
    code: "06",
    title: "Corrections & removal requests",
    body: [
      "Any student coordinator, faculty member, or visitor may request updates, corrections, or immediate removal of their name, portrait, or social link by emailing Scriptus.gcet@gmail.com.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  const { settings } = getDatabase();

  return (
    <main className="min-h-screen bg-[#161513] text-[#efe9de]">
      <Navbar settings={settings} />

      <div className="pt-28 pb-20 px-6 border-b border-[#efe9de]/[0.08]">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[13px] text-[#aaa398] hover:text-[#efe9de] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Back to home</span>
          </Link>

          <div className="flex items-center gap-3 mb-3">
            <span className="h-4 w-px bg-[#c9a449]" aria-hidden="true" />
            <span className="font-mono text-[12px] text-[#d8b96a] tabular-nums">
              Policy · Effective January 1, 2027
            </span>
          </div>

          <h1 className="font-serif text-[36px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] font-normal text-[#efe9de] mb-4">
            Privacy Policy
          </h1>
          <p className="text-[15px] leading-[1.6] text-[#aaa398] mb-10">
            Clear disclosure of how this website operates, what edge metadata is processed, and how external links and third-party services are handled for 2027 web standards.
          </p>

          <div className="space-y-4">
            {POLICY_SECTIONS.map((sec) => (
              <section
                key={sec.code}
                className="bg-[#1c1a18] border border-[#efe9de]/[0.08] rounded-xl p-6"
              >
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono text-[12px] text-[#d8b96a] tabular-nums">
                    {sec.code}
                  </span>
                  <h2 className="text-[17px] font-medium text-[#efe9de]">
                    {sec.title}
                  </h2>
                </div>
                <div className="space-y-3">
                  {sec.body.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[14px] leading-[1.65] text-[#aaa398]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#efe9de]/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-[#8a847a]">
            <span>Last updated: December 22, 2026</span>
            <Link
              href="/terms/"
              className="text-[#d8b96a] hover:text-[#efe9de] transition-colors"
            >
              Read Terms &amp; Third-Party Disclosure
            </Link>
          </div>
        </div>
      </div>

      <Footer settings={settings} />
    </main>
  );
}
