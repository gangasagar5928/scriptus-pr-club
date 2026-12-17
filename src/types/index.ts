export type MemberCategory = "head" | "coordinator";

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  category: MemberCategory;
  department: string;
  image: string;
  bio?: string;
  order: number;
  published: boolean;
  email?: string;
  linkedin?: string;
  twitter?: string;
  instagram?: string;
  github?: string;
}

export interface ResponsibilityItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  helper?: string;
}

export interface SiteContent {
  heroBadge: string;
  heroTitle: string;
  heroTagline: string;
  heroDescription: string;
  primaryCta: string;
  secondaryCta: string;
  aboutTitle: string;
  aboutSubtitle: string;
  aboutDescription: string;
  responsibilitiesTitle: string;
  responsibilitiesSubtitle: string;
  responsibilities: ResponsibilityItem[];
  stats: StatItem[];
}

export type RegistrationStatus = "open" | "closed" | "coming_soon";

export interface SiteSettings {
  registrationStatus: RegistrationStatus;
  registrationUrl: string;
  registrationHeading: string;
  registrationDescription: string;
  registrationButtonText: string;
  registrationDeadline: string;
  closedMessage: string;
  comingSoonMessage: string;
  clubName: string;
  collegeName: string;
  contactEmail: string;
  location: string;
  logoUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
}

export interface ChangeLogEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
}

export interface DatabaseSchema {
  content: SiteContent;
  members: TeamMember[];
  settings: SiteSettings;
  logs: ChangeLogEntry[];
}
