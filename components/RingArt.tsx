import { projects } from "../data/projects";
import { layPips } from "./TilePips";

type RingArtProps = { width: number };

// Same places as the ring of the hero, in halves of a tile. The last two tiles
// are read backwards because the loop runs clockwise.
const PLACES = [
  { x: 0, y: 0, orientation: "horizontal", isReversed: false },
  { x: 2, y: 0, orientation: "vertical", isReversed: false },
  { x: 1, y: 2, orientation: "horizontal", isReversed: true },
  { x: 0, y: 1, orientation: "vertical", isReversed: true },
] as const;

const DEPTH = 13;
const TILE = "#fffdf7";
const TILE_SIDE = "#d3cab3";
const PIP = "#14213d";
const TABLE_SHADE = "#103385";

/** The hero ring as one drawing, for the images made outside the page. */
export function RingArt({ width }: RingArtProps) {
  const height = (width * (300 + DEPTH * 1.5)) / 300;

  return (
    <svg width={width} height={height} viewBox={`0 0 300 ${300 + DEPTH * 1.5}`}>
      {PLACES.flatMap(({ x, y, orientation, isReversed }, index) => {
        const isVertical = orientation === "vertical";
        const { tile } = projects[index];
        const ends = isReversed ? [tile[1], tile[0]] : tile;
        const [left, top] = [x * 100, y * 100];
        const box = {
          x: left,
          width: isVertical ? 100 : 200,
          height: isVertical ? 200 : 100,
          rx: 13,
        };

        return [
          <rect key={`${index}-shadow`} {...box} y={top + DEPTH * 1.5} fill={TABLE_SHADE} />,
          <rect key={`${index}-back`} {...box} y={top + DEPTH} fill={PIP} />,
          <rect key={`${index}-side`} {...box} y={top + DEPTH * 0.62} fill={TILE_SIDE} />,
          <rect key={`${index}-face`} {...box} y={top} fill={TILE} stroke={TILE_SIDE} />,
          <path
            key={`${index}-middle`}
            d={isVertical ? `M${left + 13} ${top + 100}h74` : `M${left + 100} ${top + 13}v74`}
            stroke={PIP}
            strokeWidth={2.5}
            strokeLinecap="round"
          />,
          ...ends.flatMap((pips, half) =>
            layPips(pips, orientation).map(([cx, cy]) => (
              <circle
                key={`${index}-${half}-${cx}-${cy}`}
                cx={left + cx + (isVertical ? 0 : half * 100)}
                cy={top + cy + (isVertical ? half * 100 : 0)}
                r={10.5}
                fill={PIP}
              />
            )),
          ),
        ];
      })}
    </svg>
  );
}
