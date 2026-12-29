export const evidenceCheckedDate = "2026-09-11";
export type EvidenceReference = {
  id: string; title: string; citation: string; href: string; doi: string;
  kind: string; context: string; limitation: string; authorRecord?: string; authorship?: string;
};
export const evidenceReferences: EvidenceReference[] = [
  {
    id: "jang-revision-2016",
    title: "Biportal Endoscopic Spinal Surgery for Recurrent Lumbar Disc Herniations",
    citation: "Choi DJ, Jung JT, Lee SJ, Kim YS, Jang HJ, Yoo B. Clin Orthop Surg. 2016;8(3):325–329.",
    href: "https://pubmed.ncbi.nlm.nih.gov/27583117/",
    doi: "10.4055/cios.2016.8.3.325", kind: "Coauthored publication · technical report",
    authorRecord: "The indexed author list includes Han-Jin Jang, with a Barun Hospital, Jinju affiliation.",
    authorship: "Han-Jin Jang is fifth in the six-author byline. Dae-Jung Choi is the corresponding author. Author order does not establish a specific CRediT contribution or the operator of an individual case.",
    context: "A published technical discussion of biportal revision discectomy, scar dissection, and preservation of remaining stabilizing structures.",
    limitation: "This report concerns recurrent disc herniation. It does not establish the benefit of revision fusion or validate outcomes in the cases on this website."
  },
  {
    id: "jang-cord-injury-2012",
    title: "Impact of Early Tracheostomy on Hospital-Acquired Pneumonia and Infection of Anterior Cervical Fusion Site in Patients with Acute Cervical Cord Injury",
    citation: "Jang HJ, Jwa CS. Korean J Neurotrauma. 2012;8(2):59–63.",
    href: "https://www.kjnt.org/DOIx.php?id=10.13004/kjnt.2012.8.2.59",
    doi: "10.13004/kjnt.2012.8.2.59", kind: "Coauthored publication · retrospective study",
    authorRecord: "The journal lists Han Jin Jang and Cheol Su Jwa, Department of Neurosurgery, National Medical Center, Seoul.",
    authorship: "Han Jin Jang is the first-listed author of this two-author paper. Cheol Su Jwa is the corresponding author. Specific CRediT contribution categories are not assigned here.",
    context: "A retrospective study examining tracheostomy timing in patients with acute cervical cord injury.",
    limitation: "An acute spinal cord injury study; it is not evidence for elective endoscopic decompression or the Casebank's operative outcomes."
  },
  {
    id: "nordsten-2024",
    title: "Decompression alone or with fusion for degenerative lumbar spondylolisthesis (Nordsten-DS): five year follow-up",
    citation: "Kgomotso EL et al. BMJ. 2024;386:e079771.",
    href: "https://www.bmj.com/content/386/bmj-2024-079771",
    doi: "10.1136/bmj-2024-079771", kind: "External evidence · randomized trial",
    context: "At five years, decompression alone was non-inferior to decompression with instrumented fusion in the trial population.",
    limitation: "Patient selection and exclusions matter. These findings do not establish that every slip needs fusion, nor compare UBE-TLIF with all alternative techniques."
  },
  {
    id: "dcm-guideline-2017",
    title: "A Clinical Practice Guideline for the Management of Patients With Degenerative Cervical Myelopathy",
    citation: "Fehlings MG et al. Global Spine J. 2017;7(3 Suppl):70S–83S.",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5684840/",
    doi: "10.1177/2192568217701914", kind: "External evidence · clinical guideline",
    context: "Recommendations organize management by myelopathy severity, progression, and the presence of cord compression.",
    limitation: "A management guideline does not endorse a single endoscopic corridor. Alignment, instability, compression pattern, and the individual examination remain relevant."
  },
  {
    id: "ao-spine-2025",
    title: "AO Spine Clinical Practice Recommendations for Diagnosis and Management of Degenerative Cervical Myelopathy",
    citation: "Fehlings MG et al. Global Spine J. 2025;15(5):2585–2593.",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12012498/",
    doi: "10.1177/21925682251331050", kind: "External evidence · clinical practice recommendations",
    context: "A 2025 evidence review of decision-making in degenerative cervical myelopathy.",
    limitation: "Use alongside the cited source and individual clinical assessment. It is not a study of the cases presented on this site."
  }
];
// Authored papers that are not cited by a Casebank entry stay out of the Evidence Library list.
const foraminalPaper2018: EvidenceReference = {
  id: "jang-foraminal-2018",
  title: "Biportal Endoscopic Spine Surgery for Various Foraminal Lesions at the Lumbosacral Lesion",
  citation: "Choi DJ, Kim JE, Jung JT, Kim YS, Jang HJ, Yoo B, Kang IH. Asian Spine J. 2018;12(3):569–573.",
  href: "https://pubmed.ncbi.nlm.nih.gov/29879787/",
  doi: "10.4184/asj.2018.12.3.569", kind: "Coauthored publication · technical note",
  authorRecord: "The indexed author list includes Han-Jin Jang, with a Barun Hospital, Jinju affiliation.",
  authorship: "Han-Jin Jang is fifth in the seven-author byline. Ju-Eun Kim is the corresponding author. Author order does not establish a specific CRediT contribution or the operator of an individual case.",
  context: "A published technical note on biportal endoscopic decompression of foraminal lesions at L5–S1.",
  limitation: "A technical note, not a comparative outcome study. It does not validate outcomes in the cases on this website."
};
const encephalopathyReport2012: EvidenceReference = {
  id: "jang-encephalopathy-2012",
  title: "Atypical Metronidazole-Induced Encephalopathy in Anaerobic Brain Abscess",
  citation: "Jang HJ, Sim SY, Lee JY, Bang JH. J Korean Neurosurg Soc. 2012;52(3):273–276.",
  href: "https://pubmed.ncbi.nlm.nih.gov/23115678/",
  doi: "10.3340/jkns.2012.52.3.273", kind: "Coauthored publication · case report",
  authorRecord: "The indexed author list includes Han Jin Jang, Department of Neurosurgery, National Medical Center, Seoul.",
  authorship: "Han Jin Jang is the first-listed author of this four-author paper. Sook Young Sim is the corresponding author. Specific CRediT contribution categories are not assigned here.",
  context: "A case report of an uncommon drug-related encephalopathy during treatment of a brain abscess.",
  limitation: "A single neurosurgical case report. It is not a spine surgery paper."
};
export const publications = [
  foraminalPaper2018,
  ...evidenceReferences.filter((item) => item.authorRecord),
  encephalopathyReport2012
];
export function getEvidence(ids: readonly string[]) {
  return evidenceReferences.filter((item) => ids.includes(item.id));
}
