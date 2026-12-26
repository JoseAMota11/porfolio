import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { deals } from "../data/table";
import type { ExperimentId } from "../data/types";
import { exploreDeal, tableTiles } from "../lib/lab/games";
import { dropName, siteFall } from "../lib/lab/topple";
import { FallRow } from "./FallRow";
import { GameField } from "./GameField";

async function FirstDeal() {
  const t = await getTranslations("behind.lab");
  const endings = exploreDeal(tableTiles, deals[0]);

  return (
    <figure>
      <GameField endings={endings} />
      <figcaption>{t("games", { count: endings.length })}</figcaption>
    </figure>
  );
}

async function FallenName() {
  const t = await getTranslations("behind.lab");

  return (
    <figure>
      <FallRow tiles={dropName(siteFall)} height={siteFall.height} isFallen />
      <figcaption>{t("fall")}</figcaption>
    </figure>
  );
}

// Every id has its drawing, or the build fails.
const drawings: Record<ExperimentId, () => Promise<ReactNode>> = {
  "every-game": FirstDeal,
  "chain-fall": FallenName,
};

/** A real result of an experiment, worked out while the page is built. */
export function ExperimentDrawing({ id }: { id: ExperimentId }) {
  const Drawing = drawings[id];
  return <Drawing />;
}
