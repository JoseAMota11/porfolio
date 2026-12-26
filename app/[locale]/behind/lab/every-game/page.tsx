import type { Metadata } from "next";
import { EveryGame } from "../../../../../components/EveryGame";
import { DealTable } from "../../../../../components/DealTable";
import { Experiment } from "../../../../../components/Experiment";
import { getExperimentMetadata } from "../../../../../lib/behindMetadata";
import "../../../../inner-page.css";
import "../../../../behind.css";
import "../../../../lab-drawings.css";
import "../../../../lab.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/behind/lab/every-game">): Promise<Metadata> {
  return getExperimentMetadata("every-game", (await params).locale);
}

export default function EveryGamePage() {
  return (
    <div className="inner-page">
      <Experiment id="every-game" results={<DealTable />}>
        <EveryGame />
      </Experiment>
    </div>
  );
}
