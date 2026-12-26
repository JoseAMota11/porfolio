import { getLocale } from "next-intl/server";
import { profile } from "../data/profile";
import { ScoreSheet } from "./ScoreSheet";

// Drawn as lines with round ends: four fingers, thumb, palm and wrist.
const HAND = [
  { d: "M150 128 90 142", width: 25 },
  { d: "M150 108 68 114", width: 26 },
  { d: "M150 88 70 84", width: 26 },
  { d: "M150 68 94 56", width: 23 },
  { d: "M182 128 136 164", width: 27 },
  { d: "M168 98H176", width: 82 },
  { d: "M190 98H270", width: 54 },
];

/** A hand that comes in from the right. The sleeve runs past the screen. */
function Hand() {
  return (
    <g>
      <g className="scene-ink">
        {HAND.map(({ d, width }) => (
          <path key={d} d={d} strokeWidth={width + 7} />
        ))}
      </g>
      <g className="scene-skin">
        {HAND.map(({ d, width }) => (
          <path key={d} d={d} strokeWidth={width} />
        ))}
      </g>
      <path className="scene-ink" strokeWidth="3.5" d="M128 119 146 117M124 98H144M128 77 146 80" />
      <rect className="scene-sleeve" x="236" y="54" width="2400" height="88" rx="8" />
      <path className="scene-ink" strokeWidth="3.5" d="M258 56V140" />
    </g>
  );
}

/** Face down, like the back of the certificates: pips would have to mean something. */
function FaceDownTile() {
  return (
    <g>
      <rect className="scene-shadow" y="13" width="132" height="66" rx="9" />
      <rect className="scene-tile-side" y="6" width="132" height="66" rx="9" />
      <rect className="scene-tile" width="132" height="66" rx="9" />
      <g className="scene-mark" transform="translate(50 17) scale(1.07)">
        <rect x="0.75" y="0.75" width="18.5" height="8.5" rx="1.75" />
        <rect x="20.75" y="0.75" width="8.5" height="18.5" rx="1.75" />
        <rect x="10.75" y="20.75" width="18.5" height="8.5" rx="1.75" />
        <rect x="0.75" y="10.75" width="8.5" height="18.5" rx="1.75" />
      </g>
    </g>
  );
}

/**
 * The table seen from above: one hand holds the score sheet and the other plays
 * a tile. Only the sheet and the line beside the flag have content. The rest is a
 * still drawing.
 */
export async function TableScene() {
  const locale = await getLocale();

  return (
    <div className="table-scene">
      <div className="scene-sheet">
        <ScoreSheet />
        <svg viewBox="0 0 260 200" aria-hidden="true" focusable="false" className="scene-holding-hand">
          <Hand />
        </svg>
        <svg viewBox="0 0 28 260" aria-hidden="true" focusable="false" className="scene-pencil">
          <path className="scene-shadow" d="M9 8h20v204l-10 34-10-34z" />
          <path className="scene-paper" d="M4 204h20l-10 36z" />
          <path className="scene-tile" d="M10.7 228h6.6l-3.3 12z" />
          <path className="scene-accent" d="M4 18h20v188H4z" />
          <path className="scene-accent-side" d="M17 18h7v188h-7z" />
          <rect className="scene-paper" x="4" y="0" width="20" height="18" rx="4" />
        </svg>
      </div>

      <div className="scene-play">
        <svg viewBox="0 0 160 160" aria-hidden="true" focusable="false" className="scene-coffee">
          <circle className="scene-shadow" cx="78" cy="86" r="70" />
          <circle className="scene-tile-side" cx="78" cy="78" r="70" />
          <circle className="scene-paper" cx="78" cy="75" r="70" />
          <circle className="scene-ring" cx="78" cy="75" r="55" />
          <path className="scene-ink" strokeWidth="19" d="M112 41 130 23" />
          <path className="scene-skin" strokeWidth="12" d="M112 41 130 23" />
          <circle className="scene-tile" cx="78" cy="75" r="45.5" />
          <circle className="scene-paper" cx="78" cy="75" r="42" />
          <circle className="scene-tile" cx="78" cy="75" r="34" />
          <path className="scene-glint" d="M54 75a24 24 0 0 1 16-22.6" />
        </svg>
        <svg viewBox="-170 0 390 200" aria-hidden="true" focusable="false" className="scene-playing-hand">
          <g transform="translate(-166 66)">
            <FaceDownTile />
          </g>
          <g transform="translate(-22 64) rotate(4)">
            <FaceDownTile />
          </g>
          <Hand />
        </svg>
      </div>

      <div className="scene-origin">
        <span className="scene-flag" aria-hidden="true" />
        <p>{profile.origin[locale]}</p>
      </div>
    </div>
  );
}
