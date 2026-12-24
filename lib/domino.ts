import type { Pips, TileEnds } from "../data/types";

export type Tiles = Record<string, TileEnds>;
// Tile ids of each side of the table, in turn order. The first one opens.
export type Hands = readonly (readonly string[])[];
// The chain grows from the opening tile in two directions.
type Arm = "right" | "left";
export type Move = { id: string; seat: number; arm: Arm };

export type Game = {
  // Every tile on the table, in the order it was played.
  moves: readonly Move[];
  // The side that plays next. Null when nobody can.
  seat: number | null;
  // Sides that had no tile to play before the current one.
  passed: readonly number[];
};

const otherEnd = ([first, second]: TileEnds, end: Pips) => (first === end ? second : first);
const fits = (tile: TileEnds, end: Pips) => tile[0] === end || tile[1] === end;
export const isDouble = ([first, second]: TileEnds) => first === second;

/** The open end of an arm, and how many tiles it has after the opening one. */
function followArm(tiles: Tiles, moves: readonly Move[], arm: Arm) {
  const [opening, ...rest] = moves;
  const onArm = rest.filter((move) => move.arm === arm);
  return {
    length: onArm.length,
    end: onArm.reduce((end, { id }) => otherEnd(tiles[id], end), tiles[opening.id][0]),
  };
}

/** Where a tile would go: the shorter arm that takes it. Null if it does not fit. */
function findArm(tiles: Tiles, moves: readonly Move[], id: string, opening: string): Arm | null {
  if (moves.length === 0) return id === opening ? "right" : null;

  const right = followArm(tiles, moves, "right");
  const left = followArm(tiles, moves, "left");
  const fitsRight = fits(tiles[id], right.end);
  const fitsLeft = fits(tiles[id], left.end);
  if (fitsRight && fitsLeft) return right.length <= left.length ? "right" : "left";
  return fitsRight ? "right" : fitsLeft ? "left" : null;
}

/** The highest double opens, as in a real game. */
function findOpening(tiles: Tiles) {
  return Object.keys(tiles)
    .filter((id) => isDouble(tiles[id]))
    .reduce((highest, id) => (tiles[id][0] > tiles[highest][0] ? id : highest));
}

export function canPlay(tiles: Tiles, game: Game, id: string) {
  return findArm(tiles, game.moves, id, findOpening(tiles)) !== null;
}

/** The turn goes around the table and skips the sides that have nothing to play. */
function passTurn(tiles: Tiles, hands: Hands, moves: readonly Move[], from: number): Game {
  const played = new Set(moves.map(({ id }) => id));
  const passed: number[] = [];

  for (let step = 0; step < hands.length; step += 1) {
    const seat = (from + step) % hands.length;
    const left = hands[seat].filter((id) => !played.has(id));
    if (left.some((id) => canPlay(tiles, { moves, seat, passed }, id))) return { moves, seat, passed };
    if (left.length > 0) passed.push(seat);
  }
  return { moves, seat: null, passed: [] };
}

export function startGame(tiles: Tiles, hands: Hands): Game {
  const seat = hands.findIndex((hand) => hand.includes(findOpening(tiles)));
  return { moves: [], seat, passed: [] };
}

export function play(tiles: Tiles, hands: Hands, game: Game, id: string): Game {
  const arm = findArm(tiles, game.moves, id, findOpening(tiles));
  if (game.seat === null || arm === null || !hands[game.seat].includes(id)) return game;

  return passTurn(tiles, hands, [...game.moves, { id, seat: game.seat, arm }], game.seat + 1);
}

/** The tile that a played one touches. Null for the opening tile. */
export function findNeighbor(moves: readonly Move[], index: number): Move | null {
  if (index === 0) return null;
  const { arm } = moves[index];
  return moves.slice(1, index).findLast((move) => move.arm === arm) ?? moves[0];
}

/** The chain from one end to the other, as positions in the moves. */
export function readChain(moves: readonly Move[]): number[] {
  const played = moves.map((_, index) => index).slice(1);
  return [
    ...played.filter((index) => moves[index].arm === "left").reverse(),
    0,
    ...played.filter((index) => moves[index].arm === "right"),
  ];
}

/** The technology left free at the end of an arm. */
export function openEnd(tiles: Tiles, moves: readonly Move[], arm: Arm): Pips {
  return followArm(tiles, moves, arm).end;
}

/** The technology between a tile and the one it touches. */
export function sharedEnd(tiles: Tiles, moves: readonly Move[], index: number): Pips {
  return followArm(tiles, moves.slice(0, index), moves[index].arm).end;
}
