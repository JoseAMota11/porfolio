export type Localized = { en: string; es: string };

export type Experience = {
  id: string;
  company: string;
  role: Localized;
  start: string; // YYYY-MM
  end: string | null; // null = current
  location: string;
  mode: Localized;
  highlights: Localized[];
  note?: Localized;
};

export type Project = {
  id: string;
  name: Localized;
  description: Localized;
  stack: string[];
  websiteUrl: string;
  repoUrl: string;
  image?: string;
};

export type SkillGroup = {
  id: string;
  title: Localized;
  items: string[];
};

export type CertificationArea =
  | "security"
  | "frontend"
  | "javascript"
  | "backend"
  | "python"
  | "oop-languages"
  | "career";

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string; // YYYY-MM
  area: CertificationArea;
  credentialId: string;
  credentialUrl: string;
  image?: string;
  featured: boolean;
  urlStatus: string;
  linkedinCredentialId?: string;
  note?: string;
};

export type CertificationsData = {
  areas: Record<CertificationArea, string>;
  certifications: Certification[];
};
