import { getLocale, getTranslations } from "next-intl/server";
import { squat } from "../data/cases/forma";

const { floor, angle, top, bottom, instants } = squat;
const between = (from: number, to: number, depth: number) => from + (to - from) * depth;

/** One rep of Forma, drawn at four instants with its own coordinates. */
export async function SquatRep() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("caseStudy.squat")]);

  return (
    <figure className="squat">
      <ol>
        {instants.map(({ name, depth }) => {
          const at = (joint: keyof typeof top) =>
            top[joint].map((value, axis) => between(value, bottom[joint][axis], depth));
          const line = (...joints: (keyof typeof top)[]) =>
            joints.map((joint) => at(joint).join(",")).join(" ");
          const [headX, headY] = at("head");
          const [barX, barY] = at("bar");

          return (
            <li key={name.en}>
              <svg viewBox="122 10 112 224" aria-hidden="true">
                <path d={`M122 ${floor + 4}h112`} className="squat-floor" />
                <polyline points={line("ankle", "knee", "hip", "shoulder")} />
                <polyline points={line("hip", "knee")} className="squat-thigh" />
                <polyline points={line("shoulder", "elbow", "wrist")} className="squat-arm" />
                <circle cx={headX} cy={headY} r="11" className="squat-head" />
                <circle cx={barX} cy={barY} r="13" className="squat-bar" />
              </svg>
              <p>
                {name[locale]}
                <strong>{t("knee", { angle: Math.round(between(angle.top, angle.bottom, depth)) })}</strong>
              </p>
            </li>
          );
        })}
      </ol>
      <figcaption>{t("note")}</figcaption>
    </figure>
  );
}
