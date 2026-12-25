import { getLocale, getTranslations } from "next-intl/server";
import { areas } from "../data/certifications";
import type { CertificationArea } from "../data/types";
import { getCertificates } from "../lib/certificates";
import { CertificateTable } from "./CertificateTable";

const areaIds = Object.keys(areas) as CertificationArea[];

/** The whole boneyard, with its filters. */
export async function CertificateCatalog() {
  const [locale, t, certificates] = await Promise.all([
    getLocale(),
    getTranslations("certifications"),
    getCertificates(),
  ]);
  const countBy = (platform: string) =>
    certificates.filter(({ issuer }) => issuer === platform).length;
  const platforms = [...new Set(certificates.map(({ issuer }) => issuer))].sort(
    (a, b) => countBy(b) - countBy(a),
  );
  const years = certificates.map(({ date }) => date.slice(0, 4)).sort();

  return (
    <section aria-labelledby="catalog-title" className="certifications catalog page-width">
      <a href={`/${locale}#certifications`} className="quiet-link catalog-back">
        {t("backHome")}
      </a>
      <div className="section-intro">
        <h1 id="catalog-title">{t("title")}</h1>
        <p>
          {t("summary", {
            count: certificates.length,
            platforms: platforms.length,
            from: years[0],
            to: years[years.length - 1],
          })}{" "}
          {t("hint")}
        </p>
      </div>
      <CertificateTable
        certificates={certificates}
        platforms={platforms.map((name) => ({ value: name, label: name }))}
        areas={areaIds.map((area) => ({ value: area, label: areas[area][locale] }))}
      />
    </section>
  );
}
