import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Terms & Third-Party Disclosure",
  description:
    "Terms of use and institutional third-party relationship disclosure for Scriptus — Student Public Relations Club (GCET • GEI).",
  alternates: {
    canonical: "/terms/",
  },
};

const DISCLOSURE_ITEMS = [
  {
    code: "01",
    title: "Third-party service & institutional relationship",
    text: "This website (club.scriptus-gcet.workers.dev) is independently operated on Cloudflare Workers by student members of Scriptus, an autonomous student society at Galgotias College of Engineering & Technology (GCET • GEI). It is not an official university enterprise portal, does not represent central campus IT infrastructure, and does not provide university account authentication.",
  },
  {
    code: "02",
    title: "Zero credential or software prompts",
    text: "This public website never requests student login passwords, email credentials, OTPs, payment details, or software downloads. Any recruitment intake is routed transparently through clearly labeled outbound links.",
  },
  {
    code: "03",
    title: "Informational purpose & accuracy",
    text: "Clearance stages, protocol outlines, and coordinator directories reflect student club coordination workflows and are maintained for informational clarity. Official institutional circulars and sanctions remain governed by college administration.",
  },
  {
    code: "04",
    title: "Contact & compliance",
    text: "Report inaccurate listings, dead links, or policy questions directly to Scriptus.gcet@gmail.com.",
  },
];

export default function TermsPage() {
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
              Disclosure · Effective January 1, 2027
            </span>
          </div>

          <h1 className="font-serif text-[36px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] font-normal text-[#efe9de] mb-4">
            Terms &amp; Third-Party Disclosure
          </h1>
          <p className="text-[15px] leading-[1.6] text-[#aaa398] mb-10">
            Explicit disclosure of website ownership, institutional affiliation boundaries, and safe-browsing commitments.
          </p>

          <div className="space-y-4">
            {DISCLOSURE_ITEMS.map((item) => (
              <section
                key={item.code}
                className="bg-[#1c1a18] border border-[#efe9de]/[0.08] rounded-xl p-6"
              >
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="font-mono text-[12px] text-[#d8b96a] tabular-nums">
                    {item.code}
                  </span>
                  <h2 className="text-[17px] font-medium text-[#efe9de]">
                    {item.title}
                  </h2>
                </div>
                <p className="text-[14px] leading-[1.65] text-[#aaa398]">
                  {item.text}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#efe9de]/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-[#8a847a]">
            <span>Last updated: December 22, 2026</span>
            <Link
              href="/privacy/"
              className="text-[#d8b96a] hover:text-[#efe9de] transition-colors"
            >
              Read Privacy Policy
            </Link>
          </div>
        </div>
      </div>

      <Footer settings={settings} />
    </main>
  );
}
