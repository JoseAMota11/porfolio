import { getLocale, getTranslations } from "next-intl/server";
import { experiments } from "../data/experiments";
import { experimentPath } from "../lib/pages";
import { BehindSection } from "./BehindSection";
import { ExperimentDrawing } from "./ExperimentDrawing";
import { Tile } from "./Tile";

/** The lab: each experiment with a drawing of a real result, and a tile that opens it. */
export async function BehindLab() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("behind.lab")]);

  return (
    <BehindSection id="lab" intro={<p>{t("text")}</p>}>
      <ul className="back-lab">
        {experiments.map(({ id, title, question }) => (
          <li key={id}>
            <ExperimentDrawing id={id} />
            <h3>{title[locale]}</h3>
            <p>{question[locale]}</p>
            <Tile href={`/${locale}${experimentPath(id)}`} className="back-open">
              <span className="sr-only">{t("openLabel", { title: title[locale] })}</span>
              <span aria-hidden="true">{t("open")}</span>
            </Tile>
          </li>
        ))}
      </ul>
    </BehindSection>
  );
}
