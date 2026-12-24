import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { projects } from "../data/projects";
import { ExternalLink } from "./ExternalLink";
import { Section } from "./Section";

export async function Projects() {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("projects"),
  ]);

  return (
    <Section id="projects" title={t("title")}>
      {projects.map((project) => (
        <article key={project.id} id={project.id} className="space-y-3">
          <h3 className="text-xl">{project.name[locale]}</h3>
          {project.image && (
            <Image
              src={project.image}
              alt={t("previewAlt", { name: project.name[locale] })}
              width={1008}
              height={630}
              sizes="(min-width: 640px) 576px, 100vw"
              className="h-auto w-full max-w-xl"
            />
          )}
          <p>{project.description[locale]}</p>
          <ul aria-label={t("stackLabel")} className="flex flex-wrap gap-x-4">
            {project.stack.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-4">
            <li>
              <ExternalLink href={project.websiteUrl}>
                {t("viewDemo")}
                <span className="sr-only">: {project.name[locale]}</span>
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={project.repoUrl}>
                {t("viewRepo")}
                <span className="sr-only">: {project.name[locale]}</span>
              </ExternalLink>
            </li>
          </ul>
        </article>
      ))}
    </Section>
  );
}
