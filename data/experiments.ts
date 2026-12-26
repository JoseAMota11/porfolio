import type { Experiment } from "./types";

// A thousand deals at random with this seed. `tests/lab.test.mts` deals them again, so a
// change in the rules, the table or the way of dealing makes these figures fail.
export const referenceSample = {
  seed: 2026,
  tried: 1000,
  meetAll: 7,
  block: 840,
  cannotWin: 96,
  doNotFit: 958,
} as const;

// The lab, in the order of the page. Each one is about a real piece of the site.
export const experiments: readonly Experiment[] = [
  {
    id: "every-game",
    title: { en: "Every game", es: "Todas las partidas" },
    question: {
      en: "Can a deal be checked before anyone plays it?",
      es: "¿Se puede comprobar un reparto antes de jugarlo?",
    },
    lead: {
      en: "In The game, the table always answers in the same way. So every possible game of a deal can be played, to see how each one ends.",
      es: "En La partida, la mesa siempre responde igual. Por eso se pueden jugar todas las partidas posibles de un reparto y ver cómo termina cada una.",
    },
    description: {
      en: "Play every possible game of a domino deal, with the same rules as the game on this site, and try a thousand random deals against its three conditions.",
      es: "Juega todas las partidas posibles de un reparto de dominó, con las reglas del juego de este sitio, y prueba mil repartos al azar con sus tres condiciones.",
    },
    how: [
      {
        en: "The experiment calls the same functions as the game. There is only a choice when it is your turn, so every one is tried, one by one, until the game ends.",
        es: "El experimento llama a las mismas funciones que el juego. Solo hay algo que elegir cuando te toca a ti, así que se prueban todas las opciones, una por una, hasta que la partida termina.",
      },
      {
        en: "Then the three conditions of the portfolio's game are checked: no game gets blocked, at least one ends with you winning, and in all of them the chain stays on the felt without touching itself.",
        es: "Después se comprueban las tres condiciones del juego del portafolio: ninguna partida se bloquea, al menos una termina en tu victoria y, en todas, la cadena se queda en el tapete sin tocarse a sí misma.",
      },
    ],
    method: {
      title: { en: "The deals at random", es: "Los repartos al azar" },
      text: [
        {
          en: "You always have the double six, as on this site. The other 27 tiles are shuffled with the Fisher-Yates method: six go to you and seven to each of the other hands. All the games of every deal are played.",
          es: "Tú siempre tienes el doble seis, como en este sitio. Las otras 27 fichas se barajan con el método de Fisher-Yates: seis para ti y siete para cada una de las otras manos. De cada reparto se juegan todas las partidas.",
        },
        {
          en: "The seed is the number the shuffling starts from. The same seed always gives the same thousand deals, so anyone can repeat a result. With 2026, 7 of 1000 meet the three conditions.",
          es: "La semilla es el número del que parte la baraja. La misma da siempre los mismos mil repartos, así que cualquiera puede repetir un resultado. Con la 2026, 7 de 1000 cumplen las tres condiciones.",
        },
      ],
    },
    limits: [
      {
        en: "It counts possible games, not your odds of winning: nobody chooses at random, and some games are easier to reach than others.",
        es: "Cuenta partidas posibles, no la probabilidad de ganar: nadie elige al azar, y a unas partidas se llega más fácil que a otras.",
      },
      {
        en: "Meeting the three conditions does not make a deal fair. All four of this site do. In the first one, 24 of its 30 possible games end with you winning, and in the last one, 11 of 24.",
        es: "Cumplir las tres condiciones no hace justo un reparto. Los cuatro de este sitio las cumplen. En el primero, 24 de sus 30 partidas posibles terminan en tu victoria, y en el último, 11 de 24.",
      },
      {
        en: "It only says something about this portfolio's game, not about traditional dominoes: the double six is always yours, and the other three hands follow a fixed strategy. With other rules, the results change.",
        es: "Solo habla del juego de este portafolio, no del dominó tradicional: el doble seis siempre es tuyo y las otras tres manos siguen una estrategia fija. Con otras reglas, los resultados cambian.",
      },
      {
        en: "A thousand deals are a small sample of all the possible ones. Another seed gives another figure, and none of them is the exact share.",
        es: "Mil repartos son una muestra pequeña de todos los posibles. Otra semilla da otra cifra, y ninguna es la proporción exacta.",
      },
    ],
    code: ["lib/lab/games.ts", "lib/domino.ts", "lib/tableLayout.ts", "data/table.ts"],
  },
  {
    id: "chain-fall",
    title: { en: "Chain fall", es: "Caída en cadena" },
    question: {
      en: "At what angle does a tile rest on the next one?",
      es: "¿En qué ángulo se apoya una ficha sobre la siguiente?",
    },
    lead: {
      en: "At the end of every page, my name falls tile by tile. Here you can change the name and the sizes, and see how it is worked out.",
      es: "Al final de cada página, mi nombre cae ficha por ficha. Aquí puedes cambiar el nombre y las medidas, y ver el cálculo.",
    },
    description: {
      en: "Write a name, change the size of its tiles and the gap between them, and see the angle at which each one rests on the next. It is geometry, not physics.",
      es: "Escribe un nombre, cambia el tamaño y la separación de sus fichas, y mira en qué ángulo se apoya cada una sobre la siguiente. Es geometría, no física.",
    },
    how: [
      {
        en: "It is worked out backwards. The last tile lies flat, at 90°. The one before it turns until it touches it, and so on up to the first.",
        es: "Se calcula al revés. La última ficha queda tumbada, a 90°. La anterior gira hasta tocarla, y así hasta la primera.",
      },
      {
        en: "The point of contact is found by halves: if two tiles cross, the angle is too large; if they do not, it can grow.",
        es: "El punto de contacto se busca por mitades: si dos fichas se cruzan, el ángulo es demasiado grande; si no, puede crecer.",
      },
      {
        en: "The eight angles of the name at the end of the page are typed by hand. With its sizes, this gives the same ones, less than 0.1° apart.",
        es: "Los ocho ángulos del nombre del final de la página están escritos a mano. Con sus medidas, este cálculo da los mismos, con menos de 0.1° de diferencia.",
      },
    ],
    limits: [
      {
        en: "It is a geometric calculation, not a physical simulation. It says where each tile would rest, not how long it takes, how hard it falls, or if the push is enough.",
        es: "Es un cálculo geométrico, no una simulación física. Dice dónde quedaría apoyada cada ficha, no cuánto tarda, con qué fuerza cae ni si el empujón alcanza.",
      },
      {
        en: "The movement is only drawn: every tile turns for the same time, whatever its size.",
        es: "El movimiento solo es un dibujo: todas las fichas giran durante el mismo tiempo, midan lo que midan.",
      },
      {
        en: "Corners are worked out as square, although they are drawn rounded.",
        es: "Las esquinas se calculan rectas, aunque el dibujo las tenga redondeadas.",
      },
    ],
    code: ["lib/lab/topple.ts", "components/ClosingName.tsx", "app/globals.css"],
  },
];
