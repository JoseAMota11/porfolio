import { getLocale, getTranslations } from "next-intl/server";
import type { Project } from "../data/types";
import { hasCaseStudy } from "../lib/caseStudies";
import { caseStudyPath } from "../lib/pages";
import { DemoNote } from "./DemoNote";
import { ExternalLink } from "./ExternalLink";
import { ProjectChain, type ChainPlace } from "./ProjectChain";
import { ProjectShot } from "./ProjectShot";

type ProjectEntryProps = {
  project: Project;
  // The project whose tile touches the second end of this one.
  next: Project;
  place: ChainPlace;
};

// Rendered width of the screenshot, inside its tile, for each layout in globals.css.
const WIDE_SIZES: Record<ChainPlace, string> = {
  first: "(min-width: 90rem) 49rem, (min-width: 78rem) calc(100vw - 41rem)",
  middle: "(min-width: 90rem) 39rem, (min-width: 78rem) calc(74vw - 27.5rem)",
  last: "(min-width: 90rem) 57.5rem, (min-width: 78rem) calc(74vw - 9rem)",
};

export async function ProjectEntry({ project, next, place }: ProjectEntryProps) {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("projects"),
  ]);
  const name = project.name[locale];
  const [title, subtitle] = name.split(" — ");

  return (
    <article
      id={project.id}
      aria-labelledby={`${project.id}-title`}
      data-place={place}
      className="project"
    >
      <h3 id={`${project.id}-title`} className="project-title">
        {title}
        {subtitle && (
          <>
            <span className="sr-only">: </span>
            <span className="project-subtitle">{subtitle}</span>
          </>
        )}
      </h3>

      <ProjectChain project={project} next={next} place={place} />

      {/* A tile with the screenshot on it and the stack printed below. */}
      <div className="project-evidence tile">
        <div className="tile-face">
          {project.image && (
            <ProjectShot
              image={project.image}
              phoneImage={project.phoneImage}
              alt={t("previewAlt", { name })}
              wideSizes={`${WIDE_SIZES[place]}, (min-width: 40rem) 100vw`}
              href={project.websiteUrl}
            />
          )}
          <ul aria-label={t("stackLabel")} className="project-stack">
            {project.stack.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="project-text">
        <p>{project.description[locale]}</p>
        <ul className="project-actions">
          <li>
            <ExternalLink href={project.websiteUrl} className="project-demo">
              {t("viewDemo")}
              <span className="sr-only">: {name}</span>
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={project.repoUrl} className="project-repo">
              {t("viewRepo")}
              <span className="sr-only">: {name}</span>
            </ExternalLink>
          </li>
          {hasCaseStudy(project.id) && (
            <li>
              <a href={`/${locale}${caseStudyPath(project.id)}`} className="project-repo">
                {t("viewCase")}
                <span className="sr-only">: {name}</span>
              </a>
            </li>
          )}
        </ul>
        <DemoNote note={project.demoNote} />
      </div>
    </article>
  );
}
