// Mark on the back of the set: the four tiles of the hero, closed in a ring.
export function TileBack() {
  return (
    <svg viewBox="0 0 30 30" aria-hidden="true" focusable="false" className="tile-back-mark">
      <rect x="0.75" y="0.75" width="18.5" height="8.5" rx="1.75" />
      <rect x="20.75" y="0.75" width="8.5" height="18.5" rx="1.75" />
      <rect x="10.75" y="20.75" width="18.5" height="8.5" rx="1.75" />
      <rect x="0.75" y="10.75" width="8.5" height="18.5" rx="1.75" />
    </svg>
  );
}
