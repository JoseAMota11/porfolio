import type { Localized, Principle } from "./types";

export const profile = {
  name: "José Mota",
  title: {
    en: "Software Developer",
    es: "Desarrollador de software",
  } satisfies Localized,
  // Narrative line of 2.1. It is in the center of the hero ring, so its fixed
  // spaces keep the short words together.
  motto: {
    en: "Every piece\u00a0has a\u00a0purpose",
    es: "Cada pieza tiene\u00a0un propósito",
  } satisfies Localized,
  tagline: {
    en: "I specialize in frontend development, building fast and accessible interfaces with React, Next.js, and TypeScript. I also build full-stack solutions, from the user interface to the API and database.",
    es: "Me especializo en frontend, construyendo interfaces rápidas y accesibles con React, Next.js y TypeScript. También desarrollo soluciones full-stack, desde la interfaz hasta la API y la base de datos.",
  } satisfies Localized,
  taglineKeyPhrase: {
    en: "I specialize in frontend development",
    es: "Me especializo en frontend",
  } satisfies Localized,
  // The tagline up to where a search result cuts it, with no other wording.
  description: {
    en: "I specialize in frontend development, building fast and accessible interfaces with React, Next.js, and TypeScript. I also build full-stack solutions.",
    es: "Me especializo en frontend, construyendo interfaces rápidas y accesibles con React, Next.js y TypeScript. También desarrollo soluciones full-stack.",
  } satisfies Localized,
  summary: {
    en: "I'm a software developer who specializes in frontend. I like building complete products, where design, engineering, and user experience are one job.",
    es: "Soy desarrollador de software y me especializo en frontend. Me gusta construir productos completos, donde el diseño, la ingeniería y la experiencia de usuario son un mismo trabajo.",
  } satisfies Localized,
  // Beside the flag in the drawing of About. Where he is from, not where he works. The
  // fixed space keeps the name of the country in one line.
  origin: {
    en: "I'm from the Dominican\u00a0Republic",
    es: "Soy de República\u00a0Dominicana",
  } satisfies Localized,
  // The names of the projects become links to them.
  principles: [
    {
      title: { en: "I test accessibility", es: "Pruebo la accesibilidad" },
      text: {
        en: "Devengo and VerificaMente go through axe and browser tests in continuous integration.",
        es: "Devengo y VerificaMente pasan por axe y por pruebas de navegador en la integración continua.",
      },
    },
    {
      title: { en: "I keep rules apart from screens", es: "Separo las reglas de la pantalla" },
      text: {
        en: "In Devengo, the calculations live in their own module, next to their official sources.",
        es: "En Devengo, los cálculos viven en su propio módulo, junto a sus fuentes oficiales.",
      },
    },
    {
      title: { en: "I show the limits", es: "Muestro los límites" },
      text: {
        en: "VerificaMente shows the source and the limits of each conclusion. Devengo explains its assumptions.",
        es: "VerificaMente muestra la fuente y los límites de cada conclusión. Devengo explica sus supuestos.",
      },
    },
    {
      title: { en: "I direct the AI", es: "Dirijo la IA" },
      text: {
        en: "I work with AI assistants. I plan, decide, review, and answer for the result.",
        es: "Trabajo con asistentes de IA. Planifico, decido, reviso y respondo por el resultado.",
      },
    },
  ] satisfies Principle[],
  yearsOfExperience: 3,
  cv: {
    en: "/CV_JoseMota_Developer.pdf",
    es: "/CV_JoseMota_Desarrollador.pdf",
  } satisfies Localized,
  email: "jose.a.mota11@gmail.com",
  github: "https://github.com/JoseAMota11",
  linkedin: "https://www.linkedin.com/in/josemota11/",
  languages: [
    { name: { en: "Spanish", es: "Español" }, level: { en: "Native", es: "Nativo" } },
    { name: { en: "English", es: "Inglés" }, level: { en: "C1", es: "C1" } },
  ],
  education: {
    degree: {
      en: "Software Development Technologist",
      es: "Tecnólogo en Desarrollo de Software",
    } satisfies Localized,
    institution: "Instituto Tecnológico de las Américas (ITLA)",
    start: "2019",
    end: "2023",
  },
};
