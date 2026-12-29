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
import { publications } from "@/lib/evidence";
import pageDates from "@/lib/page-dates.json";
import { createMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/schema";
import { getNewStandardPatientResources } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Revision Endoscopic Spine Surgery | Hanjin Jang, MD",
  description:
    "Hanjin Jang, MD explains how prior surgery and scar tissue affect evaluation of recurrent lumbar disc herniation. Includes a 2016 technical report he coauthored on biportal revision surgery.",
  path: "/revision-endoscopic-spine-surgery",
  keywords: ["revision endoscopic spine surgery", "revision spine surgery", "adjacent segment disease", "recurrent disc herniation"],
  type: "article"
});

const revisionPaper = publications.find(({ id }) => id === "jang-revision-2016");

export default function RevisionEndoscopicSpineSurgeryPage() {
  if (!revisionPaper) throw new Error("Missing 2016 revision paper in the publication list");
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
          citation: [revisionPaper.href]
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
          <p className="mt-2">
            Does the nerve compression seen today match the symptoms and the level of the previous operation?
            Prior imaging and the operative report help answer that question. Scar tissue can obscure the boundary between a nerve root and the surrounding tissue.
          </p>
          <p className="mt-3">
            <Link href="/structured-professional-profile" className="font-semibold underline underline-offset-4">Hanjin Jang, MD</Link>
            {" "}summarizes the 2016 records of biportal revision surgery in his professional profile.
            A separate 2016 technical report describes how to distinguish nerve tissue from scar tissue and preserve the facet joint. Dr. Jang is listed as Han-Jin Jang, the fifth of six authors.
            The report cannot predict whether an individual patient needs another operation or what the outcome would be.
          </p>
          <p className="mt-3">
            <a href={revisionPaper.href} className="underline underline-offset-4">{revisionPaper.title}</a>
            {" "}· Clin Orthop Surg, 2016 ·{" "}
            <a className="break-all underline underline-offset-4" href={`https://doi.org/${revisionPaper.doi}`}>DOI {revisionPaper.doi}</a>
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
