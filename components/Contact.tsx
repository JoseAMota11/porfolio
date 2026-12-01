import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { Container } from "./Container";
import { CopyEmailButton } from "./CopyEmailButton";
import { CvLink } from "./CvLink";
import { ExternalLink } from "./ExternalLink";

export async function Contact() {
  const [locale, t, common] = await Promise.all([
    getLocale(),
    getTranslations("contact"),
    getTranslations("common"),
  ]);

  const hasEmail = Boolean(profile.email && !profile.email.includes("TODO:"));
  const socialLinks = [
    { label: t("linkedin"), value: profile.linkedin },
    { label: t("github"), value: profile.github },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t-2 border-border py-20 sm:py-24"
    >
      <Container>
        <div className="reveal-scale">
          <div className="rounded-3xl border-2 border-accent bg-accent p-7 text-background shadow-[6px_6px_0_var(--foreground)] sm:p-10 lg:p-12">
          <div className="max-w-2xl">
            <h2
              id="contact-title"
              className="text-3xl font-bold tracking-tight text-background sm:text-4xl lg:text-5xl"
            >
              {t("title")}
            </h2>
            <p className="mt-4 text-base font-medium text-background/85 sm:text-lg">
              {t("intro")}
            </p>
          </div>

          {hasEmail && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="tactile-btn-dark inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold focus-visible:outline-background sm:text-base"
              >
                <span>{profile.email}</span>
                <span aria-hidden="true" className="arrow-nudge-tr">
                  ↗
                </span>
              </a>
              <CopyEmailButton
                email={profile.email}
                copyLabel={t("copyEmail")}
                copiedLabel={t("copied")}
                failedLabel={t("copyFailed")}
              />
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-background/20 pt-6">
            {socialLinks.map(({ label, value }) =>
              !value || value.includes("TODO:") ? (
                <span key={label} className="text-sm font-semibold">
                  {label}: {value || "TODO:"}
                </span>
              ) : (
                <ExternalLink
                  key={label}
                  href={value}
                  className="tactile-btn-outline-dark inline-flex items-center gap-1.5 rounded-xl px-5 py-3 text-sm font-semibold focus-visible:outline-background"
                >
                  <span>{label}</span>
                  <span aria-hidden="true" className="arrow-nudge-tr">
                    ↗
                  </span>
                </ExternalLink>
              ),
            )}

            <CvLink
              locale={locale}
              label={common("downloadCv")}
              variant="dark"
            />
          </div>
        </div>
        </div>
      </Container>
    </section>
  );
}
