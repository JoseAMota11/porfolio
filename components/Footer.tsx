import { getTranslations } from "next-intl/server";
import { profile } from "../data/profile";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const [t, year] = await Promise.all([getTranslations("footer"), getYear()]);

  return (
    <footer className="page-width col-start-1 row-start-4 flex flex-wrap items-center justify-between gap-x-6 py-6">
      <p>{t("rights", { year, name: profile.name })}</p>
      <a href="#top" className="quiet-link -mx-3 flex min-h-11 items-center px-3">
        {t("backToTop")}
      </a>
    </footer>
  );
}
