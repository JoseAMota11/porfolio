import assert from "node:assert/strict";
import { test } from "node:test";
import { capabilities } from "../data/capabilities";
import { experience } from "../data/experience";
import { projects } from "../data/projects";
import { recruiter } from "../data/recruiter";
import { isBackedBy } from "../lib/capabilities";
import { places } from "../lib/places";
import {
  recruiterCapabilities,
  recruiterJobs,
  recruiterProjects,
  recruiterTechnologies,
} from "../lib/recruiter";

const languages = ["en", "es"] as const;

test("every job is there, in order, with an approved fact", () => {
  assert.deepEqual(
    recruiterJobs.map(({ job }) => job.id),
    experience.map(({ id }) => id),
  );
  const facts = capabilities.flatMap(({ proofs }) => proofs);
  for (const { job, fact } of recruiterJobs) {
    assert.ok(facts.some((proof) => proof.place === job.id && proof.fact === fact), job.id);
  }
});

test("the four projects are there, once, in the words of their description", () => {
  assert.deepEqual(
    recruiterProjects.map(({ project }) => project.id).sort(),
    projects.map(({ id }) => id).sort(),
  );
  for (const { project, summary } of recruiterProjects) {
    for (const locale of languages) {
      const opening = summary[locale].replace(/\.$/, "");
      assert.ok(project.description[locale].startsWith(opening), `${project.id} (${locale})`);
    }
  }
});

test("a project made with AI assistants says so", () => {
  for (const { project, role } of recruiterProjects) {
    if (!project.versions.some(({ by }) => by === "ai")) continue;
    assert.match(role.en, /AI assistants/, project.id);
    assert.match(role.es, /asistentes de IA/, project.id);
  }
});

test("every chosen technology is backed by code that José wrote", () => {
  const written = places.filter(({ contribution }) => contribution !== "ai");
  for (const name of recruiter.technologies) {
    assert.ok(written.some(({ id }) => isBackedBy(name, id)), name);
  }
});

test("no technology is lost or repeated in its groups", () => {
  const shown = recruiterTechnologies.flatMap(({ names }) => names);
  assert.deepEqual([...shown].sort(), [...recruiter.technologies].sort());
});

test("the frontend goes first", () => {
  assert.equal(recruiterCapabilities[0].id, "interfaces");
  assert.equal(recruiterTechnologies[0].id, "frontend");
});
