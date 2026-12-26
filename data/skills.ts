import type { SkillGroup } from "./types";

// Evidence is what `data/` says: a project's stack, a job's highlights or a
// certificate's title and area. Jobs also count the technologies listed for
// them on José's LinkedIn profile. The only additions are the ones approved in
// REDESIGN.md. Do not infer anything else.
//
// A place is a job, or a version of a project: `lib/places.ts` has their ids. Who
// wrote the code is a fact of the place, so it is never repeated here.
export const skills: SkillGroup[] = [
  {
    id: "frontend",
    title: { en: "Frontend", es: "Frontend" },
    items: [
      {
        name: "React.js",
        evidence: {
          places: [
            "k3d",
            "applaudo",
            "cyberwarrior",
            "forma",
            "readstack-2024",
            "readstack-2026",
            "devengo",
            "verificamente",
          ],
          certificates: ["cert-06"],
        },
      },
      {
        name: "Next.js",
        evidence: {
          places: [
            "k3d",
            "applaudo",
            "readstack-2024",
            "readstack-2026",
            "devengo",
            "verificamente",
          ],
        },
      },
      { name: "Gatsby", evidence: { places: ["applaudo"] } },
      {
        name: "TypeScript",
        evidence: {
          places: [
            "k3d",
            "applaudo",
            "forma",
            "readstack-2024",
            "readstack-2026",
            "devengo",
            "verificamente",
          ],
        },
      },
      {
        name: "JavaScript",
        evidence: {
          places: [
            "cevaldom",
            "banco-ademi",
            "k3d",
            "applaudo",
            "cyberwarrior",
            "forma",
            "readstack-2024",
            "readstack-2026",
            "devengo",
            "verificamente",
          ],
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
          places: [
            "cevaldom",
            "banco-ademi",
            "k3d",
            "applaudo",
            "cyberwarrior",
            "forma",
            "readstack-2024",
            "readstack-2026",
            "devengo",
            "verificamente",
          ],
          certificates: ["cert-10", "cert-22", "cert-37"],
        },
      },
      {
        name: "CSS3",
        evidence: {
          places: [
            "cevaldom",
            "banco-ademi",
            "k3d",
            "applaudo",
            "cyberwarrior",
            "forma",
            "readstack-2024",
            "readstack-2026",
            "devengo",
            "verificamente",
          ],
          certificates: ["cert-07", "cert-08", "cert-09", "cert-10", "cert-37", "cert-38"],
        },
      },
      {
        name: "Tailwind CSS",
        // Not VerificaMente: it is styled almost entirely with its own CSS.
        evidence: {
          places: ["k3d", "applaudo", "forma", "readstack-2024", "readstack-2026", "devengo"],
        },
      },
      { name: "SASS", evidence: { places: ["applaudo", "cyberwarrior"] } },
      { name: "Zustand", evidence: { places: ["forma"] } },
      { name: "Redux.js", evidence: { places: ["applaudo"] } },
      { name: "Bootstrap" },
      { name: "Ant Design", evidence: { places: ["k3d", "readstack-2024", "readstack-2026"] } },
      { name: "JSF & PrimeFaces", evidence: { places: ["cevaldom"] } },
      { name: "Angular", evidence: { places: ["cevaldom"] } },
    ],
  },
  {
    id: "backend",
    title: { en: "Backend and data", es: "Backend y datos" },
    items: [
      {
        name: "Node.js",
        evidence: {
          places: ["cyberwarrior", "forma", "readstack-2024", "readstack-2026"],
          environment: [
            {
              place: "k3d",
              note: {
                en: "Only to develop and run Next.js. I did not write backend code.",
                es: "Solo para desarrollar y ejecutar Next.js. No escribí código de backend.",
              },
            },
          ],
        },
      },
      {
        name: "Express.js",
        evidence: { places: ["cyberwarrior", "forma", "readstack-2024", "readstack-2026"] },
      },
      {
        name: "REST APIs",
        evidence: { places: ["cyberwarrior", "readstack-2024", "readstack-2026"] },
      },
      { name: "GraphQL", evidence: { places: ["applaudo"] } },
      { name: "Firebase", evidence: { places: ["cyberwarrior", "forma"] } },
      {
        name: "PHP",
        evidence: {
          places: ["cyberwarrior"],
          certificates: ["cert-21", "cert-22", "cert-23", "cert-24", "cert-26"],
        },
      },
      {
        name: "Java",
        evidence: {
          places: ["cevaldom"],
          certificates: ["cert-01", "cert-02", "cert-31"],
        },
      },
      { name: "C# & .NET", evidence: { certificates: ["cert-33", "cert-34"] } },
      {
        name: "Python",
        evidence: { certificates: ["cert-27", "cert-28", "cert-29", "cert-30"] },
      },
      {
        name: "SQL",
        evidence: {
          places: ["forma", "readstack-2024", "readstack-2026"],
          certificates: ["cert-20"],
        },
      },
      { name: "Oracle APEX", evidence: { places: ["banco-ademi"] } },
      {
        name: "Zod",
        evidence: { places: ["readstack-2024", "readstack-2026", "devengo", "verificamente"] },
      },
      { name: "JWT", evidence: { places: ["readstack-2024", "readstack-2026"] } },
    ],
  },
  {
    id: "tools",
    title: { en: "Tools", es: "Herramientas" },
    items: [
      {
        name: "Git",
        evidence: {
          places: [
            "cevaldom",
            "banco-ademi",
            "k3d",
            "applaudo",
            "cyberwarrior",
            "forma",
            "readstack-2024",
            "readstack-2026",
            "devengo",
            "verificamente",
          ],
          certificates: ["cert-03"],
        },
      },
      {
        name: "GitHub",
        evidence: {
          places: [
            "k3d",
            "cyberwarrior",
            "forma",
            "readstack-2024",
            "readstack-2026",
            "devengo",
            "verificamente",
          ],
          certificates: ["cert-03"],
        },
      },
      { name: "GitLab", evidence: { places: ["cevaldom", "banco-ademi", "applaudo"] } },
      { name: "Figma", evidence: { places: ["cevaldom", "banco-ademi"] } },
      { name: "Jira", evidence: { places: ["banco-ademi"] } },
      { name: "ESLint", evidence: { places: ["k3d", "applaudo"] } },
    ],
  },
  {
    id: "testing",
    title: { en: "Testing", es: "Pruebas" },
    items: [
      { name: "Vitest", evidence: { places: ["devengo", "verificamente"] } },
      { name: "Playwright", evidence: { places: ["devengo", "verificamente"] } },
      { name: "axe-core", evidence: { places: ["devengo", "verificamente"] } },
    ],
  },
  {
    id: "ai",
    title: { en: "AI tools", es: "Herramientas de IA" },
    items: [
      { name: "Cursor" },
      { name: "Claude Code", evidence: { places: ["forma"] } },
      { name: "GitHub Copilot" },
      { name: "OpenCode" },
      { name: "Codex" },
    ],
  },
];
