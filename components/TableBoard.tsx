import type { CSSProperties, ReactNode } from "react";
import { canPlay, VISITOR, type Game, type Hands, type Tiles } from "../lib/domino";
import { chainSpots, nearestAngle, rackSpot } from "../lib/tableLayout";
import { TilePips } from "./TilePips";

type TableBoardProps = {
  tiles: Tiles;
  hands: Hands;
  game: Game;
  // The visitor plays now. While the table answers, their tiles are dimmed.
  isTurn: boolean;
  frame: ReactNode;
  feltArt: ReactNode;
  onPlay: (id: string) => void;
};

// How far beyond its sides a tile can be pressed, in halves of a tile. Next to
// another tile that can be played, each one takes half of the gap.
const ROOM = 0.3;
const HALF_GAP = 0.035;

/**
 * The table from above. Every tile is one element that goes from its rack to the
 * chain. Only the visitor's tiles are shown: the others stand on edge until they
 * are played. It is a drawing for pointers: the hand next to it has the same
 * tiles as real buttons, so keyboards and screen readers skip this one.
 */
export function TableBoard({ tiles, hands, game, isTurn, frame, feltArt, onPlay }: TableBoardProps) {
  const spots = chainSpots(tiles, game.moves);
  const isPlayable = (id: string | undefined) =>
    id !== undefined &&
    isTurn &&
    !game.moves.some((move) => move.id === id) &&
    canPlay(tiles, game.moves, id);

  return (
    <div aria-hidden="true" className="board">
      {frame}
      <div className="board-felt">{feltArt}</div>
      <div data-turn={isTurn} className="board-tray" />
      {/* Always in the same order, so a new deal moves the tiles instead of
          drawing them again. */}
      {Object.keys(tiles).map((id) => {
        const seat = hands.findIndex((hand) => hand.includes(id));
        const order = game.moves.findIndex((move) => move.id === id);
        const isPlayed = order !== -1;
        const rack = rackSpot(hands[seat].length, seat, hands[seat].indexOf(id));
        const { x, y, angle } = isPlayed ? spots[order] : rack;
        const isInHand = !isPlayed && seat === VISITOR;
        const canPress = isInHand && isPlayable(id);
        const [left, right] = [-1, 1].map((step) =>
          isPlayable(hands[seat][hands[seat].indexOf(id) + step]) ? HALF_GAP : ROOM,
        );

        return (
          <button
            key={id}
            type="button"
            tabIndex={-1}
            disabled={!canPress}
            data-hidden={!isPlayed && !isInHand}
            data-blocked={isInHand && !canPress}
            data-last={isPlayed && order === game.moves.length - 1}
            onClick={() => onPlay(id)}
            // Tiles nearer the viewer go over the body of the ones behind.
            style={
              {
                "--x": x,
                "--y": y,
                "--room-left": left,
                "--room-right": right,
                "--angle": `${nearestAngle(rack.angle, angle)}deg`,
                zIndex: Math.round(y * 2) + 20,
              } as CSSProperties
            }
            className="piece"
          >
            <span className="piece-face">
              <TilePips ends={tiles[id]} orientation="horizontal" />
            </span>
          </button>
        );
      })}
    </div>
  );
}
