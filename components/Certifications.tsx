import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { areas, certifications } from "../data/certifications";
import type { CertificationArea } from "../data/types";
import {
  CertificationsExplorer,
  type AreaItem,
  type CertificationItem,
  type PlatformSummary,
} from "./CertificationsExplorer";
import { Section } from "./Section";

export async function Certifications() {
  const [locale, t, format] = await Promise.all([
    getLocale(),
    getTranslations("certifications"),
    getFormatter(),
  ]);

  // Newest first; credential IDs are intentionally left out.
  const items: CertificationItem[] = [...certifications]
    .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id))
    .map((cert) => ({
      id: cert.id,
      title: cert.title,
      issuer: cert.issuer,
      area: cert.area,
      dateLabel: format.dateTime(new Date(`${cert.date}-01T00:00:00Z`), {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }),
      credentialUrl: cert.credentialUrl,
      image: cert.image,
      featured: cert.featured,
    }));

  const platformCounts = new Map<string, number>();
  for (const cert of items) {
    platformCounts.set(cert.issuer, (platformCounts.get(cert.issuer) ?? 0) + 1);
  }
  const platforms: PlatformSummary[] = [...platformCounts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const yearValues = certifications.map((cert) => Number(cert.date.slice(0, 4)));
  const minYear = Math.min(...yearValues);
  const maxYear = Math.max(...yearValues);
  const yearRange = minYear === maxYear ? `${minYear}` : `${minYear}–${maxYear}`;

  const areaItems: AreaItem[] = (Object.keys(areas) as CertificationArea[]).map(
    (id) => ({
      id,
      label: areas[id].label[locale],
      shortLabel: areas[id].shortLabel[locale],
    }),
  );

  const stats = [
    { label: t("total"), value: String(items.length) },
    { label: t("platforms"), value: String(platforms.length) },
    { label: t("years"), value: yearRange },
  ];

  return (
    <Section id="certifications" title={t("title")}>
      <dl
        aria-label={t("summaryLabel")}
        className="reveal-up tactile-card grid grid-cols-3 divide-x-2 divide-border rounded-2xl"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse gap-1 p-4 sm:p-6">
            <dt className="text-xs font-medium tracking-wide text-muted uppercase sm:text-sm">
              {stat.label}
            </dt>
            <dd className="font-heading text-2xl font-bold text-accent sm:text-4xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <CertificationsExplorer
        items={items}
        platforms={platforms}
        areas={areaItems}
      />
    </Section>
  );
}
