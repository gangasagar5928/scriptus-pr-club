"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Users,
  Plus,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Upload,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  X,
  Mail,
  Linkedin,
} from "lucide-react";
import { TeamMember, MemberCategory } from "@/types";

export default function AdminTeamPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [activeTab, setActiveTab] = useState<MemberCategory>("head");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [editingMember, setEditingMember] = useState<Partial<TeamMember>>({
    name: "",
    designation: "",
    category: "head",
    department: "",
    image: "/logo.jpg",
    bio: "",
    published: true,
    email: "",
    linkedin: "",
    twitter: "",
    instagram: "",
    github: "",
  });
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await fetch("/api/team");
      const data = await res.json();
      setMembers(data.members || []);
    } catch (e) {
      console.error(e);
      setMessage({ type: "error", text: "Failed to load team roster" });
    } finally {
      setLoading(false);
    }
  };

  const currentList = members
    .filter((m) => m.category === activeTab)
    .sort((a, b) => a.order - b.order);

  const handleOpenCreate = () => {
    setModalMode("create");
    setEditingMember({
      name: "",
      designation: activeTab === "head" ? "Club Head" : "Coordinator",
      category: activeTab,
      department: activeTab === "head" ? "Core Leadership" : "IT",
      image: "/logo.jpg",
      bio: "",
      published: true,
      email: "",
      linkedin: "",
      twitter: "",
      instagram: "",
      github: "",
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (member: TeamMember) => {
    setModalMode("edit");
    setEditingMember({ ...member });
    setIsModalOpen(true);
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember.name?.trim()) return;

    try {
      const res = await fetch("/api/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: modalMode,
          member: editingMember,
        }),
      });

      if (!res.ok) throw new Error("Save failed");
      const data = await res.json();
      setMembers(data.members);
      setIsModalOpen(false);
      setMessage({
        type: "success",
        text: `Successfully ${modalMode === "create" ? "added" : "updated"} ${editingMember.name}!`,
      });
    } catch (e: any) {
      setMessage({ type: "error", text: e.message || "Failed to save member" });
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to remove ${name} from the team roster?`)) return;

    try {
      const res = await fetch("/api/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", memberId: id }),
      });

      if (!res.ok) throw new Error("Delete failed");
      const data = await res.json();
      setMembers(data.members);
      setMessage({ type: "success", text: `Removed ${name} from team.` });
    } catch (e: any) {
      setMessage({ type: "error", text: e.message || "Failed to remove member" });
    }
  };

  const handleTogglePublish = async (member: TeamMember) => {
    try {
      const updated = { ...member, published: !member.published };
      const res = await fetch("/api/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "update", member: updated }),
      });

      if (!res.ok) throw new Error("Update failed");
      const data = await res.json();
      setMembers(data.members);
      setMessage({
        type: "success",
        text: `${member.name} is now ${updated.published ? "visible" : "hidden"} on the public website.`,
      });
    } catch (e: any) {
      setMessage({ type: "error", text: "Failed to update visibility" });
    }
  };

  const handleMove = async (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= currentList.length) return;

    const itemA = currentList[index];
    const itemB = currentList[targetIndex];

    const orderMap: Record<string, number> = {
      [itemA.id]: itemB.order,
      [itemB.id]: itemA.order,
    };

    try {
      const res = await fetch("/api/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reorder", orderMap }),
      });

      if (!res.ok) throw new Error("Reorder failed");
      const data = await res.json();
      setMembers(data.members);
    } catch (e: any) {
      setMessage({ type: "error", text: "Failed to reorder members" });
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setUploadingImage(true);
    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      setEditingMember((prev) => ({ ...prev, image: data.url }));
    } catch (err: any) {
      alert("Image upload failed: " + err.message);
    } finally {
      setUploadingImage(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400">
        <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-[#D4AF37]" />
        <span>Loading team roster...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#D4AF37]">
            Section 03 & 04 Management
          </span>
          <h1 className="font-serif text-3xl font-bold text-white mt-1">Team & Coordinators</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Add, reorder, update photographs, or toggle public visibility of leadership and coordinators.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#060B18] bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:from-[#F3DC8C] hover:to-[#D4AF37] shadow-gold transition-all flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add {activeTab === "head" ? "Club Head" : "Coordinator"}</span>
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

      {/* Tabs */}
      <div className="flex items-center space-x-3 border-b border-white/10 pb-4">
        <button
          onClick={() => setActiveTab("head")}
          className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === "head"
              ? "bg-[#D4AF37] text-[#060B18] shadow-sm"
              : "bg-white/5 text-slate-300 hover:text-white"
          }`}
        >
          Club Heads ({members.filter((m) => m.category === "head").length})
        </button>
        <button
          onClick={() => setActiveTab("coordinator")}
          className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === "coordinator"
              ? "bg-[#D4AF37] text-[#060B18] shadow-sm"
              : "bg-white/5 text-slate-300 hover:text-white"
          }`}
        >
          Coordinators ({members.filter((m) => m.category === "coordinator").length})
        </button>
      </div>

      {/* Roster Table / Card List */}
      <div className="space-y-3">
        {currentList.map((member, idx) => (
          <div
            key={member.id}
            className={`bg-[#091124] border rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
              member.published ? "border-white/10" : "border-white/5 opacity-60 bg-black/40"
            }`}
          >
            {/* Left: Avatar & Info */}
            <div className="flex items-center space-x-4">
              {/* Order Controls */}
              <div className="flex flex-col space-y-1 text-slate-500">
                <button
                  onClick={() => handleMove(idx, "up")}
                  disabled={idx === 0}
                  className="p-1 hover:text-[#D4AF37] disabled:opacity-20"
                  title="Move Up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleMove(idx, "down")}
                  disabled={idx === currentList.length - 1}
                  className="p-1 hover:text-[#D4AF37] disabled:opacity-20"
                  title="Move Down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Avatar */}
              <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#D4AF37]/30 bg-[#060B18] shrink-0">
                <Image
                  src={member.image || "/logo.jpg"}
                  alt={member.name}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-serif text-base font-bold text-white">{member.name}</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-sky-300">
                    {member.department || "General"}
                  </span>
                  {!member.published && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-rose-950/60 text-rose-300 border border-rose-800/40">
                      Hidden
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{member.designation}</div>
                {member.bio && (
                  <p className="text-[11px] text-slate-500 max-w-lg truncate mt-1">{member.bio}</p>
                )}
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center space-x-2 self-end sm:self-center">
              <button
                onClick={() => handleTogglePublish(member)}
                className={`p-2 rounded-xl text-xs font-medium border transition-colors ${
                  member.published
                    ? "bg-emerald-950/30 border-emerald-500/30 text-emerald-400 hover:bg-emerald-950/60"
                    : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                }`}
                title={member.published ? "Publicly Visible (Click to Hide)" : "Hidden (Click to Publish)"}
              >
                {member.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>

              <button
                onClick={() => handleOpenEdit(member)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                title="Edit Member"
              >
                <Edit2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleDelete(member.id, member.name)}
                className="p-2 rounded-xl bg-rose-950/30 hover:bg-rose-950/60 border border-rose-900/40 text-rose-400 hover:text-rose-200 transition-colors"
                title="Remove Member"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {currentList.length === 0 && (
          <div className="py-12 text-center bg-white/[0.02] border border-white/5 rounded-2xl text-slate-400 text-xs">
            No {activeTab === "head" ? "club heads" : "coordinators"} in roster. Click &ldquo;Add{" "}
            {activeTab === "head" ? "Club Head" : "Coordinator"}&rdquo; above.
          </div>
        )}
      </div>

      {/* ================= EDIT / CREATE MODAL ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-[#091124] border-2 border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <h2 className="font-serif text-xl font-bold text-white">
                {modalMode === "create" ? "Add Team Member" : `Edit ${editingMember.name}`}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Role Category
                  </label>
                  <select
                    value={editingMember.category}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, category: e.target.value as MemberCategory })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="head">Club Head</option>
                    <option value="coordinator">Coordinator</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Department / Branch
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. IT, CS AIML, EE, Core"
                    value={editingMember.department}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, department: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Raghav Sharma"
                  value={editingMember.name}
                  onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Designation
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Club Head or Coordinator"
                  value={editingMember.designation}
                  onChange={(e) =>
                    setEditingMember({ ...editingMember, designation: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Photo Upload & Preview */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Profile Photograph
                </label>
                <div className="flex items-center space-x-4">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#D4AF37]/40 bg-[#060B18] shrink-0">
                    <Image
                      src={editingMember.image || "/logo.jpg"}
                      alt="Preview"
                      width={56}
                      height={56}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <input
                      type="text"
                      placeholder="Image URL or upload file below"
                      value={editingMember.image}
                      onChange={(e) =>
                        setEditingMember({ ...editingMember, image: e.target.value })
                      }
                      className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                    <label className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] font-medium text-slate-300 cursor-pointer transition-colors">
                      <Upload className="w-3 h-3 text-[#D4AF37]" />
                      <span>{uploadingImage ? "Uploading..." : "Upload New File"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Biography (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Short background, responsibilities, or academic focus."
                  value={editingMember.bio || ""}
                  onChange={(e) => setEditingMember({ ...editingMember, bio: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="member@scriptus.org"
                    value={editingMember.email || ""}
                    onChange={(e) => setEditingMember({ ...editingMember, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/..."
                    value={editingMember.linkedin || ""}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, linkedin: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Instagram URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://instagram.com/..."
                    value={editingMember.instagram || ""}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, instagram: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/..."
                    value={editingMember.github || ""}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, github: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-white/10">
                <label className="flex items-center space-x-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingMember.published ?? true}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, published: e.target.checked })
                    }
                    className="rounded bg-white/10 border-white/20 text-[#D4AF37] focus:ring-0"
                  />
                  <span>Publish on live website</span>
                </label>

                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-[#060B18] bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:from-[#F3DC8C] hover:to-[#D4AF37] shadow-gold transition-all"
                  >
                    {modalMode === "create" ? "Save & Publish" : "Update Member"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
