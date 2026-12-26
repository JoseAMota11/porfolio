import { getLocale, getTranslations } from "next-intl/server";
import type { Metric } from "../data/types";
import { findProject, formatDay, formatFigure } from "../lib/metrics";
import { ExternalLink } from "./ExternalLink";

/** What was counted and the commands to count it again. */
export async function MetricMethod({ metric }: { metric: Metric }) {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("metrics")]);
  const { unit, scope, method, ciRun, commit } = metric;
  const { repoUrl } = findProject(metric.projectId);
  const copy = `git clone ${repoUrl} && cd ${repoUrl.split("/").at(-1)} && git checkout ${commit.slice(0, 7)}`;

  return (
    <details className="metric-method">
      <summary>
        {t("repeat")}
        <span className="sr-only">: {unit[locale]}</span>
      </summary>
      <p>
        {scope[locale]} {method.environment && t("environment", { tools: method.environment })}
      </p>
      <ol>
        {[copy, ...method.steps].map((step) => (
          <li key={step}>
            <code>{step}</code>
          </li>
        ))}
      </ol>
      {method.note && <p>{method.note[locale]}</p>}
      {ciRun && (
        <p>
          {t.rich("ci", {
            date: formatDay(ciRun.date, locale),
            commit: ciRun.commit.slice(0, 7),
            figure: formatFigure(
              { value: ciRun.value, of: ciRun.of, asPercent: metric.asPercent },
              locale,
            ),
            run: (text) => <ExternalLink href={ciRun.url}>{text}</ExternalLink>,
          })}{" "}
          {ciRun.note?.[locale]}
        </p>
      )}
    </details>
  );
}
