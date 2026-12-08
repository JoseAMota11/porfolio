import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "devengo",
    name: {
      en: "Devengo — Salary & Financial Intelligence",
      es: "Devengo — Inteligencia Salarial y Financiera",
    },
    description: {
      en: "Financial intelligence platform for the Dominican Republic, featuring regulation-driven salary calculators, tax and social security deductions, annual income projections, job offer comparisons, and salary raise simulations. Built with high-precision financial arithmetic, privacy-first architecture, accessible interfaces, automated testing, and continuous deployment through Vercel.",
      es: "Plataforma de inteligencia financiera para la República Dominicana, con calculadoras salariales basadas en normativa, deducciones fiscales y de seguridad social, proyecciones de ingresos anuales, comparación de ofertas laborales y simulación de aumentos salariales. Desarrollada con aritmética financiera de alta precisión, arquitectura centrada en la privacidad, interfaces accesibles, pruebas automatizadas y despliegue continuo mediante Vercel.",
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
    websiteUrl: "https://devengo-sigma.vercel.app/",
    repoUrl: "https://github.com/JoseAMota11/devengo",
    image: "/projects/devengo.png",
  },
  {
    id: "personal-library",
    name: {
      en: "ReadStack — Personal Library Manager",
      es: "ReadStack — Gestor de Biblioteca Personal",
    },
    description: {
      en: "Full-stack web application for organizing personal book collections, reviews, ratings, and favorites. Features JWT authentication, multi-user data isolation, search, filtering, pagination, CSV export, and responsive light/dark UI. Built with a REST API and automated tests.",
      es: "Aplicación web full-stack para organizar bibliotecas personales, reseñas, valoraciones y favoritos. Incluye autenticación JWT, aislamiento de datos entre usuarios, búsqueda, filtros, paginación, exportación CSV e interfaz responsive con modo claro y oscuro. Desarrollada con una API REST y pruebas automatizadas.",
    },
    stack: [
      "Next.js",
      "TypeScript",
      "Ant Design",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "Express",
      "SQLite",
      "JWT",
    ],
    websiteUrl: "https://read-group-challenge.vercel.app",
    repoUrl: "https://github.com/JoseAMota11/readstack",
    image: "/projects/readstack.png",
  },
  {
    id: "agency-landing",
    name: { en: "Agency Landing Page", es: "Landing Page de Agencia" },
    description: {
      en: "Landing page for EpixeLab, a fictional startup, with animations built with Motion.",
      es: "Landing page de EpixeLab, una startup ficticia, con animaciones hechas con Motion.",
    },
    stack: ["React", "TypeScript", "Vite", "Motion"],
    websiteUrl: "https://agency-landing-page-sable-ten.vercel.app",
    repoUrl: "https://github.com/JoseAMota11/agency-landing-page",
    image: "/projects/agency-landing.png",
  },
];
