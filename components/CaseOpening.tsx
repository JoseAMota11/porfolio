import type { CSSProperties } from "react";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { tileTechnologies } from "../data/projects";
import type { CaseStudy, Project } from "../data/types";
import { CaseShot } from "./CaseShot";
import { DemoNote } from "./DemoNote";
import { ExternalLink } from "./ExternalLink";
import { Tile } from "./Tile";

type CaseOpeningProps = { study: CaseStudy; project: Project };

const SHOT_SIZES = "(min-width: 90rem) 45rem, (min-width: 64rem) 52vw, calc(100vw - 6.5rem)";

/** What the product is and where to see it, before the long reading. */
export async function CaseOpening({ study, project }: CaseOpeningProps) {
  const [locale, t, tProjects, format] = await Promise.all([
    getLocale(),
    getTranslations("caseStudy"),
    getTranslations("projects"),
    getFormatter(),
  ]);
  const { tile } = project;
  const date = format.dateTime(new Date(`${study.commitDate}T00:00:00Z`), {
    dateStyle: "long",
    timeZone: "UTC",
  });

  return (
    <header className="case-opening page-width">
      <a href={`/${locale}#${project.id}`} className="case-back">
        {t("back")}
      </a>
      <h1 style={{ "--letters": project.shortName.length } as CSSProperties}>{project.shortName}</h1>
      <div className="case-lead">
        <p>{study.lead[locale]}</p>
        <ul className="project-actions">
          <li>
            <ExternalLink href={project.websiteUrl} className="project-demo">
              {tProjects("viewDemo")}
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={project.repoUrl} className="project-repo">
              {tProjects("viewRepo")}
            </ExternalLink>
          </li>
        </ul>
        {/* Only a note that leads to how to get in. The rest is told in the case. */}
        {project.demoNote?.link && <DemoNote note={project.demoNote} />}
      </div>
      <div className="case-opening-tile">
        <Tile ends={tile} endLabels={[tileTechnologies[tile[0]], tileTechnologies[tile[1]]]} />
      </div>
      <CaseShot shot={study.shot} sizes={SHOT_SIZES} isFirst />
      <dl className="case-facts">
        {study.facts.map(({ term, text }) => (
          <div key={term.en}>
            <dt>{term[locale]}</dt>
            <dd>{text[locale]}</dd>
          </div>
        ))}
        <div>
          <dt>
            {t("version")}{" "}
            <ExternalLink href={`${project.repoUrl}/commit/${study.commit}`}>
              {study.commit.slice(0, 7)}
            </ExternalLink>
          </dt>
          <dd>{t("versionText", { date })}</dd>
        </div>
      </dl>
    </header>
  );
}
