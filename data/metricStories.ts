import { metrics } from "./metrics";
import type { MetricStory } from "./types";

const poses = metrics["forma-own-poses"];
const routes = metrics["readstack-session-routes"];
const claims = metrics["verificamente-verdicts"];

// "Engineering in numbers", in the order of the chain. A project shows up here when
// it has something measured worth telling, with or without a drawing.
export const metricStories: MetricStory[] = [
  {
    projectId: "forma",
    title: {
      en: `${poses.of} exercises, ${poses.value} drawings of their own`,
      es: `${poses.of} ejercicios, ${poses.value} dibujos propios`,
    },
    text: {
      en: "Forma teaches each exercise with a figure made of coordinates. These are all of them, at one instant of the rep.",
      es: "Forma enseña cada ejercicio con una figura hecha de coordenadas. Aquí están todas, en un instante de la repetición.",
    },
    figure: "pose-sheet",
    metrics: ["forma-own-poses", "forma-tests"],
  },
  {
    projectId: "readstack",
    title: {
      en: `${routes.value} routes ask for a session and ${routes.of - routes.value} do not`,
      es: `${routes.value} rutas piden sesión y ${routes.of - routes.value} no`,
    },
    text: {
      en: "In ReadStack, everything that touches a book first asks who you are. This is how the routes of its API are split.",
      es: "En ReadStack, todo lo que toca un libro pregunta antes quién eres. Así se reparten las rutas de su API.",
    },
    figure: "session-door",
    metrics: ["readstack-session-routes", "readstack-tests"],
  },
  {
    projectId: "devengo",
    title: {
      en: "The average hides three figures",
      es: "El promedio esconde tres cifras",
    },
    text: {
      en: "One percentage would describe neither the part of Devengo that does the math nor the part that shows it. Taken apart, they tell something else.",
      es: "Un solo porcentaje no describe ni la parte de Devengo que hace las cuentas ni la que las enseña. Por separado, dicen otra cosa.",
    },
    figure: "code-field",
    metrics: [
      "devengo-coverage",
      "devengo-unit-tests",
      "devengo-browser-tests",
      "devengo-official-documents",
    ],
  },
  {
    projectId: "verificamente",
    title: {
      en: `${claims.of - claims.value} claims without an applicable criterion`,
      es: `${claims.of - claims.value} afirmaciones sin criterio aplicable`,
    },
    text: {
      en: "Each line is a claim from the prepared messages, as long as the original sentence. When no criterion evaluates it directly, VerificaMente does not decide.",
      es: "Cada línea es una afirmación de los mensajes preparados, tan larga como la frase original. Cuando ningún criterio la evalúa directamente, VerificaMente no decide.",
    },
    figure: "claim-lines",
    metrics: ["verificamente-verdicts", "verificamente-reviewed-criteria", "verificamente-tests"],
  },
];
