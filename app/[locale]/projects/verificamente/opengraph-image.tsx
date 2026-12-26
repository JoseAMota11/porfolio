import { drawCaseImage } from "../../../../lib/caseImage";

// The id keeps the address of the image predictable for `lib/metadata.ts`.
export function generateImageMetadata() {
  return [{ id: "og", size: { width: 1200, height: 630 }, contentType: "image/png" }];
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  return drawCaseImage("verificamente", (await params).locale);
}
