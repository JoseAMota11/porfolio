import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { experiments, referenceSample } from "../data/experiments";
import { deals } from "../data/table";
import { startGame, tilesLeft, VISITOR } from "../lib/domino";
import {
  addDeal,
  countWins,
  createDealer,
  emptySample,
  exploreDeal,
  gamesFrom,
  judgeDeal,
  OPENING,
  replay,
  tableTiles,
} from "../lib/lab/games";
import { dropName, siteFall, topple } from "../lib/lab/topple";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const siteEndings = deals.map((hands) => exploreDeal(tableTiles, hands));

/** The numbers of a text, in the order they are written. */
const findNumbers = (text: string) => (text.match(/\d+(\.\d+)?/g) ?? []).map(Number);

test("the set has the 28 tiles, and the double six opens", () => {
  assert.equal(Object.keys(tableTiles).length, 28);
  for (const hands of deals) assert.ok(tilesLeft(hands, startGame().moves, VISITOR).includes(OPENING));
});

test("the four deals of the site meet their three conditions", () => {
  assert.equal(deals.length, 4);
  for (const endings of siteEndings) {
    assert.deepEqual(judgeDeal(endings), {
      neverBlocks: true,
      canWin: true,
      alwaysFits: true,
      meetsAll: true,
    });
  }
});

test("the texts say how many games of the first and last deals end in a win", () => {
  assert.deepEqual(siteEndings.map(({ length }) => length), [30, 24, 24, 24]);
  assert.deepEqual(siteEndings.map(countWins), [24, 18, 15, 11]);

  const fairness = experiments.find(({ id }) => id === "every-game")?.limits[1];
  for (const text of Object.values(fairness ?? {})) assert.deepEqual(findNumbers(text), [24, 30, 11, 24]);
});

test("every game is different, legal and finished, and its result is the one of the game", () => {
  deals.forEach((hands, index) => {
    const endings = siteEndings[index];
    assert.equal(new Set(endings.map(({ path }) => path.join(" "))).size, endings.length);

    for (const { path, winner } of endings) {
      const game = replay(tableTiles, hands, path);
      assert.ok(game.isOver);
      // A move that is not allowed changes nothing, so its tile would not be on the table.
      const played = game.moves.map(({ id }) => id);
      for (const id of path) assert.ok(played.includes(id));
      const emptyHand = hands.findIndex((hand) => hand.every((id) => played.includes(id)));
      assert.equal(winner, emptyHand === -1 ? null : emptyHand);
    }
  });
});

test("each choice shares out the games that were possible before it", () => {
  for (const endings of siteEndings) {
    const visit = (path: readonly string[]) => {
      const games = gamesFrom(endings, path);
      const next = [...new Set(games.flatMap((game) => game.path[path.length] ?? []))];
      if (next.length === 0) return assert.equal(games.length, 1);
      const after = next.map((id) => gamesFrom(endings, [...path, id]).length);
      assert.equal(after.reduce((total, count) => total + count, 0), games.length);
      for (const id of next) visit([...path, id]);
    };
    visit([]);
  }
});

test("the felt of the experiment is the one that is drawn", () => {
  assert.match(read("lib/lab/games.ts"), /const FELT_EDGE = 5\.9;/);
  assert.match(read("components/TableFrame.tsx"), /-5\.9 5\.9H5\.9/);
});

test("a seed always gives the same deals, and each one shares out the whole set", () => {
  const [one, same, other] = [createDealer(tableTiles, 7), createDealer(tableTiles, 7), createDealer(tableTiles, 8)];
  const [first, repeated, different] = [one(), same(), other()];
  assert.deepEqual(first, repeated);
  assert.notDeepEqual(first, different);
  assert.notDeepEqual(one(), first);

  for (let index = 0; index < 50; index++) {
    const hands = one();
    assert.deepEqual(hands.map(({ length }) => length), [7, 7, 7, 7]);
    assert.ok(hands[VISITOR].includes(OPENING));
    assert.deepEqual(hands.flat().sort(), Object.keys(tableTiles).sort());
  }
});

test("the thousand deals of the texts give the figures of the texts", () => {
  const deal = createDealer(tableTiles, referenceSample.seed);
  let sample = emptySample;
  for (let index = 0; index < referenceSample.tried; index++) {
    sample = addDeal(sample, tableTiles, deal());
  }
  assert.deepEqual({ seed: referenceSample.seed, ...sample }, referenceSample);

  const seed = experiments.find(({ id }) => id === "every-game")?.method?.text[1];
  const { seed: from, meetAll, tried } = referenceSample;
  for (const text of Object.values(seed ?? {})) assert.deepEqual(findNumbers(text), [from, meetAll, tried]);
});

test("a deal that can get blocked does not meet the conditions", () => {
  const deal = createDealer(tableTiles, referenceSample.seed);
  const judged = Array.from({ length: 50 }, () => exploreDeal(tableTiles, deal()));
  const blocked = judged.filter((endings) => endings.some(({ winner }) => winner === null));
  assert.ok(blocked.length > 0);
  for (const endings of blocked) assert.equal(judgeDeal(endings).meetsAll, false);
});

// The end of every page

const closingName = read("components/ClosingName.tsx");
const styles = read("app/globals.css");
const typedLeans = findNumbers(closingName.match(/const LEANS = \[(.*?)\]/)?.[1] ?? "");

test("the experiment starts with the sizes of the name at the end of every page", () => {
  const row = styles.match(/\.closing-row \{[^}]*gap: calc\(var\(--tile\) \* ([\d.]+)\)/)?.[1];
  const word = styles.match(/&\[data-starts-word\] \{\s*margin-left: calc\(var\(--tile\) \* ([\d.]+)\)/)?.[1];
  const height = styles.match(/\.closing-tile \{[\s\S]*?height: calc\(var\(--tile\) \* ([\d.]+)\)/)?.[1];
  assert.equal(Number(row), siteFall.gap);
  assert.equal(Number((Number(row) + Number(word)).toFixed(4)), siteFall.wordGap);
  assert.equal(Number(height), siteFall.height);
});

test("with those sizes, the calculation gives the angles of the animation", () => {
  const tiles = dropName(siteFall);
  assert.equal(typedLeans.length, 8);
  assert.equal(tiles.map(({ letter }) => letter).join(""), "JoséMota");
  assert.equal(tiles.length, typedLeans.length);
  tiles.forEach(({ lean }, index) => {
    assert.ok(Math.abs(lean - typedLeans[index]) < 0.1, `${index}: ${lean} and ${typedLeans[index]}`);
  });
});

test("a tile that cannot reach the next one cuts the chain", () => {
  const [first, second, third, fourth] = topple([0.3, 1.5, 0.3], 1.5);
  assert.ok(first > 0 && first < 90);
  assert.equal(second, 90);
  assert.deepEqual([third, fourth], [0, 0]);
});

test("tiles that are farther apart lean more, and the last one lies flat", () => {
  const leans = [0.1, 0.2, 0.3, 0.4].map((gap) => topple([gap], 1.5));
  for (const fallen of leans) assert.equal(fallen[1], 90);
  const firsts = leans.map(([lean]) => lean);
  assert.deepEqual(firsts, [...firsts].sort((a, b) => a - b));
  assert.equal(new Set(firsts).size, firsts.length);
  // It knocks the next one over, but it no longer reaches it once both are down.
  assert.deepEqual(topple([0.6], 1.5), [90, 90]);
});

test("a name is one tile per letter that is seen", () => {
  const sizes = { gap: siteFall.gap, height: siteFall.height };
  assert.deepEqual(dropName({ ...sizes, name: "   " }), []);
  assert.deepEqual(dropName({ ...sizes, name: "A" }), [{ letter: "A", gapBefore: 0, lean: 90 }]);
  // The accent is written apart, and the emoji is several characters.
  assert.equal(dropName({ ...sizes, name: "  José 👩‍💻 " }).length, 5);
});
