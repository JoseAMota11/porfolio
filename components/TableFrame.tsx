// Seen from the near side, in halves of a tile from the middle of the table.
// The other three sides are the same drawing, turned.
const TURNS = [0, 90, 180, 270];

/** The wood of the game table: four mitred planks around a raised molding. */
export function TableFrame() {
  return (
    <svg viewBox="-8.3 -8.3 16.6 16.6" aria-hidden="true" focusable="false" className="table-frame">
      {TURNS.map((turn) => (
        <g key={turn} transform={`rotate(${turn})`}>
          <path d="M-8.3 8.3 -5.9 5.9H5.9L8.3 8.3Z" className={turn % 180 ? "wood-dark" : "wood"} />
          <g transform="translate(0 -0.3)" className="wood-grain">
            <path d="M-6.7 6.95c1.1-.2 1.9.15 2.9 0M3.9 6.8c1 .2 1.7-.15 2.6.05" />
            <path d="M-7.2 7.5c1.7-.25 2.6.3 4.3.1s2.8-.35 4.4-.1 3.4.25 5.6-.05" />
            <path d="M-7.6 7.95c1.4.2 2.4-.15 3.4-.1M-2.6 8c1.9.2 3.2-.15 4.7 0s3.3.2 5.5-.05" />
            <path d="M-8.1 8.4c2.6-.2 4.4.15 6.6.05M.6 8.4c2.2-.15 4.6.15 7.4-.05" />
          </g>
          <path d="M-8.3 8.3-6.1 6.1" className="wood-joint" />
        </g>
      ))}

      {TURNS.map((turn) => (
        <g key={turn} transform={`rotate(${turn})`}>
          <rect x="-3.95" y="6.05" width="7.9" height="0.8" rx="0.15" className="wood-groove" />
          <path d="M-6.1 6.1-5.9 5.9H5.9L6.1 6.1Z" className="wood-molding" />
          <path d="M-6.1 6.1H6.1M-6.1 6.1-5.9 5.9" className="wood-joint" />
          <circle cx="7.2" cy="7.2" r="0.77" className="wood-groove" />
          <circle cx="7.2" cy="7.2" r="0.64" className="cup-hole" />
        </g>
      ))}
    </svg>
  );
}
