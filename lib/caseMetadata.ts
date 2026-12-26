import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { profile } from "../data/profile";
import { routing } from "../i18n/routing";
import { findCaseStudy } from "./caseStudies";
import { getPageMetadata } from "./metadata";
import { caseStudyPath } from "./pages";

export async function getCaseMetadata(projectId: string, locale: string): Promise<Metadata> {
  const found = findCaseStudy(projectId);
  if (!hasLocale(routing.locales, locale) || !found) notFound();

  const t = await getTranslations({ locale, namespace: "caseStudy" });
  const names = { project: found.project.shortName, name: profile.name };

  return getPageMetadata({
    locale,
    path: caseStudyPath(projectId),
    title: t("metaTitle", names),
    description: found.study.description[locale],
    siteName: profile.name,
    imageAlt: t("imageAlt", names),
    hasOwnImage: true,
  });
}
