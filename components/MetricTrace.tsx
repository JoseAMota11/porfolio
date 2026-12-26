import { getLocale, getTranslations } from "next-intl/server";
import type { Metric } from "../data/types";
import { findProject, formatDay } from "../lib/metrics";
import { ExternalLink } from "./ExternalLink";

/** When the figures were measured, and in which version of the project. */
export async function MetricTrace({ metric, count = 1 }: { metric: Metric; count?: number }) {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("metrics")]);
  const { projectId, commit, commitDate, measuredOn } = metric;

  return (
    <p className="metric-trace">
      {t.rich("trace", {
        count,
        measured: formatDay(measuredOn, locale),
        date: formatDay(commitDate, locale),
        commit: commit.slice(0, 7),
        version: (text) => (
          <ExternalLink href={`${findProject(projectId).repoUrl}/tree/${commit}`}>{text}</ExternalLink>
        ),
      })}
    </p>
  );
}
