import { capabilities } from "../data/capabilities";
import { experience } from "../data/experience";
import { recruiter } from "../data/recruiter";
import { skills } from "../data/skills";
import type { Localized } from "../data/types";
import { getCapabilitiesOf } from "./capabilities";
import { findCaseStudy } from "./caseStudies";

/** Every job, told by the first capability it proves, or by its main highlight. */
export const recruiterJobs = experience.map((job) => {
  const proof = getCapabilitiesOf(job.id)[0]?.proofs.find(({ place }) => place === job.id);
  const fact: Localized = proof?.fact ?? job.highlights[0];
  return { job, fact };
});

/** The projects with the role of José, in the words of their case studies. */
export const recruiterProjects = recruiter.projects.map(({ id, summary }) => {
  const found = findCaseStudy(id);
  const role = found?.study.facts.find(({ term }) => term.en === "My role");
  if (!found || !role) throw new Error(`No case study, or no role in it, for: ${id}`);
  return { project: found.project, summary, role: role.text };
});

export const recruiterCapabilities = recruiter.capabilities.map((id) => {
  const capability = capabilities.find((candidate) => candidate.id === id);
  if (!capability) throw new Error(`Unknown capability in data/recruiter.ts: ${id}`);
  return capability;
});

/** The chosen technologies, under the group they have in `skills.ts`. */
export const recruiterTechnologies = skills
  .map(({ id, title, items }) => ({
    id,
    title,
    names: recruiter.technologies.filter((name) => items.some((item) => item.name === name)),
  }))
  .filter(({ names }) => names.length > 0);
