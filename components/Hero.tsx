import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { skills } from "../data/skills";
import { Container } from "./Container";
import { CvLink } from "./CvLink";

const CORE_STACK = (skills[0]?.items ?? []).slice(0, 4);

export async function Hero() {
  const [locale, t, tCommon] = await Promise.all([
    getLocale(),
    getTranslations("hero"),
    getTranslations("common"),
  ]);

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_45%,transparent_100%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:gap-14">
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-xl border-2 border-border-strong bg-surface px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-[3px_3px_0_var(--border)] sm:text-sm">
              <span
                aria-hidden="true"
                className="status-dot h-2.5 w-2.5 rounded-full bg-accent"
              />
              <span>{t("availability")}</span>
            </div>

            <h1
              id="hero-title"
              className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
            >
              {profile.name}
              <span aria-hidden="true" className="text-accent">
                .
              </span>
            </h1>

            <p className="mt-4 font-heading text-xl font-semibold text-accent sm:text-2xl">
              {profile.title[locale]}
            </p>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              {profile.tagline[locale]}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="tactile-btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
              >
                <span>{t("viewProjects")}</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#contact"
                className="tactile-btn-secondary inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold"
              >
                {t("contactMe")}
              </a>
              <CvLink locale={locale} label={tCommon("downloadCv")} />
            </div>
          </div>

          <aside
            aria-label={t("cardLabel")}
            className="tactile-card rounded-2xl lg:rotate-1 lg:hover:rotate-0"
          >
            <div className="flex items-center justify-between border-b-2 border-border bg-surface-elevated px-5 py-3 rounded-t-[14px]">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
              </div>
              <span className="font-heading text-xs font-semibold text-muted">
                {t("cardLabel")}
              </span>
            </div>

            <dl className="divide-y divide-border p-5 sm:p-6">
              <div className="pb-4">
                <dt className="text-xs font-semibold text-muted">
                  {t("cardFocus")}
                </dt>
                <dd className="mt-2.5 flex flex-wrap gap-2">
                  {CORE_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-accent/50 bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-semibold text-muted">
                  {t("cardExperience")}
                </dt>
                <dd className="mt-1 font-heading text-base font-semibold text-foreground">
                  {t("cardExperienceValue")}
                </dd>
              </div>

              <div className="pt-4">
                <dt className="text-xs font-semibold text-muted">
                  {t("cardLanguages")}
                </dt>
                <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground">
                  {profile.languages.map((language) => (
                    <span key={language.name.en} className="inline-flex items-baseline gap-1.5">
                      <span className="font-medium">{language.name[locale]}</span>
                      <span className="text-xs text-muted">({language.level[locale]})</span>
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  );
}
