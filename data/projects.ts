import { metrics } from "./metrics";
import type { Project, TechnologyPips } from "./types";

export const tileTechnologies: Record<TechnologyPips, string> = {
  3: "React",
  4: "Zod",
  5: "Express",
  6: "TypeScript",
};

// Order matters: each tile's second end matches the next tile's first end,
// and the last one closes the loop with the first.
export const projects: Project[] = [
  {
    id: "forma",
    shortName: "Forma",
    tile: [3, 5],
    name: {
      en: "Forma — Strength Training Atlas",
      es: "Forma — Atlas de Entrenamiento de Fuerza",
    },
    purpose: { en: "Train with good form", es: "Entrenar con buena técnica" },
    description: {
      en: `Full-stack web app for learning exercise technique and tracking strength training. Features an interactive muscle map, ${metrics["forma-own-poses"].of} exercise guides with animated figures, progression ladders, a routine builder with per-muscle volume, and a workout log with estimated one-rep max. Bilingual and installable as a PWA, with optional Google sign-in to sync data across devices.`,
      es: `Aplicación web full-stack para aprender la técnica de los ejercicios y registrar el entrenamiento de fuerza. Incluye un mapa muscular interactivo, ${metrics["forma-own-poses"].of} guías de ejercicios con figuras animadas, escaleras de progresión, un constructor de rutinas con volumen por músculo y un registro de entrenamientos con estimación de la repetición máxima. Bilingüe e instalable como PWA, con inicio de sesión opcional con Google para sincronizar los datos entre dispositivos.`,
    },
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "Motion",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Drizzle ORM",
      "Firebase Auth",
      "PWA",
    ],
    websiteUrl: "https://forma-app.ai.studio",
    repoUrl: "https://github.com/JoseAMota11/forma",
    image: "/projects/forma.webp",
    phoneImage: "/projects/forma-phone.webp",
  },
  {
    id: "readstack",
    shortName: "ReadStack",
    tile: [5, 4],
    name: {
      en: "ReadStack — Personal Library Manager",
      es: "ReadStack — Gestor de Biblioteca Personal",
    },
    purpose: { en: "Keep your books in order", es: "Ordenar tu biblioteca" },
    description: {
      en: "Full-stack web application for organizing personal book collections, reviews, ratings, and favorites. Features JWT authentication, multi-user data isolation, search, filtering, pagination, CSV export of each book, and responsive light/dark UI. Built with a REST API and automated tests.",
      es: "Aplicación web full-stack para organizar bibliotecas personales, reseñas, valoraciones y favoritos. Incluye autenticación JWT, aislamiento de datos entre usuarios, búsqueda, filtros, paginación, exportación de cada libro a CSV e interfaz responsive con modo claro y oscuro. Desarrollada con una API REST y pruebas automatizadas.",
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Ant Design",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "Node.js",
      "Express",
      "PostgreSQL",
      "SQLite",
      "JWT",
    ],
    websiteUrl: "https://readstack-app.vercel.app/",
    demoNote: {
      text: { en: "The demo asks you to sign in.", es: "La demo pide iniciar sesión." },
      link: {
        label: { en: "Demo account in the README", es: "Cuenta de prueba en el README" },
        url: "https://github.com/JoseAMota11/readstack#demo-access",
      },
    },
    repoUrl: "https://github.com/JoseAMota11/readstack",
    image: "/projects/readstack.png",
  },
  {
    id: "devengo",
    shortName: "Devengo",
    tile: [4, 6],
    name: {
      en: "Devengo — Salary & Financial Intelligence",
      es: "Devengo — Inteligencia Salarial y Financiera",
    },
    purpose: { en: "Understand your salary", es: "Entender tu salario" },
    description: {
      en: "Financial intelligence platform for the Dominican Republic, featuring regulation-driven salary calculators, tax and social security deductions, annual income projections, job offer comparisons, and salary raise simulations. Built with high-precision financial arithmetic, calculations that run in the browser, accessible interfaces, and automated testing.",
      es: "Plataforma de inteligencia financiera para la República Dominicana, con calculadoras salariales basadas en normativa, deducciones fiscales y de seguridad social, proyecciones de ingresos anuales, comparación de ofertas laborales y simulación de aumentos salariales. Desarrollada con aritmética financiera de alta precisión, cálculos que se hacen en el navegador, interfaces accesibles y pruebas automatizadas.",
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zod",
      "Decimal.js",
      "Vitest",
      "Playwright",
      "axe-core",
      "Vercel",
    ],
    websiteUrl: "https://devengord.vercel.app/",
    demoNote: {
      text: {
        en: "Public preview: it covers 2026, and its results are estimates.",
        es: "Vista previa pública: cubre 2026 y sus resultados son estimaciones.",
      },
    },
    repoUrl: "https://github.com/JoseAMota11/devengo",
    image: "/projects/devengo.webp",
    phoneImage: "/projects/devengo-phone.webp",
  },
  {
    id: "verificamente",
    shortName: "VerificaMente",
    tile: [6, 3],
    name: {
      en: "VerificaMente — Evidence Behind Mental Health Claims",
      es: "VerificaMente — Evidencia sobre Salud Mental en Redes",
    },
    purpose: { en: "Check claims with evidence", es: "Contrastar con evidencia" },
    description: {
      en: "Academic prototype that teaches people to check social media claims about anxiety and depression against scientific sources. Each case breaks a piece of content into claims and shows the conclusion, the reasoning, the source, and its limits. The prototype also includes an experimental AI verification pipeline that is not public yet. I directed its development with AI assistants, in response to an academic need.",
      es: "Prototipo académico que enseña a contrastar con fuentes científicas lo que se dice en redes sobre ansiedad y depresión. Cada caso separa el contenido en afirmaciones y muestra la conclusión, el razonamiento, la fuente y sus límites. El prototipo también incluye un flujo experimental de verificación con IA que todavía no es público. Dirigí su desarrollo con asistentes de IA, como respuesta a una necesidad académica.",
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Zod",
      "Vitest",
      "Playwright",
      "axe-core",
      "AWS Amplify",
    ],
    websiteUrl: "https://verificamente.amplify.app/",
    repoUrl: "https://github.com/JoseAMota11/verificamente",
    image: "/projects/verificamente.webp",
    phoneImage: "/projects/verificamente-phone.webp",
  },
];
