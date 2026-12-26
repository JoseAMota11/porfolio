"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { deals } from "../data/table";
import { canPlay, tilesLeft, VISITOR, type Hands } from "../lib/domino";
import {
  countWins,
  createDealer,
  exploreDeal,
  gamesFrom,
  judgeDeal,
  OPENING,
  replay,
  tableTiles,
} from "../lib/lab/games";
import { GameField, type Outcome } from "./GameField";
import { RandomDeals } from "./RandomDeals";
import { Tile } from "./Tile";

const OUTCOMES: readonly Outcome[] = ["win", "lose", "block"];
const CONDITIONS = ["neverBlocks", "canWin", "alwaysFits"] as const;

const showPips = (id: string) => id.replace("-", "·");

type Play = {
  // One of the deals of the site, or none if it came out at random.
  deal: number | null;
  hands: Hands;
  // What the visitor has played. The double six is always first.
  path: readonly string[];
};

const startDeal = (index: number): Play => ({ deal: index, hands: deals[index], path: [OPENING] });

/**
 * "Every game": a deal, all of its possible games, and how many of them are left after each
 * tile. The rules are the ones of the game, in `lib/domino.ts`.
 */
export function EveryGame() {
  const t = useTranslations("lab.games");
  const [{ deal, hands, path }, setPlay] = useState(() => startDeal(0));
  const handList = useRef<HTMLUListElement>(null);
  const restart = useRef<HTMLButtonElement>(null);
  const shouldFocus = useRef(false);

  const endings = useMemo(() => exploreDeal(tableTiles, hands), [hands]);
  const possible = gamesFrom(endings, path);
  const game = replay(tableTiles, hands, path);
  const verdict = judgeDeal(endings);
  const winner = game.isOver ? possible[0].winner : null;

  // The pressed tile is gone from the hand, and "go back" is disabled at the start. The
  // focus goes to the next tile that fits, or to the button that starts over.
  useLayoutEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    const next = handList.current?.querySelector<HTMLElement>("button") ?? restart.current;
    next?.focus({ preventScroll: true });
  }, [path]);

  function setPath(next: readonly string[]) {
    shouldFocus.current = true;
    setPlay({ deal, hands, path: next });
  }

  function dealAtRandom() {
    const seed = Math.floor(Math.random() * 2 ** 31);
    setPlay({ deal: null, hands: createDealer(tableTiles, seed)(), path: [OPENING] });
  }

  function describeGames() {
    const games = endings.length;
    if (!game.isOver) return t("left", { games: possible.length, wins: countWins(possible) });
    if (winner === VISITOR) return t("won", { games, wins: countWins(endings) });
    return t(winner === null ? "blocked" : "lost", { games });
  }

  function describeAnswer() {
    const answers = game.round.slice(1).map(({ id }) => (id === null ? t("pass") : showPips(id)));
    const values = { tile: showPips(path[path.length - 1]), tiles: answers.join(", ") || "—" };
    return t(path.length === 1 ? "answer" : "answerLater", values);
  }

  return (
    <div className="lab-bench games-bench">
      <div className="lab-live games-deals">
        <div role="group" aria-label={t("deals")}>
          {deals.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-pressed={deal === index}
              onClick={() => setPlay(startDeal(index))}
            >
              {t("deal", { number: index + 1 })}
            </button>
          ))}
          <button type="button" aria-pressed={deal === null} onClick={dealAtRandom}>
            {t("random")}
          </button>
        </div>
      </div>

      <div className="games-field">
        <p role="status" className="lab-status">
          {describeGames()}
        </p>
        <GameField endings={endings} possible={possible} />
        <ul className="games-key">
          {OUTCOMES.map((outcome) => (
            <li key={outcome}>
              <span aria-hidden="true" data-outcome={outcome} />
              {t(outcome)}
            </li>
          ))}
        </ul>
        <p>{t("counting")}</p>
      </div>

      <div className="lab-live games-hand">
        <h2>{t("hand")}</h2>
        <p>{describeAnswer()}</p>
        <ul ref={handList}>
          {tilesLeft(hands, game.moves, VISITOR).map((id) => {
            const ends = tableTiles[id];
            const doesFit = !game.isOver && canPlay(tableTiles, game.moves, id);
            const next = doesFit ? gamesFrom(possible, [...path, id]) : [];
            const face = {
              ends,
              caption: (
                <span className="games-choice">
                  <span className="sr-only">
                    {t("tile", { first: ends[0], second: ends[1] })}{" "}
                  </span>
                  {doesFit ? t("choice", { wins: countWins(next), games: next.length }) : t("noFit")}
                </span>
              ),
            };

            return (
              <li key={id} data-playable={doesFit}>
                {doesFit ? (
                  <Tile {...face} onClick={() => setPath([...path, id])} />
                ) : (
                  <Tile {...face} />
                )}
              </li>
            );
          })}
        </ul>
        <div className="lab-actions">
          <button
            type="button"
            disabled={path.length === 1}
            onClick={() => setPath(path.slice(0, -1))}
          >
            {t("undo")}
          </button>
          <button
            ref={restart}
            type="button"
            disabled={path.length === 1}
            onClick={() => setPath([OPENING])}
          >
            {t("restart")}
          </button>
        </div>
      </div>

      <div className="games-verdict">
        <h2>{t("checks")}</h2>
        <ul>
          {CONDITIONS.map((condition) => (
            <li key={condition} data-met={verdict[condition]}>
              <b>{t(verdict[condition] ? "yes" : "no")}</b> {t(condition)}
            </li>
          ))}
        </ul>
        <p>{t("checksNote")}</p>
      </div>

      <RandomDeals />
    </div>
  );
}
