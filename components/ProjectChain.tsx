import { getTranslations } from "next-intl/server";
import { tileTechnologies } from "../data/projects";
import type { Project } from "../data/types";
import { Tile } from "./Tile";

// Where the project sits in the chain.
export type ChainPlace = "first" | "middle" | "last";

type ProjectChainProps = {
  project: Project;
  next: Project;
  place: ChainPlace;
};

type Ends = Project["tile"];

const reverse = ([first, second]: Ends): Ends => [second, first];
const face = (ends: Ends) => ({
  ends,
  endLabels: [tileTechnologies[ends[0]], tileTechnologies[ends[1]]] as const,
});

export async function ProjectChain({ project, next, place }: ProjectChainProps) {
  const t = await getTranslations("projects");

  return (
    <>
      {/* Small screens: the tile, and the next one running off the screen. */}
      <div className="chain-strip">
        <Tile {...face(project.tile)} />
        <div aria-hidden="true">
          <Tile
            {...face(next.tile)}
            caption={<span className="tile-caption">{next.shortName}</span>}
          />
        </div>
      </div>

      {/* Large screens: one chain that goes down the page. It enters from the
          left, turns down, and turns back to the left to meet the first tile. */}
      <div className="chain-run">
        {place === "last" && (
          <Tile
            href={`#${next.id}`}
            {...face(reverse(next.tile))}
            caption={
              <span className="tile-caption">
                {t("closesLoop", {
                  technology: tileTechnologies[next.tile[0]],
                  name: next.shortName,
                })}
              </span>
            }
          />
        )}
        {place === "middle" ? (
          <Tile orientation="vertical" {...face(project.tile)} />
        ) : (
          <Tile {...face(place === "last" ? reverse(project.tile) : project.tile)} />
        )}
      </div>
    </>
  );
}
