"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Tile } from "./Tile";

export type NavItem = {
  href: string;
  label: string;
};

type MobileNavProps = {
  items: NavItem[];
  label: string;
  toggleLabel: string;
};

// Three tiles lying one above the other. Open, two of them make a cross.
function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="menu-icon">
      {[4, 12, 20].map((y) => (
        <path key={y} d={`M2 ${y}h9M13 ${y}h9`} />
      ))}
    </svg>
  );
}

export function MobileNav({ items, label, toggleLabel }: MobileNavProps) {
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
      <Tile
        ref={toggleRef}
        aria-label={toggleLabel}
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
        onClick={() => setIsOpen((open) => !open)}
        className="menu-toggle"
      >
        <MenuIcon />
      </Tile>

      <nav
        id="mobile-nav"
        aria-label={label}
        hidden={!isOpen}
        className="menu-hand absolute inset-x-4 top-full"
      >
        <ul>
          {items.map((item, index) => (
            <li key={item.href} style={{ "--dealt": index } as CSSProperties}>
              <Tile href={item.href} onClick={() => setIsOpen(false)}>
                {item.label}
              </Tile>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
