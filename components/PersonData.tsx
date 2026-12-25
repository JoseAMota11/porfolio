import { getLocale } from "next-intl/server";
import { profile } from "../data/profile";
import { siteUrl } from "../lib/site";

/** Structured data for search engines. It only repeats what the page says. */
export async function PersonData() {
  const locale = await getLocale();
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title[locale],
    description: profile.description[locale],
    url: new URL(`/${locale}`, siteUrl).toString(),
    email: `mailto:${profile.email}`,
    sameAs: [profile.linkedin, profile.github],
    alumniOf: { "@type": "EducationalOrganization", name: profile.education.institution },
    knowsLanguage: profile.languages.map(({ name }) => name[locale]),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
    />
  );
}
