import { caseStudies } from "../data/caseStudies";
import { projects } from "../data/projects";

/** The case with its project, and the project whose tile touches it. */
export function findCaseStudy(projectId: string) {
  const study = caseStudies.find((candidate) => candidate.projectId === projectId);
  const index = projects.findIndex(({ id }) => id === projectId);
  if (!study || index === -1) return null;

  return { study, project: projects[index], next: projects[(index + 1) % projects.length] };
}

export const hasCaseStudy = (projectId: string) =>
  caseStudies.some((study) => study.projectId === projectId);
