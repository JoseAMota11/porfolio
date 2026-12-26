import { getLocale, getTranslations } from "next-intl/server";
import type { CaseBlock as Block } from "../data/types";
import { CaseEvidence } from "./CaseEvidence";
import { CaseFigure } from "./CaseFigure";
import { CaseFlow } from "./CaseFlow";
import { CaseShot } from "./CaseShot";
import { MetricSheet } from "./MetricSheet";

type CaseBlockProps = {
  block: Block;
  // Address of the repository at the commit of the case.
  source: string;
};

const SHOT_SIZES = "(min-width: 90rem) 60rem, (min-width: 64rem) calc(100vw - 28rem), 100vw";

export async function CaseBlock({ block, source }: CaseBlockProps) {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("caseStudy")]);

  switch (block.kind) {
    case "text":
      return (
        <div className="case-text">
          <p>{block.text[locale]}</p>
          <CaseEvidence paths={block.evidence} metrics={block.metrics} source={source} />
        </div>
      );
    case "points":
      return block.points.map(({ title, text, figure, tradeOff, evidence, metrics }) => (
        <div key={title.en} className="case-text case-point">
          <div>
            <h3>{title[locale]}</h3>
            <p>{text[locale]}</p>
            {figure && <CaseFigure id={figure} />}
            {tradeOff && (
              <p>
                <strong>{t("tradeOff")}</strong> {tradeOff[locale]}
              </p>
            )}
          </div>
          <CaseEvidence paths={evidence} metrics={metrics} source={source} />
        </div>
      ));
    case "flow":
      return <CaseFlow zones={block.zones} caption={block.caption} />;
    case "shot":
      return <CaseShot shot={block.shot} sizes={SHOT_SIZES} />;
    case "figure":
      return <CaseFigure id={block.figure} />;
    case "metrics":
      return <MetricSheet ids={block.metrics} inCase />;
  }
}
