import type { MetadataRoute } from "next";
import { routing } from "../i18n/routing";
import { getAlternates } from "../lib/metadata";
import { pagePaths } from "../lib/pages";
import { siteUrl } from "../lib/site";

const toUrl = (path: string) => new URL(path, siteUrl).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  return pagePaths.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(getAlternates(path)).map(([language, url]) => [language, toUrl(url)]),
    );

    return routing.locales.map((locale) => ({
      url: toUrl(`/${locale}${path}`),
      alternates: { languages },
    }));
  });
}
