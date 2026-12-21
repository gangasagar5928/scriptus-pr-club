"use client";

import React, { useState, useEffect } from "react";
import { Save, CheckCircle2, AlertCircle, Plus, Trash2, ArrowLeft, RefreshCw } from "lucide-react";
import { SiteContent, ResponsibilityItem, StatItem } from "@/types";
import Link from "next/link";

export default function AdminContentPage() {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const res = await fetch("/api/content");
      const data = await res.json();
      setContent(data.content);
    } catch (e) {
      console.error(e);
      setMessage({ type: "error", text: "Failed to load content" });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content) return;
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });

      if (!res.ok) throw new Error("Failed to save");
      setMessage({ type: "success", text: "Content successfully updated and published!" });
    } catch (e: any) {
      setMessage({ type: "error", text: e.message || "Failed to save content" });
    } finally {
      setSaving(false);
    }
  };

  const handleResponsibilityChange = (index: number, field: keyof ResponsibilityItem, val: string) => {
    if (!content) return;
    const updated = [...content.responsibilities];
    updated[index] = { ...updated[index], [field]: val };
    setContent({ ...content, responsibilities: updated });
  };

  const addResponsibility = () => {
    if (!content) return;
    const newItem: ResponsibilityItem = {
      id: `resp-${Date.now()}`,
      title: "New Responsibility",
      description: "Describe the key PR activity or coordination duty.",
      icon: "ShieldCheck",
    };
    setContent({ ...content, responsibilities: [...content.responsibilities, newItem] });
  };

  const removeResponsibility = (index: number) => {
    if (!content) return;
    const updated = content.responsibilities.filter((_, i) => i !== index);
    setContent({ ...content, responsibilities: updated });
  };

  const handleStatChange = (index: number, field: keyof StatItem, val: string) => {
    if (!content) return;
    const updated = [...content.stats];
    updated[index] = { ...updated[index], [field]: val };
    setContent({ ...content, stats: updated });
  };

  if (loading || !content) {
    return (
      <div className="py-20 text-center text-slate-400">
        <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-[#D4AF37]" />
        <span>Loading content configuration...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#D4AF37]">
            Section 01 & 02 Editor
          </span>
          <h1 className="font-serif text-3xl font-bold text-white mt-1">Content Management</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Update hero headlines, introductory copy, responsibilities, and key metrics without touching code.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#060B18] bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:from-[#F3DC8C] hover:to-[#D4AF37] shadow-gold transition-all disabled:opacity-50 flex items-center space-x-2"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Publishing..." : "Publish Content"}</span>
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

      <form onSubmit={handleSave} className="space-y-8">
        {/* ================= 1. HERO SECTION CONTENT ================= */}
        <div className="bg-[#091124] border border-white/10 rounded-2xl p-6 space-y-5">
          <h2 className="font-serif text-xl font-bold text-white border-b border-white/10 pb-3 flex items-center justify-between">
            <span>Hero & Introduction</span>
            <span className="text-xs font-mono font-normal text-[#D4AF37]">Section 01</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Hero Badge Text
              </label>
              <input
                type="text"
                value={content.heroBadge}
                onChange={(e) => setContent({ ...content, heroBadge: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Main Brand Title
              </label>
              <input
                type="text"
                value={content.heroTitle}
                onChange={(e) => setContent({ ...content, heroTitle: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Tagline
            </label>
            <input
              type="text"
              value={content.heroTagline}
              onChange={(e) => setContent({ ...content, heroTagline: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Introductory Description
            </label>
            <textarea
              rows={3}
              value={content.heroDescription}
              onChange={(e) => setContent({ ...content, heroDescription: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37] leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Primary Button Label
              </label>
              <input
                type="text"
                value={content.primaryCta}
                onChange={(e) => setContent({ ...content, primaryCta: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Secondary Button Label
              </label>
              <input
                type="text"
                value={content.secondaryCta}
                onChange={(e) => setContent({ ...content, secondaryCta: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>
        </div>

        {/* ================= 2. WHAT WE DO CONTENT ================= */}
        <div className="bg-[#091124] border border-white/10 rounded-2xl p-6 space-y-5">
          <h2 className="font-serif text-xl font-bold text-white border-b border-white/10 pb-3 flex items-center justify-between">
            <span>What We Do & Institutional Role</span>
            <span className="text-xs font-mono font-normal text-[#D4AF37]">Section 02</span>
          </h2>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Section Title
            </label>
            <input
              type="text"
              value={content.aboutSubtitle}
              onChange={(e) => setContent({ ...content, aboutSubtitle: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Role & Mandate Description
            </label>
            <textarea
              rows={3}
              value={content.aboutDescription}
              onChange={(e) => setContent({ ...content, aboutDescription: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37] leading-relaxed"
            />
          </div>
        </div>

        {/* ================= 3. RESPONSIBILITIES LIST ================= */}
        <div className="bg-[#091124] border border-white/10 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <h2 className="font-serif text-xl font-bold text-white">Core Responsibilities</h2>
              <p className="text-xs text-slate-400">
                The institutional pillars shown in the What We Do section.
              </p>
            </div>
            <button
              type="button"
              onClick={addResponsibility}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-[#F3DC8C] flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Pillar</span>
            </button>
          </div>

          <div className="space-y-4">
            {content.responsibilities.map((resp, idx) => (
              <div
                key={resp.id || idx}
                className="bg-white/[0.02] border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row gap-4 items-start"
              >
                <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 text-[#D4AF37] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  0{idx + 1}
                </div>

                <div className="flex-1 space-y-3 w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                        Title
                      </label>
                      <input
                        type="text"
                        value={resp.title}
                        onChange={(e) => handleResponsibilityChange(idx, "title", e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                        Icon
                      </label>
                      <select
                        value={resp.icon}
                        onChange={(e) => handleResponsibilityChange(idx, "icon", e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#091124] border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="ShieldCheck">ShieldCheck</option>
                        <option value="MessagesSquare">MessagesSquare</option>
                        <option value="FolderGit2">FolderGit2</option>
                        <option value="ClipboardList">ClipboardList</option>
                        <option value="Building2">Building2</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={resp.description}
                      onChange={(e) =>
                        handleResponsibilityChange(idx, "description", e.target.value)
                      }
                      className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeResponsibility(idx)}
                  className="p-2 text-rose-400 hover:text-rose-200 hover:bg-rose-950/30 rounded-lg transition-colors"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ================= 4. KEY STATS ================= */}
        <div className="bg-[#091124] border border-white/10 rounded-2xl p-6 space-y-5">
          <h2 className="font-serif text-xl font-bold text-white border-b border-white/10 pb-3">
            Impact Statistics
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {content.stats.map((stat, idx) => (
              <div key={stat.id || idx} className="bg-white/[0.02] border border-white/10 rounded-xl p-3 space-y-2">
                <div>
                  <label className="block text-[10px] uppercase text-slate-400">Value (e.g. 45+)</label>
                  <input
                    type="text"
                    value={stat.value}
                    onChange={(e) => handleStatChange(idx, "value", e.target.value)}
                    className="w-full px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs text-white focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-slate-400">Label</label>
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => handleStatChange(idx, "label", e.target.value)}
                    className="w-full px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs text-white focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-slate-400">Subtitle / Context</label>
                  <input
                    type="text"
                    value={stat.helper || ""}
                    onChange={(e) => handleStatChange(idx, "helper", e.target.value)}
                    className="w-full px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs text-white focus:border-[#D4AF37]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Save Trigger */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-[#060B18] bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:from-[#F3DC8C] hover:to-[#D4AF37] shadow-gold transition-all flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Publishing Updates..." : "Publish Content Updates"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
