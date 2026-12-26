import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { behindPath, recruiterPath } from "../lib/pages";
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

  const links = [
    { path: behindPath, label: t("behind") },
    { path: recruiterPath, label: tCommon("recruiters") },
  ];

  return (
    <footer className="page-footer">
      {/* The hero splits the name around the ring. The page ends with it whole. */}
      <ClosingName name={profile.name} />
      {/* The strip of the header, at the other end of the page. The name stands on it. */}
      <div className="footer-edge">
        <div className="footer-links">
          <ul>
            {links.map(({ path, label }) => (
              <li key={path}>
                <a href={`/${locale}${path}`} className="quiet-link">
                  {label}
                  {/* This component does not know its page, so the styles show it there. */}
                  <span className="footer-here"> {t("here")}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="#top" className="quiet-link">
            {t("backToTop")}
          </a>
        </div>
        <p>{t("rights", { year, name: profile.name })}</p>
      </div>
    </footer>
  );
}
