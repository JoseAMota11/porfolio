import type { Metric } from "./types";

// The only place where a measured figure of a project is written. Pages, cases and
// descriptions read it from here. To add one, measure it at a fixed commit, and
// write what it leaves out. `tests/metrics.test.mts` checks the rest.

const forma = {
  projectId: "forma",
  commit: "5e04d12b6f1419aeead9c8849f4693732ea8db46",
  commitDate: "2026-12-10",
  measuredOn: "2026-12-25",
} as const;

const readstack = {
  projectId: "readstack",
  commit: "b388313c328cb81d08d2c752f04a4ee899fc8bf7",
  commitDate: "2026-11-18",
  measuredOn: "2026-12-25",
} as const;

const devengo = {
  projectId: "devengo",
  commit: "4d3a7d58bdaf399b31ff06e9b414929a6ad54d54",
  commitDate: "2026-12-17",
  measuredOn: "2026-12-25",
} as const;

const devengoCi = {
  date: "2026-12-17",
  commit: "4d3a7d58bdaf399b31ff06e9b414929a6ad54d54",
  url: "https://github.com/JoseAMota11/devengo/actions/runs/50156192578",
} as const;

const verificamente = {
  projectId: "verificamente",
  // The branch of the public demo, as in its case.
  commit: "81ce1e29fabf3478d3230355c376628168b83a82",
  commitDate: "2026-12-16",
  measuredOn: "2026-12-25",
} as const;

export const metrics = {
  "forma-own-poses": {
    ...forma,
    kind: "product",
    value: 39,
    of: 53,
    unit: { en: "exercises with a pose of their own", es: "ejercicios con pose propia" },
    says: {
      en: "The catalog has 53 exercises, and 39 are drawn with their own coordinates.",
      es: "El catálogo tiene 53 ejercicios, y 39 se dibujan con sus propias coordenadas.",
    },
    leavesOut: {
      en: "The other 14 use the general pose of their type of movement. And a pose of its own is not a reviewed one: the repository has no record of a professional checking them.",
      es: "Los otros 14 usan la pose general de su tipo de movimiento. Y una pose propia no es una pose revisada: en el repositorio no consta que un profesional las comprobara.",
    },
    scope: {
      en: "The whole exercise catalog of the published version.",
      es: "Todo el catálogo de ejercicios de la versión publicada.",
    },
    parts: [
      { id: "own", name: { en: "With a pose of their own", es: "Con pose propia" }, value: 39 },
      {
        id: "shared",
        name: { en: "With the pose of their type of movement", es: "Con la pose de su tipo de movimiento" },
        value: 14,
      },
    ],
    sources: ["src/data/exercises.ts", "src/lib/poses.ts"],
    method: {
      steps: [
        `grep -cE "^    slug: '" src/data/exercises.ts`,
        `awk '/switch \\(exercise.slug\\)/,/^    default:/' src/lib/poses.ts | grep -cE "^    case '"`,
      ],
      note: {
        en: "The first command counts the exercises, and the second one, those with a pose of their own.",
        es: "La primera orden cuenta los ejercicios, y la segunda, los que tienen pose propia.",
      },
    },
  },
  "forma-tests": {
    ...forma,
    kind: "quality",
    value: 0,
    unit: { en: "automated tests", es: "pruebas automáticas" },
    says: {
      en: "The repository has no test files and no continuous integration.",
      es: "El repositorio no tiene archivos de prueba ni integración continua.",
    },
    leavesOut: {
      en: "It does not say that the application fails. It says that nothing would warn about it automatically.",
      es: "No dice que la aplicación falle. Dice que nada lo avisaría de forma automática.",
    },
    scope: { en: "Every file of the repository.", es: "Todos los archivos del repositorio." },
    sources: ["package.json"],
    method: {
      steps: [`git ls-files | grep -ciE '(test|spec)\\.[a-z]+$|^\\.github/'`],
    },
  },
  "readstack-session-routes": {
    ...readstack,
    kind: "architecture",
    value: 10,
    of: 13,
    unit: { en: "API routes that ask for a session", es: "rutas de la API que piden sesión" },
    says: {
      en: "Without a valid token, 10 of the 13 routes answer with a 401. The other 3 are for signing up, signing in, and checking that the server is up.",
      es: "Sin un token válido, 10 de las 13 rutas responden con un 401. Las otras 3 sirven para registrarse, iniciar sesión y saber si el servidor está en pie.",
    },
    leavesOut: {
      en: "Asking for a session does not guarantee that the API is secure. It does not keep readers apart either: another check does that, the one of the owner, which is told in the case.",
      es: "Pedir sesión no garantiza que la API sea segura. Tampoco separa a los lectores: eso lo hace otra comprobación, la del dueño, que se cuenta en el caso.",
    },
    scope: { en: "Every route of the Express API.", es: "Todas las rutas de la API de Express." },
    parts: [
      { id: "session", name: { en: "With a session", es: "Con sesión" }, value: 10 },
      { id: "open", name: { en: "Without a session", es: "Sin sesión" }, value: 3 },
    ],
    sources: ["backend/src/routes/", "backend/src/application.ts", "backend/src/middlewares/book.middleware.ts"],
    method: {
      steps: [
        `grep -cE "Router\\.(get|post|patch|put|delete)\\(" backend/src/routes/*.ts`,
        `grep -n "/healthz" backend/src/application.ts`,
      ],
      note: {
        en: "The 6 routes of books and the 4 of reviews go through authMiddleware. I also asked the 13 of them without a token, with the API running on my computer: 10 answered 401.",
        es: "Las 6 rutas de libros y las 4 de reseñas pasan por authMiddleware. También pedí las 13 sin token, con la API en marcha en mi computadora: 10 respondieron 401.",
      },
    },
  },
  "readstack-tests": {
    ...readstack,
    kind: "quality",
    value: 343,
    unit: { en: "automated tests that pass", es: "pruebas automáticas que pasan" },
    says: {
      en: "175 are for the API and 168 for the interface. The version of 2024 had none.",
      es: "175 son de la API y 168 de la interfaz. La versión de 2024 no tenía ninguna.",
    },
    leavesOut: {
      en: "None of them queries a real PostgreSQL server: they use SQLite or a simulated client. And none opens a browser.",
      es: "Ninguna consulta un servidor PostgreSQL real: usan SQLite o un cliente simulado. Y ninguna abre un navegador.",
    },
    scope: {
      en: "The three test commands that the continuous integration runs.",
      es: "Las tres órdenes de pruebas que ejecuta la integración continua.",
    },
    parts: [
      { id: "api", name: { en: "API", es: "API" }, value: 175 },
      { id: "interface", name: { en: "Interface", es: "Interfaz" }, value: 168 },
    ],
    sources: ["backend/tests/", "frontend/tests/", ".github/workflows/ci.yml"],
    method: {
      environment: "Node.js 22",
      steps: [
        "(cd backend && npm ci && npm test && npm run test:security)",
        "(cd frontend && npm ci && npm test)",
      ],
    },
    ciRun: {
      value: 343,
      date: "2026-11-18",
      commit: "055470fbaf4341a871d49de0e33e04d7a8506422",
      url: "https://github.com/JoseAMota11/readstack/actions/runs/44377308286",
      note: {
        en: "It ran on the branch that was merged next, with the same files.",
        es: "Se ejecutó en la rama que se integró después, con los mismos archivos.",
      },
    },
  },
  "devengo-coverage": {
    ...devengo,
    kind: "quality",
    value: 2766,
    of: 3791,
    asPercent: true,
    unit: { en: "of the statements run by the unit tests", es: "de las sentencias, ejecutadas por las pruebas unitarias" },
    says: {
      en: "It is an average. The tests run 99% of the calculation engine, 95% of the utilities, and 48% of the screens.",
      es: "Es un promedio. Las pruebas ejecutan el 99\u00a0% del motor de cálculo, el 95\u00a0% de las utilidades y el 48\u00a0% de las pantallas.",
    },
    leavesOut: {
      en: "Running a line does not prove that its result is right. And the browser tests, which do go through the screens, do not count here.",
      es: "Ejecutar una línea no demuestra que su resultado sea correcto. Y las pruebas de navegador, que sí recorren las pantallas, aquí no cuentan.",
    },
    scope: {
      en: "The src/domain, src/components, and src/lib folders. The pages of src/app are left out.",
      es: "Las carpetas src/domain, src/components y src/lib. Las páginas de src/app quedan fuera.",
    },
    parts: [
      { id: "engine", name: { en: "Calculation engine", es: "Motor de cálculo" }, value: 1638, of: 1653 },
      { id: "screens", name: { en: "Screens", es: "Pantallas" }, value: 930, of: 1929 },
      { id: "utilities", name: { en: "Utilities", es: "Utilidades" }, value: 198, of: 209 },
    ],
    sources: ["vitest.config.ts", "tests/unit/", "src/domain/"],
    method: {
      environment: "Node.js 26",
      steps: ["npm ci", "npx vitest run --coverage --coverage.reporter=json-summary"],
      note: {
        en: "Then add up the statements of each folder in coverage/coverage-summary.json. From one run to another, 2 statements of the screens change, and the rounded figures do not.",
        es: "Después se suman las sentencias de cada carpeta en coverage/coverage-summary.json. De una ejecución a otra cambian 2 sentencias de las pantallas, y las cifras redondeadas no.",
      },
    },
    ciRun: { ...devengoCi, value: 2764, of: 3791 },
  },
  "devengo-unit-tests": {
    ...devengo,
    kind: "quality",
    value: 540,
    unit: { en: "unit tests that pass", es: "pruebas unitarias que pasan" },
    says: {
      en: "They check the calculations, the rules, the forms, and the saved simulations, without a browser.",
      es: "Comprueban los cálculos, las reglas, los formularios y las simulaciones guardadas, sin navegador.",
    },
    leavesOut: {
      en: "They compare the code with the rules that the project documented, and not with an official payroll.",
      es: "Comparan el código con las reglas que documentó el proyecto, y no con una nómina oficial.",
    },
    scope: { en: "The 27 files of tests/unit.", es: "Los 27 archivos de tests/unit." },
    sources: ["tests/unit/"],
    method: { environment: "Node.js 26", steps: ["npm ci", "npm test"] },
    ciRun: { ...devengoCi, value: 540 },
  },
  "devengo-browser-tests": {
    ...devengo,
    kind: "quality",
    value: 92,
    unit: { en: "browser tests that pass", es: "pruebas de navegador que pasan" },
    says: {
      en: "They go through the calculators and simulators in the production build, and axe looks for accessibility problems.",
      es: "Recorren las calculadoras y los simuladores en la versión de producción, y axe busca problemas de accesibilidad.",
    },
    leavesOut: {
      en: "They only use Chromium. Safari is still untested.",
      es: "Solo usan Chromium. Falta probar en Safari.",
    },
    scope: { en: "The 11 files of tests/e2e.", es: "Los 11 archivos de tests/e2e." },
    sources: ["tests/e2e/", "playwright.config.ts"],
    method: {
      environment: "Node.js 26, Playwright 1.65.2",
      steps: ["npm ci", "npx playwright install chromium", "npm run build", "npm run test:e2e"],
    },
    ciRun: { ...devengoCi, value: 92 },
  },
  "devengo-official-documents": {
    ...devengo,
    kind: "scope",
    value: 27,
    unit: { en: "official documents behind the rules", es: "documentos oficiales detrás de las reglas" },
    says: {
      en: "They are the laws, resolutions, rulings, and guides that its registers of rules cite, all on websites of Dominican public institutions.",
      es: "Son las leyes, resoluciones, sentencias y guías que citan sus registros de reglas, todas en sitios de instituciones públicas dominicanas.",
    },
    leavesOut: {
      en: "Citing a rule does not certify how it was interpreted. They were consulted on December 5 and 7, 2026, and nothing warns if they change.",
      es: "Citar una norma no certifica cómo se interpretó. Se consultaron el 5 y el 7 de diciembre de 2026, y nada avisa si cambian.",
    },
    scope: {
      en: "Different addresses in the two registers of sources. A document cited several times counts once.",
      es: "Direcciones distintas en los dos registros de fuentes. Un documento citado varias veces cuenta una sola vez.",
    },
    sources: ["src/domain/regulations/payroll-sources.ts", "src/domain/regulations/labor-sources.ts"],
    method: {
      steps: [`grep -hoE 'url: "https://[^"#]+' src/domain/regulations/*-sources.ts | sort -u | wc -l`],
    },
  },
  "verificamente-verdicts": {
    ...verificamente,
    kind: "product",
    value: 11,
    of: 16,
    unit: { en: "claims with an applicable criterion", es: "afirmaciones con criterio aplicable" },
    says: {
      en: "The 6 prepared messages have 16 claims. A criterion of the catalog evaluates 11 of them directly: 8 are supported, 1 is partially supported, and 2 are not supported.",
      es: "Los 6 mensajes preparados tienen 16 afirmaciones. Un criterio del catálogo evalúa 11 directamente: 8 están respaldadas, 1 lo está en parte y 2 no tienen respaldo.",
    },
    leavesOut: {
      en: "No criterion evaluates the other 5, so they end in “Insufficient evidence”. It does not mean that they are false. The messages are made up, so the proportion says nothing about what is shared on social media.",
      es: "Ningún criterio evalúa las otras 5, así que terminan en «Evidencia insuficiente». No significa que sean falsas. Los mensajes son inventados, así que la proporción no dice nada de lo que circula en redes.",
    },
    scope: { en: "The prepared cases of the public demo.", es: "Los casos preparados de la demo pública." },
    parts: [
      { id: "supported", name: { en: "Supported", es: "Respaldadas" }, value: 8 },
      { id: "partial", name: { en: "Partially supported", es: "Respaldadas en parte" }, value: 1 },
      { id: "unsupported", name: { en: "Not supported", es: "Sin respaldo" }, value: 2 },
      { id: "insufficient", name: { en: "Insufficient evidence", es: "Evidencia insuficiente" }, value: 5 },
    ],
    sources: ["src/content/cases.ts"],
    method: {
      steps: [
        `grep -cE 'status: "(SUPPORTED|PARTIAL|UNSUPPORTED)"' src/content/cases.ts`,
        `grep -c 'status: "INSUFFICIENT_EVIDENCE"' src/content/cases.ts`,
        `grep -c 'criterionIds: \\["' src/content/cases.ts`,
        `grep -c 'criterionIds: \\[\\]' src/content/cases.ts`,
      ],
      note: {
        en: "The first two commands count the conclusions, 11 and 5. The last two count the claims with an applicable criterion and without one, and give the same.",
        es: "Las dos primeras órdenes cuentan las conclusiones, 11 y 5. Las dos últimas cuentan las afirmaciones con criterio aplicable y sin él, y dan lo mismo.",
      },
    },
  },
  "verificamente-reviewed-criteria": {
    ...verificamente,
    kind: "scope",
    value: 0,
    of: 24,
    unit: { en: "criteria reviewed by professionals", es: "criterios revisados por profesionales" },
    says: {
      en: "The catalog has 24 criteria to evaluate with, and all of them are recorded as drafts, without professional review.",
      es: "El catálogo tiene 24 criterios para evaluar, y todos constan como borradores, sin revisión profesional.",
    },
    leavesOut: {
      en: "It only counts professional review, and says nothing about any other kind. It does not say that they are wrong either: each one names its source and its limit.",
      es: "Solo cuenta la revisión profesional, y no dice nada de otras revisiones. Tampoco dice que estén mal: cada uno nombra su fuente y su límite.",
    },
    scope: {
      en: "The criteria that the prototype can evaluate with. The catalog has another 6 that are only for reading.",
      es: "Los criterios con los que el prototipo puede evaluar. El catálogo tiene otros 6 que son solo de lectura.",
    },
    sources: [
      "src/data/evidence/academic-2/catalog.json",
      "src/data/evidence/academic-2/capabilities.json",
    ],
    method: {
      steps: [
        `grep -cE '^ +"id":' src/data/evidence/academic-2/capabilities.json`,
        `grep '"reviewStatus"' src/data/evidence/academic-2/catalog.json | sort | uniq -c`,
      ],
    },
  },
  "verificamente-tests": {
    ...verificamente,
    kind: "quality",
    value: 837,
    of: 849,
    unit: { en: "unit and integration tests that pass", es: "pruebas unitarias y de integración que pasan" },
    says: {
      en: "Of the 849, 837 pass, 0 fail, and 12 are skipped. They check that each case cites criteria that exist, and that the code rejects quotes that do not match, among other things.",
      es: "De las 849, 837 pasan, 0 fallan y 12 se omiten. Comprueban, entre otras cosas, que cada caso cite criterios que existen y que el código rechace las citas que no coinciden.",
    },
    leavesOut: {
      en: "The 12 skipped ones did not run: 11 need a Redis server and 1 needs a transcription tool, and neither was ready on my computer. I measured it there, not in continuous integration. And no test proves that a conclusion is medically right.",
      es: "Las 12 omitidas no se ejecutaron: 11 necesitan un servidor Redis y 1, una herramienta de transcripción, y ninguno estaba listo en mi computadora. La medí ahí, no en integración continua. Y ninguna prueba demuestra que una conclusión sea médicamente correcta.",
    },
    scope: {
      en: "The branch of the public demo, where the continuous integration does not run.",
      es: "La rama de la demo pública, donde la integración continua no se ejecuta.",
    },
    parts: [
      { id: "passed", name: { en: "Passed", es: "Superadas" }, value: 837 },
      { id: "failed", name: { en: "Failed", es: "Fallidas" }, value: 0 },
      { id: "skipped", name: { en: "Skipped, not run", es: "Omitidas, sin ejecutar" }, value: 12 },
    ],
    sources: ["tests/unit/", "tests/integration/", "vitest.config.ts"],
    method: { environment: "Node.js 26", steps: ["npm ci", "npm test"] },
    ciRun: {
      value: 800,
      of: 812,
      date: "2026-12-14",
      commit: "8867a834a42973934bb44f795b0dbf29c6c3a5b2",
      url: "https://github.com/JoseAMota11/verificamente/actions/runs/49325693616",
      note: {
        en: "It is the main branch, an earlier version with fewer tests. The other 12 were skipped there too.",
        es: "Es la rama principal, una versión anterior con menos pruebas. Las otras 12 también se omitieron.",
      },
    },
  },
} satisfies Record<string, Metric>;

export type MetricId = keyof typeof metrics;
