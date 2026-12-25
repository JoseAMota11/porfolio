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
import { PersonData } from "../../components/PersonData";
import { Projects } from "../../components/Projects";
import { Skills } from "../../components/Skills";
import { profile } from "../../data/profile";
import { routing } from "../../i18n/routing";
import { getPageMetadata } from "../../lib/metadata";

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
        <Skills />
        <DominoGame />
        <Certifications />
        <About />
        <Contact />
        <PersonData />
      </div>
    </>
  );
}
