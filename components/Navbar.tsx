import { getTranslations } from "next-intl/server";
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
    { href: "#skills", label: t("skills") },
    { href: "#certifications", label: t("certifications") },
    { href: "#about", label: t("about") },
    { href: "#contact", label: t("contact") },
  ];

  return (
    <header className="page-width relative z-30 flex items-center justify-between pt-2 lg:pt-5">
      <nav aria-label={tA11y("mainNavigation")} className="hidden lg:block">
        <ul className="-ml-3 flex">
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
        openLabel={t("menu")}
        closeLabel={t("closeMenu")}
      />
    </header>
  );
}
