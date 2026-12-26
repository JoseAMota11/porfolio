import type { Metadata } from "next";
import { EngineeringNote } from "../../../../../components/EngineeringNote";
import { getNoteMetadata } from "../../../../../lib/behindMetadata";
import "../../../../inner-page.css";
import "../../../../behind.css";
import "../../../../note.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/behind/notes/one-game-two-ways">): Promise<Metadata> {
  return getNoteMetadata("one-game-two-ways", (await params).locale);
}

export default function OneGameTwoWaysPage() {
  return (
    <div className="inner-page">
      <EngineeringNote id="one-game-two-ways" />
    </div>
  );
}
