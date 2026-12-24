import type { Localized } from "./types";

export const profile = {
  name: "José Mota",
  title: {
    en: "Software Developer",
    es: "Desarrollador de software",
  } satisfies Localized,
  tagline: {
    en: "I build fast, accessible web applications with React, Next.js, and Node.js.",
    es: "Construyo aplicaciones web rápidas y accesibles con React, Next.js y Node.js.",
  } satisfies Localized,
  summary: {
    en: "Software developer building web applications, from the interface with React, Next.js, and TypeScript to the backend with Node.js and Express.js. Focused on accessibility, performance, and clean, maintainable code.",
    es: "Desarrollador de software que crea aplicaciones web, desde la interfaz con React, Next.js y TypeScript hasta el backend con Node.js y Express.js. Enfocado en accesibilidad, rendimiento y código limpio y mantenible.",
  } satisfies Localized,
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
