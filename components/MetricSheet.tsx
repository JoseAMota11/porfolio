import type { MetricId } from "../data/metrics";
import type { NonEmpty } from "../data/types";
import { getMetric } from "../lib/metrics";
import { MetricEntry } from "./MetricEntry";
import { MetricTrace } from "./MetricTrace";

type MetricSheetProps = {
  ids: NonEmpty<MetricId>;
  // A case shows the same figure, and leads here for how to repeat it.
  inCase?: boolean;
};

/** A sheet of figures. When all were measured on the same day and version, it is said once. */
export function MetricSheet({ ids, inCase = false }: MetricSheetProps) {
  const [first, ...others] = ids.map(getMetric);
  const sameMeasure = others.every(
    ({ commit, measuredOn }) => commit === first.commit && measuredOn === first.measuredOn,
  );

  return (
    <div className="metric-sheet">
      <ul>
        {ids.map((id) => (
          <MetricEntry key={id} id={id} inCase={inCase} showTrace={!sameMeasure} />
        ))}
      </ul>
      {sameMeasure && <MetricTrace metric={first} count={ids.length} />}
    </div>
  );
}
