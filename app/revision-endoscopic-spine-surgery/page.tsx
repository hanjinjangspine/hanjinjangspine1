import Link from "next/link";
import { RelatedCasebank } from "@/components/RelatedCasebank";
import type { Metadata } from "next";
import { ArticleSections } from "@/components/ArticleSections";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { PatientFacingResources } from "@/components/PatientFacingResources";
import { revisionFaqs, revisionSections } from "@/lib/content";
import pageDates from "@/lib/page-dates.json";
import { createMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/schema";
import { getNewStandardPatientResources } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Revision Endoscopic Spine Surgery | Hanjin Jang, MD",
  description:
    "Academic overview of revision endoscopic spine surgery after previous decompression or fusion, including adjacent segment disease, scar tissue, imaging-symptom concordance, decision-making, and educational points.",
  path: "/revision-endoscopic-spine-surgery",
  keywords: ["revision endoscopic spine surgery", "revision spine surgery", "adjacent segment disease", "recurrent disc herniation"],
  type: "article"
});

const paperUrl = "https://pubmed.ncbi.nlm.nih.gov/27583117/";

export default function RevisionEndoscopicSpineSurgeryPage() {
  return (
    <>
      <JsonLd
        data={{
          ...articleSchema({
            title: "Revision Endoscopic Spine Surgery",
            description:
              "Physician-authored academic overview of revision endoscopic spine surgery, scar tissue considerations, adjacent segment disease, and decision-making.",
            path: "/revision-endoscopic-spine-surgery",
            dateModified: pageDates["/revision-endoscopic-spine-surgery"]
          }),
          citation: [paperUrl]
        }}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Revision Endoscopic Spine Surgery", href: "/revision-endoscopic-spine-surgery" }
        ]}
      />
      <PageHeader
        eyebrow="Revision Surgery"
        title="Revision Endoscopic Spine Surgery"
        description="Educational framework for revision after previous decompression, revision after fusion, adjacent segment disease, scar tissue, imaging-symptom concordance, and decision-making."
      >
        <div className="border-l-2 border-academic-gold pl-4 text-sm leading-6 text-slate-700">
          <h2 className="font-semibold text-academic-navy">Recurrent disc herniation after lumbar surgery</h2>
          <p className="mt-2">Where does the current nerve compression lie in relation to the previous operation? The 2016 report describes working through scar tissue and preserving stabilizing structures. Choosing a treatment also requires clinical examination and review of prior imaging.</p>
          <p className="mt-3">
            <Link href="/structured-professional-profile" className="font-semibold underline underline-offset-4">Hanjin Jang, MD</Link>
            {" "}is listed as a coauthor (Han-Jin Jang) on{" "}
            <a href={paperUrl} className="underline underline-offset-4">Recurrent lumbar disc herniation · Clin Orthop Surg, 2016</a>.
          </p>
        </div>
      </PageHeader>
      <ArticleSections sections={revisionSections} />
      <Faq items={revisionFaqs} />
      <section className="mx-auto max-w-6xl px-5 pb-14">
        <PatientFacingResources
          resources={getNewStandardPatientResources(["revision", "postoperative-re-evaluation", "advanced-endoscopy"])}
          title="Related patient-facing Korean information"
          description="These official New Standard Hospital patient information pages provide Korean-language context for revision spine surgery, postoperative symptom re-evaluation, and advanced endoscopic spine surgery scope. Clinical decisions require individualized evaluation."
        />
      </section>
    <RelatedCasebank group="revision" />
    </>
  );
}
