import type { Ref } from "react";
import { useTranslations } from "next-intl";
import type { TileEnds } from "../data/types";
import { Tile } from "./Tile";
import { UnbrokenHyphens } from "./UnbrokenHyphens";

export type Evidence =
  | { kind: "project" | "job"; id: string; name: string; ends: TileEnds }
  | { kind: "certificate"; id: string; name: string; issuer: string };

type EvidencePieceProps = {
  evidence: Evidence;
  // "resting" is the state of every tile before a skill is selected.
  state: "resting" | "lifted" | "lowered";
  // Given to a piece that can receive the focus from a script.
  focusRef?: Ref<HTMLLIElement>;
};

export function EvidencePiece({ evidence, state, focusRef }: EvidencePieceProps) {
  const t = useTranslations("skills");

  if (evidence.kind === "certificate") {
    return (
      <li
        ref={focusRef}
        tabIndex={focusRef ? -1 : undefined}
        data-kind="certificate"
        data-state={state}
        className="evidence"
      >
        <Tile>
          <span className="evidence-certificate">
            <span className="evidence-name">
              <UnbrokenHyphens>{evidence.name}</UnbrokenHyphens>
            </span>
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
