import type { MetricId } from "./metrics";

export type Localized = { en: string; es: string };

export type Pips = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type TileEnds = readonly [Pips, Pips];
export type TechnologyPips = 3 | 4 | 5 | 6;

type Highlight = Localized & {
  // An exact piece of the text in each language, shown in bold.
  keyPhrase?: Localized;
};

export type NonEmpty<T> = readonly [T, ...T[]];

// How José took part in a place. In the first four he wrote the code himself. In "ai"
// he directed the project, and AI assistants wrote the code.
export type Contribution = "job" | "internship" | "training" | "own" | "ai";

export type Experience = {
  id: string;
  kind: Extract<Contribution, "job" | "internship" | "training">;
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
  // Who wrote the code, once for each version that was built in a different way. The
  // year tells the versions apart.
  versions: NonEmpty<{ by: Extract<Contribution, "own" | "ai">; year?: number }>;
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
// read at the commit of the case, so the links never change. A figure of the text
// that is in `data/metrics.ts` is linked to how it was measured.
type Backed = { evidence?: string[]; metrics?: MetricId[] };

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
  | { kind: "figure"; figure: CaseFigureId }
  // Measurements, with what each one leaves out.
  | { kind: "metrics"; metrics: NonEmpty<MetricId> };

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

// How the product is checked, how much it covers, what its data says, or how it is built.
export type MetricKind = "quality" | "scope" | "product" | "architecture";

// A figure without a date, a version, a source and a way to repeat it does not compile.
export type Metric = {
  projectId: string;
  kind: MetricKind;
  value: number;
  // The whole that the value is part of.
  of?: number;
  // Shown as a share of the whole, in whole points.
  asPercent?: true;
  // What is counted, to be read after the value.
  unit: Localized;
  // What the figure says, and what it does not.
  says: Localized;
  leavesOut: Localized;
  // Where it was counted.
  scope: Localized;
  parts?: readonly { id: string; name: Localized; value: number; of?: number }[];
  // The version of the project that was measured.
  commit: string;
  commitDate: string; // YYYY-MM-DD
  measuredOn: string; // YYYY-MM-DD
  // Files or folders, as paths from the root of the repository, read at that commit. A
  // folder ends in "/", because a name alone does not tell: `LICENSE` is a file.
  sources: NonEmpty<string>;
  // Commands, from a copy of the repository at that commit.
  method: { environment?: string; steps: NonEmpty<string>; note?: Localized };
  // The same figure in the continuous integration of the project, on its own date.
  ciRun?: {
    value: number;
    of?: number;
    date: string; // YYYY-MM-DD
    commit: string;
    url: string;
    note?: Localized;
  };
};

// Drawings made for one project. `MetricFigure` has the component of each one.
export type MetricFigureId = "pose-sheet" | "session-door" | "code-field" | "claim-lines";

// What a project shows in "Engineering in numbers". The drawing is optional.
export type MetricStory = {
  projectId: string;
  title: Localized;
  text: Localized;
  figure?: MetricFigureId;
  metrics: NonEmpty<MetricId>;
};

// Where José used a technology. Ids of `lib/places.ts` and of the certificates.
export type SkillEvidence = {
  places?: string[];
  // Places where it only ran the tools: it is said, but it does not back anything.
  environment?: { place: string; note: Localized }[];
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

// Something José did in a place that shows a capability.
export type Proof = {
  place: string;
  fact: Localized;
  // Section of the case study that tells it.
  section?: string;
  // A figure of the registry. Its value is never written here.
  metric?: MetricId;
};

export type Capability = {
  id: string;
  name: Localized;
  statement: Localized;
  // The strongest first. They can be as many as needed: the drawing has its own limits,
  // in `data/capabilityChain.ts`.
  proofs: NonEmpty<Proof>;
  // Names of `data/skills.ts`. At least one of the places above has to back each one.
  technologies: readonly string[];
  certificates?: NonEmpty<string>;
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

// Files of this repository, as paths from its root.
type CodeFiles = NonEmpty<string>;

// Something about the site that cannot be published by mistake, and what prevents it.
export type SiteRule = {
  when: Localized;
  // Where it stops: when the types are checked, or while the pages are built.
  stops: "compile" | "build";
  file: string;
};

// Each id has its drawing in `ExperimentDrawing`.
export type ExperimentId = "every-game" | "chain-fall";

// A question about a real piece of the site that the visitor answers by trying.
export type Experiment = {
  // Last part of its address, the same in both languages.
  id: ExperimentId;
  title: Localized;
  question: Localized;
  lead: Localized;
  // For search results: 160 characters at most.
  description: Localized;
  how: NonEmpty<Localized>;
  // Its own details, such as how a sample is taken.
  method?: { title: Localized; text: NonEmpty<Localized> };
  limits: NonEmpty<Localized>;
  code: CodeFiles;
};

// A decision about this site: the problem, what was chosen, its code and what it cost.
export type EngineeringNote = {
  // Last part of its address, the same in both languages.
  id: string;
  title: Localized;
  // What is told, in one or two sentences, before opening it.
  summary: Localized;
  description: Localized; // 160 characters at most.
  writtenOn: string; // YYYY-MM-DD
  // What is worth remembering, in one sentence.
  idea: Localized;
  problem: NonEmpty<Localized>;
  decision: NonEmpty<Localized>;
  // An exact piece of a file. A test checks that it is still there.
  excerpt: { file: string; code: string; text: Localized };
  cost: NonEmpty<Localized>;
  code: CodeFiles;
};
