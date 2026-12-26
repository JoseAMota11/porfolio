import type { Localized } from "./types";

// Data of the drawings of "Engineering in numbers", read at the version of each
// project in `data/metrics.ts`. The tests check that they add up to its figures.

/** Every route of the ReadStack API with its whole path, and if it asks for a session. */
export const apiRoutes: { method: string; path: string; action: Localized; session: boolean }[] = [
  { method: "POST", path: "/api/v1/register", action: { en: "Sign up", es: "Registrarse" }, session: false },
  { method: "POST", path: "/api/v1/login", action: { en: "Sign in", es: "Iniciar sesión" }, session: false },
  {
    method: "GET",
    path: "/healthz",
    action: { en: "Check that the server is up", es: "Saber si el servidor está en pie" },
    session: false,
  },
  { method: "GET", path: "/api/v1/books", action: { en: "List your books", es: "Listar tus libros" }, session: true },
  { method: "GET", path: "/api/v1/books/:id", action: { en: "Open a book", es: "Abrir un libro" }, session: true },
  { method: "GET", path: "/api/v1/books/:id/export", action: { en: "Export it", es: "Exportarlo" }, session: true },
  { method: "POST", path: "/api/v1/books", action: { en: "Add a book", es: "Añadir un libro" }, session: true },
  { method: "PATCH", path: "/api/v1/books/:id", action: { en: "Edit it", es: "Editarlo" }, session: true },
  { method: "DELETE", path: "/api/v1/books/:id", action: { en: "Delete it", es: "Borrarlo" }, session: true },
  { method: "GET", path: "/api/v1/reviews/:bookId", action: { en: "Read its reviews", es: "Leer sus reseñas" }, session: true },
  { method: "POST", path: "/api/v1/reviews", action: { en: "Review it", es: "Reseñarlo" }, session: true },
  { method: "PUT", path: "/api/v1/reviews/:id", action: { en: "Edit a review", es: "Editar una reseña" }, session: true },
  { method: "DELETE", path: "/api/v1/reviews/:id", action: { en: "Delete it", es: "Borrarla" }, session: true },
];

type Claim = {
  // Length of the original sentence, in words.
  words: number;
  verdict: "supported" | "partial" | "unsupported" | "insufficient";
};

/** The claims of each prepared message of VerificaMente, in order. */
export const messages: { topic: Localized; claims: Claim[] }[] = [
  {
    topic: { en: "Everyday anxiety", es: "Ansiedad cotidiana" },
    claims: [
      { words: 10, verdict: "unsupported" },
      { words: 10, verdict: "supported" },
      { words: 13, verdict: "partial" },
    ],
  },
  {
    topic: { en: "The 3-3-3 rule", es: "La regla 3-3-3" },
    claims: [
      { words: 8, verdict: "insufficient" },
      { words: 13, verdict: "supported" },
    ],
  },
  {
    topic: { en: "Chamomile tea", es: "Té de manzanilla" },
    claims: [
      { words: 8, verdict: "insufficient" },
      { words: 14, verdict: "supported" },
    ],
  },
  {
    topic: { en: "Palpitations", es: "Palpitaciones" },
    claims: [
      { words: 7, verdict: "supported" },
      { words: 13, verdict: "supported" },
      { words: 6, verdict: "insufficient" },
    ],
  },
  {
    topic: { en: "A single cause", es: "Una sola causa" },
    claims: [
      { words: 12, verdict: "unsupported" },
      { words: 10, verdict: "supported" },
      { words: 7, verdict: "supported" },
    ],
  },
  {
    topic: { en: "Losing interest", es: "Perder el interés" },
    claims: [
      { words: 13, verdict: "supported" },
      { words: 13, verdict: "insufficient" },
      { words: 9, verdict: "insufficient" },
    ],
  },
];
