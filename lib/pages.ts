import { caseStudies } from "../data/caseStudies";

/** Address of a case study, after the locale. */
export const caseStudyPath = (projectId: string) => `/projects/${projectId}` as const;

export const recruiterPath = "/recruiter";

// Pages of each locale, as the path after it. The sitemap lists them.
export const pagePaths = [
  "",
  "/certifications",
  "/behind",
  recruiterPath,
  ...caseStudies.map(({ projectId }) => caseStudyPath(projectId)),
] as const;
