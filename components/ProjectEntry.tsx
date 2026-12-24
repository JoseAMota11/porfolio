import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import type { Project } from "../data/types";
import { ExternalLink } from "./ExternalLink";
import { ProjectChain, type ChainPlace } from "./ProjectChain";

type ProjectEntryProps = {
  project: Project;
  // The project whose tile touches the second end of this one.
  next: Project;
  place: ChainPlace;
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

      <div className="project-evidence">
        {project.image && (
          <div className="project-shot">
            <Image
              src={project.image}
              alt={t("previewAlt", { name })}
              width={1008}
              height={630}
              sizes="(min-width: 78rem) 60rem, (min-width: 40rem) 100vw, 240vw"
            />
          </div>
        )}
        <ul aria-label={t("stackLabel")} className="project-stack">
          {project.stack.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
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
        </ul>
      </div>
    </article>
  );
}
