"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { deals, tableTechnologies } from "../data/table";
import type { TileEnds } from "../data/types";
import {
  canPlay,
  findWinner,
  openEnd,
  play,
  readChain,
  rewindRound,
  sharedEnd,
  startGame,
  tilesLeft,
  VISITOR,
  type Tiles,
} from "../lib/domino";
import { TableBoard } from "./TableBoard";
import { Tile } from "./Tile";

export type GamePiece = {
  id: string;
  // Project or job that used both technologies, and its anchor on the page.
  source: string;
  name: string;
  ends: TileEnds;
};

type DominoTableProps = {
  pieces: GamePiece[];
  // Both drawn on the server, so they stay out of the client bundle.
  frame: ReactNode;
  feltArt: ReactNode;
};

// Long enough for a tile to land before the next side plays. A pass has none.
const TILE_MS = 650;
const PASS_MS = 350;
// The last tile is almost in place by then, so a quick click is not lost.
const LAST_MS = 300;

const SIDES = ["visitor", "right", "far", "left"] as const;

function describeEnds([first, second]: TileEnds) {
  return first === second
    ? `${tableTechnologies[first]} ×2`
    : `${tableTechnologies[first]} + ${tableTechnologies[second]}`;
}

export function DominoTable({ pieces, frame, feltArt }: DominoTableProps) {
  const t = useTranslations("table");
  const tiles: Tiles = Object.fromEntries(pieces.map(({ id, ends }) => [id, ends]));
  const byId = Object.fromEntries(pieces.map((piece) => [piece.id, piece]));
  // Every turn of the visitor in this deal, so a tile can be taken back.
  // `turns` is how much of the last round is on the table: it is played one side
  // at a time.
  const [{ deal, history, turns }, setTable] = useState(() => ({
    deal: 0,
    history: [startGame()],
    turns: Infinity,
  }));
  const panel = useRef<HTMLDivElement>(null);
  const handList = useRef<HTMLUListElement>(null);
  const shouldFocus = useRef(false);

  const hands = deals[deal];
  const latest = history[history.length - 1];
  // One more turn, so the last tile lands before the visitor plays again.
  const isAnswering = turns < latest.round.length + (latest.isOver ? 0 : 1);
  const game = rewindRound(latest, turns);
  const { moves, round, isOver } = game;
  const hand = tilesLeft(hands, moves, VISITOR);
  const winner = findWinner(hands, moves);

  const hasEveryonePlayed = turns >= latest.round.length;
  const wait = hasEveryonePlayed
    ? LAST_MS
    : round.at(-1)?.id === null
      ? PASS_MS
      : TILE_MS;

  useEffect(() => {
    if (!isAnswering) return;

    const timer = setTimeout(
      () => setTable((table) => ({ ...table, turns: table.turns + 1 })),
      wait,
    );
    return () => clearTimeout(timer);
  }, [history, turns, isAnswering, wait]);

  // The pressed button is gone with its turn. The focus waits in the hand while
  // the table answers, and then goes to the next move, unless it was moved away.
  useLayoutEffect(() => {
    if (!shouldFocus.current) return;
    if (isAnswering) {
      if (document.activeElement === document.body) handList.current?.focus({ preventScroll: true });
      return;
    }

    shouldFocus.current = false;
    const { activeElement } = document;
    if (activeElement !== document.body && activeElement !== handList.current) return;

    panel.current
      ?.querySelector<HTMLElement>(isOver ? ".game-restart" : ".game-hand button")
      ?.focus({ preventScroll: true });
  }, [history, turns, isAnswering, isOver]);

  function playTile(id: string) {
    setTable((table) => {
      const current = table.history[table.history.length - 1];
      const next = play(tiles, deals[table.deal], current, id);
      return next === current
        ? table
        : { ...table, history: [...table.history, next], turns: 1 };
    });
  }

  function takeBack() {
    setTable((table) => ({
      ...table,
      history: table.history.slice(0, -1),
      turns: Infinity,
    }));
  }

  function dealAgain() {
    setTable((table) => ({
      deal: (table.deal + 1) % deals.length,
      history: [startGame()],
      turns: Infinity,
    }));
  }

  function keepFocus(action: () => void) {
    shouldFocus.current = true;
    action();
  }

  function describeTurn() {
    if (isAnswering) return t("answering");
    if (!isOver) return t("turn");
    if (winner === null) return t("blocked");
    return winner === VISITOR ? t("won") : t("lost", { side: t(`sides.${SIDES[winner]}`) });
  }

  return (
    <div className="game-layout">
      <TableBoard
        tiles={tiles}
        hands={hands}
        game={game}
        isTurn={!isAnswering && !isOver}
        frame={frame}
        feltArt={feltArt}
        onPlay={playTile}
      />

      <div ref={panel} className="game-panel">
        <div role="status" aria-busy={isAnswering} className="score-sheet game-sheet">
          <div className="game-sheet-head">
            <h3>{describeTurn()}</h3>
            <p>{t("left")}</p>
          </div>
          <dl>
            {SIDES.map((side, seat) => (
              <div key={side} data-winner={isOver && seat === winner}>
                <dt>
                  {t(`sides.${side}`)}
                  {moves.length === 0 && seat === VISITOR && (
                    <span className="game-play">
                      {t("opens", { technology: tableTechnologies[6] })}
                    </span>
                  )}
                  {/* Two lines when the visitor passes and the table goes on. */}
                  {round.map(
                    ({ seat: player, id }, index) =>
                      player === seat && (
                        <span key={index} className="game-play">
                          {id === null ? (
                            t("pass")
                          ) : (
                            <>
                              <a href={`#${byId[id].source}`}>{byId[id].name}</a>{" "}
                              {describeEnds(tiles[id])}
                            </>
                          )}
                        </span>
                      ),
                  )}
                </dt>
                <dd>{tilesLeft(hands, moves, seat).length}</dd>
              </div>
            ))}
          </dl>
        </div>

        {!isOver && (
          <ul ref={handList} tabIndex={-1} aria-label={t("hand")} className="game-hand">
            {hand.map((id) => {
              const { name, ends } = byId[id];
              const doesFit = canPlay(tiles, moves, id);
              const isPlayable = doesFit && !isAnswering;
              const face = {
                ends,
                caption: (
                  <span className="game-name">
                    <span>{name}</span> <span>{describeEnds(ends)}</span>
                    {!doesFit && <span className="sr-only"> {t("noFit")}</span>}
                  </span>
                ),
              };

              return (
                <li key={id} data-playable={isPlayable}>
                  {isPlayable ? (
                    <Tile {...face} onClick={() => keepFocus(() => playTile(id))} />
                  ) : (
                    <Tile {...face} />
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {moves.length > 0 && (
          <div className="game-actions">
            <button type="button" onClick={() => keepFocus(takeBack)}>
              {t("undo")}
            </button>
            <button type="button" className="game-restart" onClick={() => keepFocus(dealAgain)}>
              {t("restart")}
            </button>
          </div>
        )}

        {isOver && (
          <div>
            <h3 className="game-chain-title">{t("chain", { count: moves.length })}</h3>
            <ol className="game-chain">
              {readChain(moves).map((move, position, chain) => {
                const { id, source, name } = byId[moves[move].id];
                // Two tiles share the end where the later one was played. The chain
                // starts and finishes with the ends that are still free.
                const before =
                  position === 0
                    ? openEnd(tiles, moves, "left")
                    : sharedEnd(tiles, moves, Math.max(move, chain[position - 1]));

                return (
                  <li key={id}>
                    <span className="game-joint">{tableTechnologies[before]}</span>{" "}
                    <a href={`#${source}`}>{name}</a>
                    {position === chain.length - 1 && (
                      <>
                        {" "}
                        <span className="game-joint">
                          {tableTechnologies[openEnd(tiles, moves, "right")]}
                        </span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
