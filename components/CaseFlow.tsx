import { getLocale } from "next-intl/server";
import type { CaseZone, Localized } from "../data/types";

type CaseFlowProps = { zones: CaseZone[]; caption: Localized };

/** The path of the data, drawn on the table. It is a list, so it reads in order. */
export async function CaseFlow({ zones, caption }: CaseFlowProps) {
  const locale = await getLocale();

  return (
    <figure className="case-flow">
      <ol>
        {zones.map((zone) => (
          <li
            key={zone.name.en}
            data-optional={zone.optional}
            data-apart={zone.apart}
            className="case-zone"
          >
            <h3>{zone.name[locale]}</h3>
            <ol>
              {zone.steps.map(({ name, text }) => (
                <li key={name.en}>
                  <strong>{name[locale]}</strong>
                  <span>{text[locale]}</span>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
      <figcaption>{caption[locale]}</figcaption>
    </figure>
  );
}
