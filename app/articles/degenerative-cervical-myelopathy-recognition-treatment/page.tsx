import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { createMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

const articlePath = "/articles/degenerative-cervical-myelopathy-recognition-treatment";
const articleTitle =
  "Degenerative Cervical Myelopathy: Recognizing Hand Clumsiness and Gait Change, and Choosing Between Surveillance and Surgery";
const articleDescription =
  "A narrative review by Han-Jin Jang, MD on degenerative cervical myelopathy: delayed diagnosis, natural history, severity-based treatment, and surgical risk.";
const articleKeywords = [
  "Degenerative cervical myelopathy",
  "Spinal cord compression",
  "Gait disturbance",
  "Delayed diagnosis",
  "Surgical decompression"
];

export const metadata: Metadata = createMetadata({
  title: "Degenerative Cervical Myelopathy Review | Han-Jin Jang, MD",
  description: articleDescription,
  path: articlePath,
  keywords: articleKeywords,
  type: "article"
});

const scholarlyArticleSchema = {
  "@context": "https://schema.org",
  "@type": ["MedicalScholarlyArticle", "Article"],
  headline: articleTitle,
  name: articleTitle,
  description: articleDescription,
  mainEntityOfPage: absoluteUrl(articlePath),
  url: absoluteUrl(articlePath),
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  inLanguage: "en",
  isAccessibleForFree: true,
  author: {
    "@type": "Person",
    name: "Han-Jin Jang, MD",
    jobTitle: "Chief of Neurosurgery, New Standard Hospital",
    affiliation: { "@type": "MedicalOrganization", name: "New Standard Hospital", url: "https://new-standard.co.kr" }
  },
  publisher: { "@type": "MedicalOrganization", name: "New Standard Hospital", url: "https://new-standard.co.kr" },
  about: articleKeywords,
  keywords: articleKeywords
};

const abstract = [
  {
    "label": "Background",
    "text": "Degenerative cervical myelopathy (DCM) causes loss of hand dexterity, gait imbalance, and falls. Early symptoms are subtle and are often attributed to aging or peripheral nerve entrapment."
  },
  {
    "label": "Methods",
    "text": "This narrative review summarizes PubMed-indexed guidelines, systematic reviews, and clinical studies on the prevalence, diagnosis, natural history, and treatment of DCM. The search was performed on December 28, 2026, and was not systematic."
  },
  {
    "label": "Results",
    "text": "Asymptomatic cord compression was estimated in 24.2% of healthy individuals, whereas DCM was estimated in 2.3%. In one surgical series, the mean interval from symptom onset to diagnosis was 2.2 years. Under conservative management, pooled estimates of neurologic stability at 5 years were 75% in mild and 55% in moderate or severe disease. Guidelines recommend surgery for moderate and severe DCM and suggest either surgery or supervised rehabilitation for mild DCM. In a randomized trial, ventral and dorsal surgery did not differ significantly in 1-year physical function but had different complication profiles."
  },
  {
    "label": "Conclusion",
    "text": "Diagnosis should integrate symptoms, examination, and magnetic resonance imaging; a normal examination does not exclude DCM. Compression on imaging alone does not justify prophylactic surgery. Treatment should reflect severity, progression, and a shared discussion of expected benefit, residual deficits, and risk."
  }
];

const sections = [
  {
    "heading": "Introduction",
    "paragraphs": [
      "Degenerative cervical myelopathy is spinal cord dysfunction caused by compression from disc herniation, ligament hypertrophy or ossification, and osteophyte formation in the neck [1]. Patients may report clumsy hands, numbness, stiff legs, imbalance, or falls. Neck pain can be absent.",
      "The clinical problem has two sides. Cord compression is frequently seen in people without symptoms, and patients with true myelopathy may wait years for a diagnosis. This article reviews how to separate the two and how disease severity guides the choice between surveillance and surgery."
    ]
  },
  {
    "heading": "Prevalence and Delayed Diagnosis",
    "paragraphs": [
      "A systematic review and meta-analysis estimated the prevalence of asymptomatic cord compression in healthy populations at 24.2% (3,786 individuals) and the prevalence of DCM at 2.3% (1,202 individuals). The included studies were heterogeneous [2].",
      "In a retrospective series of 42 surgically treated patients, the mean delay from symptom onset to diagnosis was 2.2 ± 2.3 years [3]. Forty-three percent of these patients were initially diagnosed with carpal tunnel syndrome because of hand numbness and pain [1,3]. This was a small single-center study, and its figures may not apply to other health systems."
    ]
  },
  {
    "heading": "Clinical and Imaging Diagnosis",
    "paragraphs": [
      "Useful history items include difficulty with buttons, keys, writing, or mobile phones, new use of a walking aid, and repeated falls. Change over months is often more informative than severity on a single day [1].",
      "Examination should cover dexterity, strength, sensation, gait, and reflexes. In a study of 249 patients, a cluster of five findings was evaluated: gait deviation, Hoffmann test, inverted supinator sign, Babinski test, and age over 45 years. Three or more positive findings gave a positive likelihood ratio of 30.9 (95% CI, 5.5-181.8), and the wide interval calls for caution [4]. A systematic review found that most individual tests have high specificity but low sensitivity [5]. A normal examination therefore does not exclude DCM.",
      "Magnetic resonance imaging identifies the level and cause of compression. The extent of compression and cord signal change correlate poorly with symptom severity [1], so imaging must be interpreted together with the clinical findings."
    ]
  },
  {
    "heading": "Natural History Under Conservative Management",
    "paragraphs": [
      "A 2024 meta-analysis of six prospective studies estimated neurologic stability in mild DCM at 91% at 1 year and 75% at 5 years (95% credible interval at 5 years, 54%-90%). Corresponding estimates in moderate or severe DCM were 83% and 55% (95% credible interval at 5 years, 41%-68%) [6]. These estimates support counseling but cannot predict the course of an individual patient."
    ]
  },
  {
    "heading": "Severity-Based Treatment",
    "paragraphs": [
      "Severity is graded with the modified Japanese Orthopaedic Association (mJOA) score: mild, 15-17; moderate, 12-14; and severe, 11 or lower [7]. The 2017 guideline recommends surgery for moderate and severe DCM. For mild DCM it suggests either surgery or a supervised trial of structured rehabilitation, with surgery recommended if neurologic deterioration occurs. Prophylactic surgery is not suggested for patients with compression but no myelopathy or radiculopathy. Patients with compression and clinical radiculopathy are at higher risk of developing myelopathy and need counseling and close follow-up or treatment [8].",
      "Recommendations published in 2026 conditionally support surgery in mild DCM when baseline pain and neck disability are high, based on low-quality evidence. They also advise telling patients that upper-extremity sensory deficits frequently persist after decompression [7]. Neck manipulation is contraindicated in patients with DCM [1]."
    ]
  },
  {
    "heading": "Surgical Approach and Risk",
    "paragraphs": [
      "In a randomized trial of 163 patients with multilevel disease, 1-year improvement in the SF-36 physical component score was 5.9 points after ventral surgery and 6.2 points after dorsal surgery (P = .86) [9]. Complication profiles differed (Table 1). A 2025 AO Spine review concluded that when either approach is feasible, clinical benefit is similar but complications differ [10].",
      "[T]",
      "In a prospective multicenter study of 302 patients, 15.6% had a perioperative complication within 30 days, and 1.3% had perioperative worsening of myelopathy. Older age and longer operative time were independently associated with complications [11]."
    ]
  },
  {
    "heading": "Discussion",
    "paragraphs": [
      "Two errors should be avoided. The first is attributing combined hand and gait changes to aging or to the wrist without examining the neck. The second is recommending surgery on the basis of an image alone. Interpreting symptoms, examination, and imaging together may help reduce both.",
      "For patients under surveillance, the plan should state the interval for reassessment and the changes that would prompt renewed discussion of surgery. Families can help by recording falls and changes in handwriting or buttoning. For patients with previous cervical surgery, earlier operative records and images help distinguish new compression from residual change. Recurrent symptoms do not by themselves establish a need for revision surgery.",
      "This review has limitations. It was narrative, the search was not exhaustive, and several estimates come from small, heterogeneous, or older studies. Korean epidemiologic data were not identified in the search."
    ]
  },
  {
    "heading": "Conclusion",
    "paragraphs": [
      "Combined loss of hand dexterity and gait stability should prompt evaluation for DCM. Surgery is recommended for moderate and severe disease. Mild disease allows a choice between surgery and supervised rehabilitation, provided that follow-up is planned. In patients without myelopathy or radiculopathy, guidelines suggest clinical follow-up rather than prophylactic surgery. Surgical counseling should address both the aim of halting progression and the possibility of residual deficits."
    ]
  }
];

const outcomeRows = [
  [
    "Outcome",
    "Ventral (n = 63)",
    "Dorsal (n = 100)"
  ],
  [
    "Procedure",
    "Anterior discectomy and fusion",
    "Laminectomy with fusion or laminoplasty"
  ],
  [
    "SF-36 PCS change at 1 year",
    "5.9",
    "6.2"
  ],
  [
    "Any complication",
    "48%",
    "24%"
  ],
  [
    "Dysphagia",
    "41%",
    "0%"
  ],
  [
    "New neurologic deficit",
    "2%",
    "9%"
  ],
  [
    "Reoperation",
    "6%",
    "4%"
  ],
  [
    "Readmission within 30 days",
    "0%",
    "7%"
  ]
];

const references = [
  {
    "text": "Davies BM, Mowforth OD, Smith EK, Kotter MRN. Degenerative cervical myelopathy. BMJ. 2018;360:k186.",
    "doi": "10.1136/bmj.k186"
  },
  {
    "text": "Smith SS, Stewart ME, Davies BM, Kotter MRN. The prevalence of asymptomatic and symptomatic spinal cord compression on magnetic resonance imaging: a systematic review and meta-analysis. Global Spine J. 2021;11(4):597-607.",
    "doi": "10.1177/2192568220934496"
  },
  {
    "text": "Behrbalk E, Salame K, Regev GJ, Keynan O, Boszczyk B, Lidar Z. Delayed diagnosis of cervical spondylotic myelopathy by primary care physicians. Neurosurg Focus. 2013;35(1):E1.",
    "doi": "10.3171/2013.3.FOCUS1374"
  },
  {
    "text": "Cook C, Brown C, Isaacs R, Roman M, Davis S, Richardson W. Clustered clinical findings for diagnosis of cervical spine myelopathy. J Man Manip Ther. 2010;18(4):175-180.",
    "doi": "10.1179/106698110X12804993427045"
  },
  {
    "text": "Cook CE, Wilhelm M, Cook AE, Petrosino C, Isaacs R. Clinical tests for screening and diagnosis of cervical spine myelopathy: a systematic review. J Manipulative Physiol Ther. 2011;34(8):539-546.",
    "doi": "10.1016/j.jmpt.2011.08.008"
  },
  {
    "text": "Sarraj M, Hache P, Foroutan F, et al. Natural history of degenerative cervical myelopathy: a meta-analysis and neurologic deterioration survival curve synthesis. Spine J. 2024;24(1):46-56.",
    "doi": "10.1016/j.spinee.2023.07.020"
  },
  {
    "text": "Neal CJ, Grassner L, Rodrigues-Pinto R, et al. AO Spine clinical practice recommendations for mild degenerative cervical myelopathy: contemporary concepts. Global Spine J. Published online September 24, 2026:21925682261492222.",
    "doi": "10.1177/21925682261492222"
  },
  {
    "text": "Fehlings MG, Tetreault LA, Riew KD, et al. A clinical practice guideline for the management of patients with degenerative cervical myelopathy: recommendations for patients with mild, moderate, and severe disease and nonmyelopathic patients with evidence of cord compression. Global Spine J. 2017;7(3 Suppl):70S-83S.",
    "doi": "10.1177/2192568217701914"
  },
  {
    "text": "Ghogawala Z, Terrin N, Dunbar MR, et al. Effect of ventral vs dorsal spinal surgery on patient-reported physical functioning in patients with cervical spondylotic myelopathy: a randomized clinical trial. JAMA. 2021;325(10):942-951.",
    "doi": "10.1001/jama.2021.1233"
  },
  {
    "text": "Fehlings MG, Evaniew N, Ter Wengel PV, et al. AO Spine clinical practice recommendations for diagnosis and management of degenerative cervical myelopathy: evidence based decision making. Global Spine J. 2025;15(5):2585-2593.",
    "doi": "10.1177/21925682251331050"
  },
  {
    "text": "Fehlings MG, Smith JS, Kopjar B, et al. Perioperative and delayed complications associated with the surgical treatment of cervical spondylotic myelopathy based on 302 patients from the AOSpine North America Cervical Spondylotic Myelopathy Study. J Neurosurg Spine. 2012;16(5):425-432.",
    "doi": "10.3171/2012.1.SPINE11467"
  }
];

function OutcomeTable() {
  const [head, ...body] = outcomeRows;
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm leading-7">
        <caption className="pb-3 text-left font-semibold text-academic-navy">
          Table 1. Ventral versus dorsal surgery in a randomized trial of 163 patients
        </caption>
        <thead>
          <tr className="border-b border-academic-line bg-academic-panel text-academic-navy">
            {head.map((cell) => (
              <th key={cell} scope="col" className="p-3 font-semibold">{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody className="text-slate-600">
          {body.map((row) => (
            <tr key={row[0]} className="border-b border-academic-line align-top">
              <th scope="row" className="p-3 font-semibold text-academic-navy">{row[0]}</th>
              <td className="p-3">{row[1]}</td>
              <td className="p-3">{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-sm leading-7 text-slate-600">
        Source: Ghogawala et al. [9]. PCS, physical component summary. The table does not imply superiority of either approach for all patients.
      </p>
    </div>
  );
}

export default function DegenerativeCervicalMyelopathyArticle() {
  return (
    <>
      <JsonLd data={scholarlyArticleSchema} />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Degenerative Cervical Myelopathy", href: articlePath }
        ]}
      />
      <PageHeader eyebrow="Narrative Review" title={articleTitle} description={articleDescription}>
        <div className="grid gap-2 border-l-4 border-academic-gold pl-5 text-sm leading-7 text-slate-600">
          <p className="font-semibold text-academic-navy">Han-Jin Jang, MD</p>
          <p>Chief of Neurosurgery, New Standard Hospital</p>
          <p>Yongin, South Korea</p>
          <p>Published: December 28, 2026</p>
        </div>
      </PageHeader>
      <article className="bg-white">
        <div className="mx-auto max-w-4xl px-5 py-12">
          <section className="border-b border-academic-line pb-10">
            <h2 className="font-serif text-3xl text-academic-navy">Abstract</h2>
            {abstract.map((item) => (
              <p key={item.label} className="mt-4 text-base leading-8 text-slate-600">
                <strong className="text-academic-navy">{item.label}:</strong> {item.text}
              </p>
            ))}
            <p className="mt-4 text-base leading-8 text-slate-600">
              <strong className="text-academic-navy">Keywords:</strong> {articleKeywords.join("; ")}
            </p>
          </section>
          {sections.map((section) => (
            <section key={section.heading} className="border-b border-academic-line py-10">
              <h2 className="font-serif text-3xl text-academic-navy">{section.heading}</h2>
              {section.paragraphs.map((paragraph) =>
                paragraph === "[T]" ? (
                  <OutcomeTable key="table-1" />
                ) : (
                  <p key={paragraph} className="mt-5 text-base leading-8 text-slate-600">{paragraph}</p>
                )
              )}
            </section>
          ))}
          <section className="border-b border-academic-line py-10">
            <h2 className="font-serif text-3xl text-academic-navy">References</h2>
            <ol className="mt-5 grid list-decimal gap-3 pl-5 text-sm leading-7 text-slate-600">
              {references.map((reference) => (
                <li key={reference.doi}>
                  {reference.text}{" "}
                  <a href={`https://doi.org/${reference.doi}`} className="font-semibold text-academic-navy underline decoration-academic-gold underline-offset-4">
                    doi:{reference.doi}
                  </a>
                </li>
              ))}
            </ol>
          </section>
          <section className="pt-10">
            <h2 className="font-serif text-3xl text-academic-navy">Educational Disclaimer</h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              This article is provided for academic and professional education. It does not provide patient-specific diagnosis, treatment recommendations, or outcome predictions. New loss of bladder or bowel control, numbness around the anus or genitals, sudden limb weakness, slurred speech, or limb weakness after a neck injury requires emergency care; in Korea, call 119.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
