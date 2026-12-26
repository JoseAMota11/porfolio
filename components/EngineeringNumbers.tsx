import { getTranslations } from "next-intl/server";
import { metricStories } from "../data/metricStories";
import { findProject } from "../lib/metrics";
import { MetricStory } from "./MetricStory";

export async function EngineeringNumbers() {
  const t = await getTranslations("behind.numbers");

  return (
    <section id="numbers" aria-labelledby="numbers-title" className="numbers page-width">
      <div className="numbers-intro">
        <h2 id="numbers-title">{t("title")}</h2>
        <div>
          <p className="numbers-idea">{t("idea")}</p>
          <p>{t("reading")}</p>
          <p>{t("authorship")}</p>
          <p className="numbers-key">{t.rich("key", { mark: (text) => <strong>{text}</strong> })}</p>
        </div>
        <nav aria-label={t("projects")}>
          <ul>
            {metricStories.map(({ projectId }) => (
              <li key={projectId}>
                <a href={`#${projectId}`}>{findProject(projectId).shortName}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {metricStories.map((story) => (
        <MetricStory key={story.projectId} story={story} />
      ))}
      <div className="numbers-absent">
        <h3>{t("absentTitle")}</h3>
        <p>{t("absent")}</p>
      </div>
    </section>
  );
}
