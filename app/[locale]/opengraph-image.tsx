import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { RingArt } from "../../components/RingArt";
import { profile } from "../../data/profile";
import { routing } from "../../i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// next/font only serves pages, so the image reads its own copy of Lilita One.
const lilitaOne = readFile(join(process.cwd(), "assets/LilitaOne-Regular.ttf"));

type Props = { params: Promise<{ locale: string }> };

export async function generateImageMetadata({ params }: Props) {
  const { locale } = await params;
  // Next.js also enumerates image IDs before parent route params are available.
  if (!locale) return [{ id: "og", size, contentType }];
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "metadata" });
  return [
    {
      id: "og",
      alt: t("openGraphAlt", { name: profile.name, role: profile.title[locale] }),
      size,
      contentType,
    },
  ];
}

export default async function Image({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "40px 40px 0",
        background: "#1747b5",
        color: "#fffdf7",
        fontFamily: "Lilita One",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ width: 700, fontSize: 100, lineHeight: 1 }}>{profile.title[locale]}</div>
        <RingArt width={300} />
      </div>
      <div style={{ marginLeft: -2, fontSize: 255, lineHeight: 1, whiteSpace: "nowrap" }}>{profile.name}</div>
    </div>,
    { ...size, fonts: [{ name: "Lilita One", data: await lilitaOne, weight: 400 }] },
  );
}
