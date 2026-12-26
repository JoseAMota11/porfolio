import { getLocale, getTranslations } from "next-intl/server";
import { metricStories } from "../data/metricStories";
import { findProject } from "../lib/metrics";
import { behindPath } from "../lib/pages";
import { MetricStory } from "./MetricStory";

/** "Engineering in numbers", whole: every figure, its sources and how to repeat it. */
export async function EngineeringNumbers() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("behind")]);

  return (
    <>
      <header id="numbers" className="back-opening page-width">
        <a href={`/${locale}${behindPath}#numbers`} className="behind-back">
          {t("title")}
        </a>
        <h1>{t("numbers.title")}</h1>
        <p className="back-question">{t("numbers.idea")}</p>
      </header>
      <div className="numbers page-width">
        <div className="numbers-intro">
          <nav aria-label={t("numbers.projects")}>
            <ul>
              {metricStories.map(({ projectId }) => (
                <li key={projectId}>
                  <a href={`#${projectId}`}>{findProject(projectId).shortName}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p>{t("numbers.reading")}</p>
            <p>{t("numbers.authorship")}</p>
            <p className="numbers-key">
              {t.rich("numbers.key", { mark: (text) => <strong>{text}</strong> })}
            </p>
          </div>
        </div>
        {metricStories.map((story) => (
          <MetricStory key={story.projectId} story={story} />
        ))}
        <div className="numbers-absent">
          <h2>{t("numbers.absentTitle")}</h2>
          <p>{t("numbers.absent")}</p>
        </div>
      </div>
    </>
  );
}
