"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "./Container";

export type NavItem = {
  href: string;
  label: string;
};

type MobileNavProps = {
  items: NavItem[];
  label: string;
  openLabel: string;
  closeLabel: string;
};

export function MobileNav({
  items,
  label,
  openLabel,
  closeLabel,
}: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      setIsOpen(false);
      toggleRef.current?.focus();
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
        aria-label={isOpen ? closeLabel : openLabel}
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border-2 border-border-strong bg-surface text-foreground shadow-[2px_2px_0_var(--border-strong)] transition-all hover:border-accent hover:text-accent hover:shadow-[3px_3px_0_var(--accent)]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          className="h-5 w-5"
        >
          <path
            d="M4 7h16"
            className={[
              "origin-center [transform-box:fill-box] transition-transform duration-200",
              isOpen ? "translate-y-[5px] rotate-45" : "",
            ].join(" ")}
          />
          <path
            d="M4 12h16"
            className={[
              "transition-opacity duration-150",
              isOpen ? "opacity-0" : "opacity-100",
            ].join(" ")}
          />
          <path
            d="M4 17h16"
            className={[
              "origin-center [transform-box:fill-box] transition-transform duration-200",
              isOpen ? "-translate-y-[5px] -rotate-45" : "",
            ].join(" ")}
          />
        </svg>
      </button>

      <div
        id="mobile-nav"
        data-open={isOpen ? "true" : "false"}
        aria-hidden={!isOpen}
        inert={!isOpen}
        className="mobile-nav-panel absolute inset-x-0 top-full border-b-2 border-border bg-background/98 backdrop-blur-md"
      >
        <Container>
          <nav aria-label={label}>
            <ul className="flex flex-col gap-1 py-3">
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-muted transition-colors hover:bg-surface hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>
    </div>
  );
}
