import type { Metadata } from "next";
import { EngineeringNote } from "../../../../../components/EngineeringNote";
import { getNoteMetadata } from "../../../../../lib/behindMetadata";
import "../../../../inner-page.css";
import "../../../../behind.css";
import "../../../../note.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/behind/notes/one-case-one-folder">): Promise<Metadata> {
  return getNoteMetadata("one-case-one-folder", (await params).locale);
}

export default function OneCaseOneFolderPage() {
  return (
    <div className="inner-page">
      <EngineeringNote id="one-case-one-folder" />
    </div>
  );
}
