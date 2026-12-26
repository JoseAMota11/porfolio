import type { Capability } from "./types";

// What José can do, with the facts that prove it. A fact only says what he did there.
// Who wrote the code comes from the place, and the opposite direction, from a place or a
// technology to its capabilities, is always worked out in `lib/capabilities.ts`.
export const capabilities: readonly Capability[] = [
  {
    id: "interfaces",
    name: { en: "Build interfaces", es: "Construir interfaces" },
    statement: {
      en: "I write a complete frontend, from the first component to the version people use.",
      es: "Escribo un frontend completo, del primer componente a la versión que se usa.",
    },
    proofs: [
      {
        place: "k3d",
        fact: {
          en: "I developed the entire frontend of an operational data system with Next.js. According to the client, the internal team adopted it.",
          es: "Desarrollé todo el frontend de un sistema de datos operativos con Next.js. Según el cliente, el equipo interno lo adoptó.",
        },
      },
      {
        place: "cyberwarrior",
        fact: {
          en: "I designed and built the entire interface of a cybersecurity testing web platform.",
          es: "Diseñé y desarrollé toda la interfaz de una plataforma web de pruebas de ciberseguridad.",
        },
      },
      {
        place: "readstack-2024",
        fact: {
          en: "In 2024 I wrote its interface: forms, filters, reviews, and dark mode.",
          es: "En 2024 escribí su interfaz: formularios, filtros, reseñas y modo oscuro.",
        },
        section: "origin",
      },
      {
        place: "applaudo",
        fact: {
          en: "I built more than ten applications from scratch, as exercises of the program.",
          es: "Desarrollé más de diez aplicaciones desde cero, como ejercicios del programa.",
        },
      },
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Ant Design",
      "SASS",
      "Redux.js",
      "Gatsby",
      "GraphQL",
    ],
    certificates: ["cert-05", "cert-08", "cert-12"],
  },
  {
    id: "redesign",
    name: { en: "Redesign internal systems", es: "Rediseñar sistemas internos" },
    statement: {
      en: "I renew the interface of systems that a company already has, within the limits of their platform.",
      es: "Renuevo la interfaz de sistemas que una empresa ya tiene, dentro de los límites de su plataforma.",
    },
    proofs: [
      {
        place: "cevaldom",
        fact: {
          en: "I worked on the redesign of the core system, with custom JSF and PrimeFaces components.",
          es: "Trabajé en el rediseño del sistema principal, con componentes propios de JSF y PrimeFaces.",
        },
      },
      {
        place: "banco-ademi",
        fact: {
          en: "I contributed to the redesign of an internal module, adapting the native components of Oracle APEX with CSS.",
          es: "Participé en el rediseño de un módulo interno y adapté con CSS los componentes nativos de Oracle APEX.",
        },
      },
    ],
    technologies: [
      "JSF & PrimeFaces",
      "Oracle APEX",
      "CSS3",
      "JavaScript",
      "HTML5",
      "Angular",
      "Java",
      "Figma",
      "GitLab",
      "Jira",
    ],
  },
  {
    id: "full-stack",
    name: { en: "Join interface, API, and data", es: "Unir interfaz, API y datos" },
    statement: {
      en: "I take a feature from the screen to the database, and I choose how its parts fit.",
      es: "Llevo una función desde la pantalla hasta la base de datos, y decido cómo encajan sus partes.",
    },
    proofs: [
      {
        place: "readstack-2024",
        fact: {
          en: "In 2024 I wrote its three parts: the Next.js interface, the Express API, and the SQLite database.",
          es: "En 2024 escribí sus tres partes: la interfaz en Next.js, la API en Express y la base de datos en SQLite.",
        },
        section: "path",
      },
      {
        place: "cyberwarrior",
        fact: {
          en: "I built the interface and the business logic of a platform, and I chose its architecture and technologies.",
          es: "Desarrollé la interfaz y la lógica de negocio de una plataforma, y elegí su arquitectura y tecnologías.",
        },
      },
    ],
    technologies: ["Node.js", "Express.js", "REST APIs", "SQL", "PHP", "Firebase", "TypeScript"],
    certificates: ["cert-20", "cert-25"],
  },
  {
    id: "access",
    name: { en: "Protect access", es: "Proteger el acceso" },
    statement: {
      en: "I look after who comes in, what each person can see, and which data is accepted.",
      es: "Cuido quién entra, qué puede ver cada persona y qué datos se aceptan.",
    },
    proofs: [
      {
        place: "readstack-2024",
        fact: {
          en: "In 2024 I wrote the rule that keeps readers apart: a book is always requested with its owner. JWT checks the session, and Zod, the data.",
          es: "En 2024 escribí la regla que separa a los lectores: un libro siempre se pide con su dueño. JWT comprueba la sesión, y Zod, los datos.",
        },
        section: "isolation",
      },
      {
        place: "cevaldom",
        fact: {
          en: "The interfaces that I worked on include the authentication module of the core system.",
          es: "Las interfaces en las que trabajé incluyen el módulo de autenticación del sistema principal.",
        },
      },
    ],
    technologies: ["JWT", "Zod", "Node.js", "Express.js", "REST APIs"],
    certificates: ["cert-02", "cert-01"],
  },
  {
    id: "quality",
    name: { en: "Check the result", es: "Comprobar el resultado" },
    statement: {
      en: "I want every result to be checkable: with tests, with accessibility checks, and with its limits in writing.",
      es: "Busco que cada resultado se pueda comprobar: con pruebas, con controles de accesibilidad y con sus límites por escrito.",
    },
    proofs: [
      {
        place: "devengo",
        fact: {
          en: "Each stage goes through tests, axe, and an independent review before my approval.",
          es: "Cada etapa pasa por pruebas, axe y una revisión independiente antes de mi aprobación.",
        },
        section: "checks",
        metric: "devengo-browser-tests",
      },
      {
        place: "verificamente",
        fact: {
          en: "Each conclusion gives its reason and its limit. In its experiment, the code rejects quotes that do not match.",
          es: "Cada conclusión dice su motivo y su límite. En su experimento, el código rechaza las citas que no coinciden.",
        },
        section: "decisions",
        metric: "verificamente-tests",
      },
      {
        place: "readstack-2026",
        fact: {
          en: "The 2026 renewal brought the tests that my 2024 version did not have.",
          es: "La renovación de 2026 trajo las pruebas que mi versión de 2024 no tenía.",
        },
        section: "renewal",
        metric: "readstack-tests",
      },
      {
        place: "applaudo",
        fact: {
          en: "I applied good practices of accessibility, security, and testing.",
          es: "Apliqué buenas prácticas de accesibilidad, seguridad y pruebas.",
        },
      },
    ],
    technologies: ["Vitest", "Playwright", "axe-core", "ESLint"],
  },
  {
    id: "direction",
    name: { en: "Direct products with AI", es: "Dirigir productos con IA" },
    statement: {
      en: "I decide what is built, in what order, and when it is done. AI assistants write the code, and I answer for the result.",
      es: "Decido qué se construye, en qué orden y cuándo está listo. Los asistentes de IA escriben el código, y yo respondo por el resultado.",
    },
    proofs: [
      {
        place: "devengo",
        fact: {
          en: "It was my idea. I defined its scope, its five stages, and what went into each one.",
          es: "Fue idea mía. Definí su alcance, sus cinco etapas y lo que entraba en cada una.",
        },
        section: "role",
      },
      {
        place: "verificamente",
        fact: {
          en: "I directed an academic prototype and approved its decisions.",
          es: "Dirigí un prototipo académico y aprobé sus decisiones.",
        },
        section: "role",
      },
      {
        place: "forma",
        fact: {
          en: "It was my idea. I took it from a prototype in Google AI Studio to a published application, with Claude Code.",
          es: "Fue idea mía. La llevé de un prototipo en Google AI Studio a una aplicación publicada, con Claude Code.",
        },
        section: "role",
      },
      {
        place: "readstack-2026",
        fact: {
          en: "In 2026 I renewed, with AI assistants, the application that I had written in 2024.",
          es: "En 2026 renové con asistentes de IA la aplicación que había escrito en 2024.",
        },
        section: "role",
      },
    ],
    // Which assistants were used is only known for Forma, so its fact says it.
    technologies: [],
    certificates: ["cert-39"],
  },
];
