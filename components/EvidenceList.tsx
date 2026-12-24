import { CertificateList } from "./CertificateList";
import { EvidencePiece, type Evidence } from "./EvidencePiece";

type EvidenceListProps = {
  label: string;
  // Projects and jobs. They come first and weigh more than certificates.
  tiles: Evidence[];
  certificates: Evidence[];
  certificatesLabel: string;
  // Tiles outside this list are pressed down. Without it, all are at rest.
  liftedIds?: string[];
};

export function EvidenceList({
  label,
  tiles,
  certificates,
  certificatesLabel,
  liftedIds,
}: EvidenceListProps) {
  return (
    <div className="evidence-lists">
      {tiles.length > 0 && (
        <ul aria-label={label} className="evidence-tiles">
          {tiles.map((piece) => (
            <EvidencePiece
              key={piece.id}
              evidence={piece}
              state={!liftedIds ? "resting" : liftedIds.includes(piece.id) ? "lifted" : "lowered"}
            />
          ))}
        </ul>
      )}
      {certificates.length > 0 && (
        // The key folds the list again when another skill is selected.
        <CertificateList
          key={certificates.map(({ id }) => id).join()}
          certificates={certificates}
          label={certificatesLabel}
        />
      )}
    </div>
  );
}
