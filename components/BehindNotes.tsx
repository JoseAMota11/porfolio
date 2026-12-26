import { getLocale, getTranslations } from "next-intl/server";
import { notes } from "../data/notes";
import { notePath } from "../lib/pages";
import { BehindSection } from "./BehindSection";

export async function BehindNotes() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("behind.notes")]);

  return (
    <BehindSection id="notes" intro={<p>{t("text")}</p>}>
      <ul className="back-sheet back-notes">
        {notes.map(({ id, title, summary }) => (
          <li key={id}>
            <h3>
              <a href={`/${locale}${notePath(id)}`}>{title[locale]}</a>
            </h3>
            <p>{summary[locale]}</p>
          </li>
        ))}
      </ul>
    </BehindSection>
  );
}
