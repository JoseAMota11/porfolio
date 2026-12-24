import { isDouble, sharedEnd, type Hands, type Move, type Tiles } from "./domino";

// Center of a tile in halves of a tile, from the middle of the table. At 0
// degrees it lies with its first end on the left.
type Spot = { x: number; y: number; angle: number };

// The right arm: two tiles to the right, one down and the rest back to the left.
// The left arm is the same path turned half a circle, so the table is symmetrical.
const PATH: Spot[] = [
  { x: 1.5, y: 0, angle: 0 },
  { x: 3.5, y: 0, angle: 0 },
  { x: 4, y: 1.5, angle: 90 },
  { x: 2.5, y: 2, angle: 180 },
  { x: 0.5, y: 2, angle: 180 },
  { x: -1.5, y: 2, angle: 180 },
  { x: -3.5, y: 2, angle: 180 },
];

// Doubles are laid crosswise. In this set they open the game or end an arm of
// three or seven tiles.
const DOUBLES: Record<number, Spot> = {
  2: { x: 5, y: 0, angle: 90 },
  6: { x: -3, y: 2, angle: 90 },
};

const RACK_DISTANCE = 6.85;
const RACK_STEP = 2.25;

const turnAround = ({ x, y, angle }: Spot): Spot => ({ x: -x, y: -y, angle: angle + 180 });

/** Where a tile stands before it is played. */
export function rackSpot(hands: Hands, seat: number, index: number): Spot {
  const along = (index - (hands[seat].length - 1) / 2) * RACK_STEP;
  return [
    { x: along, y: RACK_DISTANCE, angle: 0 },
    { x: RACK_DISTANCE, y: -along, angle: 90 },
    { x: -along, y: -RACK_DISTANCE, angle: 0 },
    { x: -RACK_DISTANCE, y: along, angle: 90 },
  ][seat];
}

/** Where a played tile lies in the chain. */
export function chainSpot(tiles: Tiles, moves: readonly Move[], index: number): Spot {
  if (index === 0) return { x: 0, y: 0, angle: 90 };

  const { id, arm } = moves[index];
  const step = moves.slice(1, index).filter((move) => move.arm === arm).length;
  const spot = (isDouble(tiles[id]) && DOUBLES[step]) || PATH[step];
  // The matching end goes first along the path.
  const isReversed = tiles[id][0] !== sharedEnd(tiles, moves, index);
  const placed = arm === "right" ? spot : turnAround(spot);
  const angle = placed.angle + (isReversed ? 180 : 0);
  return { ...placed, angle: angle % 360 > 180 ? (angle % 360) - 360 : angle % 360 };
}
