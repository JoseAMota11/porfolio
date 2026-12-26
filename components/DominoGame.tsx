import { getTranslations } from "next-intl/server";
import { experience } from "../data/experience";
import { projects } from "../data/projects";
import { deals, tableTechnologies, tileId, tilesBySource } from "../data/table";
import { isBackedBy, technologies } from "../lib/capabilities";
import { places } from "../lib/places";
import { DominoTable, type GamePiece } from "./DominoTable";
import { FeltArt } from "./FeltArt";
import { TableFrame } from "./TableFrame";

const SET_SIZE = 28;
const HAND_SIZE = 7;
const OPENING = "6-6";

const names: Record<string, string> = Object.fromEntries([
  ...projects.map(({ id, shortName }) => [id, shortName]),
  ...experience.map(({ id, company }) => [id, company]),
]);

// `React` in a stack is `React.js` in the skills.
const isSame = (a: string, b: string) => a.replace(".js", "") === b.replace(".js", "");

function isBacked(source: string, technology: string) {
  return (
    projects.some(({ id, stack }) => id === source && stack.some((name) => isSame(name, technology))) ||
    places
      .filter((place) => place.source === source)
      .some(({ id }) =>
        technologies.some(({ name }) => isSame(name, technology) && isBackedBy(name, id)),
      )
  );
}

// A technology that `data/` does not back, or an incomplete deal, breaks the build.
function getPieces(): GamePiece[] {
  const pieces = Object.entries(tilesBySource).flatMap(([source, tiles]) =>
    tiles.map((ends) => {
      const missing = ends.find((end) => !isBacked(source, tableTechnologies[end]));
      if (missing !== undefined) {
        throw new Error(`${source} is not evidence of ${tableTechnologies[missing]}`);
      }
      return { id: tileId(ends), source, name: names[source], ends };
    }),
  );

  const set = new Set(pieces.map(({ id }) => id));
  if (pieces.length !== SET_SIZE || set.size !== SET_SIZE) {
    throw new Error("data/table.ts must have the 28 tiles, once each");
  }
  deals.forEach((hands, index) => {
    const isComplete =
      new Set(hands.flat().filter((id) => set.has(id))).size === SET_SIZE &&
      hands.every((hand) => hand.length === HAND_SIZE) &&
      hands[0].includes(OPENING);
    if (!isComplete) throw new Error(`Deal ${index} in data/table.ts is not complete`);
  });
  return pieces;
}

export async function DominoGame() {
  const t = await getTranslations("table");
  const pieces = getPieces();

  return (
    <section id="game" aria-labelledby="game-title" className="game page-width">
      <div className="section-intro">
        <h2 id="game-title">{t("title")}</h2>
        <p>{t("intro", { count: pieces.length })}</p>
      </div>
      <DominoTable pieces={pieces} frame={<TableFrame />} feltArt={<FeltArt />} />
    </section>
  );
}
