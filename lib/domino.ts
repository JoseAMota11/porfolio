import type { Pips, TileEnds } from "../data/types";

export type Tiles = Record<string, TileEnds>;
// Tile ids of each side of the table, in turn order. The visitor is the first.
export type Hands = readonly (readonly string[])[];
// The chain grows from the opening tile in two directions.
type Arm = "right" | "left";
export type Move = { id: string; seat: number; arm: Arm };

export const VISITOR = 0;

export type Game = {
  // Every tile on the table, in the order it was played.
  moves: readonly Move[];
  // What happened since the visitor's last tile, that one included. A side with
  // nothing to play passes: null.
  round: readonly { seat: number; id: string | null }[];
  isOver: boolean;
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
export function findOpening(tiles: Tiles) {
  return Object.keys(tiles)
    .filter((id) => isDouble(tiles[id]))
    .reduce((highest, id) => (tiles[id][0] > tiles[highest][0] ? id : highest));
}

export function canPlay(tiles: Tiles, moves: readonly Move[], id: string) {
  return findArm(tiles, moves, id, findOpening(tiles)) !== null;
}

/** The tiles that a side has not played yet. */
export function tilesLeft(hands: Hands, moves: readonly Move[], seat: number) {
  return hands[seat].filter((id) => !moves.some((move) => move.id === id));
}

/** Doubles first, since they are the hardest to place, then the most pips. */
function rivalScore([first, second]: TileEnds) {
  return (first === second ? 100 : 0) + first + second;
}

function chooseTile(tiles: Tiles, playable: readonly string[]) {
  return playable.reduce((best, id) =>
    rivalScore(tiles[id]) > rivalScore(tiles[best]) ? id : best,
  );
}

export const startGame = (): Game => ({ moves: [], round: [], isOver: false });

/** Plays a tile of the visitor, and the answers of the table until their next turn. */
export function play(tiles: Tiles, hands: Hands, game: Game, id: string): Game {
  const opening = findOpening(tiles);
  const moves = [...game.moves];
  const round: Game["round"][number][] = [];

  function place(seat: number, tile: string) {
    const arm = findArm(tiles, moves, tile, opening);
    if (arm === null) return false;
    moves.push({ id: tile, seat, arm });
    round.push({ seat, id: tile });
    return true;
  }

  if (game.isOver || !tilesLeft(hands, moves, VISITOR).includes(id) || !place(VISITOR, id)) {
    return game;
  }

  let passes = 0;
  // The first side without tiles wins. If nobody can play, the game is blocked.
  for (let seat = VISITOR; passes < hands.length; ) {
    if (tilesLeft(hands, moves, seat).length === 0) return { moves, round, isOver: true };

    seat = (seat + 1) % hands.length;
    const playable = tilesLeft(hands, moves, seat).filter((tile) => canPlay(tiles, moves, tile));
    if (playable.length === 0) {
      passes += 1;
      round.push({ seat, id: null });
    } else if (seat === VISITOR) {
      return { moves, round, isOver: false };
    } else {
      passes = 0;
      place(seat, chooseTile(tiles, playable));
    }
  }
  return { moves, round, isOver: true };
}

/** The game as it was after some turns of its last round. */
export function rewindRound(game: Game, turns: number): Game {
  const round = game.round.slice(0, turns);
  const pending = game.round.slice(turns).filter(({ id }) => id !== null).length;
  if (round.length === game.round.length) return game;
  return { moves: game.moves.slice(0, game.moves.length - pending), round, isOver: false };
}

/** The side that ran out of tiles. Null while there is none. */
export function findWinner(hands: Hands, moves: readonly Move[]): number | null {
  const seat = hands.findIndex((_, index) => tilesLeft(hands, moves, index).length === 0);
  return seat === -1 ? null : seat;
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
