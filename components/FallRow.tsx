import type { CSSProperties } from "react";
import type { FallenTile } from "../lib/lab/topple";

type FallRowProps = {
  tiles: readonly FallenTile[];
  // In widths of a tile.
  height: number;
  isFallen: boolean;
};

/** A name in tiles, standing or fallen, as wide as its place. It is a drawing. */
export function FallRow({ tiles, height, isFallen }: FallRowProps) {
  // The last tile falls beyond the row.
  const width = tiles.reduce((sum, { gapBefore }) => sum + gapBefore + 1, height);

  return (
    <div aria-hidden="true" className="fall-stage">
      <div
        className="fall-row"
        data-fallen={isFallen}
        style={
          { "--width": width.toFixed(3), "--tall": height, "--count": tiles.length } as CSSProperties
        }
      >
        {tiles.map(({ letter, gapBefore, lean }, index) => (
          <span
            key={index}
            className="fall-tile"
            style={
              {
                "--gap": gapBefore.toFixed(3),
                "--order": index,
                "--lean": `${lean.toFixed(2)}deg`,
              } as CSSProperties
            }
          >
            <span>{letter}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
