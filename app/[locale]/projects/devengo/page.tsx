import type { Metadata } from "next";
import { CaseStudy } from "../../../../components/CaseStudy";
import { getCaseMetadata } from "../../../../lib/caseMetadata";
import "../../../inner-page.css";
import "../../../case-study.css";
import "../../../metrics.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/devengo">): Promise<Metadata> {
  return getCaseMetadata("devengo", (await params).locale);
}

// Its own folder, not a `[slug]`: the content of a case belongs to the shell of
// its page, and an address without a folder is a 404 before anything is sent.
export default function DevengoCasePage() {
  return (
    <div className="inner-page">
      <CaseStudy projectId="devengo" />
    </div>
  );
}
