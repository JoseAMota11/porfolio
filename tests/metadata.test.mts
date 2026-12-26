import assert from "node:assert/strict";
import { test } from "node:test";
import sitemap from "../app/sitemap";
import { getPageMetadata } from "../lib/metadata";
import { pagePaths } from "../lib/pages";

const texts = { title: "Title", description: "Text", siteName: "Name", imageAlt: "Alt" };

for (const path of pagePaths) {
  test(`"${path}" is its own canonical page in both languages`, () => {
    for (const locale of ["en", "es"] as const) {
      const { alternates, openGraph } = getPageMetadata({ locale, path, ...texts });

      assert.equal(alternates?.canonical, `/${locale}${path}`);
      assert.equal(openGraph?.url, `/${locale}${path}`);
      assert.deepEqual(alternates?.languages, {
        en: `/en${path}`,
        es: `/es${path}`,
        "x-default": `/en${path}`,
      });
    }
  });
}

test("the sitemap has every page in both languages, once", () => {
  const urls = sitemap().map(({ url }) => new URL(url).pathname);
  assert.deepEqual(urls.sort(), pagePaths.flatMap((path) => [`/en${path}`, `/es${path}`]).sort());
});
