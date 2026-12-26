import { getLocale, getTranslations } from "next-intl/server";
import { EngineeringNumbers } from "./EngineeringNumbers";
import { Tile } from "./Tile";
import { TileBack } from "./TileBack";

/** The other side of the projects: the entrance to how they are built and checked. */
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
      <EngineeringNumbers />
    </>
  );
}
