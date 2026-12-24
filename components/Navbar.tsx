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
    { href: "#skills", label: t("skills") },
    { href: "#certifications", label: t("certifications") },
    { href: "#about", label: t("about") },
    { href: "#contact", label: t("contact") },
  ];

  return (
    <header className="relative mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
      <a href="#top">{profile.name}</a>

      <div className="flex items-center gap-4">
        <nav aria-label={tA11y("mainNavigation")} className="hidden lg:block">
          <ul className="flex gap-4">
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <LocaleSwitcher label={tA11y("switchLanguage")} />

        <MobileNav
          items={items}
          label={tA11y("mainNavigation")}
          openLabel={tA11y("openMenu")}
          closeLabel={tA11y("closeMenu")}
        />
      </div>
    </header>
  );
}
