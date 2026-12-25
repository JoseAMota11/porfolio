import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { areas, certifications, leadCertificationId } from "../data/certifications";
import { experience } from "../data/experience";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { skills } from "../data/skills";

const isUnique = (values: string[]) => new Set(values).size === values.length;
const isPublished = (path: string) => existsSync(new URL(`../public${path}`, import.meta.url));

test("the four projects are there and close the chain", () => {
  assert.deepEqual(
    projects.map(({ id }) => id),
    ["forma", "readstack", "devengo", "verificamente"],
  );
  projects.forEach(({ id, tile }, index) => {
    const next = projects[(index + 1) % projects.length];
    assert.equal(tile[1], next.tile[0], `${id} does not touch ${next.id}`);
  });
});

test("every address of a project uses https", () => {
  for (const { websiteUrl, repoUrl, demoNote } of projects) {
    for (const url of [websiteUrl, repoUrl, demoNote?.link?.url ?? repoUrl]) {
      assert.equal(new URL(url).protocol, "https:");
    }
  }
});

test("the catalog keeps its 39 certificates, each with its image", () => {
  assert.equal(certifications.length, 39);
  assert.ok(isUnique(certifications.map(({ id }) => id)));
  for (const { id, area, image } of certifications) {
    assert.ok(area in areas, `${id} has an unknown area`);
    assert.ok(isPublished(image), `${id} has no image`);
  }
});

test("no area filter is empty", () => {
  for (const area of Object.keys(areas)) {
    assert.ok(certifications.some((certificate) => certificate.area === area), area);
  }
});

test("six certificates are featured, the lead among them", () => {
  const featured = certifications.filter((certificate) => certificate.featured);
  assert.equal(featured.length, 6);
  assert.ok(featured.some(({ id }) => id === leadCertificationId));
});

test("the 37 skills are there, and their evidence exists", () => {
  const items = skills.flatMap((group) => group.items);
  assert.equal(items.length, 37);
  assert.ok(isUnique(items.map(({ name }) => name)));
  assert.equal(items.filter(({ evidence }) => evidence).length, 31);

  const known = {
    projects: projects.map(({ id }) => id),
    jobs: experience.map(({ id }) => id),
    certificates: certifications.map(({ id }) => id),
  };
  for (const { name, evidence = {} } of items) {
    for (const kind of ["projects", "jobs", "certificates"] as const) {
      for (const id of evidence[kind] ?? []) {
        assert.ok(known[kind].includes(id), `${name}: unknown evidence ${id}`);
      }
    }
  }
});

test("jobs go from the newest to the oldest, and their pips are their years", () => {
  assert.equal(experience.length, 5);
  experience.forEach(({ id, start, end, tile }, index) => {
    assert.deepEqual(tile, [Number(end?.[3]), Number(start[3])], id);
    if (index > 0) assert.ok(start <= experience[index - 1].start, id);
  });
});

for (const locale of ["en", "es"] as const) {
  test(`key phrases are part of their text (${locale})`, () => {
    for (const { id, highlights } of experience) {
      for (const highlight of highlights) {
        assert.ok(highlight[locale].includes(highlight.keyPhrase?.[locale] ?? ""), id);
      }
    }
    assert.ok(profile.tagline[locale].includes(profile.taglineKeyPhrase[locale]));
  });

  test(`the description fits in a search result, in the words of the tagline, and the CV exists (${locale})`, () => {
    const description = profile.description[locale];
    assert.ok(description.length <= 160);
    assert.ok(profile.tagline[locale].startsWith(description.replace(/\.$/, "")));
    assert.ok(isPublished(profile.cv[locale]));
  });
}
