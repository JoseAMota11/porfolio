import type { Pips, TileEnds } from "../data/types";

type Point = readonly [x: number, y: number];

export type EndLabels = readonly [string, string];

type TilePipsProps = {
  ends: TileEnds;
  labels?: EndLabels;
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

// Laying a tile down turns its pips with it, as on a real domino.
export function layPips(pips: Pips, orientation: TilePipsProps["orientation"]): Point[] {
  return orientation === "vertical" ? PIPS[pips] : PIPS[pips].map(([x, y]) => [y, 100 - x]);
}

export function TilePips({ ends, labels, orientation }: TilePipsProps) {
  const isVertical = orientation === "vertical";
  // Printed names stay upright, and the pips move up to make room for them.
  const fit = ([x, y]: Point): Point =>
    labels ? [50 + (x - 50) * 0.84, 41 + (y - 50) * 0.84] : [x, y];
  const place = ([x, y]: Point, half: number): Point =>
    isVertical ? [x, y + half * 100] : [x + half * 100, y];

  return (
    <svg
      {...(labels ? { role: "img", "aria-label": labels.join(", ") } : { "aria-hidden": true })}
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
        layPips(pips, orientation).map((point) => {
          const [cx, cy] = place(fit(point), half);
          return (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={labels ? 9 : 10.5} className="fill-pip" />
          );
        }),
      )}
      {labels?.map((label, half) => {
        const [x, y] = place([50, 91], half);
        return (
          <text key={x + y} x={x} y={y} textAnchor="middle" className="tile-label fill-pip text-[15px]">
            {label}
          </text>
        );
      })}
    </svg>
  );
}
