import { isDouble, sharedEnd, type Move, type Tiles } from "./domino";

// Center of a tile in halves of a tile, from the middle of the table. At 0
// degrees it lies with its first end on the left.
type Spot = { x: number; y: number; angle: number };

// A row turns when the next tile would go past this line. A double is laid
// crosswise and only takes one half, so it can still close the row.
const ROW_END = 4.5;

const RACK_DISTANCE = 7.13;
const RACK_STEP = 1.07;

/** The angle that looks the same as `to` with the shortest turn from `from`. */
export function nearestAngle(from: number, to: number) {
  return from + ((((to - from) % 360) + 540) % 360) - 180;
}

/** Where a tile waits before it is played, upright for the player of its side. */
export function rackSpot(handSize: number, seat: number, index: number): Spot {
  const along = (index - (handSize - 1) / 2) * RACK_STEP;
  return [
    { x: along, y: RACK_DISTANCE, angle: 90 },
    { x: RACK_DISTANCE, y: -along, angle: 0 },
    { x: -along, y: -RACK_DISTANCE, angle: -90 },
    { x: -RACK_DISTANCE, y: along, angle: 180 },
  ][seat];
}

/**
 * The places of the right arm, in order: a snake that goes to the right, takes
 * one tile down and comes back.
 */
function snake(doubles: readonly boolean[]): Spot[] {
  let direction = 1;
  let row = 0;
  // The free side of the last tile, seen along the row.
  let edge = 0.5;
  let isAfterDouble = true;

  return doubles.map((isCrosswise) => {
    const length = isCrosswise ? 1 : 2;
    const isRowFull = !isCrosswise && edge + length > ROW_END;
    const angle = direction === 1 ? 0 : 180;

    if (isRowFull) {
      // It hangs from the last half of the row, or from the end of a double.
      const spot = { x: direction * (edge - 0.5), y: row + (isAfterDouble ? 2 : 1.5), angle: 90 };
      row = spot.y + 0.5;
      direction = -direction;
      edge = 1 - edge;
      isAfterDouble = false;
      return spot;
    }

    const spot = { x: direction * (edge + length / 2), y: row, angle: isCrosswise ? 90 : angle };
    edge += length;
    isAfterDouble = isCrosswise;
    return spot;
  });
}

/** Where every played tile lies, in the order of the moves. */
export function chainSpots(tiles: Tiles, moves: readonly Move[]): Spot[] {
  const placeArm = (arm: Move["arm"]) =>
    snake(moves.slice(1).filter((move) => move.arm === arm).map(({ id }) => isDouble(tiles[id])));
  const arms = { right: placeArm("right"), left: placeArm("left") };
  const next = { right: 0, left: 0 };

  return moves.map(({ id, arm }, index) => {
    if (index === 0) return { x: 0, y: 0, angle: 90 };

    const { x, y, angle } = arms[arm][next[arm]++];
    // The matching end goes first along the path.
    const flip = tiles[id][0] === sharedEnd(tiles, moves, index) ? 0 : 180;
    // The left arm is the same path turned half a circle.
    return arm === "right"
      ? { x, y, angle: angle + flip }
      : { x: -x, y: -y, angle: angle + flip + 180 };
  });
}
