import { getLocale, getTranslations } from "next-intl/server";
import type { MetricId } from "../data/metrics";
import {
  formatFigure,
  getMetric,
  getSourceName,
  getSourceUrl,
  metricsPath,
} from "../lib/metrics";
import { ExternalLink } from "./ExternalLink";
import { MetricMethod } from "./MetricMethod";
import { MetricTrace } from "./MetricTrace";

type MetricEntryProps = {
  id: MetricId;
  inCase: boolean;
  // Its own date and version, when the sheet does not say them for all.
  showTrace: boolean;
};

/**
 * A figure with its two ends: what it says and what it leaves out, always
 * together. After them, its sources and how to repeat it.
 */
export async function MetricEntry({ id, inCase, showTrace }: MetricEntryProps) {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("metrics")]);
  const metric = getMetric(id);
  const Heading = inCase ? "h3" : "h4";

  return (
    <li id={inCase ? undefined : id} className="metric">
      <Heading>
        <span className="metric-value">{formatFigure(metric, locale)}</span>{" "}
        <span className="metric-unit">{metric.unit[locale]}</span>
      </Heading>
      <dl className="metric-ends">
        <div>
          <dt>{t("says")}</dt>
          <dd>{metric.says[locale]}</dd>
        </div>
        <div>
          <dt>{t("leavesOut")}</dt>
          <dd>{metric.leavesOut[locale]}</dd>
        </div>
      </dl>
      {showTrace && <MetricTrace metric={metric} />}
      {inCase ? (
        <a href={`/${locale}${metricsPath}#${id}`} className="metric-more">
          {t("howMeasured")}
          <span className="sr-only">: {metric.unit[locale]}</span>
        </a>
      ) : (
        <>
          <ul aria-label={t("sources")} className="metric-sources">
            {metric.sources.map((path) => (
              <li key={path}>
                <ExternalLink href={getSourceUrl(metric, path)}>{getSourceName(path)}</ExternalLink>
              </li>
            ))}
          </ul>
          <MetricMethod metric={metric} />
        </>
      )}
    </li>
  );
}
