"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Mail, MapPin, ArrowUp, Instagram, Linkedin, Twitter } from "lucide-react";
import { SiteSettings } from "@/types";
import { scrollToSection } from "@/lib/scroll";

interface FooterProps {
  settings: SiteSettings;
}

export default function Footer({ settings }: FooterProps) {
  const pathname = usePathname();
  const router = useRouter();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateSection = (id: string) => {
    if (pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }
    scrollToSection(id);
  };

  return (
    <footer className="bg-[#12110f] text-[#8a847a] pt-16 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-[#efe9de]/[0.12] bg-[#1c1a18] shrink-0">
                <Image
                  src={settings.logoUrl || "/logo.jpg"}
                  alt="Scriptus Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-[16px] font-medium text-[#efe9de]">
                  {settings.clubName || "Scriptus"}
                </div>
                <div className="font-mono text-[12px] text-[#8a847a]">
                  {settings.collegeName || "Galgotias College of Engineering & Technology (GCET) • GEI"}
                </div>
              </div>
            </div>

            <p className="text-[14px] text-[#aaa398] max-w-md leading-[1.6]">
              Strengthening communication between students, faculty, and college administration across official campus initiatives
            </p>

            <div className="space-y-2 pt-1">
              {settings.contactEmail && (
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="flex items-center gap-2 text-[13px] text-[#aaa398] hover:text-[#efe9de] transition-colors w-fit"
                >
                  <Mail className="w-4 h-4 text-[#8a847a] shrink-0" strokeWidth={1.5} />
                  <span>{settings.contactEmail}</span>
                </a>
              )}
              {settings.location && (
                <div className="flex items-start gap-2 text-[13px] text-[#8a847a]">
                  <MapPin className="w-4 h-4 text-[#8a847a] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>{settings.location}</span>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-[13px] font-medium text-[#efe9de] mb-4">
              Sections
            </h4>
            <ul className="space-y-2 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={() => navigateSection("about")}
                  className="text-[#aaa398] hover:text-[#efe9de] transition-colors cursor-pointer text-left"
                >
                  What we do
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateSection("heads")}
                  className="text-[#aaa398] hover:text-[#efe9de] transition-colors cursor-pointer text-left"
                >
                  Club heads
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateSection("coordinators")}
                  className="text-[#aaa398] hover:text-[#efe9de] transition-colors cursor-pointer text-left"
                >
                  Coordinators
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateSection("registration")}
                  className="text-[#aaa398] hover:text-[#efe9de] transition-colors cursor-pointer text-left"
                >
                  Registration
                </button>
              </li>
            </ul>
          </div>

          {/* Policies & Social */}
          <div className="md:col-span-3 space-y-6">
            <div>
              <h4 className="text-[13px] font-medium text-[#efe9de] mb-4">
                Policies
              </h4>
              <ul className="space-y-2 text-[14px]">
                <li>
                  <Link
                    href="/privacy/"
                    className="text-[#aaa398] hover:text-[#efe9de] transition-colors"
                  >
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms/"
                    className="text-[#aaa398] hover:text-[#efe9de] transition-colors"
                  >
                    Terms &amp; disclosure
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[13px] font-medium text-[#efe9de] mb-3">
                Social
              </h4>
              <div className="flex items-center gap-2">
                {settings.instagramUrl && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-[#1c1a18] border border-[#efe9de]/[0.08] text-[#8a847a] hover:text-[#efe9de] hover:border-[#efe9de]/[0.18] flex items-center justify-center transition-colors"
                    title="Instagram"
                    aria-label="Scriptus on Instagram"
                  >
                    <Instagram className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                )}
                {settings.linkedinUrl && (
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-[#1c1a18] border border-[#efe9de]/[0.08] text-[#8a847a] hover:text-[#efe9de] hover:border-[#efe9de]/[0.18] flex items-center justify-center transition-colors"
                    title="LinkedIn"
                    aria-label="Scriptus on LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                )}
                {settings.twitterUrl && (
                  <a
                    href={settings.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-[#1c1a18] border border-[#efe9de]/[0.08] text-[#8a847a] hover:text-[#efe9de] hover:border-[#efe9de]/[0.18] flex items-center justify-center transition-colors"
                    title="Twitter"
                    aria-label="Scriptus on Twitter"
                  >
                    <Twitter className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Institutional Notice */}
        <div className="py-5 border-t border-[#efe9de]/[0.06] text-[12px] text-[#8a847a] leading-[1.6]">
          <p>
            <strong className="font-medium text-[#aaa398]">Institutional Notice:</strong> Scriptus is an autonomous student society at Galgotias College of Engineering &amp; Technology (GCET • GEI), Greater Noida. This website serves strictly as an informational portfolio for student club events, public relations documentation, and student coordinator profiles. This website is not a student account portal and never collects student credentials or campus accounts.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#efe9de]/[0.08] flex flex-col sm:flex-row items-center justify-between text-[12px] text-[#8a847a] gap-4">
          <p>© {new Date().getFullYear()} Scriptus — Student Public Relations Club</p>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[12px]">GCET • Greater Noida</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="w-8 h-8 rounded-lg bg-[#1c1a18] border border-[#efe9de]/[0.08] text-[#8a847a] hover:text-[#efe9de] flex items-center justify-center transition-colors cursor-pointer"
              title="Back to top"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
