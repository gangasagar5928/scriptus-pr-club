"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SiteSettings } from "@/types";
import { scrollToSection, initCleanUrl } from "@/lib/scroll";

interface NavbarProps {
  settings: SiteSettings;
}

export default function Navbar({ settings }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    initCleanUrl();

    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Mandate", id: "what-we-do" },
    { label: "Club heads", id: "heads" },
    { label: "Coordinators", id: "coordinators" },
    { label: "Registration", id: "registration" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    targetId: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (pathname !== "/") {
      router.push(`/#${targetId}`);
      return;
    }
    scrollToSection(targetId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-colors duration-150 ease-unslop ${
        scrolled
          ? "bg-[#161513]/95 backdrop-blur-sm border-b border-[#efe9de]/[0.08]"
          : "bg-[#161513]/80 backdrop-blur-sm border-b border-[#efe9de]/[0.04]"
      }`}
    >
      <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a449] rounded-md"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden border border-[#efe9de]/[0.14] bg-[#1c1a18] shrink-0">
            <Image
              src={settings.logoUrl || "/logo.jpg"}
              alt="Scriptus emblem"
              width={32}
              height={32}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-sans text-[17px] font-medium tracking-[-0.01em] text-[#efe9de]">
              {settings.clubName || "Scriptus"}
            </span>
            <span className="hidden sm:inline font-mono text-[12px] text-[#8a847a] tabular-nums">
              GCET
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={(e) => handleNavClick(e, link.id)}
              className="h-9 px-3 rounded-lg text-[14px] font-normal text-[#aaa398] hover:text-[#efe9de] hover:bg-[#262421] transition-colors duration-150 ease-unslop focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a449] cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={(e) => handleNavClick(e, "registration")}
            className="h-9 px-4 rounded-lg text-[14px] font-medium text-[#12110f] bg-[#efe9de] hover:bg-white transition-colors duration-150 ease-unslop active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a449] cursor-pointer"
          >
            Join Scriptus
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-[#aaa398] hover:text-[#efe9de] hover:bg-[#262421] transition-colors duration-150 ease-unslop"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? (
            <X className="w-4 h-4" strokeWidth={1.5} />
          ) : (
            <Menu className="w-4 h-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#12110f] border-b border-[#efe9de]/[0.08] px-6 py-4 space-y-2">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={(e) => handleNavClick(e, link.id)}
                className="h-10 px-3 rounded-lg text-left text-[14px] text-[#aaa398] hover:text-[#efe9de] hover:bg-[#262421] transition-colors duration-150 ease-unslop cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#efe9de]/[0.08]">
            <button
              type="button"
              onClick={(e) => handleNavClick(e, "registration")}
              className="w-full h-10 px-4 rounded-lg text-[14px] font-medium text-[#12110f] bg-[#efe9de] hover:bg-white transition-colors duration-150 ease-unslop cursor-pointer"
            >
              Join Scriptus
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
