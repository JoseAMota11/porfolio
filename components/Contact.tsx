import { getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { CopyEmailTile } from "./CopyEmailTile";
import { CvLink } from "./CvLink";
import { ExternalLink } from "./ExternalLink";

export async function Contact() {
  const t = await getTranslations("contact");

  return (
    <section id="contact" aria-labelledby="contact-title" className="contact page-width">
      <div className="contact-intro">
        <h2 id="contact-title">{t("title")}</h2>
        <p>{t("intro")}</p>
      </div>

      <CopyEmailTile email={profile.email} />

      <ul className="contact-links">
        <li>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li>
          <ExternalLink href={profile.linkedin}>{t("linkedin")}</ExternalLink>
        </li>
        <li>
          <ExternalLink href={profile.github}>{t("github")}</ExternalLink>
        </li>
        <li>
          <CvLink />
        </li>
      </ul>
    </section>
  );
}
