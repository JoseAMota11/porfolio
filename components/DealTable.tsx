import { getTranslations } from "next-intl/server";
import { deals } from "../data/table";
import { exploreDeal, tableTiles } from "../lib/lab/games";
import { getOutcome, type Outcome } from "./GameField";

const outcomes: readonly Outcome[] = ["win", "lose", "block"];

/** How the games of each deal of the site end. It is read without scripts too. */
export async function DealTable() {
  const t = await getTranslations("lab.games");

  return (
    <section className="lab-deal-table">
      <h2 id="deal-table">{t("table")}</h2>
      <div className="lab-scroll" role="region" aria-labelledby="deal-table" tabIndex={0}>
        <table aria-labelledby="deal-table">
          <thead>
            <tr>
              <td />
              <th scope="col">{t("possible")}</th>
              {outcomes.map((outcome) => (
                <th key={outcome} scope="col">
                  {t(outcome)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {deals.map((hands, index) => {
              const endings = exploreDeal(tableTiles, hands);
              return (
                <tr key={index}>
                  <th scope="row">{t("deal", { number: index + 1 })}</th>
                  <td>{endings.length}</td>
                  {outcomes.map((outcome) => (
                    <td key={outcome}>
                      {endings.filter((ending) => getOutcome(ending) === outcome).length}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
