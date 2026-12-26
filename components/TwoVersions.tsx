import { getTranslations } from "next-intl/server";
import { twoVersions } from "../data/cases/readstack";
import { CaseCompare } from "./CaseCompare";

/** What ReadStack had when it was a test, and what it has now. */
export async function TwoVersions() {
  const t = await getTranslations("caseStudy.versions");

  return (
    <CaseCompare
      caption={t("caption")}
      heads={[t("part"), t("before"), t("after")]}
      rows={twoVersions.map(({ part, before, after }) => [part, before, after])}
    />
  );
}
