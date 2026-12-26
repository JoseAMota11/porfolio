import type { NonEmpty, Localized } from "./types";

// What the page for recruiters selects. The facts are not here: jobs, projects,
// capabilities and technologies are read from their own files by `lib/recruiter.ts`,
// and the build fails if a name does not exist.
export const recruiter = {
  // The one with code written by José goes first, and not in the order of the chain. A
  // summary is the opening of the description in `projects.ts`, with no other wording.
  projects: [
    {
      id: "readstack",
      summary: {
        en: "Full-stack web application for organizing personal book collections, reviews, ratings, and favorites.",
        es: "Aplicación web full-stack para organizar bibliotecas personales, reseñas, valoraciones y favoritos.",
      },
    },
    {
      id: "devengo",
      summary: {
        en: "Financial intelligence platform for the Dominican Republic, featuring regulation-driven salary calculators.",
        es: "Plataforma de inteligencia financiera para la República Dominicana, con calculadoras salariales basadas en normativa.",
      },
    },
    {
      id: "verificamente",
      summary: {
        en: "Academic prototype that teaches people to check social media claims about anxiety and depression against scientific sources.",
        es: "Prototipo académico que enseña a contrastar con fuentes científicas lo que se dice en redes sobre ansiedad y depresión.",
      },
    },
    {
      id: "forma",
      summary: {
        en: "Full-stack web app for learning exercise technique and tracking strength training.",
        es: "Aplicación web full-stack para aprender la técnica de los ejercicios y registrar el entrenamiento de fuerza.",
      },
    },
  ] satisfies NonEmpty<{ id: string; summary: Localized }>,
  // Ids of `capabilities.ts`: frontend first, then what completes it.
  capabilities: ["interfaces", "redesign", "full-stack", "direction"],
  // Names of `skills.ts`. José used every one of them in code that he wrote himself.
  technologies: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "REST APIs",
    "SQL",
  ],
};
