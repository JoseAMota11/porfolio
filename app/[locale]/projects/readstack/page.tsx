import type { Metadata } from "next";
import { CaseStudy } from "../../../../components/CaseStudy";
import { getCaseMetadata } from "../../../../lib/caseMetadata";
import "../../../inner-page.css";
import "../../../case-study.css";
import "../../../metrics.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/readstack">): Promise<Metadata> {
  return getCaseMetadata("readstack", (await params).locale);
}

export default function ReadStackCasePage() {
  return (
    <div className="inner-page">
      <CaseStudy projectId="readstack" />
    </div>
  );
}
