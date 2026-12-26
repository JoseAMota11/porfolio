import { metrics, type MetricId } from "../data/metrics";
import { projects } from "../data/projects";
import type { Metric } from "../data/types";

/** The metric with its id, as the general type: every optional field can be read. */
export const getMetric = (id: MetricId): Metric & { id: MetricId } => ({ id, ...metrics[id] });

/** The project of a metric. The tests check that every one exists. */
export function findProject(projectId: string) {
  const project = projects.find(({ id }) => id === projectId);
  if (!project) throw new Error(`Unknown project in the metrics: ${projectId}`);
  return project;
}

/** The measurements are a section of the page about the engineering. */
export const metricsPath = "/behind";

type Figure = { value: number; of?: number; asPercent?: true };

/**
 * A figure as it is read: "73%", "10 of 13" or "540". Shares are whole points, because
 * the exact ones change from one run of the tests to another.
 */
export function formatFigure({ value, of, asPercent }: Figure, locale: "en" | "es") {
  if (of === undefined) return String(value);
  if (asPercent) return `${Math.round((value / of) * 100)}${locale === "es" ? "\u00a0" : ""}%`;
  return `${value} ${locale === "es" ? "de" : "of"} ${of}`;
}

/** A day of the registry, written as `YYYY-MM-DD`. */
export const formatDay = (day: string, locale: "en" | "es") =>
  new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(day));

// Files have an extension, and folders do not.
const isFile = (path: string) => /\.\w+$/.test(path);

/** Files go by their name. Folders need their path: there are many called "tests". */
export const getSourceName = (path: string) => (isFile(path) ? path.split("/").at(-1)! : path);

/** Address of a file or a folder at the commit that was measured. */
export function getSourceUrl({ projectId, commit }: Metric, path: string) {
  return `${findProject(projectId).repoUrl}/${isFile(path) ? "blob" : "tree"}/${commit}/${path}`;
}
