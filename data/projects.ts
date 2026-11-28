import type { Project } from "./types";

export const projects: Project[] = [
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
