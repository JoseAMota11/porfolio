import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { siteUrl } from "../lib/site";
import { ExternalLink } from "./ExternalLink";
import { PrintAddress } from "./PrintAddress";
import { Tile } from "./Tile";

/** The two tiles to play, on the table beside the sheet. On paper, the addresses. */
export async function RecruiterContact() {
  const [locale, t, tCommon, tContact] = await Promise.all([
    getLocale(),
    getTranslations("recruiter"),
    getTranslations("common"),
    getTranslations("contact"),
  ]);
  const portfolioUrl = new URL(`/${locale}`, siteUrl).toString();

  return (
    <section aria-labelledby="recruiter-contact-title" className="recruiter-contact">
      <h2 id="recruiter-contact-title" className="sr-only">
        {t("contactTitle")}
      </h2>
      <ul className="recruiter-tiles">
        <li>
          <Tile href={profile.cv[locale]} download tone="accent">
            {tCommon("downloadCv")}
          </Tile>
        </li>
        <li>
          <Tile href={`mailto:${profile.email}`}>{t("email")}</Tile>
        </li>
      </ul>
      <ul className="recruiter-links">
        <li>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li>
          <ExternalLink href={profile.linkedin}>
            <span>{tContact("linkedin")}</span>
            <PrintAddress url={profile.linkedin} />
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={profile.github}>
            <span>{tContact("github")}</span>
            <PrintAddress url={profile.github} />
          </ExternalLink>
        </li>
        {/* On the screen, the way back already goes there. */}
        <li className="print-only">
          <a href={portfolioUrl}>
            <span>{t("portfolio")}</span>
            <PrintAddress url={portfolioUrl} />
          </a>
        </li>
      </ul>
    </section>
  );
}
