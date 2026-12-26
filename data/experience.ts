import type { Experience } from "./types";

export const experience: Experience[] = [
  {
    id: "cevaldom",
    kind: "job",
    company: "Cevaldom",
    role: {
      en: "Software Development Engineer (Temporary)",
      es: "Ingeniero de Desarrollo de Software (Temporal)",
    },
    start: "2025-10",
    end: "2026-06",
    tile: [6, 5],
    location: "Santo Domingo, DR",
    mode: { en: "Remote", es: "Remoto" },
    highlights: [
      {
        en: "Worked as a frontend developer on the redesign of the company's core system interfaces, including the authentication module.",
        es: "Trabajé como desarrollador frontend en el rediseño de las interfaces del sistema principal de la empresa, incluido el módulo de autenticación.",
        keyPhrase: { en: "authentication module", es: "módulo de autenticación" },
      },
      {
        en: "Built custom components with JSF and PrimeFaces, focused on improving the user experience.",
        es: "Desarrollé componentes personalizados con JSF y PrimeFaces, enfocados en mejorar la experiencia de usuario.",
        keyPhrase: { en: "custom components", es: "componentes personalizados" },
      },
    ],
  },
  {
    id: "banco-ademi",
    kind: "job",
    company: "Banco Ademi",
    role: { en: "Front-End Developer", es: "Desarrollador Front-End" },
    start: "2025-01",
    end: "2025-04",
    tile: [5, 5],
    location: "Santo Domingo, DR",
    mode: { en: "Remote", es: "Remoto" },
    highlights: [
      {
        en: "Contributed to the redesign of an internal module providing information about branches and business officers, implementing a modern, customized interface using Oracle APEX.",
        es: "Participé en el rediseño de un módulo interno de información sobre sucursales y oficiales de negocio, implementando una interfaz moderna y personalizada sobre Oracle APEX.",
        keyPhrase: { en: "modern, customized interface", es: "interfaz moderna y personalizada" },
      },
      {
        en: "Adapted the platform's native components through CSS customization, overcoming the visual constraints of its predefined components.",
        es: "Adapté los componentes nativos de la plataforma mediante la personalización de sus estilos CSS, superando las limitaciones visuales de sus componentes predefinidos.",
        keyPhrase: { en: "CSS customization", es: "personalización de sus estilos CSS" },
      },
    ],
  },
  {
    id: "k3d",
    kind: "job",
    company: "K3D Technology",
    role: { en: "Front-End Developer", es: "Desarrollador Front-End" },
    start: "2023-10",
    end: "2024-12",
    tile: [4, 3],
    location: "Santo Domingo, DR",
    mode: { en: "Hybrid", es: "Híbrido" },
    highlights: [
      {
        en: "Developed the entire frontend of an Integrated Operational Data System using Next.js, collaborating with a backend developer to build a solution tailored to the client's operational needs.",
        es: "Desarrollé la totalidad del frontend de un Sistema Integrado de Datos Operativos con Next.js, colaborando con un desarrollador backend para construir una solución adaptada a las necesidades operativas del cliente.",
        keyPhrase: { en: "entire frontend", es: "totalidad del frontend" },
      },
      {
        en: "Integrated a WebSocket API into the frontend.",
        es: "Integré una API WebSocket desde el frontend.",
        keyPhrase: { en: "WebSocket API", es: "API WebSocket" },
      },
      {
        en: "The system was adopted by the internal team, according to client feedback.",
        es: "El sistema fue adoptado por el equipo interno, según la retroalimentación del cliente.",
        keyPhrase: { en: "adopted by the internal team", es: "adoptado por el equipo interno" },
      },
    ],
  },
  {
    id: "applaudo",
    kind: "training",
    company: "Applaudo Studios",
    role: { en: "React.js Developer (Trainee)", es: "Desarrollador React.js (Trainee)" },
    start: "2023-02",
    end: "2023-04",
    tile: [3, 3],
    location: "San Salvador, El Salvador",
    mode: { en: "Remote", es: "Remoto" },
    highlights: [
      {
        en: "Built more than ten web applications from scratch as part of an intensive training program, using React, TypeScript, Tailwind CSS, SASS, and Redux.",
        es: "Desarrollé más de diez aplicaciones web desde cero como parte de un programa intensivo de formación, utilizando React, TypeScript, Tailwind CSS, SASS y Redux.",
        keyPhrase: { en: "intensive training program", es: "programa intensivo de formación" },
      },
      {
        en: "Applied SOLID principles, design patterns, Atomic Design, and best practices in accessibility, security, and testing.",
        es: "Apliqué principios SOLID, patrones de diseño, Atomic Design y buenas prácticas de accesibilidad, seguridad y pruebas.",
        keyPhrase: { en: "SOLID principles", es: "principios SOLID" },
      },
    ],
  },
  {
    id: "cyberwarrior",
    kind: "internship",
    company: "CyberWarrior",
    role: { en: "Software Developer (Intern)", es: "Desarrollador de Software (Pasante)" },
    start: "2022-08",
    end: "2023-02",
    tile: [3, 2],
    location: "Boston, MA, USA",
    mode: { en: "Remote", es: "Remoto" },
    highlights: [
      {
        en: "Independently designed and built the entire UI and business logic of a cybersecurity testing web platform, choosing its architecture and technologies.",
        es: "Diseñé y desarrollé de forma independiente toda la interfaz y la lógica de negocio de una plataforma web de pruebas de ciberseguridad, y elegí su arquitectura y tecnologías.",
        keyPhrase: { en: "entire UI and business logic", es: "toda la interfaz y la lógica de negocio" },
      },
      {
        en: "Worked in a 5-person team on an e-commerce platform with real-time cryptocurrency tracking, with a React.js frontend.",
        es: "Trabajé en un equipo de 5 personas en una plataforma de e-commerce con seguimiento de criptomonedas en tiempo real, con un frontend en React.js.",
        keyPhrase: { en: "5-person team", es: "equipo de 5 personas" },
      },
    ],
  },
];
