"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { referenceSample } from "../data/experiments";
import { addDeal, createDealer, emptySample, tableTiles } from "../lib/lab/games";

const TOTAL = 1000;
// How long it works before letting the page answer, and how often it says how it is going.
const SLICE_MS = 12;
const REPORT_MS = 100;
const MAX_SEED = 2 ** 31 - 1;

/** A thousand deals at random, tried in small slices so the page is never stuck. */
export function RandomDeals() {
  const t = useTranslations("lab.games");
  const id = useId();
  const [seed, setSeed] = useState(String(referenceSample.seed));
  const [sample, setSample] = useState(emptySample);
  const [state, setState] = useState<"idle" | "running" | "done" | "stopped">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function run() {
    const used = Math.min(MAX_SEED, Math.max(0, Math.trunc(Number(seed)) || 0));
    const deal = createDealer(tableTiles, used);
    let total = emptySample;
    let reported = performance.now();

    function work() {
      const until = performance.now() + SLICE_MS;
      while (total.tried < TOTAL && performance.now() < until) {
        total = addDeal(total, tableTiles, deal());
      }
      const isDone = total.tried === TOTAL;
      if (isDone || performance.now() - reported > REPORT_MS) {
        reported = performance.now();
        setSample(total);
      }
      if (isDone) setState("done");
      else timer.current = setTimeout(work);
    }

    setSeed(String(used));
    setSample(emptySample);
    setState("running");
    timer.current = setTimeout(work);
  }

  function stop() {
    clearTimeout(timer.current);
    setState("stopped");
  }

  const isRunning = state === "running";
  const hasResult = (state === "done" || state === "stopped") && sample.tried > 0;

  return (
    <div className="lab-live games-sample">
      <h2>{t("sampleTitle")}</h2>
      <div>
        <p>{t("sampleText")}</p>
        <div className="games-run">
          <div className="lab-control">
            <label htmlFor={`${id}-seed`}>{t("seed")}</label>
            <input
              id={`${id}-seed`}
              type="number"
              inputMode="numeric"
              min={0}
              max={MAX_SEED}
              step={1}
              value={seed}
              readOnly={isRunning}
              aria-describedby={`${id}-hint`}
              onChange={(event) => setSeed(event.target.value)}
            />
          </div>
          {/* One button, so the focus stays on it when the work starts and ends. */}
          <button type="button" className="lab-main" onClick={isRunning ? stop : run}>
            {t(isRunning ? "stop" : "run")}
          </button>
          <p id={`${id}-hint`}>{t("seedHint")}</p>
        </div>
        {/* It takes room only after the button is pressed. */}
        <div data-state={state} className="games-result">
          {isRunning && (
            <div>
              <progress max={TOTAL} value={sample.tried} aria-label={t("progress")} />
              <p aria-hidden="true">{t("tried", { count: sample.tried, total: TOTAL })}</p>
            </div>
          )}
          <div role="status">
            {isRunning && <p className="sr-only">{t("running")}</p>}
            {state === "stopped" && <p>{t("stopped")}</p>}
            {hasResult && (
              <>
                <p className="games-figure">
                  {t("result", { meet: sample.meetAll, tried: sample.tried })}
                </p>
                <p>
                  {t("resultDetail", {
                    block: sample.block,
                    cannotWin: sample.cannotWin,
                    doNotFit: sample.doNotFit,
                  })}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
