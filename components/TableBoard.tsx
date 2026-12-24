import type { CSSProperties, ReactNode } from "react";
import { hands } from "../data/table";
import { canPlay, type Game, type Tiles } from "../lib/domino";
import { chainSpot, rackSpot } from "../lib/tableLayout";
import { TilePips } from "./TilePips";

type TableBoardProps = {
  tiles: Tiles;
  game: Game;
  feltArt: ReactNode;
  onPlay: (id: string) => void;
};

const SEATS = ["near", "right", "far", "left"] as const;

/**
 * The table from above. Every tile is one element that goes from its rack to the
 * chain. It is a drawing for pointers: the hand next to it has the same tiles as
 * real buttons, so keyboards and screen readers skip this one.
 */
export function TableBoard({ tiles, game, feltArt, onPlay }: TableBoardProps) {
  return (
    <div aria-hidden="true" className="board">
      <div className="board-felt">{feltArt}</div>
      {SEATS.map((seat, index) => (
        <div key={seat} data-seat={seat} data-turn={game.seat === index} className="board-rack" />
      ))}
      {SEATS.map((seat) => (
        <div key={seat} data-corner={seat} className="board-cup" />
      ))}
      {hands.flatMap((hand, seat) =>
        hand.map((id, index) => {
          const order = game.moves.findIndex((move) => move.id === id);
          const isPlayed = order !== -1;
          const { x, y, angle } = isPlayed
            ? chainSpot(tiles, game.moves, order)
            : rackSpot(hands, seat, index);
          const isPlayable = !isPlayed && game.seat === seat && canPlay(tiles, game, id);

          return (
            <button
              key={id}
              type="button"
              tabIndex={-1}
              disabled={!isPlayable}
              data-last={isPlayed && order === game.moves.length - 1}
              onClick={() => onPlay(id)}
              // Tiles nearer the viewer go over the body of the ones behind.
              style={{ "--x": x, "--y": y, "--angle": `${angle}deg`, zIndex: Math.round(y * 2) + 20 } as CSSProperties}
              className="piece"
            >
              <span className="piece-face">
                <TilePips ends={tiles[id]} orientation="horizontal" />
              </span>
            </button>
          );
        }),
      )}
    </div>
  );
}
