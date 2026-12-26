import {
  chain as tableChain,
  chainArms as tableArms,
  chainNumbers as tableNumbers,
  type ChainTile,
} from "../data/capabilityChain";
import type { Pips } from "../data/types";
import { getCapabilitiesOf } from "./capabilities";

// Everything is measured in halves of a tile, along the chain. A double lies across it, so
// it takes one half, and the rest take two.

export type PlacedTile = ChainTile & { at: number; size: 1 | 2 };
export type PlacedNumber = {
  pips: Pips;
  capability: string;
  // The halves of the chain that have the number.
  at: number;
  size: number;
  // It reaches a double, which is taller than the rest.
  hasDouble: boolean;
};

const isDouble = ({ ends }: ChainTile) => ends[0] === ends[1];

function placeTiles(chain: readonly ChainTile[]) {
  let at = 0;
  return chain.map((tile): PlacedTile => {
    const placed = { ...tile, at, size: isDouble(tile) ? 1 : 2 } as const;
    at += placed.size;
    return placed;
  });
}

function placeNumber(tiles: PlacedTile[], pips: Pips, capability: string): PlacedNumber {
  const halves = tiles.flatMap((tile) =>
    (isDouble(tile) ? [tile.ends[0]] : tile.ends).flatMap((end, index) =>
      end === pips ? [{ at: tile.at + index, tile }] : [],
    ),
  );
  if (halves.length === 0) {
    throw new Error(`No tile of data/capabilityChain.ts has the ${pips}, "${capability}"`);
  }
  const at = halves[0].at;
  // A name can only hold neighbors.
  if (halves.some((half, index) => half.at !== at + index)) {
    throw new Error(`The ${pips} is in two separate parts of data/capabilityChain.ts`);
  }
  return { pips, capability, at, size: halves.length, hasDouble: halves.some(({ tile }) => isDouble(tile)) };
}

/** Where each tile and each name goes. It throws if the chain says something untrue. */
export function layChain({
  chain = tableChain,
  chainArms = tableArms as readonly ChainTile[],
  chainNumbers = tableNumbers,
} = {}) {
  if (chain.length === 0) throw new Error("data/capabilityChain.ts has no tiles");
  const last = chain[chain.length - 1];
  chain.forEach((tile, index) => {
    if (index > 0 && chain[index - 1].ends[1] !== tile.ends[0]) {
      throw new Error(`${tile.place} does not touch the tile before it`);
    }
  });
  for (const { place, ends } of chainArms) {
    if (!isDouble(last) || ends[0] !== last.ends[1]) {
      throw new Error(`${place} does not touch the last double`);
    }
  }
  for (const { place, ends } of [...chain, ...chainArms]) {
    const proved = getCapabilitiesOf(place).map(({ id }) => id);
    const wrong = ends.find((end) => !proved.includes(chainNumbers[end] ?? ""));
    if (wrong !== undefined) throw new Error(`${place} has a ${wrong} that it does not prove`);
  }

  const tiles = placeTiles(chain);
  const numbers = (Object.entries(chainNumbers) as [string, string][]).map(([pips, capability]) =>
    placeNumber(tiles, Number(pips) as Pips, capability),
  );
  return { tiles, numbers, length: tiles.reduce((total, { size }) => total + size, 0) };
}
