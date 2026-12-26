import type { Metadata } from "next";
import { CaseStudy } from "../../../../components/CaseStudy";
import { getCaseMetadata } from "../../../../lib/caseMetadata";
import "../../../inner-page.css";
import "../../../case-study.css";
import "../../../metrics.css";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/forma">): Promise<Metadata> {
  return getCaseMetadata("forma", (await params).locale);
}

export default function FormaCasePage() {
  return (
    <div className="inner-page">
      <CaseStudy projectId="forma" />
    </div>
  );
}
