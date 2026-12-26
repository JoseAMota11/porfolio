import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import type { Contribution } from "../data/types";
import type { Picked } from "./CapabilityTable";

export type CertificateView = { id: string; title: string; issuer: string };

export type CapabilityView = {
  id: string;
  name: string;
  statement: string;
  proofs: { place: string; fact: string; url: string; figure?: { text: string; url: string } }[];
  technologies: string[];
  certificates: CertificateView[];
};

export type PlaceView = {
  id: string;
  name: string;
  kind: "job" | "project";
  contribution: Contribution;
  // The title José had. Only jobs have one.
  role?: string;
  url: string;
  technologies: string[];
};

export type TechnologyView = {
  name: string;
  places: string[];
  environment: { place: string; note: string }[];
  certificates: CertificateView[];
};

type CapabilityAnswerProps = {
  picked: Picked;
  capabilities: CapabilityView[];
  places: PlaceView[];
  technologies: TechnologyView[];
  certificatesUrl: string;
};

const CONTRIBUTIONS: Contribution[] = ["job", "internship", "own", "training", "ai"];

type CertificatesProps = { certificates: CertificateView[]; url: string };

function Certificates({ certificates, url }: CertificatesProps) {
  const t = useTranslations("skills");
  if (certificates.length === 0) return null;
  if (certificates.length === 1) {
    const [{ title, issuer }] = certificates;
    return (
      <p className="master-certificates">
        <a href={url}>{t("certificate", { title, issuer })}</a>
      </p>
    );
  }

  return (
    <details className="master-certificates">
      <summary>{t("certificateCount", { count: certificates.length })}</summary>
      <ul>
        {certificates.map(({ id, title, issuer }) => (
          <li key={id}>
            {title}, {issuer}
          </li>
        ))}
      </ul>
      <a href={url}>{t("viewCertificates")}</a>
    </details>
  );
}

/** What was used, only to be read. The catalog below is the one to pick from. */
function Technologies({ names }: { names: string[] }) {
  const t = useTranslations("skills");
  if (names.length === 0) return null;

  return (
    <div className="master-technologies">
      <h4>{t("technologies")}</h4>
      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

type AnswerProps = { title: string; lead?: ReactNode; children: ReactNode };

function Answer({ title, lead, children }: AnswerProps) {
  return (
    <>
      <h3>{title}</h3>
      {lead && <p className="master-lead">{lead}</p>}
      {children}
    </>
  );
}

/** The evidence of what was picked. */
export function CapabilityAnswer({
  picked,
  capabilities,
  places,
  technologies,
  certificatesUrl,
}: CapabilityAnswerProps) {
  const t = useTranslations("skills");
  const findPlace = (id: string) => places.find((place) => place.id === id)!;
  const place = picked.kind === "place" ? findPlace(picked.id) : undefined;
  const technology =
    picked.kind === "technology" ? technologies.find(({ name }) => name === picked.id) : undefined;

  return (
    <>
      {/* The six are always in the page: without JavaScript they are read one after another. */}
      {capabilities.map(({ id, name, statement, proofs, technologies: used, certificates }) => (
        <div
          key={id}
          data-shown={picked.kind === "capability" && picked.id === id}
          className="master-capability"
        >
          <Answer title={name} lead={statement}>
            <ul className="master-proofs">
              {proofs.map(({ place: placeId, fact, url, figure }) => (
                <li key={placeId}>
                  <p className="master-source">
                    <a href={url}>{findPlace(placeId).name}</a>{" "}
                    <span>{t(`contribution.${findPlace(placeId).contribution}`)}</span>
                  </p>
                  <p>
                    {fact}
                    {figure && (
                      <>
                        {" "}
                        <a href={figure.url}>{figure.text}</a>.
                      </>
                    )}
                  </p>
                </li>
              ))}
            </ul>
            <div className="master-with">
              <Technologies names={used} />
              <Certificates certificates={certificates} url={certificatesUrl} />
            </div>
          </Answer>
        </div>
      ))}

      {place && (
        <Answer
          title={place.name}
          lead={
            <>
              {place.role ?? t(`contribution.${place.contribution}`)}.{" "}
              <a href={place.url}>{t(place.kind === "job" ? "viewJob" : "viewCase")}</a>
            </>
          }
        >
          <ul className="master-proofs">
            {capabilities.flatMap(({ id, name, proofs }) =>
              proofs
                .filter((proof) => proof.place === place.id)
                .map(({ fact }) => (
                  <li key={id}>
                    <p className="master-source">
                      <b>{name}</b>
                    </p>
                    <p>{fact}</p>
                  </li>
                )),
            )}
          </ul>
          <div className="master-with">
            <Technologies names={place.technologies} />
          </div>
        </Answer>
      )}

      {technology && (
        <Answer key={technology.name} title={technology.name}>
          {technology.places.length + technology.environment.length > 0 && (
            <dl className="master-uses">
              {CONTRIBUTIONS.map((contribution) => ({
                contribution,
                used: technology.places.map(findPlace).filter((one) => one.contribution === contribution),
              }))
                .filter(({ used }) => used.length > 0)
                .map(({ contribution, used }) => (
                  <div key={contribution}>
                    <dt>{t(`contribution.${contribution}`)}</dt>
                    {used.map(({ id, name, url }) => (
                      <dd key={id}>
                        <a href={url}>{name}</a>
                      </dd>
                    ))}
                  </div>
                ))}
              {technology.environment.map(({ place: placeId, note }) => (
                <div key={placeId}>
                  <dt>{t("contribution.environment")}</dt>
                  <dd>
                    <a href={findPlace(placeId).url}>{findPlace(placeId).name}</a>. {note}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <div className="master-with">
            <Certificates certificates={technology.certificates} url={certificatesUrl} />
          </div>
        </Answer>
      )}
    </>
  );
}
