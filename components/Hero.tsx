import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { CvLink } from "./CvLink";

export async function Hero() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("hero")]);

  return (
    <section aria-labelledby="hero-title" className="space-y-4">
      <h1 id="hero-title" className="text-5xl">
        {profile.name}
      </h1>
      <p>{profile.title[locale]}</p>
      <p>{profile.tagline[locale]}</p>
      <p>{t("yearsOfExperience", { years: profile.yearsOfExperience })}</p>
      <p>{t("availability")}</p>
      <ul className="flex flex-wrap gap-4">
        <li>
          <a href="#projects">{t("viewProjects")}</a>
        </li>
        <li>
          <CvLink />
        </li>
        <li>
          <a href="#contact">{t("contactMe")}</a>
        </li>
      </ul>
    </section>
  );
}
