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
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "64px",
        background: "#0a0a0a",
        color: "#f4f4f0",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "56px",
          background: "#131313",
          border: "4px solid #c9f24d",
          borderRadius: "28px",
          boxShadow: "12px 12px 0 #c9f24d",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "60px",
              height: "60px",
              borderRadius: "14px",
              background: "#c9f24d",
              color: "#0a0a0a",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            JM
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "12px",
              border: "2px solid #3f3f3c",
              background: "#1c1c1a",
              color: "#c9f24d",
              fontSize: 24,
              fontWeight: 600,
            }}
          >
            {profile.title[locale]}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 78, fontWeight: 700 }}>
            {profile.name}
            <span style={{ color: "#c9f24d" }}>.</span>
          </div>
          <div
            style={{
              color: "#a8a8a3",
              fontSize: 32,
              lineHeight: 1.4,
              marginTop: 20,
              maxWidth: 920,
            }}
          >
            {profile.tagline[locale]}
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
