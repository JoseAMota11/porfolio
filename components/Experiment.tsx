import type { ReactNode } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { experiments } from "../data/experiments";
import type { ExperimentId } from "../data/types";
import { behindPath, experimentPath } from "../lib/pages";
import { CodeLink } from "./CodeLink";
import { NextPiece } from "./NextPiece";

type ExperimentProps = {
  id: ExperimentId;
  // What the visitor uses.
  children: ReactNode;
  // Results that are read without using it.
  results?: ReactNode;
};

/** The page of an experiment: the question, the bench, and what it says and does not say. */
export async function Experiment({ id, children, results }: ExperimentProps) {
  const [locale, t, tBehind] = await Promise.all([
    getLocale(),
    getTranslations("lab"),
    getTranslations("behind"),
  ]);
  const index = experiments.findIndex((experiment) => experiment.id === id);
  if (index === -1) throw new Error(`Unknown experiment: ${id}`);
  const { title, question, lead, how, method, limits, code } = experiments[index];
  const next = experiments[(index + 1) % experiments.length];

  return (
    <>
      <header className="back-opening page-width">
        <a href={`/${locale}${behindPath}#lab`} className="behind-back">
          {tBehind("title")}
        </a>
        <h1>{title[locale]}</h1>
        <p className="back-question">{question[locale]}</p>
        <p>{lead[locale]}</p>
        <noscript>
          <p className="lab-no-script">{t("needsScript")}</p>
        </noscript>
      </header>
      <div className="page-width">{children}</div>
      <div className="page-width">
        <div className="back-sheet lab-paper">
          {results}
          <section>
            <h2>{t("how")}</h2>
            {how.map((text) => (
              <p key={text.en}>{text[locale]}</p>
            ))}
            {method && (
              <>
                <h3>{method.title[locale]}</h3>
                {method.text.map((text) => (
                  <p key={text.en}>{text[locale]}</p>
                ))}
              </>
            )}
          </section>
          <section>
            <h2>{t("limits")}</h2>
            <ul className="lab-limits">
              {limits.map((text) => (
                <li key={text.en}>{text[locale]}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>{t("code")}</h2>
            <p>{t("codeNote")}</p>
            <ul>
              {code.map((file) => (
                <li key={file}>
                  <CodeLink file={file}>{file}</CodeLink>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <NextPiece
        label={t("next")}
        title={next.title[locale]}
        href={`/${locale}${experimentPath(next.id)}`}
      />
    </>
  );
}
