import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import type { Project } from "../data/types";
import { ExternalLink } from "./ExternalLink";

function getHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export async function ProjectCard({ project }: { project: Project }) {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("projects"),
  ]);

  const title = project.name[locale] || "TODO: project name";
  const hostname = project.websiteUrl ? getHostname(project.websiteUrl) : "";

  return (
    <article className="tactile-card group flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between gap-3 border-b-2 border-border bg-surface-elevated px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        </div>
        {hostname && (
          <span className="truncate rounded-md border border-border bg-background px-2.5 py-0.5 text-xs text-muted">
            {hostname}
          </span>
        )}
      </div>

      {project.image && (
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-border bg-background">
          <Image
            src={project.image}
            alt={t("previewAlt", { name: title })}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold tracking-tight text-foreground">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {project.description[locale] || "TODO: project description"}
        </p>

        <div className="mt-6">
          <p className="sr-only">{t("stackLabel")}</p>
          {project.stack.length > 0 ? (
            <ul
              className="flex flex-wrap gap-2"
              aria-label={t("stackLabel")}
            >
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="tactile-chip rounded-lg px-2.5 py-1 text-xs font-medium text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3">TODO: project stack</p>
          )}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {project.websiteUrl && (
            <ExternalLink
              href={project.websiteUrl}
              className="tactile-btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold"
            >
              <span>{t("viewDemo")}</span>
              <span aria-hidden="true">↗</span>
            </ExternalLink>
          )}
          {project.repoUrl && (
            <ExternalLink
              href={project.repoUrl}
              className="tactile-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
            >
              <span>{t("viewRepo")}</span>
              <span aria-hidden="true">↗</span>
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}
