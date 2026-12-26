import type { CaseStudy, Localized } from "../types";

// Answers of the published API to the same requests: from the owner of the book,
// from another account that knows its address, and for a book that doesn't exist.
// They come from running the version below with two made-up accounts.
type ApiRequest = {
  action: Localized;
  method: string;
  path: string;
  owner: number;
  other: number;
  missing: number;
};

export const bookRequests: ApiRequest[] = [
  {
    action: { en: "Open it", es: "Abrirlo" },
    method: "GET",
    path: "/books/:id",
    owner: 200,
    other: 404,
    missing: 404,
  },
  {
    action: { en: "Read its reviews", es: "Leer sus reseñas" },
    method: "GET",
    path: "/reviews/:bookId",
    owner: 200,
    other: 404,
    missing: 404,
  },
  {
    action: { en: "Review it", es: "Reseñarlo" },
    method: "POST",
    path: "/reviews",
    owner: 201,
    other: 404,
    missing: 404,
  },
  {
    action: { en: "Export it", es: "Exportarlo" },
    method: "GET",
    path: "/books/:id/export",
    owner: 200,
    other: 404,
    missing: 404,
  },
  {
    action: { en: "Edit it", es: "Editarlo" },
    method: "PATCH",
    path: "/books/:id",
    owner: 200,
    other: 400,
    missing: 400,
  },
  {
    action: { en: "Delete it", es: "Borrarlo" },
    method: "DELETE",
    path: "/books/:id",
    owner: 200,
    other: 400,
    missing: 400,
  },
];

/** What each version has, part by part. From the Git history, and José for where it was published. */
export const twoVersions: { part: Localized; before: Localized; after: Localized }[] = [
  {
    part: { en: "Interface", es: "Interfaz" },
    before: { en: "Ant Design, light and dark", es: "Ant Design, claro y oscuro" },
    after: {
      en: "The same components, redesigned from top to bottom",
      es: "Los mismos componentes, rediseñados de arriba abajo",
    },
  },
  {
    part: { en: "API routes", es: "Rutas de la API" },
    before: { en: "12", es: "12" },
    after: {
      en: "The same 12, and one that says the server is up",
      es: "Las mismas 12, y una que dice si el servidor está en pie",
    },
  },
  {
    part: { en: "Data", es: "Datos" },
    before: { en: "SQLite, in a file on Render", es: "SQLite, en un archivo en Render" },
    after: {
      en: "PostgreSQL in the published version, SQLite to run it on a computer",
      es: "PostgreSQL en la versión publicada, SQLite para ejecutarla en una computadora",
    },
  },
  {
    part: { en: "Schema", es: "Esquema" },
    before: {
      en: "Tables created at startup",
      es: "Tablas creadas al arrancar",
    },
    after: {
      en: "PostgreSQL adds migrations checked before startup",
      es: "PostgreSQL añade migraciones, comprobadas antes de arrancar",
    },
  },
  {
    part: { en: "Checks", es: "Comprobación" },
    before: { en: "No automated tests", es: "Sin pruebas automáticas" },
    after: {
      en: "Automated tests on every change",
      es: "Pruebas automáticas en cada cambio",
    },
  },
];

export const readstack: CaseStudy = {
  projectId: "readstack",
  // The last version of the code. The commit after it only edits the README.
  commit: "b388313c328cb81d08d2c752f04a4ee899fc8bf7",
  commitDate: "2026-11-18",
  lead: {
    en: "When many accounts share one server, each book has to exist only for its owner. ReadStack checks it in the API, and its database checks it again for reviews.",
    es: "Cuando muchas cuentas comparten un servidor, cada libro debe existir solo para su dueño. ReadStack lo comprueba en la API, y su base de datos lo repite con las reseñas.",
  },
  description: {
    en: "How ReadStack keeps each reader's library apart: REST API, authentication, two databases, what changed in two years, and its limits.",
    es: "Cómo ReadStack separa la biblioteca de cada lector: API REST, autenticación, dos bases de datos, qué cambió en dos años y sus límites.",
  },
  facts: [
    {
      term: { en: "My role", es: "Mi papel" },
      text: {
        en: "I built the original from scratch. I renewed it with AI assistants",
        es: "Construí la original desde cero. La renové con asistentes de IA",
      },
    },
    {
      term: { en: "Status", es: "Estado" },
      text: {
        en: "Learning project, with a public demo",
        es: "Proyecto de aprendizaje, con demo pública",
      },
    },
  ],
  shot: {
    image: "/projects/cases/readstack-book.webp",
    width: 1600,
    height: 1250,
    phoneImage: "/projects/cases/readstack-book-phone.webp",
    phoneWidth: 1170,
    phoneHeight: 2100,
    alt: {
      en: "The page of a book in ReadStack, in Spanish: the cover of Dune, by Frank Herbert, with the average of its reviews.",
      es: "La página de un libro en ReadStack: la portada de Dune, de Frank Herbert, con el promedio de sus reseñas.",
    },
  },
  sections: [
    {
      id: "origin",
      label: { en: "The origin", es: "El origen" },
      title: { en: "A test with no name", es: "Una prueba sin nombre" },
      surface: "paper",
      blocks: [
        {
          kind: "text",
          text: {
            en: "I wrote the first version in November 2024, from scratch. I was looking for a job, and it was the technical test of a hiring process. It did not even have a name.",
            es: "Escribí la primera versión en noviembre de 2024, desde cero. Buscaba trabajo y era la prueba técnica de un proceso de selección. Ni siquiera tenía nombre.",
          },
        },
        {
          kind: "text",
          text: {
            en: "It already did what it does today: sign up and sign in, books with filters and pages, reviews with a rating, favorites, and each book as a CSV file. In front, a Next.js interface. Behind it, an Express API with SQLite.",
            es: "Ya hacía lo que hace hoy: registro e inicio de sesión, libros con filtros y páginas, reseñas con nota, favoritos y cada libro en un archivo CSV. Delante, una interfaz de Next.js. Detrás, una API de Express con SQLite.",
          },
          evidence: [
            "backend/src/routes/book.route.ts",
            "backend/src/routes/review.route.ts",
            "backend/src/routes/user.route.ts",
          ],
        },
      ],
    },
    {
      id: "isolation",
      label: { en: "The isolation", es: "El aislamiento" },
      title: { en: "The same book, two readers", es: "El mismo libro, dos lectores" },
      surface: "table",
      blocks: [
        {
          kind: "text",
          text: {
            en: "Ana saves Dune. Luis has his own account and gets hold of the exact address of Ana's book. This is what the API answers to each of them, and what it answers when a book does not exist.",
            es: "Ana guarda Dune. Luis tiene su propia cuenta y consigue la dirección exacta del libro de Ana. Esto es lo que la API le responde a cada uno, y lo que responde cuando un libro no existe.",
          },
        },
        { kind: "figure", figure: "two-readers" },
        {
          kind: "text",
          text: {
            en: "Luis's column and the last one are the same. The API does not tell him that the book belongs to someone else, because that would already confirm that it is there.",
            es: "La columna de Luis y la última son iguales. La API no le dice que el libro es de otra persona, porque eso ya confirmaría que está ahí.",
          },
          evidence: [
            "backend/src/controllers/book.controller.ts",
            "backend/tests/books.ownership.test.ts",
            "backend/tests/reviews.ownership.test.ts",
          ],
        },
      ],
    },
    {
      id: "path",
      label: { en: "The path", es: "El recorrido" },
      title: { en: "The token says who is asking", es: "El token dice quién pregunta" },
      surface: "table",
      blocks: [
        {
          kind: "flow",
          zones: [
            {
              name: { en: "Browser", es: "Navegador" },
              steps: [
                {
                  name: { en: "Next.js interface", es: "Interfaz de Next.js" },
                  text: {
                    en: "Sends each request with the token of the session.",
                    es: "Envía cada petición con el token de la sesión.",
                  },
                },
              ],
            },
            {
              name: { en: "Express API", es: "API de Express" },
              steps: [
                {
                  name: { en: "Session", es: "Sesión" },
                  text: {
                    en: "Checks the signature of the token and when it expires.",
                    es: "Comprueba la firma del token y cuándo vence.",
                  },
                },
                {
                  name: { en: "Validation", es: "Validación" },
                  text: {
                    en: "Zod rejects data that does not have the right shape.",
                    es: "Zod rechaza los datos que no tienen la forma correcta.",
                  },
                },
                {
                  name: { en: "Owner", es: "Dueño" },
                  text: {
                    en: "It comes from the token, whatever the form says.",
                    es: "Sale del token, diga lo que diga el formulario.",
                  },
                },
                {
                  name: { en: "Query", es: "Consulta" },
                  text: {
                    en: "Asks for the book by its id and its owner.",
                    es: "Pide el libro por su id y por su dueño.",
                  },
                },
              ],
            },
            {
              name: { en: "Database", es: "Base de datos" },
              steps: [
                {
                  name: { en: "PostgreSQL or SQLite", es: "PostgreSQL o SQLite" },
                  text: {
                    en: "The settings of the server choose one. The rest of the API does not know which.",
                    es: "La configuración del servidor elige una. El resto de la API no sabe cuál es.",
                  },
                },
              ],
            },
          ],
          caption: {
            en: "Without a valid token, the request stops at the first step of the API, with a 401.",
            es: "Sin un token válido, la petición se detiene en el primer paso de la API, con un 401.",
          },
        },
        {
          kind: "text",
          text: {
            en: "Passwords are stored with bcrypt, and the session is a signed JWT that lasts six hours.",
            es: "Las contraseñas se guardan con bcrypt, y la sesión es un JWT firmado que dura seis horas.",
          },
          evidence: [
            "backend/src/middlewares/book.middleware.ts",
            "backend/src/models/book.model.ts",
            "backend/src/models/user.model.ts",
          ],
          metrics: ["readstack-session-routes"],
        },
      ],
    },
    {
      id: "decisions",
      label: { en: "The decisions", es: "Las decisiones" },
      title: {
        en: "Three decisions in the back room",
        es: "Tres decisiones de la trastienda",
      },
      surface: "paper",
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: {
                en: "The database checks the owner too",
                es: "La base de datos también comprueba el dueño",
              },
              text: {
                en: "In PostgreSQL, each review carries its book and its owner in one key, and it is only stored if that pair exists. If a query of the API ever got it wrong, the database would refuse a review on someone else's book.",
                es: "En PostgreSQL, cada reseña lleva su libro y su dueño en una sola clave, y solo se guarda si esa pareja existe. Si una consulta de la API se equivocara, la base rechazaría una reseña sobre el libro de otra persona.",
              },
              tradeOff: {
                en: "The owner is stored twice, and SQLite does not have this second check.",
                es: "El dueño se guarda dos veces, y SQLite no tiene esta segunda comprobación.",
              },
              evidence: [
                "backend/migrations/0001_initial_schema.sql",
                "backend/src/database/postgres-review.ts",
              ],
            },
            {
              title: {
                en: "Two databases behind one contract",
                es: "Dos bases de datos detrás de un contrato",
              },
              text: {
                en: "SQLite is a file: the project starts on any computer without installing a server. PostgreSQL is a server of its own, and the one the published version uses. Both fulfill the same TypeScript interfaces, so routes and controllers are written only once.",
                es: "SQLite es un archivo: el proyecto arranca en cualquier computadora sin instalar un servidor. PostgreSQL es un servidor aparte, y es el que usa la versión publicada. Las dos cumplen las mismas interfaces de TypeScript, así que las rutas y los controladores se escriben una sola vez.",
              },
              tradeOff: {
                en: "Every query is written twice, and PostgreSQL has to imitate details of SQLite, such as ignoring upper case only in unaccented letters. It has not been proven that both answer the same in every case.",
                es: "Cada consulta se escribe dos veces, y PostgreSQL tiene que imitar detalles de SQLite, como ignorar las mayúsculas solo en las letras sin tilde. No está demostrado que las dos respondan igual en todos los casos.",
              },
              evidence: [
                "backend/src/models/data-access.ts",
                "backend/src/database/provider.ts",
                "backend/tests/provider-parity-security.test.ts",
              ],
            },
            {
              title: {
                en: "If the database is not ready, the API does not start",
                es: "Si la base no está lista, la API no arranca",
              },
              text: {
                en: "Before it accepts a single request, the PostgreSQL version compares the tables, the keys, and the migrations already applied with what the code expects. Each migration has a fingerprint: if someone edits one after applying it, the server refuses to start.",
                es: "Antes de aceptar una sola petición, la versión con PostgreSQL compara las tablas, las claves y las migraciones ya aplicadas con lo que espera el código. Cada migración tiene una huella: si alguien edita una después de aplicarla, el servidor se niega a arrancar.",
              },
              tradeOff: {
                en: "Publishing a change in the tables takes two steps, and always in the same order.",
                es: "Publicar un cambio en las tablas pide dos pasos, y siempre en el mismo orden.",
              },
              evidence: [
                "backend/src/database/readiness.ts",
                "backend/src/database/startup.ts",
                "backend/src/migrations/runner.ts",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "renewal",
      label: { en: "The renewal", es: "La renovación" },
      title: { en: "Two years later", es: "Dos años después" },
      surface: "paper",
      blocks: [
        {
          kind: "text",
          text: {
            en: "In November 2026, while I was learning to develop with AI agents, I went back to that test. I renewed how it looks and named it ReadStack. What a reader can do in it is practically the same. What changed is around it, starting with the SQLite file it used on Render, which gave way to PostgreSQL.",
            es: "En noviembre de 2026, mientras aprendía a desarrollar con agentes de IA, volví a aquella prueba. Renové su presentación y la llamé ReadStack. Lo que un lector puede hacer en ella es prácticamente lo mismo. Cambió lo que hay alrededor, empezando por el archivo de SQLite que usaba en Render, que dejó paso a PostgreSQL.",
          },
        },
        { kind: "figure", figure: "two-versions" },
        { kind: "metrics", metrics: ["readstack-tests"] },
        {
          kind: "shot",
          shot: {
            image: "/projects/cases/readstack-library.webp",
            width: 1600,
            height: 1250,
            phoneImage: "/projects/cases/readstack-library-phone.webp",
            phoneWidth: 1170,
            phoneHeight: 2340,
            alt: {
              en: "The library of ReadStack, in Spanish: a search box, filters by author, year, and genre, and a row of books with their covers.",
              es: "La biblioteca de ReadStack: un buscador, filtros por autor, año y género, y los libros con sus portadas.",
            },
            caption: {
              en: "The current interface, running on my computer with a made-up reader.",
              es: "La interfaz actual, en mi computadora y con un lector inventado.",
            },
          },
        },
      ],
    },
    {
      id: "limits",
      label: { en: "The limits", es: "Los límites" },
      title: { en: "What to know before using it", es: "Lo que hay que saber antes de usarla" },
      surface: "paper",
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: { en: "It is for learning", es: "Es para aprender" },
              text: {
                en: "It is not a service to trust with your real library. The test account of the demo is shared, so anyone can change its books. The interface is only in Spanish.",
                es: "No es un servicio al que confiarle tu biblioteca de verdad. La cuenta de prueba de la demo es compartida, así que cualquiera puede cambiar sus libros. La interfaz está solo en español.",
              },
              evidence: ["README.md"],
            },
            {
              title: {
                en: "Signing out does not cancel the token",
                es: "Cerrar sesión no anula el token",
              },
              text: {
                en: "It is deleted from the browser, but a copy would keep working until it expires. And it lives in a cookie that the JavaScript of the page can read.",
                es: "Se borra del navegador, pero una copia seguiría sirviendo hasta que venza. Y vive en una cookie que el JavaScript de la página puede leer.",
              },
              evidence: ["README.md", "backend/src/models/user.model.ts"],
            },
            {
              title: {
                en: "The limit of attempts is forgotten",
                es: "El límite de intentos se olvida",
              },
              text: {
                en: "The API slows down whoever tries many passwords on an account, but it keeps the count in memory. It starts from zero when the server restarts, and two servers would not share it.",
                es: "La API frena a quien prueba muchas contraseñas en una cuenta, pero lleva la cuenta en memoria. Vuelve a cero cuando el servidor se reinicia, y dos servidores no la compartirían.",
              },
              evidence: ["backend/src/middlewares/auth-rate-limit.middleware.ts"],
            },
          ],
        },
      ],
    },
    {
      id: "role",
      label: { en: "My role", es: "Mi papel" },
      title: { en: "Two stages, two ways of working", es: "Dos etapas, dos formas de trabajar" },
      surface: "paper",
      blocks: [
        {
          kind: "text",
          text: {
            en: "I built the 2024 application myself: the interface, the API, the database, and the rule that a book is always requested with its owner. What came in 2026 was made with AI assistants: the redesign, the move to PostgreSQL, the migrations, and the tests.",
            es: "La aplicación de 2024 la construí yo: la interfaz, la API, la base de datos y la regla de que un libro siempre se pide con su dueño. Lo que llegó en 2026 se hizo con asistentes de IA: el rediseño, el paso a PostgreSQL, las migraciones y las pruebas.",
          },
        },
      ],
    },
  ],
};
