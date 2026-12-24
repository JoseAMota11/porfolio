import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { Figtree, Lilita_One } from "next/font/google";
import { headers } from "next/headers";
import { Suspense } from "react";
import { Tile } from "../components/Tile";
import { routing } from "../i18n/routing";
import en from "../messages/en.json";
import es from "../messages/es.json";
import "./globals.css";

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

const messages = { en: en.notFound, es: es.notFound };

// This page has no route params. `proxy.ts` sends every path to a locale and
// names it in a header, except paths that look like files.
async function getVisitorLocale() {
  const list = await headers();
  const locale = list.get("x-next-intl-locale");

  if (hasLocale(routing.locales, locale)) return locale;
  return list.get("accept-language")?.toLowerCase().startsWith("es") ? "es" : routing.defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  return { title: messages[await getVisitorLocale()].metaTitle };
}

async function NotFoundPage() {
  const locale = await getVisitorLocale();
  const t = messages[locale];

  return (
    <html lang={locale} className={`${figtree.variable} ${lilitaOne.variable}`}>
      <body>
        <main className="not-found">
          {/* Reads 4, 0, 4. The one place where pips are not data. */}
          <div className="not-found-tiles">
            <Tile ends={[4, 0]} />
            <Tile ends={[4, 4]} className="not-found-misfit" />
          </div>
          <h1>{t.title}</h1>
          <p>{t.description}</p>
          <Tile href={`/${locale}`} tone="accent" className="not-found-home">
            {t.backHome}
          </Tile>
        </main>
      </body>
    </html>
  );
}

export default function GlobalNotFound() {
  // The locale is only known per request, so nothing can be prerendered.
  return (
    <Suspense>
      <NotFoundPage />
    </Suspense>
  );
}
