import { metrics } from "../metrics";
import type { CaseStudy, Localized } from "../types";

// Everything here is quoted from the prepared cases of the public demo. Its
// messages are made up, and its conclusions have no professional review.
type Verdict = "supported" | "partial" | "unsupported" | "insufficient";

/** Three claims of one message. In each one, a word decides the conclusion. */
export const messageClaims: {
  text: Localized;
  // Exact piece of the text.
  word: Localized;
  verdict: Verdict;
  why: Localized;
}[] = [
  {
    text: {
      en: "Feeling anxious now and then is enough to confirm an anxiety disorder.",
      es: "Sentir ansiedad ocasional basta para confirmar un trastorno de ansiedad.",
    },
    word: { en: "is enough", es: "basta" },
    verdict: "unsupported",
    why: {
      en: "The source tells occasional anxiety apart from a disorder.",
      es: "La fuente distingue la ansiedad ocasional de un trastorno.",
    },
  },
  {
    text: {
      en: "Anxiety disorders can interfere with everyday activities.",
      es: "Los trastornos de ansiedad pueden interferir con las actividades cotidianas.",
    },
    word: { en: "can", es: "pueden" },
    verdict: "supported",
    why: {
      en: "It describes something possible, not something that always happens.",
      es: "Describe algo posible, no algo que ocurra siempre.",
    },
  },
  {
    text: {
      en: "And cognitive behavioral therapy has support for treating all anxiety disorders.",
      es: "Y la terapia cognitivo-conductual tiene respaldo para tratar todos los trastornos de ansiedad.",
    },
    word: { en: "all", es: "todos" },
    verdict: "partial",
    why: {
      en: "The source speaks of several disorders, not of all of them.",
      es: "La fuente habla de diversos trastornos, no de todos.",
    },
  },
];

export const messageSource = {
  organization: { en: "World Health Organization", es: "Organización Mundial de la Salud" },
  url: "https://www.who.int/es/news-room/fact-sheets/detail/anxiety-disorders/",
  casePath: "casos/ansiedad-cotidiana",
};

/** What a message promises, next to what was studied. */
export const studyGap: { part: Localized; message: Localized; study: Localized }[] = [
  {
    part: { en: "What is taken", es: "Lo que se toma" },
    message: { en: "A chamomile tea", es: "Un té de manzanilla" },
    study: { en: "Chamomile supplements", es: "Suplementos de manzanilla" },
  },
  {
    part: { en: "What it does", es: "Lo que hace" },
    message: { en: "Cures", es: "Cura" },
    study: {
      en: "Preliminary results, not conclusive",
      es: "Resultados preliminares, no concluyentes",
    },
  },
];

export const studySource = {
  organization: {
    en: "National Center for Complementary and Integrative Health (NCCIH)",
    es: "National Center for Complementary and Integrative Health (NCCIH)",
  },
  url: "https://www.nccih.nih.gov/health/anxiety-and-complementary-health-approaches",
};

const reviewed = metrics["verificamente-reviewed-criteria"];

export const verificamente: CaseStudy = {
  projectId: "verificamente",
  // The branch of the public demo. The main branch has an earlier presentation.
  commit: "81ce1e29fabf3478d3230355c376628168b83a82",
  commitDate: "2026-12-16",
  lead: {
    en: "On social media, a sentence can sound certain without being true. VerificaMente splits a message into claims and shows how far the evidence for each one goes.",
    es: "En redes, una frase puede sonar segura sin ser cierta. VerificaMente separa un mensaje en afirmaciones y muestra hasta dónde llega la evidencia de cada una.",
  },
  description: {
    en: "How VerificaMente checks claims about anxiety and depression: criteria with a source, room for doubt, and what is not public yet.",
    es: "Cómo VerificaMente contrasta afirmaciones sobre ansiedad y depresión: criterios con fuente, espacio para la duda y lo que aún no es público.",
  },
  facts: [
    {
      term: { en: "My role", es: "Mi papel" },
      text: {
        en: "I directed the prototype. AI assistants wrote the code",
        es: "Dirigí el prototipo. El código lo escribieron asistentes de IA",
      },
    },
    {
      term: { en: "Status", es: "Estado" },
      text: {
        en: "Academic prototype, with cases prepared in advance",
        es: "Prototipo académico, con casos preparados de antemano",
      },
    },
  ],
  shot: {
    image: "/projects/cases/verificamente-claims.webp",
    width: 1600,
    height: 1210,
    phoneImage: "/projects/cases/verificamente-claims-phone.webp",
    phoneWidth: 1170,
    phoneHeight: 1480,
    alt: {
      en: "A prepared case of VerificaMente, in Spanish: the script of a made-up video, with three claims underlined according to their conclusion.",
      es: "Un caso preparado de VerificaMente: el guion de un video ficticio, con tres afirmaciones subrayadas según su conclusión.",
    },
  },
  sections: [
    {
      id: "message",
      label: { en: "The message", es: "El mensaje" },
      title: { en: "One word changes the conclusion", es: "Una palabra cambia la conclusión" },
      surface: "table",
      blocks: [
        {
          kind: "text",
          text: {
            en: "These three sentences come from the same made-up video. They speak with the same confidence, and each one ends up somewhere different.",
            es: "Estas tres frases salen del mismo video ficticio. Hablan con la misma seguridad y cada una termina en un sitio distinto.",
          },
        },
        { kind: "figure", figure: "message-claims" },
        {
          kind: "text",
          text: {
            en: "The rest of the video is left out on purpose. A hook and a personal story do not state anything that can be checked, so they get no conclusion.",
            es: "El resto del video se deja fuera a propósito. Una frase de enganche y una experiencia personal no afirman nada que se pueda comprobar, así que no reciben conclusión.",
          },
          evidence: ["src/content/cases.ts"],
        },
      ],
    },
    {
      id: "request",
      label: { en: "The request", es: "El encargo" },
      title: { en: "A prototype for a course", es: "Un prototipo para una asignatura" },
      surface: "paper",
      blocks: [
        {
          kind: "text",
          text: {
            en: "Someone in my family needed a prototype for a course project at INTEC, a university in Santo Domingo. The topic was misinformation about anxiety and depression on social media, and its relation to self-diagnosis among students.",
            es: "Alguien de mi familia necesitaba un prototipo para el proyecto de una asignatura en el INTEC, una universidad de Santo Domingo. El tema era la desinformación sobre ansiedad y depresión en redes, y su relación con el autodiagnóstico entre estudiantes.",
          },
          evidence: ["PROJECT_CONTEXT.md"],
        },
        {
          kind: "text",
          text: {
            en: "I made it to help with that assignment. The university did not commission it. It does not endorse it either, and the application says so on every page.",
            es: "Lo hice para ayudar con ese trabajo. La universidad no lo encargó. Tampoco lo avala, y la aplicación lo dice en todas sus páginas.",
          },
          evidence: ["src/components/layout/AcademicBand.tsx"],
        },
      ],
    },
    {
      id: "doubt",
      label: { en: "The doubt", es: "La duda" },
      title: { en: "“Not enough” is also an answer", es: "«No alcanza» también es una respuesta" },
      surface: "paper",
      blocks: [
        {
          kind: "text",
          text: {
            en: "Another message says that a chamomile tea cures generalized anxiety. It would be easy to mark it as false. But the source that the prototype consults does not talk about that.",
            es: "Otro mensaje dice que un té de manzanilla cura la ansiedad generalizada. Sería fácil marcarlo como falso. Pero la fuente que consulta el prototipo no habla de eso.",
          },
        },
        { kind: "figure", figure: "study-gap" },
        {
          kind: "text",
          text: {
            en: "So the conclusion is “Insufficient evidence”, with a note: it does not mean that it is false. The page also counts how many claims could be evaluated, 1 of 2 in that message, and never gives the whole message a grade.",
            es: "Por eso la conclusión es «Evidencia insuficiente», con una nota: no equivale a decir que es falso. La página también cuenta cuántas afirmaciones se pudieron evaluar, 1 de 2 en ese mensaje, y nunca le pone nota al mensaje completo.",
          },
          evidence: ["src/content/cases.ts", "src/lib/analysis/scoring.ts"],
        },
        { kind: "metrics", metrics: ["verificamente-verdicts"] },
        {
          kind: "shot",
          shot: {
            image: "/projects/cases/verificamente-doubt.webp",
            width: 1600,
            height: 1090,
            phoneImage: "/projects/cases/verificamente-doubt-phone.webp",
            phoneWidth: 1170,
            phoneHeight: 2140,
            alt: {
              en: "The claim about chamomile tea in VerificaMente, in Spanish: the conclusion, why the words matter, what can't be concluded, and the source with its limit.",
              es: "La afirmación sobre el té de manzanilla en VerificaMente: la conclusión, por qué importan las palabras, qué no se puede concluir y la fuente con su límite.",
            },
            caption: {
              en: "A prepared case of the public demo. The message is made up, and the conclusion has no professional review.",
              es: "Un caso preparado de la demo pública. El mensaje es ficticio y la conclusión no tiene revisión profesional.",
            },
          },
        },
      ],
    },
    {
      id: "boundary",
      label: { en: "The boundary", es: "La frontera" },
      title: { en: "What is public and what is not", es: "Lo que es público y lo que no" },
      surface: "table",
      blocks: [
        {
          kind: "flow",
          zones: [
            {
              name: { en: "Public demo", es: "Demo pública" },
              steps: [
                {
                  name: { en: "Prepared case", es: "Caso preparado" },
                  text: {
                    en: "A made-up message, written for the demo.",
                    es: "Un mensaje ficticio, escrito para la demo.",
                  },
                },
                {
                  name: { en: "Claims", es: "Afirmaciones" },
                  text: {
                    en: "Separated from opinions and personal stories.",
                    es: "Separadas de las opiniones y las experiencias.",
                  },
                },
                {
                  name: { en: "Criteria", es: "Criterios" },
                  text: {
                    en: "Short sentences written from health sources.",
                    es: "Frases breves escritas a partir de fuentes de salud.",
                  },
                },
                {
                  name: { en: "Conclusion", es: "Conclusión" },
                  text: {
                    en: "With its reason, its limit, and the source when there is one.",
                    es: "Con su motivo, su límite y la fuente cuando la hay.",
                  },
                },
              ],
            },
            {
              name: {
                en: "Experiment, turned off in the demo",
                es: "Experimento, apagado en la demo",
              },
              optional: true,
              apart: true,
              steps: [
                {
                  name: { en: "Authorized content", es: "Contenido autorizado" },
                  text: {
                    en: "A text, or a video with permission.",
                    es: "Un texto, o un video con permiso.",
                  },
                },
                {
                  name: { en: "Transcript", es: "Transcripción" },
                  text: {
                    en: "What is said in the video, as text.",
                    es: "Lo que se dice en el video, como texto.",
                  },
                },
                {
                  name: { en: "Proposal", es: "Propuesta" },
                  text: {
                    en: "An AI model separates the claims and suggests a conclusion.",
                    es: "Un modelo de IA separa las afirmaciones y sugiere una conclusión.",
                  },
                },
                {
                  name: { en: "Check", es: "Comprobación" },
                  text: {
                    en: "The code rejects it if the quote or the criteria do not match.",
                    es: "El código la rechaza si la cita o los criterios no coinciden.",
                  },
                },
              ],
            },
          ],
          caption: {
            en: "The demo does not analyze new links or texts. The second path was only tested under controlled conditions.",
            es: "La demo no analiza enlaces ni textos nuevos. El segundo camino solo se probó en condiciones controladas.",
          },
        },
      ],
    },
    {
      id: "decisions",
      label: { en: "The decisions", es: "Las decisiones" },
      title: { en: "Three rules against overclaiming", es: "Tres reglas para no afirmar de más" },
      surface: "paper",
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: {
                en: "A verdict needs a criterion that applies",
                es: "Un veredicto necesita un criterio aplicable",
              },
              text: {
                en: "To say that a claim is supported, partially supported, or not supported, there has to be a criterion that evaluates it directly, with its source, section, and limit. If there is none, the conclusion is “Insufficient evidence”. The page can then show related material, as with the chamomile supplements: it helps to understand the limit, but it does not decide. And if a case cites a criterion that does not exist, the site cannot be built.",
                es: "Para decir que una afirmación está respaldada, parcialmente respaldada o sin respaldo hace falta un criterio que la evalúe directamente, con su fuente, su sección y su límite. Si no lo hay, la conclusión es «Evidencia insuficiente». La página puede enseñar entonces material relacionado, como el de los suplementos de manzanilla: ayuda a entender el límite, pero no decide. Y si un caso cita un criterio que no existe, el sitio no se puede construir.",
              },
              tradeOff: {
                en: `The catalog has ${reviewed.of} criteria to evaluate with. Many reasonable sentences are left at “Insufficient evidence”.`,
                es: `El catálogo tiene ${reviewed.of} criterios para evaluar. Muchas frases razonables se quedan en «Evidencia insuficiente».`,
              },
              evidence: [
                "src/content/cases.ts",
                "src/lib/cases.ts",
                "src/lib/evidence/public-sources.ts",
              ],
            },
            {
              title: {
                en: "The model proposes, the code checks",
                es: "El modelo propone, el código comprueba",
              },
              text: {
                en: "In the experiment, the quote has to appear word for word in the original message, and only once in its passage. The count of claims is also done by the code and not by the model.",
                es: "En el experimento, la cita tiene que aparecer palabra por palabra en el mensaje original, y una sola vez en su fragmento. El recuento de afirmaciones también lo hace el código y no el modelo.",
              },
              tradeOff: {
                en: "This checks the form, not the meaning. An exact quote with a real criterion can still be badly interpreted.",
                es: "Eso comprueba la forma, no el sentido. Una cita exacta con un criterio real todavía puede estar mal interpretada.",
              },
              evidence: [
                "src/lib/analysis/claim-text.ts",
                "src/lib/analysis/source-segments.ts",
                "src/lib/analysis/scoring.ts",
              ],
            },
            {
              title: {
                en: "The demo is locked in the code",
                es: "La demo se cierra en el código",
              },
              text: {
                en: "Live analysis is not hidden behind a setting. While the lock is on, no password or server option can turn it back on, and the form says that verification is not available.",
                es: "El análisis en vivo no está escondido detrás de un ajuste. Mientras el cierre esté puesto, ninguna clave ni opción del servidor puede activarlo, y el formulario dice que la verificación no está disponible.",
              },
              tradeOff: {
                en: "Testing it again takes a change in the code and another version.",
                es: "Volver a probarlo exige cambiar el código y publicar otra versión.",
              },
              evidence: [
                "src/lib/analysis/academic-presentation.ts",
                "src/app/api/analyze/route.ts",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "limits",
      label: { en: "The limits", es: "Los límites" },
      title: { en: "What it cannot promise", es: "Lo que no puede prometer" },
      surface: "paper",
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: { en: "No professional has reviewed it", es: "Ningún profesional la ha revisado" },
              text: {
                en: `The criteria and the conclusions are drafts. The site shows it as a figure: ${reviewed.value} criteria reviewed by a professional.`,
                es: `Los criterios y las conclusiones son borradores. El sitio lo enseña como una cifra más: ${reviewed.value} criterios revisados por un profesional.`,
              },
              evidence: ["src/data/evidence/academic-2/catalog.json", "src/app/fuentes/page.tsx"],
              metrics: ["verificamente-reviewed-criteria"],
            },
            {
              title: { en: "It is not a health service", es: "No es un servicio de salud" },
              text: {
                en: "It evaluates sentences, not people. It does not diagnose or recommend treatments, and it only covers anxiety and depression, with 4 sources to evaluate with.",
                es: "Evalúa frases, no personas. No diagnostica ni recomienda tratamientos, y solo cubre ansiedad y depresión, con 4 fuentes para evaluar.",
              },
              evidence: ["PROJECT_CONTEXT.md", "src/components/verification/VerificationDesk.tsx"],
            },
            {
              title: {
                en: "The experiment is not ready",
                es: "El experimento no está listo",
              },
              text: {
                en: "It can miss claims or misread a sentence, and its reviews are still pending. Until then, it is not public.",
                es: "Puede pasar por alto afirmaciones o entender mal una frase, y sus revisiones siguen pendientes. Mientras tanto, no es público.",
              },
              evidence: ["README.md"],
            },
          ],
        },
      ],
    },
    {
      id: "role",
      label: { en: "My role", es: "Mi papel" },
      title: { en: "Directing without writing the code", es: "Dirigir sin escribir el código" },
      surface: "paper",
      blocks: [
        {
          kind: "text",
          text: {
            en: "I directed the development of the prototype and approved its decisions. I did not write the code: AI assistants did the implementation. The research topic and the academic work belong to the students of the course.",
            es: "Dirigí el desarrollo del prototipo y aprobé sus decisiones. No escribí el código: la implementación la hicieron asistentes de IA. El tema de investigación y el trabajo académico son de los estudiantes de la asignatura.",
          },
        },
      ],
    },
  ],
};
