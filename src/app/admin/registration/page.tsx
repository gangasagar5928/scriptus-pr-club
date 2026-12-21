"use client";

import React, { useState, useEffect } from "react";
import {
  Save,
  CheckCircle2,
  AlertCircle,
  Clock,
  ExternalLink,
  ClipboardCheck,
  RefreshCw,
  Eye,
} from "lucide-react";
import { SiteSettings, RegistrationStatus } from "@/types";

export default function AdminRegistrationPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/settings");
      const data = await res.json();
      setSettings(data.settings);
    } catch (e) {
      console.error(e);
      setMessage({ type: "error", text: "Failed to load registration settings" });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      if (!res.ok) throw new Error("Failed to save settings");
      setMessage({
        type: "success",
        text: `Registration status successfully updated to '${settings.registrationStatus.toUpperCase()}'!`,
      });
    } catch (e: any) {
      setMessage({ type: "error", text: e.message || "Failed to save registration settings" });
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="py-20 text-center text-slate-400">
        <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-[#D4AF37]" />
        <span>Loading registration settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#D4AF37]">
            Section 05 Management
          </span>
          <h1 className="font-serif text-3xl font-bold text-white mt-1">Registration Control</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Toggle recruitment status between Open, Closed, and Coming Soon, and set the target external form link.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#060B18] bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:from-[#F3DC8C] hover:to-[#D4AF37] shadow-gold transition-all disabled:opacity-50 flex items-center space-x-2"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Updating..." : "Publish Registration"}</span>
        </button>
      </div>

      {message && (
        <div
          className={`p-4 rounded-xl text-xs flex items-center space-x-2.5 ${
            message.type === "success"
              ? "bg-emerald-950/50 border border-emerald-500/40 text-emerald-200"
              : "bg-rose-950/50 border border-rose-500/40 text-rose-200"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Inputs (Left 2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Status Switcher Radio */}
          <div className="bg-[#091124] border border-white/10 rounded-2xl p-6 space-y-4">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
              Current Recruitment Status
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* OPEN */}
              <button
                type="button"
                onClick={() => setSettings({ ...settings, registrationStatus: "open" })}
                className={`p-4 rounded-xl border text-left transition-all ${
                  settings.registrationStatus === "open"
                    ? "bg-emerald-950/40 border-emerald-500 text-white shadow-sm ring-1 ring-emerald-500"
                    : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-bold text-xs uppercase text-emerald-400">Open</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Button is active and directs students to external registration form.
                </p>
              </button>

              {/* CLOSED */}
              <button
                type="button"
                onClick={() => setSettings({ ...settings, registrationStatus: "closed" })}
                className={`p-4 rounded-xl border text-left transition-all ${
                  settings.registrationStatus === "closed"
                    ? "bg-rose-950/40 border-rose-500 text-white shadow-sm ring-1 ring-rose-500"
                    : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="font-bold text-xs uppercase text-rose-400">Closed</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Displays closed notice banner with contact inquiry instructions.
                </p>
              </button>

              {/* COMING SOON */}
              <button
                type="button"
                onClick={() => setSettings({ ...settings, registrationStatus: "coming_soon" })}
                className={`p-4 rounded-xl border text-left transition-all ${
                  settings.registrationStatus === "coming_soon"
                    ? "bg-amber-950/40 border-amber-500 text-white shadow-sm ring-1 ring-amber-500"
                    : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="font-bold text-xs uppercase text-amber-400">Coming Soon</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Informs visitors that registration will launch for the upcoming term.
                </p>
              </button>
            </div>
          </div>

          {/* Form Link & Actions */}
          <div className="bg-[#091124] border border-white/10 rounded-2xl p-6 space-y-4">
            <h3 className="font-serif text-lg font-bold text-white border-b border-white/10 pb-3">
              Target URL & Button
            </h3>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                External Google Form URL (or Typeform / Microsoft Forms)
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="url"
                  required
                  placeholder="https://forms.google.com/..."
                  value={settings.registrationUrl}
                  onChange={(e) => setSettings({ ...settings, registrationUrl: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
                <a
                  href={settings.registrationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                  title="Test Link"
                >
                  <ExternalLink className="w-4 h-4 text-[#D4AF37]" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Action Button Text
                </label>
                <input
                  type="text"
                  value={settings.registrationButtonText}
                  onChange={(e) =>
                    setSettings({ ...settings, registrationButtonText: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Recruitment Deadline / Batch Tag
                </label>
                <input
                  type="text"
                  placeholder="e.g. Active • Batch 2026"
                  value={settings.registrationDeadline}
                  onChange={(e) =>
                    setSettings({ ...settings, registrationDeadline: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>
          </div>

          {/* Copy & Status Notice Messages */}
          <div className="bg-[#091124] border border-white/10 rounded-2xl p-6 space-y-4">
            <h3 className="font-serif text-lg font-bold text-white border-b border-white/10 pb-3">
              Section Copy & Notice Text
            </h3>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Section Heading
              </label>
              <input
                type="text"
                value={settings.registrationHeading}
                onChange={(e) =>
                  setSettings({ ...settings, registrationHeading: e.target.value })
                }
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Section Description
              </label>
              <textarea
                rows={2}
                value={settings.registrationDescription}
                onChange={(e) =>
                  setSettings({ ...settings, registrationDescription: e.target.value })
                }
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Message when Closed
              </label>
              <textarea
                rows={2}
                value={settings.closedMessage}
                onChange={(e) => setSettings({ ...settings, closedMessage: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Message when Coming Soon
              </label>
              <textarea
                rows={2}
                value={settings.comingSoonMessage}
                onChange={(e) =>
                  setSettings({ ...settings, comingSoonMessage: e.target.value })
                }
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>
        </div>

        {/* Live Preview Pane (Right 1 col) */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
            <Eye className="w-4 h-4" />
            <span>Live Section Preview</span>
          </div>

          <div className="bg-[#050914] border-2 border-[#D4AF37]/30 rounded-2xl p-6 text-center space-y-4 sticky top-6">
            <span
              className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                settings.registrationStatus === "open"
                  ? "bg-emerald-950/60 text-emerald-400 border border-emerald-500/40"
                  : settings.registrationStatus === "closed"
                  ? "bg-rose-950/60 text-rose-400 border border-rose-500/40"
                  : "bg-amber-950/60 text-amber-400 border border-amber-500/40"
              }`}
            >
              {settings.registrationStatus === "open"
                ? "Registrations Open"
                : settings.registrationStatus === "closed"
                ? "Registrations Closed"
                : "Opening Soon"}
            </span>

            <h4 className="font-serif text-lg font-bold text-white">
              {settings.registrationHeading}
            </h4>

            <p className="text-xs text-slate-400 leading-relaxed">
              {settings.registrationDescription}
            </p>

            {settings.registrationStatus === "open" && (
              <div className="pt-2">
                <div className="px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#060B18] bg-gradient-to-r from-[#D4AF37] to-[#E5C158] shadow-gold inline-flex items-center justify-center space-x-1">
                  <span>{settings.registrationButtonText}</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </div>
                <div className="text-[10px] text-slate-500 mt-2">
                  Target: {settings.registrationUrl}
                </div>
              </div>
            )}

            {settings.registrationStatus === "closed" && (
              <div className="p-3 bg-rose-950/30 border border-rose-500/30 rounded-xl text-[11px] text-rose-200">
                {settings.closedMessage}
              </div>
            )}

            {settings.registrationStatus === "coming_soon" && (
              <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-[11px] text-amber-200">
                {settings.comingSoonMessage}
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
