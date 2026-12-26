import type { TileEnds } from "../data/types";
import { layPips } from "./TilePips";

type TileShapesProps = {
  ends: TileEnds;
  orientation?: "horizontal" | "vertical";
  // Place of the top left corner, in units of a hundredth of a half.
  left?: number;
  top?: number;
};

export const TILE_DEPTH = 13;
const TILE = "#fffdf7";
const TILE_SIDE = "#d3cab3";
const PIP = "#14213d";
const TABLE_SHADE = "#103385";

/** One tile as SVG shapes, for the images made outside the page. */
export function drawTile({ ends, orientation = "horizontal", left = 0, top = 0 }: TileShapesProps) {
  const isVertical = orientation === "vertical";
  const id = `${left}-${top}`;
  const box = { x: left, width: isVertical ? 100 : 200, height: isVertical ? 200 : 100, rx: 13 };

  return [
    <rect key={`${id}-shadow`} {...box} y={top + TILE_DEPTH * 1.5} fill={TABLE_SHADE} />,
    <rect key={`${id}-back`} {...box} y={top + TILE_DEPTH} fill={PIP} />,
    <rect key={`${id}-side`} {...box} y={top + TILE_DEPTH * 0.62} fill={TILE_SIDE} />,
    <rect key={`${id}-face`} {...box} y={top} fill={TILE} stroke={TILE_SIDE} />,
    <path
      key={`${id}-middle`}
      d={isVertical ? `M${left + 13} ${top + 100}h74` : `M${left + 100} ${top + 13}v74`}
      stroke={PIP}
      strokeWidth={2.5}
      strokeLinecap="round"
    />,
    ...ends.flatMap((pips, half) =>
      layPips(pips, orientation).map(([cx, cy]) => (
        <circle
          key={`${id}-${half}-${cx}-${cy}`}
          cx={left + cx + (isVertical ? 0 : half * 100)}
          cy={top + cy + (isVertical ? half * 100 : 0)}
          r={10.5}
          fill={PIP}
        />
      )),
    ),
  ];
}

export function TileArt({ width, ends }: { width: number; ends: TileEnds }) {
  const height = 100 + TILE_DEPTH * 1.5;

  return (
    <svg width={width} height={(width * height) / 200} viewBox={`0 0 200 ${height}`}>
      {drawTile({ ends })}
    </svg>
  );
}
