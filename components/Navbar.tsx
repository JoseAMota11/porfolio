import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileNav, type NavItem } from "./MobileNav";

export async function Navbar() {
  const [locale, t, tA11y] = await Promise.all([
    getLocale(),
    getTranslations("nav"),
    getTranslations("a11y"),
  ]);

  // Whole addresses, so they work from any page. On the home page the browser
  // only sees a new hash and scrolls.
  const home = `/${locale}`;
  const items: NavItem[] = [
    { href: `${home}#projects`, label: t("projects") },
    { href: `${home}#experience`, label: t("experience") },
    { href: `${home}#skills`, label: t("skills") },
    { href: `${home}#game`, label: t("game") },
    { href: `${home}#certifications`, label: t("certifications") },
    { href: `${home}#about`, label: t("about") },
    { href: `${home}#contact`, label: t("contact") },
  ];

  return (
    <header className="page-header">
      <div aria-hidden="true" className="header-felt-track">
        <div className="header-felt-window">
          <div className="header-felt" />
        </div>
      </div>

      <div className="header-name-track page-width">
        <div className="header-name-window">
          <a href={`${home}#top`} className="header-name">
            {profile.name}
          </a>
        </div>
      </div>

      <div className="header-bar">
        <div className="page-width flex items-center justify-end lg:gap-6">
          <nav aria-label={tA11y("mainNavigation")} className="hidden lg:block">
            <ul className="flex">
              {items.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="quiet-link flex min-h-11 items-center px-3">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <LocaleSwitcher label={tA11y("switchLanguage")} />

          <MobileNav
            items={items}
            label={tA11y("mainNavigation")}
            toggleLabel={t("menu")}
          />
        </div>
      </div>
    </header>
  );
}
