import { getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileNav, type NavItem } from "./MobileNav";

export async function Navbar() {
  const [t, tA11y] = await Promise.all([
    getTranslations("nav"),
    getTranslations("a11y"),
  ]);

  const items: NavItem[] = [
    { href: "#projects", label: t("projects") },
    { href: "#experience", label: t("experience") },
    { href: "#game", label: t("game") },
    { href: "#skills", label: t("skills") },
    { href: "#certifications", label: t("certifications") },
    { href: "#about", label: t("about") },
    { href: "#contact", label: t("contact") },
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
          <a href="#top" className="header-name">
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
