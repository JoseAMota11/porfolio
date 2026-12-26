import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
import type { Localized } from "../data/types";

type CaseCompareProps = {
  // Name of the table, for screen readers.
  caption: string;
  // Heads of the three columns: what is compared, and the two sides.
  heads: [part: string, before: string, after: string];
  rows: [part: Localized, before: Localized, after: Localized][];
  note?: ReactNode;
};

/** Two sides of the same thing, part by part, on the paper. */
export async function CaseCompare({ caption, heads, rows, note }: CaseCompareProps) {
  const locale = await getLocale();
  const [part, before, after] = heads;

  return (
    <figure className="case-compare">
      <table>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">{part}</span>
            </th>
            <th scope="col">{before}</th>
            <th scope="col">{after}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, first, second]) => (
            <tr key={name.en}>
              <th scope="row">{name[locale]}</th>
              <td>{first[locale]}</td>
              <td>{second[locale]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {note && <figcaption>{note}</figcaption>}
    </figure>
  );
}
