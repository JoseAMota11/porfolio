import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "es"],
  defaultLocale: "en",
  // The metadata and the sitemap already have them, with `x-default` on `/en`.
  // The `Link` header would point it to `/`.
  alternateLinks: false,
});
