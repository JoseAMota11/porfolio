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

// Rendered width of the screenshot for each layout in globals.css.
const WIDE_SIZES: Record<ChainPlace, string> = {
  first: "(min-width: 90rem) 50.5rem, (min-width: 78rem) calc(100vw - 39.5rem)",
  middle: "(min-width: 90rem) 40.5rem, (min-width: 78rem) calc(74vw - 26rem)",
  last: "(min-width: 90rem) 59rem, (min-width: 78rem) calc(74vw - 7.5rem)",
};

// Phones crop the screenshot, so the image is wider than the screen.
const phoneSize = (id: string) => (id === "devengo" ? "235vw" : "200vw");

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
              sizes={`${WIDE_SIZES[place]}, (min-width: 40rem) 100vw, ${phoneSize(project.id)}`}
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
