"use client";

import { useId, useState, type CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { dropName, siteFall } from "../lib/lab/topple";
import { FallRow } from "./FallRow";

// In widths of a tile.
const RANGES = {
  gap: { min: 0.05, max: 2, step: 0.01 },
  height: { min: 1.1, max: 2.5, step: 0.05 },
} as const;
const MAX_LETTERS = 14;

const siteSizes = { name: siteFall.name, gap: siteFall.gap, height: siteFall.height };

/**
 * "Chain fall": a name in tiles, where each one rests on the next. The table keeps apart
 * how they start and what the calculation gives. The movement is CSS.
 */
export function ChainFall() {
  const t = useTranslations("lab.fall");
  const id = useId();
  const [sizes, setSizes] = useState(siteSizes);
  const [isFallen, setIsFallen] = useState(false);

  // Without a name there is nothing to drop, so it is the one of the site.
  const tiles = dropName(sizes.name.trim() ? sizes : { ...sizes, name: siteFall.name });
  const count = tiles.length;
  const fallen = tiles.filter(({ lean }) => lean > 0).length;

  function describeStage() {
    if (!isFallen) return t("standing", { count });
    if (fallen === count) return t("fallen", { count });
    // Only the gap between words is wider than the one of the slider.
    const isBetweenWords = tiles[fallen].gapBefore > sizes.gap;
    return t(isBetweenWords ? "cutBetweenWords" : "cut", { count, fallen });
  }

  return (
    <div className="lab-bench fall-bench">
      <div className="fall-scene">
        <FallRow tiles={tiles} height={sizes.height} isFallen={isFallen} />
        <noscript>
          <p className="lab-no-script">{t("still")}</p>
        </noscript>
        <div className="lab-live">
          <button type="button" className="lab-main" onClick={() => setIsFallen(!isFallen)}>
            {t(isFallen ? "stand" : "push")}
          </button>
          <p role="status" className="lab-status">
            {describeStage()}
          </p>
        </div>
      </div>

      <div className="lab-live fall-controls">
        <div className="lab-control">
          <label htmlFor={`${id}-name`}>{t("name")}</label>
          <input
            id={`${id}-name`}
            type="text"
            maxLength={MAX_LETTERS}
            autoComplete="off"
            spellCheck={false}
            value={sizes.name}
            aria-describedby={`${id}-privacy`}
            onChange={(event) => setSizes({ ...sizes, name: event.target.value })}
          />
          <p id={`${id}-privacy`}>{t("privacy")}</p>
        </div>
        {(["gap", "height"] as const).map((size) => {
          const value = t("unit", { value: sizes[size].toFixed(2) });
          const { min, max } = RANGES[size];
          const filled = `${((sizes[size] - min) / (max - min)) * 100}%`;
          return (
            <div key={size} className="lab-control">
              <label htmlFor={`${id}-${size}`}>{t(size)}</label>
              <input
                id={`${id}-${size}`}
                type="range"
                {...RANGES[size]}
                value={sizes[size]}
                aria-valuetext={value}
                style={{ "--filled": filled } as CSSProperties}
                onChange={(event) => setSizes({ ...sizes, [size]: Number(event.target.value) })}
              />
              <p aria-hidden="true">{value}</p>
            </div>
          );
        })}
        <button type="button" onClick={() => setSizes(siteSizes)}>
          {t("reset")}
        </button>
      </div>

      <div className="fall-angles">
        <h2 id={`${id}-angles`}>{t("table")}</h2>
        <table aria-labelledby={`${id}-angles`}>
          <thead>
            <tr>
              <th scope="col">{t("letter")}</th>
              <th scope="col">{t("before")}</th>
              <th scope="col">{t("after")}</th>
            </tr>
          </thead>
          <tbody>
            {tiles.map(({ letter, lean }, index) => (
              <tr key={index}>
                <th scope="row">{letter}</th>
                <td>{t("up")}</td>
                <td>{lean > 0 ? t("degrees", { value: lean.toFixed(1) }) : t("up")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
