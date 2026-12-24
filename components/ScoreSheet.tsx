import { getTranslations } from "next-intl/server";
import { certifications } from "../data/certifications";
import { experience } from "../data/experience";
import { profile } from "../data/profile";
import { projects } from "../data/projects";

// Every figure is counted from `data/`, so the sheet is never out of date.
const SCORES = [
  { id: "years", count: profile.yearsOfExperience },
  { id: "projects", count: projects.length },
  { id: "jobs", count: experience.length },
  { id: "certificates", count: certifications.length },
] as const;

export async function ScoreSheet() {
  const t = await getTranslations("about.score");

  return (
    <div className="score-sheet">
      <h3>{t("title")}</h3>
      <dl>
        {SCORES.map(({ id, count }) => (
          <div key={id}>
            <dt>{t(id, { count })}</dt>
            <dd>{count}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
