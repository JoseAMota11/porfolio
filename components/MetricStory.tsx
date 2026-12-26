import { getLocale, getTranslations } from "next-intl/server";
import type { MetricStory as Story } from "../data/types";
import { hasCaseStudy } from "../lib/caseStudies";
import { findProject } from "../lib/metrics";
import { caseStudyPath } from "../lib/pages";
import { MetricFigure } from "./MetricFigure";
import { MetricSheet } from "./MetricSheet";

/** What was measured in a project: one drawing on the table, and the figures on paper. */
export async function MetricStory({ story }: { story: Story }) {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("behind.numbers")]);
  const { projectId, title, text, figure, metrics } = story;
  const { shortName } = findProject(projectId);

  return (
    <article
      id={projectId}
      aria-labelledby={`${projectId}-title`}
      data-figure={figure}
      className="metric-story"
    >
      <header>
        <p className="metric-project">{shortName}</p>
        <h2 id={`${projectId}-title`}>{title[locale]}</h2>
        <p>{text[locale]}</p>
        {hasCaseStudy(projectId) && (
          <a href={`/${locale}${caseStudyPath(projectId)}`} className="metric-case">
            {t("caseLink", { project: shortName })}
          </a>
        )}
      </header>
      {figure && <MetricFigure id={figure} />}
      <MetricSheet ids={metrics} />
    </article>
  );
}
