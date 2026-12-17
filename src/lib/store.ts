import fs from "fs";
import path from "path";
import { DatabaseSchema, SiteContent, TeamMember, SiteSettings, ChangeLogEntry } from "@/types";

const DB_PATH = path.join(process.cwd(), "src", "data", "db.json");

export function getDatabase(): DatabaseSchema {
  try {
    if (fs.existsSync(DB_PATH)) {
      const fileData = fs.readFileSync(DB_PATH, "utf-8");
      return JSON.parse(fileData);
    }
  } catch (error) {
    console.error("Error reading db.json, returning empty structure:", error);
  }

  // Fallback defaults if file doesn't exist
  return {
    content: {
      heroBadge: "Official Public Relations Club",
      heroTitle: "Scriptus",
      heroTagline: "Connecting People. Communicating Purpose.",
      heroDescription: "Scriptus is the Public Relations Club dedicated to strengthening communication between students, faculty and college administration.",
      primaryCta: "Join Scriptus",
      secondaryCta: "Meet Our Team",
      aboutTitle: "Bridging The Campus Ecosystem",
      aboutSubtitle: "What We Do",
      aboutDescription: "Scriptus serves as a bridge between the club, faculty and college administration.",
      responsibilitiesTitle: "Core Responsibilities",
      responsibilitiesSubtitle: "Institutional excellence and coordination.",
      responsibilities: [],
      stats: [],
    },
    members: [],
    settings: {
      registrationStatus: "open",
      registrationUrl: "https://forms.google.com",
      registrationHeading: "Become a Part of Scriptus",
      registrationDescription: "Register your interest through our official form.",
      registrationButtonText: "Complete Registration Form",
      registrationDeadline: "Active",
      closedMessage: "Registrations are currently closed.",
      comingSoonMessage: "Registrations will open soon.",
      clubName: "Scriptus",
      collegeName: "College PR Club",
      contactEmail: "prclub.scriptus@college.edu",
      location: "Main Campus",
      logoUrl: "/logo.jpg",
      instagramUrl: "",
      linkedinUrl: "",
      twitterUrl: "",
    },
    logs: [],
  };
}

export function saveDatabase(data: DatabaseSchema): boolean {
  try {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Failed to save database:", error);
    return false;
  }
}

export function addLogEntry(action: string, details: string, user = "Admin") {
  const db = getDatabase();
  const entry: ChangeLogEntry = {
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    user,
    action,
    details,
  };
  db.logs = [entry, ...(db.logs || []).slice(0, 49)]; // keep latest 50 logs
  saveDatabase(db);
}
