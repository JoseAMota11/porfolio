import { getLocale, getTranslations } from "next-intl/server";
import { notes } from "../data/notes";
import { formatDay } from "../lib/metrics";
import { behindPath, notePath } from "../lib/pages";
import { CodeLink } from "./CodeLink";
import { NextPiece } from "./NextPiece";

/** A note: the problem, the decision and its code on paper, and the idea on the table. */
export async function EngineeringNote({ id }: { id: string }) {
  const [locale, t, tBehind] = await Promise.all([
    getLocale(),
    getTranslations("note"),
    getTranslations("behind"),
  ]);
  const index = notes.findIndex((note) => note.id === id);
  if (index === -1) throw new Error(`Unknown note: ${id}`);
  const { title, summary, writtenOn, idea, problem, decision, excerpt, cost, code } = notes[index];
  const next = notes[(index + 1) % notes.length];

  return (
    <>
      <article>
        <header className="back-opening note-opening page-width">
          <a href={`/${locale}${behindPath}#notes`} className="behind-back">
            {tBehind("title")}
          </a>
          <h1>{title[locale]}</h1>
          <p className="back-question">{summary[locale]}</p>
          <p className="note-date">
            <time dateTime={writtenOn}>{t("written", { date: formatDay(writtenOn, locale) })}</time>
          </p>
        </header>
        <div className="page-width">
          <div className="back-sheet note-sheet">
            <section>
              <h2>{t("problem")}</h2>
              <div>
                {problem.map((text) => (
                  <p key={text.en}>{text[locale]}</p>
                ))}
              </div>
            </section>
            <section>
              <h2>{t("decision")}</h2>
              <div>
                {decision.map((text) => (
                  <p key={text.en}>{text[locale]}</p>
                ))}
              </div>
            </section>
            <section>
              <h2>{t("excerpt")}</h2>
              <div>
                <p>{excerpt.text[locale]}</p>
                <pre>
                  <code>{excerpt.code}</code>
                </pre>
                <CodeLink file={excerpt.file}>{excerpt.file}</CodeLink>
              </div>
            </section>
          </div>
          <p className="note-idea">{idea[locale]}</p>
          <div className="back-sheet note-sheet">
            <section>
              <h2>{t("cost")}</h2>
              <ul className="note-cost">
                {cost.map((text) => (
                  <li key={text.en}>{text[locale]}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>{t("code")}</h2>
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
      </article>
      <NextPiece
        label={t("next")}
        title={next.title[locale]}
        href={`/${locale}${notePath(next.id)}`}
      />
    </>
  );
}
