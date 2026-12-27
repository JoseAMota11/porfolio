import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { recruiterPath } from "../lib/pages";
import { KeyPhrase } from "./KeyPhrase";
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
        <p>
          <KeyPhrase text={profile.tagline[locale]} phrase={profile.taglineKeyPhrase[locale]} />
        </p>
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
          <li className="hero-recruiters">
            <Tile href={`/${locale}${recruiterPath}`}>
              <span className="recruiters-label">{tCommon("recruiters")}</span>
              <span aria-hidden="true" className="recruiters-end">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M4 12h15M13 5.5 19.5 12 13 18.5" />
                </svg>
              </span>
            </Tile>
          </li>
        </ul>
      </div>

      <div className="hero-facts">
        <p>{t("yearsOfExperience", { years: profile.yearsOfExperience })}</p>
        {/* An empty place on the table. Hovering or focusing it plays a tile. */}
        <a href="#contact" className="hero-slot">
          <span>{t("availability")}</span>
          <span className="sr-only">. {t("letsTalk")}</span>
          <div aria-hidden="true" className="hero-slot-tile">
            <Tile>{t("letsTalk")}</Tile>
          </div>
        </a>
      </div>
    </section>
  );
}
