import { getTranslations } from "next-intl/server";
import { ownPoses, sharedPoses, type JointPose } from "../data/metricPoses";

const line = (points: readonly (readonly [number, number])[]) => `M${points.join("L")}`;

// The body goes from the feet to the shoulder, and the arm starts there.
function Pose({ pose }: { pose: JointPose }) {
  const [ankle, knee, hip, shoulder, elbow, wrist, [headX, headY]] = pose;

  return (
    <li>
      <svg viewBox="36 -10 270 244">
        <path d={line([ankle, knee, hip, shoulder]) + line([shoulder, elbow, wrist])} />
        <circle cx={headX} cy={headY} r="13" />
      </svg>
    </li>
  );
}

/** Every exercise of Forma, drawn with the coordinates of its own code. */
export async function PoseSheet() {
  const t = await getTranslations("behind.poses");

  return (
    <figure className="poses">
      {[
        { id: "own", poses: ownPoses },
        { id: "shared", poses: sharedPoses },
      ].map(({ id, poses }) => (
        <div key={id} data-poses={id}>
          <p>{t(id as "own" | "shared", { count: poses.length })}</p>
          <ul aria-hidden="true">
            {poses.map((pose, index) => (
              <Pose key={index} pose={pose} />
            ))}
          </ul>
        </div>
      ))}
      <figcaption>{t("note")}</figcaption>
    </figure>
  );
}
