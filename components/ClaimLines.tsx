import type { CSSProperties } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { messages } from "../data/metricFigures";

const longest = Math.max(...messages.flatMap(({ claims }) => claims.map(({ words }) => words)));

/** The claims of VerificaMente as lines of text, open where no criterion applies. */
export async function ClaimLines() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("behind.claims")]);

  return (
    <figure className="lines">
      <ul>
        {messages.map(({ topic, claims }) => (
          <li key={topic.en}>
            <h3>{topic[locale]}</h3>
            <ul>
              {claims.map(({ words, verdict }, index) => (
                <li
                  key={index}
                  data-verdict={verdict}
                  style={{ "--length": words / longest } as CSSProperties}
                >
                  <span className="sr-only">{t(verdict)}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <figcaption>
        {(["decided", "insufficient"] as const).map((verdict) => (
          <span key={verdict}>
            <span className="lines-key" data-verdict={verdict} /> {t(verdict)}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
