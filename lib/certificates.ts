import { getFormatter } from "next-intl/server";
import type { Certificate } from "../components/CertificateTile";
import { certifications, leadCertificationId } from "../data/certifications";

const isLead = (id: string) => Number(id === leadCertificationId);

// The lead first, then newest first.
export const sortedCertifications = [...certifications].sort(
  (a, b) =>
    isLead(b.id) - isLead(a.id) || b.date.localeCompare(a.date) || a.id.localeCompare(b.id),
);

/** What the tiles need. Credential ids stay on the server: they are never rendered. */
export async function getCertificates(): Promise<Certificate[]> {
  const format = await getFormatter();

  return sortedCertifications.map(
    ({ id, title, issuer, date, area, credentialUrl, image, featured }) => ({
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
}
