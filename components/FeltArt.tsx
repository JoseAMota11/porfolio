// The western border and the coast of the Dominican Republic, simplified.
const COUNTRY =
  "M173 388 204 354 250 358 320 346 374 373 449 397 517 393 547 411 552 453 576 483 640 474 687 466 698 480 680 502 606 500 604 526 667 535 735 544 776 549 822 584 867 629 844 683 812 682 804 718 780 715 751 676 667 664 604 663 534 667 497 708 415 715 404 674 378 674 340 704 310 700 313 731 266 791 241 843 187 811 173 753 181 687 120 624 173 619 177 566 146 553 199 505 165 473 187 432Z";

// Each one grows from the crown of the palm.
const FRONDS = [
  "M0 0C-50 -75 -140 -90 -215 -35 -145 -45 -80 -30 0 0Z",
  "M0 0C-75 -30 -160 0 -190 85 -135 35 -75 15 0 0Z",
  "M0 0C-20 -85 -85 -135 -165 -135 -105 -100 -55 -60 0 0Z",
  "M0 0C15 -85 80 -130 160 -120 100 -90 55 -55 0 0Z",
  "M0 0C55 -70 140 -75 205 -15 140 -30 75 -25 0 0Z",
  "M0 0C75 -20 145 20 165 105 115 50 65 20 0 0Z",
];

const WAVES = [
  { x: 640, y: 372, crests: 3 },
  { x: 760, y: 436, crests: 4 },
  { x: 960, y: 540, crests: 2 },
  { x: 985, y: 640, crests: 2 },
  { x: 900, y: 740, crests: 3 },
  { x: 440, y: 790, crests: 4 },
];

function CodeWindow() {
  return (
    <g transform="translate(78 92) rotate(-5)">
      <rect className="felt-print" width="400" height="236" rx="22" />
      <path className="felt-cut" strokeWidth="10" d="M0 50H400M26 26H64M82 26H104" />
      <path className="felt-cut" strokeWidth="20" d="M82 106 40 143 82 180M134 98 106 188M158 106 200 143 158 180" />
      <path className="felt-cut" strokeWidth="14" d="M244 102H356M268 143H330M244 184H300" />
    </g>
  );
}

function Palm() {
  return (
    <g>
      <path className="felt-print" d="M880 340C930 296 1060 296 1112 340Z" />
      <path className="felt-print" d="M978 322C990 250 968 200 912 156L934 142C1000 186 1024 250 1012 322Z" />
      <path className="felt-cut" strokeWidth="8" d="M962 206 984 190M982 248 1008 238M986 290 1014 286" />
      <g className="felt-print" transform="translate(920 152)">
        {FRONDS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </g>
  );
}

function Country() {
  return (
    <g>
      <g transform="translate(60 0)">
        <clipPath id="felt-country">
          <path d={COUNTRY} />
        </clipPath>
        {/* The quarters of the flag. */}
        <g clipPath="url(#felt-country)">
          <path className="felt-print" d="M0 300H422V528H0ZM470 576H900V900H470Z" />
          <path className="felt-print-soft" d="M470 300H900V528H470ZM0 576H422V900H0Z" />
        </g>
        <path className="felt-line" strokeWidth="10" strokeLinejoin="round" d={COUNTRY} />
      </g>
      {WAVES.map(({ x, y, crests }) => (
        <path
          key={y}
          className="felt-line"
          strokeWidth="10"
          d={`M${x} ${y}${"q17 -22 34 0t34 0".repeat(crests)}`}
        />
      ))}
    </g>
  );
}

function Dumbbell() {
  return (
    <g className="felt-print" transform="translate(275 1000) rotate(-16)">
      <rect x="-205" y="-16" width="410" height="32" rx="12" />
      <rect x="-174" y="-68" width="40" height="136" rx="14" />
      <rect x="-126" y="-100" width="50" height="200" rx="16" />
      <rect x="76" y="-100" width="50" height="200" rx="16" />
      <rect x="134" y="-68" width="40" height="136" rx="14" />
    </g>
  );
}

/** The drum and the metal scraper of merengue. */
function Instruments() {
  return (
    <g>
      <g transform="translate(745 1010) rotate(8)">
        <path className="felt-print" d="M-125 -74C-50 -96 50 -96 125 -74V74C50 96 -50 96 -125 74Z" />
        <path
          className="felt-cut"
          strokeWidth="10"
          strokeLinejoin="round"
          d="M-118 -66 -78 78 -39 -82 0 84 39 -82 78 78 118 -66"
        />
        <rect className="felt-print" x="-158" y="-98" width="38" height="196" rx="17" />
        <rect className="felt-print" x="120" y="-98" width="38" height="196" rx="17" />
      </g>
      <g transform="translate(1020 1000) rotate(14)">
        <path className="felt-print" d="M-46 -112 -20 -146H20L46 -112V112L20 146H-20L-46 112Z" />
        <path
          className="felt-cut"
          strokeWidth="9"
          d="M-28 -92H28M-28 -66H28M-28 -40H28M-28 -14H28M-28 12H28M-28 38H28M-28 64H28M-28 90H28"
        />
        <path className="felt-line" strokeWidth="18" strokeLinejoin="round" d="M46 -66H88V66H46" />
      </g>
    </g>
  );
}

/**
 * Printed on the felt of the game: the country, code, the gym and merengue. The
 * chain only covers the middle, so the four corners stay in sight. No round
 * dots: they would read as pips.
 */
export function FeltArt() {
  return (
    <svg viewBox="0 0 1190 1190" focusable="false" className="felt-art">
      <CodeWindow />
      <Palm />
      <Country />
      <Dumbbell />
      <Instruments />
    </svg>
  );
}
