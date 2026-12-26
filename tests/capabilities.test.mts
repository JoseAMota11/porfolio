import assert from "node:assert/strict";
import { test } from "node:test";
import { capabilities } from "../data/capabilities";
import { chain, chainArms, chainNumbers, withoutTile } from "../data/capabilityChain";
import { caseStudies } from "../data/caseStudies";
import { certifications } from "../data/certifications";
import { metrics } from "../data/metrics";
import { projects } from "../data/projects";
import { skills } from "../data/skills";
import {
  getCapabilitiesOf,
  getTechnologiesOf,
  isBackedBy,
  technologies,
} from "../lib/capabilities";
import { layChain } from "../lib/capabilityChain";
import { findPlace, places } from "../lib/places";

const isUnique = (values: readonly string[]) => new Set(values).size === values.length;
const findTechnology = (name: string) => technologies.find((technology) => technology.name === name);

test("the 42 technologies are there, in five groups, and their evidence exists", () => {
  assert.deepEqual(
    skills.map(({ id, items }) => [id, items.length]),
    [["frontend", 15], ["backend", 13], ["tools", 6], ["testing", 3], ["ai", 5]],
  );
  assert.ok(isUnique(technologies.map(({ name }) => name)));
  for (const { name, evidence = {} } of technologies) {
    const used = [...(evidence.places ?? []), ...(evidence.environment ?? []).map(({ place }) => place)];
    used.forEach(findPlace);
    assert.ok(isUnique(used), `${name} repeats a place`);
    for (const id of evidence.certificates ?? []) {
      assert.ok(certifications.some((certificate) => certificate.id === id), `${name}: ${id}`);
    }
  }
});

test("only five technologies have no evidence to link", () => {
  assert.deepEqual(
    technologies.filter(({ evidence }) => !evidence).map(({ name }) => name),
    ["Bootstrap", "Cursor", "GitHub Copilot", "OpenCode", "Codex"],
  );
});

test("a project has one place for each version, and only ReadStack has two", () => {
  assert.equal(places.length, 10);
  assert.ok(isUnique(places.map(({ id }) => id)));
  assert.deepEqual(
    places.filter(({ kind }) => kind === "project").map(({ id, contribution }) => [id, contribution]),
    [
      ["forma", "ai"],
      ["readstack-2024", "own"],
      ["readstack-2026", "ai"],
      ["devengo", "ai"],
      ["verificamente", "ai"],
    ],
  );
  for (const { id, versions } of projects) {
    assert.ok(versions.length === 1 || versions.every(({ year }) => year), `${id} needs its years`);
  }
});

// What José confirmed on 2026-12-26.
test("K3D ran Node.js, but it is not evidence of it", () => {
  assert.ok(!isBackedBy("Node.js", "k3d"));
  assert.ok(findTechnology("Node.js")?.evidence?.environment?.some(({ place }) => place === "k3d"));
  assert.ok(isBackedBy("Node.js", "cyberwarrior"));
  assert.ok(isBackedBy("Node.js", "readstack-2024"));
  for (const name of ["Java", "Angular"]) assert.ok(isBackedBy(name, "cevaldom"), name);
});

test("the testing tools belong to projects with code written by AI assistants", () => {
  for (const { name, evidence } of skills.find(({ id }) => id === "testing")!.items) {
    assert.deepEqual(evidence, { places: ["devengo", "verificamente"] }, name);
    for (const id of evidence!.places!) assert.equal(findPlace(id).contribution, "ai");
  }
});

test("the Google AI certificate backs one capability, and no technology", () => {
  const id = certifications.find(({ title }) => title === "Google AI Professional Certificate")!.id;
  assert.deepEqual(
    capabilities.filter(({ certificates }) => certificates?.includes(id)).map((one) => one.id),
    ["direction"],
  );
  assert.ok(!technologies.some(({ evidence }) => evidence?.certificates?.includes(id)));
});

test("each capability has facts, technologies and certificates that exist", () => {
  assert.equal(capabilities.length, 6);
  assert.ok(isUnique(capabilities.map(({ id }) => id)));
  for (const capability of capabilities) {
    const used = capability.proofs.map(({ place }) => place);
    assert.ok(isUnique(used), `${capability.id} repeats a place`);
    for (const name of capability.technologies) {
      assert.ok(used.some((place) => isBackedBy(name, place)), `${capability.id}: ${name}`);
    }
    for (const id of capability.certificates ?? []) {
      assert.ok(certifications.some((certificate) => certificate.id === id), id);
    }
    for (const { place, section, metric } of capability.proofs) {
      const { source, kind } = findPlace(place);
      const study = caseStudies.find(({ projectId }) => projectId === source);
      assert.equal(Boolean(section), kind === "project", `${capability.id}, ${place}: section`);
      if (section) assert.ok(study?.sections.some(({ id }) => id === section), `${source}#${section}`);
      if (metric) assert.equal(metrics[metric].projectId, source, metric);
    }
  }
});

test("code written by AI assistants never proves that José writes code", () => {
  const byHand = capabilities.filter(({ id }) => !["quality", "direction"].includes(id));
  assert.equal(byHand.length, 4);
  for (const { id, proofs } of byHand) {
    for (const { place } of proofs) assert.notEqual(findPlace(place).contribution, "ai", id);
  }
});

test("every job and project proves something and has technologies", () => {
  for (const { id } of places) {
    assert.ok(getCapabilitiesOf(id).length > 0, id);
    assert.ok(getTechnologiesOf(id).length > 0, id);
  }
});

test("the chain fits, and no tile says something untrue", () => {
  const { tiles, numbers, length } = layChain();
  assert.equal(length, 13);
  assert.deepEqual(tiles.map(({ at }) => at), [0, 1, 3, 5, 7, 8, 10, 12]);
  assert.deepEqual(
    numbers.map(({ pips, at, size }) => [pips, at, size]),
    [[1, 0, 2], [2, 2, 2], [3, 4, 2], [4, 6, 3], [5, 9, 2], [6, 11, 2]],
  );
});

test("each capability has a number, and each place a tile or a reason not to", () => {
  assert.deepEqual(Object.values(chainNumbers).sort(), capabilities.map(({ id }) => id).sort());
  const drawn = [...chain, ...chainArms].map(({ place }) => place);
  assert.ok(isUnique([...drawn, ...withoutTile]));
  assert.deepEqual(
    [...drawn, ...withoutTile].sort(),
    places.map(({ id }) => id).sort(),
    "add the place to data/capabilityChain.ts: a tile, or `withoutTile`",
  );
});

test("a tile shows all that its place proves, except ReadStack 2024, that proves three", () => {
  const hidden = [...chain, ...chainArms].flatMap(({ place, ends }) =>
    getCapabilitiesOf(place)
      .filter(({ id }) => !ends.some((end) => chainNumbers[end] === id))
      .map(({ id }) => [place, id]),
  );
  assert.deepEqual(hidden, [["readstack-2024", "interfaces"]]);
});

test("a measured figure never goes with a version that was not the measured one", () => {
  // The metrics were measured in the code of today. In ReadStack, that is the one of 2026.
  for (const { proofs } of capabilities) {
    for (const { place, metric } of proofs) {
      assert.ok(!metric || findPlace(place).contribution !== "own", `${place}: ${metric}`);
    }
  }
});

test("the chain says what is wrong instead of breaking", () => {
  const [first, second, ...rest] = chain;
  assert.throws(() => layChain({ chain: [], chainArms: [] }), /has no tiles/);
  assert.throws(() => layChain({ chainNumbers: {} }), /does not prove/);
  assert.throws(() => layChain({ chain: [first], chainArms: [] }), /No tile .* has the 2/);
  assert.throws(() => layChain({ chain: [second, first, ...rest] }), /does not touch the tile/);
  assert.throws(
    () => layChain({ chain: chain.slice(0, -1) }),
    /does not touch the last double/,
  );
  assert.throws(
    () => layChain({ chain: [{ place: "k3d", ends: [1, 1] }, second, ...rest] }),
    /k3d has a 1 that it does not prove/,
  );
});
