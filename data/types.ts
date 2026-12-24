export type Localized = { en: string; es: string };

export type Pips = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type TileEnds = readonly [Pips, Pips];
export type TechnologyPips = 3 | 4 | 5 | 6;

type Highlight = Localized & {
  // An exact piece of the text in each language, shown in bold.
  keyPhrase?: Localized;
};

export type Experience = {
  id: string;
  company: string;
  role: Localized;
  start: string; // YYYY-MM
  end: string | null; // null = current
  // Last digit of the end year and of the start year.
  tile: TileEnds;
  location: string;
  mode: Localized;
  highlights: Highlight[];
};

export type Project = {
  id: string;
  shortName: string;
  // Each end is a technology. See `tileTechnologies`.
  tile: readonly [TechnologyPips, TechnologyPips];
  name: Localized;
  description: Localized;
  stack: string[];
  websiteUrl: string;
  repoUrl: string;
  image?: string;
  // Phones show this one instead: the demo at 390x488, 3x.
  phoneImage?: string;
};

// Ids of the projects, jobs and certificates that use the skill in `data/`.
export type SkillEvidence = {
  projects?: string[];
  jobs?: string[];
  certificates?: string[];
};

type Skill = {
  name: string;
  evidence?: SkillEvidence;
};

export type SkillGroup = {
  id: string;
  title: Localized;
  items: Skill[];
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
  image: string;
  featured: boolean;
  // Both are left out when the certificate has no public link.
  credentialUrl?: string;
  urlStatus?: "verified";
  linkedinCredentialId?: string;
  note?: string;
};

export type CertificationAreaLabels = {
  label: Localized;
  shortLabel: Localized;
};
