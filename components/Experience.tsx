import { getTranslations } from "next-intl/server";
import { experience } from "../data/experience";
import { JobEntry } from "./JobEntry";

export async function Experience() {
  const t = await getTranslations("experience");
  // The chain turns where two tiles in a row show different years.
  const corner = experience.findIndex(
    (job, index) => index > 0 && job.tile[0] !== experience[index - 1].tile[1],
  );

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="experience page-width"
    >
      <div className="section-intro">
        <h2 id="experience-title">{t("title")}</h2>
        <p>{t("pipsAreYears")}</p>
      </div>
      <ol className="jobs">
        {experience.map((job, index) => (
          <JobEntry
            key={job.id}
            job={job}
            row={index + 1}
            isPastCorner={corner !== -1 && index >= corner}
          />
        ))}
      </ol>
    </section>
  );
}
