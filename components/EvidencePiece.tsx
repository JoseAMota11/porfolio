import { useTranslations } from "next-intl";
import type { TileEnds } from "../data/types";
import { Tile } from "./Tile";

export type Evidence =
  | { kind: "project" | "job"; id: string; name: string; ends: TileEnds }
  | { kind: "certificate"; id: string; name: string; issuer: string };

type EvidencePieceProps = {
  evidence: Evidence;
  // "resting" is the state of every tile before a skill is selected.
  state: "resting" | "lifted" | "lowered";
};

export function EvidencePiece({ evidence, state }: EvidencePieceProps) {
  const t = useTranslations("skills");

  if (evidence.kind === "certificate") {
    return (
      <li data-kind="certificate" data-state={state} className="evidence">
        <Tile>
          <span className="evidence-certificate">
            <span className="evidence-name">{evidence.name}</span>
            <span>{t("certificate", { issuer: evidence.issuer })}</span>
          </span>
        </Tile>
      </li>
    );
  }

  return (
    <li data-kind={evidence.kind} data-state={state} className="evidence">
      <Tile
        ends={evidence.ends}
        caption={
          <span className="evidence-text">
            <span className="evidence-name">{evidence.name}</span>
            <span>{t(evidence.kind)}</span>
          </span>
        }
      />
    </li>
  );
}
