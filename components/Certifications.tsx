import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { areas, certifications } from "../data/certifications";
import type { CertificationArea } from "../data/types";
import { CertificateTable } from "./CertificateTable";
import type { Certificate } from "./CertificateTile";

// Newest first.
const sorted = [...certifications].sort(
  (a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id),
);

const countBy = (issuer: string) => sorted.filter((cert) => cert.issuer === issuer).length;

const platforms = [...new Set(sorted.map(({ issuer }) => issuer))].sort(
  (a, b) => countBy(b) - countBy(a),
);

const areaIds = Object.keys(areas) as CertificationArea[];

export async function Certifications() {
  const [locale, t, format] = await Promise.all([
    getLocale(),
    getTranslations("certifications"),
    getFormatter(),
  ]);

  // Credential ids stay on the server: they are never rendered.
  const certificates = sorted.map(
    ({ id, title, issuer, date, area, credentialUrl, image, featured }): Certificate => ({
      id,
      title,
      issuer,
      date,
      dateLabel: format.dateTime(new Date(`${date}-01T00:00:00Z`), {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }),
      area,
      credentialUrl,
      image,
      featured,
    }),
  );

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="certifications page-width"
    >
      <div className="section-intro">
        <h2 id="certifications-title">{t("title")}</h2>
        <p>
          {t("summary", {
            count: sorted.length,
            platforms: platforms.length,
            from: sorted[sorted.length - 1].date.slice(0, 4),
            to: sorted[0].date.slice(0, 4),
          })}{" "}
          {t("hint")}
        </p>
      </div>
      <CertificateTable
        certificates={certificates}
        platforms={platforms.map((name) => ({ value: name, label: name }))}
        areas={areaIds.map((area) => ({ value: area, label: areas[area].shortLabel[locale] }))}
      />
    </section>
  );
}
