"use client";

import { useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "../i18n/navigation";
import { routing } from "../i18n/routing";
import { Tile } from "./Tile";

type LocaleSwitcherProps = {
  label: string;
};

// Switching replaces the whole page, with the pressed button in it. The one that
// takes its place gets the focus, so keyboard users stay where they were.
let isSwitching = false;

function startSwitch() {
  isSwitching = true;
}

function finishSwitch() {
  const wasSwitching = isSwitching;
  isSwitching = false;
  return wasSwitching;
}

export function LocaleSwitcher({ label }: LocaleSwitcherProps) {
  const locale = useLocale();
  const t = useTranslations("languages");
  const pathname = usePathname();
  const router = useRouter();
  const current = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (finishSwitch()) current.current?.focus({ preventScroll: true });
  }, []);

  // `usePathname` drops the query and hash, so keep them manually.
  // Without `scroll: false` the hash would jump the page back to the section.
  function switchTo(nextLocale: (typeof routing.locales)[number]) {
    if (nextLocale === locale) return;

    startSwitch();
    const { search, hash } = window.location;
    router.replace(`${pathname}${search}${hash}`, {
      locale: nextLocale,
      scroll: false,
    });
  }

  return (
    <div role="group" aria-label={label} className="locale-switcher">
      <Tile>
        {routing.locales.map((nextLocale) => (
          <button
            key={nextLocale}
            ref={nextLocale === locale ? current : undefined}
            type="button"
            lang={nextLocale}
            aria-pressed={nextLocale === locale}
            onClick={() => switchTo(nextLocale)}
            className="locale-half"
          >
            {nextLocale.toUpperCase()}
            <span className="sr-only"> {t(nextLocale)}</span>
          </button>
        ))}
      </Tile>
    </div>
  );
}
