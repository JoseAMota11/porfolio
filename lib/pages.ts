import { caseStudies } from "../data/caseStudies";
import { experiments } from "../data/experiments";
import { notes } from "../data/notes";

/** Address of a case study, after the locale. */
export const caseStudyPath = (projectId: string) => `/projects/${projectId}` as const;

export const recruiterPath = "/recruiter";

/** The entrance to how the site is made. The rest of the pages about it hang from here. */
export const behindPath = "/behind";

/** Engineering in numbers: every measured figure has its anchor on this page. */
export const metricsPath = `${behindPath}/numbers` as const;

export const experimentPath = (id: string) => `${behindPath}/lab/${id}` as const;

export const notePath = (id: string) => `${behindPath}/notes/${id}` as const;

// Pages of each locale, as the path after it. The sitemap lists them.
export const pagePaths = [
  "",
  "/certifications",
  behindPath,
  metricsPath,
  ...experiments.map(({ id }) => experimentPath(id)),
  ...notes.map(({ id }) => notePath(id)),
  recruiterPath,
  ...caseStudies.map(({ projectId }) => caseStudyPath(projectId)),
] as const;
