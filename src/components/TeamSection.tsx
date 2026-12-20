"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Mail, Linkedin, Twitter, Instagram, Github, Search } from "lucide-react";
import { TeamMember } from "@/types";

interface TeamSectionProps {
  members: TeamMember[];
}

export default function TeamSection({ members }: TeamSectionProps) {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const publishedMembers = useMemo(() => {
    return members.filter((m) => m.published);
  }, [members]);

  const heads = useMemo(() => {
    return publishedMembers
      .filter((m) => m.category === "head")
      .sort((a, b) => a.order - b.order);
  }, [publishedMembers]);

  const coordinators = useMemo(() => {
    return publishedMembers
      .filter((m) => m.category === "coordinator")
      .sort((a, b) => a.order - b.order);
  }, [publishedMembers]);

  const filteredCoordinators = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return coordinators;
    return coordinators.filter((item) => {
      return (
        item.name.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q) ||
        item.designation.toLowerCase().includes(q)
      );
    });
  }, [coordinators, searchQuery]);

  const renderSocialLinks = (member: TeamMember) => {
    const linkClass =
      "w-8 h-8 rounded-lg flex items-center justify-center text-[#8a847a] hover:text-[#efe9de] hover:bg-[#262421] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a449]";
    return (
      <div className="flex items-center gap-1">
        {member.instagram && (
          <a
            href={member.instagram}
            target="_blank"
            rel="noreferrer"
            className={linkClass}
            title="Instagram"
            aria-label={`${member.name} on Instagram`}
          >
            <Instagram className="w-4 h-4" strokeWidth={1.5} />
          </a>
        )}
        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noreferrer"
            className={linkClass}
            title="LinkedIn"
            aria-label={`${member.name} on LinkedIn`}
          >
            <Linkedin className="w-4 h-4" strokeWidth={1.5} />
          </a>
        )}
        {member.github && (
          <a
            href={member.github}
            target="_blank"
            rel="noreferrer"
            className={linkClass}
            title="GitHub"
            aria-label={`${member.name} on GitHub`}
          >
            <Github className="w-4 h-4" strokeWidth={1.5} />
          </a>
        )}
        {member.twitter && (
          <a
            href={member.twitter}
            target="_blank"
            rel="noreferrer"
            className={linkClass}
            title="Twitter"
            aria-label={`${member.name} on Twitter`}
          >
            <Twitter className="w-4 h-4" strokeWidth={1.5} />
          </a>
        )}
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className={linkClass}
            title="Email"
            aria-label={`Email ${member.name}`}
          >
            <Mail className="w-4 h-4" strokeWidth={1.5} />
          </a>
        )}
      </div>
    );
  };

  return (
    <section
      id="heads"
      className="py-20 lg:py-24 px-6 border-b border-[#efe9de]/[0.08]"
    >
      <div className="max-w-6xl mx-auto">
        {/* ================= 02. CLUB HEADS ================= */}
        <div className="mb-20">
          <div className="max-w-2xl mb-10">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-4 w-px bg-[#c9a449]" aria-hidden="true" />
              <span className="font-mono text-[12px] text-[#d8b96a] tabular-nums">
                02 · Leadership
              </span>
            </div>
            <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.15] tracking-[-0.02em] font-normal text-[#efe9de] mb-3">
              Club Heads
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#aaa398]">
              Guiding institutional communication, administrative liaison, and campus outreach
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {heads.map((head) => (
              <div
                key={head.id}
                className="bg-[#1c1a18] border border-[#efe9de]/[0.08] border-l-2 border-l-[#c9a449] rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start"
              >
                <div className="relative w-36 sm:w-40 aspect-[4/5] rounded-xl overflow-hidden border border-[#efe9de]/[0.08] bg-[#141311] shrink-0">
                  <Image
                    src={head.image || "/logo.jpg"}
                    alt={head.name}
                    width={400}
                    height={500}
                    loading="eager"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#141311]/90 via-[#141311]/30 to-transparent pointer-events-none" />
                </div>

                <div className="flex-1 flex flex-col justify-between self-stretch min-w-0">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-[12px] text-[#d8b96a]">
                        {head.designation || "Club Head"}
                      </span>
                      <span className="text-[#8a847a]">·</span>
                      <span className="font-mono text-[12px] text-[#8a847a]">
                        {head.department || "Core Leadership"}
                      </span>
                    </div>

                    <h3 className="font-serif text-[24px] leading-[1.2] font-normal text-[#efe9de] mb-3">
                      {head.name}
                    </h3>

                    {head.bio && (
                      <p className="text-[14px] leading-[1.6] text-[#aaa398]">
                        {head.bio}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 mt-5 border-t border-[#efe9de]/[0.08] flex items-center justify-between">
                    <span className="font-mono text-[12px] text-[#8a847a]">
                      Scriptus PR
                    </span>
                    {renderSocialLinks(head)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= 03. COORDINATORS ================= */}
        <div id="coordinators">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-4 w-px bg-[#c9a449]" aria-hidden="true" />
                <span className="font-mono text-[12px] text-[#d8b96a] tabular-nums">
                  03 · Team · {coordinators.length} coordinators
                </span>
              </div>
              <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.15] tracking-[-0.02em] font-normal text-[#efe9de] mb-2">
                Club Coordinators
              </h2>
              <p className="text-[15px] leading-[1.6] text-[#aaa398]">
                Managing documentation, student correspondence, and campus event coordination
              </p>
            </div>

            <div className="relative w-full sm:w-64 shrink-0">
              <Search
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8a847a] pointer-events-none"
                strokeWidth={1.5}
              />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search coordinators"
                className="w-full h-10 pl-9 pr-3 rounded-lg bg-[#1c1a18] border border-[#efe9de]/[0.08] text-[14px] text-[#efe9de] placeholder-[#8a847a] focus:outline-none focus:border-[#c9a449] transition-colors duration-150"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredCoordinators.map((coord) => (
              <div
                key={coord.id}
                className="bg-[#1c1a18] border border-[#efe9de]/[0.08] hover:border-[#efe9de]/[0.18] rounded-xl p-4 transition-colors duration-150 ease-unslop flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden border border-[#efe9de]/[0.06] bg-[#141311] mb-3">
                    {coord.image && coord.image !== "/logo.jpg" ? (
                      <>
                        <Image
                          src={coord.image}
                          alt={coord.name}
                          width={400}
                          height={500}
                          loading="eager"
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#141311]/90 via-[#141311]/30 to-transparent pointer-events-none" />
                      </>
                    ) : (
                      <div className="w-full h-full bg-[#161513] flex flex-col items-center justify-center p-4">
                        <div className="w-14 h-14 rounded-full border border-[#efe9de]/[0.12] bg-[#1c1a18] flex items-center justify-center font-serif text-[20px] text-[#efe9de] mb-2">
                          {coord.name
                            .split(" ")
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join("")}
                        </div>
                        <span className="font-mono text-[11px] text-[#8a847a]">
                          {coord.department || "Coordinator"}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <h4 className="text-[15px] font-medium text-[#efe9de] truncate">
                      {coord.name}
                    </h4>
                  </div>

                  <div className="font-mono text-[12px] text-[#8a847a] mb-2">
                    {coord.designation || "Coordinator"} · {coord.department || "GCET"}
                  </div>

                  {coord.bio && (
                    <p className="text-[13px] text-[#aaa398] leading-[1.5] line-clamp-2">
                      {coord.bio}
                    </p>
                  )}
                </div>

                <div className="pt-3 mt-4 border-t border-[#efe9de]/[0.06] flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#8a847a]">
                    Scriptus
                  </span>
                  {renderSocialLinks(coord)}
                </div>
              </div>
            ))}
          </div>

          {filteredCoordinators.length === 0 && (
            <div className="text-center py-12 bg-[#1c1a18] border border-[#efe9de]/[0.08] rounded-xl">
              <p className="text-[14px] text-[#8a847a]">
                No coordinators match &ldquo;{searchQuery}&rdquo;
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
