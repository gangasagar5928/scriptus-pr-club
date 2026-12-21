import React from "react";
import Link from "next/link";
import { getDatabase } from "@/lib/store";
import {
  Users,
  FileText,
  ClipboardCheck,
  Palette,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Clock,
  History,
  Activity,
  ArrowRight,
} from "lucide-react";



export default function AdminOverviewPage() {
  const db = getDatabase();
  const { content, members, settings, logs } = db;

  const headsCount = members.filter((m) => m.category === "head").length;
  const coordinatorsCount = members.filter((m) => m.category === "coordinator").length;
  const publishedCount = members.filter((m) => m.published).length;

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#D4AF37]">
            System Control Panel
          </span>
          <h1 className="font-serif text-3xl font-bold text-white mt-1">Dashboard Overview</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time management for Scriptus public website, team rosters, and application states.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/"
            target="_blank"
            className="px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider text-[#060B18] bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:from-[#F3DC8C] hover:to-[#D4AF37] shadow-gold transition-all flex items-center space-x-1.5"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Registration State Card */}
        <div className="bg-[#091124] border border-white/10 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400 uppercase tracking-wider mb-2">
            <span>Registration</span>
            <ClipboardCheck className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <div className="flex items-center space-x-2">
            {settings.registrationStatus === "open" && (
              <>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xl font-bold text-emerald-400">OPEN</span>
              </>
            )}
            {settings.registrationStatus === "closed" && (
              <>
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="text-xl font-bold text-rose-400">CLOSED</span>
              </>
            )}
            {settings.registrationStatus === "coming_soon" && (
              <>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="text-xl font-bold text-amber-400">COMING SOON</span>
              </>
            )}
          </div>
          <Link
            href="/admin/registration"
            className="mt-3 text-xs text-[#F3DC8C] hover:underline flex items-center space-x-1"
          >
            <span>Configure recruitment form</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Total Members Card */}
        <div className="bg-[#091124] border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400 uppercase tracking-wider mb-2">
            <span>Team Roster</span>
            <Users className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <div className="text-2xl font-bold text-white">
            {members.length}{" "}
            <span className="text-xs font-normal text-slate-400">
              ({headsCount} Heads, {coordinatorsCount} Coords)
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-400">
            {publishedCount} published on public website
          </div>
        </div>

        {/* Content Modules */}
        <div className="bg-[#091124] border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400 uppercase tracking-wider mb-2">
            <span>Responsibilities</span>
            <FileText className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <div className="text-2xl font-bold text-white">
            {content.responsibilities?.length || 0}{" "}
            <span className="text-xs font-normal text-slate-400">Pillars</span>
          </div>
          <div className="mt-2 text-xs text-slate-400">
            {content.stats?.length || 0} Key metrics configured
          </div>
        </div>

        {/* Database Status */}
        <div className="bg-[#091124] border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400 uppercase tracking-wider mb-2">
            <span>Storage Health</span>
            <Activity className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <div className="text-sm font-semibold text-emerald-400 flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>Persistent JSON DB</span>
          </div>
          <div className="mt-2 text-xs text-slate-400">
            Zero-code redeployment updates
          </div>
        </div>
      </div>

      {/* Quick Launchpad Sections */}
      <div>
        <h2 className="font-serif text-lg font-bold text-white mb-4">Management Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/admin/content"
            className="group bg-[#091124] hover:bg-white/[0.04] border border-white/10 hover:border-[#D4AF37]/50 rounded-2xl p-5 transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <FileText className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <h3 className="font-semibold text-sm text-white group-hover:text-[#F3DC8C] transition-colors">
              Content Management
            </h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Edit Hero, tagline, about narrative, responsibilities, and key stats.
            </p>
          </Link>

          <Link
            href="/admin/team"
            className="group bg-[#091124] hover:bg-white/[0.04] border border-white/10 hover:border-[#D4AF37]/50 rounded-2xl p-5 transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Users className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <h3 className="font-semibold text-sm text-white group-hover:text-[#F3DC8C] transition-colors">
              Team & Coordinators
            </h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Add, edit, remove, reorder, or toggle visibility of Heads and Coordinators.
            </p>
          </Link>

          <Link
            href="/admin/registration"
            className="group bg-[#091124] hover:bg-white/[0.04] border border-white/10 hover:border-[#D4AF37]/50 rounded-2xl p-5 transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <ClipboardCheck className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <h3 className="font-semibold text-sm text-white group-hover:text-[#F3DC8C] transition-colors">
              Registration Form
            </h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Update Google Form link, toggle Open/Closed/Coming Soon, and deadlines.
            </p>
          </Link>

          <Link
            href="/admin/branding"
            className="group bg-[#091124] hover:bg-white/[0.04] border border-white/10 hover:border-[#D4AF37]/50 rounded-2xl p-5 transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Palette className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <h3 className="font-semibold text-sm text-white group-hover:text-[#F3DC8C] transition-colors">
              Media & Branding
            </h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Upload club emblem, change institutional contact, and social links.
            </p>
          </Link>
        </div>
      </div>

      {/* Change History Audit Log */}
      <div className="bg-[#091124] border border-white/10 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <History className="w-4 h-4 text-[#D4AF37]" />
            <h2 className="font-serif text-base font-bold text-white">Recent Change History</h2>
          </div>
          <span className="text-xs text-slate-500">Latest administrative audit events</span>
        </div>

        <div className="divide-y divide-white/5 overflow-x-auto">
          {(logs || []).slice(0, 10).map((log) => (
            <div key={log.id} className="py-3 flex items-start justify-between text-xs gap-4">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-0.5 rounded">
                    {log.action}
                  </span>
                  <span className="text-slate-400">{log.user}</span>
                </div>
                <p className="text-slate-300 font-sans">{log.details}</p>
              </div>
              <span className="text-slate-500 font-mono text-[11px] whitespace-nowrap">
                {new Date(log.timestamp).toLocaleString()}
              </span>
            </div>
          ))}

          {(!logs || logs.length === 0) && (
            <div className="py-4 text-center text-slate-500 text-xs">No audit logs recorded yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}
