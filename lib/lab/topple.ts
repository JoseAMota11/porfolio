// "Chain fall": where each falling tile comes to rest. Everything is measured in widths of
// a tile. It is only geometry: no time, weight, friction or force.
type Point = readonly [x: number, y: number];

/** The sizes of the name at the end of every page, from `.closing-name` in globals.css. */
export const siteFall = { name: "José Mota", gap: 0.22, wordGap: 0.6, height: 1.5 };

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

/** Corners of a tile that turned on its lower right corner, which is at `x`. */
function cornersOf(x: number, lean: number, height: number): Point[] {
  const [cos, sin] = [Math.cos(toRadians(lean)), Math.sin(toRadians(lean))];
  const standing: Point[] = [[-1, 0], [0, 0], [0, height], [-1, height]];
  return standing.map(([px, py]) => [x + px * cos + py * sin, py * cos - px * sin]);
}

/** Two convex shapes overlap unless one of their sides separates them. */
function doOverlap(a: Point[], b: Point[]) {
  return [a, b].every((shape) =>
    shape.every((from, index) => {
      const to = shape[(index + 1) % shape.length];
      const project = (points: Point[]) =>
        points.map(([x, y]) => x * (to[1] - from[1]) + y * (from[0] - to[0]));
      const [mine, other] = [project(a), project(b)];
      return (
        Math.max(...mine) > Math.min(...other) + 1e-9 &&
        Math.max(...other) > Math.min(...mine) + 1e-9
      );
    }),
  );
}

/** The angle at which a tile touches the next one, that already rests at `nextLean`. */
function leanOn(nextLean: number, gap: number, height: number) {
  const next = cornersOf(gap + 1, nextLean, height);
  const touches = (lean: number) => doOverlap(cornersOf(0, lean, height), next);

  // The first whole degree that crosses the next tile, and then by halves.
  let free = 0;
  let blocked = 1;
  while (blocked < 90 && !touches(blocked)) free = blocked++;
  if (!touches(blocked)) return 90;
  while (blocked - free > 1e-4) {
    const middle = (free + blocked) / 2;
    if (touches(middle)) blocked = middle;
    else free = middle;
  }
  return free;
}

/**
 * The lean of every tile, in degrees, after pushing the first one. A tile that cannot
 * reach the next one falls flat, and the rest stay up. It goes from the last tile that
 * falls to the first, because each one rests on the next.
 */
export function topple(gaps: readonly number[], height: number): number[] {
  const cut = gaps.findIndex((gap) => gap >= height);
  const last = cut === -1 ? gaps.length : cut;
  const leans = Array.from({ length: gaps.length + 1 }, () => 0);
  leans[last] = 90;
  for (let index = last - 1; index >= 0; index--) {
    leans[index] = leanOn(leans[index + 1], gaps[index], height);
  }
  return leans;
}

// A letter with its accents, or a whole emoji, is one tile.
const splitLetters = (word: string) =>
  Array.from(new Intl.Segmenter().segment(word), ({ segment }) => segment);

export type FallSizes = { name: string; gap: number; height: number };
export type FallenTile = { letter: string; gapBefore: number; lean: number };

/** Every letter of a name as a tile. The gap between words keeps the proportion of the site. */
export function dropName({ name, gap, height }: FallSizes): FallenTile[] {
  const words = name.trim().split(/\s+/).filter(Boolean).map(splitLetters);
  const wordGap = (gap * siteFall.wordGap) / siteFall.gap;
  const letters = words.flatMap((word, index) =>
    word.map((letter, at) => ({ letter, gapBefore: index > 0 && at === 0 ? wordGap : gap })),
  );
  if (letters.length === 0) return [];

  const leans = topple(letters.slice(1).map(({ gapBefore }) => gapBefore), height);
  return letters.map(({ letter, gapBefore }, index) => ({
    letter,
    gapBefore: index === 0 ? 0 : gapBefore,
    lean: leans[index],
  }));
}
