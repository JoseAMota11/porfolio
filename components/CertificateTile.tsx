import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { Tile } from "./Tile";
import { TileBack } from "./TileBack";
import { UnbrokenHyphens } from "./UnbrokenHyphens";

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string; // YYYY-MM
  dateLabel: string;
  area: string;
  credentialUrl?: string;
  image: string;
  featured: boolean;
};

type CertificateTileProps = {
  certificate: Certificate;
  // Place in the shuffle. It does not change when the tiles are filtered.
  index: number;
  isFaceUp: boolean;
  onPress: (certificate: Certificate, button: HTMLButtonElement) => void;
};

// How each tile was left on the table. The lengths share no factor, so the
// pattern takes 77 tiles to repeat.
const ANGLES = [-6, 9, -2, 13, -11, 4, -8, 7, -14, 2, 10];
const SHIFTS = [
  [-5, 4],
  [6, -3],
  [1, 7],
  [-7, -4],
  [4, 2],
  [-2, -7],
  [7, 5],
];

export function CertificateTile({
  certificate,
  index,
  isFaceUp,
  onPress,
}: CertificateTileProps) {
  const t = useTranslations("certifications");
  const { title, issuer, date, featured } = certificate;
  const [shiftX, shiftY] = SHIFTS[index % SHIFTS.length];
  const style = {
    "--angle": `${ANGLES[index % ANGLES.length]}deg`,
    "--shift-x": `${shiftX}px`,
    "--shift-y": `${shiftY}px`,
    "--order": index,
  } as CSSProperties;

  return (
    // ChainEntrance marks the featured ones before React hydrates.
    <li
      className="certificate"
      data-lead={featured && index === 0}
      style={style}
      suppressHydrationWarning
    >
      <Tile
        // The featured ones are never turned over.
        back={featured ? undefined : <TileBack />}
        side={isFaceUp ? "up" : "down"}
        aria-haspopup={isFaceUp ? "dialog" : undefined}
        onClick={(event) => onPress(certificate, event.currentTarget)}
      >
        <span className="certificate-title">
          <UnbrokenHyphens>{title}</UnbrokenHyphens>
        </span>
        <span className="certificate-meta">
          <span>{issuer}</span>
          <span className="sr-only">, </span>
          <span>{date.slice(0, 4)}</span>
        </span>
        <span className="sr-only">. {isFaceUp ? t("openDetails") : t("turnOver")}</span>
      </Tile>
    </li>
  );
}
