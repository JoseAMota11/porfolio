import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import Link from "next/link";
import { Container } from "../components/Container";
import messages from "../messages/en.json";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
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
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <main className="flex flex-1 items-center py-24">
          <Container>
            <p className="font-heading text-6xl font-bold text-accent sm:text-7xl">
              {t.code}
            </p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {t.title}
            </h1>
            <p className="mt-4 text-lg text-muted">{t.description}</p>
            <Link
              href="/en"
              className="tactile-btn-primary mt-8 inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-bold"
            >
              {t.backHome}
            </Link>
          </Container>
        </main>
      </body>
    </html>
  );
}
