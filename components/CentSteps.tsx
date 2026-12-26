import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { centSteps } from "../data/cases/devengo";
import { formatPesos } from "../lib/money";

const { firstGross, nets } = centSteps;
const lowest = Math.min(...nets);
const highest = Math.max(...nets);
// The cent of gross where the net falls.
const drop = nets.findIndex((net, index) => index > 0 && net < nets[index - 1]);

// One unit per cent on both axes. The net grows upwards.
const y = (net: number) => highest - net;
const flight = (from: number, to: number) =>
  nets
    .slice(from, to)
    .map((net, step) => `${step === 0 ? "M" : "L"}${from + step} ${y(net)}H${from + step + 1}`)
    .join("");

/** Net salary, cent by cent of gross, as the stairs it really makes. */
export async function CentSteps() {
  const t = await getTranslations("caseStudy.steps");
  const label = (index: number) => (
    <>
      <span>
        {t("gross")} {formatPesos(firstGross + index)}
      </span>
      <strong>
        {t("net")} {formatPesos(nets[index])}
      </strong>
    </>
  );

  return (
    <figure className="cent-steps">
      <div
        aria-hidden="true"
        className="cent-stairs"
        style={{ "--drop": drop / nets.length } as CSSProperties}
      >
        <p className="cent-before">{label(drop - 1)}</p>
        <svg viewBox={`0 0 ${nets.length} ${highest - lowest}`} preserveAspectRatio="none">
          <path d={flight(0, drop)} />
          <path d={flight(drop, nets.length)} />
          <path d={`M${drop} ${y(nets[drop - 1])}V${y(nets[drop])}`} className="cent-drop" />
        </svg>
        <p className="cent-after">{label(drop)}</p>
      </div>
      <figcaption>
        {t("caption", {
          from: formatPesos(firstGross),
          to: formatPesos(firstGross + nets.length - 1),
        })}
      </figcaption>
      {/* The same figures for whoever can't see the drawing. */}
      <div className="sr-only">
        <table>
          <thead>
            <tr>
              <th scope="col">{t("gross")}</th>
              <th scope="col">{t("net")}</th>
            </tr>
          </thead>
          <tbody>
            {nets.map((net, index) => (
              <tr key={index}>
                <th scope="row">{formatPesos(firstGross + index)}</th>
                <td>{formatPesos(net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
