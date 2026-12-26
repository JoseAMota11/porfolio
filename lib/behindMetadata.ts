import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { experiments } from "../data/experiments";
import { notes } from "../data/notes";
import { profile } from "../data/profile";
import type { ExperimentId, Localized } from "../data/types";
import { routing } from "../i18n/routing";
import { getPageMetadata } from "./metadata";
import { experimentPath, notePath } from "./pages";

type Page = { title: Localized; description: Localized };

async function getMetadata(
  locale: string,
  page: Page | undefined,
  kind: "experimentTitle" | "noteTitle",
  path: `/${string}`,
): Promise<Metadata> {
  if (!hasLocale(routing.locales, locale) || !page) notFound();

  const t = await getTranslations({ locale, namespace: "metadata" });
  return getPageMetadata({
    locale,
    path,
    title: t(kind, { title: page.title[locale], name: profile.name }),
    description: page.description[locale],
    siteName: profile.name,
    imageAlt: t("openGraphAlt", { name: profile.name, role: profile.title[locale] }),
  });
}

export const getExperimentMetadata = (id: ExperimentId, locale: string) =>
  getMetadata(
    locale,
    experiments.find((experiment) => experiment.id === id),
    "experimentTitle",
    experimentPath(id),
  );

export const getNoteMetadata = (id: string, locale: string) =>
  getMetadata(
    locale,
    notes.find((note) => note.id === id),
    "noteTitle",
    notePath(id),
  );
