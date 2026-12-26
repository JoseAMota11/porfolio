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
  // The first one is the main contribution, and it is shown larger.
  highlights: Highlight[];
};

export type Project = {
  id: string;
  shortName: string;
  // Each end is a technology. See `tileTechnologies`.
  tile: readonly [TechnologyPips, TechnologyPips];
  name: Localized;
  // What it is for, in a few words. It has to fit in the center of the hero ring.
  purpose: Localized;
  description: Localized;
  stack: string[];
  websiteUrl: string;
  // What a visitor should know before opening the demo.
  demoNote?: { text: Localized; link?: { label: Localized; url: string } };
  repoUrl: string;
  image?: string;
  // Phones show this one instead: the demo at 390x488, 3x.
  phoneImage?: string;
};

// A real capture of the product. Phones download only their own.
export type CaseShot = {
  image: string;
  width: number;
  height: number;
  phoneImage: string;
  phoneWidth: number;
  phoneHeight: number;
  alt: Localized;
  caption?: Localized;
};

// Drawings made for one case, with their own data. `CaseFigure` has the component
// of each one.
export type CaseFigureId =
  | "salary-slip"
  | "cap-change"
  | "cent-steps"
  | "two-readers"
  | "two-versions"
  | "squat-rep"
  | "muscle-sets"
  | "message-claims"
  | "study-gap";

// Files of the repository that back a text, as paths from its root. They are
// read at the commit of the case, so the links never change.
type Backed = { evidence?: string[] };

export type CasePoint = Backed & {
  title: Localized;
  text: Localized;
  figure?: CaseFigureId;
  // What the decision costs.
  tradeOff?: Localized;
};

// A place where part of the product runs, with what happens in it, in order.
export type CaseZone = {
  name: Localized;
  // Only happens when the user asks for it.
  optional?: boolean;
  // Another path, and not the next stop of the one above.
  apart?: boolean;
  steps: { name: Localized; text: Localized }[];
};

export type CaseBlock =
  | ({ kind: "text"; text: Localized } & Backed)
  | { kind: "points"; points: CasePoint[] }
  | { kind: "flow"; zones: CaseZone[]; caption: Localized }
  | { kind: "shot"; shot: CaseShot }
  | { kind: "figure"; figure: CaseFigureId };

export type CaseSection = {
  // Anchor, the same in both languages.
  id: string;
  // Short name for the index of the page.
  label: Localized;
  title: Localized;
  // Long reading goes on paper, and drawings can go straight on the table.
  surface: "paper" | "table";
  blocks: CaseBlock[];
};

// Name, purpose, tile and links come from the project with the same id.
export type CaseStudy = {
  projectId: string;
  // The version it talks about.
  commit: string;
  commitDate: string; // YYYY-MM-DD
  // The need behind the product, in one or two sentences.
  lead: Localized;
  // For search results: 160 characters at most.
  description: Localized;
  facts: { term: Localized; text: Localized }[];
  shot: CaseShot;
  sections: CaseSection[];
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

// A way of working, with the facts that back it.
export type Principle = { title: Localized; text: Localized };

export type CertificationArea =
  | "security"
  | "frontend"
  | "javascript"
  | "backend"
  | "python"
  | "oop-languages"
  | "tools"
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
