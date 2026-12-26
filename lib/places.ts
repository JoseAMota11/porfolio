import { experience } from "../data/experience";
import { projects } from "../data/projects";
import type { Contribution } from "../data/types";

/** Where José did something: a job, or a version of a project. */
export type Place = {
  // The id of the job or project. With several versions, it ends in the year.
  id: string;
  // The job or project itself, which is also its anchor on the home page.
  source: string;
  kind: "job" | "project";
  name: string;
  contribution: Contribution;
};

export const places: readonly Place[] = [
  ...experience.map(({ id, company, kind }): Place => ({
    id,
    source: id,
    kind: "job",
    name: company,
    contribution: kind,
  })),
  ...projects.flatMap(({ id, shortName, versions }) =>
    versions.map(({ by, year }): Place => ({
      id: versions.length > 1 ? `${id}-${year}` : id,
      source: id,
      kind: "project",
      name: versions.length > 1 ? `${shortName}, ${year}` : shortName,
      contribution: by,
    })),
  ),
];

/** A wrong id in `data/` breaks the build instead of hiding evidence. */
export function findPlace(id: string) {
  const place = places.find((candidate) => candidate.id === id);
  if (!place) throw new Error(`Unknown place in data/: ${id}`);
  return place;
}
