import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { Section } from "./Section";

export async function About() {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("about"),
  ]);
  const { education } = profile;

  return (
    <Section id="about" title={t("title")}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start lg:gap-10">
        <div className="reveal-up">
          <p className="about-accent-bar max-w-2xl pl-5 text-lg leading-relaxed text-foreground sm:text-xl">
            {profile.summary[locale]}
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
          <div className="reveal-up">
            <h3
              id="about-languages-title"
              className="inline-flex items-center gap-2 font-heading text-base font-bold text-foreground"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
              {t("languagesTitle")}
            </h3>
            <ul
              aria-labelledby="about-languages-title"
              className="mt-3 divide-y divide-border"
            >
              {profile.languages.map((language) => (
                <li
                  key={language.name.en}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm"
                >
                  <span className="font-medium text-foreground">
                    {language.name[locale]}
                  </span>
                  <span className="rounded-md bg-accent/12 px-2 py-0.5 text-xs font-semibold text-accent">
                    {language.level[locale]}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal-up-delay">
            <h3
              id="about-education-title"
              className="inline-flex items-center gap-2 font-heading text-base font-bold text-foreground"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
              {t("educationTitle")}
            </h3>
            <div aria-labelledby="about-education-title" className="mt-3">
              <p className="font-medium text-foreground">
                {education.degree[locale]}
              </p>
              <p className="mt-1 text-sm text-muted">
                {education.institution}
              </p>
              <p className="mt-1 text-sm text-muted">
                {education.start} – {education.end}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
