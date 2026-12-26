import { getLocale, getTranslations } from "next-intl/server";
import { certifications } from "../data/certifications";
import { profile } from "../data/profile";
import { caseStudyPath } from "../lib/pages";
import {
  recruiterCapabilities,
  recruiterJobs,
  recruiterProjects,
  recruiterTechnologies,
} from "../lib/recruiter";
import { siteUrl } from "../lib/site";
import { JobDates } from "./JobDates";
import { KeyPhrase } from "./KeyPhrase";
import { PrintAddress } from "./PrintAddress";
import { RecruiterContact } from "./RecruiterContact";
import { RecruiterSection } from "./RecruiterSection";
import { UnbrokenHyphens } from "./UnbrokenHyphens";

/** One sheet of paper with what a recruiter looks for. The same sheet is the one printed. */
export async function Recruiter() {
  const [locale, t, tHero, tAbout, tExperience, tProjects, tSkills, tCertifications] =
    await Promise.all([
      getLocale(),
      getTranslations("recruiter"),
      getTranslations("hero"),
      getTranslations("about"),
      getTranslations("experience"),
      getTranslations("projects"),
      getTranslations("skills"),
      getTranslations("certifications"),
    ]);
  const { education, languages } = profile;
  const home = `/${locale}`;

  return (
    <div className="recruiter page-width">
      <a href={home} className="recruiter-back">
        {t("backHome")}
      </a>

      <header className="recruiter-opening">
        <h1>{profile.name}</h1>
        <p className="recruiter-role">{profile.title[locale]}</p>
        <p className="recruiter-lead">
          <KeyPhrase text={profile.tagline[locale]} phrase={profile.taglineKeyPhrase[locale]} />
        </p>
      </header>

      <RecruiterContact />

      <div className="recruiter-body">
        <dl className="recruiter-facts">
          <div>
            <dt>{t("yearsLabel")}</dt>
            <dd>{t("years", { years: profile.yearsOfExperience })}</dd>
          </div>
          <div>
            <dt>{t("statusLabel")}</dt>
            <dd>{tHero("availability")}</dd>
          </div>
          <div>
            <dt>{tAbout("languagesTitle")}</dt>
            {languages.map(({ name, level }) => (
              <dd key={name.en}>
                {name[locale]}: {level[locale]}
              </dd>
            ))}
          </div>
        </dl>

        <RecruiterSection
          id="experience"
          title={tExperience("title")}
          more={{ href: `${home}#experience`, label: t("fullExperience") }}
        >
          <ol className="recruiter-jobs">
            {recruiterJobs.map(({ job, fact }) => (
              <li key={job.id}>
                <h3>{job.company}</h3>
                <p className="recruiter-position">
                  <UnbrokenHyphens>{job.role[locale]}</UnbrokenHyphens>
                </p>
                <p className="recruiter-dates">
                  <JobDates job={job} />
                </p>
                <p className="recruiter-text">{fact[locale]}</p>
              </li>
            ))}
          </ol>
        </RecruiterSection>

        <RecruiterSection id="projects" title={tProjects("title")}>
          <ul className="recruiter-projects">
            {recruiterProjects.map(({ project, summary, role }) => {
              const path = `${home}${caseStudyPath(project.id)}`;
              return (
                <li key={project.id}>
                  <h3>{project.shortName}</h3>
                  <div className="recruiter-about">
                    <p className="recruiter-text">{summary[locale]}</p>
                    <p className="recruiter-position">{role[locale]}.</p>
                  </div>
                  <a href={path} className="recruiter-case">
                    <span>{tProjects("viewCase")}</span>
                    <span className="sr-only">: {project.shortName}</span>
                    <PrintAddress url={new URL(path, siteUrl).toString()} />
                  </a>
                </li>
              );
            })}
          </ul>
        </RecruiterSection>

        <RecruiterSection
          id="skills"
          title={tSkills("title")}
          more={{ href: `${home}#skills`, label: t("evidence") }}
        >
          <dl className="recruiter-capabilities">
            {recruiterCapabilities.map(({ id, name, statement }) => (
              <div key={id}>
                <dt>{name[locale]}</dt>
                <dd>{statement[locale]}</dd>
              </div>
            ))}
          </dl>
          <h3 className="recruiter-subtitle">{tSkills("technologies")}</h3>
          <dl className="recruiter-technologies">
            {recruiterTechnologies.map(({ id, title, names }) => (
              <div key={id}>
                <dt>{title[locale]}</dt>
                <dd>{names.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </RecruiterSection>

        <RecruiterSection
          id="education"
          title={tAbout("educationTitle")}
          more={{
            href: `${home}/certifications`,
            label: tCertifications("viewAll", { count: certifications.length }),
          }}
        >
          <p className="recruiter-degree">
            <strong>{education.degree[locale]}</strong>
            <span>{education.institution}</span>
            <span>
              <time dateTime={education.start}>{education.start}</time>
              {" – "}
              <time dateTime={education.end}>{education.end}</time>
            </span>
          </p>
        </RecruiterSection>
      </div>
    </div>
  );
}
