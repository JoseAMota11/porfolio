import type { SkillGroup } from "./types";

// Evidence is what `data/` says: a project's stack, a job's highlights or a
// certificate's title and area. The only additions are the ones approved in
// REDESIGN.md. Do not infer anything else.
export const skills: SkillGroup[] = [
  {
    id: "frontend",
    title: { en: "Frontend", es: "Frontend" },
    items: [
      {
        name: "React.js",
        evidence: {
          projects: ["forma", "readstack", "devengo", "verificamente"],
          jobs: ["k3d", "applaudo", "cyberwarrior"],
          certificates: ["cert-06"],
        },
      },
      {
        name: "Next.js",
        evidence: { projects: ["readstack", "devengo", "verificamente"], jobs: ["k3d"] },
      },
      {
        name: "TypeScript",
        evidence: {
          projects: ["forma", "readstack", "devengo", "verificamente"],
          jobs: ["applaudo"],
        },
      },
      {
        name: "JavaScript",
        evidence: {
          projects: ["forma", "readstack", "devengo", "verificamente"],
          jobs: ["banco-ademi", "applaudo"],
          certificates: [
            "cert-12",
            "cert-13",
            "cert-14",
            "cert-15",
            "cert-16",
            "cert-17",
            "cert-18",
            "cert-19",
            "cert-36",
          ],
        },
      },
      {
        name: "HTML5",
        evidence: {
          projects: ["forma", "readstack", "devengo", "verificamente"],
          jobs: ["banco-ademi"],
          certificates: ["cert-10", "cert-22", "cert-37"],
        },
      },
      {
        name: "CSS3",
        evidence: {
          projects: ["forma", "readstack", "devengo", "verificamente"],
          jobs: ["cevaldom", "banco-ademi"],
          certificates: ["cert-07", "cert-08", "cert-09", "cert-10", "cert-37", "cert-38"],
        },
      },
      {
        name: "Tailwind CSS",
        // Not VerificaMente: it is styled almost entirely with its own CSS.
        evidence: { projects: ["forma", "readstack", "devengo"], jobs: ["applaudo"] },
      },
      { name: "SASS", evidence: { jobs: ["applaudo"] } },
      { name: "Zustand", evidence: { projects: ["forma"] } },
      { name: "Bootstrap" },
      { name: "Ant Design", evidence: { projects: ["readstack"] } },
      { name: "JSF & PrimeFaces", evidence: { jobs: ["cevaldom"] } },
      { name: "Angular" },
    ],
  },
  {
    id: "backend",
    title: { en: "Backend & Databases", es: "Backend y Bases de Datos" },
    items: [
      { name: "Node.js", evidence: { projects: ["forma", "readstack"] } },
      { name: "Express.js", evidence: { projects: ["forma", "readstack"] } },
      {
        name: "PHP",
        evidence: { certificates: ["cert-21", "cert-22", "cert-23", "cert-24", "cert-26"] },
      },
      {
        name: "Java",
        evidence: { jobs: ["cevaldom"], certificates: ["cert-01", "cert-02", "cert-31"] },
      },
      { name: "C# & .NET", evidence: { certificates: ["cert-33", "cert-34"] } },
      {
        name: "Python",
        evidence: { certificates: ["cert-27", "cert-28", "cert-29", "cert-30"] },
      },
      {
        name: "SQL",
        evidence: { projects: ["forma", "readstack"], certificates: ["cert-20"] },
      },
      { name: "Oracle APEX", evidence: { jobs: ["banco-ademi"] } },
    ],
  },
  {
    id: "tools",
    title: { en: "Tools", es: "Herramientas" },
    items: [
      {
        name: "Git",
        evidence: {
          projects: ["forma", "readstack", "devengo", "verificamente"],
          jobs: ["banco-ademi"],
          certificates: ["cert-03"],
        },
      },
      {
        name: "GitHub",
        evidence: {
          projects: ["forma", "readstack", "devengo", "verificamente"],
          certificates: ["cert-03"],
        },
      },
      { name: "GitLab", evidence: { jobs: ["banco-ademi"] } },
      { name: "Figma", evidence: { jobs: ["banco-ademi"] } },
    ],
  },
  {
    id: "ai",
    title: { en: "AI Coding Tools", es: "Herramientas de IA para desarrollo" },
    items: [
      { name: "Cursor" },
      { name: "Claude Code" },
      { name: "GitHub Copilot" },
      { name: "OpenCode" },
      { name: "Codex" },
    ],
  },
];
