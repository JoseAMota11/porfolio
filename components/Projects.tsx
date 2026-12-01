import { getTranslations } from "next-intl/server";
import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./Section";

export async function Projects() {
  const t = await getTranslations("projects");

  return (
    <Section id="projects" title={t("title")}>
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className={index % 2 === 1 ? "reveal-up-delay h-full" : "reveal-up h-full"}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </Section>
  );
}
