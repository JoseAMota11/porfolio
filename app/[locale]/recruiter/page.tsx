import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Recruiter } from "../../../components/Recruiter";
import { profile } from "../../../data/profile";
import { routing } from "../../../i18n/routing";
import { getPageMetadata } from "../../../lib/metadata";
import { recruiterPath } from "../../../lib/pages";
import "../../inner-page.css";
import "../../recruiter.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/recruiter">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "metadata" });
  const names = { name: profile.name, role: profile.title[locale] };

  return getPageMetadata({
    locale,
    path: recruiterPath,
    title: t("recruiterTitle", names),
    description: t("recruiterDescription", names),
    siteName: profile.name,
    imageAlt: t("openGraphAlt", names),
  });
}

export default function RecruiterPage() {
  return (
    <div className="inner-page">
      <Recruiter />
    </div>
  );
}
