import type { Metadata } from "next";
import { routing } from "../i18n/routing";

type Locale = (typeof routing.locales)[number];

type PageMetadata = {
  locale: Locale;
  // Path after the locale, the same in both languages. Empty for the home page.
  path: "" | `/${string}`;
  title: string;
  description: string;
  siteName: string;
  imageAlt: string;
  // The page has its own `opengraph-image`. Otherwise it shares the one of the home page.
  hasOwnImage?: boolean;
};

/** Canonical and alternates of a page. The sitemap uses the same ones. */
export function getAlternates(path: PageMetadata["path"]) {
  return {
    ...Object.fromEntries(routing.locales.map((locale) => [locale, `/${locale}${path}`])),
    "x-default": `/${routing.defaultLocale}${path}`,
  };
}

/**
 * Metadata of a page. Every page needs its own: what it does not set would come
 * from the layout, and a wrong canonical would make it a copy of the home page.
 */
export function getPageMetadata({
  locale,
  path,
  title,
  description,
  siteName,
  imageAlt,
  hasOwnImage = false,
}: PageMetadata): Metadata {
  const url = `/${locale}${path}`;
  const images = [
    {
      url: `${hasOwnImage ? url : `/${locale}`}/opengraph-image/og`,
      width: 1200,
      height: 630,
      type: "image/png",
      alt: imageAlt,
    },
  ];

  return {
    title,
    description,
    alternates: { canonical: url, languages: getAlternates(path) },
    openGraph: { type: "website", locale, siteName, url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
