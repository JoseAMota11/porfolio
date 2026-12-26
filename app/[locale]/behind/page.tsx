import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Behind } from "../../../components/Behind";
import { profile } from "../../../data/profile";
import { routing } from "../../../i18n/routing";
import { getPageMetadata } from "../../../lib/metadata";
import { behindPath } from "../../../lib/pages";
import "../../inner-page.css";
import "../../behind.css";
import "../../lab-drawings.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/behind">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "metadata" });
  const names = { name: profile.name, role: profile.title[locale] };

  return getPageMetadata({
    locale,
    path: behindPath,
    title: t("behindTitle", names),
    description: t("behindDescription"),
    siteName: profile.name,
    imageAlt: t("openGraphAlt", names),
  });
}

export default function BehindPage() {
  return (
    <div className="inner-page">
      <Behind />
    </div>
  );
}
