import { getTranslations } from "next-intl/server";
import { ExternalLink } from "./ExternalLink";

type CaseEvidenceProps = {
  paths: string[];
  // Address of the repository at the commit of the case.
  source: string;
};

/** The files that back a text, by their name. */
export async function CaseEvidence({ paths, source }: CaseEvidenceProps) {
  const t = await getTranslations("caseStudy");

  return (
    <ul aria-label={t("evidence")} className="case-evidence">
      {paths.map((path) => (
        <li key={path}>
          <ExternalLink href={`${source}/${path}`}>{path.split("/").at(-1)}</ExternalLink>
        </li>
      ))}
    </ul>
  );
}
