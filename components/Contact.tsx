import { getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { CopyEmailButton } from "./CopyEmailButton";
import { CvLink } from "./CvLink";
import { ExternalLink } from "./ExternalLink";
import { Section } from "./Section";

export async function Contact() {
  const t = await getTranslations("contact");

  return (
    <Section id="contact" title={t("title")}>
      <p>{t("intro")}</p>
      <div className="flex flex-wrap items-center gap-4">
        <CopyEmailButton
          email={profile.email}
          copyLabel={t("copyEmail")}
          copiedLabel={t("copied")}
          failedLabel={t("copyFailed")}
        />
      </div>
      <ul className="flex flex-wrap gap-4">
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
    </Section>
  );
}
