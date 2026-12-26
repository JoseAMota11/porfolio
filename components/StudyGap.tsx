import { getLocale, getTranslations } from "next-intl/server";
import { studyGap, studySource } from "../data/cases/verificamente";
import { CaseCompare } from "./CaseCompare";
import { ExternalLink } from "./ExternalLink";

/** What a message promises, next to what its source studied. */
export async function StudyGap() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("caseStudy.gap")]);

  return (
    <CaseCompare
      caption={`${t("message")} / ${t("study")}`}
      heads={[t("part"), t("message"), t("study")]}
      rows={studyGap.map(({ part, message, study }) => [part, message, study])}
      note={t.rich("note", {
        organization: studySource.organization[locale],
        source: (chunks) => <ExternalLink href={studySource.url}>{chunks}</ExternalLink>,
      })}
    />
  );
}
