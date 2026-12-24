import { ImageResponse } from "next/og";
import { RingArt } from "../components/RingArt";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "#1747b5",
      }}
    >
      <RingArt width={138} />
    </div>,
    size,
  );
}
