import { tileId, tilesBySource } from "../../data/table";
import {
  canPlay,
  findWinner,
  play,
  startGame,
  tilesLeft,
  VISITOR,
  type Game,
  type Hands,
  type Tiles,
} from "../domino";
import { chainSpots } from "../tableLayout";

// "Every game": all the games of a deal, played with the rules of the site.

/** The set of the game, by the name of each tile. */
export const tableTiles: Tiles = Object.fromEntries(
  Object.values(tilesBySource)
    .flat()
    .map((ends) => [tileId(ends), ends]),
);

/** Only the double six can open, and the visitor always has it. */
export const OPENING = "6-6";

// The felt ends where its molding starts, in TableFrame. In halves of a tile.
const FELT_EDGE = 5.9;

/** One whole game: what the visitor chose, who won, and if the chain fits on the felt. */
export type Ending = { path: readonly string[]; winner: number | null; fits: boolean };

function chainFits(tiles: Tiles, moves: Game["moves"]) {
  // The middle of each half of every tile.
  const halves = chainSpots(tiles, moves).map(({ x, y, angle }) => {
    const turn = (angle * Math.PI) / 180;
    return [-0.5, 0.5].map((side) => [x + side * Math.cos(turn), y + side * Math.sin(turn)]);
  });
  const isInside = halves.flat(2).every((at) => Math.abs(at) + 0.5 <= FELT_EDGE);
  const overlaps = halves.some((mine, index) =>
    halves
      .slice(index + 1)
      .some((other) =>
        mine.some(([ax, ay]) =>
          other.some(([bx, by]) => Math.abs(ax - bx) < 0.99 && Math.abs(ay - by) < 0.99),
        ),
      ),
  );
  return isInside && !overlaps;
}

/**
 * Every game that fits in a deal. The other three hands always answer in the same way, so
 * the only branches are the choices of the visitor. Games with the same start are together.
 */
export function exploreDeal(tiles: Tiles, hands: Hands): Ending[] {
  const endings: Ending[] = [];

  function visit(game: Game, path: readonly string[]) {
    if (game.isOver) {
      const { moves } = game;
      endings.push({ path, winner: findWinner(hands, moves), fits: chainFits(tiles, moves) });
      return;
    }
    for (const id of tilesLeft(hands, game.moves, VISITOR)) {
      if (canPlay(tiles, game.moves, id)) visit(play(tiles, hands, game, id), [...path, id]);
    }
  }

  visit(startGame(), []);
  return endings;
}

/** The game after some choices of the visitor. */
export const replay = (tiles: Tiles, hands: Hands, path: readonly string[]) =>
  path.reduce((game, id) => play(tiles, hands, game, id), startGame());

/** The games that are still possible after some choices. */
export const gamesFrom = (endings: readonly Ending[], path: readonly string[]) =>
  endings.filter((ending) => path.every((id, turn) => ending.path[turn] === id));

export const countWins = (endings: readonly Ending[]) =>
  endings.filter(({ winner }) => winner === VISITOR).length;

/** The three conditions of the deals of the site. They say nothing about being fair. */
export function judgeDeal(endings: readonly Ending[]) {
  const neverBlocks = endings.every(({ winner }) => winner !== null);
  const canWin = countWins(endings) > 0;
  const alwaysFits = endings.every(({ fits }) => fits);
  return { neverBlocks, canWin, alwaysFits, meetsAll: neverBlocks && canWin && alwaysFits };
}

/**
 * Deals at random: the double six for the visitor and the other 27 tiles shuffled
 * (Fisher-Yates), six for the visitor and seven for each of the rest. The numbers come from
 * mulberry32, so the same seed always gives the same deals.
 */
export function createDealer(tiles: Tiles, seed: number) {
  let state = seed;

  function random() {
    state = (state + 0x6d2b79f5) | 0;
    let mix = Math.imul(state ^ (state >>> 15), 1 | state);
    mix = (mix + Math.imul(mix ^ (mix >>> 7), 61 | mix)) ^ mix;
    return ((mix ^ (mix >>> 14)) >>> 0) / 2 ** 32;
  }

  return function deal(): string[][] {
    const rest = Object.keys(tiles).filter((id) => id !== OPENING);
    for (let last = rest.length - 1; last > 0; last--) {
      const other = Math.floor(random() * (last + 1));
      [rest[last], rest[other]] = [rest[other], rest[last]];
    }
    return [[OPENING, ...rest.slice(0, 6)], rest.slice(6, 13), rest.slice(13, 20), rest.slice(20)];
  };
}

/** What a sample of deals adds up to. A deal can fail in more than one way. */
export type Sample = {
  tried: number;
  meetAll: number;
  block: number;
  cannotWin: number;
  doNotFit: number;
};

export const emptySample: Sample = { tried: 0, meetAll: 0, block: 0, cannotWin: 0, doNotFit: 0 };

export function addDeal(sample: Sample, tiles: Tiles, hands: Hands): Sample {
  const { neverBlocks, canWin, alwaysFits, meetsAll } = judgeDeal(exploreDeal(tiles, hands));
  return {
    tried: sample.tried + 1,
    meetAll: sample.meetAll + Number(meetsAll),
    block: sample.block + Number(!neverBlocks),
    cannotWin: sample.cannotWin + Number(!canWin),
    doNotFit: sample.doNotFit + Number(!alwaysFits),
  };
}
