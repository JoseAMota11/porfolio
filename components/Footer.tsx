import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { behindPath, recruiterPath } from "../lib/pages";
import { ClosingName } from "./ClosingName";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

type FooterProps = {
  // The page being read, when the footer links to it. The slot `@footer` knows it.
  currentPath?: string;
};

export async function Footer({ currentPath }: FooterProps) {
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
                <a
                  href={`/${locale}${path}`}
                  aria-current={path === currentPath ? "page" : undefined}
                  className="quiet-link"
                >
                  {label}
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
