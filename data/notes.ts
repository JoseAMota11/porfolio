import type { EngineeringNote } from "./types";

// Engineering notes, in the order of the page. They say what the site does and what it
// cost, never who thought of it. Every claim can be read in the files of `code`.
export const notes: readonly EngineeringNote[] = [
  {
    id: "one-game-two-ways",
    title: {
      en: "One game, two ways to play it",
      es: "Una partida, dos formas de jugarla",
    },
    summary: {
      en: "The board is a drawing you touch. How does someone who cannot see it play?",
      es: "El tablero es un dibujo que se toca. ¿Cómo lo juega alguien que no lo ve?",
    },
    description: {
      en: "How the domino game of this portfolio works for pointers, keyboards, and screen readers: one state, two ways to show it, and what that costs.",
      es: "Cómo funciona el dominó de este portafolio con puntero, teclado y lector de pantalla: un solo estado, dos formas de mostrarlo y lo que cuesta.",
    },
    writtenOn: "2026-12-26",
    idea: {
      en: "The game does not know who is playing it, or how.",
      es: "El juego no sabe quién lo está jugando, ni cómo.",
    },
    problem: [
      {
        en: "The board of The game is a table seen from above. Its 28 tiles are placed by coordinates, turned, and dimmed when they do not fit. With a finger or a mouse it needs no explanation.",
        es: "El tablero de La partida es una mesa vista desde arriba. Sus 28 fichas se colocan por coordenadas, se giran y se apagan cuando no encajan. Con el dedo o con el ratón no hace falta explicarlo.",
      },
      {
        en: "Everything it says is in the drawing. Read in order, it would be 28 buttons with no context, most of them impossible to press, and nothing would tell you what the other hands have just played.",
        es: "Todo lo que dice está en el dibujo. Leído en orden, serían 28 botones sin contexto, casi todos imposibles de pulsar, y nada contaría lo que acaban de jugar las otras manos.",
      },
    ],
    decision: [
      {
        en: "There is one game and two ways to show it. The rules are in a file that knows nothing about screens: it takes a game and a tile, and returns the next game. The component keeps that state and gives it to two views.",
        es: "Hay una partida y dos formas de mostrarla. Las reglas están en un archivo que no sabe nada de pantallas: recibe una partida y una ficha, y devuelve la partida siguiente. El componente guarda ese estado y se lo da a dos vistas.",
      },
      {
        en: "The first one is the board, which is hidden from screen readers and skipped by the keyboard. The second one is your hand: a short list with the technologies and the project of each tile, where the ones that fit are buttons and the rest say that they do not fit. A score sheet announces what each side has played.",
        es: "La primera es el tablero, oculto para los lectores de pantalla y fuera del recorrido del teclado. La segunda es tu mano: una lista corta con las tecnologías y el proyecto de cada ficha, donde las que encajan son botones y las demás dicen que no encajan. Una hoja de puntos anuncia lo que jugó cada lado.",
      },
    ],
    excerpt: {
      file: "components/DominoTable.tsx",
      code: `  function playTile(id: string) {
    setTable((table) => {
      const current = table.history[table.history.length - 1];
      const next = play(tiles, deals[table.deal], current, id);
      return next === current
        ? table
        : { ...table, history: [...table.history, next], turns: 1 };
    });
  }`,
      text: {
        en: "Both views end here. A move that is not allowed returns the same game, so nothing changes, wherever it came from.",
        es: "Las dos vistas terminan aquí. Una jugada que no vale devuelve la misma partida, así que no cambia nada, venga de donde venga.",
      },
    },
    cost: [
      {
        en: "There are two interfaces to keep. Anything new in the game has to make sense in both.",
        es: "Hay dos interfaces que mantener. Todo lo nuevo del juego tiene que tener sentido en las dos.",
      },
      {
        en: "The focus needs its own code. The button you press disappears with its tile, so the focus waits in the hand while the table answers, and then goes to the next tile that fits, unless you have moved it.",
        es: "El foco necesita código propio. El botón que pulsas desaparece con su ficha, así que el foco espera en la mano mientras la mesa responde y después pasa a la siguiente ficha que encaja, salvo que lo hayas movido tú.",
      },
      {
        en: "It is not checked with every screen reader. On the date of this note it has gone through automated tools and the keyboard, and a whole game has been played in Spanish with Windows Narrator. It has not been tried with NVDA or VoiceOver.",
        es: "No está comprobado con todos los lectores de pantalla. En la fecha de esta nota ha pasado por herramientas automáticas y por el teclado, y se ha jugado una partida entera en español con el Narrador de Windows. No se ha probado con NVDA ni con VoiceOver.",
      },
    ],
    code: ["components/DominoTable.tsx", "components/TableBoard.tsx", "lib/domino.ts"],
  },
  {
    id: "one-case-one-folder",
    title: { en: "One case, one folder", es: "Un caso, una carpeta" },
    summary: {
      en: "An address that did not exist answered as if it did.",
      es: "Una dirección que no existía respondía como si existiera.",
    },
    description: {
      en: "Why each case study of this portfolio has its own folder and not a dynamic route: unknown addresses, instant pages, and what repeating two files costs.",
      es: "Por qué cada caso de estudio de este portafolio tiene su carpeta y no una ruta dinámica: direcciones falsas, páginas al instante y lo que cuesta repetir.",
    },
    writtenOn: "2026-12-26",
    idea: {
      en: "A dynamic route is for what nobody knows in advance. Here there are four cases, and all four are known.",
      es: "Una ruta dinámica sirve para lo que nadie conoce de antemano. Aquí hay cuatro casos, y se conocen los cuatro.",
    },
    problem: [
      {
        en: "While the case studies were being built, they all shared one dynamic route, with the name of the project in the address. It is the usual way in Next.js, and it gave two problems.",
        es: "Mientras se construían los casos de estudio, todos compartían una ruta dinámica, con el nombre del proyecto en la dirección. Es la forma habitual en Next.js, y dio dos problemas.",
      },
      {
        en: "An unknown project answered with a 200, the code of a page that exists, when it should have been a 404. And in development, Next.js warned that the page could not be shown at once.",
        es: "Un proyecto desconocido respondía con un 200, el código de una página que existe, cuando tenía que ser un 404. Y en desarrollo, Next.js avisaba de que la página no se podía mostrar al instante.",
      },
      {
        en: "Both had the same origin. This site uses Cache Components, which prepares a common part of each route in advance. Whatever depends on the address stays out of it, even if the page is generated beforehand. Here, that was everything.",
        es: "Los dos tenían el mismo origen. Este sitio usa Cache Components, que prepara por adelantado una parte común de cada ruta. Lo que depende de la dirección queda fuera, aunque la página se genere antes. Aquí, eso era todo.",
      },
    ],
    decision: [
      {
        en: "Each case has its own folder, with a fixed address. There is nothing left to wait for, so the whole page is ready in advance, and an address without a folder is a real 404 with no code to decide it.",
        es: "Cada caso tiene su propia carpeta, con una dirección fija. Ya no hay nada que esperar, así que la página entera está lista por adelantado, y una dirección sin carpeta es un 404 real, sin código que lo decida.",
      },
      {
        en: "Wrapping the case in Suspense was tried first, and dropped. The page then arrived with the case in a hidden block that only JavaScript could show. Without it, all you saw was the waiting text.",
        es: "Antes se probó a envolver el caso en Suspense, y se descartó. La página llegaba con el caso en un bloque oculto que solo JavaScript podía mostrar. Sin él, lo único que se veía era el texto de espera.",
      },
    ],
    excerpt: {
      file: "app/[locale]/projects/forma/page.tsx",
      code: `export default function FormaCasePage() {
  return (
    <div className="inner-page">
      <CaseStudy projectId="forma" />
    </div>
  );
}`,
      text: {
        en: "This is the whole page of a case. The content is in the data, and the drawing in a component that all of them share.",
        es: "Esta es la página completa de un caso. El contenido está en los datos, y el dibujo, en un componente que comparten todos.",
      },
    },
    cost: [
      {
        en: "Each case repeats two short files: the page and the image that is shown when it is shared.",
        es: "Cada caso repite dos archivos cortos: la página y la imagen que se ve al compartirla.",
      },
      {
        en: "A folder can be copied and still show another project. A test reads the files and checks that each one names its own.",
        es: "Una carpeta se puede copiar y seguir enseñando otro proyecto. Una prueba lee los archivos y comprueba que cada uno nombre al suyo.",
      },
      {
        en: "It works because there are four. With a hundred cases, or with cases that anyone could add, a dynamic route would be the right choice again.",
        es: "Funciona porque son cuatro. Con cien casos, o con casos que pudiera añadir cualquiera, la ruta dinámica volvería a ser la opción correcta.",
      },
    ],
    code: [
      "app/[locale]/projects/forma/page.tsx",
      "components/CaseStudy.tsx",
      "tests/caseStudies.test.mts",
    ],
  },
  {
    id: "when-to-move-a-tile",
    title: { en: "When to move a tile", es: "El momento de mover una ficha" },
    summary: {
      en: "An entrance animation can delay what the visitor came to read.",
      es: "Una animación de entrada puede retrasar lo que el visitante vino a leer.",
    },
    description: {
      en: "How the tiles of this portfolio are animated on load and on scroll without hiding content, delaying the page, or ignoring reduced motion.",
      es: "Cómo se animan las fichas de este portafolio al cargar y al bajar, sin ocultar contenido, retrasar la página ni ignorar el movimiento reducido.",
    },
    writtenOn: "2026-12-26",
    idea: {
      en: "First the content, already in its place. Then, if there is still time, the movement.",
      es: "Primero el contenido, ya en su sitio. Después, si todavía hay tiempo, el movimiento.",
    },
    problem: [
      {
        en: "The four tiles of the opening drop one by one and close a ring. Further down, projects, jobs, and certificates are played as you reach them.",
        es: "Las cuatro fichas de la portada caen una a una y cierran un anillo. Más abajo, los proyectos, los empleos y los certificados se juegan a medida que llegas a ellos.",
      },
      {
        en: "An entrance like that can go wrong in two ways. If the page waits for the script, the first thing you came to read arrives later. If the script arrives late, a tile that you had already seen disappears to drop again.",
        es: "Una entrada así puede salir mal de dos maneras. Si la página espera al script, lo primero que viniste a leer llega más tarde. Si el script llega tarde, una ficha que ya habías visto desaparece para volver a caer.",
      },
    ],
    decision: [
      {
        en: "The page is finished without the animation: every tile is in the HTML, in its final place, with its link. The movement is CSS, and it only starts if a short script puts a mark on the tiles.",
        es: "La página está terminada sin la animación: cada ficha está en el HTML, en su lugar definitivo y con su enlace. El movimiento es CSS, y solo empieza si un script corto pone una marca en las fichas.",
      },
      {
        en: "The script is the last thing in the body. Further up it would stop the browser from reading the rest, because a script waits for the styles. And before marking anything, it asks four questions: whether the ring is on this page, whether it was already played in this visit, whether the browser has painted something, and whether you prefer less movement.",
        es: "El script es lo último del cuerpo de la página. Más arriba, impediría que el navegador siguiera leyendo, porque un script espera a los estilos. Y antes de marcar nada hace cuatro preguntas: si el anillo está en esta página, si ya se jugó en esta visita, si el navegador ha pintado algo y si prefieres menos movimiento.",
      },
      {
        en: "The rest of the tiles follow the same rule as you scroll. The ones that a jump leaves behind are simply put in place.",
        es: "Las demás fichas siguen la misma regla al bajar por la página. Las que un salto deja atrás se colocan sin más.",
      },
    ],
    excerpt: {
      file: "components/RingEntrance.tsx",
      code: `if(ring&&!sessionStorage.getItem("ring-entrance")&&!performance.getEntriesByType("paint").length&&!matchMedia("(prefers-reduced-motion: reduce)").matches){`,
      text: {
        en: "The four questions, in one line. If one fails, nothing is marked and the ring is already closed.",
        es: "Las cuatro preguntas, en una línea. Si una falla, no se marca nada y el anillo ya está cerrado.",
      },
    },
    cost: [
      {
        en: "On a slow connection there is usually no animation: the page was painted before the script arrived. That is what was wanted, but part of the visitors will never see it.",
        es: "Con una conexión lenta no suele haber animación: la página se pintó antes de que llegara el script. Es lo que se buscaba, pero una parte de los visitantes no la verá nunca.",
      },
      {
        en: "The script is written as text inside a component. TypeScript does not check it, and an error in it would only be seen in the browser.",
        es: "El script está escrito como texto dentro de un componente. TypeScript no lo comprueba, y un error solo se vería en el navegador.",
      },
      {
        en: "A strict security policy forbids inline scripts. To adopt one, these would have to be allowed one by one.",
        es: "Una política de seguridad estricta prohíbe los scripts en línea. Para adoptarla habría que autorizar estos uno a uno.",
      },
    ],
    code: ["components/RingEntrance.tsx", "components/ChainEntrance.tsx", "app/globals.css"],
  },
  {
    id: "the-build-cannot-tell",
    title: {
      en: "The build does not know if it is true",
      es: "El build no sabe si es verdad",
    },
    summary: {
      en: "The checks prevent contradictions. What is left unchecked?",
      es: "Las comprobaciones evitan contradicciones. ¿Qué queda sin comprobar?",
    },
    description: {
      en: "How this portfolio links each claim to its proof, so a broken relation stops the build, and why someone still has to read whether it is true.",
      es: "Cómo este portafolio une cada afirmación con su prueba, para que una relación rota detenga el build, y por qué alguien tiene que leer si es verdad.",
    },
    writtenOn: "2026-12-26",
    idea: {
      en: "A check can say that two pieces fit. It cannot say that they are true.",
      es: "Una comprobación puede decir que dos piezas encajan. No puede decir que sean verdad.",
    },
    problem: [
      {
        en: "A portfolio repeats itself. The same job is in Experience, in Skills, in the game, and in the summary for recruiters. The same figure is in its case and in the page of measurements.",
        es: "Un portafolio se repite. El mismo empleo está en Experiencia, en Habilidades, en el juego y en el resumen para reclutadores. La misma cifra está en su caso y en la página de mediciones.",
      },
      {
        en: "It is enough to correct one of them for the site to contradict itself, and nothing breaks when it happens. The page looks just as good.",
        es: "Basta con corregir uno de ellos para que el sitio se contradiga, y cuando pasa no se rompe nada. La página se ve igual de bien.",
      },
    ],
    decision: [
      {
        en: "Each fact is written once, and the rest point to it. A capability names the job or the project that proves it. A figure does not compile without its commit, its source, its date, and what it leaves out.",
        es: "Cada hecho se escribe una vez, y lo demás apunta a él. Una capacidad nombra el empleo o el proyecto que la demuestra. Una cifra no compila sin su commit, su fuente, su fecha y lo que deja fuera.",
      },
      {
        en: "There are three nets. The types stop what is missing. The build stops a relation that does not exist. And the tests look for what the types do not see: that both languages have the same figures, that the parts add up, or that a drawing agrees with its data.",
        es: "Hay tres redes. Los tipos detienen lo que falta. El build detiene una relación que no existe. Y las pruebas buscan lo que los tipos no ven: que los dos idiomas tengan las mismas cifras, que las partes sumen o que un dibujo coincida con sus datos.",
      },
    ],
    excerpt: {
      file: "lib/capabilityChain.ts",
      code: `  for (const { place, ends } of [...chain, ...chainArms]) {
    const proved = getCapabilitiesOf(place).map(({ id }) => id);
    const wrong = ends.find((end) => !proved.includes(chainNumbers[end] ?? ""));
    if (wrong !== undefined) throw new Error(\`\${place} has a \${wrong} that it does not prove\`);
  }`,
      text: {
        en: "Each tile of Skills is a job or a project, and its numbers are capabilities. If one of them has no proof behind it, the site is not published.",
        es: "Cada ficha de Habilidades es un empleo o un proyecto, y sus números son capacidades. Si uno no tiene una prueba detrás, el sitio no se publica.",
      },
    },
    cost: [
      {
        en: "It checks that the pieces agree, not that they are true. A false sentence with a source next to it goes through the three nets.",
        es: "Comprueba que las piezas coincidan, no que sean verdad. Una frase falsa con una fuente al lado atraviesa las tres redes.",
      },
      {
        en: "It has already happened. Before the case studies were approved, one sentence promised that Forma sent nothing twice, and another gave a criterion to every verdict of VerificaMente. Everything passed. A review found them by reading the code of both projects.",
        es: "Ya ha pasado. Antes de aprobar los casos de estudio, una frase aseguraba que Forma no enviaba nada dos veces, y otra atribuía un criterio a todos los veredictos de VerificaMente. Todo pasaba. Las encontró una revisión, leyendo el código de los dos proyectos.",
      },
      {
        en: "Adding something is slower: a new job asks for its proofs and its tile before it lets you publish.",
        es: "Añadir algo es más lento: un empleo nuevo pide sus pruebas y su ficha antes de dejarte publicar.",
      },
    ],
    code: ["lib/capabilityChain.ts", "data/metrics.ts", "tests/metrics.test.mts", "messages/parity.ts"],
  },
];
