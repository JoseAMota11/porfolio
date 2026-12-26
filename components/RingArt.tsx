import { projects } from "../data/projects";
import { drawTile, TILE_DEPTH } from "./TileArt";

type RingArtProps = { width: number };

// Same places as the ring of the hero, in halves of a tile. The last two tiles
// are read backwards because the loop runs clockwise.
const PLACES = [
  { x: 0, y: 0, orientation: "horizontal", isReversed: false },
  { x: 2, y: 0, orientation: "vertical", isReversed: false },
  { x: 1, y: 2, orientation: "horizontal", isReversed: true },
  { x: 0, y: 1, orientation: "vertical", isReversed: true },
] as const;

/** The hero ring as one drawing, for the images made outside the page. */
export function RingArt({ width }: RingArtProps) {
  const height = 300 + TILE_DEPTH * 1.5;

  return (
    <svg width={width} height={(width * height) / 300} viewBox={`0 0 300 ${height}`}>
      {PLACES.flatMap(({ x, y, orientation, isReversed }, index) => {
        const { tile } = projects[index];
        return drawTile({
          ends: isReversed ? [tile[1], tile[0]] : tile,
          orientation,
          left: x * 100,
          top: y * 100,
        });
      })}
    </svg>
  );
}
