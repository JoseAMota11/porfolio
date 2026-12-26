import { getLocale, getTranslations } from "next-intl/server";
import { metrics } from "../data/metrics";
import { BehindLab } from "./BehindLab";
import { BehindMethod } from "./BehindMethod";
import { BehindNotes } from "./BehindNotes";
import { BehindNumbers } from "./BehindNumbers";
import { BehindSite } from "./BehindSite";
import { Tile } from "./Tile";
import { TileBack } from "./TileBack";

// Their anchors, in the order of the page.
const sections = ["site", "method", "numbers", "lab", "notes"] as const;

/** The other side of the site: what holds it up, and the way into the rest of its pages. */
export async function Behind() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("behind")]);

  return (
    <>
      <header className="behind-opening">
        <div className="page-width">
          <a href={`/${locale}`} className="behind-back">
            {t("backHome")}
          </a>
          <h1>{t("title")}</h1>
          <p>{t("lead")}</p>
          <div aria-hidden="true" className="behind-tile">
            <Tile back={<TileBack />} side="down" />
          </div>
        </div>
      </header>
      <nav aria-label={t("index")} className="back-index page-width">
        <ul>
          {sections.map((id) => (
            <li key={id}>
              <a href={`#${id}`}>{t(`${id}.title`)}</a>
              <span>{t(`${id}.hint`, { count: Object.keys(metrics).length })}</span>
            </li>
          ))}
        </ul>
      </nav>
      <BehindSite />
      <BehindMethod />
      <BehindNumbers />
      <BehindLab />
      <BehindNotes />
    </>
  );
}
