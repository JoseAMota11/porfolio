import type { Pips, TileEnds } from "../data/types";

type Point = readonly [x: number, y: number];

type TilePipsProps = {
  ends: TileEnds;
  orientation: "horizontal" | "vertical";
};

const NEAR = 25;
const MID = 50;
const FAR = 75;

const CORNERS: Point[] = [
  [NEAR, NEAR],
  [FAR, NEAR],
  [NEAR, FAR],
  [FAR, FAR],
];

// Positions on a 100x100 half of a standing tile.
const PIPS: Record<Pips, Point[]> = {
  0: [],
  1: [[MID, MID]],
  2: [
    [FAR, NEAR],
    [NEAR, FAR],
  ],
  3: [
    [FAR, NEAR],
    [MID, MID],
    [NEAR, FAR],
  ],
  4: CORNERS,
  5: [...CORNERS, [MID, MID]],
  6: [...CORNERS, [NEAR, MID], [FAR, MID]],
};

export function TilePips({ ends, orientation }: TilePipsProps) {
  const isVertical = orientation === "vertical";
  // Laying a tile down turns its pips with it, as on a real domino.
  const place = ([x, y]: Point, half: number): Point =>
    isVertical ? [x, y + half * 100] : [y + half * 100, 100 - x];

  return (
    <svg
      aria-hidden="true"
      viewBox={isVertical ? "0 0 100 200" : "0 0 200 100"}
      className="block size-full"
    >
      <path
        d={isVertical ? "M13 100h74" : "M100 13v74"}
        className="stroke-pip"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      {ends.flatMap((pips, half) =>
        PIPS[pips].map((point) => {
          const [cx, cy] = place(point, half);
          return (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={10.5} className="fill-pip" />
          );
        }),
      )}
    </svg>
  );
}
