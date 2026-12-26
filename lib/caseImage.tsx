import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { TileArt } from "../components/TileArt";
import { profile } from "../data/profile";
import { routing } from "../i18n/routing";
import { findCaseStudy } from "./caseStudies";

// next/font only serves pages, so the image reads its own copy of Lilita One.
const lilitaOne = readFile(join(process.cwd(), "assets/LilitaOne-Regular.ttf"));

/** The image that a case shares: its purpose, its name and its tile. */
export async function drawCaseImage(projectId: string, locale: string) {
  const found = findCaseStudy(projectId);
  if (!hasLocale(routing.locales, locale) || !found) notFound();

  const { project } = found;
  const t = await getTranslations({ locale, namespace: "caseStudy" });

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "56px 56px 40px",
        background: "#1747b5",
        color: "#fffdf7",
        fontFamily: "Lilita One",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ width: 560, fontSize: 76, lineHeight: 1.05 }}>{project.purpose[locale]}</div>
        <TileArt width={460} ends={project.tile} />
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {/* A long name gets smaller to keep the margin. */}
        <div
          style={{
            fontSize: Math.min(184, 2200 / project.shortName.length),
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          {project.shortName}
        </div>
        <div style={{ marginTop: 24, fontSize: 40, lineHeight: 1.2 }}>
          {t("imageAlt", { project: project.shortName, name: profile.name })}
        </div>
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: "Lilita One", data: await lilitaOne, weight: 400 }] },
  );
}
