import { getLocale, getTranslations } from "next-intl/server";
import { metrics } from "../data/metrics";
import { metricStories } from "../data/metricStories";
import { findProject, formatFigure, getMetric } from "../lib/metrics";
import { metricsPath } from "../lib/pages";
import { BehindSection } from "./BehindSection";
import { Tile } from "./Tile";

/**
 * The way into "Engineering in numbers". Every project and every figure keeps here the
 * anchor that it has there, and leads to it.
 */
export async function BehindNumbers() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("behind.numbers")]);
  const page = `/${locale}${metricsPath}`;
  const count = Object.keys(metrics).length;

  return (
    <BehindSection
      id="numbers"
      intro={
        <>
          <p>{t("text")}</p>
          <div className="numbers-all">
            <Tile href={page}>
              <span className="sr-only">{t("allLabel", { count })}</span>
              <span aria-hidden="true">{count}</span>
              <span aria-hidden="true">{t("allUnit")}</span>
            </Tile>
            <p>{t("allText")}</p>
          </div>
        </>
      }
    >
      <ul className="back-list">
        {metricStories.map(({ projectId, title, metrics: ids }) => (
          <li key={projectId} id={projectId}>
            <h3>
              <span>{findProject(projectId).shortName}</span>{" "}
              <a href={`${page}#${projectId}`}>{title[locale]}</a>
            </h3>
            <ul>
              {ids.map(getMetric).map((metric) => (
                <li key={metric.id} id={metric.id}>
                  <a href={`${page}#${metric.id}`}>
                    <b>{formatFigure(metric, locale)}</b> {metric.unit[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </BehindSection>
  );
}
