import { getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { Container } from "./Container";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileNav, type NavItem } from "./MobileNav";

export async function Navbar() {
  const t = await getTranslations("nav");
  const tA11y = await getTranslations("a11y");

  const items: NavItem[] = [
    { href: "#about", label: t("about") },
    { href: "#projects", label: t("projects") },
    { href: "#experience", label: t("experience") },
    { href: "#skills", label: t("skills") },
    { href: "#certifications", label: t("certifications") },
    { href: "#contact", label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b-2 border-border bg-background/92 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 rounded-lg text-base font-bold tracking-tight"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-accent bg-accent font-heading text-xs font-extrabold text-background shadow-[2px_2px_0_var(--foreground)] transition-transform duration-150 group-hover:-rotate-6"
          >
            JM
          </span>
          <span className="hidden sm:inline">
            {profile.name}
            <span aria-hidden="true" className="text-accent">
              .
            </span>
          </span>
        </a>

        <div className="flex items-center gap-3">
          <nav aria-label={tA11y("mainNavigation")} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="nav-scroll-link block rounded-lg px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-surface-elevated hover:text-accent"
                  >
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
            openLabel={tA11y("openMenu")}
            closeLabel={tA11y("closeMenu")}
          />
        </div>
      </Container>
      <div
        aria-hidden="true"
        className="scroll-progress pointer-events-none absolute inset-x-0 -bottom-[2px] h-[2px] bg-accent"
      />
    </header>
  );
}
