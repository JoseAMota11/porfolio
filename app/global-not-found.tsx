import type { Metadata } from "next";
import { Figtree, Lilita_One } from "next/font/google";
import Link from "next/link";
import messages from "../messages/en.json";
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

// TODO: localize once the 404 page can resolve a locale.
const t = messages.notFound;

export const metadata: Metadata = {
  title: `${t.code} — ${t.title}`,
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${figtree.variable} ${lilitaOne.variable}`}>
      <body>
        <main className="mx-auto max-w-5xl space-y-4 px-6 py-8">
          <p>{t.code}</p>
          <h1 className="text-5xl">{t.title}</h1>
          <p>{t.description}</p>
          <Link href="/en">{t.backHome}</Link>
        </main>
      </body>
    </html>
  );
}
