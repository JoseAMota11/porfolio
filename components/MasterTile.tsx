import { getLocale, getTranslations } from "next-intl/server";
import { capabilities } from "../data/capabilities";
import { certifications } from "../data/certifications";
import { experience } from "../data/experience";
import { skills } from "../data/skills";
import { getTechnologiesOf, technologies } from "../lib/capabilities";
import { layChain } from "../lib/capabilityChain";
import { formatFigure, getMetric } from "../lib/metrics";
import { caseStudyPath, metricsPath } from "../lib/pages";
import { findPlace, places } from "../lib/places";
import { CapabilityTable } from "./CapabilityTable";
import type { CapabilityView, CertificateView, PlaceView, TechnologyView } from "./CapabilityAnswer";

function pickCertificates(ids: readonly string[] = []): CertificateView[] {
  return ids.map((id) => {
    const certificate = certifications.find((candidate) => candidate.id === id);
    if (!certificate) throw new Error(`Unknown certificate in data/: ${id}`);
    return { id, title: certificate.title, issuer: certificate.issuer };
  });
}

/** "The master tile": what José can do, and where he did it. It is the skills section. */
export async function MasterTile() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("skills")]);
  const home = `/${locale}`;
  const getPlaceUrl = (id: string, section?: string) => {
    const { source, kind } = findPlace(id);
    if (kind === "job") return `#${source}`;
    return `${home}${caseStudyPath(source)}${section ? `#${section}` : ""}`;
  };

  const capabilityViews = capabilities.map(
    ({ id, name, statement, proofs, technologies: used, certificates }): CapabilityView => ({
      id,
      name: name[locale],
      statement: statement[locale],
      proofs: proofs.map(({ place, fact, section, metric }) => ({
        place,
        fact: fact[locale],
        url: getPlaceUrl(place, section),
        figure: metric && {
          text: `${formatFigure(getMetric(metric), locale)} ${getMetric(metric).unit[locale]}`,
          url: `${home}${metricsPath}#${metric}`,
        },
      })),
      technologies: [...used],
      certificates: pickCertificates(certificates),
    }),
  );
  const placeViews = places.map(
    ({ id, name, kind, contribution }): PlaceView => ({
      id,
      name,
      kind,
      contribution,
      role: experience.find((job) => job.id === id)?.role[locale],
      url: getPlaceUrl(id),
      technologies: getTechnologiesOf(id),
    }),
  );
  const technologyViews = technologies.flatMap(({ name, evidence }): TechnologyView[] =>
    evidence
      ? [
          {
            name,
            places: evidence.places ?? [],
            environment: (evidence.environment ?? []).map(({ place, note }) => ({
              place,
              note: note[locale],
            })),
            certificates: pickCertificates(evidence.certificates),
          },
        ]
      : [],
  );
  const groups = skills.map(({ id, title, items }) => ({
    id,
    title: title[locale],
    names: items.filter(({ evidence }) => evidence).map(({ name }) => name),
    others: items.filter(({ evidence }) => !evidence).map(({ name }) => name),
  }));

  return (
    <section id="skills" aria-labelledby="skills-title" className="master second-tone page-width">
      <CapabilityTable
        heading={
          <div className="master-intro">
            <h2 id="skills-title">{t("title")}</h2>
            <p>{t("hint")}</p>
          </div>
        }
        capabilities={capabilityViews}
        places={placeViews}
        technologies={technologyViews}
        groups={groups}
        layout={layChain()}
        certificatesUrl={`${home}/certifications`}
      />
    </section>
  );
}
