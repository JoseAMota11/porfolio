import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { salarySlip } from "../data/cases/devengo";
import { projects } from "../data/projects";
import { formatPesos } from "../lib/money";
import { ExternalLink } from "./ExternalLink";

const { gross, contributions, taxBase, tax, net } = salarySlip;
const CALCULATOR = `${projects.find(({ id }) => id === "devengo")?.websiteUrl}calculadoras/salario`;

/** The calculation of Devengo as a pay slip, with the source of each deduction. */
export async function SalarySlip() {
  const [locale, t, format] = await Promise.all([
    getLocale(),
    getTranslations("caseStudy.slip"),
    getFormatter(),
  ]);
  const date = format.dateTime(new Date("2026-02-01T00:00:00Z"), {
    dateStyle: "long",
    timeZone: "UTC",
  });

  const deduction = ({ concept, how, cents, sources }: typeof tax) => (
    <tr key={concept.en}>
      <th scope="row">
        {concept[locale]}
        <span className="slip-how">{how[locale]}</span>
      </th>
      <td className="slip-sources">
        {sources.map(({ label, url }) => (
          <ExternalLink key={label} href={url}>
            {label}
          </ExternalLink>
        ))}
      </td>
      <td className="slip-amount">−{formatPesos(cents)}</td>
    </tr>
  );

  return (
    <figure className="slip">
      <table>
        <caption>{t("caption", { gross: formatPesos(gross.cents), date })}</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">{t("concept")}</th>
            <th scope="col">{t("source")}</th>
            <th scope="col">{t("amount")}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">{gross.concept[locale]}</th>
            <td className="slip-sources" />
            <td className="slip-amount">{formatPesos(gross.cents)}</td>
          </tr>
          {contributions.map(deduction)}
          <tr className="slip-base">
            <th scope="row">{taxBase.concept[locale]}</th>
            <td className="slip-sources" />
            <td className="slip-amount">{formatPesos(taxBase.cents)}</td>
          </tr>
          {deduction(tax)}
          <tr className="slip-net">
            <th scope="row">{net.concept[locale]}</th>
            <td className="slip-sources" />
            <td className="slip-amount">{formatPesos(net.cents)}</td>
          </tr>
        </tbody>
      </table>
      <figcaption>
        {t.rich("note", {
          demo: (chunks) => <ExternalLink href={CALCULATOR}>{chunks}</ExternalLink>,
        })}
      </figcaption>
    </figure>
  );
}
