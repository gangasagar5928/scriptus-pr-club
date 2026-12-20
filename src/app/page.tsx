import React from "react";
import { getDatabase } from "@/lib/store";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhatWeDoSection from "@/components/WhatWeDoSection";
import TeamSection from "@/components/TeamSection";
import RegistrationSection from "@/components/RegistrationSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  const db = getDatabase();
  const { content, members, settings } = db;

  return (
    <main className="relative min-h-screen bg-[#161513] text-[#efe9de]">
      <Navbar settings={settings} />

      <HeroSection content={content} settings={settings} />

      <div id="about">
        <WhatWeDoSection content={content} />
      </div>

      <TeamSection members={members} />

      <RegistrationSection settings={settings} />

      <Footer settings={settings} />
    </main>
  );
}
