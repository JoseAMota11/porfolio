import { getLocale, getTranslations } from "next-intl/server";
import { metrics } from "../data/metrics";
import { formatFigure } from "../lib/metrics";

const UNIT = 10; // Statements in each square.
const COLUMNS = 15;
const coverage = metrics["devengo-coverage"];
const count = (statements: number) => Math.round(statements / UNIT);

/** Squares from `from` to `to`, filling the rows from the bottom up. */
const squares = (from: number, to: number, rows: number, inset: number) =>
  Array.from({ length: to - from }, (_, index) => {
    const place = from + index;
    const x = (place % COLUMNS) * 10 + inset;
    const y = (rows - 1 - Math.floor(place / COLUMNS)) * 10 + inset;
    const side = 10 - inset * 2;
    return `M${x} ${y}h${side}v${side}h-${side}z`;
  }).join("");

/** The code of Devengo, a square for every ten statements, and what the tests run. */
export async function CodeField() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("behind.field")]);
  const sizes = [
    ...coverage.parts.map(({ id, name, value, of }) => ({ id, name: name[locale], value, of })),
    { id: "all", name: t("all"), value: coverage.value, of: coverage.of },
  ];

  return (
    <figure className="field">
      <ul aria-hidden="true">
        {coverage.parts.map(({ id, name, value, of }) => {
          const total = count(of);
          const run = count(value);
          const rows = Math.ceil(total / COLUMNS);

          return (
            <li key={id}>
              <svg viewBox={`0 0 ${COLUMNS * 10} ${rows * 10}`}>
                <path d={squares(0, run, rows, 1)} className="field-run" />
                <path d={squares(run, total, rows, 1.75)} className="field-idle" />
              </svg>
              <p>
                <strong>{formatFigure({ value, of, asPercent: true }, locale)}</strong> {name[locale]}
              </p>
            </li>
          );
        })}
      </ul>
      <figcaption>{t("note", { unit: UNIT })}</figcaption>
      {/* The same data for whoever can't see the drawing. The box hides it, because a
          table is as wide as its text. */}
      <div className="sr-only">
        <table>
          <caption>{t("caption")}</caption>
          <thead>
            <tr>
              <th scope="col">{t("part")}</th>
              <th scope="col">{t("run")}</th>
              <th scope="col">{t("total")}</th>
              <th scope="col">{t("share")}</th>
            </tr>
          </thead>
          <tbody>
            {sizes.map(({ id, name, value, of }) => (
              <tr key={id}>
                <th scope="row">{name}</th>
                <td>{value}</td>
                <td>{of}</td>
                <td>{formatFigure({ value, of, asPercent: true }, locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
