import type { Localized } from "./types";

// "The next move", in the words of José. What he wants next, never a promise or a date.
// A chain has two open ends, so there are two.
export const nextMove = [
  {
    name: { en: "Professionally", es: "En lo profesional" },
    text: {
      en: "I want to strengthen my profile as a developer, go deeper into software architecture and system design, and explore new challenges in web development, mobile development, and artificial intelligence.",
      es: "Quiero consolidar mi perfil como desarrollador, profundizar en arquitectura de software y diseño de sistemas, y explorar nuevos retos en desarrollo web, móvil e inteligencia artificial.",
    },
  },
  {
    name: { en: "Personally", es: "En lo personal" },
    text: {
      en: "I want to keep creating projects with a purpose. Each one has its own story and its own reason to exist, and I would like them to be useful to me and to other people.",
      es: "Quiero seguir creando proyectos con propósito. Cada uno tiene su propia historia y razón de ser, y me gustaría que fueran útiles tanto para mí como para otras personas.",
    },
  },
] as const satisfies readonly [
  { name: Localized; text: Localized },
  { name: Localized; text: Localized },
];
