import type { Localized, NonEmpty, SiteRule } from "./types";

// "How it is built": what cannot be published by mistake. Each one is in the file it names.
export const siteRules: NonEmpty<SiteRule> = [
  {
    when: { en: "A text is missing in one language", es: "Falta un texto en un idioma" },
    stops: "compile",
    file: "messages/parity.ts",
  },
  {
    when: {
      en: "A figure does not say what it leaves out",
      es: "Una cifra no dice qué deja fuera",
    },
    stops: "compile",
    file: "data/types.ts",
  },
  {
    when: {
      en: "A tile of Skills shows a capability without any proof",
      es: "Una ficha de Habilidades muestra una capacidad sin ninguna prueba",
    },
    stops: "build",
    file: "lib/capabilityChain.ts",
  },
  {
    when: {
      en: "A tile of the game has no project or job behind it",
      es: "Una ficha del juego no tiene detrás un proyecto o un empleo",
    },
    stops: "build",
    file: "components/DominoGame.tsx",
  },
  {
    when: {
      en: "A case does not say what my role was",
      es: "Un caso no dice cuál fue mi papel",
    },
    stops: "build",
    file: "lib/recruiter.ts",
  },
];

// "Who decides". José approved the idea as it is written here. It is about this site: his
// jobs and the 2024 version of ReadStack are his own code, and the last text says so.
export const method = {
  idea: {
    en: "I plan, decide, review, and answer for the result. AI assistants write the code of this site.",
    es: "Planifico, decido, reviso y respondo por el resultado. El código de este sitio lo escriben asistentes de IA.",
  },
  order: {
    en: "Every stage follows the same order, and none starts until I close the one before it.",
    es: "Cada etapa sigue el mismo orden, y ninguna empieza sin que yo cierre la anterior.",
  },
  steps: [
    {
      name: { en: "Scope", es: "Alcance" },
      text: {
        en: "I define what goes in, what stays out, and what must not be made up.",
        es: "Defino qué entra, qué queda fuera y qué no se puede inventar.",
      },
    },
    {
      name: { en: "Proposal", es: "Propuesta" },
      text: {
        en: "I ask for options before any code. I pick one, correct it, or drop them all.",
        es: "Pido opciones antes de programar. Elijo una, la corrijo o las descarto todas.",
      },
    },
    {
      name: { en: "Implementation", es: "Implementación" },
      text: {
        en: "An assistant builds it on its own branch, under the rules of the repository.",
        es: "Un asistente la desarrolla en su propia rama, con las reglas del repositorio.",
      },
    },
    {
      name: { en: "Review", es: "Revisión" },
      text: {
        en: "Another assistant, which did not write it, audits it without changing it.",
        es: "Otro asistente, que no la escribió, la audita sin modificarla.",
      },
    },
    {
      name: { en: "Decision", es: "Decisión" },
      text: {
        en: "I read the report and approve it, ask for changes, or postpone it. Nothing goes live without my authorization.",
        es: "Leo el informe y apruebo, pido cambios o aplazo. Nada se publica sin mi autorización.",
      },
    },
  ],
  examples: [
    {
      en: "The first version of Skills did not convince me. I asked for three different directions and chose one.",
      es: "La primera versión de Habilidades no me convenció. Pedí tres direcciones distintas y elegí una.",
    },
    {
      en: "A review blocked the case studies: two sentences promised more than the code did. They were corrected before I approved them.",
      es: "Una revisión bloqueó los casos de estudio: dos frases prometían más de lo que hacía el código. Se corrigieron antes de aprobarlos.",
    },
  ],
  own: {
    en: "The code I wrote myself is in my jobs and in the 2024 version of ReadStack.",
    es: "Lo que programé yo está en mis empleos y en la versión de 2024 de ReadStack.",
  },
} satisfies {
  idea: Localized;
  order: Localized;
  steps: { name: Localized; text: Localized }[];
  examples: Localized[];
  own: Localized;
};
