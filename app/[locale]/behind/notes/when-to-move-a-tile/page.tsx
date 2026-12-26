import type { Metadata } from "next";
import { EngineeringNote } from "../../../../../components/EngineeringNote";
import { getNoteMetadata } from "../../../../../lib/behindMetadata";
import "../../../../inner-page.css";
import "../../../../behind.css";
import "../../../../note.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/behind/notes/when-to-move-a-tile">): Promise<Metadata> {
  return getNoteMetadata("when-to-move-a-tile", (await params).locale);
}

export default function WhenToMoveATilePage() {
  return (
    <div className="inner-page">
      <EngineeringNote id="when-to-move-a-tile" />
    </div>
  );
}
