"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Users,
  ClipboardCheck,
  Palette,
  ExternalLink,
  LogOut,
  Shield,
} from "lucide-react";

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      if (typeof window !== "undefined") {
        localStorage.removeItem("scriptus_admin_token");
        localStorage.removeItem("scriptus_admin_email");
      }
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (e) {
      console.error("Logout failed", e);
    } finally {
      router.push("/login");
      router.refresh();
    }
  };

  const navLinks = [
    { label: "Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Content", href: "/admin/content", icon: FileText },
    { label: "Team Roster", href: "/admin/team", icon: Users },
    { label: "Registration", href: "/admin/registration", icon: ClipboardCheck },
    { label: "Branding", href: "/admin/branding", icon: Palette },
  ];

  return (
    <aside className="w-full md:w-64 bg-[#091124] border-b md:border-b-0 md:border-r border-white/10 shrink-0 flex flex-col justify-between">
      <div>
        {/* Brand Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#D4AF37]/50 p-0.5 bg-[#060B18]">
              <Image
                src="/logo.jpg"
                alt="Scriptus Logo"
                width={36}
                height={36}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div>
              <span className="font-serif text-lg font-bold text-white tracking-wider block">
                SCRIPTUS
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] block font-mono">
                Admin Control
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-1.5">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                  isActive
                    ? "bg-[#D4AF37] text-[#060B18] shadow-sm font-bold"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-[#060B18]" : "text-[#D4AF37]"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors border border-white/10"
        >
          <span className="flex items-center space-x-2">
            <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>View Public Site</span>
          </span>
          <span className="text-[10px] text-slate-500">Live</span>
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-medium text-rose-400 hover:text-rose-200 hover:bg-rose-950/30 transition-colors border border-rose-900/30"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
