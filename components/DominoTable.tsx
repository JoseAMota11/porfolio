"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { hands, tableTechnologies } from "../data/table";
import type { TileEnds } from "../data/types";
import { canPlay, findNeighbor, openEnd, play, readChain, sharedEnd, startGame, type Tiles } from "../lib/domino";
import { TableBoard } from "./TableBoard";
import { Tile } from "./Tile";

export type GamePiece = {
  id: string;
  kind: "project" | "job";
  name: string;
  // Subtitle of the project or role in the job.
  about: string;
  ends: TileEnds;
};

type DominoTableProps = {
  pieces: GamePiece[];
  // Drawn on the server, so it stays out of the client bundle.
  feltArt: ReactNode;
};

const SIDES = ["bottom", "right", "top", "left"] as const;

export function DominoTable({ pieces, feltArt }: DominoTableProps) {
  const t = useTranslations("table");
  const format = useFormatter();
  const tiles: Tiles = Object.fromEntries(pieces.map(({ id, ends }) => [id, ends]));
  const byId = Object.fromEntries(pieces.map((piece) => [piece.id, piece]));
  // Every state of the game, so a move can be undone.
  const [history, setHistory] = useState(() => [startGame(tiles, hands)]);
  const panel = useRef<HTMLDivElement>(null);
  const shouldFocus = useRef(false);

  const game = history[history.length - 1];
  const { moves, seat, passed } = game;
  const last = moves.at(-1);
  const lastPiece = last && byId[last.id];
  const hand = seat === null ? [] : hands[seat].filter((id) => !moves.some((move) => move.id === id));

  // The pressed button is gone with its turn. The focus goes to the next move.
  useLayoutEffect(() => {
    if (!shouldFocus.current) return;

    shouldFocus.current = false;
    panel.current
      ?.querySelector<HTMLElement>(".game-hand button, .game-restart")
      ?.focus({ preventScroll: true });
  }, [history]);

  function playTile(id: string) {
    setHistory((states) => {
      const current = states[states.length - 1];
      const next = play(tiles, hands, current, id);
      return next === current ? states : [...states, next];
    });
  }

  function keepFocus(action: () => void) {
    shouldFocus.current = true;
    action();
  }

  function describeLastMove() {
    if (!last || !lastPiece) {
      const opening = hand.find((id) => canPlay(tiles, game, id));
      return t("opens", { name: opening ? byId[opening].name : "" });
    }
    const index = moves.length - 1;
    const neighbor = findNeighbor(moves, index);
    if (!neighbor) {
      return t("opened", {
        name: lastPiece.name,
        technology: tableTechnologies[lastPiece.ends[0]],
      });
    }
    return t("joined", {
      technology: tableTechnologies[sharedEnd(tiles, moves, index)],
      first: byId[neighbor.id].name,
      second: lastPiece.name,
    });
  }

  return (
    <div className="game-layout">
      <TableBoard tiles={tiles} game={game} feltArt={feltArt} onPlay={playTile} />

      <div ref={panel} className="game-panel">
        <div role="status" className="game-status">
          <p>
            {describeLastMove()}
            {passed.length > 0 &&
              ` ${t("passed", {
                count: passed.length,
                sides: format.list(passed.map((side) => t(`sides.${SIDES[side]}`))),
              })}`}
          </p>
          <p className="game-turn">
            {seat === null ? t("finished") : t("turn", { side: t(`sides.${SIDES[seat]}`) })}
          </p>
          {seat === null && <p>{t("allPlayed", { count: pieces.length })}</p>}
        </div>

        {hand.length > 0 && (
          <ul aria-label={t("hand")} className="game-hand">
            {hand.map((id) => {
              const { name, kind, ends } = byId[id];
              const isPlayable = canPlay(tiles, game, id);
              const face = {
                ends,
                endLabels: [tableTechnologies[ends[0]], tableTechnologies[ends[1]]] as const,
                caption: (
                  <span className="game-name">
                    <span>{name}</span>
                    <span>{isPlayable ? t(kind) : t("noFit")}</span>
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

        {seat === null && (
          <ol aria-label={t("chain")} className="game-chain">
            {readChain(moves).map((move, position, chain) => {
              const { id, name, about } = byId[moves[move].id];
              // Two tiles share the end where the later one was played. The chain
              // starts and finishes with the ends that are still free.
              const before =
                position === 0
                  ? openEnd(tiles, moves, "left")
                  : sharedEnd(tiles, moves, Math.max(move, chain[position - 1]));

              return (
                <li key={id}>
                  <span className="game-joint">{tableTechnologies[before]}</span>{" "}
                  <a href={`#${id}`}>{name}</a> <span>{about}</span>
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
        )}

        {lastPiece && seat !== null && (
          <div className="game-last">
            <h3>{lastPiece.name}</h3>
            <p>{lastPiece.about}</p>
            <a href={`#${lastPiece.id}`}>
              {t(lastPiece.kind === "project" ? "seeProject" : "seeJob")}
              <span className="sr-only">: {lastPiece.name}</span>
            </a>
          </div>
        )}

        {last && (
          <div className="game-actions">
            <button
              type="button"
              onClick={() => keepFocus(() => setHistory((states) => states.slice(0, -1)))}
            >
              {t("undo")}
            </button>
            <button
              type="button"
              className="game-restart"
              onClick={() => keepFocus(() => setHistory((states) => states.slice(0, 1)))}
            >
              {t("restart")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
