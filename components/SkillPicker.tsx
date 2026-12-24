"use client";

import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { EvidenceList } from "./EvidenceList";
import type { Evidence } from "./EvidencePiece";

export type PickableSkill = {
  name: string;
  // Projects first, then jobs, then certificates.
  evidence: Evidence[];
};

export type PickerGroup = {
  id: string;
  title: string;
  skills: PickableSkill[];
  // Skills without evidence in `data/`.
  others: string[];
};

type SkillPickerProps = {
  groups: PickerGroup[];
  // Every project and job that backs at least one skill.
  board: Evidence[];
};

const KINDS = ["project", "job", "certificate"] as const;

export function SkillPicker({ groups, board }: SkillPickerProps) {
  const t = useTranslations("skills");
  const format = useFormatter();
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const pressed = useRef<{ button: HTMLButtonElement; top: number } | null>(null);
  const result = useRef<HTMLLIElement>(null);
  const boardResult = useRef<HTMLDivElement>(null);

  const selected = groups
    .flatMap((group) => group.skills)
    .find((skill) => skill.name === selectedName);
  const tiles = selected?.evidence.filter(({ kind }) => kind !== "certificate") ?? [];
  const certificates = selected?.evidence.filter(({ kind }) => kind === "certificate") ?? [];
  const certificatesLabel = t("certificateCount", { count: certificates.length });
  const liftedIds = selected?.evidence.map(({ id }) => id);

  // On small screens the result opens under the pressed skill and the previous
  // one closes. Keep the button under the finger, then show the whole result.
  useLayoutEffect(() => {
    if (!pressed.current) return;

    const { button, top } = pressed.current;
    pressed.current = null;
    const shift = button.getBoundingClientRect().top - top;
    if (shift !== 0) window.scrollBy({ top: shift, behavior: "instant" });
    if (!selectedName) return;
    // Only one of the two is displayed. Hidden elements do not scroll.
    result.current?.scrollIntoView({ block: "nearest" });
    boardResult.current?.scrollIntoView({ block: "nearest" });
  }, [selectedName]);

  function toggle(name: string, button: HTMLButtonElement) {
    pressed.current = { button, top: button.getBoundingClientRect().top };
    setSelectedName((current) => (current === name ? null : name));
  }

  function count(evidence: Evidence[], kind: Evidence["kind"]) {
    return evidence.filter((piece) => piece.kind === kind).length;
  }

  function describe(evidence: Evidence[], withNames = false) {
    return format.list(
      KINDS.filter((kind) => count(evidence, kind) > 0).map((kind) => {
        const total = t(`${kind}Count`, { count: count(evidence, kind) });
        if (!withNames || kind === "certificate") return total;
        const names = evidence.filter((piece) => piece.kind === kind).map(({ name }) => name);
        return t("namedCount", { count: total, names: names.join(", ") });
      }),
    );
  }

  // The two strongest kinds fit on the button. The result shows the rest.
  function summarize(evidence: Evidence[]) {
    const kinds = KINDS.filter((kind) => count(evidence, kind) > 0).slice(0, 2);
    return describe(evidence.filter(({ kind }) => kinds.includes(kind)));
  }

  const resultTitle = selected
    ? t("result", { skill: selected.name, evidence: describe(selected.evidence) })
    : t("hint");

  return (
    <div className="skill-picker">
      <p role="status" className="sr-only">
        {selected &&
          t("result", { skill: selected.name, evidence: describe(selected.evidence, true) })}
      </p>

      <div className="skill-groups">
        {groups.map((group) => (
          <div key={group.id} className="skill-group">
            <h3 id={`skills-${group.id}-title`}>{group.title}</h3>
            {group.skills.length > 0 && (
              <ul aria-labelledby={`skills-${group.id}-title`} className="skill-list">
                {group.skills.map(({ name, evidence }) => (
                  <Fragment key={name}>
                    <li>
                      <button
                        type="button"
                        aria-pressed={name === selectedName}
                        onClick={(event) => toggle(name, event.currentTarget)}
                        className="skill"
                      >
                        <span className="skill-name">{name}</span>{" "}
                        <span className="skill-proof">{summarize(evidence)}</span>
                      </button>
                    </li>
                    {/* Small screens: the result opens in the next row. */}
                    {name === selectedName && (
                      <li ref={result} className="skill-result">
                        <EvidenceList
                          label={resultTitle}
                          tiles={tiles}
                          certificates={certificates}
                          certificatesLabel={certificatesLabel}
                          liftedIds={liftedIds}
                        />
                      </li>
                    )}
                  </Fragment>
                ))}
              </ul>
            )}
            {group.others.length > 0 && (
              <p className="skill-others">
                {group.skills.length > 0
                  ? t("also", { skills: format.list(group.others) })
                  : format.list(group.others)}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Large screens: every project and job stays on the table. */}
      <div ref={boardResult} className="skill-board">
        <p className="skill-board-title">{resultTitle}</p>
        <EvidenceList
          label={resultTitle}
          tiles={board}
          certificates={certificates}
          certificatesLabel={certificatesLabel}
          liftedIds={liftedIds}
        />
      </div>
    </div>
  );
}
