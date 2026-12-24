import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { Section } from "./Section";

export async function About() {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("about"),
  ]);
  const { education, languages } = profile;

  return (
    <Section id="about" title={t("title")}>
      <p>{profile.summary[locale]}</p>

      <div className="space-y-2">
        <h3 id="about-languages-title" className="font-sans text-xl font-bold">
          {t("languagesTitle")}
        </h3>
        <ul aria-labelledby="about-languages-title">
          {languages.map((language) => (
            <li key={language.name.en}>
              {language.name[locale]}: {language.level[locale]}
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="font-sans text-xl font-bold">{t("educationTitle")}</h3>
        <p>{education.degree[locale]}</p>
        <p>{education.institution}</p>
        <p>
          <time dateTime={education.start}>{education.start}</time>
          {" – "}
          <time dateTime={education.end}>{education.end}</time>
        </p>
      </div>
    </Section>
  );
}
