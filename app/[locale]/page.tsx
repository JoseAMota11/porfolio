import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { About } from "../../components/About";
import { Certifications } from "../../components/Certifications";
import { Contact } from "../../components/Contact";
import { DominoGame } from "../../components/DominoGame";
import { Experience } from "../../components/Experience";
import { Hero } from "../../components/Hero";
import { MasterTile } from "../../components/MasterTile";
import { NextMove } from "../../components/NextMove";
import { PersonData } from "../../components/PersonData";
import { Projects } from "../../components/Projects";
import { profile } from "../../data/profile";
import { routing } from "../../i18n/routing";
import { getPageMetadata } from "../../lib/metadata";
import "../master-tile.css";
import "../next-move.css";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "metadata" });
  const names = { name: profile.name, role: profile.title[locale] };

  return getPageMetadata({
    locale,
    path: "",
    title: t("defaultTitle", names),
    description: profile.description[locale],
    siteName: profile.name,
    imageAlt: t("openGraphAlt", names),
  });
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <div>
        <Projects />
        <Experience />
        <MasterTile />
        <DominoGame />
        <Certifications />
        <About />
        <NextMove />
        <Contact />
        <PersonData />
      </div>
    </>
  );
}
