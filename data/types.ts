export type Localized = { en: string; es: string };

export type Pips = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type TileEnds = readonly [Pips, Pips];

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
  shortName: string;
  // 3 = React, 4 = Zod, 5 = Express, 6 = TypeScript
  tile: TileEnds;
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
  | "ai"
  | "career";

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string; // YYYY-MM
  area: CertificationArea;
  credentialId: string;
  credentialUrl: string;
  image: string;
  featured: boolean;
  urlStatus: "verified";
  linkedinCredentialId?: string;
  note?: string;
};

export type CertificationAreaLabels = {
  label: Localized;
  shortLabel: Localized;
};
