import { getTranslations } from "next-intl/server";
import { projects } from "../data/projects";
import { ProjectEntry } from "./ProjectEntry";

export async function Projects() {
  const t = await getTranslations("projects");

  return (
    <section id="projects" aria-labelledby="projects-title" className="projects second-tone page-width">
      <div className="projects-intro">
        <h2 id="projects-title">{t("title")}</h2>
        <p>{t("sharedEnds")}</p>
      </div>
      {projects.map((project, index) => (
        <ProjectEntry
          key={project.id}
          project={project}
          next={projects[(index + 1) % projects.length]}
          place={index === 0 ? "first" : index === projects.length - 1 ? "last" : "middle"}
        />
      ))}
    </section>
  );
}
