import { getTranslations } from "next-intl/server";
import { profile } from "../data/profile";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const [t, year] = await Promise.all([getTranslations("footer"), getYear()]);

  return (
    <footer className="mx-auto flex max-w-5xl flex-wrap justify-between gap-4 px-6 py-8">
      <p>{t("rights", { year, name: profile.name })}</p>
      <a href="#top">{t("backToTop")}</a>
    </footer>
  );
}
