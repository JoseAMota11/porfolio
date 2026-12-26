import { getLocale, getTranslations } from "next-intl/server";
import { tileTechnologies } from "../data/projects";
import type { Project } from "../data/types";
import { hasCaseStudy } from "../lib/caseStudies";
import { caseStudyPath } from "../lib/pages";
import { Tile } from "./Tile";

type CaseNextProps = { project: Project; next: Project };

const caption = (name: string) => <span className="tile-caption">{name}</span>;

/** The chain goes on: the tile of this project and the one that touches it. */
export async function CaseNext({ project, next }: CaseNextProps) {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("caseStudy")]);
  // Until it has a case, the next project is the one on the home page.
  const href = `/${locale}${hasCaseStudy(next.id) ? caseStudyPath(next.id) : `#${next.id}`}`;

  return (
    <nav aria-labelledby="case-next-title" className="case-next page-width">
      <h2 id="case-next-title">{t("nextTitle")}</h2>
      <p>
        {t("nextShared", {
          technology: tileTechnologies[next.tile[0]],
          project: project.shortName,
          next: next.shortName,
        })}
      </p>
      <div className="case-next-tiles">
        <div aria-hidden="true">
          <Tile ends={project.tile} caption={caption(project.shortName)} />
        </div>
        <Tile href={href} ends={next.tile} caption={caption(next.shortName)} />
      </div>
      <a href={`/${locale}#projects`} className="case-back">
        {t("allProjects")}
      </a>
    </nav>
  );
}
