import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { method, siteRules } from "../data/behind";
import { experiments } from "../data/experiments";
import { nextMove } from "../data/nextMove";
import { notes } from "../data/notes";
import { profile } from "../data/profile";
import type { Localized } from "../data/types";
import { getCodeUrl, getFileName, getFileNames } from "../lib/code";
import { experimentPath, notePath, pagePaths } from "../lib/pages";
import en from "../messages/en.json" with { type: "json" };
import es from "../messages/es.json" with { type: "json" };

const root = new URL("../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");
const findNumbers = (text: string) => (text.match(/\d[\d.,]*\d|\d/g) ?? []).sort();

function assertTexts(texts: readonly Localized[], name: string) {
  for (const text of texts) {
    for (const value of [text.en, text.es]) {
      assert.notEqual(value.trim(), "", name);
      assert.doesNotMatch(value, /TODO/, name);
    }
    assert.deepEqual(findNumbers(text.en), findNumbers(text.es), `${name}: ${text.en}`);
  }
}

const pages = [
  ...experiments.map((experiment) => ({ ...experiment, folder: "lab", path: experimentPath(experiment.id) })),
  ...notes.map((note) => ({ ...note, folder: "notes", path: notePath(note.id) })),
];

test("an experiment and a note say the same in both languages", () => {
  for (const { id, title, question, lead, description, how, method: details, limits } of experiments) {
    const own = details ? [details.title, ...details.text] : [];
    assertTexts([title, question, lead, description, ...how, ...own, ...limits], id);
  }
  for (const { id, title, summary, description, idea, problem, decision, excerpt, cost } of notes) {
    assertTexts([title, summary, description, idea, ...problem, ...decision, excerpt.text, ...cost], id);
  }
});

for (const { id, folder, path, description, code } of pages) {
  test(`${path}: has its page, its description fits, and its files exist`, () => {
    assert.match(id, /^[a-z]+(-[a-z]+)*$/);
    assert.ok((pagePaths as readonly string[]).includes(path));
    for (const text of [description.en, description.es]) assert.ok(text.length <= 160, text);

    // The folder is the address, and the page has to name the same id, for its text and its metadata.
    const page = read(`app/[locale]/behind/${folder}/${id}/page.tsx`);
    assert.equal(page.match(new RegExp(`"${id}"`, "g"))?.length, 2);

    assert.equal(new Set(code).size, code.length);
    for (const file of code) assert.ok(existsSync(new URL(file, root)), file);
  });
}

test("no folder is left without its experiment or note", () => {
  const list = (folder: string) => readdirSync(new URL(`app/[locale]/behind/${folder}/`, root)).sort();
  assert.deepEqual(list("lab"), experiments.map(({ id }) => id as string).sort());
  assert.deepEqual(list("notes"), notes.map(({ id }) => id).sort());
});

test("the code of a note is still in its file, exactly", () => {
  for (const { id, excerpt, code, writtenOn } of notes) {
    assert.ok(read(excerpt.file).includes(excerpt.code), `${id}: ${excerpt.file}`);
    assert.ok((code as readonly string[]).includes(excerpt.file), id);
    assert.match(writtenOn, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("the rules of the site and its method are complete", () => {
  assertTexts(siteRules.map(({ when }) => when), "siteRules");
  for (const { file } of siteRules) assert.ok(existsSync(new URL(file, root)), file);
  const { idea, order, steps, examples, own } = method;
  assertTexts([idea, order, own, ...examples, ...steps.flatMap(({ name, text }) => [name, text])], "method");
});

test("the next move has its two ends", () => {
  assert.equal(nextMove.length, 2);
  assertTexts(nextMove.flatMap(({ name, text }) => [name, text]), "nextMove");
});

test("a link to the code goes to the published version", () => {
  assert.equal(
    getCodeUrl("app/[locale]/page.tsx"),
    "https://github.com/JoseAMota11/porfolio/blob/v2.1.1/app/%5Blocale%5D/page.tsx",
  );
  assert.equal(getFileName("lib/lab/games.ts"), "games.ts");
  assert.deepEqual(getFileNames(["src/content/cases.ts", "src/lib/cases.ts", "src/lib/sources.ts"]), [
    "content/cases.ts",
    "lib/cases.ts",
    "sources.ts",
  ]);
});

test("the names of the sections and the titles fit in a search result", () => {
  for (const { metadata } of [en, es]) assert.ok(metadata.behindDescription.length <= 160);
});

test("About says once who writes the code, and that phrase is the link to the method", () => {
  for (const [locale, { about }] of [["en", en], ["es", es]] as const) {
    const found = profile.principles.filter(({ text }) => text[locale].includes(about.assistants));
    assert.equal(found.length, 1, locale);
  }
});
