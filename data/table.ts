import { tileTechnologies } from "./projects";
import type { Pips, TileEnds } from "./types";

// On the table every pip is a technology, for jobs too.
export const tableTechnologies: Record<Pips, string> = {
  0: "Next.js",
  1: "CSS3",
  2: "JavaScript",
  ...tileTechnologies,
};

// The double-six set, by the project or job that used both technologies. A
// double is one technology used there. The first tile of each project is the one
// it has in `projects.ts`.
export const tilesBySource: Record<string, readonly TileEnds[]> = {
  forma: [[3, 5], [5, 5], [5, 6], [6, 6]],
  readstack: [[5, 4], [1, 5], [0, 5], [1, 6]],
  devengo: [[4, 6], [3, 4], [4, 4], [2, 6]],
  verificamente: [[6, 3], [1, 4], [0, 4], [2, 4]],
  cevaldom: [[1, 1], [2, 2]],
  "banco-ademi": [[1, 2]],
  k3d: [[3, 0], [0, 2], [0, 6], [1, 3]],
  applaudo: [[2, 3], [0, 0], [0, 1]],
  cyberwarrior: [[3, 3], [2, 5]],
};

/** The name of a tile in the deals: its pips, the lowest first. */
export const tileId = (ends: TileEnds) => [...ends].sort().join("-");

// Tiles of each side in turn order: near, right, far, left. The near side is the
// visitor, who always has the double six and opens. In these deals, whatever the
// visitor plays, somebody runs out of tiles, the visitor can win, and the chain
// stays on the felt without touching itself. Another deal has to be checked for
// all of that before it is added.
export const deals: readonly (readonly (readonly string[])[])[] = [
  [
    ["6-6", "0-4", "1-3", "2-3", "3-4", "3-5", "3-6"],
    ["0-2", "1-1", "2-5", "0-3", "3-3", "1-6", "0-1"],
    ["5-6", "2-4", "5-5", "4-5", "1-2", "4-4", "1-4"],
    ["0-5", "0-6", "1-5", "0-0", "4-6", "2-6", "2-2"],
  ],
  [
    ["6-6", "1-5", "1-6", "3-3", "3-6", "4-5", "5-6"],
    ["1-4", "0-0", "0-6", "0-2", "1-3", "0-4", "2-5"],
    ["3-4", "2-2", "2-6", "2-3", "0-5", "5-5", "2-4"],
    ["0-1", "3-5", "1-1", "0-3", "1-2", "4-4", "4-6"],
  ],
  [
    ["6-6", "1-5", "2-3", "2-4", "2-6", "3-4", "5-6"],
    ["0-4", "3-3", "1-6", "0-0", "1-3", "3-6", "4-4"],
    ["2-5", "0-3", "5-5", "0-5", "0-2", "4-5", "4-6"],
    ["3-5", "1-4", "2-2", "0-1", "1-1", "1-2", "0-6"],
  ],
  [
    ["6-6", "0-0", "1-5", "2-4", "2-5", "2-6", "4-5"],
    ["0-4", "0-6", "0-5", "0-1", "0-2", "3-6", "2-2"],
    ["1-1", "1-4", "0-3", "1-6", "3-4", "5-6", "4-6"],
    ["3-5", "1-2", "3-3", "1-3", "2-3", "4-4", "5-5"],
  ],
];
