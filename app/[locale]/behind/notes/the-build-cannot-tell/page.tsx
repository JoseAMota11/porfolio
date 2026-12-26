import type { Metadata } from "next";
import { EngineeringNote } from "../../../../../components/EngineeringNote";
import { getNoteMetadata } from "../../../../../lib/behindMetadata";
import "../../../../inner-page.css";
import "../../../../behind.css";
import "../../../../note.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/behind/notes/the-build-cannot-tell">): Promise<Metadata> {
  return getNoteMetadata("the-build-cannot-tell", (await params).locale);
}

export default function TheBuildCannotTellPage() {
  return (
    <div className="inner-page">
      <EngineeringNote id="the-build-cannot-tell" />
    </div>
  );
}
