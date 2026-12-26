import type { ReactNode } from "react";
import type { MetricFigureId } from "../data/types";
import { ClaimLines } from "./ClaimLines";
import { CodeField } from "./CodeField";
import { PoseSheet } from "./PoseSheet";
import { SessionDoor } from "./SessionDoor";

// Every id has its drawing, or the build fails.
const figures: Record<MetricFigureId, () => Promise<ReactNode>> = {
  "pose-sheet": PoseSheet,
  "session-door": SessionDoor,
  "code-field": CodeField,
  "claim-lines": ClaimLines,
};

export function MetricFigure({ id }: { id: MetricFigureId }) {
  const Figure = figures[id];
  return <Figure />;
}
