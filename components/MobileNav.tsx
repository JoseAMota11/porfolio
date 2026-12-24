"use client";

import { useEffect, useRef, useState } from "react";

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
        onClick={() => setIsOpen((open) => !open)}
        className="quiet-link -mr-3 min-h-11 cursor-pointer px-3"
      >
        {isOpen ? closeLabel : openLabel}
      </button>

      <nav
        id="mobile-nav"
        aria-label={label}
        hidden={!isOpen}
        className="menu-tile absolute inset-x-4 top-full"
      >
        <ul className="grid grid-flow-col grid-cols-2 grid-rows-3">
          {items.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setIsOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
