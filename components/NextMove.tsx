import { getLocale, getTranslations } from "next-intl/server";
import { nextMove } from "../data/nextMove";
import { Tile } from "./Tile";
import { TileBack } from "./TileBack";

/**
 * "The next move". A chain always has two open ends, so two tiles come in from the sides,
 * still face down. It has no accent and nothing to press: the next section is the one.
 */
export async function NextMove() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("nextMove")]);

  return (
    <section id="next" aria-labelledby="next-title" className="next-move second-tone">
      <h2 id="next-title" className="page-width">
        {t("title")}
      </h2>
      <ul className="page-width">
        {nextMove.map(({ name, text }) => (
          <li key={name.en}>
            <span aria-hidden="true" className="next-tile">
              <Tile back={<TileBack />} side="down" />
            </span>
            <div>
              <h3>{name[locale]}</h3>
              <p>{text[locale]}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
