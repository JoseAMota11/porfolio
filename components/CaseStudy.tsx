import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { findCaseStudy } from "../lib/caseStudies";
import { CaseBlock } from "./CaseBlock";
import { CaseNext } from "./CaseNext";
import { CaseOpening } from "./CaseOpening";

export async function CaseStudy({ projectId }: { projectId: string }) {
  const found = findCaseStudy(projectId);
  if (!found) notFound();

  const { study, project, next } = found;
  const [locale, t] = await Promise.all([getLocale(), getTranslations("caseStudy")]);
  const source = `${project.repoUrl}/blob/${study.commit}`;

  return (
    <>
      <article>
        <CaseOpening study={study} project={project} />
        <div className="case-body page-width">
          <nav aria-labelledby="case-index-title" className="case-index">
            <h2 id="case-index-title">{t("contents")}</h2>
            <ol>
              {study.sections.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`}>{label[locale]}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div>
            {study.sections.map(({ id, title, surface, blocks }) => (
              <section
                key={id}
                id={id}
                aria-labelledby={`${id}-title`}
                data-surface={surface}
                className="case-section"
              >
                <h2 id={`${id}-title`}>{title[locale]}</h2>
                {blocks.map((block, index) => (
                  <CaseBlock key={index} block={block} source={source} />
                ))}
              </section>
            ))}
          </div>
        </div>
      </article>
      <CaseNext project={project} next={next} />
    </>
  );
}
