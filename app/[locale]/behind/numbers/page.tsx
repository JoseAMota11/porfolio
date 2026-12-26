import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { EngineeringNumbers } from "../../../../components/EngineeringNumbers";
import { profile } from "../../../../data/profile";
import { routing } from "../../../../i18n/routing";
import { getPageMetadata } from "../../../../lib/metadata";
import { metricsPath } from "../../../../lib/pages";
import "../../../inner-page.css";
import "../../../metrics.css";
import "../../../behind.css";
import "../../../numbers.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/behind/numbers">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "metadata" });
  const names = { name: profile.name, role: profile.title[locale] };

  return getPageMetadata({
    locale,
    path: metricsPath,
    title: t("numbersTitle", names),
    description: t("numbersDescription"),
    siteName: profile.name,
    imageAlt: t("openGraphAlt", names),
  });
}

export default function NumbersPage() {
  return (
    <div className="inner-page">
      <EngineeringNumbers />
    </div>
  );
}
