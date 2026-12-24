import { getLocale, getTranslations } from "next-intl/server";
import { experience } from "../data/experience";
import { projects } from "../data/projects";
import { skills } from "../data/skills";
import { jobTiles, tableTechnologies } from "../data/table";
import { DominoTable, type GamePiece } from "./DominoTable";
import { FeltArt } from "./FeltArt";

// A technology that `data/skills.ts` does not back with the job breaks the build.
function getJobTile(id: string) {
  const tile = jobTiles[id];
  if (!tile) throw new Error(`Missing tile in data/table.ts: ${id}`);

  for (const end of tile) {
    const isBacked = skills
      .flatMap(({ items }) => items)
      .some(
        ({ name, evidence }) =>
          name.replace(".js", "") === tableTechnologies[end].replace(".js", "") &&
          evidence?.jobs?.includes(id),
      );
    if (!isBacked) throw new Error(`${id} is not evidence of ${tableTechnologies[end]}`);
  }
  return tile;
}

export async function DominoGame() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("table")]);

  const pieces: GamePiece[] = [
    ...projects.map(({ id, shortName, name, tile }) => ({
      id,
      kind: "project" as const,
      name: shortName,
      about: name[locale].split(" — ")[1] ?? "",
      ends: tile,
    })),
    ...experience.map(({ id, company, role }) => ({
      id,
      kind: "job" as const,
      name: company,
      about: role[locale],
      ends: getJobTile(id),
    })),
  ];

  return (
    <section id="game" aria-labelledby="game-title" className="game page-width">
      <div className="section-intro">
        <h2 id="game-title">{t("title")}</h2>
        <p>{t("intro", { count: pieces.length })}</p>
      </div>
      <DominoTable pieces={pieces} feltArt={<FeltArt />} />
    </section>
  );
}
