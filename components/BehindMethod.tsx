import { getLocale, getTranslations } from "next-intl/server";
import { method } from "../data/behind";
import { BehindSection } from "./BehindSection";

/** "Who decides": the work of José and the work of the AI assistants on this site. */
export async function BehindMethod() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("behind.method")]);
  const { idea, order, steps, examples, own } = method;

  return (
    <BehindSection
      id="method"
      intro={
        <>
          <p className="back-idea">{idea[locale]}</p>
          <p>{order[locale]}</p>
        </>
      }
    >
      <div className="back-sheet">
        <ol>
          {steps.map(({ name, text }) => (
            <li key={name.en}>
              <strong>{name[locale]}</strong> <span>{text[locale]}</span>
            </li>
          ))}
        </ol>
        <h3>{t("examples")}</h3>
        <ul>
          {examples.map((example) => (
            <li key={example.en}>{example[locale]}</li>
          ))}
        </ul>
      </div>
      <p className="back-own">
        {own[locale]} <a href={`/${locale}#skills`}>{t("evidence")}</a>
      </p>
    </BehindSection>
  );
}
