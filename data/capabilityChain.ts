import type { Pips } from "./types";

// How the capabilities are drawn, and nothing else. The relations are in
// `data/capabilities.ts`: a place can prove more than the two that fit on a tile, and the
// page says the rest in text. `tests/capabilities.test.mts` checks what is written here.

export type ChainTile = { place: string; ends: readonly [Pips, Pips] };

// The capability of each number. Only in this section the pips mean capabilities.
export const chainNumbers: Partial<Record<Pips, string>> = {
  1: "redesign",
  2: "access",
  3: "full-stack",
  4: "interfaces",
  5: "quality",
  6: "direction",
};

// From one end of the table to the other. A place that proves one capability is a double.
export const chain: readonly ChainTile[] = [
  { place: "banco-ademi", ends: [1, 1] },
  { place: "cevaldom", ends: [1, 2] },
  { place: "readstack-2024", ends: [2, 3] },
  { place: "cyberwarrior", ends: [3, 4] },
  { place: "k3d", ends: [4, 4] },
  { place: "applaudo", ends: [4, 5] },
  { place: "devengo", ends: [5, 6] },
  { place: "forma", ends: [6, 6] },
];

// Tiles on the free sides of the last double. Their first end is the one that touches it.
export const chainArms: readonly [ChainTile, ChainTile] = [
  { place: "verificamente", ends: [6, 5] },
  { place: "readstack-2026", ends: [6, 5] },
];

// Places that prove something and have no tile. Their evidence is on the page anyway.
export const withoutTile: readonly string[] = [];
