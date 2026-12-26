import assert from "node:assert/strict";
import { test } from "node:test";
import { caseStudies } from "../data/caseStudies";
import { apiRoutes, messages } from "../data/metricFigures";
import { ownPoses, sharedPoses } from "../data/metricPoses";
import { metrics, type MetricId } from "../data/metrics";
import { metricStories } from "../data/metricStories";
import { projects } from "../data/projects";
import type { Localized } from "../data/types";
import { formatDay, formatFigure, getMetric, getSourceName, getSourceUrl } from "../lib/metrics";
import { metricsPath, pagePaths } from "../lib/pages";
import en from "../messages/en.json" with { type: "json" };
import es from "../messages/es.json" with { type: "json" };

const ids = Object.keys(metrics) as MetricId[];
const locales = ["en", "es"] as const;
const isUnique = (values: readonly string[]) => new Set(values).size === values.length;
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
const findNumbers = (text: string) => (text.match(/\d[\d.,]*\d|\d/g) ?? []).sort();

/** Days have to exist: 2026-02-30 does not. */
const isDay = (day: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(day) && new Date(`${day}T00:00:00Z`).toISOString().startsWith(day);

function assertTexts(text: Localized, name: string) {
  for (const locale of locales) {
    assert.notEqual(text[locale].trim(), "", name);
    assert.doesNotMatch(text[locale], /TODO/, name);
  }
  assert.deepEqual(findNumbers(text.en), findNumbers(text.es), name);
}

const caseMetrics = caseStudies.flatMap(({ projectId, sections }) =>
  sections.flatMap(({ blocks }) =>
    blocks.flatMap((block) => {
      const used =
        block.kind === "points"
          ? block.points.flatMap((point) => point.metrics ?? [])
          : block.kind === "text" || block.kind === "metrics"
            ? (block.metrics ?? [])
            : [];
      return used.map((id) => ({ projectId, id }));
    }),
  ),
);

for (const id of ids) {
  const metric = getMetric(id);

  test(`${id}: belongs to a project, and its id says which`, () => {
    assert.ok(projects.some((project) => project.id === metric.projectId));
    // It is also an anchor of the page.
    assert.match(id, /^[a-z]+(-[a-z]+)+$/);
    assert.ok(id.startsWith(`${metric.projectId}-`));
  });

  test(`${id}: says the same in both languages`, () => {
    const { unit, says, leavesOut, scope, method, ciRun, parts = [] } = metric;
    const texts = [unit, says, leavesOut, scope, method.note, ciRun?.note, ...parts.map(({ name }) => name)];
    for (const text of texts) if (text) assertTexts(text, id);
  });

  test(`${id}: was measured at a fixed version, on a real day`, () => {
    const { commit, commitDate, measuredOn, ciRun } = metric;
    assert.match(commit, /^[0-9a-f]{40}$/);
    assert.ok(isDay(commitDate) && isDay(measuredOn));
    assert.ok(commitDate <= measuredOn);
    if (ciRun) {
      const { repoUrl } = projects.find((project) => project.id === metric.projectId)!;
      assert.match(ciRun.commit, /^[0-9a-f]{40}$/);
      assert.ok(isDay(ciRun.date) && ciRun.date <= measuredOn);
      assert.ok(ciRun.url.startsWith(`${repoUrl}/actions/runs/`), ciRun.url);
      assert.equal(ciRun.of === undefined, metric.of === undefined);
    }
  });

  test(`${id}: reads the version that its case describes`, () => {
    const study = caseStudies.find(({ projectId }) => projectId === metric.projectId);
    if (!study) return;
    assert.equal(metric.commit, study.commit);
    assert.equal(metric.commitDate, study.commitDate);
  });

  test(`${id}: the figure is possible, and its parts add up`, () => {
    const { value, of, asPercent, parts } = metric;
    assert.ok(Number.isInteger(value) && value >= 0);
    if (of !== undefined) assert.ok(Number.isInteger(of) && of > 0 && value <= of);
    if (asPercent) assert.notEqual(of, undefined);
    if (!parts) return;

    assert.ok(isUnique(parts.map((part) => part.id)));
    const total = sum(parts.map((part) => part.value));
    // Parts with their own whole split the value. The others split the value or its whole.
    if (parts.every((part) => part.of !== undefined)) {
      assert.equal(total, value);
      assert.equal(sum(parts.map((part) => part.of!)), of);
    } else assert.ok(total === value || total === of, `${total}`);
  });

  test(`${id}: its sources are paths of the repository`, () => {
    for (const path of metric.sources) {
      assert.match(path, /^[\w.-]+(\/[\w.-]+)*\/?$/);
      assert.ok(getSourceUrl(metric, path).startsWith("https://github.com/"));
    }
    assert.ok(isUnique(metric.sources.map(getSourceName)));
  });
}

test("each project tells its measurements once, and every metric is shown", () => {
  assert.ok(isUnique(metricStories.map(({ projectId }) => projectId)));
  assert.deepEqual(metricStories.flatMap((story) => story.metrics).sort(), [...ids].sort());
  for (const { projectId, title, text, metrics: own } of metricStories) {
    assertTexts(title, projectId);
    assertTexts(text, projectId);
    for (const id of own) assert.equal(metrics[id].projectId, projectId, id);
  }
});

test("a case only shows metrics of its project, once each", () => {
  assert.ok(isUnique(caseMetrics.map(({ id }) => id)));
  for (const { projectId, id } of caseMetrics) assert.equal(metrics[id].projectId, projectId, id);
  // Each case has at least one, and none is only a copy of the page.
  for (const { projectId } of caseStudies) {
    assert.ok(caseMetrics.some((used) => used.projectId === projectId), projectId);
  }
});

test("the shares written in a text are the ones of its parts", () => {
  for (const id of ids) {
    const { asPercent, parts, says } = getMetric(id);
    if (!asPercent || !parts) continue;
    for (const locale of locales) {
      for (const part of parts) {
        const share = formatFigure({ ...part, asPercent }, locale);
        assert.ok(says[locale].includes(share), `${id}: ${share}`);
      }
    }
  }
});

test("verificamente: the tests that did not pass are told apart", () => {
  const { value, of, parts } = metrics["verificamente-tests"];
  const results = Object.fromEntries(parts.map((part) => [part.id, part.value]));
  assert.deepEqual(results, { passed: value, failed: 0, skipped: of - value });
});

test("the drawings add up to the figures", () => {
  const poses = metrics["forma-own-poses"];
  assert.equal(ownPoses.length, poses.value);
  assert.equal(ownPoses.length + sharedPoses.length, poses.of);

  const routes = metrics["readstack-session-routes"];
  assert.equal(apiRoutes.length, routes.of);
  assert.equal(apiRoutes.filter(({ session }) => session).length, routes.value);
  assert.ok(isUnique(apiRoutes.map(({ method, path }) => `${method} ${path}`)));

  // The routers of the API hang from /api/v1. Only the health check is at the root.
  for (const { path } of apiRoutes) assert.ok(path === "/healthz" || path.startsWith("/api/v1/"), path);

  const { parts, ...verdicts } = metrics["verificamente-verdicts"];
  const claims = messages.flatMap((message) => message.claims);
  assert.equal(claims.length, verdicts.of);
  for (const { id, value } of parts) {
    assert.equal(claims.filter(({ verdict }) => verdict === id).length, value, id);
  }
  assert.equal(claims.filter(({ verdict }) => verdict !== "insufficient").length, verdicts.value);
});

test("figures and days are written as each language does", () => {
  assert.equal(formatFigure({ value: 10, of: 13 }, "en"), "10 of 13");
  assert.equal(formatFigure({ value: 10, of: 13 }, "es"), "10 de 13");
  assert.equal(formatFigure({ value: 1, of: 3, asPercent: true }, "en"), "33%");
  assert.equal(formatFigure({ value: 1, of: 3, asPercent: true }, "es"), "33\u00a0%");
  assert.equal(formatFigure({ value: 0 }, "en"), "0");
  assert.equal(formatDay("2026-12-01", "en"), "December 1, 2026");
  assert.equal(formatDay("2026-12-01", "es"), "1 de diciembre de 2026");
});

test("folders keep their path, and files open as files", () => {
  const metric = getMetric("readstack-tests");
  assert.equal(getSourceName("backend/tests/"), "backend/tests");
  assert.equal(getSourceName(".github/workflows/ci.yml"), "ci.yml");
  assert.match(getSourceUrl(metric, "backend/tests/"), /\/tree\/[0-9a-f]{40}\/backend\/tests$/);
  assert.match(getSourceUrl(metric, "package.json"), /\/blob\/[0-9a-f]{40}\/package\.json$/);
  // The name alone does not tell a file from a folder.
  assert.equal(getSourceName("backend/Dockerfile"), "Dockerfile");
  assert.match(getSourceUrl(metric, "LICENSE"), /\/blob\/[0-9a-f]{40}\/LICENSE$/);
  assert.match(getSourceUrl(metric, ".github/"), /\/tree\/[0-9a-f]{40}\/\.github$/);
});

test("the page is published, and its description fits in a search result", () => {
  assert.ok((pagePaths as readonly string[]).includes(metricsPath));
  for (const { metadata } of [en, es]) assert.ok(metadata.numbersDescription.length <= 160);
});
