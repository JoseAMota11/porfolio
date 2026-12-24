import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { profile } from "../../data/profile";
import { routing } from "../../i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: "64px",
        background: "#1747b5",
        color: "#fffdf7",
      }}
    >
      <div style={{ fontSize: 88 }}>{profile.name}</div>
      <div style={{ marginTop: 16, fontSize: 40 }}>{profile.title[locale]}</div>
    </div>,
    size,
  );
}
