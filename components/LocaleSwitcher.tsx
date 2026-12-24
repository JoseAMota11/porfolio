"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "../i18n/navigation";
import { routing } from "../i18n/routing";

type LocaleSwitcherProps = {
  label: string;
};

export function LocaleSwitcher({ label }: LocaleSwitcherProps) {
  const locale = useLocale();
  const t = useTranslations("languages");
  const pathname = usePathname();
  const router = useRouter();

  // `usePathname` drops the query and hash, so keep them manually.
  // Without `scroll: false` the hash would jump the page back to the section.
  function switchTo(nextLocale: (typeof routing.locales)[number]) {
    const { search, hash } = window.location;
    router.replace(`${pathname}${search}${hash}`, {
      locale: nextLocale,
      scroll: false,
    });
  }

  return (
    <div role="group" aria-label={label} className="flex lg:-mr-3">
      {routing.locales.map((nextLocale) => (
        <button
          key={nextLocale}
          type="button"
          lang={nextLocale}
          aria-pressed={nextLocale === locale}
          onClick={() => switchTo(nextLocale)}
          className="quiet-link min-h-11 cursor-pointer px-2 min-[22.5rem]:px-3"
        >
          {t(nextLocale)}
        </button>
      ))}
    </div>
  );
}
