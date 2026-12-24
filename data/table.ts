import { tileTechnologies } from "./projects";
import type { Pips, TileEnds } from "./types";

// On the table every pip is a technology, for jobs too. Projects keep the tile
// they already have in `projects.ts`.
export const tableTechnologies: Record<Pips, string> = {
  0: "Next.js",
  1: "CSS3",
  2: "JavaScript",
  ...tileTechnologies,
};

// Two technologies each job used, by job id. A double is one technology twice.
export const jobTiles: Record<string, TileEnds> = {
  cevaldom: [1, 1],
  "banco-ademi": [1, 2],
  applaudo: [2, 3],
  cyberwarrior: [3, 3],
  k3d: [3, 0],
};

// The tiles of each side of the table, in turn order: near, right, far, left.
// With this deal every game ends with all the tiles in one chain, whatever the
// visitor plays. Other deals can leave tiles that no longer fit.
export const hands = [
  ["cyberwarrior", "cevaldom", "readstack"],
  ["banco-ademi", "devengo"],
  ["applaudo", "k3d"],
  ["forma", "verificamente"],
] as const;
