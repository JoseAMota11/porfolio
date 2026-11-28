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
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start lg:gap-10">
        <div className="rounded-2xl border-2 border-border bg-surface p-6 shadow-[4px_4px_0_var(--border)] sm:p-8">
          <p className="border-l-4 border-accent pl-5 text-lg leading-relaxed text-foreground sm:text-xl">
            {profile.summary[locale]}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          <div className="tactile-card rounded-2xl p-6">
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
              className="mt-4 space-y-2.5"
            >
              {profile.languages.map((language) => (
                <li
                  key={language.name.en}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface-elevated px-3.5 py-2 text-sm"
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

          <div className="tactile-card rounded-2xl p-6">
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
            <div aria-labelledby="about-education-title" className="mt-4">
              <p className="font-medium text-foreground">
                {education.degree[locale]}
              </p>
              <p className="mt-1 text-sm text-muted">
                {education.institution}
              </p>
              <p className="mt-3 inline-block rounded-md border border-border-strong bg-surface-elevated px-2.5 py-1 text-xs font-semibold text-muted">
                {education.start} – {education.end}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
