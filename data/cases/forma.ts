import { metrics } from "../metrics";
import type { CaseStudy, Localized } from "../types";

type Point = [x: number, y: number];
type Pose = Record<"ankle" | "knee" | "hip" | "shoulder" | "elbow" | "wrist" | "head" | "bar", Point>;

// The back squat of Forma, as its code has it: the two ends of the movement, on a
// stage with the floor at `floor`, and how deep each instant is between them.
export const squat: {
  floor: number;
  angle: { top: number; bottom: number };
  top: Pose;
  bottom: Pose;
  instants: { name: Localized; depth: number }[];
} = {
  floor: 228,
  angle: { top: 176, bottom: 62 },
  top: {
    ankle: [175, 224],
    knee: [178, 168],
    hip: [172, 116],
    shoulder: [176, 56],
    elbow: [168, 84],
    wrist: [173, 58],
    head: [180, 36],
    bar: [172, 52],
  },
  bottom: {
    ankle: [175, 224],
    knee: [212, 174],
    hip: [144, 176],
    shoulder: [174, 118],
    elbow: [162, 144],
    wrist: [171, 120],
    head: [184, 98],
    bar: [170, 114],
  },
  instants: [
    { name: { en: "Standing", es: "De pie" }, depth: 0 },
    { name: { en: "On the way down", es: "Al bajar" }, depth: 0.5 },
    { name: { en: "At the bottom", es: "Abajo" }, depth: 1 },
    { name: { en: "On the way up", es: "Al subir" }, depth: 0.71875 },
  ],
};

const muscles = {
  abs: { en: "Abs", es: "Abdominales" },
  quads: { en: "Quads", es: "Cuádriceps" },
  glutes: { en: "Glutes", es: "Glúteos" },
  chest: { en: "Chest", es: "Pecho" },
  triceps: { en: "Triceps", es: "Tríceps" },
  "mid-back": { en: "Mid back", es: "Espalda media" },
  "rear-delts": { en: "Rear delts", es: "Deltoides posterior" },
  lats: { en: "Lats", es: "Dorsales" },
  obliques: { en: "Obliques", es: "Oblicuos" },
  "lower-back": { en: "Lower back", es: "Espalda baja" },
  hamstrings: { en: "Hamstrings", es: "Isquiotibiales" },
  "front-delts": { en: "Front delts", es: "Deltoides anterior" },
  traps: { en: "Traps", es: "Trapecios" },
  biceps: { en: "Biceps", es: "Bíceps" },
} satisfies Record<string, Localized>;

export type RoutineMuscle = keyof typeof muscles;

/** The "Full-Body Foundational A" template of Forma, with the muscles of each exercise. */
export const fullBody: {
  exercise: Localized;
  sets: number;
  main: RoutineMuscle[];
  helpers: RoutineMuscle[];
}[] = [
  {
    exercise: { en: "Back squat", es: "Sentadilla trasera" },
    sets: 4,
    main: ["quads", "glutes"],
    helpers: ["lower-back", "abs", "hamstrings"],
  },
  {
    exercise: { en: "Bench press", es: "Press de banca" },
    sets: 4,
    main: ["chest"],
    helpers: ["front-delts", "triceps"],
  },
  {
    exercise: { en: "Chest-supported row", es: "Remo con pecho apoyado" },
    sets: 3,
    main: ["mid-back", "rear-delts"],
    helpers: ["lats", "traps", "biceps"],
  },
  {
    exercise: { en: "Ab wheel", es: "Rueda abdominal" },
    sets: 3,
    main: ["abs", "obliques"],
    helpers: ["lats", "triceps"],
  },
];

const setsFor = (muscle: RoutineMuscle) =>
  fullBody.reduce((total, { sets, main, helpers }) => {
    if (main.includes(muscle)) return total + sets;
    return helpers.includes(muscle) ? total + sets / 2 : total;
  }, 0);

/** Sets for each muscle, with the rule of Forma: one for the main ones, half for the rest. */
export const muscleSets = (Object.keys(muscles) as RoutineMuscle[])
  .map((id) => ({ id, name: muscles[id], sets: setsFor(id) }))
  .sort((a, b) => b.sets - a.sets);

const poses = metrics["forma-own-poses"];

export const forma: CaseStudy = {
  projectId: "forma",
  commit: "5e04d12b6f1419aeead9c8849f4693732ea8db46",
  commitDate: "2026-12-10",
  lead: {
    en: "Reading how to do a squat is not seeing one. Forma draws each position of the rep, with the angle of the joint and the muscle that works.",
    es: "Leer cómo se hace una sentadilla no es verla. Forma dibuja cada postura de la repetición, con el ángulo de la articulación y el músculo que trabaja.",
  },
  description: {
    en: `How Forma draws the technique of ${poses.of} exercises: figures made with coordinates, a muscle map, data without an account, and its limits.`,
    es: `Cómo Forma dibuja la técnica de ${poses.of} ejercicios: figuras hechas con coordenadas, un mapa muscular, datos sin cuenta y sus límites.`,
  },
  facts: [
    {
      term: { en: "My role", es: "Mi papel" },
      text: {
        en: "The idea is mine. I delegated all the implementation to AI assistants",
        es: "La idea es mía. Delegué toda la implementación en asistentes de IA",
      },
    },
    {
      term: { en: "Status", es: "Estado" },
      text: {
        en: "Published, with no automated tests",
        es: "Publicada, sin pruebas automáticas",
      },
    },
  ],
  shot: {
    image: "/projects/cases/forma-squat.webp",
    width: 1600,
    height: 1249,
    phoneImage: "/projects/cases/forma-squat-phone.webp",
    phoneWidth: 1170,
    phoneHeight: 1960,
    alt: {
      en: "Forma's guide for the back squat, in Spanish: a line figure at the bottom of the movement, with the knee at 62°, next to the steps.",
      es: "Guía de la sentadilla trasera en Forma: una figura de líneas en el punto más bajo, con la rodilla a 62°, junto a los pasos.",
    },
  },
  sections: [
    {
      id: "movement",
      label: { en: "The movement", es: "El movimiento" },
      title: { en: "A squat in four instants", es: "Una sentadilla en cuatro instantes" },
      surface: "table",
      blocks: [
        { kind: "figure", figure: "squat-rep" },
        {
          kind: "text",
          text: {
            en: "There is no video behind it. For each exercise, the code has the coordinates of the joints at both ends of the movement, and works out the ones in between. That is why you can stop the rep at any point or slow it down, and the drawing stays sharp.",
            es: "Detrás no hay un video. De cada ejercicio, el código tiene las coordenadas de las articulaciones en los dos extremos del movimiento y calcula las intermedias. Por eso puedes detener la repetición en cualquier punto o ponerla más lenta, y el dibujo sigue nítido.",
          },
          evidence: ["src/lib/poses.ts", "src/components/KinematicFigure.tsx"],
        },
      ],
    },
    {
      id: "muscles",
      label: { en: "The muscles", es: "Los músculos" },
      title: {
        en: "Four exercises, fourteen muscles",
        es: "Cuatro ejercicios, catorce músculos",
      },
      surface: "table",
      blocks: [
        {
          kind: "text",
          text: {
            en: "The routine builder answers a question that a list of exercises does not: what did I leave out? It adds up the sets that each muscle gets and paints them on the body.",
            es: "El constructor de rutinas responde algo que una lista de ejercicios no dice: ¿qué dejé fuera? Suma las series que recibe cada músculo y las pinta en el cuerpo.",
          },
        },
        { kind: "figure", figure: "muscle-sets" },
        {
          kind: "text",
          text: {
            en: "The main muscles count the whole set, and the ones that help count half. With that rule, the muscle with the most work here is not in the legs or the chest. The abs get the 3 sets of the wheel and half of the 4 of the squat.",
            es: "Los músculos principales cuentan la serie entera, y los que ayudan cuentan media. Con esa regla, el que más trabajo recibe aquí no está en las piernas ni en el pecho. Los abdominales suman las 3 series de la rueda y la mitad de las 4 de la sentadilla.",
          },
          evidence: ["src/components/RoutineBuilder.tsx", "src/components/AnatomicalBodyMap.tsx"],
        },
      ],
    },
    {
      id: "prototype",
      label: { en: "The prototype", es: "El prototipo" },
      title: { en: "The same pose, another drawing", es: "La misma pose, otro dibujo" },
      surface: "paper",
      blocks: [
        {
          kind: "text",
          text: {
            en: "Forma came out of learning. I was working toward the Google AI Professional Certificate, and I asked for its first version in Google AI Studio. That prototype already had these poses, the muscle map, the progressions, the routines, and the workout log, with 25 exercises.",
            es: "Forma salió de aprender. Estaba haciendo el Google AI Professional Certificate y pedí su primera versión en Google AI Studio. Ese prototipo ya tenía estas poses, el mapa muscular, las progresiones, las rutinas y el registro, con 25 ejercicios.",
          },
        },
        {
          kind: "shot",
          shot: {
            image: "/projects/cases/forma-prototype.webp",
            width: 1600,
            height: 1249,
            phoneImage: "/projects/cases/forma-prototype-phone.webp",
            phoneWidth: 1170,
            phoneHeight: 1990,
            alt: {
              en: "The same squat guide in the prototype, in Spanish: a dark panel with a white and orange figure, also with the knee at 62°.",
              es: "La misma guía de la sentadilla en el prototipo: un panel oscuro con una figura blanca y naranja, también con la rodilla a 62°.",
            },
            caption: {
              en: "The prototype, started again on my computer from the first commit with code. The knee is at 62°, as in the capture at the top.",
              es: "El prototipo, puesto en marcha otra vez en mi computadora desde el primer commit con código. La rodilla está a 62°, como en la captura del principio.",
            },
          },
        },
        {
          kind: "text",
          text: {
            en: `Later I continued it with Claude Code. The dark panels and the generated photos gave way to an anatomical atlas in ink on paper. The catalog grew to ${poses.of} exercises. And the synchronization was reworked so that a network failure does not lose what you had written.`,
            es: `Después la continué con Claude Code. Los paneles oscuros y las fotos generadas dejaron paso a un atlas anatómico, de tinta sobre papel. El catálogo creció a ${poses.of} ejercicios. Y la sincronización se rehízo para que un fallo de red no pierda lo que habías anotado.`,
          },
          evidence: [
            "src/data/exercises.ts",
            "src/i18n/exercisesEs.ts",
            "src/store/useTrainingStore.ts",
          ],
        },
      ],
    },
    {
      id: "data",
      label: { en: "Your data", es: "Tus datos" },
      title: { en: "First, your browser", es: "Primero, tu navegador" },
      surface: "table",
      blocks: [
        {
          kind: "flow",
          zones: [
            {
              name: { en: "Browser", es: "Navegador" },
              steps: [
                {
                  name: { en: "Atlas", es: "Atlas" },
                  text: {
                    en: "The exercises and the figures come with the application.",
                    es: "Los ejercicios y las figuras vienen con la aplicación.",
                  },
                },
                {
                  name: { en: "Your training", es: "Tu entrenamiento" },
                  text: {
                    en: "Routines, favorites, notes, and workouts change on screen right away.",
                    es: "Rutinas, favoritos, notas y sesiones cambian en pantalla al momento.",
                  },
                },
                {
                  name: { en: "Local storage", es: "Almacenamiento local" },
                  text: {
                    en: "Everything stays there when you close the tab.",
                    es: "Todo sigue ahí cuando cierras la pestaña.",
                  },
                },
              ],
            },
            {
              name: { en: "Only if you sign in", es: "Solo si inicias sesión" },
              optional: true,
              steps: [
                {
                  name: { en: "Queue", es: "Cola" },
                  text: {
                    en: "Keeps what is still to be uploaded, for each account.",
                    es: "Guarda lo que falta por subir, por cada cuenta.",
                  },
                },
                {
                  name: { en: "Express API", es: "API de Express" },
                  text: {
                    en: "Checks the Google session before each request.",
                    es: "Comprueba la sesión de Google antes de cada petición.",
                  },
                },
                {
                  name: { en: "PostgreSQL", es: "PostgreSQL" },
                  text: {
                    en: "Has the same data ready for another device.",
                    es: "Tiene los mismos datos listos para otro dispositivo.",
                  },
                },
              ],
            },
          ],
          caption: {
            en: "Without an account, what you write down is not sent to any server.",
            es: "Sin una cuenta, lo que anotas no se envía a ningún servidor.",
          },
        },
        {
          kind: "text",
          text: {
            en: "It can be installed as an app on the phone, and its files are kept there, so it also opens without a connection.",
            es: "Se puede instalar como una app en el teléfono y sus archivos quedan guardados ahí, así que también abre sin conexión.",
          },
          evidence: ["vite.config.ts", "server.ts", "src/middleware/auth.ts"],
        },
      ],
    },
    {
      id: "decisions",
      label: { en: "The decisions", es: "Las decisiones" },
      title: { en: "Three decisions and their price", es: "Tres decisiones y su precio" },
      surface: "paper",
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: { en: "Draw it instead of filming it", es: "Dibujarla en vez de filmarla" },
              text: {
                en: "A figure is a few numbers, so the same one serves for the list, the guide, and the small previews, in light or dark. And the muscle that works can be marked on it.",
                es: "Una figura son unos pocos números, así que la misma sirve para la lista, la guía y las miniaturas, en claro u oscuro. Y sobre ella se puede marcar el músculo que trabaja.",
              },
              tradeOff: {
                en: `It is a diagram seen from the side. ${poses.value} exercises have their own pose, and the other ${poses.of - poses.value} borrow the one of their type of movement.`,
                es: `Es un esquema visto de lado. ${poses.value} ejercicios tienen su propia pose, y los otros ${poses.of - poses.value} toman prestada la de su tipo de movimiento.`,
              },
              evidence: ["src/lib/poses.ts", "src/data/exercises.ts"],
              metrics: ["forma-own-poses"],
            },
            {
              title: { en: "The account comes last", es: "La cuenta va al final" },
              text: {
                en: "You can use all of Forma without registering. Signing in with Google only adds the copy on other devices.",
                es: "Puedes usar toda la aplicación sin registrarte. Iniciar sesión con Google solo añade la copia en otros dispositivos.",
              },
              tradeOff: {
                en: "Without an account, clearing the data of the browser deletes your training.",
                es: "Sin cuenta, borrar los datos del navegador borra tu entrenamiento.",
              },
              evidence: ["src/store/useTrainingStore.ts", "README.md"],
            },
            {
              title: { en: "Upload only what changed", es: "Subir solo lo que cambió" },
              text: {
                en: "An exercise has a level, a bookmark, and notes. If you write a note on the phone without a connection, only the note is uploaded later, and the level you had changed on the computer stays as it is. The pending changes are uploaded one after another. If the network fails, they stay pending and are tried again.",
                es: "Un ejercicio tiene nivel, marcador y notas. Si escribes una nota en el teléfono sin conexión, después solo se sube la nota, y el nivel que habías cambiado en la computadora se queda como está. Los cambios pendientes se suben uno tras otro. Si la red falla, siguen pendientes y se vuelven a intentar.",
              },
              tradeOff: {
                en: "It is the most delicate part of the code. If the answer of the server is lost, the same change can be sent more than once. And deleting is not retried: if it fails, the item comes back.",
                es: "Es la parte más delicada del código. Si se pierde la respuesta del servidor, un mismo cambio puede enviarse más de una vez. Y borrar no se reintenta: si falla, lo borrado vuelve.",
              },
              evidence: ["src/store/useTrainingStore.ts", "src/db/queries.ts"],
            },
          ],
        },
      ],
    },
    {
      id: "limits",
      label: { en: "The limits", es: "Los límites" },
      title: { en: "What is still missing", es: "Lo que le falta" },
      surface: "paper",
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: { en: "Nothing checks it automatically", es: "Nada la comprueba sola" },
              text: {
                en: "The repository has no automated tests and no continuous integration. The type check is the only automatic net, and it has to be run by hand.",
                es: "El repositorio no tiene pruebas automáticas ni integración continua. La única red es la comprobación de tipos, y hay que ejecutarla a mano.",
              },
              evidence: ["package.json"],
              metrics: ["forma-tests"],
            },
            {
              title: { en: "It does not replace a coach", es: "No sustituye a un entrenador" },
              text: {
                en: "The repository has no record of a professional reviewing the guides. The angle of each figure belongs to the drawing. It is not a measurement, and it is not your target.",
                es: "En el repositorio no consta que un profesional haya revisado las guías. El ángulo de cada figura pertenece al dibujo. No es una medición ni es tu objetivo.",
              },
              evidence: ["src/data/exercises.ts", "src/lib/poses.ts"],
            },
            {
              title: { en: "The maximum is an estimate", es: "El máximo es una estimación" },
              text: {
                en: "The log works out your one-rep maximum with a formula, from the weight and the reps. It does not take into account the effort you note down.",
                es: "El registro calcula tu repetición máxima con una fórmula, a partir del peso y las repeticiones. No tiene en cuenta el esfuerzo que anotas.",
              },
              evidence: ["src/components/WorkoutLogView.tsx"],
            },
          ],
        },
      ],
    },
    {
      id: "role",
      label: { en: "My role", es: "Mi papel" },
      title: { en: "The idea, not the code", es: "La idea, no el código" },
      surface: "paper",
      blocks: [
        {
          kind: "text",
          text: {
            en: "Forma was my idea, and it is what I practiced AI-assisted development with. I did not write its code. I delegated the whole implementation, first in Google AI Studio and then to Claude Code.",
            es: "Forma fue idea mía, y con ella practiqué el desarrollo asistido por IA. No escribí su código. Delegué toda la implementación, primero en Google AI Studio y después en Claude Code.",
          },
        },
      ],
    },
  ],
};
