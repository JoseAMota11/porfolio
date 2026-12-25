import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { CertificateCatalog } from "../../../components/CertificateCatalog";
import { certifications } from "../../../data/certifications";
import { profile } from "../../../data/profile";
import { routing } from "../../../i18n/routing";
import { getPageMetadata } from "../../../lib/metadata";
import "../../inner-page.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/certifications">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "metadata" });
  const names = { name: profile.name, role: profile.title[locale] };

  return getPageMetadata({
    locale,
    path: "/certifications",
    title: t("certificationsTitle", names),
    description: t("certificationsDescription", { ...names, count: certifications.length }),
    siteName: profile.name,
    imageAlt: t("openGraphAlt", names),
  });
}

export default function CertificationsPage() {
  return (
    <div className="inner-page">
      <CertificateCatalog />
    </div>
  );
}
