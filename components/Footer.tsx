import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { metricsPath } from "../lib/metrics";
import { recruiterPath } from "../lib/pages";
import { ClosingName } from "./ClosingName";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const [locale, t, tCommon, year] = await Promise.all([
    getLocale(),
    getTranslations("footer"),
    getTranslations("common"),
    getYear(),
  ]);

  return (
    <footer className="page-footer">
      {/* One row, and two pairs where it does not fit. */}
      <div className="page-width -mb-1.5 grid grid-cols-[1fr_auto] items-center gap-x-6 sm:mb-0 lg:flex lg:justify-between">
        <a
          href={`/${locale}${metricsPath}`}
          className="quiet-link -mx-3 flex min-h-11 items-center px-3"
        >
          {t("behind")}
        </a>
        <a
          href={`/${locale}${recruiterPath}`}
          className="quiet-link -mx-3 flex min-h-11 items-center px-3"
        >
          {tCommon("recruiters")}
        </a>
        <p className="text-balance text-sm sm:text-base lg:order-first">
          {t("rights", { year, name: profile.name })}
        </p>
        <a
          href="#top"
          className="quiet-link -mx-3 flex min-h-11 shrink-0 items-center justify-self-end px-3"
        >
          {t("backToTop")}
        </a>
      </div>
      {/* The hero splits the name around the ring. The page ends with it whole. */}
      <ClosingName name={profile.name} />
    </footer>
  );
}
