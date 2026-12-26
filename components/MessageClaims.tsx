import { getLocale, getTranslations } from "next-intl/server";
import { messageClaims, messageSource } from "../data/cases/verificamente";
import { projects } from "../data/projects";
import { ExternalLink } from "./ExternalLink";

const DEMO = projects.find(({ id }) => id === "verificamente")?.websiteUrl;

/** Three claims of a message, with the word that decides each one marked. */
export async function MessageClaims() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("caseStudy.claims")]);

  return (
    <figure className="claims">
      <ol>
        {messageClaims.map(({ text, word, verdict, why }) => {
          const [before, after] = text[locale].split(word[locale]);

          return (
            <li key={text.en}>
              <blockquote>
                {before}
                <mark>{word[locale]}</mark>
                {after}
              </blockquote>
              <p>
                <strong>{t(verdict)}</strong>
                {why[locale]}
              </p>
            </li>
          );
        })}
      </ol>
      <figcaption>
        {t.rich("note", {
          organization: messageSource.organization[locale],
          demo: (chunks) => (
            <ExternalLink href={`${DEMO}${messageSource.casePath}`}>{chunks}</ExternalLink>
          ),
          source: (chunks) => <ExternalLink href={messageSource.url}>{chunks}</ExternalLink>,
        })}
      </figcaption>
    </figure>
  );
}
