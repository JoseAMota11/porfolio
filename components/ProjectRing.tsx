import type { CSSProperties } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { projects, tileTechnologies } from "../data/projects";
import type { TileEnds } from "../data/types";
import { Tile } from "./Tile";

type Side = {
  orientation: "horizontal" | "vertical";
  // The loop runs clockwise, so the bottom and left tiles are read backwards.
  isReversed: boolean;
  cell: string;
  caption: string;
};

const SIDES: Side[] = [
  {
    orientation: "horizontal",
    isReversed: false,
    cell: "col-start-1 col-span-2 row-start-1",
    caption: "bottom-full left-0 pb-[0.4em]",
  },
  {
    orientation: "vertical",
    isReversed: false,
    cell: "col-start-3 row-start-1 row-span-2",
    caption: "left-full top-0 pl-[0.4em] [writing-mode:vertical-rl]",
  },
  {
    orientation: "horizontal",
    isReversed: true,
    cell: "col-start-2 col-span-2 row-start-3",
    caption: "top-full right-0 pt-[calc(var(--tile-depth)*1.5+0.35em)]",
  },
  {
    orientation: "vertical",
    isReversed: true,
    cell: "col-start-1 row-start-2 row-span-2",
    caption: "right-full bottom-0 pl-[0.4em] [writing-mode:vertical-rl] rotate-180",
  },
];

export async function ProjectRing() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("hero")]);

  return (
    // RingEntrance adds an attribute before React hydrates.
    <div className="ring-loop" suppressHydrationWarning>
      {/* The four pieces close around the line. Pointing at one says its purpose. */}
      <p className="ring-center ring-motto">{profile.motto[locale]}</p>
      <ul aria-label={t("pickProject")} className="contents">
        {SIDES.map((side, index) => {
          const { id, shortName, tile, purpose } = projects[index];
          const purposeId = `${id}-purpose`;
          const ends: TileEnds = side.isReversed ? [tile[1], tile[0]] : tile;

          return (
            <li key={id} className={side.cell} style={{ "--order": index } as CSSProperties}>
              <Tile
                href={`#${id}`}
                aria-describedby={purposeId}
                orientation={side.orientation}
                ends={ends}
                caption={
                  <span className={`tile-caption absolute ${side.caption}`}>
                    {shortName}
                  </span>
                }
              />
              <p id={purposeId} aria-hidden="true" className="ring-center ring-purpose">
                {purpose[locale]}
                <span className="sr-only">. </span>
                <span className="ring-technologies">
                  {`${tileTechnologies[tile[0]]}\u00a0+ ${tileTechnologies[tile[1]]}`}
                </span>
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
