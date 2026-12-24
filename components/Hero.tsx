import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { ProjectRing } from "./ProjectRing";
import { Tile } from "./Tile";

export async function Hero() {
  const [locale, t, tCommon] = await Promise.all([
    getLocale(),
    getTranslations("hero"),
    getTranslations("common"),
  ]);
  const [firstName, ...lastNames] = profile.name.split(" ");

  // The blocks turn around the ring: first name, intro, last name, actions.
  return (
    <section aria-labelledby="hero-title" className="hero">
      <h1 id="hero-title" className="hero-name">
        <span>{firstName}</span> <span>{lastNames.join(" ")}</span>
      </h1>

      <div className="hero-intro">
        <p className="hero-role">{profile.title[locale]}</p>
        <p>{profile.tagline[locale]}</p>
      </div>

      <div className="hero-ring">
        <ProjectRing />
      </div>

      <div className="hero-actions">
        <ul>
          <li>
            <Tile href="#projects" tone="accent">
              {t("viewProjects")}
            </Tile>
          </li>
          <li>
            <Tile href={profile.cv[locale]} download>
              {tCommon("downloadCv")}
            </Tile>
          </li>
          <li>
            <Tile href="#contact">{t("contactMe")}</Tile>
          </li>
        </ul>
      </div>

      <div className="hero-facts">
        <p>{t("yearsOfExperience", { years: profile.yearsOfExperience })}</p>
        <p>{t("availability")}</p>
      </div>
    </section>
  );
}
