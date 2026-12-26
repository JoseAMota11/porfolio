import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { caseStudies } from "../data/caseStudies";
import { capChange, centSteps, salarySlip } from "../data/cases/devengo";
import { fullBody, muscleSets, squat } from "../data/cases/forma";
import { back, front } from "../data/cases/formaBody";
import { bookRequests } from "../data/cases/readstack";
import { messageClaims } from "../data/cases/verificamente";
import { projects } from "../data/projects";
import type { CaseBlock, CaseShot } from "../data/types";
import { findCaseStudy, hasCaseStudy } from "../lib/caseStudies";
import { getPageMetadata } from "../lib/metadata";
import { formatPesos } from "../lib/money";
import { caseStudyPath, pagePaths } from "../lib/pages";

const isUnique = (values: string[]) => new Set(values).size === values.length;
const isPublished = (path: string) => existsSync(new URL(`../public${path}`, import.meta.url));
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

/** Every text of a case, with the path to it. */
function findTexts(value: unknown, path = ""): { path: string; en: unknown; es: unknown }[] {
  if (typeof value !== "object" || value === null) return [];
  if ("en" in value && "es" in value) return [{ path, en: value.en, es: value.es }];
  return Object.entries(value).flatMap(([key, child]) => findTexts(child, `${path}/${key}`));
}

const evidenceOf = (block: CaseBlock) => {
  if (block.kind === "text") return block.evidence ?? [];
  if (block.kind === "points") return block.points.flatMap(({ evidence }) => evidence ?? []);
  return [];
};

test("each case belongs to one project, and only published cases have a page", () => {
  assert.ok(isUnique(caseStudies.map(({ projectId }) => projectId)));
  for (const { projectId } of caseStudies) {
    assert.ok(projects.some(({ id }) => id === projectId), projectId);
  }
  for (const { id } of projects) {
    assert.equal((pagePaths as readonly string[]).includes(caseStudyPath(id)), hasCaseStudy(id), id);
    assert.equal(findCaseStudy(id) !== null, hasCaseStudy(id), id);
  }
  assert.equal(findCaseStudy("unknown"), null);
});

for (const study of caseStudies) {
  const { projectId, sections } = study;
  const blocks = sections.flatMap((section) => section.blocks);

  test(`${projectId}: every text is in both languages`, () => {
    for (const { path, en, es } of findTexts(study)) {
      for (const text of [en, es]) {
        assert.ok(typeof text === "string" && text.trim() !== "", path);
        assert.doesNotMatch(text, /TODO/, path);
      }
    }
  });

  test(`${projectId}: figures are the same in both languages`, () => {
    const figures = (text: unknown) => (String(text).match(/\d[\d.,]*\d|\d/g) ?? []).sort();
    for (const { path, en, es } of findTexts(study)) {
      assert.deepEqual(figures(en), figures(es), path);
    }
  });

  test(`${projectId}: the description fits in a search result`, () => {
    assert.ok(study.description.en.length <= 160);
    assert.ok(study.description.es.length <= 160);
  });

  test(`${projectId}: every section has its own anchor and says something`, () => {
    assert.ok(isUnique(sections.map(({ id }) => id)));
    for (const { id, blocks: own } of sections) {
      assert.match(id, /^[a-z]+(-[a-z]+)*$/);
      assert.ok(own.length > 0, id);
    }
  });

  test(`${projectId}: the evidence is read at a fixed version`, () => {
    assert.match(study.commit, /^[0-9a-f]{40}$/);
    assert.match(study.commitDate, /^\d{4}-\d{2}-\d{2}$/);

    const paths = blocks.flatMap(evidenceOf);
    assert.ok(paths.length > 0);
    for (const path of paths) assert.match(path, /^[\w.[\]()-]+(\/[\w.[\]()-]+)*$/, path);
  });

  test(`${projectId}: its captures are published`, () => {
    const shots: CaseShot[] = [study.shot];
    for (const block of blocks) if (block.kind === "shot") shots.push(block.shot);
    for (const { image, phoneImage } of shots) {
      assert.ok(isPublished(image), image);
      assert.ok(isPublished(phoneImage), phoneImage);
    }
  });

  test(`${projectId}: shares its own image`, () => {
    const path = caseStudyPath(projectId);
    const texts = { title: "Title", description: "Text", siteName: "Name", imageAlt: "Alt" };
    const { openGraph, twitter } = getPageMetadata({
      locale: "es",
      path,
      hasOwnImage: true,
      ...texts,
    });
    for (const images of [openGraph?.images, twitter?.images]) {
      assert.ok(Array.isArray(images));
      assert.equal((images[0] as { url: string }).url, `/es${path}/opengraph-image/og`);
    }
  });
}

test("devengo: the pay slip adds up to the cent", () => {
  const { gross, contributions, taxBase, tax, net } = salarySlip;
  assert.equal(gross.cents - sum(contributions.map(({ cents }) => cents)), taxBase.cents);
  assert.equal(taxBase.cents - tax.cents, net.cents);
});

test("devengo: the new cap lowers the net", () => {
  assert.equal(capChange.before.net - capChange.after.net, 352_99);
});

test("devengo: the net falls once, by nine cents", () => {
  const drops = centSteps.nets
    .map((net, index) => net - (centSteps.nets[index - 1] ?? net))
    .filter((change) => change < 0);
  assert.deepEqual(drops, [-9]);
});

test("readstack: another account gets the same answer as for a missing book", () => {
  for (const { action, owner, other, missing } of bookRequests) {
    assert.equal(other, missing, action.en);
    assert.ok(owner >= 200 && owner < 300, action.en);
    assert.ok(other >= 400 && other < 500, action.en);
  }
});

test("forma: the sets of the routine add up as the case says", () => {
  assert.deepEqual(
    Object.fromEntries(muscleSets.map(({ id, sets }) => [id, sets])),
    {
      abs: 5, quads: 4, glutes: 4, chest: 4, triceps: 3.5, "mid-back": 3, "rear-delts": 3,
      lats: 3, obliques: 3, "lower-back": 2, hamstrings: 2, "front-delts": 2, traps: 1.5, biceps: 1.5,
    },
  );
  // The title of the section and its text name these three.
  assert.equal(fullBody.length, 4);
  assert.equal(muscleSets.length, 14);
  assert.ok(muscleSets[0].id === "abs" && muscleSets[0].sets > muscleSets[1].sets);
});

test("forma: every muscle of the routine is on the body", () => {
  const drawn = new Set([...front, ...back].map(({ id }) => id));
  for (const { id } of muscleSets) assert.ok(drawn.has(id), id);
});

test("forma: the feet stay on the floor and the depth is part of the movement", () => {
  assert.deepEqual(squat.top.ankle, squat.bottom.ankle);
  for (const { name, depth } of squat.instants) assert.ok(depth >= 0 && depth <= 1, name.en);
});

test("verificamente: the word that decides is once in each claim", () => {
  for (const { text, word } of messageClaims) {
    for (const locale of ["en", "es"] as const) {
      assert.equal(text[locale].split(word[locale]).length, 2, text[locale]);
    }
  }
});

test("amounts keep their two decimals", () => {
  assert.equal(formatPesos(45_191_00), "RD$45,191.00");
  assert.equal(formatPesos(65_612_26), "RD$65,612.26");
});

test("every published case has its page and its image, and nothing else has", () => {
  const folder = new URL("../app/[locale]/projects/", import.meta.url);
  assert.deepEqual(readdirSync(folder).sort(), caseStudies.map(({ projectId }) => projectId).sort());
  for (const { projectId } of caseStudies) {
    for (const file of ["page.tsx", "opengraph-image.tsx"]) {
      // Each file names its case, so a copied one can't show another.
      const code = readFileSync(new URL(`${projectId}/${file}`, folder), "utf8");
      const named = projects.filter(({ id }) => code.includes(`"${id}"`)).map(({ id }) => id);
      assert.deepEqual(named, [projectId], `${projectId}/${file}`);
    }
  }
});
