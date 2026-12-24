import { getTranslations } from "next-intl/server";
import { profile } from "../data/profile";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const [t, year] = await Promise.all([getTranslations("footer"), getYear()]);

  return (
    <footer className="page-footer">
      <div className="page-width flex items-center justify-between gap-6">
        <p className="text-balance">{t("rights", { year, name: profile.name })}</p>
        <a href="#top" className="quiet-link -mx-3 flex min-h-11 shrink-0 items-center px-3">
          {t("backToTop")}
        </a>
      </div>
      {/* The hero splits the name around the ring. The page ends with it whole. */}
      <p aria-hidden="true" className="closing-name">
        <span>{profile.name}</span>
      </p>
    </footer>
  );
}
