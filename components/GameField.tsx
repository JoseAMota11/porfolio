import { VISITOR } from "../lib/domino";
import type { Ending } from "../lib/lab/games";

export type Outcome = "win" | "lose" | "block";

export const getOutcome = ({ winner }: Ending): Outcome =>
  winner === null ? "block" : winner === VISITOR ? "win" : "lose";

type GameFieldProps = {
  endings: readonly Ending[];
  // The ones that can still happen. The rest are dimmed.
  possible?: readonly Ending[];
};

/** Every possible game of a deal, as a small tile. It is a drawing: a text next to it says it. */
export function GameField({ endings, possible = endings }: GameFieldProps) {
  const alive = new Set(possible);

  return (
    <div aria-hidden="true" className="game-field">
      {endings.map((ending) => (
        <span
          key={ending.path.join(" ")}
          data-outcome={getOutcome(ending)}
          data-gone={!alive.has(ending) || undefined}
        />
      ))}
    </div>
  );
}
