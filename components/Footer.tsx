import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { metricsPath } from "../lib/metrics";
import { ClosingName } from "./ClosingName";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const [locale, t, year] = await Promise.all([getLocale(), getTranslations("footer"), getYear()]);

  return (
    <footer className="page-footer">
      {/* On a phone the links go below, inside the height that the row already had. */}
      <div className="page-width -mb-1.5 flex flex-wrap items-center justify-between gap-x-6 sm:mb-0">
        <p className="-mb-2.5 basis-full text-balance text-sm sm:mb-0 sm:basis-auto sm:text-base">{t("rights", { year, name: profile.name })}</p>
        <a
          href={`/${locale}${metricsPath}`}
          className="quiet-link -mx-3 flex min-h-11 items-center px-3"
        >
          {t("behind")}
        </a>
        <a href="#top" className="quiet-link -mx-3 flex min-h-11 shrink-0 items-center px-3">
          {t("backToTop")}
        </a>
      </div>
      {/* The hero splits the name around the ring. The page ends with it whole. */}
      <ClosingName name={profile.name} />
    </footer>
  );
}
