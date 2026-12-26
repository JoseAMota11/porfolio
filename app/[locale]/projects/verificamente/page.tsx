import type { Metadata } from "next";
import { CaseStudy } from "../../../../components/CaseStudy";
import { getCaseMetadata } from "../../../../lib/caseMetadata";
import "../../../inner-page.css";
import "../../../case-study.css";
import "../../../metrics.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/verificamente">): Promise<Metadata> {
  return getCaseMetadata("verificamente", (await params).locale);
}

export default function VerificaMenteCasePage() {
  return (
    <div className="inner-page">
      <CaseStudy projectId="verificamente" />
    </div>
  );
}
