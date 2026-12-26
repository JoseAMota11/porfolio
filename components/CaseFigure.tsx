import type { ReactNode } from "react";
import type { CaseFigureId } from "../data/types";
import { CapChange } from "./CapChange";
import { CentSteps } from "./CentSteps";
import { MessageClaims } from "./MessageClaims";
import { MuscleSets } from "./MuscleSets";
import { SalarySlip } from "./SalarySlip";
import { SquatRep } from "./SquatRep";
import { StudyGap } from "./StudyGap";
import { TwoReaders } from "./TwoReaders";
import { TwoVersions } from "./TwoVersions";

// Every id has its drawing, or the build fails.
const figures: Record<CaseFigureId, () => Promise<ReactNode>> = {
  "salary-slip": SalarySlip,
  "cap-change": CapChange,
  "cent-steps": CentSteps,
  "two-readers": TwoReaders,
  "two-versions": TwoVersions,
  "squat-rep": SquatRep,
  "muscle-sets": MuscleSets,
  "message-claims": MessageClaims,
  "study-gap": StudyGap,
};

export function CaseFigure({ id }: { id: CaseFigureId }) {
  const Figure = figures[id];
  return <Figure />;
}
