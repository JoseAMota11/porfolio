import Image from "next/image";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { areas, certifications } from "../data/certifications";
import type { CertificationArea } from "../data/types";
import { ExternalLink } from "./ExternalLink";
import { PlatformLogo } from "./PlatformLogo";
import { Section } from "./Section";

export async function Certifications() {
  const [locale, t, format] = await Promise.all([
    getLocale(),
    getTranslations("certifications"),
    getFormatter(),
  ]);

  // Newest first; credential IDs are intentionally never rendered.
  const sorted = [...certifications].sort(
    (a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id),
  );
  const areaIds = Object.keys(areas) as CertificationArea[];

  const platformCount = new Set(sorted.map((cert) => cert.issuer)).size;
  const newestYear = sorted[0].date.slice(0, 4);
  const oldestYear = sorted[sorted.length - 1].date.slice(0, 4);
  const stats = [
    { label: t("total"), value: sorted.length },
    { label: t("platforms"), value: platformCount },
    { label: t("years"), value: `${oldestYear}–${newestYear}` },
  ];

  return (
    <Section id="certifications" title={t("title")}>
      <dl aria-label={t("summaryLabel")} className="flex flex-wrap gap-x-6">
        {stats.map((stat) => (
          <div key={stat.label} className="flex gap-2">
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>

      {areaIds.map((area) => {
        const headingId = `certifications-${area}-title`;

        return (
          <div key={area} className="space-y-4">
            <h3 id={headingId} className="text-xl">
              {areas[area].label[locale]}
            </h3>
            <ul
              aria-labelledby={headingId}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {sorted
                .filter((cert) => cert.area === area)
                .map((cert) => (
                  <li key={cert.id} className="space-y-1">
                    <div className="relative aspect-4/3">
                      <Image
                        src={cert.image}
                        alt={t("imageAlt", { title: cert.title })}
                        fill
                        sizes="(min-width: 1024px) 310px, (min-width: 640px) 50vw, 100vw"
                        className="object-contain"
                      />
                    </div>
                    <p>
                      <ExternalLink href={cert.credentialUrl}>
                        {cert.title}
                      </ExternalLink>
                    </p>
                    <p className="flex items-center gap-2">
                      <PlatformLogo platform={cert.issuer} />
                      {cert.issuer}
                    </p>
                    <p>
                      <time dateTime={cert.date}>
                        {format.dateTime(new Date(`${cert.date}-01T00:00:00Z`), {
                          month: "long",
                          year: "numeric",
                          timeZone: "UTC",
                        })}
                      </time>
                    </p>
                  </li>
                ))}
            </ul>
          </div>
        );
      })}
    </Section>
  );
}
