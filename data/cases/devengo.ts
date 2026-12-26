import type { CaseStudy, Localized } from "../types";

// Every amount is in whole cents and was calculated with the published code at
// the commit below, and then repeated in the public demo. The salaries are made up.

type SlipLine = {
  concept: Localized;
  how?: Localized;
  cents: number;
  // The official documents behind the line, as Devengo cites them.
  sources?: { label: string; url: string }[];
};

/** A salary of RD$50,000.00, paid on February 1, 2026. */
export const salarySlip = {
  gross: { concept: { en: "Gross salary", es: "Sueldo bruto" }, cents: 50_000_00 },
  contributions: [
    {
      concept: { en: "Pension (AFP)", es: "Pensión (AFP)" },
      how: { en: "2.87% of the salary", es: "2.87 % del sueldo" },
      cents: 1_435_00,
      sources: [
        { label: "TSS", url: "https://tss.gob.do/preguntas-frecuentes/" },
        {
          label: "Ley 87-01",
          url: "https://sb.gob.do/media/qd4piiir/ley_8701_y_sus_modificaciones_actualizado_julio_2020_2.pdf",
        },
      ],
    },
    {
      concept: { en: "Health (SFS)", es: "Salud (SFS)" },
      how: { en: "3.04% of the salary", es: "3.04 % del sueldo" },
      cents: 1_520_00,
      sources: [
        { label: "TSS", url: "https://tss.gob.do/preguntas-frecuentes/" },
        {
          label: "Ley 87-01",
          url: "https://sb.gob.do/media/qd4piiir/ley_8701_y_sus_modificaciones_actualizado_julio_2020_2.pdf",
        },
      ],
    },
  ],
  taxBase: {
    concept: { en: "Taxable income", es: "Base del impuesto" },
    cents: 47_045_00,
  },
  tax: {
    concept: { en: "Income tax (ISR)", es: "Impuesto (ISR)" },
    how: {
      en: "15% of what goes over RD$416,220.01 a year, divided by 12",
      es: "15 % de lo que pasa de RD$416,220.01 al año, entre 12",
    },
    cents: 1_854_00,
    sources: [
      {
        label: "DGII, DDG-AR1-2026-00001",
        url: "https://dgii.gov.do/legislacion/resoluciones/Documents/DDG-%20AR1-2026-00001.pdf#page=3",
      },
    ],
  },
  net: { concept: { en: "Net salary", es: "Sueldo neto" }, cents: 45_191_00 },
} satisfies Record<string, SlipLine | SlipLine[]>;

/** The same salary on both sides of the day the caps changed. */
export const capChange = {
  gross: 250_000_00,
  before: { date: "2026-01-31", healthCap: 216_748_00, net: 188_593_96 },
  after: { date: "2026-02-01", healthCap: 232_230_00, net: 188_240_97 },
};

/** Net salary for each cent of gross around the end of a tax bracket. */
export const centSteps = {
  firstGross: 76_799_03,
  nets: [
    65_612_32, 65_612_33, 65_612_33, 65_612_34, 65_612_35, 65_612_26, 65_612_27, 65_612_27,
    65_612_28, 65_612_29, 65_612_29, 65_612_30, 65_612_30,
  ],
};

export const devengo: CaseStudy = {
  projectId: "devengo",
  commit: "4d3a7d58bdaf399b31ff06e9b414929a6ad54d54",
  commitDate: "2026-12-17",
  lead: {
    en: "The salary you accept is not the one you take home. Devengo works out the difference and shows the rule behind each deduction.",
    es: "El sueldo que aceptas no es el que cobras. Devengo calcula la diferencia y muestra la norma detrás de cada descuento.",
  },
  description: {
    en: "How Devengo turns the payroll rules of the Dominican Republic into traceable calculations: architecture, decisions, testing, and limits.",
    es: "Cómo Devengo convierte las reglas de nómina dominicanas en cálculos que se pueden rastrear: arquitectura, decisiones, pruebas y límites.",
  },
  facts: [
    {
      term: { en: "My role", es: "Mi papel" },
      text: {
        en: "Idea, product, and direction. AI assistants wrote the code",
        es: "Idea, producto y dirección. El código lo escribieron asistentes de IA",
      },
    },
    {
      term: { en: "Status", es: "Estado" },
      text: {
        en: "Public preview, with estimates for 2026",
        es: "Vista previa pública, con estimaciones de 2026",
      },
    },
  ],
  shot: {
    image: "/projects/cases/devengo-salary.webp",
    width: 1600,
    height: 1250,
    phoneImage: "/projects/cases/devengo-salary-phone.webp",
    phoneWidth: 1170,
    phoneHeight: 1890,
    alt: {
      en: "Devengo's salary calculator, in Spanish: a gross salary of RD$50,000.00 leaves an estimated net of RD$45,191.00, with the three deductions listed.",
      es: "Calculadora de salario de Devengo: un bruto de RD$50,000.00 deja un neto estimado de RD$45,191.00, con los tres descuentos desglosados.",
    },
  },
  sections: [
    {
      id: "problem",
      label: { en: "The problem", es: "El problema" },
      title: { en: "Three deductions and a date", es: "Tres descuentos y una fecha" },
      surface: "paper",
      blocks: [
        {
          kind: "text",
          text: {
            en: "Between gross and net there are three deductions: pension (AFP), health (SFS), and income tax (ISR). The first two are a percentage with a cap. The third goes by brackets and applies to what the other two leave. And the rules depend on the date of the payroll.",
            es: "Entre el bruto y el neto hay tres descuentos: pensión (AFP), salud (SFS) e impuesto sobre la renta (ISR). Los dos primeros son un porcentaje con tope. El tercero va por tramos y se aplica a lo que dejan los otros dos. Y las reglas dependen de la fecha de la nómina.",
          },
          evidence: ["src/domain/regulations/payroll-rules.ts"],
        },
        {
          kind: "text",
          text: {
            en: "Devengo is for people on a fixed salary in the Dominican Republic who want to understand their net pay, compare two offers, or estimate rights such as the Christmas bonus and vacations. It does not ask for an account.",
            es: "Devengo es para quien cobra un sueldo fijo en República Dominicana y quiere entender su neto, comparar dos ofertas o estimar derechos como la regalía y las vacaciones. No pide crear una cuenta.",
          },
          evidence: ["docs/PRD.md"],
        },
        {
          kind: "text",
          text: {
            en: "It is my first personal project meant for real use in my everyday life. I used to use Tu Nómina RD, and that experience inspired me to develop a similar tool, with the intention of extending what it could do and adapting it to my needs. I think it could also be useful to other people in the country.",
            es: "Es mi primer proyecto personal pensado para darle un uso real en mi vida cotidiana. Antes utilizaba Tu Nómina RD, y esa experiencia me inspiró a desarrollar una herramienta similar, con la intención de ampliar sus capacidades y adaptarla a mis necesidades. Creo que también podría ser útil para otras personas en el país.",
          },
          evidence: ["docs/PRD.md"],
        },
      ],
    },
    {
      id: "calculation",
      label: { en: "The calculation", es: "El cálculo" },
      title: { en: "One salary, line by line", es: "Un sueldo, línea por línea" },
      surface: "paper",
      blocks: [
        { kind: "figure", figure: "salary-slip" },
        {
          kind: "text",
          text: {
            en: "The same engine feeds the offer comparison, the raise simulator, and the yearly projection. No screen has its own copy of the formula.",
            es: "El mismo motor alimenta el comparador de ofertas, el simulador de aumentos y la proyección anual. Ninguna pantalla tiene su propia copia de la fórmula.",
          },
          evidence: [
            "src/domain/payroll/calculate-payroll.ts",
            "src/domain/simulations/compare-offers.ts",
          ],
        },
        {
          kind: "shot",
          shot: {
            image: "/projects/cases/devengo-offers.webp",
            width: 1600,
            height: 1055,
            phoneImage: "/projects/cases/devengo-offers-phone.webp",
            phoneWidth: 1170,
            phoneHeight: 1575,
            alt: {
              en: "Devengo's offer comparison, in Spanish, with the cash that each of two salaries leaves per month and per year: offer B leaves RD$11,539.95 more a month.",
              es: "Comparador de ofertas de Devengo, con el efectivo que deja cada uno de dos sueldos al mes y al año: la oferta B deja RD$11,539.95 más al mes.",
            },
            caption: {
              en: "The offer comparison in the public preview, with two made-up gross salaries: RD$50,000 and RD$65,000.",
              es: "El comparador de ofertas de la vista previa pública, con dos sueldos brutos inventados: RD$50,000 y RD$65,000.",
            },
          },
        },
      ],
    },
    {
      id: "architecture",
      label: { en: "The architecture", es: "La arquitectura" },
      title: {
        en: "The math happens in your browser",
        es: "Las cuentas se hacen en tu navegador",
      },
      surface: "table",
      blocks: [
        {
          kind: "text",
          text: {
            en: "Devengo is a Next.js application with no database. The server delivers static pages, and the browser calculates with functions that know nothing about React, the network, or storage.",
            es: "Devengo es una aplicación de Next.js sin base de datos. El servidor entrega páginas estáticas y el navegador calcula con funciones que no saben nada de React, de la red ni del almacenamiento.",
          },
          evidence: ["docs/ARCHITECTURE.md"],
        },
        {
          kind: "flow",
          zones: [
            {
              name: { en: "Server", es: "Servidor" },
              steps: [
                {
                  name: { en: "Static pages", es: "Páginas estáticas" },
                  text: {
                    en: "Interface, rules, and official sources travel together.",
                    es: "La interfaz, las reglas y las fuentes oficiales viajan juntas.",
                  },
                },
              ],
            },
            {
              name: { en: "Browser", es: "Navegador" },
              steps: [
                {
                  name: { en: "Form", es: "Formulario" },
                  text: {
                    en: "Takes the amount as text.",
                    es: "Recibe el monto como texto.",
                  },
                },
                {
                  name: { en: "Validation", es: "Validación" },
                  text: {
                    en: "Zod rejects anything ambiguous.",
                    es: "Zod rechaza lo que es ambiguo.",
                  },
                },
                {
                  name: { en: "Rules", es: "Reglas" },
                  text: {
                    en: "The date picks rates, caps, and brackets.",
                    es: "La fecha elige tasas, topes y tramos.",
                  },
                },
                {
                  name: { en: "Calculation", es: "Cálculo" },
                  text: {
                    en: "Pure functions with Decimal.js.",
                    es: "Funciones puras con Decimal.js.",
                  },
                },
                {
                  name: { en: "Result", es: "Resultado" },
                  text: {
                    en: "Each line with its rule and its source.",
                    es: "Cada línea con su regla y su fuente.",
                  },
                },
              ],
            },
            {
              name: { en: "Only if you ask for it", es: "Solo si lo pides" },
              optional: true,
              steps: [
                {
                  name: { en: "Saved simulation", es: "Simulación guardada" },
                  text: {
                    en: "Your inputs stay in the storage of that browser.",
                    es: "Tus datos quedan en el almacenamiento de ese navegador.",
                  },
                },
              ],
            },
          ],
          caption: {
            en: "Nothing goes back up: the amounts never reach the server.",
            es: "Nada vuelve hacia arriba: los montos no llegan al servidor.",
          },
        },
      ],
    },
    {
      id: "decisions",
      label: { en: "The decisions", es: "Las decisiones" },
      title: { en: "Four decisions and what they cost", es: "Cuatro decisiones y lo que cuestan" },
      surface: "paper",
      blocks: [
        {
          kind: "text",
          text: {
            en: "My main priority is that the calculations are precise and reliable, so people can use Devengo with confidence and without constantly worrying about errors. That is the goal, not a guarantee. The engineering decisions I value most come from it: precision with money, rules that can be traced to their source, and rigorous validation.",
            es: "Mi principal prioridad es que los cálculos sean precisos y fiables, para que se pueda usar Devengo con confianza y sin preocuparse constantemente por posibles errores. Es el objetivo, no una garantía. De ahí salen las decisiones de ingeniería que más valoro: la precisión con el dinero, las normas que se pueden rastrear hasta su fuente y la validación rigurosa.",
          },
        },
        {
          kind: "points",
          points: [
            {
              title: {
                en: "Rules are data, with a date and a source",
                es: "Las reglas son datos, con fecha y fuente",
              },
              text: {
                en: "Rates, caps, and brackets live apart from the calculation. Each rule states when it applies and which official document it comes from. That is why the same salary can leave a different net from one day to the next.",
                es: "Las tasas, los topes y los tramos viven aparte del cálculo. Cada regla dice desde cuándo vale y de qué documento oficial sale. Por eso el mismo sueldo puede dejar otro neto de un día para otro.",
              },
              figure: "cap-change",
              tradeOff: {
                en: "Nothing updates by itself: someone has to check and record every change in the law.",
                es: "Nada se actualiza solo: alguien tiene que verificar y registrar cada cambio de la norma.",
              },
              evidence: [
                "src/domain/regulations/payroll-rules.ts",
                "src/domain/regulations/payroll-sources.ts",
                "src/domain/payroll/coverage.ts",
              ],
              metrics: ["devengo-official-documents"],
            },
            {
              title: {
                en: "Without a verified rule, there is no figure",
                es: "Sin una regla verificada, no hay cifra",
              },
              text: {
                en: "The engine does not only return amounts. It can also answer that an input is invalid, that a case is not covered, or that there is no solution. Pick a date in 2027 and Devengo says it is not covered instead of guessing, even though the tax brackets of that year are already in the code.",
                es: "El motor no solo devuelve montos. También puede responder que un dato es inválido, que un caso no está cubierto o que no hay solución. Con una fecha de 2027, Devengo dice que no la cubre en vez de aproximar, aunque los tramos del impuesto de ese año ya estén en el código.",
              },
              tradeOff: {
                en: "It leaves people out, such as anyone with two employers.",
                es: "Deja gente fuera, como quien tiene dos empleadores.",
              },
              evidence: ["src/domain/payroll/contracts.ts", "docs/CALCULATION_SPEC.md"],
            },
            {
              title: {
                en: "Money is never calculated with floats",
                es: "El dinero no se calcula con decimales binarios",
              },
              text: {
                en: "In JavaScript, 0.1 + 0.2 is not exactly 0.3. Amounts enter as text with two decimals and are calculated with Decimal.js. They are rounded to the cent at three fixed points: each contribution and the tax of the month.",
                es: "En JavaScript, 0.1 + 0.2 no da exactamente 0.3. Los montos entran como texto con dos decimales y se calculan con Decimal.js. Se redondean al centavo en tres puntos fijos: cada aporte y el impuesto del mes.",
              },
              tradeOff: {
                en: "The order of that rounding is a convention of the project, not one confirmed by an official payroll.",
                es: "El orden de ese redondeo es una convención del proyecto, no una confirmada con una nómina oficial.",
              },
              evidence: ["src/domain/money.ts", "src/domain/taxes/salary-isr.ts"],
            },
            {
              title: {
                en: "Amounts stay in the browser",
                es: "Los montos se quedan en el navegador",
              },
              text: {
                en: "There are no accounts and no analytics. A simulation is only saved when you ask for it, and its result is calculated again when you open it. Several browser tests watch the requests of the page and fail if an amount shows up in any of them.",
                es: "No hay cuentas ni analítica. Una simulación solo se guarda si lo pides, y su resultado se vuelve a calcular al abrirla. Varias pruebas de navegador vigilan las peticiones de la página y fallan si un monto aparece en alguna.",
              },
              tradeOff: {
                en: "Saved simulations do not follow you to another device.",
                es: "Las simulaciones guardadas no te siguen a otro dispositivo.",
              },
              evidence: ["src/lib/storage/scenario-storage.ts", "tests/e2e/payroll.spec.ts"],
            },
          ],
        },
      ],
    },
    {
      id: "challenge",
      label: { en: "The challenge", es: "El reto" },
      title: {
        en: "One cent more gross, nine cents less net",
        es: "Un centavo más de bruto, nueve menos de neto",
      },
      surface: "table",
      blocks: [
        {
          kind: "text",
          text: {
            en: "Devengo also answers the opposite question: how much gross it takes to earn a certain net. It looks like a plain binary search, but the official tax scale jumps between brackets, and rounding to the cent adds smaller jumps. Sometimes the gross goes up and the net goes down.",
            es: "Devengo también responde la pregunta contraria: cuánto bruto hace falta para cobrar cierto neto. Parece una simple búsqueda binaria, pero la escala oficial del impuesto da saltos entre tramos y el redondeo al centavo añade otros más pequeños. A veces el bruto sube y el neto baja.",
          },
        },
        { kind: "figure", figure: "cent-steps" },
        {
          kind: "text",
          text: {
            en: "So the search runs inside each bracket, where a higher tax base never lowers the net. Then it checks, one by one, the few cents that rounding leaves in doubt, five at most, and keeps the lowest gross that works. The specification includes the proof, and the tests compare it with a second calculation made with whole numbers.",
            es: "Por eso la búsqueda se hace dentro de cada tramo, donde una base mayor nunca baja el neto. Después revisa uno por uno los centavos que el redondeo deja en duda, cinco como máximo, y se queda con el bruto más bajo que cumple. La especificación incluye la demostración, y las pruebas la comparan con un segundo cálculo hecho con números enteros.",
          },
          evidence: [
            "src/domain/payroll/calculate-gross.ts",
            "docs/CALCULATION_SPEC.md",
            "tests/unit/payroll.test.ts",
          ],
        },
      ],
    },
    {
      id: "checks",
      label: { en: "The checks", es: "La comprobación" },
      title: { en: "Who checks the math", es: "Quién revisa las cuentas" },
      surface: "paper",
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: {
                en: "Expected values from outside the code",
                es: "Valores esperados que no salen del código",
              },
              text: {
                en: "The reference cases of the payroll were calculated separately. They cover the caps, the end of each bracket, and the places where rounding moves a cent.",
                es: "Los casos de referencia de la nómina se calcularon por separado. Cubren los topes, el final de cada tramo y los puntos donde el redondeo mueve un centavo.",
              },
              evidence: ["docs/PAYROLL_N01_FIXTURES.md", "tests/fixtures/payroll-reference.ts"],
            },
            {
              title: {
                en: "The production build, in a real browser",
                es: "La versión de producción, en un navegador real",
              },
              text: {
                en: "Playwright goes through the calculators and simulators in Chromium, keyboard included, and axe looks for accessibility problems.",
                es: "Playwright recorre las calculadoras y los simuladores en Chromium, también con el teclado, y axe busca problemas de accesibilidad.",
              },
              evidence: ["playwright.config.ts", "tests/e2e/foundation.spec.ts"],
              metrics: ["devengo-browser-tests"],
            },
            {
              title: { en: "Everything again on every change", es: "Todo otra vez en cada cambio" },
              text: {
                en: "Continuous integration repeats the lint, the types, the tests, the build, and a check for vulnerable dependencies.",
                es: "La integración continua repite el lint, los tipos, las pruebas, el build y una revisión de dependencias vulnerables.",
              },
              evidence: [".github/workflows/ci.yml"],
              metrics: ["devengo-unit-tests"],
            },
          ],
        },
        {
          kind: "metrics",
          metrics: ["devengo-coverage"],
        },
      ],
    },
    {
      id: "limits",
      label: { en: "The limits", es: "Los límites" },
      title: { en: "What it does not do yet", es: "Lo que todavía no hace" },
      surface: "paper",
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: { en: "It is still a preview", es: "Sigue siendo una vista previa" },
              text: {
                en: "It asks search engines not to index it. The salary observatory and the learning section are announced in its menu, but they are not published yet.",
                es: "Pide a los buscadores que no la indexen. El observatorio salarial y la sección para aprender están anunciados en su menú, pero todavía no están publicados.",
              },
              evidence: ["src/app/layout.tsx", "src/lib/navigation.ts"],
            },
            {
              title: { en: "Its payroll covers one case", es: "Su nómina cubre un caso" },
              text: {
                en: "A fixed salary for a full month of 2026, with one employer, in the contributory regime.",
                es: "Un sueldo fijo por un mes completo de 2026, con un solo empleador y en el régimen contributivo.",
              },
              evidence: ["src/domain/payroll/coverage.ts"],
            },
            {
              title: {
                en: "It has not been compared with an official payroll",
                es: "No se ha comparado con una nómina oficial",
              },
              text: {
                en: "The formulas come from public documents. How the TSS and DGII systems round is still unconfirmed, so a real pay slip can differ. The results do not replace professional advice.",
                es: "Las fórmulas salen de documentos públicos. Falta confirmar cómo redondean los sistemas de la TSS y la DGII, así que un volante real puede diferir. Los resultados no sustituyen una asesoría profesional.",
              },
              evidence: ["docs/PAYROLL_G02_EVIDENCE.md"],
            },
            {
              title: { en: "Safari is still untested", es: "Falta probarlo en Safari" },
              text: {
                en: "The automated tests of the repository use Chromium. Some flows were also checked by hand in Edge and Firefox.",
                es: "Las pruebas automáticas del repositorio usan Chromium. Algunos flujos también se revisaron a mano en Edge y Firefox.",
              },
              evidence: ["docs/LABOR_L06_QUALITY.md"],
            },
          ],
        },
      ],
    },
    {
      id: "role",
      label: { en: "My role", es: "Mi papel" },
      title: { en: "My role and what comes next", es: "Mi papel y lo que sigue" },
      surface: "paper",
      blocks: [
        {
          kind: "text",
          text: {
            en: "Devengo was entirely my idea. I defined and directed the product: its scope, its five stages, and what went into each one. I did not write the code; I delegated all of the implementation to AI assistants. The work follows this order: planning, implementation, an independent review by a different assistant, and my approval.",
            es: "Devengo fue completamente idea mía. Definí y dirigí el producto: su alcance, sus cinco etapas y lo que entraba en cada una. No escribí el código; delegué toda la implementación en asistentes de IA. El trabajo sigue este orden: planificación, implementación, revisión independiente de otro asistente y mi aprobación.",
          },
          evidence: ["PLAN.md", "AGENT_STRATEGY.md", "PROGRESS.md"],
        },
        {
          kind: "text",
          text: {
            en: "The most important thing I have learned is how much time planning deserves. Even with the implementation delegated, unexpected problems can come up along the way. Taking the time to define the scope, the approach, the priorities, and the acceptance criteria reduces uncertainty and rework.",
            es: "Lo más importante que he aprendido es cuánto tiempo merece la planificación. Aunque la implementación esté delegada, por el camino pueden surgir imprevistos. Dedicar tiempo a definir el alcance, el enfoque, las prioridades y los criterios de aceptación reduce la incertidumbre y el retrabajo.",
          },
        },
        {
          kind: "text",
          text: {
            en: "Devengo is still in development. The fifth stage is ahead: the observatory, the learning section, exporting results, and use without a connection. Once its functional scope is complete, I plan to devote a separate stage to rethinking and improving its visual identity and user experience, which also matter to me.",
            es: "Devengo sigue en desarrollo. Falta la quinta etapa: el observatorio, la sección para aprender, la exportación de resultados y el uso sin conexión. Una vez completado su alcance funcional, tengo previsto dedicar una etapa aparte a reconsiderar y mejorar su identidad visual y su experiencia de usuario, que también son importantes para mí.",
          },
          evidence: ["PLAN.md", "AGENT_STRATEGY.md"],
        },
      ],
    },
  ],
};
