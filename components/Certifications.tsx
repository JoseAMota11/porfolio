import { getLocale, getTranslations } from "next-intl/server";
import { getCertificates } from "../lib/certificates";
import { CertificateHand } from "./CertificateHand";
import { Tile } from "./Tile";
import { TileBack } from "./TileBack";

// Tiles drawn in the pile, not a count of anything.
const PILE = [0, 1, 2, 3, 4, 5, 6, 7];

export async function Certifications() {
  const [locale, t, certificates] = await Promise.all([
    getLocale(),
    getTranslations("certifications"),
    getCertificates(),
  ]);
  const featured = certificates.filter((certificate) => certificate.featured);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="certifications second-tone page-width"
    >
      <div className="section-intro">
        <h2 id="certifications-title">{t("title")}</h2>
        <p>{t("homeSummary", { featured: featured.length, count: certificates.length })}</p>
      </div>
      <div className="certificate-picks">
        <CertificateHand certificates={featured} label={t("featured")} />
        {/* The rest of the boneyard, face down, is on its own page. */}
        <div className="boneyard-door">
          <div aria-hidden="true" className="boneyard-pile">
            {PILE.map((place) => (
              <Tile key={place} back={<TileBack />} side="down" />
            ))}
          </div>
          <Tile href={`/${locale}/certifications`} className="boneyard-link">
            {t("viewAll", { count: certificates.length })}
          </Tile>
        </div>
      </div>
    </section>
  );
}
