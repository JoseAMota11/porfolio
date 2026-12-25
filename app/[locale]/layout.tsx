import type { Metadata } from "next";
import { Figtree, Lilita_One } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { ChainEntrance } from "../../components/ChainEntrance";
import { Footer } from "../../components/Footer";
import { Navbar } from "../../components/Navbar";
import { RingEntrance } from "../../components/RingEntrance";
import { SkipLink } from "../../components/SkipLink";
import { routing } from "../../i18n/routing";
import { siteUrl } from "../../lib/site";
import "../globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

const lilitaOne = Lilita_One({
  variable: "--font-lilita-one",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// The rest is in each page, through `lib/metadata.ts`.
export const metadata: Metadata = { metadataBase: siteUrl };

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      className={`${figtree.variable} ${lilitaOne.variable}`}
    >
      <body id="top" className="page-grid">
        <NextIntlClientProvider>
          <SkipLink />
          <Navbar />
          <main id="main" className="page-main">{children}</main>
          <Footer />
          <RingEntrance />
          <ChainEntrance />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
