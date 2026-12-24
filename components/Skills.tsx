import { getLocale, getTranslations } from "next-intl/server";
import { certifications } from "../data/certifications";
import { experience } from "../data/experience";
import { projects } from "../data/projects";
import { skills } from "../data/skills";
import type { SkillEvidence } from "../data/types";
import type { Evidence } from "./EvidencePiece";
import { SkillPicker } from "./SkillPicker";

const projectPieces: Evidence[] = projects.map(({ id, shortName, tile }) => ({
  kind: "project",
  id,
  name: shortName,
  ends: tile,
}));

const jobPieces: Evidence[] = experience.map(({ id, company, tile }) => ({
  kind: "job",
  id,
  name: company,
  ends: tile,
}));

const certificatePieces: Evidence[] = certifications.map(({ id, title, issuer }) => ({
  kind: "certificate",
  id,
  name: title,
  issuer,
}));

// A wrong id in `data/skills.ts` breaks the build instead of hiding evidence.
function pick(pieces: Evidence[], ids: string[] = []) {
  return ids.map((id) => {
    const piece = pieces.find((candidate) => candidate.id === id);
    if (!piece) throw new Error(`Unknown evidence id in data/skills.ts: ${id}`);
    return piece;
  });
}

const collect = ({ projects, jobs, certificates }: SkillEvidence) => [
  ...pick(projectPieces, projects),
  ...pick(jobPieces, jobs),
  ...pick(certificatePieces, certificates),
];

export async function Skills() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("skills")]);

  const groups = skills.map(({ id, title, items }) => ({
    id,
    title: title[locale],
    skills: items.flatMap(({ name, evidence }) =>
      evidence ? [{ name, evidence: collect(evidence) }] : [],
    ),
    others: items.filter(({ evidence }) => !evidence).map(({ name }) => name),
  }));
  const usedIds = new Set(
    groups.flatMap((group) => group.skills.flatMap(({ evidence }) => evidence.map(({ id }) => id))),
  );
  const board = [...projectPieces, ...jobPieces].filter(({ id }) => usedIds.has(id));

  return (
    <section id="skills" aria-labelledby="skills-title" className="skills page-width">
      <div className="section-intro">
        <h2 id="skills-title">{t("title")}</h2>
        <p className="skills-hint">{t("hint")}</p>
      </div>
      <SkillPicker groups={groups} board={board} />
    </section>
  );
}
