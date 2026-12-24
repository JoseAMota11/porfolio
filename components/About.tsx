import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { TableScene } from "./TableScene";

export async function About() {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("about"),
  ]);
  const { education, languages } = profile;

  return (
    <div className="about-table">
      <section id="about" aria-labelledby="about-title" className="about page-width">
        <h2 id="about-title">{t("title")}</h2>
        <p className="about-summary">{profile.summary[locale]}</p>

        <dl className="about-facts">
          <div>
            <dt>{t("languagesTitle")}</dt>
            {languages.map((language) => (
              <dd key={language.name.en}>
                {language.name[locale]}: {language.level[locale]}
              </dd>
            ))}
          </div>
          <div>
            <dt>{t("educationTitle")}</dt>
            <dd>{education.degree[locale]}</dd>
            <dd>{education.institution}</dd>
            <dd>
              <time dateTime={education.start}>{education.start}</time>
              {" – "}
              <time dateTime={education.end}>{education.end}</time>
            </dd>
          </div>
        </dl>

        <TableScene />
      </section>
    </div>
  );
}
