import { Tile } from "./Tile";

type NextPieceProps = { label: string; title: string; href: string };

/** The chain goes on: the last page of a set leads to the first one. */
export function NextPiece({ label, title, href }: NextPieceProps) {
  return (
    <nav aria-label={label} className="next-piece page-width">
      <p>{label}</p>
      <Tile href={href}>{title}</Tile>
    </nav>
  );
}
