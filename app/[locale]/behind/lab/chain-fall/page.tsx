import type { Metadata } from "next";
import { ChainFall } from "../../../../../components/ChainFall";
import { Experiment } from "../../../../../components/Experiment";
import { getExperimentMetadata } from "../../../../../lib/behindMetadata";
import "../../../../inner-page.css";
import "../../../../behind.css";
import "../../../../lab-drawings.css";
import "../../../../lab.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/behind/lab/chain-fall">): Promise<Metadata> {
  return getExperimentMetadata("chain-fall", (await params).locale);
}

export default function ChainFallPage() {
  return (
    <div className="inner-page">
      <Experiment id="chain-fall">
        <ChainFall />
      </Experiment>
    </div>
  );
}
