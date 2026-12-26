import { getLocale, getTranslations } from "next-intl/server";
import type { MetricId } from "../data/metrics";
import { getFileNames } from "../lib/code";
import { formatFigure, getMetric } from "../lib/metrics";
import { metricsPath } from "../lib/pages";
import { ExternalLink } from "./ExternalLink";

type CaseEvidenceProps = {
  paths?: string[];
  // Figures of the text that were measured.
  metrics?: MetricId[];
  // Address of the repository at the commit of the case.
  source: string;
};

/** The files that back a text, by their name, and how its figures were measured. */
export async function CaseEvidence({ paths = [], metrics = [], source }: CaseEvidenceProps) {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("caseStudy")]);
  if (paths.length + metrics.length === 0) return null;

  const names = getFileNames(paths);

  return (
    <ul aria-label={t("evidence")} className="case-evidence">
      {paths.map((path, index) => (
        <li key={path}>
          <ExternalLink href={`${source}/${path}`}>{names[index]}</ExternalLink>
        </li>
      ))}
      {metrics.map(getMetric).map((metric) => (
        <li key={metric.id}>
          <a href={`/${locale}${metricsPath}#${metric.id}`}>
            {formatFigure(metric, locale)} {metric.unit[locale]}
          </a>
        </li>
      ))}
    </ul>
  );
}
