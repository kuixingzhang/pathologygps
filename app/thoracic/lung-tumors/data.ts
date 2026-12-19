export type OrganId = "epi" | "sq" | "oth" | "ref";

export type Entity = {
  id: string;
  organ: OrganId;
  name: string;
  group: string;
  tag: string;
  site: string;
  figs?: string[];
  clinical: string[];
  gross: string[];
  criteria: string[];
  histology: string[];
  ihc: string[];
  molecular: string[];
  reporting: string[];
  differential: [string, string][];
  pitfalls: string[];
};

export type Organ = { id: OrganId; n: number; label: string; sub: string; hasEntities: boolean };
export type Figure = { id: string; file: string; caption: string; credit: string };
export type RefTable = { title: string; head: string[]; rows: string[][] };
export type RefPanel = { id: string; label: string; title: string; points: string[]; tables: RefTable[]; figs: string[]; note: string };

export const groups = [
 "Benign Epithelial Tumors",
 "Adenocarcinoma and Precursor Lesions",
 "Squamous Precursor and Carcinoma",
 "Other Primary Carcinomas",
 "Salivary Gland-Type Tumors",
 "Neuroendocrine Lesions and Tumors",
 "Other Primary Pulmonary Tumors",
 "Mesenchymal Tumors",
 "Lymphoid and Histiocytic Proliferations"
] as const;
export const organs: Organ[] = [
 {
  "id": "epi",
  "n": 1,
  "label": "Benign, Precursor and Adenocarcinoma",
  "sub": "Benign epithelial tumors, AAH, AIS, MIA, and invasive adenocarcinoma subtypes",
  "hasEntities": true
 },
 {
  "id": "sq",
  "n": 2,
  "label": "Squamous, Other Carcinomas and Salivary-Type",
  "sub": "Squamous precursors and carcinoma, large cell, adenosquamous, sarcomatoid, SMARCA4-deficient, and salivary gland-type tumors",
  "hasEntities": true
 },
 {
  "id": "oth",
  "n": 3,
  "label": "Neuroendocrine, Mesenchymal and Lymphoid",
  "sub": "Neuroendocrine, other primary, mesenchymal, lymphoid, and histiocytic tumors",
  "hasEntities": true
 },
 {
  "id": "ref",
  "n": 4,
  "label": "Reference: Staging, IHC and Biopsy",
  "sub": "AJCC 8, adenocarcinoma criteria and grading, IHC subtyping, biomarkers, transbronchial biopsy, and pitfalls",
  "hasEntities": false
 }
];
export const overview: string[] = [
 "Scope: WHO 5th edition tumors of the lung (epithelial, neuroendocrine, mesenchymal, lymphoid, and histiocytic), with AJCC 8 staging, biomarker, and small-sample reference panels.",
 "Adenocarcinoma spectrum: AAH, AIS, MIA, and invasive adenocarcinoma are separated by size, invasive component (≤ 5 mm), and complete sampling; AIS and MIA are diagnosed only on resection.",
 "Stage non-mucinous adenocarcinoma by invasive size (lepidic component excluded); stage invasive mucinous adenocarcinoma by total size.",
 "Subtype NSCLC on H&E; use TTF-1 plus p40 only when morphology fails.",
 "Neuroendocrine tumors: classify by mitoses per 2 mm² and necrosis; typical versus atypical carcinoid needs a resection.",
 "Think of SMARCA4-deficient undifferentiated tumor in a smoker with a thoracic mass and rhabdoid or undifferentiated morphology.",
 "Open an entity card for clinical features, gross, diagnostic criteria, histology, IHC, molecular findings, prognosis and staging, differential diagnosis, and pitfalls."
];
export const glance: Record<OrganId, string[]> = {
 "epi": [
  "AAH ≤ 5 mm, AIS ≤ 30 mm pure lepidic, MIA ≤ 30 mm with invasion ≤ 5 mm; AIS and MIA need complete sampling and cannot be diagnosed on biopsy.",
  "Invasive adenocarcinoma: report predominant pattern and percentages in 5–10% increments; IASLC grade 3 if ≥ 20% high-grade pattern.",
  "Invasive mucinous adenocarcinoma is invasive even when bland; KRAS is frequent; TTF-1 is often negative.",
  "Sclerosing pneumocytoma: dual cell population, TTF-1 positive; do not over-call a lepidic pattern."
 ],
 "sq": [
  "Squamous: p40 positive, TTF-1 negative; keratinizing, non-keratinizing, and basaloid subtypes.",
  "Large cell carcinoma is a diagnosis of exclusion in a resection; check TTF-1, p40, and neuroendocrine morphology first.",
  "Sarcomatoid carcinoma = pleomorphic carcinoma, carcinosarcoma, and pulmonary blastoma.",
  "SMARCA4-UT: complete loss of SMARCA4 (BRG1) is typical; CD34, SOX2, or SALL4 expression and absent or focal claudin-4 support the diagnosis; median survival 4–7 months."
 ],
 "oth": [
  "Carcinoid: typical < 2 mitoses/2 mm² without necrosis; atypical 2–10 mitoses/2 mm² and/or foci of necrosis; LCNEC and SCLC > 10 mitoses/2 mm².",
  "SCLC and LCNEC: neuroendocrine morphology plus markers; Ki-67 helps in crushed biopsies.",
  "Mesenchymal and lymphoid entities: use IHC and molecular tests (DICER1 for PPB, EWSR1::CREB1 for PPMS, EBV for lymphomatoid granulomatosis).",
  "PLCH: CD1a and langerin positive; see the transbronchial biopsy panel for non-neoplastic diagnoses."
 ],
 "ref": [
  "AJCC 8 staging, adenocarcinoma criteria and grading, IHC subtyping, biomarkers, transbronchial biopsy diagnoses, and common errors."
 ]
};
export const rulesHeader: string[] = [
 "Finding",
 "Think of / do",
 "Why it matters"
];
export const rules: string[][] = [
 [
  "Pure lepidic growth ≤ 30 mm, completely sampled",
  "AIS",
  "Tis; nearly 100% disease-free survival when completely resected."
 ],
 [
  "Lepidic tumor ≤ 30 mm with invasion ≤ 5 mm",
  "MIA",
  "T1mi; no lymphovascular or pleural invasion, necrosis, or STAS."
 ],
 [
  "Mucinous lepidic-appearing tumor, multifocal or consolidative",
  "Invasive mucinous adenocarcinoma",
  "Invasive by definition; TTF-1 often negative; stage on total size."
 ],
 [
  "Poorly differentiated NSCLC without glands, mucin, or keratin",
  "TTF-1 plus p40",
  "TTF-1+/p40− adenocarcinoma; p40+/TTF-1− squamous."
 ],
 [
  "Rhabdoid or undifferentiated thoracic tumor in a smoker",
  "Test SMARCA4 (BRG1)",
  "Highly aggressive; different therapy than NSCLC."
 ],
 [
  "Neuroendocrine tumor, small biopsy",
  "Carcinoid tumor NOS",
  "Typical versus atypical needs resection and mitotic counts."
 ],
 [
  "Neuroendocrine carcinoma, small cells without nucleoli",
  "SCLC",
  "Ki-67 is high; TNM staging recommended."
 ],
 [
  "Papillary or solid tumor with two cell types and TTF-1 positivity",
  "Sclerosing pneumocytoma",
  "Benign; do not call adenocarcinoma."
 ],
 [
  "Pediatric cystic lung mass",
  "Pleuropulmonary blastoma",
  "DICER1 syndrome; type governs prognosis."
 ],
 [
  "Angiocentric polymorphous lymphoid infiltrate with necrosis",
  "Lymphomatoid granulomatosis",
  "EBV-positive B cells; grade by proportion."
 ],
 [
  "Cystic lung disease in a young woman",
  "Lymphangioleiomyomatosis",
  "HMB-45 positive; tuberous sclerosis link."
 ]
];
export const figures: Figure[] = [
 {
  "id": "sp-he",
  "file": "er060.jpg",
  "caption": "Sclerosing pneumocytoma on lung biopsy: H&E.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “Ten Common Errors in Lung Pathology,” slide 60. Course or meeting name not stated on the slide."
 },
 {
  "id": "sp-ae",
  "file": "er068.jpg",
  "caption": "Sclerosing pneumocytoma: AE1/AE3 immunostain (same biopsy).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “Ten Common Errors in Lung Pathology,” slide 68. Course or meeting name not stated on the slide. Final-diagnosis slide of this case cites Khanna A, et al. Medicine (Baltimore) 2019;98(15):e15038."
 },
 {
  "id": "sp-ttf",
  "file": "er069.jpg",
  "caption": "Sclerosing pneumocytoma: TTF-1 immunostain (same biopsy).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “Ten Common Errors in Lung Pathology,” slide 69. Course or meeting name not stated on the slide. Final-diagnosis slide of this case cites Khanna A, et al. Medicine (Baltimore) 2019;98(15):e15038."
 },
 {
  "id": "ais-ct",
  "file": "st008.jpg",
  "caption": "Adenocarcinoma in situ: CT shows a ground-glass nodule (arrow).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “Lung Cancer Staging: New Twists to Complicate Your Life,” slide 8. Course or meeting name not stated on the slide."
 },
 {
  "id": "ais-lp",
  "file": "st009.jpg",
  "caption": "Adenocarcinoma in situ: lepidic growth, low power.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “Lung Cancer Staging: New Twists to Complicate Your Life,” slide 9. Course or meeting name not stated on the slide."
 },
 {
  "id": "ais-hp",
  "file": "st010.jpg",
  "caption": "Adenocarcinoma in situ: tumor cells lining preserved alveolar walls, higher power.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “Lung Cancer Staging: New Twists to Complicate Your Life,” slide 10. Course or meeting name not stated on the slide."
 },
 {
  "id": "mia-ct",
  "file": "st015.jpg",
  "caption": "Minimally invasive adenocarcinoma (staged T1mi): CT nodule (arrow) and lepidic histology.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “Lung Cancer Staging: New Twists to Complicate Your Life,” slide 15. Course or meeting name not stated on the slide."
 },
 {
  "id": "mia-part",
  "file": "ni021.jpg",
  "caption": "Lepidic adenocarcinoma with a fibrotic area (arrow): the solid component seen on CT must be correlated with histology to decide what is invasive.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “New Issues in the Classification of Lung Adenocarcinoma,” slide 21. Course or meeting name not stated on the slide."
 },
 {
  "id": "mia-inv",
  "file": "ni023.jpg",
  "caption": "Glands within desmoplastic stroma (arrows) in a mainly lepidic tumor: the question of invasion.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “New Issues in the Classification of Lung Adenocarcinoma,” slide 23. Course or meeting name not stated on the slide."
 },
 {
  "id": "inv-rml",
  "file": "st027.jpg",
  "caption": "Invasive adenocarcinoma, right middle lobe wedge resection (one of two nodules in the same patient).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “Lung Cancer Staging: New Twists to Complicate Your Life,” slide 27. Course or meeting name not stated on the slide. The two nodules were compared by molecular testing (slide 30); KRAS c.35G>T was found in the right middle lobe nodule only."
 },
 {
  "id": "inv-rul",
  "file": "st028.jpg",
  "caption": "Invasive adenocarcinoma, right upper lobe wedge resection (second nodule in the same patient).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “Lung Cancer Staging: New Twists to Complicate Your Life,” slide 28. Course or meeting name not stated on the slide. The two nodules were compared by molecular testing (slide 30); KRAS c.35G>T was found in the right middle lobe nodule only."
 },
 {
  "id": "ima-ct",
  "file": "ni006.jpg",
  "caption": "Invasive mucinous adenocarcinoma: CT with bilateral lung opacities (arrows) and lepidic-appearing mucinous histology.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “New Issues in the Classification of Lung Adenocarcinoma,” slide 6. Course or meeting name not stated on the slide. Slide cites Travis 2011 and Boland 2018."
 },
 {
  "id": "ima-he",
  "file": "er114.jpg",
  "caption": "Mucinous adenocarcinoma on biopsy: tall columnar mucinous epithelium with basal nuclei.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “Ten Common Errors in Lung Pathology,” slide 114. Course or meeting name not stated on the slide."
 },
 {
  "id": "ima-ttf",
  "file": "er116.jpg",
  "caption": "Same case: TTF-1 is only focally positive. Final diagnosis on the lecture slide: adenocarcinoma with mucinous features (TTF-1 negative).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “Ten Common Errors in Lung Pathology,” slide 116. Course or meeting name not stated on the slide."
 },
 {
  "id": "plch",
  "file": "tb051.jpg",
  "caption": "Pulmonary Langerhans cell histiocytosis: H&E (left) and CD1a/langerin immunostain (right).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 51. Course or meeting name not stated on the slide. Slide credits Mukhopadhyay S. Non-Neoplastic Pulmonary Pathology. Cambridge University Press; 2016."
 },
 {
  "id": "ihc-he",
  "file": "ni034.jpg",
  "caption": "Poorly differentiated NSCLC, difficult to subtype on H&E: no glands, no mucin, “squamoid” but no keratinization.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “New Issues in the Classification of Lung Adenocarcinoma,” slide 34. Course or meeting name not stated on the slide."
 },
 {
  "id": "ihc-ttf",
  "file": "ni035.jpg",
  "caption": "Same tumor: diffuse TTF-1 positivity; poorly differentiated adenocarcinoma.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “New Issues in the Classification of Lung Adenocarcinoma,” slide 35. Course or meeting name not stated on the slide."
 },
 {
  "id": "ihc-p63",
  "file": "ni036.jpg",
  "caption": "Same tumor: patchy p63 staining (focal squamous component?).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “New Issues in the Classification of Lung Adenocarcinoma,” slide 36. Course or meeting name not stated on the slide."
 },
 {
  "id": "ihc-p40",
  "file": "ni037.jpg",
  "caption": "Same tumor: p40 negative, so there is no squamous component.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “New Issues in the Classification of Lung Adenocarcinoma,” slide 37. Course or meeting name not stated on the slide."
 },
 {
  "id": "ihc-panel",
  "file": "ni030.jpg",
  "caption": "Poorly differentiated adenocarcinoma (pleural effusion cell block): TTF-1 positive, p63 negative, napsin A positive.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “New Issues in the Classification of Lung Adenocarcinoma,” slide 30. Course or meeting name not stated on the slide."
 },
 {
  "id": "tb-ntm",
  "file": "tb015.jpg",
  "caption": "Nontuberculous mycobacterial disease: granulomatous inflammation (H&E).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 15. Course or meeting name not stated on the slide."
 },
 {
  "id": "tb-tb",
  "file": "tb019.jpg",
  "caption": "Tuberculosis: granulomatous inflammation (H&E).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 19. Course or meeting name not stated on the slide."
 },
 {
  "id": "tb-pjp-gms",
  "file": "tb021.jpg",
  "caption": "Pneumocystis pneumonia: GMS stain showing cysts in an alveolar exudate.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 21. Course or meeting name not stated on the slide."
 },
 {
  "id": "tb-pjp-he",
  "file": "tb022.jpg",
  "caption": "Pneumocystis pneumonia: foamy intra-alveolar exudate (H&E).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 22. Course or meeting name not stated on the slide."
 },
 {
  "id": "tb-histo",
  "file": "tb028.jpg",
  "caption": "Disseminated histoplasmosis (H&E).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 28. Course or meeting name not stated on the slide."
 },
 {
  "id": "tb-crypto",
  "file": "tb031.jpg",
  "caption": "Cryptococcal pneumonia (H&E).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 31. Course or meeting name not stated on the slide."
 },
 {
  "id": "tb-lipoid",
  "file": "tb033.jpg",
  "caption": "Exogenous lipoid pneumonia: vacuolated macrophages and lipid droplets.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 33. Course or meeting name not stated on the slide."
 },
 {
  "id": "tb-vape",
  "file": "tb035.jpg",
  "caption": "Exogenous lipoid pneumonia in a vaping-associated case.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 35. Course or meeting name not stated on the slide. Slide cites Mukhopadhyay S, et al. Am J Clin Pathol 2020;153(1):30-39 (PMID 31621873)."
 },
 {
  "id": "tb-amio",
  "file": "tb037.jpg",
  "caption": "Amiodarone lung disease (H&E).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 37. Course or meeting name not stated on the slide."
 },
 {
  "id": "tb-pembro",
  "file": "tb039.jpg",
  "caption": "Pembrolizumab toxicity: CT on drug and after cessation of treatment.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 39. Course or meeting name not stated on the slide. Slide cites Sehgal S, et al. Respir Med Case Rep 2016;19:118-120."
 },
 {
  "id": "tb-pap",
  "file": "tb041.jpg",
  "caption": "Pulmonary alveolar proteinosis: eosinophilic granular material filling alveoli.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 41. Course or meeting name not stated on the slide."
 },
 {
  "id": "tb-sarc",
  "file": "tb043.jpg",
  "caption": "Sarcoidosis: granulomas in a transbronchial biopsy (arrows).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 43. Course or meeting name not stated on the slide. Slide credits Mukhopadhyay S. Non-Neoplastic Pulmonary Pathology. Cambridge University Press; 2016."
 },
 {
  "id": "tb-hp",
  "file": "tb045.jpg",
  "caption": "Hypersensitivity pneumonitis (H&E).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 45. Course or meeting name not stated on the slide."
 },
 {
  "id": "tb-eos",
  "file": "tb049.jpg",
  "caption": "Eosinophilic pneumonia: alveolar exudate with eosinophils (H&E).",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “What Can You Diagnose in Transbronchial Biopsies Other Than Tumor?,” slide 49. Course or meeting name not stated on the slide."
 },
 {
  "id": "tb-srif",
  "file": "er097.jpg",
  "caption": "Smoking-related interstitial fibrosis: thick, ropy, hyalinized collagen in alveolar septa.",
  "credit": "Courtesy of Sanjay Mukhopadhyay, MD, Cleveland Clinic (lecture slide). Lecture: “Ten Common Errors in Lung Pathology,” slide 97. Course or meeting name not stated on the slide. Slide cites Katzenstein ALA, et al. Hum Pathol 2010;41:316-325."
 }
];
export const panels: RefPanel[] = [
 {
  "id": "terms",
  "label": "WHO5 terminology",
  "title": "Preferred and obsolete terms (WHO5)",
  "points": [
   "Use the WHO5 term in the first column; the second column lists terms WHO5 does not recommend (many are obsolete).",
   "“Bronchioloalveolar carcinoma (BAC)” is obsolete in every form: use AIS, MIA, lepidic-predominant adenocarcinoma, or invasive mucinous adenocarcinoma.",
   "WHO5 uses “subtype” for histologic types of adenocarcinoma (older documents say “variant”).",
   "“Sarcomatoid carcinoma” is an umbrella term for pleomorphic carcinoma, carcinosarcoma, and pulmonary blastoma."
  ],
  "tables": [
   {
    "title": "",
    "head": [
     "WHO5 term",
     "Acceptable",
     "Not recommended"
    ],
    "rows": [
     [
      "Bronchial papillomas",
      "squamous papilloma; columnar cell papilloma; mixed papilloma",
      "—"
     ],
     [
      "Sclerosing pneumocytoma",
      "—",
      "sclerosing hemangioma (obsolete)"
     ],
     [
      "Bronchiolar adenoma / ciliated muconodular papillary tumor",
      "—",
      "peripheral papilloma; solitary peripheral ciliated glandular papilloma"
     ],
     [
      "Atypical adenomatous hyperplasia of the lung",
      "—",
      "atypical alveolar hyperplasia; bronchial adenoma; atypical bronchioloalveolar hyperplasia; atypical alveolar epithelial hyperplasia; atypical alveolar cell hyperplasia"
     ],
     [
      "Adenocarcinoma in situ of the lung",
      "—",
      "bronchioloalveolar carcinoma (obsolete)"
     ],
     [
      "Minimally invasive adenocarcinoma of the lung",
      "—",
      "microinvasive adenocarcinoma; bronchioloalveolar carcinoma (obsolete)"
     ],
     [
      "Invasive non-mucinous adenocarcinoma of the lung",
      "—",
      "bronchioloalveolar/bronchoalveolar carcinoma (obsolete)"
     ],
     [
      "Invasive mucinous adenocarcinoma of the lung",
      "—",
      "mucinous bronchioloalveolar/bronchoalveolar carcinoma (obsolete)"
     ],
     [
      "Colloid adenocarcinoma of the lung",
      "—",
      "mucinous cystadenocarcinoma; mucinous cystic tumor of borderline malignancy"
     ],
     [
      "Fetal adenocarcinoma of the lung",
      "—",
      "pulmonary endodermal tumor resembling fetal lung"
     ],
     [
      "Enteric-type adenocarcinoma of the lung",
      "—",
      "pulmonary intestinal-type adenocarcinoma; adenocarcinoma with intestinal differentiation"
     ],
     [
      "Squamous dysplasia and carcinoma in situ of the lung",
      "preinvasive squamous lesions; high-grade intraepithelial neoplasia",
      "squamous atypia; bronchial dysplasia; angiogenic squamous dysplasia; bronchial premalignancy; early non-invasive cancer"
     ],
     [
      "Squamous cell carcinoma of the lung",
      "—",
      "epidermoid carcinoma"
     ],
     [
      "Lymphoepithelial carcinoma of the lung",
      "—",
      "lymphoepithelioma-like carcinoma; lymphoepithelioma; lymphoepithelial-like carcinoma"
     ],
     [
      "Large cell carcinoma of the lung",
      "—",
      "large cell anaplastic carcinoma; large cell undifferentiated carcinoma"
     ],
     [
      "Pleomorphic carcinoma of the lung",
      "“sarcomatoid carcinoma” is an overarching term that encompasses pleomorphic carcinoma, carcinosarcoma, and pulmonary blastoma",
      "monophasic or biphasic carcinomas, with or without heterologous components; metaplastic carcinomas (obsolete)"
     ],
     [
      "Carcinosarcoma of the lung",
      "—",
      "heterologous sarcomatoid carcinoma; biphasic sarcomatoid carcinoma"
     ],
     [
      "Thoracic SMARCA4-deficient undifferentiated tumor",
      "—",
      "SMARCA4-deficient thoracic sarcoma; SMARCA4-deficient thoracic sarcomatoid tumor"
     ],
     [
      "Pleomorphic adenoma of the lung",
      "—",
      "benign mixed tumor"
     ],
     [
      "Adenoid cystic carcinoma of the lung",
      "—",
      "cylindroma; adenocystic carcinoma"
     ],
     [
      "Epithelial-myoepithelial carcinoma of the lung",
      "—",
      "adenomyoepithelioma; pneumocytic adenomyoepithelioma; epimyoepithelial carcinoma; epithelial-myoepithelial tumor; malignant mixed tumor comprising epithelial and myoepithelial cells"
     ],
     [
      "Mucoepidermoid carcinoma of the lung",
      "—",
      "mucoepidermoid tumor"
     ],
     [
      "Myoepithelioma and myoepithelial carcinoma of the lung",
      "myoepithelial tumor",
      "—"
     ],
     [
      "Small cell lung carcinoma",
      "—",
      "oat cell carcinoma; undifferentiated SCLC; intermediate cell–type SCLC; mixed small cell / large cell carcinoma"
     ],
     [
      "Melanoma of the lung",
      "mucosal melanoma; mucosal lentiginous melanoma; pulmonary melanoma; lung melanoma",
      "—"
     ],
     [
      "Pulmonary hamartoma",
      "—",
      "chondroid hamartoma; mesenchymoma"
     ],
     [
      "Diffuse pulmonary lymphangiomatosis",
      "—",
      "lymphangiomatosis; lymphatic dysplasia"
     ],
     [
      "Pleuropulmonary blastoma",
      "—",
      "rhabdomyosarcoma arising in congenital cystic adenomatoid malformation; pulmonary blastoma of childhood; pulmonary sarcoma arising in mesenchymal cystic hamartoma; embryonal rhabdomyosarcoma arising within congenital bronchogenic cyst; pulmonary blastoma associated with cystic lung disease; pleuropulmonary blastoma in congenital cystic adenomatoid malformation"
     ],
     [
      "Congenital peribronchial myofibroblastic tumor",
      "—",
      "bronchopulmonary fibrosarcoma; NTRK-rearranged mesenchymal tumor; congenital bronchopulmonary leiomyosarcoma"
     ],
     [
      "Primary pulmonary myxoid sarcoma with EWSR1-CREB1 fusion",
      "primary pulmonary myxoid sarcoma",
      "low-grade malignant myxoid endobronchial tumor"
     ],
     [
      "PEComa of the lung",
      "—",
      "sugar tumor; clear cell tumor"
     ],
     [
      "MALT lymphoma of the lung",
      "bronchus-associated lymphoid tissue (BALT) lymphoma; BALToma; MALToma",
      "pseudolymphoma (obsolete)"
     ],
     [
      "Pulmonary diffuse large B-cell lymphoma",
      "diffuse large B-cell non-Hodgkin lymphoma",
      "high-grade mucosa-associated lymphoid tissue lymphoma"
     ],
     [
      "Lymphomatoid granulomatosis of the lung",
      "—",
      "angiocentric immunoproliferative lesion (obsolete)"
     ],
     [
      "Intravascular large B-cell lymphoma of the lung",
      "—",
      "malignant angioendotheliomatosis; neoplastic angioendotheliomatosis; angiotropic lymphoma; intravascular lymphomatosis; angioendotheliotropic lymphoma"
     ],
     [
      "Pulmonary Langerhans cell histiocytosis",
      "—",
      "pulmonary eosinophilic granuloma; pulmonary Langerhans cell granulomatosis; pulmonary histiocytosis X (obsolete)"
     ],
     [
      "Pulmonary Erdheim-Chester disease",
      "—",
      "lipogranulomatosis; lipoid granulomatosis; lipid (cholesterol) granulomatosis; polyostotic sclerosing histiocytosis"
     ]
    ]
   }
  ],
  "figs": [],
  "note": ""
 },
 {
  "id": "staging",
  "label": "AJCC 8 staging",
  "title": "Staging essentials (TNM, 8th edition)",
  "points": [
   "AJCC 8 (UICC 8) replaced the 7th edition in January 2017; it was built on 94,708 patients from 16 countries.",
   "Tis = adenocarcinoma in situ (stage 0 when TisN0M0); T1mi = minimally invasive adenocarcinoma. Squamous carcinoma in situ is also Tis.",
   "T is subdivided every 10 mm from 10 to 50 mm (T1a–c, T2a–b); > 50 to 70 mm is T3; > 70 mm is T4.",
   "T2 also covers involvement of the main bronchus, visceral pleural invasion, or atelectasis or obstructive pneumonitis extending to the hilum. Diaphragm invasion is T4. Mediastinal pleural invasion is no longer used.",
   "Non-mucinous adenocarcinoma with a lepidic component: pathologic T uses only the invasive component (lepidic growth is subtracted). Example (lecture): a 3.4 cm tumor that is 50% invasive has 1.7 cm of invasive tumor and is pT1b.",
   "Clinical T for part-solid nodules uses the solid component on CT only. Example (lecture, quoting the AJCC manual): a 15 mm part-solid opacity with a 7 mm solid component is cT1a.",
   "Invasive mucinous adenocarcinoma: use the whole tumor size (including lepidic areas); no invasive-size adjustment.",
   "Multiple nodules: decide between separate primaries and intrapulmonary metastasis by comprehensive histologic assessment (predominant and minor patterns, cytology, stroma), supported by comparative molecular profiling.",
   "Do not assume two adenocarcinomas are related: molecular studies show many are synchronous primaries, not T3, T4, or M1 (lecture; Mansuet-Lupo 2019; Chang 2019).",
   "M1a is unchanged; a single metastasis in a single distant organ is M1b; multiple metastases in one or more organs are M1c. N staging is largely unchanged.",
   "SCLC: staged by TNM (recommended by WHO5); the Veterans Administration limited- versus extensive-stage system is still often used.",
   "A multidisciplinary approach is recommended; a clearer histologic definition of the invasive component is under development by the IASLC Pathology Committee."
  ],
  "tables": [],
  "figs": [],
  "note": ""
 },
 {
  "id": "size",
  "label": "Adenocarcinoma spectrum",
  "title": "Adenocarcinoma spectrum: size and invasion criteria",
  "points": [
   "Apply these criteria only after complete sampling of the lesion.",
   "AIS and MIA cannot be diagnosed on biopsy or cytology; a nodule with pure lepidic growth that is only partly sampled should be reported as lepidic adenocarcinoma with a comment.",
   "Completely resected AIS and MIA have nearly 100% disease-free survival (WHO5)."
  ],
  "tables": [
   {
    "title": "Size and invasion criteria",
    "head": [
     "Lesion",
     "Total size",
     "Invasive component",
     "Key boundary"
    ],
    "rows": [
     [
      "Atypical adenomatous hyperplasia (AAH)",
      "Usually ≤ 5 mm",
      "No invasion",
      "Localized proliferation of mildly to moderately atypical pneumocytes or club cells along alveolar walls."
     ],
     [
      "Adenocarcinoma in situ (AIS)",
      "≤ 30 mm",
      "No invasion",
      "Pure lepidic growth; no stromal, vascular, lymphatic, or pleural invasion; no tumor necrosis or spread through air spaces (STAS)."
     ],
     [
      "Minimally invasive adenocarcinoma (MIA)",
      "≤ 30 mm",
      "≤ 5 mm",
      "Predominantly lepidic with invasion ≤ 5 mm; no lymphovascular or pleural invasion, necrosis, or STAS."
     ],
     [
      "Invasive adenocarcinoma",
      "Any size",
      "> 5 mm or other exclusion criterion",
      "Invasion > 5 mm, lymphovascular or pleural invasion, necrosis, or STAS; classify by predominant pattern."
     ]
    ]
   }
  ],
  "figs": [],
  "note": ""
 },
 {
  "id": "patterns",
  "label": "Patterns and grading",
  "title": "Invasive non-mucinous adenocarcinoma: patterns, recording, and grading",
  "points": [
   "Report the percentage of each pattern in 5–10% increments and name the predominant pattern.",
   "Prognosis by predominant pattern: lepidic best; acinar and papillary intermediate; solid and micropapillary worst."
  ],
  "tables": [
   {
    "title": "Histologic patterns",
    "head": [
     "Pattern",
     "Defining morphology",
     "Practical note"
    ],
    "rows": [
     [
      "Lepidic",
      "Neoplastic type II pneumocytes or club cells line pre-existing alveolar walls.",
      "Alveolar architecture preserved. Invasive lepidic-predominant tumor has invasion > 5 mm or another exclusion feature."
     ],
     [
      "Acinar",
      "Neoplastic glands with round, oval, or irregular lumina.",
      "Glands infiltrate myofibroblastic stroma; fused (cribriform) glands count as a high-grade pattern for grading."
     ],
     [
      "Papillary",
      "Glandular tumor cells cover fibrovascular cores.",
      "Tangentially cut lepidic growth can mimic papillae; true papillae have fibrovascular cores."
     ],
     [
      "Micropapillary",
      "Tufts or nests without fibrovascular cores, floating in air spaces.",
      "Often with STAS and higher recurrence risk."
     ],
     [
      "Solid",
      "Sheets of tumor cells without recognizable glands, papillae, or lepidic growth.",
      "Needs mucin or pneumocyte markers (TTF-1) to confirm glandular differentiation."
     ]
    ]
   },
   {
    "title": "IASLC three-tier grade (resected early-stage adenocarcinoma, recommended in WHO5)",
    "head": [
     "Grade",
     "Definition"
    ],
    "rows": [
     [
      "Grade 1",
      "Lepidic-predominant, with no or < 20% high-grade pattern."
     ],
     [
      "Grade 2",
      "Acinar- or papillary-predominant, with no or < 20% high-grade pattern."
     ],
     [
      "Grade 3",
      "Any tumor with ≥ 20% high-grade pattern (solid, micropapillary, cribriform, or complex glandular: fused glands or single cells infiltrating desmoplastic stroma)."
     ]
    ]
   },
   {
    "title": "Reporting in resections",
    "head": [
     "Element",
     "Recommended approach"
    ],
    "rows": [
     [
      "Predominant pattern",
      "The single pattern with the largest proportion."
     ],
     [
      "Invasive size",
      "For non-mucinous adenocarcinoma with a lepidic component, pathologic T uses the invasive size."
     ],
     [
      "Adverse features",
      "Document lymphovascular invasion, visceral pleural invasion, tumor necrosis, and STAS."
     ]
    ]
   }
  ],
  "figs": [],
  "note": ""
 },
 {
  "id": "ihc",
  "label": "NSCLC subtyping (IHC)",
  "title": "Subtyping non-small cell carcinoma by immunohistochemistry",
  "points": [
   "Subtype on H&E first; use IHC when morphology fails (no glands, no mucin, no keratinization) and sparingly otherwise. Some tumors stay unclassifiable even after IHC.",
   "Smallest useful panel: TTF-1 plus p40. TTF-1 positive and p40 negative = adenocarcinoma; p40 positive and TTF-1 negative = squamous cell carcinoma.",
   "p40 is more specific than p63 for squamous cell carcinoma (lecture, citing Bishop 2012): p63 is positive in a minority of adenocarcinomas.",
   "TTF-1 and napsin A are positive in about 75–80% of adenocarcinomas; even focal TTF-1 is enough to favor glandular differentiation.",
   "TTF-1 clone 8G7G3/1 is the most specific and SPT24 the most sensitive (WHO5).",
   "TTF-1 plus p40 in the same tumor usually means adenocarcinoma; consider adenosquamous carcinoma if both are present in separate components.",
   "Exclude TTF-1 staining in entrapped pneumocytes. TTF-1 is also expressed by neuroendocrine tumors, thyroid tumors, and some gynecologic carcinomas; napsin A by renal cell carcinoma. CK7 is not specific.",
   "Solid-predominant adenocarcinoma needs IHC or a mucin stain to confirm glandular differentiation.",
   "On small biopsies, terms such as “NSCLC, favor adenocarcinoma” or “favor squamous cell carcinoma” follow the IHC result; a tumor negative for both is NSCLC NOS."
  ],
  "tables": [],
  "figs": [
   "ihc-he",
   "ihc-ttf",
   "ihc-p63",
   "ihc-p40",
   "ihc-panel"
  ],
  "note": ""
 },
 {
  "id": "bio",
  "label": "Biomarkers",
  "title": "Molecular and PD-L1 testing",
  "points": [
   "Oncogenic drivers in adenocarcinoma include EGFR, KRAS, BRAF, ALK, ROS1, RET, NTRK1–3, MET, ERBB2 (HER2), MAP2K1, NRAS, and NRG1; targeted agents exist for EGFR, ALK, ROS1, BRAF, MET, RET, and NTRK alterations.",
   "About two thirds of adenocarcinomas carry one of these alterations, all signaling through RAS/MAPK. EGFR and ERBB2 mutations and ALK, ROS1, RET, and NTRK fusions are enriched in never-smokers; KRAS, NRAS, and MAP2K1 mutations in smokers.",
   "PD-L1 testing is recommended for advanced-stage non-neuroendocrine carcinoma: a tumor proportion score ≥ 50% qualifies for first-line pembrolizumab.",
   "Lecture point: in stage IV NSCLC, first-line pembrolizumab requires EGFR and ALK negative and PD-L1 (22C3) ≥ 50%; PD-L1 matters most in driver-negative stage IV adenocarcinoma.",
   "Colloid adenocarcinoma is generally negative for EGFR and ALK.",
   "Carcinoids: multiple molecular subgroups. SCLC: TP53 and RB1 loss is obligatory."
  ],
  "tables": [],
  "figs": [],
  "note": ""
 },
 {
  "id": "biopsy",
  "label": "Biopsy and resection rules",
  "title": "What cannot be diagnosed on small samples",
  "points": [
   "AIS and MIA: resection with complete sampling only.",
   "Atypical adenomatous hyperplasia: not diagnosable without removal of the lesion.",
   "Typical versus atypical carcinoid: resection required; report “carcinoid tumor NOS” on small biopsies.",
   "Large cell carcinoma: diagnosis of exclusion in a resection; on small biopsies report NSCLC NOS or favor a lineage by IHC.",
   "Transbronchial biopsy: do not diagnose NSIP, RB-ILD or DIP, or LIP. UIP can rarely be diagnosed.",
   "Report lepidic growth on a biopsy as “lepidic pattern” with a comment; invasion cannot be assessed.",
   "Crush artifact is common in SCLC and carcinoid biopsies; Ki-67 can help."
  ],
  "tables": [],
  "figs": [],
  "note": ""
 },
 {
  "id": "tbbx",
  "label": "Transbronchial biopsy",
  "title": "Transbronchial biopsy: non-neoplastic diagnoses to know",
  "points": [
   "A transbronchial biopsy samples alveolated lung; sampling error limits it, and cryobiopsies give larger specimens.",
   "Diagnosable in many cases: infections, drug toxicity, lipoid pneumonia, PAP, sarcoidosis, hypersensitivity pneumonitis, eosinophilic pneumonia, PLCH (see the PLCH entry), and organizing pneumonia.",
   "UIP can rarely be diagnosed (cases with honeycomb change and fibroblast foci); do not diagnose NSIP, RB-ILD or DIP, or LIP on transbronchial biopsies."
  ],
  "tables": [
   {
    "title": "Transbronchial biopsy diagnoses (lecture)",
    "head": [
     "Diagnosis",
     "Key morphology",
     "Figure"
    ],
    "rows": [
     [
      "Nontuberculous mycobacterial disease",
      "Granulomatous inflammation; confirm with AFB and cultures.",
      "Figure 21"
     ],
     [
      "Tuberculosis",
      "Necrotizing or non-necrotizing granulomas; AFB stain and culture.",
      "Figure 22"
     ],
     [
      "Pneumocystis pneumonia",
      "Foamy intra-alveolar exudate; GMS shows cysts.",
      "Figure 24, 23"
     ],
     [
      "Histoplasmosis",
      "Granulomatous inflammation with small yeast forms (GMS); confirm by culture or serology.",
      "Figure 25"
     ],
     [
      "Cryptococcal pneumonia",
      "Granulomatous inflammation with encapsulated yeast; confirm with special stains.",
      "Figure 26"
     ],
     [
      "Lipoid pneumonia (exogenous, vaping-associated)",
      "Vacuolated macrophages and lipid droplets; clinical exposure history.",
      "Figure 27, 28"
     ],
     [
      "Amiodarone lung disease",
      "Foamy (vacuolated) alveolar macrophages with interstitial and organizing inflammation; correlate with drug history.",
      "Figure 29"
     ],
     [
      "Checkpoint inhibitor (pembrolizumab) toxicity",
      "Drug-related inflammatory pattern; improves after stopping the drug.",
      "Figure 30"
     ],
     [
      "Pulmonary alveolar proteinosis",
      "Eosinophilic granular material filling alveoli.",
      "Figure 31"
     ],
     [
      "Sarcoidosis",
      "Well-formed nonnecrotizing granulomas along bronchovascular structures.",
      "Figure 32"
     ],
     [
      "Hypersensitivity pneumonitis",
      "Cellular bronchiolitis with interstitial chronic inflammation and poorly formed granulomas.",
      "Figure 33"
     ],
     [
      "Eosinophilic pneumonia",
      "Alveolar eosinophils and macrophages.",
      "Figure 34"
     ],
     [
      "Organizing pneumonia",
      "Fibroblast plugs in alveolar ducts and airspaces.",
      ""
     ],
     [
      "Pulmonary Langerhans cell histiocytosis",
      "CD1a- and langerin-positive cells in stellate nodules.",
      "See PLCH entry"
     ]
    ]
   }
  ],
  "figs": [
   "tb-ntm",
   "tb-tb",
   "tb-pjp-gms",
   "tb-pjp-he",
   "tb-histo",
   "tb-crypto",
   "tb-lipoid",
   "tb-vape",
   "tb-amio",
   "tb-pembro",
   "tb-pap",
   "tb-sarc",
   "tb-hp",
   "tb-eos"
  ],
  "note": "Methotrexate toxicity is also covered in the lecture as a diagnosable drug reaction."
 },
 {
  "id": "errors",
  "label": "Common errors",
  "title": "Common errors in lung pathology (lecture)",
  "points": [
   "Missing aspirated food particles in pneumonia and granulomatous inflammation.",
   "Over-use and misinterpretation of mesothelial markers (WT-1, calretinin) in tumors outside the pleura; a lung mass with widespread metastases and no pleural disease argues against mesothelioma (lecture case: metastatic adenocarcinoma).",
   "Diagnosing granulomatosis with polyangiitis from clinical findings alone; search for infection and require adequate histology.",
   "Over-emphasizing a lepidic pattern (for example sclerosing pneumocytoma mistaken for adenocarcinoma).",
   "Over-diagnosing IgG4-related lung disease.",
   "Under-recognizing smoking-related interstitial fibrosis, common in lobectomies and often occult (thick, ropy hyalinized collagen in alveolar septa, smoker’s macrophages, emphysema).",
   "Using IHC for subtyping when H&E suffices, and the reverse: not using IHC when morphology fails.",
   "Misinterpreting TTF-1: mucinous adenocarcinoma is frequently TTF-1 negative or focal."
  ],
  "tables": [],
  "figs": [
   "tb-srif"
  ],
  "note": ""
 },
 {
  "id": "epi",
  "label": "Epidemiology",
  "title": "Epidemiology, etiology, and presentation (WHO5)",
  "points": [
   "Lung cancer is the leading cause of cancer death worldwide (more than 2 million new cases and 1.7 million deaths estimated globally); cigarette smoking is the leading cause.",
   "Other causes: radon, asbestos and other occupational agents, air pollution, secondhand smoke, chronic lung disease (pulmonary fibrosis, COPD, α1-antitrypsin deficiency, tuberculosis), and family history.",
   "Adenocarcinoma is the most frequent type in never-smokers; SCC and SCLC have the strongest smoking association.",
   "US histologic mix (2012–2016): adenocarcinoma > 50%, SCC about 22%, SCLC about 13%, LCC about 1%.",
   "80–90% of patients are symptomatic at diagnosis; in the US about 16% present with localized disease and more than 60% with distant metastases.",
   "Paraneoplastic syndromes occur in up to 10%; they are less common in adenocarcinoma. Hypercalcemia is rare in SCLC and nearly pathognomonic for SCC.",
   "Screening CT detects more adenocarcinomas at lower stage (50% of screen-detected cancers were stage I in the US National Lung Screening Trial).",
   "Imaging: adenocarcinoma is usually a peripheral nodule or mass; about two thirds of SCCs are central. PET-CT is less reliable for subsolid nodules with a small or absent solid component, neuroendocrine tumors, and mucinous adenocarcinoma."
  ],
  "tables": [],
  "figs": [],
  "note": ""
 }
];
export const entities: Entity[] = [
 {
  "id": "bronchial-papilloma",
  "organ": "epi",
  "name": "Bronchial papillomas",
  "group": "Benign Epithelial Tumors",
  "tag": "Benign",
  "site": "Solitary papillomas are usually central and endobronchial, and rarely peripheral and endobronchiolar.",
  "clinical": [
   "Most patients present with obstructive symptoms or hemoptysis, but as many as 25% may be asymptomatic, presenting with incidental radiographic detection.",
   "High-resolution CT findings demonstrate endobronchial plaques, nodules, or airway thickening in addition to air trapping, atelectasis, consolidation, and bronchiectasis. PET avidity is reported in several studied glandular and mixed papillomas.",
   "Lung involvement by squamous papillomatosis demonstrates diffuse, poorly defined, non-calcified parenchymal centrilobular opacities, as well as cavitated thick-walled nodules.",
   "Solitary squamous cell papillomas are exceedingly rare, accounting for < 1% of all lung neoplasms, but they are far more common than either glandular or mixed papillomas.",
   "Squamous cell and mixed papillomas are 3 times as common in men as in women, while glandular papillomas have an equal sex distribution. Patients are usually in their sixth decade of life.",
   "Squamous papillomatosis involving the bronchial tree or lung parenchyma is related to laryngotracheal papillomatosis."
  ],
  "gross": [
   "Solitary papillomas arise from the wall of mainstem, secondary, or tertiary bronchi. They range from 7 to > 90 mm, with a median size of 15 mm. Almost all form exophytic, polypoid, tan-white, and friable lesions, protruding into airway lumina.",
   "Distal and sometimes proximal airways may be bronchiectatic. The distal lung may show secondary obstructive effects such as atelectasis, consolidation, or honeycomb change. Multiple lesions may impart a velvety appearance to the bronchial mucosa.",
   "Involved lung is bronchiectatic, with cavities filled with white-tan friable papillary fronds."
  ],
  "criteria": [
   "Definition: Squamous cell papilloma is a papillary tumor consisting of delicate connective tissue fronds lined with squamous epithelium; it can be solitary or multiple, and exophytic or inverted. Glandular papilloma is a benign papillary tumor lined by non-ciliated columnar cells, with varying numbers of cuboidal and goblet cells.",
   "Mixed squamous and glandular papilloma is an endobronchial papillary tumor showing an admixture of squamous and glandular epithelium; each epithelial type should constitute at least one third of the epithelium.",
   "Squamous cell papilloma: papillary fronds with delicate connective tissue fibrovascular cores lined by mature squamous epithelium",
   "Glandular papilloma: papillary tumor lined by non-ciliated columnar, cuboidal, and/or goblet cells",
   "Mixed squamous and glandular papilloma: papillary tumor lined by mixed squamous and glandular epithelium – each type should constitute at least one third of the epithelium",
   "Usually in an endobronchial location: Complete excision with thorough histological evaluation to exclude carcinoma",
   "ICD-O coding: 8052/0 Squamous cell papilloma, NOS; 8053/0 Squamous cell papilloma, inverted; 8260/0 Glandular papilloma; 8560/0 Mixed squamous cell and glandular papilloma",
   "Terminology: Acceptable: squamous papilloma; columnar cell papilloma; mixed papilloma."
  ],
  "histology": [
   "Squamous cell papilloma: Squamous cell papillomas feature arborizing loose fibrovascular cores covered by stratified squamous epithelium. Exophytic tumors have orderly epithelial maturation and often keratinized surface cells. Acanthosis, parakeratosis, and intraepithelial neutrophils are common.",
   "Less than 25% of solitary papillomas feature typical HPV viral cytopathic effect, including binucleate forms, wrinkled nuclei, and perinuclear haloes. Occasional dyskeratotic cells, large atypical cells, and mitotic figures above the basal layer can be seen.",
   "Dysplasia is graded according to the current WHO classification.",
   "Inverted papillomas are also exophytic, but they have squamous epithelial invaginations. Cells may extend into seromucinous glands, but basal lamina invests the endophytic nests. Cells are usually non-keratinizing and demonstrate orderly maturation.",
   "Squamous cell papillomas may occasionally infiltrate beyond the bronchial wall, with parenchymal involvement featuring either solid intra-alveolar nests of cytologically bland non-keratinizing cells or large cysts lined by similar cells.",
   "Reactive type II pneumocytes lining alveolar walls may be prominent. Surrounding lung may be inflamed or fibrotic. Viral cytopathic effect is usually seen in instances of pulmonary laryngotracheal papillomatosis.",
   "Immunohistochemical or in situ DNA hybridization studies correlate with the morphological finding of koilocytosis.",
   "The differential diagnosis includes inflammatory polyp and squamous cell carcinoma (SCC). Endobronchial inflammatory polyps show conspicuous inflammation and, despite focal squamous metaplasia, they lack true papillary architecture, stromal cores, and proliferative epithelium.",
   "SCCs, which can be endobronchial and papillary, feature malignant cytological features even when stromal invasion and desmoplasia are not apparent.",
   "Inverted papillomas can be indistinguishable from invasive SCC; however, parenchymal destruction and overt cytological atypia favor a diagnosis of malignancy.",
   "The recognition of even focal carcinoma within a papilloma warrants a diagnosis of carcinoma; therefore, small biopsy samples showing mature papillary squamous epithelium may not exclude the diagnosis of SCC.",
   "Glandular papilloma: Glandular papillomas feature broad epithelial-lined fronds with vascular or hyalinized stromal cores. Stratified or pseudostratified columnar epithelium may form micropapillary tufts.",
   "Uniform non-ciliated columnar cells have eosinophilic cytoplasm and round regular nuclei, and interspersed mucinous cells may be seen. The cytoplasm can be clear, but nuclear atypia, mitoses, and necrosis are absent. Stromal cores often contain sheets of plasma cells."
  ],
  "ihc": [],
  "molecular": [],
  "reporting": [
   "Surgically resected solitary squamous cell papillomas do not recur, but as many as 20% of patients treated with endoscopic removal have local tumor recurrences.",
   "Transformation into SCC is uncertain, and most reported cases represent inadequately sampled or misdiagnosed carcinoma; however, HPV-associated papillomas in the setting of papillomatosis (particularly associated with subtypes 16, 18, and 31/33/35) are recognized as having malignant potential.",
   "Laryngotracheal papillomatosis can spread into the lower respiratory tract in as many as 5% of patients, and into the alveolar parenchyma in < 5% of juvenile cases. Bronchial and pulmonary involvement may be related to prior treatments or reflux disease.",
   "These lesions may develop into abscesses and eventually bronchiectasis. Malignant transformation does not exceed 2%. This disease is incurable, although antiviral and immunomodulatory therapies, as well as HPV vaccines, are promising.",
   "Glandular papillomas are benign tumors that may recur if not completely removed. Malignant transformation has not been reported.",
   "Surgical resection appears curative for mixed squamous and glandular papillomas. SCC arising in a mixed squamous and glandular papilloma has been reported."
  ],
  "differential": [
   [
    "Squamous cell carcinoma",
    "Invasion, marked atypia, and necrosis favor carcinoma. WHO5: most reported “malignant transformation” reflects inadequate sampling or misdiagnosed carcinoma."
   ],
   [
    "Papillary adenoma and papillary adenocarcinoma",
    "Peripheral parenchymal location and TTF-1–positive cuboidal lining favor papillary adenoma; bronchial papillomas are endobronchial."
   ],
   [
    "Squamous papillomatosis",
    "Multiple airway or parenchymal lesions; correlate with laryngotracheal disease and HPV status."
   ],
   [
    "Reactive squamous metaplasia",
    "Papillomas form a discrete mass with arborizing fibrovascular cores; inverted forms show endophytic nests with intact basal lamina."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "sclerosing-pneumocytoma",
  "organ": "epi",
  "name": "Sclerosing pneumocytoma",
  "group": "Benign Epithelial Tumors",
  "tag": "Benign",
  "site": "Sclerosing pneumocytoma is typically solitary and peripheral.",
  "clinical": [
   "Patients are typically asymptomatic, with the tumor often discovered incidentally. Radiographs show a solitary circumscribed mass, which may rarely be calcified or cystic.",
   "Sclerosing pneumocytoma occurs in a wide age range (11–80 years), with female predominance. The incidence is higher in eastern Asian populations and rare among individuals of European descent."
  ],
  "gross": [
   "The tumors are well-circumscribed masses that are solid and show a variegated gray-tan to yellow on cut section, with foci of hemorrhage. Cystic degeneration and calcification may be evident."
  ],
  "criteria": [
   "Definition: Sclerosing pneumocytoma is a tumor of pneumocytic origin composed of a dual population of surface cells resembling type II pneumocytes and round cells. The tumor demonstrates varying amounts of solid, papillary, sclerotic, and hemorrhagic patterns.",
   "Well-circumscribed lesion composed of a dual population of surface and round cells",
   "A mixture of papillary, sclerotic, solid, and hemorrhagic growth patterns is usually present",
   "Distinctive immunostaining profile: TTF1 and EMA being positive in surface and round cells and cytokeratin staining being positive in the surface cells but weak or absent in the round cells",
   "ICD-O coding: 8832/0 Sclerosing pneumocytoma",
   "Terminology: Not recommended: sclerosing hemangioma (obsolete)."
  ],
  "histology": [
   "The key feature of sclerosing pneumocytoma is the presence of two cell types: cuboidal surface cells and round stromal cells, both of which are considered neoplastic. The surface cells are cuboidal and morphologically similar to type II pneumocytes.",
   "The round cells are small, with well-defined borders and central bland nuclei with fine chromatin and scant small nucleoli. The tumors typically have a combination of growth patterns: papillary, sclerotic, solid, and hemorrhagic.",
   "In the papillary pattern, complex papillary structures are covered by surface cells overlying a core of round cells as opposed to true fibrovascular cores.",
   "The sclerotic area is composed of fibrosis with hyalinized collagen, in which variable inflammatory cells, hemosiderin deposition, cholesterol clefts, calcification, and ossification may be seen.",
   "The solid pattern is composed of sheets of round cells, in which there may be tubular or incomplete adenoid structures surrounded by surface cells. In the hemorrhagic pattern, large blood-filled spaces may be present, lined by cuboidal epithelial cells.",
   "Fusion of surface cells into multinucleated giant cells, formation of sclerotic papillae due to the replacement of round cells by collagen, delicate papillary structures mimicking true papillae with fibrovascular cores, a spindle or signet-ring morphology of the round cells, and myxoid matrix surrounding round cell cords may be present as diagnostic pitfalls."
  ],
  "ihc": [
   "Both surface and round cells are positive for EMA and TTF1. Pancytokeratin, CAM5.2, CK7, and napsin A stain the surface cells diffusely, but the round cells are usually negative or weakly positive. Neuroendocrine markers are negative.",
   "ER and PR staining has also been reported in some cases in the round cells."
  ],
  "molecular": [
   "Molecular data have demonstrated the same monoclonal pattern in both the round and surface cells, consistent with a true neoplasm. AKT1 alterations are present in nearly all sclerosing pneumocytomas and may be useful for diagnosis in selected cases."
  ],
  "reporting": [
   "Most sclerosing pneumocytomas behave in a benign fashion. However, although cases with lymph node metastases and distant organ metastases have occasionally been reported, these findings do not appear to adversely affect prognosis."
  ],
  "differential": [
   [
    "Carcinoid tumor",
    "Dual cell population (surface and round cells), several growth patterns (papillary, sclerotic, hemorrhagic, solid), bland cytology, and TTF-1 positivity in both cell types."
   ],
   [
    "Papillary adenocarcinoma",
    "Greater proliferation, nuclear atypia, complex branching, and infiltrative growth; mitoses and necrosis may be present."
   ],
   [
    "Lepidic adenocarcinoma",
    "Surface cells can mimic lepidic growth; look for the round-cell component and sclerotic or hemorrhagic areas."
   ],
   [
    "Small biopsy, cytology, or frozen section",
    "Diagnosis may be difficult; avoid over-calling malignancy on a single pattern."
   ]
  ],
  "pitfalls": [
   "Over-emphasizing a “lepidic” pattern on a biopsy leads to a false diagnosis of adenocarcinoma; look for the second (round) cell population and sclerotic or hemorrhagic areas.",
   "Can be mistaken for a carcinoid tumor or lepidic adenocarcinoma; surface cells are TTF-1 and keratin positive, so the stain does not resolve the question by itself."
  ],
  "figs": [
   "sp-he",
   "sp-ae",
   "sp-ttf"
  ]
 },
 {
  "id": "alveolar-adenoma",
  "organ": "epi",
  "name": "Alveolar adenoma",
  "group": "Benign Epithelial Tumors",
  "tag": "Benign",
  "site": "Tumors are typically solitary and peripheral.",
  "clinical": [
   "Tumors are usually incidental findings in asymptomatic patients. Radiologically, the tumors are well circumscribed, homogeneous, and non-calcified. Cystic spaces may be seen on CT or MRI, and low-level PET positivity has been reported.",
   "Alveolar adenoma is very rare, has a slight female predominance, and has a reported age range of 39–74 years."
  ],
  "gross": [
   "Tumors measure 7–60 mm and are well demarcated, with smooth, lobulated, multicystic pale-yellow to tan cut surfaces."
  ],
  "criteria": [
   "Definition: Alveolar adenoma is a well-circumscribed tumor consisting of cystic spaces lined by a single layer of type II pneumocytes overlying a spindle-rich stroma.",
   "Well-circumscribed tumor composed of cystic spaces frequently resembling alveolar spaces, lined by a single layer of type II pneumocytes overlying a mesenchymal, sometimes myxoid, stroma of variable thickness",
   "ICD-O coding: 8251/0 Alveolar adenoma"
  ],
  "histology": [
   "Alveolar adenomas are well circumscribed; composed of multiple cystic spaces frequently resembling alveolar spaces that are filled with eosinophilic granular material; and lined by cytologically bland, flattened to cuboidal epithelial cells, which correspond to type II pneumocytes by immunohistochemical and electron microscopic evaluation.",
   "Associated stroma may be myxoid or collagenous, containing cytologically bland spindle cells.",
   "Cyst lining cells are positive for cytokeratin, TTF1, napsin A, and surfactant protein. Stromal cells are negative for these markers and may show focal staining for SMA and MSA and rare staining for S100 and CD34.",
   "Cytokeratin and TTF1 staining of the pneumocytes differentiates alveolar adenoma from lymphangioma, where the endothelial cells are keratin-negative.",
   "Lack of staining for TTF1 in stromal cells, along with the absence of a spectrum of solid papillary, sclerotic, and hemorrhagic patterns, helps differentiate alveolar adenoma from sclerosing pneumocytoma, which typically lacks cystic structures and shows TTF1-positive stromal cells."
  ],
  "ihc": [],
  "molecular": [],
  "reporting": [
   "Alveolar adenomas are benign and surgical excision is curative."
  ],
  "differential": [
   [
    "Sclerosing pneumocytoma",
    "Papillary, sclerotic, and solid patterns with a dual cell population, rather than multiple cysts lined by type II pneumocytes."
   ],
   [
    "Papillary adenoma",
    "Papillary fronds lined by TTF-1–positive cells; alveolar adenoma lacks papillary morphology."
   ],
   [
    "Lymphatic malformation",
    "Lining cells are endothelial (vascular markers positive, TTF-1 negative); in alveolar adenoma the lining cells are pneumocytes."
   ],
   [
    "Lepidic adenocarcinoma",
    "Alveolar adenoma is circumscribed with bland cells and a spindle or inflammatory stroma; carcinoma shows atypia and infiltrative growth."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "papillary-adenoma",
  "organ": "epi",
  "name": "Papillary adenoma of the lung",
  "group": "Benign Epithelial Tumors",
  "tag": "Benign",
  "site": "Papillary adenoma of the lung is a peripheral solitary neoplasm with no lobar predilection.",
  "clinical": [
   "There is typically an incidental radiological finding of a well-defined nodule.",
   "Tumors are rare (< 30 reported) with a male predominance and an age range of 2 months to 70 years (median: 34 years)."
  ],
  "gross": [
   "There are well-circumscribed, unencapsulated nodules/masses (reported sizes: 2–60 mm) with white-tan or yellow cut surfaces lacking gross papillae or necrosis."
  ],
  "criteria": [
   "Definition: Papillary adenoma is a circumscribed papillary neoplasm composed of cytologically bland, cuboidal to columnar cells lining fibrovascular cores.",
   "Unencapsulated circumscribed peripheral papillary glandular neoplasm with a single layer of cytologically bland cuboidal to columnar cells lining fibrovascular cores",
   "No nuclear atypia, minimal to no mitoses, no necrosis, no complex branching architecture, and absence of invasion",
   "ICD-O coding: 8260/0 Papillary adenoma"
  ],
  "histology": [
   "Papillary adenomas are circumscribed nodules composed of papillary structures with fibrovascular cores lined by a single layer of cuboidal epithelium without nuclear atypia or mitoses and with a low Ki-67 proliferation index."
  ],
  "ihc": [
   "Surface epithelial cells, but not stromal cells, are positive for TTF1, CK7, pancytokeratin, surfactant protein, and EMA."
  ],
  "molecular": [
   "Diagnostic molecular pathology is not clinically required."
  ],
  "reporting": [
   "Behavior is benign and resection is curative."
  ],
  "differential": [
   [
    "Sclerosing pneumocytoma",
    "Two cell types; papillae with a TTF-1–positive cellular core rather than a fibrovascular core; more varied growth patterns."
   ],
   [
    "Alveolar adenoma",
    "Usually encapsulated; multiple cysts lined by type II pneumocytes with spindle or inflammatory stroma; no papillary morphology."
   ],
   [
    "Papillary adenocarcinoma",
    "Greater proliferation, nuclear atypia, complex branching, and infiltrative growth; mitoses and necrosis may be present."
   ],
   [
    "Bronchiolar adenoma",
    "Bilayered epithelium with luminal and basal cells in a peribronchiolar distribution."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "ba-cmpt",
  "organ": "epi",
  "name": "Bronchiolar adenoma / ciliated muconodular papillary tumor",
  "group": "Benign Epithelial Tumors",
  "tag": "Benign",
  "site": "BA/CMPTs are located in the peripheral lung in a peribronchiolar location, and they are not associated with proximal bronchi.",
  "clinical": [
   "These tumors are typically incidental findings. They may appear as solid or ground-glass nodules on CT, with some showing cavitation.",
   "BA/CMPTs affect middle-aged to elderly patients, with a median age of 72 years. There is no sex predilection."
  ],
  "gross": [
   "BA/CMPTs are well-circumscribed tan-white to gray nodules with a firm, cystic, or mucoid cut surface. They measure 2–45 mm, most commonly 5–15 mm."
  ],
  "criteria": [
   "Definition: Bronchiolar adenoma / ciliated muconodular papillary tumor (BA/CMPT) is a benign peripheral lung tumor composed of bilayered bronchiolar-type epithelium containing a continuous basal cell layer.",
   "Circumscribed peribronchiolar lung nodule of papillary and/or flat glandular epithelium",
   "A bilayered cellular proliferation of luminal epithelial cells and subjacent basal cells",
   "Luminal cells consisting of mainly mucous cells and ciliated cells in proximal-type areas, but mainly type II pneumocytes and club cells in distal-type areas",
   "Lack of nuclear atypia and inconspicuous or absent mitoses",
   "p40 and CK5/6 expression in basal layer: TTF1-positive luminal cells with more-diffuse staining in distal-type areas and either focal or negative staining in proximal-type areas",
   "positive BRAF immunohistochemistry or BRAF mutation may be confirmatory in the appropriate morphological context",
   "ICD-O coding: 8140/0 Bronchiolar adenoma / ciliated muconodular papillary tumor",
   "Terminology: Not recommended: peripheral papilloma; solitary peripheral ciliated glandular papilloma."
  ],
  "histology": [
   "BA/CMPTs are nodular proliferations involving peribronchiolar lung parenchyma. The tumors show papillary and/or flat (glandular) architecture and are composed of bilayered cellular elements with luminal epithelial cells and subjacent basal cells.",
   "The luminal cells may consist of mucous cells and ciliated cells (referred to by some as proximal-type BA or classic CMPT), whereas cells resembling type II pneumocytes and club cells (formerly known as Clara cells) may predominate (referred to by some as distal-type BA or non-classic CMPT).",
   "Micropapillary tufts of ciliated cells and a minor degree of discontinuous spread are common and should not be regarded as features of malignancy. Some cases have overlapping features between distal and proximal types. Nuclear atypia is absent and mitoses are rare.",
   "The diagnosis is difficult to make on a small biopsy, although it may be suspected.",
   "Although there is a spectrum of varying morphological and immunohistochemical features ranging from proximal (papillary or flat, mainly mucinous and ciliated cells, TTF1− or rarely weakly +) to distal (flat, mainly cuboidal type II pneumocytes and club cells, TTF1+) tumors, there may be overlapping features.",
   "The main reason for appreciating this spectrum is to aid in diagnosis rather than to categorize each tumor into a specific proximal or distal pattern."
  ],
  "ihc": [
   "The continuous basal cell layer is highlighted by p40 or CK5/6. The luminal epithelial cells tend to be diffusely positive for TTF1 in distal-type BA, while only focally positive or negative in proximal-type BA (classic CMPT)."
  ],
  "molecular": [
   "Detection of driver alterations is not necessary for diagnosis."
  ],
  "reporting": [
   "BA/CMPT is benign. All patients reported to date remain free of recurrence and metastasis after surgical resections."
  ],
  "differential": [
   [
    "Adenocarcinoma, including AIS",
    "A continuous basal cell layer, ciliated cells, and no nuclear atypia favor bronchiolar adenoma. The bilayered epithelium (luminal plus basal cells) is the most useful criterion. Distinction can be very difficult on frozen section or small biopsy."
   ],
   [
    "Mucinous AIS and invasive mucinous adenocarcinoma",
    "No continuous basal layer; tall mucinous columnar cells."
   ],
   [
    "Papillary adenoma",
    "Papillary architecture with TTF-1–positive cuboidal cells rather than ciliated, bilayered epithelium."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "mucinous-cystadenoma",
  "organ": "epi",
  "name": "Mucinous cystadenoma of the lung",
  "group": "Benign Epithelial Tumors",
  "tag": "Benign",
  "site": "Mucinous cystadenomas involve the periphery of the lung.",
  "clinical": [
   "The lesions are usually found incidentally in asymptomatic patients.",
   "Mucinous cystadenoma is exceedingly rare. There is mild female predominance, and most patients are in their sixth or seventh decade of life."
  ],
  "gross": [
   "The lesion consists of a localized mucin-filled cyst not associated with an airway. The tumor size ranges from < 10 to 70 mm. The cyst wall is thin and lacks mural nodules."
  ],
  "criteria": [
   "Definition: Mucinous cystadenoma is a localized cystic mass filled with mucin and surrounded by columnar mucinous epithelium without significant atypia or invasive growth.",
   "Circumscribed mucin-filled lung cyst surrounded by mucinous cells",
   "ICD-O coding: 8470/0 Mucinous cystadenoma"
  ],
  "histology": [
   "The tumor consists of a localized cyst filled with mucin, which may be surrounded by a fibrous wall. The lining of the cyst wall consists of a discontinuous single layer of low-cuboidal to tall columnar mucin-secreting epithelium.",
   "Nuclear atypia is absent or at most mild, and mitoses are absent or rare. Mild papillary folding may be present, but micropapillary fronds, necrosis, overt cytological atypia, or invasive growth is absent.",
   "Extravasated acellular mucin may be associated with foreign body giant cell reaction and chronic inflammation."
  ],
  "ihc": [
   "The lining cells are positive for pancytokeratin and are rarely positive for CEA. TTF1 and surfactant protein are usually negative."
  ],
  "molecular": [
   "Genetic abnormalities have not been reported."
  ],
  "reporting": [
   "Mucinous cystadenoma is benign, and surgical excision is curative."
  ],
  "differential": [
   [
    "Colloid adenocarcinoma (includes former mucinous cystadenocarcinoma)",
    "Spread beyond the cyst wall (lepidic or invasive), significant cytologic atypia, or necrosis indicates malignancy. Sample thoroughly: malignant histology may be focal."
   ],
   [
    "Metastatic mucinous carcinoma (gastrointestinal, ovarian)",
    "Exclude by clinical history and imaging; cystadenoma is a localized mucin-filled cyst with a thin wall."
   ],
   [
    "Bronchogenic cyst",
    "Cartilage, smooth muscle, and seromucous glands in the wall; mucinous cystadenoma lacks these."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "mucous-gland-adenoma",
  "organ": "epi",
  "name": "Mucous gland adenoma of the lung",
  "group": "Benign Epithelial Tumors",
  "tag": "Benign",
  "site": "Mucous gland adenoma arises in the proximal airways, most commonly in the lobar or segmental bronchi.",
  "clinical": [
   "Patients typically present with symptoms of obstruction, including cough, hemoptysis, dyspnea, and recurrent pneumonia. Imaging shows a well-defined mass.",
   "Mucous gland adenoma is extremely rare. It has no sex predilection and has a wide age range (25–67 years)."
  ],
  "gross": [
   "Mucous gland adenomas are well-circumscribed, predominantly exophytic endobronchial nodules confined above the cartilaginous plates. The cut surface is tan to pink, may be solid or cystic, and is often mucoid. The size range is 8–68 mm."
  ],
  "criteria": [
   "Definition: Mucous gland adenoma is a benign, predominantly exophytic tumor of the bronchus, resembling seromucinous bronchial glands.",
   "Well-circumscribed endobronchial tumor: Acini / tubules / papillary growth of mucous cells with no atypia",
   "ICD-O coding: 8480/0 Mucous gland adenoma"
  ],
  "histology": [
   "Mucous gland adenomas are well circumscribed and comprise numerous mucin-filled cystic spaces, and they may include non-dilated microacinar, glandular, or tubular structures. Papillary architecture is less common.",
   "The tumor cells are cytologically bland columnar, cuboidal, or flattened mucus-secreting cells. Oncocytic cells, clear cells, or ciliated cells may be present. Hyperchromasia, pleomorphism, and mitoses are generally absent.",
   "A usually minor component of spindle cell stroma may be hyalinized or contain inflammatory cells."
  ],
  "ihc": [
   "The epithelial cells are positive for EMA, keratin, and CEA, whereas they are negative for TTF1. The stromal cells may show occasional expression of keratins, SMA, and S100, indicating a myoepithelial component."
  ],
  "molecular": [],
  "reporting": [
   "Mucous gland adenomas are benign and cured by resection."
  ],
  "differential": [
   [
    "Low-grade mucoepidermoid carcinoma",
    "Mucous gland adenoma lacks intermediate and squamoid cells."
   ],
   [
    "Endobronchial papillomas and other adenomas",
    "Different cellular composition and location."
   ],
   [
    "Endobronchial metastasis",
    "Exclude by clinical history and absence of cytologic atypia."
   ],
   [
    "Invasive mucinous adenocarcinoma",
    "Involves alveolar parenchyma rather than showing exclusively endobronchial growth."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "aah",
  "organ": "epi",
  "name": "Atypical adenomatous hyperplasia of the lung",
  "group": "Adenocarcinoma and Precursor Lesions",
  "tag": "Precursor (preinvasive)",
  "site": "AAH occurs in the peripheral, parenchymal lung, often close to the pleura.",
  "clinical": [
   "AAH is usually undetectable by imaging techniques, but larger lesions may be visible as faint, non-solid, focal nodules of a few millimeters, sometimes retrospectively noted, on high-resolution CT.",
   "The lesions are typically incidentally found during examination of surgical specimens, most of which bear lung cancer, especially adenocarcinoma. In rare autopsy studies, precursor lesions have been reported in 2–4% of patients not bearing cancer.",
   "The rate is higher in surgical specimens from patients with lung cancer (as high as 19% for women and 9.3% for men), particularly in cases of pulmonary adenocarcinoma (as high as 30.2% for women and 18.8% for men). AAH is not included in TNM staging.",
   "; CYP19A1 polymorphisms have been shown to be associated with lung adenocarcinoma with AAH, and this may play a role by causing differences in estrogen levels."
  ],
  "gross": [
   "AAH is most often an incidental microscopic finding, but when seen grossly, it is a millimeter-sized, poorly defined, grayish or tan-yellow nodule."
  ],
  "criteria": [
   "Definition: Atypical adenomatous hyperplasia (AAH) is a small (usually ≤ 5 mm), localized proliferation of mildly to moderately atypical type II pneumocytes and/or club cells lining alveolar walls and sometimes respiratory bronchioles. Within the category of preinvasive lesions, AAH is a putative precursor of adenocarcinoma in situ (AIS).",
   "Increased numbers of type II pneumocytes and club cells lining alveoli in a discontinuous monolayer",
   "Mild atypia: Small localized lesion, usually ≤ 5 mm, discrete from surrounding alveolar parenchyma",
   "ICD-O coding: 8250/0 Atypical adenomatous hyperplasia",
   "Terminology: Not recommended (obsolete): atypical alveolar hyperplasia; bronchial adenoma; atypical bronchioloalveolar hyperplasia; atypical alveolar epithelial hyperplasia; atypical alveolar cell hyperplasia."
  ],
  "histology": [
   "AAH is a small localized lesion (usually ≤ 5 mm) often arising in the centriacinar region, close to respiratory bronchioles. Mildly to moderately atypical type II pneumocytes and/or club cells proliferate along alveolar walls. Inconspicuous pseudopapillae may also be present.",
   "Club cells are recognized as columnar, with cytoplasmic snouts and pale eosinophilic cytoplasm. Type II pneumocytes are cuboidal or dome-shaped, with fine cytoplasmic vacuoles or clear to foamy cytoplasm. Intranuclear eosinophilic inclusions may be present.",
   "The lining of rounded, cuboidal, low columnar cells with round to oval nuclei shows gaps between cells located on the alveolar wall basement membrane. Double nuclei are common, but mitoses are extremely rare. There is a continuum of morphological changes between AAH and AIS.",
   "A spectrum of cellularity and atypia occurs in AAH. Although AAH has sometimes been classified into low-grade and high-grade types, such grading is not recommended. AAH expresses TTF1."
  ],
  "ihc": [],
  "molecular": [],
  "reporting": [
   "Patients with resected AAH are cured upon resection. Because the diagnosis of AAH cannot be established without removal of the lesion, there are no data demonstrating its in vivo progression to AIS, minimally invasive adenocarcinoma, or invasive adenocarcinoma.",
   "However, because the lesions are frequently found in non-neoplastic lung adjacent to resected lung cancers, and most frequently in patients with multiple adenocarcinomas, it is well accepted that this progression probably occurs in a subset of lung adenocarcinomas.",
   "Further, the prognosis of lung adenocarcinomas with AAH has not been shown to be different from that of those without AAH."
  ],
  "differential": [
   [
    "Adenocarcinoma in situ",
    "AIS is usually > 5 mm (size is not absolute), more cellular and crowded, with homogeneous cuboidal or columnar cells, taller cells with overlap or mild stratification, and a more abrupt transition to adjacent alveolar lining."
   ],
   [
    "Reactive pneumocyte hyperplasia",
    "Seen with inflammation or fibrosis; lining cells are not the dominant feature, are more diffusely distributed, and inflammation is more widespread."
   ],
   [
    "Micronodular pneumocyte hyperplasia",
    "Less cytologic atypia; characteristically occurs in women with lymphangioleiomyomatosis or tuberous sclerosis."
   ]
  ],
  "pitfalls": [
   "AAH cannot be diagnosed without removing the lesion; do not report it on a biopsy."
  ]
 },
 {
  "id": "ais",
  "organ": "epi",
  "name": "Adenocarcinoma in situ of the lung",
  "group": "Adenocarcinoma and Precursor Lesions",
  "tag": "Preinvasive (Tis)",
  "site": "AIS occurs in the peripheral lung – often close to the pleura.",
  "clinical": [
   "AIS is usually an incidental finding on CT performed for other medical reasons, including screening. The tumors are usually ≤ 20 mm but can be as large as 30 mm.",
   "By CT they are characteristically non-solid, but they may be part-solid or even solid, especially in mucinous AIS. AIS may have a so-called bubble-like appearance on CT.",
   "Preinvasive lesions are locally slow-growing tumors without lymphatic or vascular invasion or distant metastases.",
   "On CT, AIS often appears as a pure ground-glass nodule."
  ],
  "gross": [
   "AIS is a poorly defined nodule measuring up to 30 mm in size, with a tan or pale cut surface. The lesions lack a solid appearance unless markedly compressed or collapsed, and tiny airspaces can often be seen on the cut surface.",
   "The tumor should be completely sampled and microscopically examined to confirm that there is no invasive component."
  ],
  "criteria": [
   "Definition: Adenocarcinoma in situ (AIS) is a small (≤ 30 mm), localized adenocarcinoma with growth restricted to neoplastic cells along pre-existing alveolar structures (pure lepidic growth with no invasive features). The diagnosis of AIS requires a resection specimen where the lesion has been completely sampled, and it cannot be made based on small biopsy or cytology specimens.",
   "A small (≤ 30 mm diameter) localized lesion comprising pure lepidic growth",
   "Stromal, vascular, or pleural invasion, as well as spread through airspaces and invasive adenocarcinoma patterns, all absent",
   "Adenocarcinoma cells line alveolar walls in a continuous layer; tufting and overlapping may be present",
   "A completely resected tumor that is entirely sampled and evaluated histologically",
   "Cannot be diagnosed on a biopsy or cytology specimen: report the lepidic pattern and comment that AIS or MIA requires complete histologic sampling.",
   "ICD-O coding: 8250/2 Adenocarcinoma in situ, non-mucinous; 8253/2 Adenocarcinoma in situ, mucinous",
   "Terminology: Not recommended: bronchioloalveolar carcinoma (obsolete)."
  ],
  "histology": [
   "AIS is a localized, small (≤ 30 mm) adenocarcinoma with growth restricted to neoplastic cells along pre-existing alveolar structures (lepidic growth), lacking stromal, vascular, alveolar space or pleural invasion or necrosis.",
   "Tumor cells are arranged in continuous monolayers, sometimes with evidence of cell overlap or mild stratification. Papillary or micropapillary patterns are absent, similar to in AAH, although minor cellular tufting may be seen.",
   "Intra-alveolar tumor cells, either within the tumor or spread in airspaces in the surrounding parenchyma, are absent. AIS is subdivided into non-mucinous and mucinous subtypes. Virtually all cases of AIS are non-mucinous, typically showing type II pneumocyte and/or club cell differentiation.",
   "However, there is no recognized clinical significance to the distinction between type II pneumocytes and club cells, so this morphological distinction is not recommended.",
   "The exceptionally rare cases of mucinous AIS that occur as a solitary nodule (≤ 30 mm) consist of tall columnar cells with basal nuclei and abundant cytoplasmic mucin; sometimes these cells resemble goblet cells.",
   "Nuclear atypia is usually minimal and low-grade in non-mucinous AIS, but it is virtually absent in mucinous AIS. Alveolar septal widening with sclerosis/elastosis is common in AIS, particularly the non-mucinous subtype.",
   "The criteria for AIS can be applied in the setting of multiple tumors only if the other tumors are regarded as synchronous primaries rather than intrapulmonary metastases. AIS expresses TTF1 and napsin A.",
   "The diagnosis of AIS requires a resection specimen where the lesion has been completely sampled, and it cannot be made based on small biopsy or cytology specimens."
  ],
  "ihc": [],
  "molecular": [],
  "reporting": [
   "Patients with AIS should have 100% disease-free and recurrence-free survival rates if the lesion is completely resected. These non-invasive lesions can be carefully observed when detected on chest CT as pure ground-glass opacities < 10 mm.",
   "However, if the size or density increases, surgical resection should be considered. Approximately half of resected AIS lesions show tumor growth during the preoperative observation period, with a median volume-doubling time of 811 days.",
   "Factors associated with growth of ground-glass nodules include initial tumor diameter, smoking history, and presence of EGFR mutation.",
   "Although results of randomized trials are not yet available, sublobar resections (i.e. anatomical segmentectomy or wide wedge excision) may be valid oncological procedures, assuming that complete resection is achieved.",
   "In the prospective Japan Clinical Oncology Group 0201 study, radiological non-invasive peripheral lung adenocarcinoma could be defined as an adenocarcinoma of < 20 mm with ≤ 25% of the tumor diameter showing consolidation (solid appearance).",
   "In the eighth edition of the TNM classification, AIS is classified as Tis (AIS), and TisN0M0 is defined as stage 0.",
   "AJCC 8: Tis (AIS), stage 0 (TisN0M0)."
  ],
  "differential": [
   [
    "Minimally invasive and lepidic-predominant adenocarcinoma",
    "Requires complete sampling: any invasive focus excludes AIS; an invasive focus > 5 mm is invasive adenocarcinoma. Solitary, small (≤ 30 mm), circumscribed lesions support AIS; lobar consolidation (especially mucinous) favors invasive disease."
   ],
   [
    "Atypical adenomatous hyperplasia",
    "Usually ≤ 5 mm, less crowded cells, and a more graded transition to normal lining."
   ],
   [
    "Acinar or papillary pattern with collapse or emphysema",
    "Collapse and emphysema can mimic invasive patterns; look for the preserved alveolar framework."
   ],
   [
    "Mucinous AIS versus bronchiolar adenoma",
    "Mucinous AIS lacks the continuous basal cell layer."
   ],
   [
    "Metastatic mucinous adenocarcinoma (for example pancreas)",
    "Exclude by clinical correlation."
   ],
   [
    "Multiple synchronous AIS versus airspace spread",
    "Multiple, subtly different synchronous primaries must be separated from airspace spread of invasive mucinous or monotonous non-mucinous adenocarcinoma."
   ]
  ],
  "pitfalls": [
   "Do not diagnose AIS on a biopsy or cytology specimen; the lesion must be completely sampled.",
   "Do not use the obsolete term “bronchioloalveolar carcinoma (BAC).”",
   "AIS has no recorded recurrence if completely resected; do not apply the term to tumors > 30 mm."
  ],
  "figs": [
   "ais-ct",
   "ais-lp",
   "ais-hp"
  ]
 },
 {
  "id": "mia",
  "organ": "epi",
  "name": "Minimally invasive adenocarcinoma of the lung",
  "group": "Adenocarcinoma and Precursor Lesions",
  "tag": "Invasive, ≤ 5 mm (T1mi)",
  "site": "MIA occurs in the lung periphery.",
  "clinical": [
   "MIAs are usually discovered by CT screening or as an incidental finding on CT performed for other medical reasons.",
   "MIA is variable in its CT presentations, but when the tumor is non-mucinous, most often it shows a part-solid nodule, with a ≤ 5 mm solid component. In contrast, mucinous MIA usually shows a solid-dominant nodule by CT.",
   "On CT, MIA is typically a part-solid or ground-glass nodule; the solid component corresponds to the invasive focus or to fibrosis, so imaging alone cannot confirm invasion."
  ],
  "gross": [
   "Most MIAs are peripheral nodules, showing a small (≤ 5 mm), central, solid area surrounded by frequently collapsed peripheral lung tissue. Anthracotic pigmentation and pleural puckering may also be observed.",
   "Tumor size may be underestimated on gross examination, so correlation with high-resolution CT findings may be helpful for accurate size determination. The entire tumor needs to be examined histologically to make the diagnosis of MIA."
  ],
  "criteria": [
   "Definition: Minimally invasive adenocarcinoma (MIA) is a small (≤ 30 mm), solitary adenocarcinoma with a predominantly lepidic pattern and ≤ 5 mm invasion. The diagnosis of MIA requires a resection specimen where the lesion has been completely sampled and evaluated histologically. This diagnosis cannot be made on the basis of small biopsy or cytology specimens.",
   "A small (≤ 30 mm) lepidic-predominant adenocarcinoma with an invasive component ≤ 5 mm",
   "Invasive component to be measured includes any histological subtype other than a lepidic pattern (e.g. acinar, papillary, micropapillary, or solid, or less often colloid, enteric, fetal, or invasive mucinous adenocarcinoma) and tumor cells infiltrating myofibroblastic stroma",
   "The following should be absent: invasion of lymphatics, blood vessels, or pleura, as well as tumor necrosis or spread through airspaces",
   "A completely resected tumor that is entirely sampled and evaluated histologically",
   "The percentage of each of the invasive components should be recorded",
   "The tumor can be non-mucinous (type II pneumocytes or club cells) and rarely can be mucinous or mixed mucinous and non-mucinous",
   "If a tumor with pure lepidic growth has only been partly sampled, the diagnosis of lepidic adenocarcinoma should be rendered with a comment that the diagnosis of AIS or MIA cannot be made without complete histological sampling",
   "Cannot be diagnosed on a biopsy or cytology specimen; the entire nodule must be examined.",
   "ICD-O coding: 8256/3 Minimally invasive adenocarcinoma, non-mucinous; 8257/3 Minimally invasive adenocarcinoma, mucinous",
   "Terminology: Not recommended: microinvasive adenocarcinoma; bronchioloalveolar carcinoma (obsolete)."
  ],
  "histology": [
   "MIA is a small, solitary adenocarcinoma (≤ 30 mm), with a predominantly lepidic pattern and ≤ 5 mm invasion. If the invasive area is in a single focus on one slide, the size of the invasive area should be measured in the largest dimension with a ruler.",
   "If (1) there are multiple foci of invasion, (2) the invasive areas are on more than one slide, or (3) invasive size is difficult to measure, the invasive size can be estimated by multiplying the total size of the tumor by the total percentage of the non-lepidic or invasive components.",
   "If the estimated invasive size is ≤ 5 mm, a diagnosis of MIA is warranted.",
   "MIA is usually non-mucinous but rarely may be mucinous or mixed. Non-mucinous MIA typically shows type II pneumocyte and/or club cell differentiation. Mucinous MIA shows columnar cells with abundant apical mucin and small, often basally oriented nuclei, and it may show goblet cell morphology.",
   "By definition, MIA is solitary and discrete.",
   "The invasive component to be measured in MIA is defined as histological subtypes other than a lepidic pattern (i.e. acinar, papillary, micropapillary, or solid, or less often colloid, enteric, fetal, and/or invasive mucinous adenocarcinoma) or tumor cells infiltrating the myofibroblastic stroma.",
   "MIA is excluded if the tumor invades lymphatics, blood vessels, or pleura; contains tumor necrosis; or spreads through airspaces (outside the tumor). Tangential sectioning or collapse of lung tissue in lepidic adenocarcinoma can be difficult to distinguish from papillary or acinar patterns."
  ],
  "ihc": [
   "Non-mucinous MIA is positive for pneumocyte markers, including TTF1 and napsin A. Mucinous MIA is usually negative for pneumocyte markers, whereas CK20 and HNF4α are often positive."
  ],
  "molecular": [
   "Molecular testing is not required for the diagnosis. Whether to perform molecular testing on MIAs is best determined by each institution."
  ],
  "reporting": [
   "Patients with tumors that meet the criteria for MIA should have 100% disease-free and recurrence-free survival if the tumor is completely resected. Multiple studies have found that patients with these tumors had 100% disease-free survival.",
   "It remains to be determined whether patients with MIA still have 100% disease-free survival if the area of invasion shows a poorly differentiated component (e.g. solid or micropapillary adenocarcinoma) or if there is a giant cell and spindle cell component that does not meet the criteria for pleomorphic carcinoma.",
   "MIA is staged as T1mi. The criteria for MIA can be applied in the setting of multiple tumors only if the other tumors are regarded as separate primaries rather than intrapulmonary metastases.",
   "In the setting of multiple non-mucinous adenocarcinomas, irrespective of clonality of the other tumors, a lesion that is morphologically qualified by the criteria described herein should be classified and staged as MIA.",
   "AJCC 8: T1mi. If separate nodules are synchronous primaries, each is staged on its own morphology."
  ],
  "differential": [
   [
    "Adenocarcinoma in situ",
    "No invasive focus; pure lepidic growth."
   ],
   [
    "Lepidic-predominant invasive adenocarcinoma",
    "Invasive focus > 5 mm, lymphovascular or pleural invasion, tumor necrosis, or spread through air spaces excludes MIA."
   ],
   [
    "Scar, collapse, or fibrosis",
    "Measure only true invasive growth (any non-lepidic pattern, or tumor cells infiltrating myofibroblastic stroma); collapsed alveoli with fibrosis can mimic invasion."
   ],
   [
    "Tumor > 30 mm with an AIS- or MIA-like pattern",
    "WHO5: classify as lepidic-predominant adenocarcinoma (T1a) with a comment that it may represent AIS or MIA."
   ]
  ],
  "pitfalls": [
   "Do not diagnose MIA on a biopsy; examine the entire nodule.",
   "Measure only the invasive component; do not include the lepidic area or collapse fibrosis."
  ],
  "figs": [
   "mia-ct",
   "mia-part",
   "mia-inv"
  ]
 },
 {
  "id": "invasive-nonmucinous",
  "organ": "epi",
  "name": "Invasive non-mucinous adenocarcinoma of the lung",
  "group": "Adenocarcinoma and Precursor Lesions",
  "tag": "Malignant",
  "site": "Adenocarcinomas are more likely to be peripherally located in the lung than other types of NSCLC, but tumors may also occur in a central location.",
  "clinical": [
   "In general, clinical manifestations of lung cancer relate to local growth of the primary lesion, locoregional extension into neighboring structures or lymph nodes, distant spread, or paraneoplastic syndromes.",
   "Clinically, adenocarcinomas are not different from other types of lung cancers, although paraneoplastic symptoms are less common than in squamous cell or small cell carcinoma.",
   "Most patients present with locoregionally advanced or metastatic disease, apart from those identified through screening programs.",
   "Commonly occurring symptoms are cough, dyspnea, hemoptysis, or symptoms related to distant spread, such as central neurological symptoms due to brain metastases or peripheral pain due to bone metastases."
  ],
  "gross": [
   "Most invasive adenocarcinomas appear as gray-white nodules with central scarring fibrosis associated with anthracotic pigmentation and pleural puckering.",
   "The peripheral lepidic component may result in a poorly defined border, and individual preserved alveolar spaces may be visible. In fresh unfixed specimens, lepidic tumor components may be difficult to discern."
  ],
  "criteria": [
   "Definition: Invasive non-mucinous adenocarcinoma is a non-small cell lung carcinoma (NSCLC) with morphological or immunohistochemical evidence of glandular differentiation.",
   "Malignant epithelial tumor with glandular differentiation by architecture (lepidic, acinar, papillary, micropapillary, cribriform) or a pure solid pattern with (1) immunohistochemical expression of pneumocyte markers associated with adenocarcinoma (e.g. TTF1 or napsin A) or (2) histochemical demonstration of intracytoplasmic mucin (e.g. PASD) in a solid tumor in ≥ 5 tumor cells in each of two high-power fields (~0.4 mm²)",
   "The tumor does not fulfil criteria of other types of adenocarcinoma (e.g. IMA), although minor components of other types may be present (up to 5%)",
   "After comprehensive histological subtyping in 5–10% increments, the tumors are classified according to their predominant pattern",
   "Record the percentages of each histological pattern in pathology reports to document the predominant histological pattern (subtype) and any components of high-grade patterns to determine the tumor grade",
   "Immunohistochemical and/or molecular characterization of driver mutations",
   "On small biopsies, subtype by morphology first; use IHC only when H&E is insufficient (see Reference: NSCLC subtyping).",
   "ICD-O coding: 8140/3 Invasive non-mucinous adenocarcinoma; 8250/3 Lepidic adenocarcinoma; 8551/3 Acinar adenocarcinoma; 8260/3 Papillary adenocarcinoma; 8265/3 Micropapillary adenocarcinoma; 8230/3 Solid adenocarcinoma",
   "Terminology: Not recommended: bronchioloalveolar/bronchoalveolar carcinoma (obsolete)."
  ],
  "histology": [
   "Non-mucinous lung adenocarcinomas usually consist of a complex admixture of architectural patterns (lepidic, acinar, papillary, micropapillary, and solid) and are classified into subtypes according to the predominant architectural pattern using comprehensive histological subtyping.",
   "In resection specimens, each pattern should be estimated in a semiquantitative manner and recorded in 5–10% increments totalling 100%. Using 5% increments allows for greater flexibility in choosing a predominant pattern when tumors have two patterns of relatively similar percentages.",
   "Although it is possible to have equal percentages of two prominent components, a single predominant component should be chosen. In such cases, recording all percentages in the report will makes it clear that the tumor had a relatively even mixture of several patterns.",
   "Using 5% increments also avoids the need to use 10% for small amounts of components, such as micropapillary or solid patterns, where even small amounts of 5% have consistently been shown to correlate with poor prognosis.",
   "Lepidic: This pattern consists of bland pneumocytic cells (type II pneumocytes or club cells) growing along the surface of alveolar walls. In lepidic-predominant adenocarcinoma, there is also an invasive component measuring > 5 mm in greatest dimension.",
   "The invasive component is defined as a histological pattern other than a lepidic pattern (i.e. acinar; papillary; micropapillary; solid; or less commonly, colloid, fetal, enteric, and/or invasive mucinous adenocarcinoma [IMA]) and/or myofibroblastic stroma associated with invasive tumor cells.",
   "Diagnostic features that help distinguish minimally invasive adenocarcinoma (MIA) from lepidic-predominant adenocarcinoma are presented inTable 1.XX.",
   "A diagnosis of lepidic adenocarcinoma rather than MIA should be made if the cancer (1) invades the lymphatic system, blood vessels, or pleura; (2) exhibits tumor necrosis; (3) contains an invasive component > 5 mm; or (4) shows spread through airspaces (STAS).",
   "If the invasive area is in a single focus on one slide, the size of the invasive area should be measured in the largest dimension microscopically.",
   "If (1) there are multiple foci of invasion, (2) the invasive areas are on more than one slide, or (3) invasive size is difficult to measure, the invasive size can be estimated by multiplying the total size of the tumor by the total percentage of the non-lepidic or invasive components.",
   "Alveolar wall collapse can result in thickening of alveolar walls, with increased interstitial connective tissue raising the consideration of the acinar pattern; however, clear invasive growth is lacking. Some lepidic tumors have prominent hyperplastic lymphoid stroma.",
   "It is understood that lepidic growth can occur in metastatic tumors to the lung as well as in IMAs. However, the specific term “lepidic adenocarcinoma” refers to a non-mucinous adenocarcinoma showing lepidic growth as its predominant component, distinguishing these tumors from IMAs.",
   "Lepidic growth may also be composed of neoplastic cells with more-marked nuclear atypia resembling that of the adjacent invasive patterns. Diagnostic features that help distinguish lepidic / in situ growth of adenocarcinoma from invasive adenocarcinoma are presented inTable 1.XX.",
   "Compared with tumors with lepidic components resembling type II pneumocytes or club cells (“precursor lepidic”), those with marked nuclear atypia (“outgrowth lepidic”) show increased Ki-67 proliferation index and p53 immunohistochemistry alterations.",
   "Despite evidence that these forms of lepidic growth are biologically distinct, it is not recommended to make this distinction in clinical practice, because of the lack of sufficient evidence, that adjusts for the impact of the invasive components, to indicate a worse overall survival for the outgrowth versus the precursor cases.",
   "Acinar: This pattern is characterized by glands that may be round to oval or have a more jagged outline with central luminal spaces surrounded by tumor cells. The tumor cells and/or glandular spaces may contain mucin.",
   "The neoplastic glands invade through myofibroblastic stroma and/or replace the background alveolar architecture of the lung. In contrast, in lepidic adenocarcinoma, the background alveolar architecture is intact.",
   "Acinar adenocarcinoma can occasionally be difficult to distinguish from lepidic adenocarcinoma, particularly when there is lung parenchymal collapse in which the lepidic pattern appears as nests or strands of tumor cells mimicking the neoplastic glands of acinar adenocarcinoma.",
   "The presence of alveolar macrophages in residual compressed alveolar spaces, preservation of the underlying alveolar architecture, and absence of myofibroblastic stroma are helpful features in favor of lepidic adenocarcinoma, whereas neoplastic glands invading through myofibroblastic stroma indicate acinar adenocarcinoma.",
   "The cribriform pattern is defined by invasive back-to-back fused tumor glands with multiple spaces lacking intervening stroma. Cribriform arrangements are regarded as a pattern of acinar adenocarcinoma that is associated with poor prognosis.",
   "Papillary: This pattern is characterized by growth of glandular tumor cells along the surface of fibrovascular cores. The presence of myofibroblastic stroma, as is seen in acinar adenocarcinoma, is not needed to diagnose this pattern.",
   "Accordingly, lepidic adenocarcinoma may mimic papillary adenocarcinoma, particularly in areas of lepidic pattern in which there has been tangential sectioning of alveolar walls or lung parenchymal collapse as can be seen after surgery.",
   "Papillary adenocarcinoma shows a morphological spectrum based on size of papillary structures and nuclear grade, which corresponds to prognosis.",
   "If papillary structures are noted filling airspaces surrounded by acinar or lepidic patterns, the tumor pattern is classified as papillary adenocarcinoma, rather than acinar or lepidic adenocarcinoma."
  ],
  "ihc": [
   "Immunohistochemistry can be a useful ancillary technique to confirm a primary lung adenocarcinoma rather than a pulmonary metastasis and is also required for the diagnosis of solid-predominant lung adenocarcinoma (unless histochemical staining confirms the presence of intracytoplasmic mucin), or to make a diagnosis of “non-small cell lung carcinoma, favor adenocarcinoma” in a morphologically undifferentiated tumor in small biopsy or cytology specimens.",
   "Although there is no immunohistochemical marker with 100% sensitivity or specificity for pulmonary adenocarcinomas, the pneumocyte markers TTF1 and napsin A are positive in the majority of cases (~75–80%), and TTF1 is recommended when a limited panel is used.",
   "The currently available antibody clones for TTF1 have a variable staining performance, with clone 8G7G3/1 being the most specific and SPT24 being more sensitive. Even focal positivity for TTF1 is sufficient to favor glandular differentiation in the appropriate context.",
   "Double positivity in the same tumor for TTF1 and p40 usually indicates an adenocarcinoma, although adenosquamous carcinoma should also be considered. When evaluating tumors, positive immunoreaction for TTF1 in entrapped pneumocytes must be carefully excluded.",
   "Tumors other than lung adenocarcinomas also express TTF1 (e.g. neuroendocrine tumors [NETs], thyroid tumors, and some female genital tract carcinomas) and napsin A (e.g. renal cell carcinomas). CK7 is not specific for pulmonary adenocarcinomas.",
   "Grading: The predominant histological pattern of lung adenocarcinoma is associated with prognosis, with lepidic-predominant tumors having the best prognosis, acinar and papillary-predominant tumors having an intermediate prognosis, and solid-predominant and micropapillary-predominant tumors having the worst prognosis.",
   "Significant efforts have been made to build on these data and develop a robust histological grading scheme for lung adenocarcinoma.",
   "In a recent large study undertaken by the International Association for the Study of Lung Cancer (IASLC) Pathology Committee, a combination of predominant histological pattern plus worst pattern (≥ 20% of a high-grade solid, micropapillary, cribriform, or complex glandular pattern [fused glands or single cells infiltrating in a desmoplastic stroma]) significantly improved prediction of patient outcome in a training cohort and an independent validation cohort of early-stage resected lung adenocarcinomas, and it was superior to other models incorporating mitotic count, nuclear grade, cytological grade, STAS, or necrosis.",
   "This has led to the recommendation of a three-tiered grading system for resected early-stage lung adenocarcinoma."
  ],
  "molecular": [
   "Several oncogenic driver gene alterations are now known in lung adenocarcinomas, including in EGFR, KRAS, BRAF, ALK, ROS1, RET, NTRK1–3, MET, ERBB2 (HER2), MAP2K1 (MEK1), NRAS, and NRG1.",
   "Targeted therapies are available for patients whose tumors harbor EGFR, ALK, ROS1, BRAF, MET, RET, and NTRK-family alterations. Clinical trials of targeted agents for KRAS p.G12C mutations are showing significant promise.",
   "Thus, optimal management of patients with lung adenocarcinomas requires comprehensive analysis of a substantial number of oncogenes.",
   "Notably, EGFR and ERBB2 mutations and ALK, ROS1, RET, and NTRK-family fusions are enriched in TTF1-positive adenocarcinomas arising in never smokers, and EGFR mutations are uniquely enriched in women and in eastern Asian populations.",
   "In contrast, KRAS, NRAS, and MAP2K1 (MEK1) mutations are highly enriched in smokers, whereas BRAF and MET mutations (specifically those leading to MET exon 14 skipping) are observed in both smokers and never-smokers.",
   "About two thirds of lung adenocarcinomas harbor an oncogenic mutation or fusion within one of the aforementioned genes, all of which drive signalling through the RAS/MAPK pathway.",
   "Of the remaining “oncogene-negative” tumors, a small subset may contain rare fusion events, enriched in never-smokers; others show a combination of tumor suppressor gene alterations and focal amplifications in members of the RAS/MAPK pathway, enriched in smokers.",
   "High tumor mutation burden tends to correlate with smoking status; accordingly, smoking mutation signatures are highly enriched in lung tumors, including adenocarcinomas.",
   "Other mutation processes implicated in development and progression of adenocarcinoma include DNA cytosine deaminase (APOBEC) activity and, rarely, mismatch repair deficiency.",
   "Hypermutation processes such as APOBEC, as well as acquisition of additional oncogenic mutations in genes such as PIK3CA and NF1, contribute to tumor clonal heterogeneity and adenocarcinoma progression.",
   "Unlike the specific genetic alterations seen in other tumors (e.g. sarcomas, lymphomas, and leukemias), there are no specific histological–molecular correlations in lung cancer, although statistical associations have been drawn between KRAS mutations and IMA and tumors with a predominantly solid pattern and between EGFR mutation and lepidic-predominant non-mucinous adenocarcinomas, as well as between ALK and ROS1 rearrangements and cribriform pattern, signet-ring cell features, and psammomatous calcification."
  ],
  "reporting": [
   "As is the case for other histological types of lung cancer, TNM classification and performance status significantly influence the choice of treatment and strongly predict survival. Never-smoker status and female sex are favorable prognostic factors, independent from the stage of the disease.",
   "Tumor size ≥ 25 mm and solid and micropapillary patterns are predictors of poor prognosis.",
   "The prognosis for stage I lepidic-predominant adenocarcinoma is excellent, and most of the tumors that recur have some high-risk factor, such as a close margin in limited resection and presence of a micropapillary component, or invasion of blood vessels and/or pleura.",
   "In some studies, this prognostic significance is also preserved in more-advanced stages. The relatively good prognosis of CT screen–detected lung cancer is driven by the predominance of early-stage adenocarcinomas with favorable histological features.",
   "STAS has been shown to be associated with poor prognosis in multiple studies, particularly in patients who underwent limited resection. The proposed IASLC grading system has demonstrated prognostic significance but needs further validation.",
   "Lung tumors frequently harbor driver mutations, which are generally mutually exclusive; among them, EGFR mutation, ALK/ROS1/RET rearrangements, MET exon 14 skipping alterations, and BRAF p.V600E mutation are strongly correlated with the probabilities of response to targeted tyrosine kinase inhibitors.",
   "Immune checkpoint inhibitors such as anti-PD1/PDL1 antibodies improve survival of a subset of advanced lung cancer patients, including patients with adenocarcinomas. PDL1 expression and tumor mutation burden have been associated with treatment response but are not sufficient to ensure the response.",
   "The eighth edition of the Union for International Cancer Control (UICC) / American Joint Committee on Cancer (AJCC) TNM staging system for NSCLC is used for staging all NSCLCs, including adenocarcinomas, to provide prognostic information that can assist in management decisions.",
   "This updated staging schema came into effect in January 2017 and was based on an IASLC database of 94 708 patients from 16 countries, with the majority of cases from Japan.",
   "The most significant change in the new staging classification is the use of the solid or invasive tumor size for the cT or pT factor, respectively. This only applies to non-mucinous lung adenocarcinomas with a lepidic component.",
   "Although the IASLC database was unable to address the prognostic value of measuring the invasive tumor component of non-mucinous lung adenocarcinomas rather than total tumor size (due to lack of pre-planned collection of these data elements), this approach is recommended by the UICC and is supported by several retrospective studies.",
   "AJCC 8: pathologic T for a non-mucinous tumor with a lepidic component is based on the invasive size (lepidic component excluded)."
  ],
  "differential": [
   [
    "Other lung cancer types (SCC, LCNEC)",
    "Careful morphology plus appropriate IHC (TTF-1 and napsin A versus p40) is usually sufficient."
   ],
   [
    "Mesothelioma",
    "Correlate with imaging and use a panel of mesothelial and epithelial markers."
   ],
   [
    "Multiple primaries versus intrapulmonary metastasis",
    "Compare comprehensive histologic subtyping (predominant and minor patterns, lepidic growth), cytology, and stroma; comparative molecular profiling helps; use a multidisciplinary approach."
   ],
   [
    "Extrapulmonary metastasis",
    "Clinical and radiologic information, comparative morphology, immunophenotype, and molecular testing."
   ]
  ],
  "pitfalls": [
   "Subtype NSCLC with IHC only when H&E is not enough; the smallest panel is TTF-1 plus p40. TTF-1+/p40− supports adenocarcinoma.",
   "p63 is less specific than p40 (focal p63 positivity can occur in adenocarcinoma).",
   "Record the percentage of each pattern in 5–10% increments; for pathologic T, use the invasive size.",
   "Do not assume two adenocarcinomas are related: separate nodules may be synchronous primaries (compare histology and molecular findings)."
  ],
  "figs": [
   "inv-rml",
   "inv-rul"
  ]
 },
 {
  "id": "ima",
  "organ": "epi",
  "name": "Invasive mucinous adenocarcinoma of the lung",
  "group": "Adenocarcinoma and Precursor Lesions",
  "tag": "Malignant",
  "site": "IMAs are located peripherally in the lung and have a high frequency of multifocal, multilobar, and bilateral tumors, which may reflect aerogenous spread.",
  "clinical": [
   "Signs and symptoms: Patients may also present with bronchorrhoea.",
   "IMAs are less common than non-mucinous adenocarcinomas, accounting for 3–10% of lung adenocarcinomas. Approximately 55% of cases occur in females, but there may be geographical differences.",
   "The demographic features, including smoking rates, are similar to those of non-mucinous lung adenocarcinomas."
  ],
  "gross": [
   "IMAs usually appear as poorly circumscribed lesions with a soft, gelatinous/mucoid appearance. There may be disseminated nodules or a diffuse pneumonia-like consolidation across large areas or whole lobes."
  ],
  "criteria": [
   "Definition: Invasive mucinous adenocarcinoma (IMA) is a primary lung adenocarcinoma with tumor cells showing goblet cell or columnar cell morphology with abundant intracytoplasmic mucin.",
   "Adenocarcinoma composed of goblet and/or columnar cells with abundant apical intracytoplasmic mucin frequently with small basally oriented nuclei",
   "Exclusion of metastatic mucinous adenocarcinoma from other sites",
   "Does not fulfil criteria for mucinous adenocarcinoma in situ or minimally invasive adenocarcinoma",
   "Confirmation of intracytoplasmic mucin with a histochemical stain (e.g. PASD)",
   "Invasive even when the cells are bland and the growth is lepidic-like.",
   "ICD-O coding: 8253/3 Invasive mucinous adenocarcinoma; 8254/3 Mixed invasive mucinous and non-mucinous adenocarcinoma",
   "Terminology: Not recommended: mucinous bronchioloalveolar/bronchoalveolar carcinoma (obsolete)."
  ],
  "histology": [
   "Tumor cells show a goblet and/or columnar cell morphology with abundant intracytoplasmic mucin and small, basally oriented nuclei. Nuclear atypia is usually inconspicuous or absent. The surrounding alveolar spaces are often mucin-filled.",
   "Although IMAs often show lepidic-predominant growth, extensive sampling usually reveals invasive foci, including an acinar, papillary, micropapillary, solid, or cribriform growth pattern.",
   "Tumors with a mixture of mucinous and non-mucinous components should be classified as mixed invasive mucinous and non-mucinous adenocarcinoma if there is ≥ 10% of each component.",
   "It should be noted that the invasive component of invasive mucinous carcinomas often contains less intracytoplasmic mucin than lepidic components."
  ],
  "ihc": [
   "IMAs express CK7 and may show focal coexpression of CK20 and/or CDX2 but are usually negative for TTF1 and napsin A. HNF4α and GATA6 have recently been described in this type of adenocarcinoma, but neither of these markers is specific.",
   "Grading: There is no established grading system for IMAs."
  ],
  "molecular": [
   "The commonest molecular alterations in IMAs are KRAS mutations (~60% of cases), mostly p.G12D and p.G12V, similar to in gastrointestinal carcinomas. Unlike in non-mucinous adenocarcinomas, EGFR mutations are rare (~1% of cases).",
   "Oncogenic fusions that are mutually exclusive with KRAS mutations occur in about 12% of cases and provide therapeutic (or potentially therapeutic) targets. The commonest fusions involve NRG1, followed by ALK, ERBB2, ERBB4, BRAF, RET, ROS1, and NTRK1."
  ],
  "reporting": [
   "The prognosis of IMA is not as well-characterized as that of non-mucinous adenocarcinoma.",
   "Early studies showed an intermediate to poor prognosis compared with that of non-mucinous adenocarcinoma; however, recent reports have demonstrated similar outcomes, possibly relating to varying growth patterns (pneumonic-type vs solitary-type).",
   "The same criteria are used to stage IMAs as for other non-small cell lung carcinomas. For IMAs, the entire tumor size (including lepidic components) is used for the T descriptor, because total tumor size is predictive of survival in this tumor type.",
   "Unlike with non-mucinous adenocarcinomas, there should be no adjustment for invasive size, according to the percentage of lepidic versus invasive components."
  ],
  "differential": [
   [
    "Mucinous AIS and MIA",
    "Separated by size and invasion criteria; these are extremely rare."
   ],
   [
    "Metastatic mucinous adenocarcinoma (pancreatobiliary, gastrointestinal, ovarian)",
    "Similar morphology; clinical and radiologic correlation is essential. SATB2, strong CK20, and CDX2 favor colorectal origin (which can occasionally express TTF-1)."
   ],
   [
    "Mucinous breast carcinoma",
    "Usually expresses GATA3 and ER."
   ],
   [
    "Non-mucinous lepidic-predominant adenocarcinoma",
    "Differences are summarized in the WHO5 tables; IMA has a high frequency of multifocal, multilobar, and bilateral disease."
   ]
  ],
  "pitfalls": [
   "Invasive even when bland and lepidic-appearing; do not treat as AIS or MIA unless the strict size and invasion criteria are met.",
   "TTF-1 is often negative or only focally positive in IMA: do not dismiss a mucinous tumor with focal TTF-1 as “atypical mucinous epithelium,” and do not assume metastasis because TTF-1 is negative. Correlate with clinical and imaging data.",
   "For T stage use the entire tumor size (lepidic component included)."
  ],
  "figs": [
   "ima-ct",
   "ima-he",
   "ima-ttf"
  ]
 },
 {
  "id": "colloid",
  "organ": "epi",
  "name": "Colloid adenocarcinoma of the lung",
  "group": "Adenocarcinoma and Precursor Lesions",
  "tag": "Malignant",
  "site": "Most tumors occur in the peripheral lung parenchyma.",
  "clinical": [
   "These are commonly incidentally detected localized masses on imaging.",
   "The epidemiology is similar to that of other adenocarcinomas."
  ],
  "gross": [
   "Tumors are variably circumscribed, unencapsulated, solitary, soft, gelatinous nodules, which are mucoid in appearance and bulging on cut surface. Tumor size ranges from 5 to 100 mm. Uncommonly, these tumors may appear markedly cystic."
  ],
  "criteria": [
   "Definition: Colloid adenocarcinoma is an invasive adenocarcinoma where extensive pools of extracellular mucin distend alveolar spaces and destroy alveolar walls, up to the complete effacement of underlying lung parenchyma.",
   "Abundant pools of extracellular mucin that distend alveolar spaces and destroy their walls",
   "Tumor cells are mucin-filled, cuboidal to columnar, and either floating within the mucin pools or lining fibrous walls of mucin-filled spaces",
   "≥ 50% colloid pattern when mixed with other adenocarcinoma subtypes",
   "ICD-O coding: 8480/3 Colloid adenocarcinoma",
   "Terminology: Not recommended: mucinous cystadenocarcinoma; mucinous cystic tumor of borderline malignancy."
  ],
  "histology": [
   "Colloid adenocarcinoma shows abundant extracellular mucin in pools, which distend alveolar spaces and destroy their walls, showing an overtly invasive growth pattern into the alveolar spaces. Mucin deposits enlarge and dissect through the lung parenchyma, creating pools of mucin-rich matrix.",
   "The tumor cells are mucin-laden cuboidal to tall columnar cells, sometimes exhibiting signet-ring morphology. They can float in mucin pools or focally line residual alveolar walls or fibrous tissue surrounding mucin pools.",
   "Tumor cells can be inconspicuous and well differentiated, making diagnosis difficult, particularly in small biopsies and frozen sections. They may show pseudostratification and cytological atypia; however, typically the mitotic count is low and necrosis is absent.",
   "An inflammatory infiltrate with histiocytes and a giant cell reaction to the mucin may be seen. The extremely rare tumors previously classified as mucinous cystadenocarcinoma are now included in colloid adenocarcinoma."
  ],
  "ihc": [
   "Colloid adenocarcinoma exhibits admixed intestinal markers (CDX2, MUC2, CK20). However, colloid adenocarcinomas are also consistently CK7-positive. Staining for TTF1, napsin A, and EMA (MUC1) is either negative or weak and focal."
  ],
  "molecular": [
   "About one half of tumors show KRAS mutations, with molecular similarities to invasive mucinous adenocarcinoma of the lung and mucin-producing gastrointestinal and pancreatic intraductal papillary mucinous neoplasms. Other frequently detected mutations are in STK11 and PARP1."
  ],
  "reporting": [
   "The clinical course is mostly indolent, with a relatively favorable prognosis after complete surgical resection. The presence of signet-ring cells and a non-colloid component signifies worse prognosis, with recurrence and metastasis.",
   "Colloid adenocarcinomas are generally negative for predictive biomarkers such as EGFR mutation and ALK rearrangement.",
   "Staging should be performed according to the eighth-edition TNM classification."
  ],
  "differential": [
   [
    "Metastatic mucinous carcinoma (gastrointestinal, pancreas, breast)",
    "Exclude by clinical and imaging correlation; IHC alone may be unreliable."
   ],
   [
    "Invasive mucinous adenocarcinoma",
    "IMA preserves alveolar walls; colloid adenocarcinoma forms large mucin pools destroying alveolar walls. At least 50% of the tumor must show the colloid pattern."
   ],
   [
    "Mucinous cystadenoma",
    "Benign, localized mucin-filled cyst without invasion, atypia, or necrosis."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "fetal",
  "organ": "epi",
  "name": "Fetal adenocarcinoma of the lung",
  "group": "Adenocarcinoma and Precursor Lesions",
  "tag": "Malignant (low- and high-grade forms)",
  "site": "Fetal adenocarcinoma of the lung is mostly located in peripheral lung.",
  "clinical": [
   "Low-grade fetal adenocarcinomas are often discovered incidentally. On imaging, fetal adenocarcinomas are peripherally located, well-demarcated tumors ranging from 10 to 120 mm in size.",
   "Low-grade fetal adenocarcinoma occurs in younger individuals, with an almost equal sex ratio, whereas high-grade fetal adenocarcinoma is more common in elderly men who are heavy smokers.",
   "These are rare tumors. Low-grade fetal adenocarcinoma and high-grade fetal adenocarcinoma account for 0.3% and 0.5–1.4% of pulmonary adenocarcinomas, respectively."
  ],
  "gross": [
   "Fetal adenocarcinomas typically appear as sharply circumscribed, solid, white to grayish-white or tan-colored tumors, often with lobulated borders."
  ],
  "criteria": [
   "Definition: Fetal adenocarcinoma of the lung is pulmonary adenocarcinoma resembling developing fetal lung in its pseudoglandular stage.",
   "Adenocarcinoma resembling fetal lung airway epithelium of pseudoglandular stage",
   "Low-grade fetal adenocarcinoma shows mild nuclear atypia and aberrant nuclear/cytoplasmic β-catenin expression",
   "High-grade fetal adenocarcinoma shows severe nuclear atypia: High-grade fetal adenocarcinomas are frequently mixed with other adenocarcinoma patterns and should constitute ≥ 50% of the entire tumor",
   "Low-grade fetal adenocarcinoma should express TTF1: High-grade fetal adenocarcinoma should have predominantly membranous β-catenin expression",
   "ICD-O coding: 8333/3 Fetal adenocarcinoma",
   "Terminology: Not recommended: pulmonary endodermal tumor resembling fetal lung."
  ],
  "histology": [
   "The tumors resemble airway epithelium of the fetal lung, displaying complex glandular, papillotubular, or cribriform structures composed of pseudostratified columnar cells with glycogen-rich clear to mildly eosinophilic cytoplasm forming subnuclear vacuoles. Sheet-like growth may also be present.",
   "Low-grade fetal adenocarcinomas typically show relatively small, round, and monotonous nuclei and morule formation, with low nuclear atypia and inconspicuous nuclei. Necrosis is usually punctate, if present.",
   "High-grade fetal adenocarcinoma displays more diffuse nuclear atypia, absence of morule formation, and broad necrosis. High-grade fetal adenocarcinoma is commonly mixed with other adenocarcinoma patterns, such as hepatoid and enteric, high-grade neuroendocrine, and conventional adenocarcinomas.",
   "At least 50% of the entire tumor should display the histology of high-grade fetal adenocarcinoma for the diagnosis.",
   "Nuclear/cytoplasmic expression of β-catenin is observed in low-grade fetal adenocarcinoma, whereas membranous expression of β-catenin is predominant in high-grade fetal adenocarcinoma.",
   "Low-grade fetal adenocarcinoma is positive for TTF1, whereas approximately 50% of high-grade fetal adenocarcinomas are negative. Both are frequently positive for neuroendocrine markers. High-grade fetal adenocarcinoma commonly expresses oncofetal proteins such as AFP, SALL4, and glypican-3 (GPC3).",
   "The differentiation between low-grade fetal adenocarcinoma and high-grade fetal adenocarcinoma is essential because of the marked difference in prognosis.",
   "They need to be differentiated from pulmonary blastoma, carcinosarcoma with a high-grade fetal adenocarcinoma component, and metastatic endometrioid carcinoma."
  ],
  "ihc": [],
  "molecular": [
   "In low-grade fetal adenocarcinoma, CTNNB1 mutations are common. DICER1 mutation has been reported. Other major driver mutations, including KRAS, EGFR, BRAF, and PIK3CA mutations, are rare to absent."
  ],
  "reporting": [
   "Patients with low-grade fetal adenocarcinoma present at early stages with rare lymph node metastasis and fairly good prognosis, whereas high-grade fetal adenocarcinoma has a poor prognosis, with a 5-year overall survival rate of 44% in resected cases.",
   "Staging should be performed according to the eighth-edition TNM classification."
  ],
  "differential": [
   [
    "Pulmonary blastoma",
    "Blastoma has a primitive blastema and a malignant mesenchymal component; fetal adenocarcinoma does not."
   ],
   [
    "Carcinosarcoma with a high-grade fetal-like glandular component",
    "High-grade atypia, no morules, predominantly membranous β-catenin, reduced TTF-1, and no CTNNB1 mutation."
   ],
   [
    "Metastatic endometrioid carcinoma",
    "Exclude by clinical history; fetal adenocarcinoma shows glycogenated glands with morules."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "enteric",
  "organ": "epi",
  "name": "Enteric-type adenocarcinoma of the lung",
  "group": "Adenocarcinoma and Precursor Lesions",
  "tag": "Malignant",
  "site": "Enteric-type adenocarcinoma of the lung is mostly located in the peripheral lung.",
  "clinical": [
   "The clinical features are not substantially different from those of other lung adenocarcinomas. According to the few reports available in the literature, most of the patients are elderly men and smokers with advanced-stage disease.",
   "It is crucial to exclude metastatic colorectal carcinoma, which is more common than primary enteric-type adenocarcinoma in the lung, by careful clinical evaluation.",
   "The number of reported cases is too small to establish accurate epidemiological data."
  ],
  "gross": [
   "Enteric-type adenocarcinomas are well-demarcated, white to gray-white tumors, often with yellowish spotty to geographical necrosis. The reported sizes range from 10 to 115 mm."
  ],
  "criteria": [
   "Definition: Enteric-type adenocarcinoma is a primary pulmonary adenocarcinoma that resembles colorectal adenocarcinoma.",
   "Histology resembling that of colorectal adenocarcinoma in ≥ 50% of tumor",
   "Expression of at least one intestinal marker (CDX2, CK20, HNF4α, or MUC2)",
   "Clinical exclusion of metastasis from colorectal carcinoma: A tumor with enteric morphology and expression of intestinal markers (CDX2, CK20, HNF4α, or MUC2) and coexpression of TTF1 or CK7",
   "ICD-O coding: 8144/3 Adenocarcinoma, enteric-type",
   "Terminology: Not recommended: pulmonary intestinal-type adenocarcinoma; adenocarcinoma with intestinal differentiation."
  ],
  "histology": [
   "The histological features of this tumor resemble those of colorectal adenocarcinoma. It displays acinar, cribriform, or papillotubular structures with common intraluminal necrotic cellular debris. The cells are columnar in shape, with cigar-shaped nuclei.",
   "The luminal surfaces of tumor glands are flat with occasional brush borders. Mitotic figures are frequently observed. The stroma is often desmoplastic, commonly with prominent inflammatory cell infiltrates.",
   "The enteric pattern can be admixed with other patterns of adenocarcinomas; diagnosis of enteric adenocarcinoma should be made when the enteric component is ≥ 50% of the tumor."
  ],
  "ihc": [
   "The morphological features are supported by positive intestinal markers; CK20 and MUC2 are expressed in about half and one third of cases, respectively, whereas CDX2, villin, and HNF4α are expressed in the majority. New intestinal markers, SATB2 and cadherin 17, are expressed rarely.",
   "CK7 expression in > 80% of tumors cells helps differential diagnosis from colorectal adenocarcinoma. TTF1 expression can be absent in more than half of cases."
  ],
  "molecular": [
   "KRAS mutations are more frequent in enteric adenocarcinoma than in usual adenocarcinoma.",
   "Recent reports suggested molecular features shared with lung cancer (mutation profile and DNA methylation pattern), as well as with colorectal cancer (high tumor mutation burden and DNA mismatch repair gene mutations), but without APC mutations."
  ],
  "reporting": [
   "There are no consistent data comparing enteric adenocarcinoma with pulmonary adenocarcinoma stage-by-stage. No predictive biomarker exists.",
   "Staging should be performed according to the eighth-edition TNM classification."
  ],
  "differential": [
   [
    "Metastatic colorectal adenocarcinoma",
    "Exclude by clinical history and imaging; IHC overlaps (CDX2 and CK20 can be positive in both)."
   ],
   [
    "Pulmonary adenocarcinoma with enteric morphology",
    "Tumors that resemble colorectal carcinoma but express only pneumocytic markers are classified as adenocarcinoma with enteric morphology, not as enteric-type."
   ],
   [
    "Invasive mucinous adenocarcinoma",
    "Mucin-rich goblet or columnar cells with lepidic spread; enteric type shows glandular or cribriform architecture with necrosis and enteric markers."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "scis",
  "organ": "sq",
  "name": "Squamous dysplasia and carcinoma in situ of the lung",
  "group": "Squamous Precursor and Carcinoma",
  "tag": "Preinvasive (Tis for SCIS)",
  "site": "These lesions may occur anywhere in airways and can be single or multifocal throughout the tracheobronchial tree.",
  "clinical": [
   "Signs and symptoms: Squamous dysplasia and SCIS are asymptomatic and diagnosed incidentally on bronchoscopy. Squamous dysplasia occurs in 40% of heavy smokers (> 30 pack-years) or in patients with obstructive airway disease.",
   "Preinvasive squamous lesions are more frequent in men and in patients exposed to asbestos and other occupational carcinogens.",
   "The epidemiology is similar to that of lung SCC."
  ],
  "gross": [
   "SCIS often arises near bifurcations in the segmental bronchi, subsequently extending into the adjacent lobar and subsegmental branches. The lesions are less common in the trachea.",
   "Nodular/polypoid lesions (25% of preinvasive squamous lesions) as small as 1–2 mm in diameter can be observed.",
   "Flat lesions (75%) > 10 mm occur as focal thickening with increased vascularity, or marked irregularity of the mucosa, while smaller lesions appear nonspecific, mimicking inflammation or squamous metaplasia."
  ],
  "criteria": [
   "Definition: Squamous dysplasia and squamous carcinoma in situ (SCIS) are preinvasive squamous lesions that are precursors of squamous cell carcinoma (SCC), arising in the bronchial epithelium. They are part of a continuum of recognizable neoplastic histological changes in airway epithelium and associated with accumulation of somatic genetic alterations.",
   "Squamous differentiation of bronchial epithelium accompanied by progressive abnormalities in nuclear features, cell size and maturation, cell orientation, and epithelial thickness associated with degree of dysplasia (mild, moderate, severe) and carcinoma in situ",
   "ICD-O coding: 8070/2 Squamous cell carcinoma in situ; 8077/0 Mild squamous dysplasia; 8077/2 Moderate squamous dysplasia; 8077/2 Severe squamous dysplasia",
   "Terminology: Acceptable: preinvasive squamous lesions; high-grade intraepithelial neoplasia. Not recommended: squamous atypia; bronchial dysplasia; angiogenic squamous dysplasia; bronchial premalignancy; early non-invasive cancer."
  ],
  "histology": [
   "In response to irritants and carcinogens, the bronchial epithelium may show basal cell hyperplasia or squamous metaplasia with loss of normal goblet and ciliated cells. These lesions are not considered preneoplastic per se.",
   "Further exposure leads to their progression to mild, moderate, and severe dysplasia and ultimately to SCIS. Dysplasia can be graded as low-grade (mild and moderate dysplasia) and high-grade (severe dysplasia) – see.",
   "Dysplasia may be angiogenic and papillary, but these features have no known prognostic significance. Distinction between different subtypes of dysplasia and SCIS is based on cell size and maturation, nuclear features, cell orientation, and epithelial thickness.",
   "This grading system is somewhat theoretical, because morphological changes are a continuum, but the reproducibility of histological criteria among trained observers has been good."
  ],
  "ihc": [
   "Preinvasive squamous lesions demonstrate a diagnostic immunohistochemical profile similar to that of invasive SCCs (CK5/6+, p63/p40+). Proliferative activity increases along with severity of dysplasia, as evidenced by expression of Ki-67. Increased expression of p53 protein is often present.",
   "Expression of markers such as cyclin D1 and cyclin E, VEGF, and MDM2, as well as BCL2:BAX ratio, reflecting oncogene activation, gradually increases along with the severity of the lesions, whereas expression of tumor suppressor gene markers (i.e. FHIT, p16, p14ARF) is gradually lost."
  ],
  "molecular": [],
  "reporting": [
   "Up to 37% of severe dysplasia and 88% of SCIS will persist or progress. SCIS has understandably a much better prognosis than invasive carcinoma; therefore, early detection is the key to successful management.",
   "Resection at this stage results in 100% curability, although frequent multifocality means that other foci are liable to be present elsewhere in the airways.",
   "Prediction: The presence of preinvasive squamous lesions, especially high-grade lesions, is a risk marker for lung cancer in both the central airways and the peripheral lung, and p53 overexpression in squamous metaplasia may predict the presence of carcinoma elsewhere in the respiratory tract.",
   "Host factors such as the inflammatory load and levels of anti-inflammatory proteins in the lung influence the progression or regression of preneoplastic lesions.",
   "Recently, changes in cell-cycle control, inflammatory activity, and epithelial differentiation / cell–cell adhesion were found in high-risk persistent bronchial dysplasia and may underlie progression to invasive SCC.",
   "Comparative genomic hybridization studies have revealed that multiple copy-number alterations characterized progressive dysplasia.",
   "In a cohort of SCIS longitudinally monitored, progression-specific methylation changes and a chromosomal instability signature were identified to predict lesions that will progress.",
   "Dysplasia has no staging system. SCIS is classified as Tis (SCIS) according to the eighth edition of the TNM classification."
  ],
  "differential": [
   [
    "Basal cell hyperplasia and squamous metaplasia",
    "Mild dysplasia must be separated from these reactive changes."
   ],
   [
    "Invasive squamous cell carcinoma",
    "SCIS can extend into bronchial gland ducts and mimic invasion on small fragments; necrosis and an endoscopic mass favor invasion."
   ],
   [
    "Small cell lung carcinoma",
    "Dysplasia and SCIS can coexist with SCLC, with pagetoid spread of small cells in dysplastic epithelium."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "scc",
  "organ": "sq",
  "name": "Squamous cell carcinoma of the lung",
  "group": "Squamous Precursor and Carcinoma",
  "tag": "Malignant",
  "site": "Pulmonary SCCs usually arise from a main or lobar bronchus and historically at least two thirds are located in the central compartment of the lung.",
  "clinical": [
   "The signs and symptoms of SCC are similar to those of other non-small cell lung carcinomas but are generally related to the tumor location.",
   "SCC has a tendency to be locally aggressive, with progressive involvement of peribronchial structures through direct invasion, but distant metastases occur similarly to other non-small cell lung carcinomas.",
   "Symptoms are related to endobronchial obstruction, leading to hemoptysis, cough, and recurrent pneumonitis. With central tumors, the proximity to the carina is a crucial factor for planning surgical treatment.",
   "Peripherally, SCC may show cavitation with superimposed fungal and bacterial infections.",
   "Like all lung cancers, but to a higher degree than adenocarcinoma, SCC is strongly associated with smoking, and worldwide trends in SCC incidence closely mirror changes in smoking patterns.",
   "SCC is the second most prevalent type, accounting for approximately 20% of lung cancer. SCC is the most common histological type of lung cancer arising in patients with idiopathic pulmonary fibrosis and interstitial lung disease."
  ],
  "gross": [
   "Pulmonary SCC has a firm white, light-brown, or gray cut surface, occasionally with carbon pigment deposits in the center and star-like retractions on the periphery. Focal hemorrhage may be present.",
   "In larger tumors, central cavitation due to necrosis may occur. Central tumors are often endobronchial with exophytic papillary growth.",
   "Obstruction of bronchi is common, often with adjacent atelectasis and obstructive pneumonia, which might be superimposed by fungal and/or bacterial infections."
  ],
  "criteria": [
   "Definition: Squamous cell carcinoma (SCC) is a malignant epithelial tumor characterized by the presence of keratinization, intercellular bridges, or immunohistochemical markers of squamous cell differentiation.",
   "Definitive morphological features such as intercellular bridges and/or keratinization, or a poorly differentiated tumor with immunohistochemical evidence of squamous cell differentiation (positive p40 and negative TTF1)",
   "Keratinizing SCC can be diagnosed without the use of immunostains",
   "The basaloid component should be ≥ 50% for the diagnosis of basaloid SCC",
   "Exclusion of possible metastasis from SCC at extrapulmonary sites or other primary neoplasms with squamous cell differentiation (e.g. NUT carcinoma, mucoepidermoid carcinoma, SMARCA4-deficient tumor, or thymic SCC)",
   "ICD-O coding: 8070/3 Squamous cell carcinoma, NOS",
   "Terminology: Not recommended: epidermoid carcinoma."
  ],
  "histology": [
   "Keratinizing, non-keratinizing, and basaloid SCC subtypes are recognized, with the same histomorphological features as SCCs at other anatomical regions.",
   "Keratinizing SCC is characterized by morphological features of keratinization (presence of keratinization, pearl formation, and/or intercellular bridges).",
   "The extent of keratinization varies with the degree of differentiation: it is prominent in better-differentiated tumors where there is typically widespread keratinization, although it may be present only focally or be less apparent in those that are more poorly differentiated.",
   "Non-keratinizing SCC is a solid non-small cell carcinoma that lacks keratinization. In these tumors, the squamous cell differentiation requires confirmation by immunohistochemical markers. The presence of intracellular mucin in a few cells does not exclude tumors from this category.",
   "Some non-keratinizing SCCs may morphologically resemble urothelial transitional cell carcinoma.",
   "Basaloid SCC is characterized by small to intermediate-sized cells with lobular architecture and peripheral palisading that lack squamous morphology, but it shows immunohistochemical expression of squamous markers. Cytoplasm is scant but well defined.",
   "Mitotic count is high (15–50 mitoses/2 mm²) and the Ki-67 index is very high (50–80%). Keratin pearl formation may be seen. Rosettes can be seen. Stroma may show a hyaline or mucoid appearance. Carcinoma in situ is frequent.",
   "SCCs (whether keratinizing or non-keratinizing) with a basaloid component of ≥ 50% are classified as basaloid SCC.",
   "Other histological features: All histological subtypes of SCC can show a variety of unusual patterns, including spindle cell morphology and clear cell cytological changes, as well as papillary, pseudovascular, or alveolar-filling patterns.",
   "There is currently no established grading system for SCC of the lung."
  ],
  "ihc": [
   "Diffuse positive staining with a squamous cell marker and negative staining for TTF1 confirm the diagnosis of SCC, although some markedly keratinized tumors may show lack of staining with squamous cell markers.",
   "In biopsies, the p40-positive staining rate of tumors cells should be > 50%. p40 is considered the most specific marker for SCCs, whereas high-molecular-weight cytokeratins (CK5/6, 34βE12), desmocollin, desmoglein, and p63 are less specific markers of squamous cell differentiation.",
   "Neuroendocrine markers can occasionally be positive (especially CD56), but if p40 is diffusely positive, the tumor is classified as SCC."
  ],
  "molecular": [
   "EGFR mutation or ALK rearrangement can occur in lung SCC. This possibility should be considered in young never-smoking patients, in particular those with a history of lung adenocarcinoma with one of these genetic alterations."
  ],
  "reporting": [
   "The prognosis of a SCC patient depends mainly on the patient’s performance score and the clinical/tumor stage at time of diagnosis. Although clinicopathological characteristics may differ, the prognoses of central and peripheral SCCs seem to be comparable.",
   "There are no validated clinical factors or biomarkers that are predictive of tumor response to local or systemic therapies. Histological subtyping does not correlate with prognosis.",
   "SCCs are staged according to the eighth edition of the Union for International Cancer Control (UICC) / American Joint Committee on Cancer (AJCC) TNM classification. Superficial spreading tumors with an invasive component limited to the bronchial wall are classified as T1a."
  ],
  "differential": [
   [
    "Poorly differentiated NSCLC NOS or large cell carcinoma (null phenotype)",
    "Use a limited panel with the most specific markers: p40 for squamous and TTF-1 for adenocarcinoma."
   ],
   [
    "Mucoepidermoid carcinoma",
    "Mucin-producing glandular component and/or MAML2 translocation."
   ],
   [
    "Basaloid SCC versus LCNEC, SCLC, high-grade adenoid cystic carcinoma, NUT carcinoma",
    "Basaloid SCC can show palisading, rosettes, and some neuroendocrine marker expression; consistent diffuse p40/p63 and 34βE12 favor basaloid SCC."
   ],
   [
    "Lymphoepithelial carcinoma",
    "Dense intratumoral inflammation, EBV in situ hybridization positivity, and frequent lack of a strong smoking history."
   ]
  ],
  "pitfalls": [
   "Use p40 rather than p63 to confirm squamous differentiation on small biopsies.",
   "Do not call a poorly differentiated NSCLC squamous on morphology alone when IHC is available and needed."
  ]
 },
 {
  "id": "lec",
  "organ": "sq",
  "name": "Lymphoepithelial carcinoma of the lung",
  "group": "Other Primary Carcinomas",
  "tag": "Malignant",
  "site": "These tumors are often peripherally located.",
  "clinical": [
   "Signs and symptoms: As many as one third of cases are identified by an incidental radiographic finding. Cough with or without blood-tinged sputum is the most common presenting symptom. Others include chest pain, body-weight loss, and hemoptysis.",
   "These tumors are rare (0.92% of non-small cell lung carcinomas), predominantly affecting younger, Asian, non-smokers, with a median age of 51 years (range: 9–74 years). Most studies, but not all, show a female predominance."
  ],
  "gross": [
   "The tumors appear to be solitary, round to ovoid, and circumscribed, ranging in size from 10 to 110 mm. The cut surfaces are pink-white and fleshy."
  ],
  "criteria": [
   "Definition: Lymphoepithelial carcinoma is a poorly differentiated squamous cell carcinoma (SCC) admixed with variable amounts of lymphoplasmacytic infiltrate, frequently associated with EBV.",
   "Non-keratinizing SCC with syncytial-appearing tumor cells, vesicular nuclei, and distinct nucleoli",
   "Lymphoplasmacytic infiltrate between and within tumor islands",
   "Exclusion of metastatic nasopharyngeal carcinoma clinically: EBER in situ hybridization positive in EBV-associated tumors, but negative in EBV-independent tumors",
   "ICD-O coding: 8082/3 Lymphoepithelial carcinoma",
   "Terminology: Not recommended: lymphoepithelioma-like carcinoma; lymphoepithelioma; lymphoepithelial-like carcinoma."
  ],
  "histology": [
   "Histology: Most tumors show a syncytial pattern of growth and a marked lymphoplasmacytic infiltration within and between the tumor islands. In a minority of cases, lymphoplasmacytic infiltration is not so prominent, resulting in a morphology resembling that of non-keratinizing SCC.",
   "Tumor cells show a moderate amount of eosinophilic cytoplasm, large vesicular nuclei, and prominent eosinophilic nucleoli. Focal keratinization, spindle cell growth, and intratumoral amyloid deposition can occur. The mitotic count is variable.",
   "The tumor mostly has pushing borders at the interface with the adjacent lung parenchyma and grows in the form of irregularly shaped islands or diffuse sheets with infrequent necrosis. Spread through alveolar spaces (spread through airspaces) of the tumor cells can be observed.",
   "The stroma may show a non-necrotizing granulomatous reaction."
  ],
  "ihc": [
   "The tumor cells show diffuse staining for pancytokeratin, CK5/6, p40, and p63, indicating squamous differentiation. Diffuse positive staining for p40/p63 is characteristic, and negative staining for these markers is exceptional.",
   "The accompanying lymphoid infiltrate comprises a mixture of CD3-positive T cells and CD20-positive B cells."
  ],
  "molecular": [
   "Demonstration of EBV is usually by in situ hybridization for EBER."
  ],
  "reporting": [
   "The survival rates are better for patients with lymphoepithelial carcinoma than patients with conventional non-small cell lung carcinomas, at both early and late stages. Complete resection is the primary approach to obtain a cure for early-stage patients.",
   "Patients with locally advanced disease can receive neoadjuvant or adjuvant chemotherapy/chemoradiotherapy or immunotherapy. Tumor necrosis, low lymphocytic infiltration, and recurrence are poor prognostic factors.",
   "The presence of abundant CD8+ cytotoxic T lymphocytes adjacent to tumor cells, low expression of the p53 and ERBB2 oncoproteins in tumor cells, and granulomatous inflammation may be associated with better prognosis. The presence of PDL1 expression is associated with increased disease-free survival.",
   "Conversely, high baseline plasma EBV DNA concentration is an independent poor prognostic factor.",
   "Tumors are staged according to the eighth-edition TNM system. Metastases occur most frequently in hilar or mediastinal lymph nodes, followed by pericardium, liver, bone, and brain."
  ],
  "differential": [
   [
    "Metastatic nasopharyngeal carcinoma",
    "Evaluate the nasopharynx and any history of prior neoplasm; EBV is also positive in nasopharyngeal carcinoma."
   ],
   [
    "NUT carcinoma",
    "Prominent neutrophils and NUT immunostaining positivity."
   ],
   [
    "Poorly differentiated NSCLC",
    "Consider lymphoepithelial carcinoma in a young never-smoker (especially Asian) with non-keratinizing SCC."
   ],
   [
    "Non-Hodgkin lymphoma",
    "Negative for epithelial markers and positive for lymphoid markers."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "lcc",
  "organ": "sq",
  "name": "Large cell carcinoma of the lung",
  "group": "Other Primary Carcinomas",
  "tag": "Malignant (diagnosis of exclusion)",
  "site": "LCCs are typically peripheral masses.",
  "clinical": [
   "The symptoms, imaging, and tumor spread of LCC are similar to those of other NSCCs.",
   "In the 1990s, LCC accounted for approximately 10% of all lung cancers, but according to data from the US National Cancer Institute (NCI)’s SEER Program, in the USA the rate of LCC has since dropped precipitously, to about 1.5% of all lung carcinomas, which is probably due to the introduction of TTF1 immunohistochemistry around 1990, followed by immunostaining for p63/p40 and subsequently molecular testing, into clinical practice by pathologists.",
   "The average age at diagnosis is about 65 years, and most patients are male."
  ],
  "gross": [
   "LCCs are usually large, circumscribed, solid masses, often with necrosis and rarely with cavitation."
  ],
  "criteria": [
   "Definition: Large cell carcinoma (LCC) is an undifferentiated non-small cell carcinoma (NSCC) that lacks the cytological, architectural, immunohistochemical, and histochemical features of small cell carcinoma, adenocarcinoma, or squamous cell carcinoma (SCC), in addition to giant cell, spindle cell, or pleomorphic carcinoma.",
   "The diagnosis requires a thoroughly sampled resected tumor and cannot be made on non-surgical biopsy or cytology.",
   "Undifferentiated NSCC, lacking any evidence of glandular, squamous cell, or neuroendocrine differentiation",
   "The diagnosis should only be rendered on surgical resection and cannot be made on small biopsy or cytology",
   "Negative immunohistochemistry with markers associated with adenocarcinoma (TTF1 or napsin A), SCC (p40 or CK5/6), and neuroendocrine carcinoma (NEC; only when there is neuroendocrine morphology as well as positive chromogranin, synaptophysin, CD56)",
   "If available, molecular analysis to look for genetic alterations that may guide therapy",
   "ICD-O coding: 8012/3 Large cell carcinoma",
   "Terminology: Not recommended: large cell anaplastic carcinoma; large cell undifferentiated carcinoma."
  ],
  "histology": [
   "LCC is a diagnosis of exclusion in a surgically resected NSCC with no clear-cut small cell carcinoma, SCC, or adenocarcinoma in addition to giant cell, spindle cell, or pleomorphic carcinoma on morphology or after immunohistochemistry and/or mucin stains.",
   "The tumor comprises sheets or nests of large polygonal cells with vesicular nuclei, prominent nucleoli, and moderate amounts of cytoplasm. Clear cell and/or rhabdoid cytological features may be present, and these should be documented in percentage increments within the LCC.",
   "Immunohistochemistry and histochemistry: Immunohistochemistry should be undertaken, unless not feasible for logistical reasons. In regard to sensitivity and specificity, the immunohistochemical markers of first choice to detect adenocarcinomatous and squamous cell differentiation are TTF1 and p40, respectively.",
   "The diagnosis also requires mucin staining to be negative or show < 5 positive cells in two high-power fields (~0.4 mm²). Cytokeratin staining should also be undertaken to confirm epithelial differentiation as required.",
   "Cases that are negative for TTF1 and p40 should be termed “LCC (null immunophenotype)”. If staining does not provide a clear answer, then cases should be termed “LCC (unclear immunophenotype)”.",
   "If immunohistochemistry cannot be undertaken due to lack of available blocks or unstained slides, cases should be termed “LCC (additional stains unavailable)”."
  ],
  "ihc": [],
  "molecular": [
   "In tumors diagnosed as LCC on surgical resection but that relapse with advanced disease, molecular testing aimed at identification of targetable genetic therapy is recommended if it was not carried out at the time of initial surgical resection and diagnosis."
  ],
  "reporting": [
   "Like in other NSCCs, the prognosis is based on performance status at diagnosis, and the disease extension reflected by the TNM stage.",
   "Histopathological marker–null LCCs may be associated with inferior disease-free and overall survival compared with solid-predominant adenocarcinomas and non-keratinizing SCCs that would previously have been classified as LCC. Rhabdoid features are related to poorer prognosis.",
   "Systemic therapy is similar to that used for other NSCCs. On the basis of the presence of predictive genetic abnormalities and PDL1 immunohistochemistry, tyrosine kinase inhibitors, single-agent immunotherapy, or chemoimmunotherapy combinations may be administered.",
   "Staging of LCC is similar to that of other NSCCs, according to the eighth-edition TNM classification."
  ],
  "differential": [
   [
    "Solid adenocarcinoma",
    "TTF-1 and napsin A positivity or intracellular mucin (mucin stain)."
   ],
   [
    "Non-keratinizing SCC",
    "p40 (and CK5/6) positivity."
   ],
   [
    "LCNEC",
    "Neuroendocrine morphology plus chromogranin, synaptophysin, or CD56. Neuroendocrine markers are not recommended when morphology is not neuroendocrine."
   ],
   [
    "Adenosquamous carcinoma",
    "Rare cases show separate areas of TTF-1 and p40 expression in a morphologically undifferentiated tumor."
   ],
   [
    "Carcinosarcoma, rhabdoid areas, and SMARCA4-deficient undifferentiated tumor",
    "LCC with rhabdoid cytology is keratin positive and desmin/myogenin negative; rhabdoid morphology should prompt SMARCA4 testing."
   ]
  ],
  "pitfalls": [
   "Diagnose only on a resection with adequate sampling; on small biopsies, report NSCLC NOS or NSCLC favor a lineage on the basis of IHC.",
   "Do not run neuroendocrine markers on tumors lacking neuroendocrine morphology."
  ]
 },
 {
  "id": "adenosquamous",
  "organ": "sq",
  "name": "Adenosquamous carcinoma of the lung",
  "group": "Other Primary Carcinomas",
  "tag": "Malignant",
  "site": "Adenosquamous carcinoma usually forms a nodule, similar to other conventional non-small cell carcinomas (NSCCs) of the lung.",
  "clinical": [
   "Patients with adenosquamous lung cancers present with manifestations similar to those of patients with other NSCCs; adenosquamous lung cancers are more commonly peripheral than central, and they have heterogeneous attenuation on contrast CT.",
   "Peripheral tumors may show central scarring and spiculation or pleural indentation, and some may have a peripheral ground-glass opacity and air bronchogram. None of these features are specific.",
   "Adenosquamous carcinoma is estimated to account for about 2–3% of all lung cancers, with little change over past decades.",
   "Adenosquamous carcinoma has a male predominance, and the median age at presentation is about 65–67 years, similar to patients with other histological subtypes. Adenosquamous carcinoma is associated with a history of smoking.",
   "It may, however, also occur in never-smokers, more often in women. Otherwise the epidemiology is similar to that of other non-small cell lung carcinomas."
  ],
  "gross": [
   "Adenosquamous carcinomas appear as gray-tan irregular masses that arise either in the periphery or centrally in the lungs. Peripheral tumors can be associated with pleural puckering. Cavitation can occur.",
   "Their gross pathological features are similar to those of other non-small cell lung carcinomas."
  ],
  "criteria": [
   "Definition: Adenosquamous carcinoma is a carcinoma showing components of both squamous cell carcinoma (SCC) and adenocarcinoma, with each accounting for ≥ 10% of the tumor.",
   "A tumor with distinct cell populations of adenocarcinoma and SCC, each accounting for ≥ 10% of tumor cells",
   "Immunohistochemistry and/or mucin stains are required when the tumor contains a non-keratinizing or basaloid squamous component (i.e. p40) or a solid adenocarcinoma component (i.e. TTF1 or mucin stains)",
   "Exclusion of mucoepidermoid carcinoma and other mimics with immunohistochemistry and molecular testing",
   "Molecular testing for lung adenocarcinoma driver mutations may be useful",
   "ICD-O coding: 8560/3 Adenosquamous carcinoma"
  ],
  "histology": [
   "Adenosquamous carcinoma is composed of a mixture of variable proportions of adenocarcinoma and SCC components, with each accounting for ≥ 10% of the tumor.",
   "This can occur in four different ways, depending on whether the differentiation is detectable by H&E light microscopy and/or immunohistochemistry.",
   "Any histological pattern of adenocarcinoma can be seen in the adenocarcinoma component, and the squamous component can be of keratinizing or non-keratinizing subtype. It is easier to diagnose adenosquamous cell carcinoma if well-differentiated components of each carcinoma are present.",
   "Diagnosis is more difficult if the tumor has a partly solid adenocarcinoma component or a non-keratinizing SCC component. Diagnosis is easier if the components are regionally discrete within the tumor, more difficult if they are merged and intermingled.",
   "The criterion of 10% for each component is arbitrary, but if a minor component of adenocarcinoma that does not reach the threshold of 10% is present, it should be reported, because the tumor may carry actionable mutations regardless of the adenocarcinoma proportion.",
   "The identification of both components is dependent on the extent of histological sampling of the tumor. For tumors < 30 mm it is appropriate to sample the entire tumor and for larger tumors at least one section per 10 mm of tumor diameter.",
   "Definitive diagnosis requires a resection specimen, although it may be suggested on the basis of findings in small biopsies or cytology or excisional biopsies."
  ],
  "ihc": [
   "Each component shows the immunoprofile of conventional adenocarcinoma or SCC, respectively, although if the morphology is unequivocal on H&E stains, immunohistochemistry is not required for diagnosis. The best immunohistochemical marker for adenocarcinoma is TTF1 and for SCC p40.",
   "Because 10–20% of lung adenocarcinomas are TTF1-negative, positive mucin stains would be required to confirm adenocarcinoma differentiation in a solid, TTF1-negative component.",
   "It is not clear how to classify the exceptionally rare tumors where there is coexpression of TTF1 and p40 in the same tumor cells; however, these cases do not meet the current criteria for adenosquamous carcinoma.",
   "Some poorly differentiated, solid adenocarcinomas may focally express p40 as well as TTF1. An additional partly solid component with a null immunoprofile may exist in a tumor that is otherwise adenosquamous carcinoma, but its presence does not change the diagnosis."
  ],
  "molecular": [
   "The genetic characteristics of adenosquamous carcinoma are intermediate between those of adenocarcinoma and SCC; thus, adenosquamous carcinoma does not have definite diagnostic molecular findings.",
   "Adenosquamous carcinoma may harbor gene rearrangements in ALK, ROS1, or RET; gene mutations in EGFR, KRAS, AKT1, ERBB2 (HER2), PIK3CA, or STK11 (LKB1); or FGFR1 amplification."
  ],
  "reporting": [
   "Adenosquamous carcinoma has aggressive biology, with a poorer prognosis reported compared with other non-small cell lung carcinoma histological subtypes; the 5-year survival rate following surgical resection has been reported to be 37–60%.",
   "The predominant component within individual tumors has not been shown to affect prognosis. Prediction of response to molecular targeted therapy in patients with advanced adenosquamous carcinoma is based on the presence of the same genetic abnormalities found in lung adenocarcinomas.",
   "Staging of adenosquamous carcinoma is similar to that of other NSCCs, according to the eighth-edition TNM classification."
  ],
  "differential": [
   [
    "SCC or adenocarcinoma with a solid component",
    "Perform TTF-1, mucin stain, and/or p40 on the solid area to look for a second component."
   ],
   [
    "High-grade mucoepidermoid carcinoma",
    "Mixed mucinous, squamoid, and intermediate cells; proximal endobronchial location; low-grade areas; no keratinization or squamous pearls; no overlying SCC in situ; no tubular, acinar, or papillary growth."
   ],
   [
    "Reactive non-neoplastic lesions",
    "Squamous metaplasia and reactive glandular change lack atypia and a mass-forming invasive pattern."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "pleomorphic",
  "organ": "sq",
  "name": "Pleomorphic carcinoma of the lung",
  "group": "Other Primary Carcinomas",
  "tag": "Malignant (sarcomatoid carcinoma)",
  "site": "Pleomorphic carcinoma is more prevalent in the right lung and upper lobes, and it is frequently peripheral with invasion of the chest wall.",
  "clinical": [
   "The signs and symptoms of pleomorphic carcinoma are similar to those of other NSCCs. Presenting symptoms include cough, pain, hemoptysis, and dyspnea.",
   "Imaging shows a large central or peripheral mass, usually in the upper lobe, showing low-attenuation central necrosis, frequent pleural invasion, ill-defined borders with a ground-glass halo, and intense PET avidity.",
   "These tumors account for 2–3% of all NSCC cases in surgical series, but they constitute < 1% in epidemiological studies. Peak incidence is in the seventh decade of life (age range: 29–83 years), with male predominance.",
   "The majority of the patients are current or former smokers."
  ],
  "gross": [
   "Pleomorphic carcinomas are usually well-circumscribed masses with a gray-white and sometimes gelatinous cut surface, with a mean diameter of 50 mm (range: 10–180 mm). Some tumors have central necrosis and/or cavitation.",
   "They often invade the chest wall or mediastinum."
  ],
  "criteria": [
   "Definition: Pleomorphic carcinoma is a poorly differentiated non-small cell lung carcinoma (non-small cell carcinoma [NSCC], including adenocarcinoma, squamous cell carcinoma [SCC], and/or large cell carcinoma [LCC]) containing at least a 10% component of spindle and/or giant cells, or a carcinoma that consists entirely of spindle and/or neoplastic giant cells.",
   "The definitive diagnosis of pleomorphic carcinoma may be rendered only in surgical specimens.",
   "Resection specimen showing NSCC including adenocarcinoma, SCC, and/or LCC, composed of ≥ 10% spindled and/or tumor giant cells or a carcinoma consisting entirely of spindle and giant cells",
   "Spindle cell carcinoma consists purely of malignant spindle cells",
   "Giant cell carcinoma consists purely of malignant giant cells with or without multinucleated giant cells",
   "ICD-O coding: 8022/3 Pleomorphic carcinoma",
   "Terminology: Acceptable: “sarcomatoid carcinoma” is an overarching term that encompasses pleomorphic carcinoma, carcinosarcoma, and pulmonary blastoma. Not recommended: monophasic or biphasic carcinomas, with or without heterologous components; metaplastic carcinomas (obsolete)."
  ],
  "histology": [
   "Pleomorphic carcinoma is composed of ≥ 10% spindle and/or giant cells admixed with components of adenocarcinoma (31–72% of cases), SCC (12–26%), or LCC (up to 43%). Some tumors are composed only of spindle cells and/or tumor giant cells.",
   "The epithelial and spindle/giant cells may be intimately admixed or sharply demarcated from one another. When present, adenocarcinoma, SCC, or LCC components should be mentioned in the pathology report (e.g. “pleomorphic carcinoma with adenocarcinoma”).",
   "Sometimes, osteoclast-type giant cells are scattered throughout the tumor, and these may be keratin-negative and positive for macrophage markers. Variable amounts of stroma are present in pleomorphic carcinoma, which may be collagenous or myxoid.",
   "Necrosis, hemorrhage, and vascular invasion are common. Pleomorphic carcinoma may exhibit spread through airspaces.",
   "Giant cell carcinoma consists solely of highly pleomorphic giant cells with multiple irregular, sometimes multilobate nuclei and abundant eosinophilic to granular cytoplasm with frequent leukocyte emperipolesis.",
   "Spindle cell carcinoma consists solely of neoplastic spindled cells of variable morphology, lacking differentiated elements.",
   "The elongated tumor cells may be markedly atypical or deceptively bland, featuring fascicular or storiform growth along with variable chronic inflammation sometimes resembling inflammatory myofibroblastic tumor."
  ],
  "ihc": [
   "Immunohistochemistry is helpful to highlight the different cell components. The NSCC components are usually positive for pancytokeratin while the spindle and giant cell components are variably reactive or negative for pancytokeratin.",
   "In some cases, multiple keratins may be needed to confirm epithelial differentiation. Other lineage markers, such as napsin A, TTF1, or p40, are variably expressed depending on the direction of differentiation and are usually more prominent in the NSCC component, if present."
  ],
  "molecular": [
   "Genetic events mirror those found in other NSCCs, particularly pulmonary adenocarcinoma. Complex chromosomal abnormalities and TP53 mutations are common. The frequency of KRAS and EGFR mutations is similar to pulmonary adenocarcinoma, when patient ethnicity and smoking history are taken into account.",
   "ALK rearrangements rarely occur. MET exon 14 skipping mutations are present in a subset. Pleomorphic carcinomas have a high incidence of PDL1 expression (60–90%), which is often stronger in the sarcomatoid areas."
  ],
  "reporting": [
   "Pleomorphic carcinoma has a worse outcome than other NSCCs. The 5-year survival rate is stage-dependent, and the reported 5-year overall survival rate is 25–68%.",
   "Metastases occur in the lungs, bone, brain, pleura, liver, thoracic and neck lymph nodes, adrenal glands, and (rarely) gastrointestinal tract and skin. Worse outcome has been associated with older age, comorbidities, higher T and N stages, vascular invasion, and spread through airspaces.",
   "Tumors with MET exon 14 skipping mutations may respond to tyrosine kinase inhibitors.",
   "Staging of pleomorphic carcinoma is similar to that of other NSCCs, according to the eighth-edition TNM classification."
  ],
  "differential": [
   [
    "Carcinosarcoma",
    "Requires malignant heterologous elements (osteosarcoma, chondrosarcoma, or rhabdomyosarcoma); pleomorphic carcinoma lacks them."
   ],
   [
    "Pulmonary blastoma",
    "The glandular component is endometrioid-like (fetal-type), unlike conventional adenocarcinoma."
   ],
   [
    "Sarcomatoid or desmoplastic mesothelioma",
    "Strong diffuse GATA3 supports mesothelioma but is not entirely specific."
   ],
   [
    "Sarcomas, melanoma, germ cell tumor, IMT, dendritic cell sarcoma, and metastatic sarcomatoid carcinoma",
    "Search for definite adenocarcinoma, SCC, or LCC components; use a panel of keratins and lineage markers and correlate clinically."
   ],
   [
    "Reactive fibrosis or organizing pneumonia",
    "Can mimic bland spindle cell carcinoma with prominent inflammation."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "pulmonary-blastoma",
  "organ": "sq",
  "name": "Pulmonary blastoma",
  "group": "Other Primary Carcinomas",
  "tag": "Malignant (sarcomatoid carcinoma)",
  "site": "Pulmonary blastomas are more common in the peripheral lung.",
  "clinical": [
   "The signs, symptoms, and imaging are similar to those of other non-small cell lung carcinomas. Cough, pain, and hemoptysis are common presenting symptoms. On imaging, pulmonary blastomas typically appear as well-demarcated large masses.",
   "Pulmonary blastomas are aggressive and may extend to the mediastinum or show intrapulmonary metastases. Lymph node involvement is relatively uncommon (~10%) at presentation.",
   "Pulmonary blastoma is a very rare subtype of sarcomatoid carcinoma, constituting < 0.1% of resected lung cancers. These tumors are most common in the fourth to fifth decades of life, without obvious sex predilection, and they rarely occur in children."
  ],
  "gross": [
   "Tumors are generally large, averaging 100 mm in diameter. The tumor is typically a peripheral, well-demarcated solid mass with a variegated gray, white, yellow, and/or pink appearance. Necrosis and hemorrhage are common."
  ],
  "criteria": [
   "Definition: Pulmonary blastoma is a biphasic tumor that consists of low-grade fetal adenocarcinoma / well-differentiated fetal adenocarcinoma and primitive mesenchymal stroma. Foci of specific mesenchymal differentiation (osteosarcoma, chondrosarcoma, or rhabdomyosarcoma) may also be present but are not required for the diagnosis.",
   "Biphasic morphology including low-grade fetal adenocarcinoma / well-differentiated fetal adenocarcinoma and primitive mesenchymal stroma",
   "Expression of TTF1 and nuclear/cytoplasmic localization of β-catenin in the fetal adenocarcinoma component",
   "CTNNB1 mutation: Malignant heterologous elements such as osteosarcoma, chondrosarcoma, or rhabdomyosarcoma may be present",
   "ICD-O coding: 8972/3 Pulmonary blastoma"
  ],
  "histology": [
   "Pulmonary blastoma shows a biphasic pattern including branching glandular structures and primitive mesenchymal cells. The tumor may show extensive intermingling of these two components or may be composite with areas of solely epithelial differentiation.",
   "The glandular structures consist of pseudostratified columnar cells with relatively small, uniform, round to oval nuclei and clear to slightly eosinophilic cytoplasm, resembling endometrioid carcinoma. The cells may demonstrate subnuclear cytoplasmic vacuoles, reminiscent of secretory endometrium.",
   "Morule formation is seen in about 40% of cases. Focal keratinization is rarely observed. These features are essentially identical to those of low-grade fetal adenocarcinoma / well-differentiated fetal adenocarcinoma.",
   "One third to half of cases display areas of high-grade progression with more atypical glands resembling conventional adenocarcinoma or poorly differentiated sheet-like growth.",
   "The mesenchymal component shows closely packed primitive, oval to spindle-shaped, small blastema-like cells, with various amounts of more mature and loosely arranged fibroblast-like cells in gradual transition with the blastemal cells. The mesenchymal cells may focally show bizarre nuclei.",
   "Foci of immature striated muscle, cartilage, and bone are observed in 25%. Rare cases with unusual differentiation have been reported, including elements of various germ cell tumors, small cell carcinoma, and melanoma."
  ],
  "ihc": [
   "The epithelial component shows an immunophenotype identical to that of low-grade fetal adenocarcinoma / well-differentiated fetal adenocarcinoma, with expression of keratin (AE1/AE3, CAM5.2, CK7), EMA, and TTF1. Neuroendocrine markers are commonly expressed in scattered cells.",
   "The mesenchymal component expresses vimentin, and tissue-specific antigens such as S100 and desmin are expressed in chondrosarcomatous and rhabdomyosarcomatous elements, respectively. Glandular elements, morules, and blastema show cytoplasmic and nuclear expression of β-catenin."
  ],
  "molecular": [
   "Pulmonary blastomas frequently harbor missense mutations in exon 3 of CTNNB1; this may be helpful in diagnosis and is the cause of aberrant nuclear localization of β-catenin protein, which may be detected by immunohistochemistry."
  ],
  "reporting": [
   "Distant metastases and tumor recurrence are common and prognosis is poor, which correlates with stage. Death rates are especially high within 2 years after initial treatment. No predictive factors have been identified.",
   "Staging of pulmonary blastoma is similar to that of other non-small cell carcinomas, according to the eighth-edition TNM classification."
  ],
  "differential": [
   [
    "Fetal adenocarcinoma",
    "Lacks the malignant primitive mesenchymal component."
   ],
   [
    "Carcinosarcoma with high-grade fetal-like glands",
    "Morphology (high-grade atypia, no morules), predominantly membranous β-catenin, reduced TTF-1, and no CTNNB1 mutation favor carcinosarcoma."
   ],
   [
    "Pleomorphic carcinoma",
    "Lacks the endometrioid-type glands and blastema."
   ],
   [
    "Endometriosis",
    "Glands with endometrial-type stroma; clinical history."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "carcinosarcoma",
  "organ": "sq",
  "name": "Carcinosarcoma of the lung",
  "group": "Other Primary Carcinomas",
  "tag": "Malignant (sarcomatoid carcinoma)",
  "site": "Tumors are central (most commonly), endobronchial, or peripheral.",
  "clinical": [
   "Patients with carcinosarcoma may present with cough. Hemoptysis is reported for central tumors, and chest wall pain for peripheral tumors. Imaging is similar to that for other NSCCs.",
   "It typically shows a large, inhomogeneous tumor with contrast enhancement, necrosis, and occasionally calcification. Most patients (> 75%) have more than locoregional disease at presentation.",
   "Carcinosarcomas are rare tumors representing < 0.2% of lung cancers. They are more common in males than females (M:F ratio: 7:1). They occur at a median age of 65 years, with a range similar to that seen with other NSCCs."
  ],
  "gross": [
   "Tumors are often bulky, with necrotic and hemorrhagic areas."
  ],
  "criteria": [
   "Definition: Carcinosarcoma is a malignant tumor consisting of non-small cell carcinoma (NSCC) components (usually squamous carcinoma or adenocarcinoma) combined with at least one sarcomatous heterologous element such as rhabdomyosarcoma, chondrosarcoma, or osteosarcoma.",
   "Elements of both NSCC (usually squamous cell carcinoma or adenocarcinoma) and sarcoma with heterologous elements (rhabdomyosarcoma, chondrosarcoma, and osteosarcoma) must be present",
   "ICD-O coding: 8980/3 Carcinosarcoma",
   "Terminology: Not recommended: heterologous sarcomatoid carcinoma; biphasic sarcomatoid carcinoma."
  ],
  "histology": [
   "These biphasic tumors are primarily carcinomas containing histological elements of both carcinoma and sarcoma, the latter demonstrating specific heterologous elements. A minimum proportion for the minority component is not described.",
   "Carcinomatous components include squamous cell carcinoma most commonly, followed by adenocarcinoma and large cell carcinoma.",
   "Small cell carcinoma and large cell neuroendocrine carcinoma (LCNEC) are rare in tumors with heterologous elements and should be classified as combined small cell carcinoma or LCNEC, not carcinosarcoma.",
   "The sarcomatous component includes rhabdomyosarcoma, chondrosarcoma, and osteosarcoma, alone or in combination, and rarely liposarcoma or angiosarcoma. These components are distinctive in H&E-stained sections by light microscopy, but they may require extensive sampling to be identified.",
   "Heterologous elements distinguish carcinosarcoma from pleomorphic carcinoma.",
   "High-grade fetal-type or clear cell adenocarcinoma with heterologous elements and lacking the molecular features of blastoma has been described as “blastomatoid variant of carcinosarcoma”; however, the term “blastomatoid” is not encouraged, because it could lead to confusion with pulmonary blastoma.",
   "The diagnosis of carcinosarcoma should be rendered with a comment about which specific epithelial and sarcomatous elements are present."
  ],
  "ihc": [
   "The immunohistochemistry of the carcinomatous component is that of the conventional tumors of the same type: TTF1 and napsin A in adenocarcinoma and p40 in squamous carcinoma.",
   "Heterologous sarcomatous components can be highlighted by desmin or myogenin for rhabdomyosarcoma or by S100 for chondrosarcoma, but care must be taken not to overinterpret spurious staining in undifferentiated tumor cells. The spindled areas may stain for cytokeratin or may be cytokeratin-negative.",
   "These areas are usually negative for TTF1, napsin A, or p40/p63; however, given some reactivity of sarcomas for p63, p40 may perform better, avoiding this pitfall.",
   "Pulmonary blastomas show nuclear staining for β-catenin in fetal-type and mesenchymal areas; carcinosarcomas show membranous staining, including cases with high-grade areas and clear cells, resembling fetal-type adenocarcinoma. These areas may be CDX2-positive."
  ],
  "molecular": [
   "An adenocarcinoma component may require predictive molecular profiling to identify actionable mutations."
  ],
  "reporting": [
   "Carcinosarcomas have a poor prognosis, like other sarcomatoid carcinomas with high T and overall TNM stage at presentation. Resection for localized disease has prognostic benefit.",
   "Staging uses the eighth edition of the lung TNM classification."
  ],
  "differential": [
   [
    "Pleomorphic carcinoma",
    "Lacks heterologous elements."
   ],
   [
    "Pulmonary blastoma",
    "Fetal adenocarcinoma (nuclear β-catenin) and blastema-like areas."
   ],
   [
    "Sarcoma, including biphasic synovial sarcoma",
    "Sarcomas can have high-grade epithelioid areas without glands or keratinization; entrapped reactive pneumocytes can mimic carcinoma."
   ],
   [
    "Biphasic mesothelioma",
    "Mesothelial markers in the epithelioid elements; perform IHC on sections rich in the epithelioid component."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "smarca4-ut",
  "organ": "sq",
  "name": "Thoracic SMARCA4-deficient undifferentiated tumor",
  "group": "Other Primary Carcinomas",
  "tag": "Malignant, highly aggressive",
  "site": "SMARCA4-UTs involve the mediastinum, pulmonary hilum, lung, and/or pleura, with or without chest wall invasion.",
  "clinical": [
   "Presenting symptoms include dyspnea, pain, superior vena cava syndrome, weight loss, and symptoms referable to metastasis.",
   "Imaging typically shows a large, ill-defined and invasive PET-avid mass that compresses adjacent structures, especially when centerd in the mediastinum, but primary lung tumors may rarely be small.",
   "The tumor is aggressive, with frequent metastases at initial presentation, to lymph nodes, bones, adrenal glands, brain, and abdominal cavity/pelvis. Coexisting bulky abdominal disease may make determination of primary site difficult.",
   "SMARCA4-UTs often affect young to middle-aged adults, with a median age of 48 years, but a wide age range is observed (27–90 years). There is a striking male predominance."
  ],
  "gross": [
   "The tumors are usually large, white-gray, and soft, with massive necrosis."
  ],
  "criteria": [
   "Definition: Thoracic SMARCA4-deficient undifferentiated tumor (SMARCA4-UT) is a high-grade malignant neoplasm that significantly involves the thorax of adults and shows undifferentiated or rhabdoid phenotype and deficiency of SMARCA4, a key member of the BAF chromatin-remodeling complex.",
   "Tumor in adults, with significant thoracic involvement: Diffuse sheets of variably discohesive, round to epithelioid, relatively monotonous cells with vesicular nuclei and prominent nucleoli",
   "No clear evidence of epithelial differentiation (except juxtaposed carcinoma in combined cases)",
   "ICD-O coding: 8044/3 Thoracic SMARCA4-deficient undifferentiated tumor",
   "Terminology: Not recommended: SMARCA4-deficient thoracic sarcoma; SMARCA4-deficient thoracic sarcomatoid tumor."
  ],
  "histology": [
   "SMARCA4-UTs consist of diffuse sheets of variably discohesive, large round to epithelioid cells with vesicular chromatin and prominent nucleoli. The nuclei are relatively monotonous, with occasional cells displaying mild to moderate pleomorphism.",
   "Rhabdoid cells may be present, although they are often a focal finding and may be absent in small specimens. Mitoses are numerous and necrosis is common. Rare findings include spindling, myxoid change, sclerosis, alveolar pattern, and clear cell change.",
   "Unequivocal evidence of epithelial differentiation (e.g. gland, papilla, or keratinization) is absent in most cases, but about 5% of cases show a combined histology with juxtaposed conventional NSCLC."
  ],
  "ihc": [
   "Complete loss of SMARCA4 (BRG1) expression is typical. However, about 25% of cases show diffuse severe reduction of SMARCA4 staining rather than complete loss. SMARCA2 (BRM) staining is lost in most cases. SMARCB1 (INI1) expression is retained.",
   "Many cases express CD34, SOX2, and/or SALL4. p53 is overexpressed in the majority of cases. Cytokeratins are often expressed in a focal or weak manner and may be entirely negative, whereas strong and diffuse expression is lacking. Synaptophysin expression may be prominent.",
   "Claudin-4 is negative or only focally positive in virtually all cases. Rare cases may focally express TTF1, p63, p40, or WT1. Mismatch repair proteins show a proficient pattern."
  ],
  "molecular": [
   "Sequencing can confirm the presence of SMARCA4 mutation, but it is not necessary for the diagnosis, because immunohistochemistry shows complete loss in most cases and is sufficient to document SMARCA4 deficiency.",
   "However, sequencing can be helpful to clarify the significance of reduced expression of SMARCA4. The mutation may not be detectable, depending on the methods used, despite SMARCA4 immunohistochemical loss.",
   "Because the second hit is often copy-neutral loss of heterozygosity, SMARCA4 FISH assay is of limited utility."
  ],
  "reporting": [
   "SMARCA4-UTs show universally aggressive behavior and poor prognosis, with a median overall survival of 4–7 months. They have a poorer outcome than SMARCA4-deficient conventional NSCLCs.",
   "Cytotoxic chemotherapy regimens have been reported as generally ineffective, and novel treatment strategies are awaited, including immune checkpoint inhibition.",
   "American Joint Committee on Cancer (AJCC) or Union for International Cancer Control (UICC) staging for lung cancer has been applied, although its utility for prognostic stratification has not been validated, because virtually all cases are stage IV."
  ],
  "differential": [
   [
    "Conventional NSCLC with SMARCA4 loss (about 5%)",
    "Epithelial architecture (glands), cohesion, and diffuse strong keratin expression."
   ],
   [
    "Lymphoma, NUT carcinoma, germ cell tumor, NEC, LCC, melanoma",
    "Use lineage markers and SMARCA4 (BRG1) immunostain; loss of SMARCA4 supports SMARCA4-UT."
   ],
   [
    "Sarcomas (CIC-rearranged, malignant rhabdoid tumor, epithelioid sarcoma)",
    "Correlate with molecular findings."
   ],
   [
    "Metastasis of SMARCA4-deficient tumor from uterus, ovary, stomach, kidney, or pancreas",
    "Clinical correlation is mandatory. Ancillary markers (SMARCA2, claudin-4, CD34, SALL4, SOX2) help but none is entirely sensitive or specific."
   ]
  ],
  "pitfalls": [
   "Rhabdoid or undifferentiated morphology in a smoker with a thoracic mass: test SMARCA4 (BRG1)."
  ]
 },
 {
  "id": "pleomorphic-adenoma",
  "organ": "sq",
  "name": "Pleomorphic adenoma of the lung",
  "group": "Salivary Gland-Type Tumors",
  "tag": "Benign to low-grade malignant",
  "site": "Most pleomorphic adenomas arise in proximal bronchi or the trachea.",
  "clinical": [
   "Patients with endobronchial tumors may present with dyspnea or hemoptysis, often associated with postobstructive pneumonia and/or atelectasis. Intraparenchymal tumors are frequently asymptomatic. Imaging shows well-circumscribed solid masses.",
   "The heterogeneity of CT and MRI corresponds to different histological elements. Tumors may be PET-positive.",
   "Pleomorphic adenoma occurs within an age range of 8–74 years, but mostly in adults. There is no sex predominance."
  ],
  "gross": [
   "Pleomorphic adenoma ranges from 10 to 160 mm. Endobronchial pleomorphic adenoma is polypoid; parenchymal tumors are well-circumscribed nodules. The cut surface is white-gray, myxoid, and soft to rubbery."
  ],
  "criteria": [
   "Definition: Pleomorphic adenoma is a benign tumor with epithelial and modified myoepithelial cells intermingled with a chondromyxoid stroma.",
   "A benign mixed salivary gland–type neoplasm with ductal cells, myoepithelial cells, and a chondromyxoid stromal component",
   "ICD-O coding: 8940/0 Pleomorphic adenoma",
   "Terminology: Not recommended: benign mixed tumor."
  ],
  "histology": [
   "Pulmonary pleomorphic adenomas are histologically similar to pleomorphic adenomas in salivary glands. They have a prominent tubular or ductal component associated with spindled to plasmacytoid myoepithelial cells embedded in a chondromyxoid stroma. Squamous metaplasia may also be seen.",
   "Solid islands of epithelial cells with a focal myxoid stroma can be seen. Immunohistochemistry is not specific but supports a biphasic tumor. A panel of cytokeratin, S100, GFAP, p40, p63, calponin, α-SMA, and SMMHC will be variably positive.",
   "The key differential diagnosis is a metastatic salivary gland tumor (so-called benign metastasizing pleomorphic adenoma). Other differential diagnoses include pulmonary hamartoma and carcinosarcoma. Hamartomas comprise well-developed mesenchymal elements.",
   "Pulmonary carcinosarcomas have overtly malignant elements. Exceptionally, a malignancy may arise within a pleomorphic adenoma.",
   "The carcinoma component can be epithelial, myoepithelial, or mixed in origin and shows malignant features including necrosis, cellular atypia, ≥ 5 mitoses/2 mm², and vascular and/or perineural invasion.",
   "These tumors should be called carcinoma ex pleomorphic adenoma, and the type of carcinoma should be reported."
  ],
  "ihc": [],
  "molecular": [],
  "reporting": [
   "Small, well-circumscribed tumors are benign. Tumors with infiltrative borders may recur and metastasize, and they behave as low-grade malignancies."
  ],
  "differential": [
   [
    "Carcinoma ex pleomorphic adenoma",
    "Infiltrative borders, atypia, and necrosis indicate malignancy; sample thoroughly."
   ],
   [
    "Myoepithelioma",
    "Lacks the epithelial ductal component and chondromyxoid matrix of pleomorphic adenoma."
   ],
   [
    "Hamartoma and chondroid tumors",
    "Hamartoma has several benign mesenchymal tissues with entrapped epithelium rather than epithelial-myoepithelial cells in a myxochondroid stroma."
   ],
   [
    "Metastasis from a salivary gland primary",
    "Clinical correlation."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "acc",
  "organ": "sq",
  "name": "Adenoid cystic carcinoma of the lung",
  "group": "Salivary Gland-Type Tumors",
  "tag": "Malignant, indolent",
  "site": "Adenoid cystic carcinoma typically arises as an endobronchial tumor.",
  "clinical": [
   "Common symptoms include shortness of breath, cough, wheezing, and hemoptysis due to airway obstruction. Imaging typically shows a centrally located mass that may have an endobronchial component.",
   "Adenoid cystic carcinomas are larger, more frequently involve the central airways, and have a higher median FDG uptake than mucoepidermoid carcinomas.",
   "Adenoid cystic carcinoma grows insidiously and infiltratively, sometimes extending to the lung parenchyma and mediastinum. Perineural invasion makes complete surgical resection difficult, and local recurrence is common. Metastases to remote organs are uncommon.",
   "Adenoid cystic carcinoma accounts for < 1% of all lung tumors, with no sex predominance."
  ],
  "gross": [
   "The tumors are usually < 40 mm in size, with a grayish-white, homogeneous cut surface. Sampling of peribronchial soft tissue is recommended, because there is often microscopic spread beyond visible macroscopic margins."
  ],
  "criteria": [
   "Definition: Adenoid cystic carcinoma is a malignant biphasic salivary gland–type tumor consisting of epithelial and myoepithelial cells. There are three main architectural growth patterns: tubular, cribriform, and solid.",
   "Adenoid cystic carcinoma is a biphasic salivary gland–type carcinoma with hyperchromatic and angulated nuclei demonstrating both ductal and myoepithelial phenotypes",
   "Metastasis from other organs should be carefully ruled out",
   "ICD-O coding: 8200/3 Adenoid cystic carcinoma",
   "Terminology: Not recommended: cylindroma; adenocystic carcinoma."
  ],
  "histology": [
   "Adenoid cystic carcinoma is composed of small, angulated cells with scant cytoplasm and usually homogeneous hyperchromatic nuclei, showing frequent perineural invasion and infrequent mitosis. Architecturally, it shows three growth patterns: cribriform, tubular, and solid.",
   "The most common pattern is the cribriform, characterized by nests of tumor cells with punched-out luminal spaces containing basophilic matrix. When forming tubules with two layers of cells, the luminal cells show a cuboidal appearance and the peripheral cells form a myoepithelial layer.",
   "The solid pattern consists of tumor nests without lumen formation.",
   "Immunohistochemistry demonstrates both ductal and myoepithelial phenotypes, including cytokeratin, vimentin, actin, S100, and KIT. The matrix recapitulates basement membrane–like characteristics such as collagen IV, laminin, and heparin sulfate.",
   "The differential diagnoses include carcinoid tumors, basaloid squamous cell carcinoma, and small cell carcinoma – all of which can typically be distinguished by immunohistochemical staining.",
   "Additionally, basaloid squamous cell carcinoma has a high proliferation rate, unlike most adenoid cystic carcinomas. Pleomorphic adenoma with a focally cribriform architecture may resemble adenoid cystic carcinoma. Metastasis from other organs should be carefully ruled out."
  ],
  "ihc": [],
  "molecular": [
   "Testing for MYB-NFIB and MYBL1-NFIB gene fusions by FISH or next-generation sequencing can help to establish the diagnosis of adenoid cystic carcinoma."
  ],
  "reporting": [
   "Tumors behave in an indolent fashion, and local recurrence (often multiple) may occur over a 10–15 year period after resection. Distant metastases may eventually occur.",
   "Poor prognosis relates to stage of the tumor at diagnosis, positive margins at surgery, older patient age, and a solid growth pattern.",
   "Staging is according to the Union for International Cancer Control (UICC) TNM classification."
  ],
  "differential": [
   [
    "Basaloid squamous cell carcinoma",
    "Keratinization or dysplasia, no biphasic ductal and myoepithelial pattern; diffuse p40."
   ],
   [
    "Small cell carcinoma",
    "Nuclear molding, crush artifact, and high mitotic count; neuroendocrine markers."
   ],
   [
    "Epithelial-myoepithelial carcinoma and other salivary gland-type tumors",
    "Two-cell tubular pattern with clear myoepithelial cells in EMC; cribriform and solid growth in ACC."
   ],
   [
    "Metastasis from a salivary gland primary",
    "Clinical history and imaging."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "emc",
  "organ": "sq",
  "name": "Epithelial-myoepithelial carcinoma of the lung",
  "group": "Salivary Gland-Type Tumors",
  "tag": "Malignant, low-grade",
  "site": "Epithelial-myoepithelial carcinoma is most often centrally located in the lung, involving a major bronchus; about 20–30% of cases are purely intraparenchymal.",
  "clinical": [
   "Owing to the common central location of epithelial-myoepithelial carcinoma of the lung, the presenting symptoms are those of bronchial obstruction, including productive cough, fever, and dyspnea.",
   "Epithelial-myoepithelial carcinoma may also be asymptomatic, especially if located in the parenchyma. Imaging shows a well-demarcated homogeneous tumor, most often with no FDG uptake on FDG PET-CT.",
   "Epithelial-myoepithelial carcinoma is a rare tumor, accounting for only 3.8% of primary salivary gland–type tumors of the lung. The age range of patients is 7–81 years, with an average age of 56 years. There is no sex predominance."
  ],
  "gross": [
   "Epithelial-myoepithelial carcinoma is usually a well-circumscribed, solid, homogeneous, white to tan-gray tumor. A case of cavitary tumor has been described."
  ],
  "criteria": [
   "Definition: Epithelial-myoepithelial carcinoma is a biphasic malignant salivary gland–type tumor composed of an inner layer of epithelial cells forming duct-like structures and an outer layer of myoepithelial cells.",
   "Low-grade salivary gland–type tumor: Biphasic morphology with inner epithelial cells forming ducts and outer myoepithelial cells in varying proportions",
   "ICD-O coding: 8562/3 Epithelial-myoepithelial carcinoma",
   "Terminology: Not recommended: adenomyoepithelioma; pneumocytic adenomyoepithelioma; epimyoepithelial carcinoma; epithelial-myoepithelial tumor; malignant mixed tumor comprising epithelial and myoepithelial cells."
  ],
  "histology": [
   "Epithelial-myoepithelial carcinoma is biphasic, with epithelial and myoepithelial components. The most common pattern consists of an inner layer of cuboidal epithelial cells forming duct-like structures and an outer layer of myoepithelial cells.",
   "The epithelial cells have uniform small nuclei surrounded by eosinophilic cytoplasm. The outer myoepithelial cells often have clear cytoplasm. Mitoses are rare and there is no necrosis.",
   "In the second most common pattern, the myoepithelial cells are more eosinophilic and spindled, and they form solid areas.",
   "In the least common pattern, the myoepithelial cells predominate, with increased nuclear atypia (called myoepithelial anaplasia), which tends to correlate with a more malignant behavior.",
   "The inner epithelial cells are strongly positive for cytokeratins and negative for myoepithelial markers. The myoepithelial cells are usually strongly positive for S100 (although S100-negative cases have been reported), p40, p63, and actins and negative for CEA and HMB45.",
   "Occasionally, there is exuberant pneumocytic hyperplasia associated with myoepithelial neoplasms (originally termed pneumocytic adenomyoepitheliomas)."
  ],
  "ihc": [],
  "molecular": [],
  "reporting": [
   "Most epithelial-myoepithelial carcinomas are low-grade, with no recurrence after complete resection. Few cases of mediastinal lymph node or distant metastasis have been reported. Tumors may recur and/or metastasize to mediastinal lymph nodes.",
   "A high mitotic count, tumoral necrosis, nuclear pleomorphism, and predominance of the myoepithelial component with atypia appear to be adverse prognostic factors.",
   "Staging is according to the Union for International Cancer Control (UICC) TNM classification."
  ],
  "differential": [
   [
    "Adenoid cystic carcinoma",
    "Cribriform and tubular growth rather than a consistent inner ductal and outer clear myoepithelial bilayer."
   ],
   [
    "Mucoepidermoid carcinoma",
    "Mucinous, intermediate, and squamoid cells; MAML2 rearrangement."
   ],
   [
    "Clear cell tumors (hyalinizing clear cell carcinoma, metastatic renal cell carcinoma)",
    "Hyalinizing clear cell carcinoma has hyalinized stroma and EWSR1::ATF1; renal clinical history and PAX8 positivity for metastasis."
   ],
   [
    "Pleomorphic adenoma and myoepithelioma",
    "Benign cytology and chondromyxoid matrix; lacks the bilayered tubules."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "mec",
  "organ": "sq",
  "name": "Mucoepidermoid carcinoma of the lung",
  "group": "Salivary Gland-Type Tumors",
  "tag": "Malignant, low- to high-grade",
  "site": "MECs are usually endobronchial and are more common in central airways.",
  "clinical": [
   "Presentation is usually secondary to obstruction or irritation of the airways, with symptoms of cough, hemoptysis, and recurrent infection. Symptoms are sometimes mistaken for asthma. Some patients are asymptomatic.",
   "On CT, the tumors are rounded or lobulated masses, with features of associated obstruction commonly seen.",
   "MECs account for < 1% of lung carcinomas. There is a female predominance in some series and a wide age range."
  ],
  "gross": [
   "Low-grade tumors are well demarcated and sometimes polypoid within the airways, with an average size of 30 mm. High-grade tumors are more infiltrative.",
   "The cut surface varies from soft to firm and white/gray to yellow, depending on the extent of fibrosis and mucin-filled cells. Tumors may sometimes be cystic."
  ],
  "criteria": [
   "Definition: Mucoepidermoid carcinoma (MEC) is a malignant salivary gland–type tumor that is composed of mucin-secreting cells, squamoid cells, and intermediate-type cells.",
   "Essential – low-grade:",
   "Cytologically bland mucin-secreting, squamoid, and intermediate cells",
   "Essential – high-grade:",
   "Atypical mucin-secreting, squamoid, and intermediate cells: Transition from low-grade to high-grade areas, absence of keratinization, central location, and absence of carcinoma in situ",
   "Identification of CRTC1-MAML2 gene fusion.",
   "ICD-O coding: 8430/3 Mucoepidermoid carcinoma",
   "Terminology: Not recommended: mucoepidermoid tumor."
  ],
  "histology": [
   "Low-grade tumors comprise varying numbers of mucin-secreting, squamoid, and intermediate cells. Cystic areas are typically lined by mucin-secreting cells. Solid areas comprise intermediate cells and/or non-keratinizing squamoid cells.",
   "Clear cell and oncocytic changes are often focally seen and may rarely predominate. Mitoses are rare. Background stroma may show calcification, ossification, a granulomatous reaction to extravasated mucin, and sometimes a florid inflammatory host response.",
   "High-grade tumors are rare and are mainly composed of atypical squamoid and intermediate cells, with frequent mitosis and necrosis, accompanied by variable numbers of mucin-secreting cells. All cell types are positive for cytokeratins and negative for TTF1, napsin A, SMA, and S100.",
   "Squamoid cells are positive for p40, p63, and CK5/6.",
   "The important differential diagnosis is metastasis from a head and neck salivary gland tumor. Clinical correlation is necessary because MECs arising in other anatomical sites show MAML2 gene rearrangement and a similar morphology.",
   "MAML2 gene rearrangement is seen almost exclusively in MEC and can exclude adenosquamous carcinoma in some cases.",
   "Criteria more typical of high-grade MEC than adenosquamous carcinoma include (1) proximal exophytic endobronchial location; (2) transitional areas from low grade to high grade; (3) no overlying squamous cell carcinoma in situ; (4) lack of individual cell keratinization or squamous pearl formation; and (5) absence of tubular, acinar, and papillary growth pattern.",
   "The lack of intermediate and squamoid cells discriminates mucous gland adenoma from low-grade MEC."
  ],
  "ihc": [],
  "molecular": [
   "Testing for CRTC1-MAML2 gene fusion by FISH can help to establish the diagnosis of MEC."
  ],
  "reporting": [
   "Low-grade MECs have a good prognosis. High-grade tumors have a prognosis similar to that of other non-small cell carcinomas. Incomplete resection and nodal metastases are poor prognostic factors. CRTC1-MAML2 fusion–positive cases are associated with better survival.",
   "Staging is according to the Union for International Cancer Control (UICC) TNM classification."
  ],
  "differential": [
   [
    "Squamous cell carcinoma and adenosquamous carcinoma",
    "MEC has mucinous, intermediate, and squamoid cells without keratinization; MAML2 rearrangement supports MEC."
   ],
   [
    "Mucous gland adenoma",
    "Lacks intermediate cells; bland."
   ],
   [
    "Adenosquamous carcinoma",
    "See Adenosquamous carcinoma for the distinguishing features."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "hccc",
  "organ": "sq",
  "name": "Hyalinizing clear cell carcinoma of the lung",
  "group": "Salivary Gland-Type Tumors",
  "tag": "Malignant, low-grade",
  "site": "Hyalinizing clear cell carcinomas are endobronchial in central airways.",
  "clinical": [
   "The central location predominantly causes symptoms of obstruction, cough, and dyspnea. Hemoptysis is rare.",
   "Hyalinizing clear cell carcinomas are rare lung cancers, with only 11 reported cases. The age range is 30–66 years, with a slight female predominance."
  ],
  "gross": [
   "Hyalinizing clear cell carcinomas are tan-white, relatively circumscribed, unencapsulated tumors. Invasion into bronchial cartilage can occur. Sizes range from 9 to 35 mm."
  ],
  "criteria": [
   "Definition: Hyalinizing clear cell carcinoma is a low-grade malignant epithelial tumor with cords, trabeculae, and nests of clear and eosinophilic cells infiltrating within a background of myxohyaline and cellular fibrous stroma.",
   "Low-grade epithelial cells with variable areas of cells with clear cytoplasm and cells with eosinophilic cytoplasm, within myxohyaline and sclerotic stroma",
   "ICD-O coding: 8310/3 Hyalinizing clear cell carcinoma"
  ],
  "histology": [
   "Hyalinizing clear cell carcinomas are composed of small to medium-sized cells with clear or pale eosinophilic cytoplasm infiltrating in cords, nests, and trabeculae. The cells infiltrate within a background of alternating myxohyaline and fibrous stroma.",
   "Mitotic activity is minimal and necrosis is not seen. Occasional cells have intracytoplasmic mucin. Perineural invasion can be present, and peritumoral lymphocytic infiltrations are seen. Tumor cells are positive for CK7, high-molecular-weight cytokeratin (34βE12), CK5/6, p63, and p40.",
   "Positivity for EMA, CAM5.2, CK19, and CK14 has been reported. Tumor cells are negative for TTF1, napsin A, CK20, S100, SMA, synaptophysin, and chromogranin."
  ],
  "ihc": [],
  "molecular": [
   "The EWSR1-ATF1 fusion is present in all reported cases. One case reports an EWSR1-CREM fusion by FISH, which is also found in head and neck primaries."
  ],
  "reporting": [
   "Hyalinizing clear cell carcinomas are low-grade, with an indolent course. No recurrences have been reported after resection.",
   "Staging is according to the Union for International Cancer Control (UICC) TNM classification."
  ],
  "differential": [
   [
    "Metastatic clear cell carcinoma (for example renal)",
    "Hyalinized stroma and EWSR1::ATF1 fusion favor hyalinizing clear cell carcinoma; PAX8 and CAIX support renal origin."
   ],
   [
    "Epithelial-myoepithelial carcinoma",
    "Bilayered tubules with clear myoepithelial cells."
   ],
   [
    "Mucoepidermoid carcinoma with clear cells",
    "Mucinous and intermediate cells; MAML2 rearrangement."
   ],
   [
    "Clear cell squamous cell carcinoma",
    "Keratinization and diffuse p40."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "myoepithelial",
  "organ": "sq",
  "name": "Myoepithelioma and myoepithelial carcinoma of the lung",
  "group": "Salivary Gland-Type Tumors",
  "tag": "Benign to malignant",
  "site": "About half of pulmonary myoepithelial neoplasms are located in the large airways (endobronchial or endotracheal), with the remaining being intraparenchymal.",
  "clinical": [
   "Imaging shows central endobronchial tumors to be well circumscribed, homogeneous, polypoid, and sessile, whereas intraparenchymal tumors are either well-defined nodules or irregular masses with calcifications.",
   "Presenting features include cough with or without hemoptysis and dyspnea, indicating obstruction in central tumors. Intraparenchymal tumors may be asymptomatic.",
   "Thoracic myoepithelial tumors are very rare, most often occurring in adults (mean age: 52 years). Myoepithelial carcinomas predominate in children."
  ],
  "gross": [
   "Myoepithelial tumors can be well circumscribed or infiltrative, with a yellow-tan cut surface. They vary in size from 15 to > 130 mm, with a larger size seen in malignant tumors. Malignant tumors may show necrosis and/or hemorrhage."
  ],
  "criteria": [
   "Definition: Myoepithelial neoplasms of the thoracic cavity are very rare tumors that share morphological, immunophenotypic, and genetic features with their counterparts in soft tissue, salivary gland, bone, and skin. The term “myoepithelioma” is applied to benign myoepithelial tumors, whereas malignant myoepithelial tumors are designated “myoepithelial carcinoma”.",
   "Trabecular, reticular, nested, and/or solid growth of variably epithelioid or spindled cells, with a frequent myxoid or hyalinized stroma",
   "Myoepithelial carcinomas show increased nuclear atypia, mitotic activity, and necrosis",
   "ICD-O coding: 8982/0 Myoepithelioma; 8982/3 Myoepithelial carcinoma",
   "Terminology: Acceptable: myoepithelial tumor."
  ],
  "histology": [
   "In contrast to mixed tumors, myoepitheliomas and myoepithelial carcinomas are composed exclusively of myoepithelial cells, without ductal or tubular structures.",
   "Myoepithelial tumors are multilobulated, with cells that vary from epithelioid or round and clear to plasmacytoid to spindled and that may be arranged in sheets or nests or have a reticular or trabecular pattern, embedded in myxoid, myxochondroid, or hyalinized matrix.",
   "Entrapped type II pneumocytes can be hypertrophic and resemble glands. Myoepithelial carcinomas often show marked nuclear atypia, significant pleomorphism, increased mitoses, necrosis, and infiltrative growth; some pediatric examples contain sheets of round cells.",
   "The tumor cells express keratins, EMA, and S100 and variably p63, p40, SOX10, SMA, and GFAP."
  ],
  "ihc": [],
  "molecular": [
   "Rearrangements of EWSR1 or FUS can be detected."
  ],
  "reporting": [
   "The presence of necrosis and ≥ 5 mitoses/2 mm² correlates with worse prognosis."
  ],
  "differential": [
   [
    "Pleomorphic adenoma",
    "Contains ducts and chondromyxoid matrix; benign cytology."
   ],
   [
    "Sarcomas with EWSR1 fusions (for example primary pulmonary myxoid sarcoma)",
    "Myoepithelial tumors express keratin, EMA, S100, and/or p63."
   ],
   [
    "Sarcomatoid carcinoma and metastasis",
    "Search for a carcinomatous component; clinical correlation."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "dipnech",
  "organ": "oth",
  "name": "Diffuse idiopathic pulmonary neuroendocrine cell hyperplasia",
  "group": "Neuroendocrine Lesions and Tumors",
  "tag": "Preinvasive neuroendocrine",
  "site": "DIPNECH is a bronchiolar / small airway disease involving secondary lobules.",
  "clinical": [
   "DIPNECH manifests as a continuous spectrum of pathological, clinical, and radiological features.",
   "DIPNECH syndrome typically occurs in non-smokers in their fifth or sixth decade of life and is more common in women.",
   "Histological evidence of DIPNECH is often readily evident when associated with peripheral-type carcinoid tumors; however, it may require extensive sampling of lung adjacent to carcinoids."
  ],
  "gross": [
   "The neuroendocrine cell hyperplasia of DIPNECH is not visible macroscopically, but tumorlets may be seen as gray-white nodules as large as 5 mm."
  ],
  "criteria": [
   "Definition: Diffuse idiopathic pulmonary neuroendocrine cell hyperplasia (DIPNECH) is a multifocal hyperplasia of pulmonary neuroendocrine cells associated with tumorlets. It is a preinvasive condition that may develop into carcinoid tumors. DIPNECH may be accompanied by bronchiolar fibrosis with constrictive features.",
   "Clinicopathological DIPNECH can be suspected without biopsy in patients with characteristic clinical and radiological findings.",
   "The diagnosis of DIPNECH may also be primarily based on pathological findings rather than clinical or imaging findings; this usually occurs in asymptomatic patients.",
   "Pathological DIPNECH: Neuroendocrine cell hyperplasia and/or tumorlets, both usually multifocal",
   "Constrictive bronchiolitis is frequent, particularly in clinical DIPNECH",
   "Carcinoid tumors, single or multiple, may be present: Multidisciplinary exclusion of reactive neuroendocrine cell hyperplasia and tumorlets either associated with lung neoplasms other than carcinoids or due to non-neoplastic lung disorders such as interstitial fibrosis or small airway disease other than constrictive bronchiolitis",
   "Clinical DIPNECH: Symptoms related to airway obstruction such as cough, breathlessness, and wheezing, often misdiagnosed as asthma",
   "ICD-O coding: 8040/0 Diffuse idiopathic neuroendocrine cell hyperplasia"
  ],
  "histology": [
   "Pathological DIPNECH is characterized by proliferation of neuroendocrine cells and/or tumorlets involving small airways. Neuroendocrine cell hyperplasia consists of individual cells or cellular aggregates designated as neuroendocrine bodies within the bronchiolar mucosa.",
   "The neuroendocrine cells have round, oval, or spindle-shaped nuclei with salt-and pepper chromatin and a moderate amount of amphophilic or eosinophilic cytoplasm. Nodular proliferations of neuroendocrine cells that invade beyond the bronchiolar wall measuring < 5 mm are classified as tumorlets.",
   "It has been proposed that neuroendocrine cell hyperplasia consists of the presence of ≥ 5 neuroendocrine cells, singly or in clusters, located within the basement membrane of the bronchiolar epithelium, and that there is multifocal neuroendocrine cell hyperplasia when ≥ 3 bronchioles are involved, but this requires further validation.",
   "In DIPNECH syndrome, bronchiolar fibrosis with luminal narrowing or constrictive bronchiolitis is present. DIPNECH associated with carcinoid tumors shows one or more carcinoid tumors in the lung parenchyma in addition to neuroendocrine cell hyperplasia and tumorlets meeting the above criteria.",
   "Pathological confirmation of DIPNECH requires a surgical lung biopsy or resection specimen; a definitive pathological diagnosis cannot be made on small biopsies."
  ],
  "ihc": [
   "DIPNECH expresses neuroendocrine markers (chromogranin, synaptophysin, CD56), pancytokeratins, and TTF1 (generally less intensively than pneumocytes), while negative for p40/p63 and high-molecular-weight cytokeratins."
  ],
  "molecular": [],
  "reporting": [
   "DIPNECH syndrome associated with constrictive bronchiolitis is usually treated with steroids and/or beta agonists. Progression requiring lung transplantation can occur.",
   "Patients with DIPNECH associated with neuroendocrine proliferations have a good prognosis, with slow growth of the pulmonary nodules.",
   "Somatostatin analogue therapy does not appear to control tumor progression, although there are reports of response to somatostatin analogues, azithromycin, and everolimus in the management of debilitating symptoms.",
   "There are no reports of DIPNECH patients developing high-grade neuroendocrine neoplasms (NENs) of the lung such as large cell NEC (LCNEC) or small cell carcinoma.",
   "DIPNECH is preinvasive. Carcinoid tumors are staged according to the TNM scheme, and multiple carcinoids in the setting of DIPNECH should not be regarded as intrapulmonary metastases, but as independent primaries."
  ],
  "differential": [
   [
    "Reactive neuroendocrine cell hyperplasia and tumorlets",
    "Seen around airway inflammation, granulomas, fibrosis, high altitude, and in the lung around 75% of carcinoids; nodular proliferations ≥ 5 mm are carcinoid tumors."
   ],
   [
    "Neuroendocrine cell hyperplasia of infancy",
    "Occurs in young children."
   ],
   [
    "Carcinoid tumors",
    "Nodular neuroendocrine proliferation ≥ 5 mm."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "carcinoid",
  "organ": "oth",
  "name": "Carcinoid/neuroendocrine tumor of the lung",
  "group": "Neuroendocrine Lesions and Tumors",
  "tag": "Neuroendocrine tumor (typical / atypical)",
  "site": "Pulmonary carcinoids may be central or peripheral lesions, with TC and AC situated more often centrally and peripherally, respectively.",
  "clinical": [
   "Signs and symptoms: Patients with central carcinoids involving segmental and larger airways may present with symptoms related to bronchial obstruction, including cough, wheezing, hemoptysis, and recurrent pneumonia. In addition, symptoms may mimic asthma.",
   "At bronchoscopy, central carcinoids appear as endobronchial, polypoid, and hypervascular lesions. Peripheral carcinoids are generally asymptomatic and are typically detected as an incidental finding on chest imaging.",
   "Symptoms related to hormone secretion (e.g. carcinoid syndrome or Cushing syndrome) are rare.",
   "Pulmonary carcinoids are rare tumors, accounting for ≤ 2% of all lung malignancies. The ratio of TCs to ACs is about 8–10:1. The age-adjusted incidence rate ranges from 0.2 to 2 cases per 100 000 person-years.",
   "This is slightly higher in women, white populations, and in the fifth and sixth decades of life (median age: 45 years for TC and one decade later for AC).",
   "Pulmonary carcinoids account for a substantial portion of childhood lung tumors, occurring mostly in late adolescence."
  ],
  "gross": [
   "Central carcinoids are well-circumscribed, round to ovoid masses that are often endobronchial and may be pedunculated. Tumors may grow between the cartilaginous plates into adjacent tissues. Peripheral tumors may not be clearly associated with an airway.",
   "An endobronchial component can be seen in 50% of cases. By definition, neuroendocrine proliferations ≥ 5 mm are classified as carcinoid tumors, and if < 5 mm they are classified as tumorlets.",
   "TCs are generally smaller than the ACs, but size is not a distinguishing criterion. Carcinoids are gray to yellow and may show hemorrhagic areas. They may be soft or firm and can be hard if they contain bone.",
   "Tumors causing bronchial obstruction may be associated with secondary abscesses and/or bronchiectasis."
  ],
  "criteria": [
   "Definition: Carcinoid tumors are neuroendocrine malignancies with a well-differentiated organoid architecture. There are two subtypes: typical carcinoids (TCs; carcinoid tumors with < 2 mitoses/2 mm² and lacking necrosis) and atypical carcinoids (ACs; carcinoid tumors with 2–10 mitoses/2 mm² and/or foci of necrosis, usually punctate).",
   "A NET with a well-differentiated architecture, often consisting of organoid nesting, trabeculae, rosettes, and palisading arrangements",
   "Tumor cells with moderate to abundant cytoplasm with an eosinophilic hue and finely granular nuclear chromatin",
   "Low-grade TC has < 2 mitoses/2 mm² and lacks necrosis, and intermediate-grade AC has 2–10 mitoses/2 mm² and/or foci of necrosis",
   "The number of high-power fields used for mitosis counting should be adjusted to achieve 2 mm² according to the microscope field of view, which varies depending on the microscope manufacturer and model",
   "Neuroendocrine marker immunoexpression (chromogranin A, synaptophysin, CD56, INSM1)",
   "Ki-67 can be useful in distinguishing carcinoids from high-grade LCNEC and SCLC, particularly in small crushed biopsies",
   "Although Ki-67 may be useful in lung carcinoids (NETs) and documenting it in reports is considered desirable, the primary diagnostic criteria for separating these tumors remain mitotic count per 2 mm² and/or presence of necrosis",
   "In non-resection specimens, including biopsies of metastases, the diagnosis of “carcinoid tumor NOS” rather than TC or AC is recommended, with specification of the mitotic counts per 2 mm², presence or absence of necrosis (including extent – punctate or extensive), and (if available) Ki-67 index; the distinction between TC and AC requires a resection specimen",
   "ICD-O coding: 8240/3 Carcinoid tumor, NOS / neuroendocrine tumor, NOS; 8240/3 Typical carcinoid / neuroendocrine tumor, grade 1; 8249/3 Atypical carcinoid / neuroendocrine tumor, grade 2"
  ],
  "histology": [
   "TCs and ACs are well-differentiated NETs at the level of both tumor architecture and cytological features. However, clinically, TCs are low-grade and ACs are intermediate-grade. Differences are only related to mitosis and/or necrosis.",
   "TCs (G1 NETs) have a mitotic count of < 2 mitoses/2 mm² and lack necrosis. ACs (G2 NETs) have 2–10 mitoses/2 mm² and/or may have necrosis, which is usually focal and punctate..",
   "Neuroendocrine morphology is defined by organoid patterns of growth with trabecular, rosette formation, insular, palisading, ribbon, follicular, pseudoglandular, or solid arrangements, while true glandular spaces or papillae are uncommon. Oncocytic, clear cell, and melanin-laden carcinoids can occur.",
   "Tumor cells are uniform, featuring finely granular nuclear chromatin, moderate to abundant eosinophilic cytoplasm, inconspicuous to variably evident nucleoli, and fine to coarsely granular chromatin texture. Tumor cells are small to intermediate in size and cuboidal to polygonal or fusiform.",
   "Fusiform cells are especially seen in peripheral lesions. Unlike for SCLC and LCNEC, the combination of carcinoids with adenocarcinoma or squamous cell carcinoma is exceptional. In addition, carcinoid tumors characteristically do not occur in combination with SCLC and LCNEC.",
   "Carcinoid tumors / NETs with elevated mitotic counts and/or Ki-67 proliferation index",
   "Rare lung carcinoids (NETs) have morphological features of AC but higher mitotic counts (> 10 mitoses/2 mm²) than defined in the present WHO classification and/or a higher Ki-67 proliferation index than expected (> 30%).",
   "Genomic analysis is available for only a few such cases, but it supports a relationship with carcinoids rather than SCLC or LCNEC, based on lack of RB1 or TP53 mutations, low total mutation burden, and/or presence of MEN1 mutations.",
   "These tumors generally correspond to those regarded as grade 3 (G3) NETs in the pancreas (PanNET); however, in the lung, more clinical, pathological, and genetic studies are needed to determine how to fit these tumors into the classification.",
   "Currently, such tumors are usually classified as LCNEC, but their prognosis has been suggested to be different from that of conventional LCNEC.",
   "Until these tumors are better defined, we suggest adding a note stating the presence of histological features of a carcinoid tumor and documenting the mitotic counts and if available the Ki-67 index.",
   "The optimal approach to systemic management (e.g. the effectiveness of immunotherapies) needs to be addressed."
  ],
  "ihc": [
   "Carcinoid tumors are positive for low-molecular-weight cytokeratins, but they lack reactivity to high-molecular-weight cytokeratins. They are strongly reactive for neuroendocrine markers such as chromogranin A, synaptophysin, CD56, and INSM1.",
   "TTF1 tends to be positive in peripheral but negative in central tumors.",
   "The proliferation marker Ki-67 is not part of the diagnostic criteria for lung carcinoids, particularly in the distinction of TC from AC. Although tumors with a Ki-67 index > 5% are more likely to be ACs, this is not an absolute cut-off value.",
   "The main role of Ki-67 is in crushed cytology or biopsy samples to exclude SCLC or LCNEC. Further work is needed to address the clinical significance and optimal role of Ki-67 index in the diagnosis and prognostic evaluation of pulmonary carcinoids."
  ],
  "molecular": [
   "There is no recognized molecular test for lung carcinoids."
  ],
  "reporting": [
   "The distinction between TC and AC is a critical prognostic factor, as evidenced by the 5-year survival rates of 82–100% and 50–68%, respectively. Mitotic counts are the most important predictor of outcome. In addition, 10–23% of TCs and 40–50% of ACs have nodal metastases.",
   "Age, sex, TNM stage according to the eighth-edition TNM classification, existence of previous malignancies, peripheral location, and Eastern Cooperative Oncology Group (ECOG) performance status are additional reported prognostic factors, as are surgery and regional lymph node examination.",
   "Lymph node metastasis as part of TNM staging is an independent prognostic factor associated with worse survival for TCs > 20 mm and ACs, encouraging radical lymphadenectomy during surgical resections, particularly for ACs.",
   "Spread through airspaces is correlated with high tumor stage, positive nodal status, high Ki-67 index, presence of angioinvasion, and shorter overall survival and time to progression.",
   "Ki-67 index values of ≥ 5% and ≥ 10% were reported as prognostic factors in TCs and ACs, respectively, but more data are needed to define their use in practice.",
   "Several prognostic markers have been identified in research settings, but they are not yet recommended for routine clinical practice because they have not been tested in comparison with the above parameters.",
   "High coexpression of CD44 and nuclear OTP, mainly observed in TCs, was associated with a higher recurrence-free survival rate, whereas low CD44 and nuclear OTP expression and high RET expression were associated with a low 20-year survival rate.",
   "The expression of SSTR2A could predict response to somatostatin analogue therapy, and high levels of phosphorylated mTOR and S6K were associated with a better response to rapalogues in experimental models, but these have yet to be validated in the clinical setting.",
   "Preliminary data suggest that methylation of the MGMT promoter could be a predictive factor of objective response to temozolomide-based therapies, in addition to its prognostic significance.",
   "The eighth edition of the TNM classification applies to carcinoids with the same criteria as for other lung cancers.",
   "Multiple carcinoids in the setting of diffuse idiopathic pulmonary neuroendocrine cell hyperplasia should be considered separate primaries and not metastases, mentioning T size of the largest (m).",
   "However, some overlaps in combined stages and subcategories have been reported with this new edition regarding disease-specific survival."
  ],
  "differential": [
   [
    "Metastatic carcinoid (especially gastrointestinal)",
    "Glandular structures are unusual in pulmonary carcinoids; gastrointestinal and pancreatic carcinoids are usually TTF-1 negative and often CDX2 or PAX8 positive."
   ],
   [
    "SCLC and LCNEC",
    "Mitotic count and necrosis are the most important features; Ki-67 can help in crushed biopsies."
   ],
   [
    "Small biopsy",
    "Typical versus atypical carcinoid cannot be separated on small biopsy: report “carcinoid tumor NOS”; a few mitoses or punctate necrosis may be mentioned as suggestive of atypical carcinoid."
   ],
   [
    "Sclerosing pneumocytoma",
    "Dual cell population and papillary or sclerotic patterns; TTF-1 and EMA positive; neuroendocrine markers negative."
   ]
  ],
  "pitfalls": [
   "Typical versus atypical carcinoid cannot be separated on a small biopsy; report “carcinoid tumor NOS.”",
   "Crush artifact can mimic SCLC; Ki-67 can help."
  ]
 },
 {
  "id": "sclc",
  "organ": "oth",
  "name": "Small cell lung carcinoma",
  "group": "Neuroendocrine Lesions and Tumors",
  "tag": "Neuroendocrine carcinoma",
  "site": "SCLC is usually located centrally in the major airways, frequently also involving the mediastinal lymph nodes, but it may occur peripherally in the lungs in about 5% of cases.",
  "clinical": [
   "Signs and symptoms: Patients often present with rapid-onset signs or symptoms due to local intrathoracic tumor growth, extrapulmonary distant spread, paraneoplastic syndromes, or a combination of these features. The symptoms of SCLC are similar to those of other lung cancers.",
   "Paraneoplastic effects are more frequent in SCLC than in other histological types, and they can be the presenting symptoms.",
   "Ectopic hormone secretion can cause hyponatremia or Cushing syndrome, and immune-mediated paraneoplastic syndromes can cause Lambert–Eaton myasthenic syndrome, peripheral neuropathy, or limbic encephalopathy.",
   "Serum tumor markers for diagnosis, monitoring, and evaluation of SCLC response to therapy have had little clinical impact to date.",
   "SCLC accounts for approximately 15% of all lung carcinomas diagnosed worldwide. In the USA, the incidence in both sexes appears to have peaked in the mid-1980s / late 1990s and has been declining.",
   "Although the rates in certain countries in Asia and eastern Europe with high smoking rates continued to increase into the 2000s, a stabilization or slight decline has more recently been reported."
  ],
  "gross": [
   "SCLC typically occurs as an unresectable large perihilar mass, which may be associated with bronchial compression and nodal involvement. The tumor has a tan, necrotic cut surface and may spread along bronchi in a subepithelial pattern.",
   "Approximately 5% of carcinomas occur as a circumscribed peripheral nodule."
  ],
  "criteria": [
   "Definition: Small cell lung carcinoma (SCLC) is a malignant epithelial tumor composed of small cells with scant cytoplasm, finely granular nuclear chromatin, and absent or inconspicuous nucleoli, with a high mitotic count and frequent necrosis. Most SCLCs express neuroendocrine markers.",
   "Combined SCLC has an additional component of non-small cell carcinoma (NSCC), which may include large cell neuroendocrine carcinoma (LCNEC), adenocarcinoma, squamous cell carcinoma (SCC), large cell carcinoma (LCC), spindle cell carcinoma, or giant cell carcinoma.",
   "Essential – SCLC:",
   "Tumor composed of small cells (usually less than the size of 3 resting lymphocytes) with scant cytoplasm, oval to spindle shape, and high mitotic count (> 10 mitoses/2 mm² but usually higher, ~60 mitoses/2 mm²), often with necrosis",
   "Nucleoli are absent or inconspicuous: Essential – combined SCLC:",
   "Features of SCLC but with a component of a non-small cell lung carcinoma (LCC, LCNEC, adenocarcinoma, SCC, or less commonly spindle and/or giant cell carcinoma)",
   "In the case of SCLC combined with LCNEC or LCC, but not the other histological types, the second component should make up ≥ 10% of the tumor",
   "Positive immunohistochemistry for low-molecular-weight cytokeratin",
   "ICD-O coding: 8041/3 Small cell carcinoma; 8045/3 Combined small cell carcinoma",
   "Terminology: Not recommended (obsolete): oat cell carcinoma; undifferentiated SCLC; intermediate cell–type SCLC; mixed small cell / large cell carcinoma."
  ],
  "histology": [
   "Tumor cells have scant cytoplasm, poorly defined cell borders, and finely granular nuclear chromatin. The cells are usually less than the diameter of 3 small resting lymphocytes and are oval to spindle in shape. Nucleoli are absent or inconspicuous. Nuclear molding is common.",
   "The tumor cells are usually densely packed and commonly grow in a sheet-like pattern. Necrosis and apoptotic cells are frequent and often extensive. Crush artefact and encrustation of basophilic nuclear DNA around blood vessels (the Azzopardi effect) may be encountered.",
   "Neuroendocrine growth patterns (organoid, trabecular, rosette formation, etc.) are typically absent in biopsies but may be prominent in resected tumors. Occasional larger cells, including pleomorphic tumor giant cells, may be admixed but should not make up > 10% of the tumor.",
   "Mitotic count is high; by definition, it is > 10 mitoses/2 mm², but the average is 60 mitoses/2 mm² and the median is 80 mitoses/2 mm².",
   "Combined SCLCs are tumors consisting of SCLC with an additional component of NSCC, including LCNEC. Most commonly, the second component is LCC, adenocarcinoma, or SCC, but it rarely may consist of spindle or giant cell carcinoma.",
   "A diagnosis of combined SCLC should include mention of each of the NSCC components present. As noted above, SCLC may show occasional larger cells. Therefore, large cells should make up ≥ 10% of the tumor for a tumor to be classified as combined SCLC/LCNEC or combined SCLC and LCC.",
   "The percentage requirement is not applicable to other non-small cell elements, such as adenocarcinoma and SCC.",
   "The presence of an adenocarcinoma component in a combined SCLC or a new diagnosis of SCLC in a never-smoker should prompt molecular testing and consideration of a driver mutation such as an EGFR mutation or ALK rearrangement.",
   "This occurs most often as a manifestation of resistance to targeted therapy in known EGFR-mutated or ALK-rearranged lung adenocarcinomas, but it can be found de novo in untreated patients.",
   "Tumors with mixtures of SCLC and equal or greater amounts of spindle cell and/or giant cell carcinoma or heterologous sarcomatous components should be classified as combined SCLC with mention of the various histologies identified."
  ],
  "ihc": [
   "Classically, SCLC is considered a light-microscopic diagnosis, and immunostains are not required to confirm a diagnosis of SCLC. However, immunostains are commonly used and are of particular utility in excluding or confirming an alternate diagnosis.",
   "SCLC typically stains for cytokeratins such as AE1/AE3 and CAM5.2, often with a rim-and-dot–type pattern, but it is negative for high-molecular-weight cytokeratins. CK7 is positive in < 50% of cases and CK20 is usually negative.",
   "Most SCLCs will stain for neuroendocrine markers such as chromogranin, synaptophysin, and CD56 (NCAM), the last of which is most sensitive but less specific. Staining for chromogranin may be weak and focal. SCLC may be negative for all three of these markers in approximately 5–10% of cases.",
   "Studies have shown variable results in regard to whether INSM1 is more or less specific than a combination of chromogranin, synaptophysin, and CD56, but INSM1 has been shown to be a consistently reliable marker, particularly in the setting of SCLC.",
   "ASCL1 (hASH1) is emerging as an additional marker of neuroendocrine differentiation, but its value in SCLC needs further evaluation. TTF1 expression has been reported in 90–95% of SCLCs, depending on the clone used, but it is not specific for pulmonary origin in the setting of a small cell carcinoma.",
   "Napsin A is negative in SCLC. p63 and p40 are generally negative in SCLC. Focal staining has been reported in some series, but diffuse nuclear staining is not observed. The vast majority of SCLCs show loss of RB1 protein and p53 overexpression or null expression.",
   "Ki-67, although not part of the diagnostic criteria for SCLC or neuroendocrine tumors (NETs) in general, may be useful in the setting of crushed biopsies to avoid misdiagnosing carcinoid tumors, which may also show crush artefact.",
   "The reported Ki-67 index for SCLC is 65–100% and for typical carcinoids is < 5%, although proliferation rates as high as 30% have been reported in atypical carcinoid. In virtually all cases, a very high proliferation rate would exclude a carcinoid tumor, whereas a very low rate would exclude SCLC.",
   "In cytology specimens, it has been reported that CytoLyt fixation reduces Ki-67 when the MIB1 clone is used, but not with the Ki-67 30-9 antibody. Orthopedia homeobox protein (OTP) has been shown to preferentially stain carcinoids as opposed to high-grade tumors."
  ],
  "molecular": [
   "There is no established role for molecular testing in the diagnosis of SCLC. Whole-genome sequencing of SCLC demonstrates biallelic alteration of both TP53 and RB1."
  ],
  "reporting": [
   "Stage IV SCLC has a poor prognosis, with survival rates with conventional chemotherapy using cisplatin and etoposide of approximately 8% at 2 years and 2% at 5 years, which has remained unchanged between 1992 and 2007.",
   "However, two phase III studies demonstrated a modest but consistent 2–3 month survival benefit to patients with metastatic SCLC treated with first-line chemotherapy with a PDL1 inhibitor compared with chemotherapy alone.",
   "There are no prospectively validated predictive biomarkers of response to combination chemotherapy and PDL1 inhibition used for clinical practice; in retrospective studies, PDL1 combined positive score > 1 and high tumor mutation burden are associated with improved outcomes among patients treated with immune checkpoint inhibitors.",
   "In patients with limited-stage SCLC, concurrent chemotherapy and radiation is the standard of care, with median overall survival of 25–30 months and a 5-year overall survival rate of 31–34%.",
   "Surgical resection is an option for T1–T2 SCLC without lymph node involvement, and patients are likely to benefit from adjuvant chemotherapy. Younger age, female sex, and surgery for limited disease are favorable prognostic features.",
   "SCLC and combined SCLC should be staged according to the TNM system for lung carcinomas.",
   "The Veterans Administration Lung Study Group (VALSG) system is often used to stage SCLC as limited-stage or extensive-stage; however, the TNM staging system is prognostically significant and its use is recommended."
  ],
  "differential": [
   [
    "LCNEC and carcinoid",
    "Based on morphology and mitotic count; IHC is generally not useful because all express keratins and neuroendocrine markers. Ki-67 may help against carcinoid in crushed biopsies."
   ],
   [
    "Basaloid squamous cell carcinoma",
    "Strong diffuse p40/p63 and 34βE12 favor basaloid SCC (only rarely focal in SCLC)."
   ],
   [
    "SMARCA4-deficient undifferentiated tumor",
    "Often synaptophysin positive with focal TTF-1; loss of SMARCA4 (BRG1) is diagnostic."
   ],
   [
    "Small round cell sarcomas and lymphoma",
    "Ewing-family and CIC-DUX4 or BCOR-CCNB3 tumors can express CD56; young age, no keratin, and no smoking history raise suspicion. Lymphoma is keratin negative."
   ]
  ],
  "pitfalls": [
   "Crush artifact in small biopsies obscures nuclear detail; use Ki-67 to separate SCLC from carcinoid."
  ]
 },
 {
  "id": "lcnec",
  "organ": "oth",
  "name": "Large cell neuroendocrine carcinoma of the lung",
  "group": "Neuroendocrine Lesions and Tumors",
  "tag": "Neuroendocrine carcinoma",
  "site": "The majority (> 75%) of LCNECs are located in the lung periphery, but some tumors arise in the central compartment adjacent to or involving central airways.",
  "clinical": [
   "Signs and symptoms: The clinical presentation of LCNEC is usually similar to that of non-small cell lung carcinoma (NSCLC). Patients with LCNEC are more likely to present with operable disease (~50%) than patients with small cell lung carcinoma (SCLC).",
   "Distant metastases are present in 40–50% of patients at presentation.",
   "Common sites of metastasis include brain, liver, and bone, and metastases may result in constitutional symptoms such as weight loss or fatigue, or symptoms such as pain or neurological deficits attributable to specific metastatic sites.",
   "Brain metastases occur in approximately 50% of patients with LCNEC, which is similar to the frequency in SCLC. Although associated paraneoplastic syndromes are a feature of small cell carcinoma, they are rare in LCNEC.",
   "LCNEC accounts for approximately 3% of resected lung carcinomas. There has been an increase in the incidence of LCNEC in various countries in recent epidemiological studies, which could be related to better pathological recognition of this entity.",
   "LCNEC tends to occur more commonly in males and in people aged > 65 years, and ≥ 90% of patients are heavy smokers."
  ],
  "gross": [
   "LCNECs are usually peripheral tumors with a size range of 10 to > 100 mm. The cut surface is generally well circumscribed, tan-red, and necrotic."
  ],
  "criteria": [
   "Definition: Large cell neuroendocrine carcinoma (LCNEC) is a high-grade non-small cell carcinoma with neuroendocrine morphology and a mitotic count of > 10 mitoses/2 mm², that expresses one or more neuroendocrine immunohistochemical markers. Combined LCNEC is an LCNEC with components of adenocarcinoma, squamous cell carcinoma, or spindle or giant cell carcinoma.",
   "Neuroendocrine morphology: organoid nesting, trabeculae, peripheral palisading, rosettes",
   "Non-small cell cytology: prominent nucleoli and/or moderate to abundant cytoplasm, larger cell size than SCLC (> 3 lymphocytes), and chromatin may be either granular/stippled or vesicular",
   "High proliferation rate: > 10 mitoses/2 mm², with a median of 70 mitoses/2 mm²",
   "Positive immunohistochemical staining for one or more neuroendocrine markers (other than NSE)",
   "Necrosis: generally in large confluent zones but may be limited to the centers of tumor nests",
   "ICD-O coding: 8013/3 Large cell neuroendocrine carcinoma; 8013/3 Combined large cell neuroendocrine carcinoma"
  ],
  "histology": [
   "Histology: LCNEC is characterized by an organoid nesting trabecular growth pattern, peripheral palisading, and rosettes – the patterns that can be encountered in other neuroendocrine tumors.",
   "The cytological characteristics of LCNEC are those of NSCLC, which include frequent moderate to prominent nucleoli and/or moderate to abundant cytoplasm with distinct cell borders such that intercellular membranes are visible.",
   "Cell size of LCNEC is usually more than the size of 3 small resting lymphocytes, exceeding that of SCLC. Chromatin is generally coarsely granular/stippled, but it may be vesicular or have intermediate quality.",
   "Some LCNECs have nuclear characteristics that are analogous to SCLC (granular chromatin without prominent nucleoli), but they qualify for the diagnosis of LCNEC by virtue of abundant cytoplasm.",
   "Necrosis is present in virtually all LCNECs and is typically extensive, with large confluent areas, but in some cases necrosis may be more limited. Associated stromal desmoplasia and marked stromal inflammation are common.",
   "By definition, mitotic counts in LCNEC are > 10 mitoses/2 mm², and generally they are substantially above this threshold (median: 70 mitoses/2 mm²), although less commonly LCNECs can have < 30 mitoses/2 mm²."
  ],
  "ihc": [
   "Expression of a neuroendocrine marker is required for the diagnosis of LCNEC. Most tumors express two or three of the three standard neuroendocrine markers (synaptophysin, chromogranin A, CD56 [NCAM1]), and expression of at least one marker is typically diffuse.",
   "However, if morphological features are convincing for LCNEC, any extent of expression of even a single neuroendocrine marker is accepted to support the diagnosis. Caution should be exercised in interpreting cases labeling for CD56 alone because of its lower specificity.",
   "Although additional neuroendocrine markers have been emerging in recent years, especially ASCL1 (hASH1) and INSM1, their role in the diagnosis of LCNEC remains to be clarified. Importantly, NSE should not be used, because of its low specificity.",
   "Approximately 50% of LCNECs express TTF1. Napsin A is usually entirely negative, but it is expressed weakly/focally in a minority of LCNECs.",
   "The combination of diffuse/strong TTF1 with negative or minimal napsin A is a distinctive feature of LCNEC (or SCLC), given that such a profile is uncommon for lung adenocarcinoma.",
   "Labelling for squamous markers (p40/p63, CK5/6, 34βE12) can be seen in scattered cells in LCNEC, but diffuse labeling is not expected unless there is a combined LCNEC with squamous cell carcinoma.",
   "Pankeratins usually have strong and diffuse labeling in LCNEC; however, some LCNECs have granular (dot-like) labeling analogous to that of SCLC. The Ki-67 proliferation index in LCNEC is consistently > 30% and usually > 40%, with some cases reaching the typical range of SCLC, of ≥ 80%."
  ],
  "molecular": [
   "Given that the effect on patient management and the tools of distinguishing LCNEC subsets remain investigational, performing molecular studies or RB1/p53 immunohistochemistry to identify subtypes of LCNEC in routine practice is not currently recommended.",
   "The prevalence of targetable NSCLC oncogenic drivers, such as EGFR and ALK alterations, is low in LCNEC, but such alterations do occur, and patients with these alterations may respond to targeted therapies."
  ],
  "reporting": [
   "LCNEC is a clinically aggressive disease. Patients with resected tumors are more likely to develop locally recurrent or metastatic disease and have shorter survival than patients with other histological subtypes of NSCLC (40–70% recurrence rate), even with stage I tumors.",
   "In a non-surgical metastatic setting, outcomes are generally similar to those of SCLC, with median survival times of approximately 10 months. Adjuvant chemotherapy is suggested as potentially beneficial even for patients with stage I disease, but this requires clinical validation.",
   "Treatment of stage IV LCNEC is controversial, with both SCLC and NSCLC chemotherapy regimens commonly used in practice. Several recent studies suggest that selection of systemic therapies may be aided by identification of genomic subsets of LCNEC; however, further validation is needed.",
   "Activity of immunotherapy in LCNEC in not well established, but robust responses to checkpoint inhibitors have been reported in isolated cases. PDL1 is expressed in about 15% of LCNECs (5% with > 50% of cells labeled), with equal distribution in RB1-mutated and wildtype tumors.",
   "Clinical data on the predictive value of PDL1 specifically in LCNEC is lacking.",
   "Staging should be performed according to the eighth-edition TNM classification."
  ],
  "differential": [
   [
    "SCLC",
    "LCNEC has prominent nucleoli and/or abundant cytoplasm and usually larger cells. No IHC or genetic marker reliably separates them."
   ],
   [
    "Solid or cribriform adenocarcinoma and large cell carcinoma",
    "Palisading, rosettes, and neuroendocrine markers favor LCNEC (10–20% of NSCLCs show focal single-marker expression)."
   ],
   [
    "Atypical carcinoid",
    "LCNEC has > 10 mitoses/2 mm² with greater nuclear irregularity, prominent nucleoli, and extensive necrosis."
   ],
   [
    "Basaloid squamous cell carcinoma",
    "Consistent p40/p63 and 34βE12 expression."
   ],
   [
    "SMARCA4-deficient undifferentiated tumor",
    "Loss of SMARCA4 (BRG1)."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "melanoma",
  "organ": "oth",
  "name": "Melanoma of the lung",
  "group": "Other Primary Pulmonary Tumors",
  "tag": "Malignant",
  "site": "Primary pulmonary melanoma can arise anywhere in the lower respiratory tract, including in the large airways or periphery of the lung.",
  "clinical": [
   "Primary pulmonary melanoma usually occurs either as a unifocal polypoid obstructing lesion within the tracheobronchial tree or as a mass within the lung parenchyma. The presenting symptoms are determined by the site and size of the tumor.",
   "Pigment in sputum has been reported. Careful clinical evaluation is necessary to assess the possibility of previous or current extrapulmonary primary melanoma, including cutaneous and extracutaneous melanomas.",
   "Primary melanoma involving the respiratory tract is extremely rare and accounts for < 0.1% of all lung malignancies. There is no racial predisposition. Primary melanomas of the lung represent < 0.1% of all melanomas."
  ],
  "gross": [
   "Primary melanoma of the lung usually occurs as a polyp in a bronchus or as a circumscribed nodular mass within the lung parenchyma. Polyps usually show surface ulceration. The cut surface is often tan and hemorrhagic."
  ],
  "criteria": [
   "Definition: Melanoma of the lung is a malignant melanocytic neoplasm arising in the lung.",
   "Relation to mucosa of the lung: Absence of evidence for previous or synchronous melanoma outside the lung",
   "ICD-O coding: 8720/3 Melanoma",
   "Terminology: Acceptable: mucosal melanoma; mucosal lentiginous melanoma; pulmonary melanoma; lung melanoma."
  ],
  "histology": [
   "The tumor is usually formed by sheets or expansive nodules of large pleomorphic epithelioid or, less commonly, spindle malignant melanocytic cells. The bronchial epithelium is unusually ulcerated. Necrosis is often present. The nuclei often have vesicular chromatin and prominent nucleoli.",
   "An intramucosal in situ component with pagetoid scatter may be seen in the bronchial or tracheal epithelium adjacent to the invasive component. This feature has also been reported in the vicinity of metastases. However, an intramucosal component is lacking in many reported cases."
  ],
  "ihc": [],
  "molecular": [
   "A recent study of lung-only melanomas showed frequent mutations known to be associated with cutaneous melanoma, including BRAF, NRAS, NF1, KIT, and KRAS mutations and UV mutation signatures, suggesting that these neoplasms represented cutaneous melanoma metastases to the lung.",
   "Previous studies reported that most cases lack BRAF, NRAS, or KIT mutations, although one case harboring an oncogenic NRAS mutation has been described."
  ],
  "reporting": [
   "Unlike for cutaneous melanoma patients, the very limited information that can be gleaned from published reports indicates that the prognosis for patients with melanoma of the lung is generally very poor.",
   "The principal determinant of outcome is the presence or absence of local (peribronchial and hilar) lymph node and distant metastases. However, in one series of 15 patients who presented with isolated pulmonary melanoma with no known primary tumor, the overall actuarial survival rate was 42%.",
   "A case has been reported that responded to anti-PD1 immunotherapy.",
   "There are no Union for International Cancer Control (UICC) staging criteria for primary melanoma of the lung."
  ],
  "differential": [
   [
    "Metastatic melanoma",
    "Much more common than primary pulmonary melanoma; exclude a skin, mucosal, or ocular primary clinically."
   ],
   [
    "Sarcomatoid carcinoma and other poorly differentiated tumors",
    "Use S100, SOX10, and HMB-45 along with keratins."
   ],
   [
    "Clear cell sarcoma and PEComa",
    "Melanocytic markers can overlap; use molecular testing (EWSR1::ATF1) and clinical context."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "meningioma",
  "organ": "oth",
  "name": "Meningioma of the lung",
  "group": "Other Primary Pulmonary Tumors",
  "tag": "Benign, rarely aggressive",
  "site": "There is no predilection for a specific anatomical site in the lung.",
  "clinical": [
   "Most cases are incidental, although some patients present with respiratory symptoms including hemoptysis. Images shows slow-growing, well-circumscribed nodules on CT, with high metabolic activity on FDG PET.",
   "There is a slight female predominance. The median age is 56 years (range: 18–108 years)."
  ],
  "gross": [
   "Most are solitary, well circumscribed, and firm, with a yellow-tan to gray cut surface. Size is markedly variable (median: 24 mm; range: 4–150 mm)."
  ],
  "criteria": [
   "Definition: Pulmonary meningiomas are identical to meningothelial (arachnoidal) cell neoplasms that typically arise from dura mater of the CNS but are without a demonstrable CNS lesion.",
   "A circumscribed solid proliferation of tumor cells growing in whorls and lobular nests, most often with transitional or fibrous patterns",
   "Absence of CNS disease with histological and immunohistochemical features of CNS meningioma",
   "Lack of predominant interstitial or perivenular distribution, ill-defined borders",
   "ICD-O coding: 9530/0 Meningioma"
  ],
  "histology": [
   "Most tumors are well circumscribed and consist of a solid proliferation of tumor cells growing in whorls and lobular nests, most often with transitional or fibrous patterns. Rare examples of anaplastic and chordoid meningiomas are reported. CNS criteria have been used for grading.",
   "Cells are positive for vimentin, EMA, PR, SSTR2A, and (rarely) S100. CD56 can be positive. Cytokeratin, other melanoma markers, and neuroendocrine markers are negative. Increased proliferation may be seen in anaplastic meningiomas.",
   "Metastatic meningioma requires exclusion, as do spindle cell thymoma, solitary fibrous tumor, and monophasic synovial sarcoma, using appropriate immunohistochemistry.",
   "Meningothelioid nodules are distinguished from meningiomas by their interstitial and frequently perivenular pattern of growth and ill-defined borders. In contrast to meningiomas, they typically lack a solid growth pattern and a sharply circumscribed border.",
   "Most meningothelioid nodules are ≤ 3 mm in size, but they can be as large as 5 mm."
  ],
  "ihc": [],
  "molecular": [
   "In the CNS, most meningiomas have allelic loss on chromosome 22 and NF2 mutations."
  ],
  "reporting": [
   "Most tumors show indolent growth. Rare aggressive behavior is associated with atypical or anaplastic features (WHO grades II–III)."
  ],
  "differential": [
   [
    "Metastatic meningioma",
    "Exclude an intracranial or spinal primary by imaging."
   ],
   [
    "Minute pulmonary meningothelial-like nodules",
    "Incidental, microscopic (generally < 5 mm), multiple, and perivenular."
   ],
   [
    "Solitary fibrous tumor and carcinoid",
    "Whorls and psammoma bodies; EMA and PR positive; STAT6 and neuroendocrine markers negative."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "hamartoma",
  "organ": "oth",
  "name": "Pulmonary hamartoma",
  "group": "Other Primary Pulmonary Tumors",
  "tag": "Benign",
  "site": "Most are peripheral, with approximately 10% located centrally in a bronchus.",
  "clinical": [
   "Peripheral pulmonary hamartomas are usually asymptomatic, solitary, well-circumscribed nodules; multifocality is rare. Endobronchial hamartomas often produce signs and symptoms of obstruction.",
   "Hamartomas are the most common benign pulmonary neoplasm, accounting for 8% of radiographically detected coin lesions. Hamartomas have a male predominance, with peak incidence in the sixth decade of life, and they rarely occur in children."
  ],
  "gross": [
   "Hamartomas are firm, round to multilobulated, well-circumscribed nodules that often shell out from the surrounding lung. They are white to bluish and may be gritty. Most are < 40 mm, but they may uncommonly reach a large size (> 90 mm).",
   "Cystic change is uncommon. Endobronchial hamartomas are often yellow to gray and sessile."
  ],
  "criteria": [
   "Definition: Pulmonary hamartomas are benign mesenchymal neoplasms with variable amounts of at least two mesenchymal elements and entrapped respiratory epithelium.",
   "At least two types of benign mesenchymal tissue, most commonly hyaline cartilage, fat, and/or myxoid spindle cells, with entrapped invaginated bronchial epithelium",
   "ICD-O coding: 8992/0 Pulmonary hamartoma",
   "Terminology: Not recommended: chondroid hamartoma; mesenchymoma."
  ],
  "histology": [
   "Pulmonary hamartomas are usually composed predominantly of hyaline cartilage, which may show myxoid change, intermixed with variable amounts of other mesenchymal components, including fat, bland myxoid spindle cells, smooth muscle, fibrous tissue, and bone.",
   "Clefts of entrapped respiratory epithelial cells invaginate between the lobules of cartilage and connective tissue. Endobronchial hamartomas may have prominent adipose tissue (termed lipomatous hamartoma), whereas epithelial inclusions tend to be inconspicuous.",
   "In some cases, other mesenchymal elements may dominate, such as smooth muscle (termed adenoleiomyomatous hamartoma) or rarely fibrous tissue. Immunohistochemistry is usually not necessary, because hamartomas would show the expected staining pattern for the represented mesenchymal elements."
  ],
  "ihc": [],
  "molecular": [],
  "reporting": [
   "Pulmonary hamartomas are slow-growing neoplasms with excellent prognosis. Surgical resection is the optimal treatment for endobronchial lesions and parenchymal tumors that are large/symptomatic. Recurrence and malignant transformation are very rare."
  ],
  "differential": [
   [
    "Monomorphic soft tissue tumors",
    "Hamartoma has more than one mesenchymal component; on small biopsy with one component, other tumors enter the differential."
   ],
   [
    "Pulmonary chondroma",
    "Carney triad; no entrapped epithelium; calcification or bone; fibrous pseudocapsule; SDHB loss in Carney-associated chondromas but not in hamartomas."
   ],
   [
    "Endobronchial lipoma",
    "Overlapping features; distinction is generally not critical."
   ],
   [
    "Myxoid peripheral nerve sheath tumor or myxoid sarcoma",
    "If only the myxoid spindle cell component is sampled; hamartoma spindle cells are bland and sparse."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "chondroma",
  "organ": "oth",
  "name": "Pulmonary chondroma",
  "group": "Other Primary Pulmonary Tumors",
  "tag": "Benign",
  "site": "Chondromas usually occur in the peripheral lung; rarely they may be endobronchial.",
  "clinical": [
   "Patients are usually asymptomatic, but reported symptoms include cough, chest pain, dyspnea, and pneumonia. Chondromas occur in all pulmonary lobes; they tend to be multiple (averaging three) in Carney triad and solitary in sporadic cases.",
   "Imaging shows well-delineated nodules that may be calcified, most commonly with a popcorn-like or central pattern.",
   "Chondromas are typically found in young woman (aged < 30 years) affected by Carney triad. Rare sporadic examples have male predominance and older average age (mean: 53 years)."
  ],
  "gross": [
   "Chondromas are well circumscribed and lobulated and have a gray-white to bluish gritty cut surface. The average size is 28 mm (range: 8–75 mm)."
  ],
  "criteria": [
   "Definition: Chondroma is a benign neoplasm of hyaline cartilage.",
   "ICD-O coding: 9220/0 Chondroma"
  ],
  "histology": [
   "Chondromas are circumscribed nodules of pure hyaline cartilage with frequent myxoid change. The cartilage is moderately cellular without atypia and is surrounded by a fibrous pseudocapsule without invagination of the overlying bronchial epithelium.",
   "Calcification and ossification are common, and ossification may be accompanied by adipose tissue.",
   "The differential diagnosis includes pulmonary hamartoma and chondrosarcoma. Hamartomas have entrapped respiratory epithelium between the lobules of cartilage, and they frequently contain other mesenchymal elements (fat, smooth muscle, myxoid spindle cells).",
   "Primary pulmonary chondrosarcomas are exceptionally rare; chondrosarcomas in the lung are more often metastases from high-grade skeletal tumors, with significantly increased cellularity and atypia.",
   "Carney-associated chondromas show frequent loss of SDHB by immunohistochemistry, in contrast to hamartomas, and this can be a useful diagnostic adjunct when the distinction is difficult."
  ],
  "ihc": [],
  "molecular": [],
  "reporting": [
   "No metastasis or death has been reported."
  ],
  "differential": [
   [
    "Pulmonary hamartoma",
    "Hamartoma has more than one mesenchymal component and entrapped epithelium."
   ],
   [
    "Chondrosarcoma and metastasis",
    "Atypia, necrosis, and infiltrative growth."
   ],
   [
    "Carney triad",
    "Test for gastrointestinal stromal tumor and paraganglioma; SDHB loss."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "lymphangiomatosis",
  "organ": "oth",
  "name": "Diffuse pulmonary lymphangiomatosis",
  "group": "Other Primary Pulmonary Tumors",
  "tag": "Benign, progressive",
  "site": "Lymphangiomatosis within the thorax frequently involves the mediastinum, with or without involvement of the heart.",
  "clinical": [
   "Diffuse pulmonary lymphangiomatosis usually presents in children. It can result in mass effect from infiltrative disease, restrictive and obstructive pulmonary physiology, chylous effusions, and respiratory failure.",
   "In pediatric patients the disease has an aggressive course, with progressive respiratory failure and death. Adult patients may present with mild wheezing, non-productive cough, recurrent chylous pleural effusions, or respiratory failure.",
   "Diffuse pulmonary lymphangiomatosis is typically diagnosed shortly after birth or during childhood, but also rarely during adulthood. It affects both sexes equally."
  ],
  "gross": [
   "Obvious cysts or mass lesions may not be present. Diffuse pulmonary lymphangiomatosis shows lymphatic distribution as evidenced by prominence of visceral pleural, interlobular septa, and bronchovascular bundles."
  ],
  "criteria": [
   "Definition: Diffuse pulmonary lymphangiomatosis is a diffuse proliferation of lymphatic channels and smooth muscle along otherwise normal lymphatic vessels of the lungs, pleura, and mediastinum.",
   "Increased numbers of cytologically bland anastomosing lymphatic channels distributed along the lymphatic routes",
   "ICD-O coding: 9170/3 Diffuse lymphangiomatosis",
   "Terminology: Not recommended: lymphangiomatosis; lymphatic dysplasia."
  ],
  "histology": [
   "Increased numbers of anastomosing, variably sized, endothelial-lined spaces containing acellular eosinophilic material are distributed along the lymphatic routes and lined by a layer of flattened lymphatic endothelial cells.",
   "Collagen layers or spindle cells resembling smooth muscle cells are present between channels. The adjacent lung tissue shows various quantities of hemosiderin-laden macrophages.",
   "The lining cells are positive for D2-40, CD31, and ERG, and the stromal spindle cells express vimentin, desmin, actin, and PR but not ER, keratin, or HMB45.",
   "The differential diagnoses include lymphangioleiomyomatosis, lymphangiectasis, hemangiomatosis, and Kaposi sarcoma. Lymphangioleiomyomatosis contains HMB45-positive spindle cells. Lymphangiectasis does not show an increased number of anastomosing lymphatic vessels.",
   "Kaposi sarcoma does not show the complex anastomosing lymphatic canals. In hemangiomatosis, vascular spaces are blood-filled."
  ],
  "ihc": [],
  "molecular": [],
  "reporting": [
   "Prognosis is poor; there is no established curative treatment. However, recent case studies have reported improved outcome with bevacizumab and sildenafil."
  ],
  "differential": [
   [
    "Lymphangioleiomyomatosis",
    "LAM has smooth muscle cells (HMB-45 positive) and cysts; lymphangiomatosis has anastomosing lymphatic channels in the pleura, septa, and bronchovascular bundles."
   ],
   [
    "Lymphangitic carcinomatosis",
    "Keratin-positive tumor cells in lymphatics."
   ],
   [
    "Pulmonary lymphangiectasia",
    "Congenital dilated lymphatics without a proliferative anastomosing pattern; clinical context."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "ppb",
  "organ": "oth",
  "name": "Pleuropulmonary blastoma",
  "group": "Mesenchymal Tumors",
  "tag": "Malignant (pediatric)",
  "site": "PPB occurs in the lung and derives from lung mesenchyme or subpleural mesenchyme.",
  "clinical": [
   "Signs and symptoms: The clinical presentation of PPB varies by age and tumor type. Children with type I PPB present at a median age of 9 months, with shortness of breath with or without pneumothorax secondary to cyst rupture.",
   "Some children are asymptomatic, and a cyst is diagnosed as an incidental finding on chest X-ray. Children with type II or III PPB are typically older (median: 36 and 42 months, respectively) and present with shortness of breath, weight loss, and fever.",
   "PPB is the most common primary lung neoplasm of childhood.",
   "The prevalence of germline pathogenic DICER1 variation is between 1 in 3000 and 1 in 10 600 individuals. There are no known ethnic or geographical differences in the incidence of PPB.",
   "Using the more conservative estimate, there are probably > 38 000 individuals in the USA and > 765 000 individuals worldwide with DICER1 pathogenic variation. Thyroid neoplasia and lung cysts appear to be the most common phenotype for these individuals.",
   "In addition to individuals with pathogenic germline variation, approximately 16% of children with PPB develop these cancers in the absence of identifiable genetic predisposition, through biallelic tumor-specific DICER1 mutations."
  ],
  "gross": [
   "There are three main pathological types of PPB, defined by their macroscopic appearance. Type I PPB is completely cystic in nature. Grossly, the cysts are air-filled and multilocular, with thin, delicate septa. About 40% of type I tumors are multifocal.",
   "Type II tumors also have a cystic component but in addition have grossly visible thickening of the septa or formation of a solid mass. Type III PPB is purely solid."
  ],
  "criteria": [
   "Definition: Pleuropulmonary blastoma (PPB) is an embryonal tumor that forms a cystic and/or solid mass in the lung in infants and young children.",
   "Essential – purely cystic tumors:",
   "Young age (usually < 1 year): Identification of a subepithelial collection of primitive cells or a nodule of cartilage in a multilocular cyst that has been adequately sampled",
   "For those that lack a primitive cellular component, the type Ir tumor, the diagnosis may remain challenging",
   "Essential – cystic and solid / solid lung mass:",
   "Young age: Primitive sarcoma with multiple patterns, including rhabdomyosarcoma, cartilage, blastema, and anaplasia",
   "ICD-O coding: 8973/3 Pleuropulmonary blastoma",
   "Terminology: Not recommended: rhabdomyosarcoma arising in congenital cystic adenomatoid malformation; pulmonary blastoma of childhood; pulmonary sarcoma arising in mesenchymal cystic hamartoma; embryonal rhabdomyosarcoma arising within congenital bronchogenic cyst; pulmonary blastoma associated with cystic lung disease; pleuropulmonary blastoma in congenital cystic adenomatoid malformation."
  ],
  "histology": [
   "Pathology of type I PPB: Microscopically, type I PPB has a characteristic architecture of expanded airspaces and wider-than-normal alveolar septa lined by alveolar or bronchiolar-type epithelium. In classic cases, small nodules of primitive mesenchymal cells are found beneath the epithelium in the cyst wall.",
   "These cells may be localized to a single focus or several foci or can be arranged more diffusely in layers beneath the epithelium, as seen in botryoid-type embryonal rhabdomyosarcoma.",
   "The primitive small cells may display cytoplasmic tails of pink cytoplasm with striations (rhabdomyosarcomatous differentiation), which is more prominent in the layers most distant from the epithelium.",
   "Small nodules of immature cartilage or mature spindle cells may also be found in the septa and are not necessarily accompanied by the small primitive cells.",
   "Because the small primitive cells or nodules of cartilage are present only focally in some cases, it may be necessary to submit an entire cyst specimen for microscopic examination.",
   "Pathology of type Ir PPB: In the course of the family linkage study, it became apparent that there were relatives of children with PPB who had lung cysts for years, sometimes decades, without malignant transformation. Some of these cysts from older relatives had been resected and were available for microscopic examination.",
   "These purely cystic lesions show the architecture of type I PPB but lack primitive mesenchymal elements. These cysts were termed “type I regressed”, although it is not known whether these lesions ever contained a primitive mesenchymal component.",
   "Given the lack of a primitive mesenchymal component, it is thought that the biological potential of type Ir PPB is limited. Differentiating type Ir PPB from blebs or postinfectious cysts can be difficult.",
   "Pathology of type II and III PPBs: Type II PPBs differ from type I tumors in that the primitive tumor cells are no longer limited to a subepithelial distribution and expand the septa to form solid sarcomatous nodules. Type III tumors represent complete overgrowth of the cystic portions of the tumor and are purely solid.",
   "Microscopically, the solid portions of a type II PPB and type III PPB show a multipatterned sarcoma that typically includes areas with (1) solid, cohesive nests of undifferentiated cells with nuclear hyperchromatism and high N:C ratios (blastemal pattern); (2) spindle-shaped, stellate, and ovoid cells with variable amounts of eosinophilic cytoplasm in a pale-blue, myxoid matrix (embryonal rhabdomyosarcoma pattern); (3) compact arrangements of spindle cells with hyperchromatic nuclei in fascicular or herringbone pattern (spindle cell or fibrosarcoma pattern); and/or (4) cartilage, often with immature or overtly chondrosarcomatous features.",
   "One or more of these elements may predominate in any one tumor. Anaplasia, defined as in Wilms tumor, occurs in 75% of type II and 90% of type III tumors."
  ],
  "ihc": [],
  "molecular": [
   "Identification of pathogenic loss of function and RNase IIIb missense DICER1 variation in tumor tissue is diagnostic of PPB. In older children with cystic sarcomatous masses, RT-PCR or FISH for synovial sarcoma gene fusions may also be helpful to rule out PPB."
  ],
  "reporting": [
   "Pathological type is the only independent prognostic factor currently known. Survival rates decrease as PPB type progresses.",
   "Type I PPBs are limited to the lung and are treated with complete surgical resection with or without adjuvant chemotherapy.",
   "Type II and III tumors are treated with complete surgical excision whenever possible and high-dose sarcoma-based chemotherapy. Type II and III tumors can recur locally after incomplete or piecemeal excision.",
   "The most common metastatic site is the brain, to which as many as 40% of children with type III tumors experience brain metastasis. Tumors may also metastasize to bone, but tumor spread to other sites is rare. Radiation therapy is typically reserved for local recurrence and brain metastatic disease.",
   "For type I tumors, the survival rate is 91%. However, survival rates decrease to 74% for type II and 53% for type III tumors.",
   "There is no formal staging system for PPB. For patients with type II or type III disease, both head MRI and bone scan are recommended to evaluate for metastatic disease; plain radiographs can be used for areas of concern seen on bone scan.",
   "Echocardiography may be necessary to define intracardiac extension of tumor, tumor thrombi, or pericardial effusion."
  ],
  "differential": [
   [
    "Rhabdomyosarcoma of chest wall or mediastinum",
    "Check the primary site; lung parenchyma is a rare site for primary embryonal rhabdomyosarcoma. DICER1 testing supports PPB."
   ],
   [
    "Fetal lung interstitial tumor and congenital peribronchial myofibroblastic tumor",
    "Occur in infants; spongy or solid rather than cystic."
   ],
   [
    "Cystic synovial sarcoma (adolescent)",
    "PPB is more heterogeneous; epithelial markers or SS18 fusion supports synovial sarcoma."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "pais",
  "organ": "oth",
  "name": "Pulmonary artery intimal sarcoma",
  "group": "Mesenchymal Tumors",
  "tag": "Malignant",
  "site": "Pulmonary artery intimal sarcomas occur in the proximal elastic arteries, from the level of the pulmonary valve to the lobar branches.",
  "clinical": [
   "The most common presenting symptom is dyspnea, followed by chest or back pain, cough, hemoptysis, weight loss, malaise, syncope, and fever.",
   "The clinical manifestations mimic those of acute or chronic thromboembolism and pulmonary hypertension, because of obstruction of the pulmonary circulation.",
   "Recurrent pulmonary embolic disease is the most common primary diagnosis, with diagnosis of malignancy often delayed or made after death.",
   "Pulmonary artery intimal sarcomas are rare and occur at approximately twice the rate of aortic intimal sarcomas. They are slightly more common in females (M:F ratio: ~0.7:1). The median age at diagnosis of intimal sarcoma of the pulmonary artery is 48 years.",
   "Pulmonary artery intimal sarcoma is present in 1–4% of pulmonary thromboendarterectomy specimens from patients thought to have chronic thromboembolic pulmonary hypertension."
  ],
  "gross": [
   "Intimal sarcomas are polypoid intraluminal masses attached to the wall and can resemble mucoid or gelatinous clots filling vascular lumina. Distal extension may show smooth tapering of the mass.",
   "Solid, fleshy tumor that completely occludes the vascular lumen is common in high-grade tumors, along with areas of hemorrhage and necrosis."
  ],
  "criteria": [
   "Definition: Pulmonary artery intimal sarcoma is a malignant mesenchymal tumor arising in the large vessels of the pulmonary circulation with predominantly intraluminal growth, obstruction of the lumen of the vessel of origin, and seeding of emboli to peripheral organs.",
   "Presentation in the lumen of a large vessel of the pulmonary circulation",
   "Primary high-grade sarcoma, with or without heterologous elements",
   "ICD-O coding: 9137/3 Intimal sarcoma"
  ],
  "histology": [
   "Intimal sarcomas are mesenchymal neoplasms composed of spindle cells with varying degrees of atypia and variable cellularity. Higher-grade components show a high mitotic count, necrosis, and nuclear pleomorphism. Epithelioid morphology may be seen.",
   "Lower-grade components are less cellular and can show myxoid change. A small proportion of cases show heterologous elements in the form of osteosarcoma or chondrosarcoma. Rare tumors contain rhabdomyosarcomatous or angiosarcomatous features.",
   "Variable positivity for SMA is found, and some tumors exhibit positivity for desmin. Overall, the diagnosis does not require immunohistochemistry, but nuclear expression of MDM2 can be observed in ≥ 70% of cases and may be a defining feature."
  ],
  "ihc": [],
  "molecular": [
   "MDM2 amplification has been observed in most pulmonary artery intimal sarcomas, along with immunohistochemical overexpression of the protein product, often coexisting with amplification of PDGFRA."
  ],
  "reporting": [
   "The prognosis of pulmonary artery sarcoma is generally poor, with a mean survival time of 1–3 years. Rare intraluminal myofibroblastic tumors have a relatively good prognosis."
  ],
  "differential": [
   [
    "Pulmonary thromboembolism",
    "Intimal sarcoma is present in 1–4% of pulmonary thromboendarterectomy specimens from patients thought to have chronic thromboembolic pulmonary hypertension; look for atypical spindle cells. MDM2 amplification (often with PDGFRA amplification) supports sarcoma."
   ],
   [
    "Other primary or metastatic sarcomas (leiomyosarcoma, angiosarcoma)",
    "Correlate with imaging and use lineage markers."
   ],
   [
    "Intraluminal myofibroblastic tumor",
    "Rare tumors with a relatively good prognosis."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "cpmt",
  "organ": "oth",
  "name": "Congenital peribronchial myofibroblastic tumor",
  "group": "Mesenchymal Tumors",
  "tag": "Benign (proposed)",
  "site": "Congenital peribronchial myofibroblastic tumor occurs in the lung, with peribronchovascular distribution.",
  "clinical": [
   "The tumor may be evident on antenatal imaging, and it may be associated with hydrops fetalis. Other presentations range from fetal demise to respiratory distress in the newborn period to incidental radiological mass in an asymptomatic infant.",
   "Large size (> 50 mm) and unilateral involvement are typical.",
   "The tumor is extremely rare, reported only in case reports. There are no known predisposing factors or syndromic associations."
  ],
  "gross": [
   "The tumor is pale tan and firm, and it typically occupies a substantial portion of a lobe or lobes of fetal/infant lung; it surrounds large airways and may connect to the pleura."
  ],
  "criteria": [
   "Definition: Congenital peribronchial myofibroblastic tumor is a solid fibroblastic/myofibroblastic tumor developing in utero or in infancy, composed of mitotically active but histologically bland myofibroblasts arranged in fascicles and resembling congenital mesoblastic nephroma / infantile fibrosarcoma.",
   "Interlacing fascicles of uniform histologically bland spindle cells that are mitotically active",
   "Peribronchial accentuation of growth: Associated proliferation of benign-appearing bronchial cartilage",
   "ICD-O coding: 8827/1 Congenital peribronchial myofibroblastic tumor",
   "Terminology: Not recommended: bronchopulmonary fibrosarcoma; NTRK-rearranged mesenchymal tumor; congenital bronchopulmonary leiomyosarcoma."
  ],
  "histology": [
   "The tumor is composed of interlacing fascicles of uniform spindle cells with eosinophilic cytoplasm and ill-defined cell borders. Nuclei are mitotically active but histologically bland; a rare atypical mitosis has been reported.",
   "Growth mainly surrounds bronchi and extends along interlobular septa and the pleura; there is some extension into alveolar septa. Large islands of benign cartilage located mainly within peribronchial regions are characteristic.",
   "The spindle cells are generally positive for SMA; they may also be positive for desmin and S100.",
   "Congenital peribronchial myofibroblastic tumor lacks the epithelium-lined cysts and small islands of primitive cartilage that can be observed in the cyst walls of type I pleuropulmonary blastoma; it also lacks the subepithelial condensation of cells (“cambium layer”), areas of dense cellularity, myogenic differentiation, and anaplasia that can be observed in types II and III pleuropulmonary blastoma.",
   "The cells of congenital peribronchial myofibroblastic tumor lack the pulmonary interstitial glycogenosis–like appearance of the spindle cells in fetal lung interstitial tumor, which have small delicate nuclei and variably clear cytoplasm."
  ],
  "ihc": [],
  "molecular": [
   "No firm molecular diagnostic criteria are available, although demonstration of ETV6-NTRK3 rearrangement may be helpful."
  ],
  "reporting": [
   "The tumor is proposed to be benign due to a lack of documented recurrence; however, there are limited numbers of reported patients, and it is difficult to rule out the possibility of borderline malignant / rarely metastasizing behavior as can be observed in soft tissue infantile fibrosarcoma, cellular mesoblastic nephroma of the kidney, and other NTRK-associated mesenchymal tumors."
  ],
  "differential": [
   [
    "Pleuropulmonary blastoma",
    "Congenital peribronchial myofibroblastic tumor lacks the primitive blastema and DICER1 variant."
   ],
   [
    "Fetal lung interstitial tumor",
    "Spongy tumor with primitive mesenchyme."
   ],
   [
    "Infantile fibrosarcoma and cellular mesoblastic nephroma-like tumors",
    "Consider ETV6::NTRK3 testing; limited cases make borderline behavior hard to exclude."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "ppms",
  "organ": "oth",
  "name": "Primary pulmonary myxoid sarcoma with EWSR1-CREB1 fusion",
  "group": "Mesenchymal Tumors",
  "tag": "Malignant, usually indolent",
  "site": "PPMSs are frequently related to the bronchus and are often predominantly endobronchial.",
  "clinical": [
   "Patients may present with cough, hemoptysis, systemic symptoms such as weight loss, or (more rarely) symptoms from metastases. The tumor may be detected incidentally.",
   "Imaging studies typically show a well-circumscribed mass, often with an endobronchial component. Obstructive changes may be present. Clinical and radiological correlation is needed to exclude a metastasis from an extrapulmonary site such as the soft tissue.",
   "The tumor often affects middle-aged adults, with a median age of 49 years (range: 26–80 years) and a slight female predominance."
  ],
  "gross": [
   "The tumors measure 15 to > 100 mm and are well circumscribed or nodular, pale, and glistening or gelatinous on cut surface, ranging in color from white/gray to yellow."
  ],
  "criteria": [
   "Definition: Primary pulmonary myxoid sarcoma (PPMS) is a low-grade malignant tumor of the lung that consists of multinodular growth of typically uniform spindle, stellate, or rounded cells in a reticular pattern within a prominent myxoid stroma. Most cases harbor EWSR1-CREB1 gene fusions.",
   "Primary involvement of the lung: Spindle to round cells in a reticular pattern within prominent myxoid stroma",
   "Exclusion of other tumor types with similar histology, such as extraskeletal myxoid chondrosarcoma and myoepithelial tumors",
   "ICD-O coding: 8842/3 Pulmonary myxoid sarcoma with EWSR1-CREB1 fusion",
   "Terminology: Acceptable: primary pulmonary myxoid sarcoma. Not recommended: low-grade malignant myxoid endobronchial tumor."
  ],
  "histology": [
   "PPMSs have a lobulated architecture, often with an endobronchial location. A partial fibrous pseudocapsule may be present. Tumors are composed of spindle, round, stellate, or polygonal cells, with a predominant reticular network of delicate lace-like strands and cords within prominent myxoid stroma.",
   "The myxoid stroma is positive with Alcian blue, with staining sensitive to treatment with hyaluronidase. More compact areas may be found, which may have collagenous stroma. A minority have a predominantly compact architecture, with a more patternless distribution of cells.",
   "Cellular atypia is generally mild to sometimes focally moderate, and mitotic counts are < 5 mitoses/2 mm². Focal necrosis can be present. Most cases have a chronic inflammatory cell infiltrate of mainly lymphocytes and plasma cells. Vascular invasion is rare.",
   "Unusual histology has been reported in a small subset of cases lacking EWSR1-CREB1, including focal multinucleation, severe nuclear atypia, and high mitotic activity with atypical forms. About 60% show typical weak and focal expression of EMA.",
   "The tumor is consistently negative for cytokeratin, S100, desmin, CD34, and neuroendocrine markers."
  ],
  "ihc": [],
  "molecular": [
   "The EWSR1-CREB1 fusion is detectable by a variety of molecular methods and is helpful to confirm the diagnosis, although occasional tumors may harbor a different genetic alteration."
  ],
  "reporting": [
   "PPMSs are treated with resection, and about 90% of patients remain free of disease. However, uncommon cases show metastatic spread to the lung, kidney, or brain, and lethal cases have been rarely reported.",
   "No staging system is applicable."
  ],
  "differential": [
   [
    "Extraskeletal myxoid chondrosarcoma",
    "NR4A3 rearrangement rather than EWSR1::CREB1."
   ],
   [
    "Myoepithelial tumors and sarcomas with EWSR1 fusions",
    "Keratin, S100, EMA, and p63 expression support myoepithelial tumors."
   ],
   [
    "Pulmonary hamartoma (myxoid areas)",
    "Hamartoma has several mesenchymal components and entrapped epithelium."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "lam",
  "organ": "oth",
  "name": "Lymphangioleiomyomatosis of the lung",
  "group": "Mesenchymal Tumors",
  "tag": "Low-grade, destructive (PEComa family)",
  "site": "LAM manifests as uniformly distributed cysts throughout the lungs.",
  "clinical": [
   "Most affected patients experience progressive exertional dyspnea and pneumothorax; chylous pleural effusions and hemoptysis are less common findings. Patients with LAM may have renal angiomyolipomas. Associated retroperitoneal lymphadenopathy is common.",
   "LAM is rare, with an incidence of 5 cases per 1 million person-years. This disorder nearly exclusively affects adult women; men with tuberous sclerosis (TS) may also occasionally develop LAM. LAM has a peak incidence among women of reproductive age."
  ],
  "gross": [
   "Thin-walled cysts are seen throughout the lungs."
  ],
  "criteria": [
   "Definition: Pulmonary lymphangioleiomyomatosis (LAM) is a locally destructive mesenchymal neoplasm consisting of abnormal smooth muscle proliferation along lymphatic routes, producing a bilateral interstitial infiltrate that results in cystic transformation of airspaces and respiratory failure.",
   "Most cases are diagnosed clinically without the need for biopsy, via the following:",
   "Characteristic findings on high-resolution CT of uniform diffuse, thin-walled cysts, accompanied by any of the following clinical features: TS, renal angiomyolipoma, chylous pleural effusions, or cystic lymphangioleiomyoma",
   "When these clinical features are absent, elevated serum levels of VEGF-D",
   "When biopsied: Lung cysts with nodules or bundles of cytologically bland myoid spindle cells with granular eosinophilic cytoplasm in the cyst walls",
   "ICD-O coding: 9174/3 Lymphangioleiomyomatosis"
  ],
  "histology": [
   "The lung contains variably sized cysts. Within the cyst walls, there are nodules or a subtle interstitial distribution of spindle cells with fine chromatin, small nucleoli, and granular eosinophilic cytoplasm. The spindle cells may infiltrate the walls of veins.",
   "Interstitial or intra-alveolar hemosiderin-laden macrophages may be seen. LAM in TS patients may be associated with micronodular type II pneumocyte hyperplasia.",
   "By immunohistochemistry, the spindle cells are consistently positive for SMA and HMB45, although the extent of staining for HMB45 may be limited. ER, PR, and melan-A are also often positive, whereas S100 is negative."
  ],
  "ihc": [],
  "molecular": [],
  "reporting": [
   "LAM typically progresses slowly, with increasing cystic destruction and declining lung function that often results in hypoxia requiring supplemental oxygen within 10 years of first symptoms; the 10-year survival rate without transplantation is 85%.",
   "The prognosis of patients with pulmonary LAM correlates with the extent of cysts and/or LAM smooth muscle cell infiltration in surgical lung biopsies. Patients may be treated by transplantation.",
   "The mTOR inhibitor sirolimus stabilizes lung function and results in decreased symptoms and improved quality of life in LAM patients."
  ],
  "differential": [
   [
    "PEComa",
    "LAM is a diffuse cystic disease with perilymphatic spread of LAM cells."
   ],
   [
    "Other cystic lung diseases (Langerhans cell histiocytosis, Birt-Hogg-Dubé syndrome, lymphocytic interstitial pneumonia)",
    "Smooth muscle actin, HMB-45, and estrogen or progesterone receptor positivity in LAM cells."
   ],
   [
    "Micronodular pneumocyte hyperplasia",
    "Occurs with LAM or tuberous sclerosis; nodular pneumocyte proliferation without smooth muscle cells."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "pecoma",
  "organ": "oth",
  "name": "PEComa of the lung",
  "group": "Mesenchymal Tumors",
  "tag": "Benign (rarely malignant)",
  "site": "The tumors usually consist of a solitary, peripheral lung nodule.",
  "clinical": [
   "Most primary lung PEComas are incidental findings in asymptomatic patients.",
   "The PEComa family includes lymphangioleiomyomatosis, angiomyolipoma, diffuse PEComatosis, and tumors of the lung called PEComas that resemble a group of histologically and immunophenotypically similar tumors arising at a variety of extrapulmonary soft tissue and visceral sites.",
   "PEComatous lesions of the lung other than lymphangioleiomyomatosis, such as primary pulmonary PEComas and angiomyolipoma, are rare. Although PEComas are more frequent in females than males overall (M:F ratio: 1:6), primary lung PEComas show a male predilection.",
   "There is a wide age range, with a peak in young to middle-aged adults (mean age: 45 years)."
  ],
  "gross": [
   "Primary pulmonary PEComas are grossly well circumscribed, with a firm fleshy red-tan cut surface. Tumors usually measure 20–30 mm (range: 1–65 mm)."
  ],
  "criteria": [
   "Definition: Perivascular epithelioid cell tumors (PEComas) are neoplasms with perivascular epithelioid-cell differentiation: mesenchymal tumors composed of distinctive cells that are often associated with blood vessel walls and usually express melanocytic and smooth muscle markers.",
   "Epithelioid cells with clear or granular cytoplasm, in sheets or nests, with expression of myoid or melanocytic markers",
   "ICD-O coding: 8714/0 PEComa, benign; 8714/3 PEComa, malignant",
   "Terminology: Not recommended: sugar tumor; clear cell tumor."
  ],
  "histology": [
   "PEComa of lung shows a nested or sheet-like architecture and is composed of uniform round/ovoid cells with abundant clear or granular eosinophilic cytoplasm and distinct cell borders. Within the lung, the growth pattern is often predominantly sheet-like.",
   "Thin-walled sinusoidal vessels are characteristic. The tumor cells typically show an association with blood vessel walls, with tumor cells arranged radially around thin-walled vessels and showing subendothelial growth, consistent with their perivascular nature.",
   "The nuclei are round, with small nucleoli, and usually show at most mild atypia or pleomorphism. Mitotic activity is usually absent or low.",
   "Diffuse PEComatosis shows features overlapping between lymphangioleiomyomatosis and conventional PEComa.",
   "Angiomyolipoma, a member of the PEComa family of tumors, may rarely occur in the lung and is composed of admixed mature fat and thin and thick-walled blood vessels, along with abnormal spindle to epithelioid smooth muscle cells, similar to its renal counterpart.",
   "Malignant PEComa is characterized by mitotic activity, marked atypia, pleomorphism, and necrosis. The lung is a common site of metastasis for malignant PEComas of extrapulmonary sites.",
   "The presence of multiple nodules, marked atypia, and spindled morphology is suggestive of a metastatic rather than primary lung neoplasm."
  ],
  "ihc": [
   "PEComas show myomelanocytic differentiation and therefore typically express melanocytic markers, such as HMB45 (most sensitive), melan-A, and MITF, and muscle markers, such as SMA, desmin, and caldesmon. Some tumors lack expression of muscle markers. About 10% of tumors show focal expression of S100."
  ],
  "molecular": [
   "Approximately 80% of PEComas show TSC2 mutations, and a small subset show TFE3 gene rearrangement."
  ],
  "reporting": [
   "Virtually all primary PEComas of the lung are benign and cured by excision. Diffuse PEComatosis has also been successfully treated with sirolimus.",
   "There is no applicable Union for International Cancer Control (UICC) staging system for PEComa."
  ],
  "differential": [
   [
    "Metastatic carcinoma (renal cell, hepatocellular), melanoma, alveolar soft part sarcoma, smooth muscle tumors, and myoepithelial tumors",
    "PEComas mimic these depending on epithelioid or spindle morphology and atypia; IHC (melanocytic markers plus smooth muscle markers) confirms the diagnosis."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "malt",
  "organ": "oth",
  "name": "MALT lymphoma of the lung",
  "group": "Lymphoid and Histiocytic Proliferations",
  "tag": "Low-grade lymphoma",
  "site": "There is no zonal or lobar predisposition in the lungs.",
  "clinical": [
   "Patients may present asymptomatically with lesions identified incidentally on imaging studies. About 55–67% of patients show nonspecific respiratory symptoms such as cough, dyspnea, or chest pain. Systemic symptoms, such as fever and night sweats, are uncommon.",
   "Serum monoclonal proteins were reported in 43% of patients.",
   "MALT lymphomas represent 70–90% of all primary pulmonary lymphomas but < 0.5% of all primary lung neoplasms. Patients are middle-aged to elderly, with a median age of 68 years at diagnosis. There is a slight female predominance."
  ],
  "gross": [
   "Grossly, pulmonary MALT lymphomas are consolidated masses with a cut surface that is yellow to cream-colored."
  ],
  "criteria": [
   "Definition: Pulmonary extranodal marginal zone lymphoma of mucosa-associated lymphoid tissue (MALT lymphoma) is a low-grade primary extranodal lymphoma recapitulating the morphological features of mucosa-associated lymphoid tissue (MALT).",
   "Destructive infiltrate of small lymphocytes, centrocyte-like cells, monocytoid cells, and/or plasmacytic cells",
   "ICD-O coding: 9699/3 MALT lymphoma",
   "Terminology: Acceptable: bronchus-associated lymphoid tissue (BALT) lymphoma; BALToma; MALToma. Not recommended: pseudolymphoma (obsolete)."
  ],
  "histology": [
   "The lymphomatous infiltrate is heterogeneous, with varying proportions of small lymphocytes, centrocyte-like cells, monocytoid B cells, occasional large transformed cells, and plasma cells. The infiltrate surrounds and, in some cases, colonizes reactive germinal centers.",
   "At the periphery of the lesion, the neoplastic cells track bronchovascular bundles, but the center of the lesion often shows alveolar destruction. Lymphoepithelial lesions are common. Airways are frequently spared, correlating with the air bronchograms observed on imaging studies.",
   "Necrosis is rare and its presence should raise concern for transformation to diffuse large B-cell lymphoma. Amyloidosis, light chain deposition disease, and/or crystal-storing histiocytosis may coexist with MALT lymphoma."
  ],
  "ihc": [
   "The neoplastic B cells express CD20 and CD79a. Flow cytometric studies may show monotypic B cells, although these may in some cases be masked by benign germinal center cells or other background polytypic B cells. The B cells are negative for CD10, BCL6, and other germinal center markers.",
   "Aberrant CD43 expression has been reported in 30–80% of cases. Rare cases may express CD5. Follicular dendritic cell markers (CD21, CD35) highlight dendritic cell meshworks, which may be disrupted and colonized by the neoplastic cells. The Ki-67 index is typically low (< 20%).",
   "Kappa and lambda stains reveal clonal plasma cells or plasmacytoid cells in a subset of cases. Keratin stains may be useful to identify lymphoepithelial lesions."
  ],
  "molecular": [
   "Detection of clonal IG gene arrangements and/or MALT1-associated translocations is useful for diagnosis in problematic cases."
  ],
  "reporting": [
   "Patients with low-stage disease have achieved prolonged remission with localized therapy, usually surgical resection. The 5-year and 10-year overall survival rates are reported at 68–90% and 53–72%, respectively.",
   "Overall survival is not significantly different between patients presenting at different stages.",
   "The American Joint Committee on Cancer (AJCC) staging manual (eighth edition) has adopted the Lugano modification of the Ann Arbor system for the staging of non-Hodgkin lymphomas."
  ],
  "differential": [
   [
    "Reactive lymphoid proliferations (nodular lymphoid hyperplasia, lymphocytic interstitial pneumonia)",
    "Aberrant CD43 on B cells, plasma cells with light chain restriction, and clonality testing (flow or molecular) help, but each is present in only a subset."
   ],
   [
    "Other small B-cell lymphomas (follicular, mantle cell, lymphoplasmacytic)",
    "Use immunophenotype (cyclin D1, CD10, BCL6) and molecular studies."
   ],
   [
    "Diffuse large B-cell lymphoma",
    "Large cell sheets suggest transformation."
   ]
  ],
  "pitfalls": [
   "Light chain restriction and CD43 coexpression are present in only some cases; use clonality testing."
  ]
 },
 {
  "id": "dlbcl",
  "organ": "oth",
  "name": "Pulmonary diffuse large B-cell lymphoma",
  "group": "Lymphoid and Histiocytic Proliferations",
  "tag": "Aggressive lymphoma",
  "site": "Primary pulmonary DLBCL can involve any lobe but is characteristically located peripherally.",
  "clinical": [
   "Patients are usually symptomatic and present with cough or dyspnea, or rarely with hemoptysis and systemic B symptoms, which include fever, night sweats, and weight loss.",
   "Primary pulmonary DLBCL, although rare, is the second most common type of primary pulmonary lymphoma, accounting for about 5–20% of cases. The mean age of presentation is 60 years (range: 38–70 years). There is no sex predisposition."
  ],
  "gross": [
   "Nodules are usually well-circumscribed, cream-colored, and typically solid, but they may show areas of hemorrhage, central necrosis, and cavitation."
  ],
  "criteria": [
   "Definition: Primary pulmonary diffuse large B-cell lymphoma (DLBCL) is a non-Hodgkin lymphoma composed of a diffuse proliferation of large B cells with centroblastic or immunoblastic morphology, confined to the lung with or without hilar lymph node involvement at presentation or during the subsequent 3 months.",
   "Large lymphoid cells (tumor cells 2–4 times the size of normal lymphocytes) resembling centroblasts or immunoblasts",
   "Diffuse infiltration with destruction of lung parenchyma: Immunophenotyping to confirm B-cell lineage (e.g. CD20, PAX5, CD79a)",
   "Immunophenotype or gene expression profiling to determine germinal-center B-cell or activated B-cell subtype",
   "ICD-O coding: 9680/3 Diffuse large B-cell lymphoma, NOS",
   "Terminology: Acceptable: diffuse large B-cell non-Hodgkin lymphoma. Not recommended: high-grade mucosa-associated lymphoid tissue lymphoma."
  ],
  "histology": [
   "Endobronchial ultrasound–guided transbronchial needle aspiration and percutaneous CT-guided or bronchoscopic biopsy may be sufficient to make a diagnosis in a solid lesion; however, a surgical biopsy may be required. Morphologically, primary pulmonary DLBCL is similar to DLBCL in other sites.",
   "The tumor comprises diffuse sheets of large cells that destroy and replace the normal lung parenchyma. The large cells resemble centroblasts and/or immunoblasts and are 2–4 times the size of normal lymphocytes.",
   "The immunophenotype is that of a B cell, with expression of pan–B cell markers (CD20, CD79a). There is variable staining for CD10, BCL6, IRF4 (MUM1), BCL2, and MYC, which is performed to aid in prognostication.",
   "Subclassification into germinal-center B-cell and activated B-cell subtypes should be accomplished through the use of gene expression profiling or immunohistochemical algorithms. The presence of EBV should be investigated using in situ hybridization for EBV-encoded small RNA (EBER).",
   "The differential diagnoses include undifferentiated carcinoma, anaplastic large cell lymphoma, primary mediastinal large B-cell lymphoma, and rarely germ cell tumors. The most difficult differential diagnosis is between EBV-positive DLBCL-NOS and pulmonary lymphomatoid granulomatosis.",
   "The latter shows more reactive T cells, marked angiocentricity, and a greater variability in the number of EBV-positive cells."
  ],
  "ihc": [],
  "molecular": [
   "IG genes are clonally rearranged. Little is known about other genetic abnormalities in primary pulmonary DLBCL; however, a molecular classification for DLBCL, in general, has been proposed."
  ],
  "reporting": [
   "Patients are usually treated with combined immunotherapy and chemotherapy. Surgical resection can be performed in cases with localized tumors. An enhanced International Prognostic Index (IPI) is widely applied as a prognostic guide.",
   "DLBCL in extranodal sites generally has a poorer prognosis than nodal-based disease.",
   "The stage of the disease is determined using the Lugano classification, a modification of the Ann Arbor staging system."
  ],
  "differential": [
   [
    "Lymphomatoid granulomatosis (grade 3)",
    "Angiocentric polymorphous infiltrate with EBV-positive B cells among many reactive T cells; no well-formed granulomas."
   ],
   [
    "Intravascular large B-cell lymphoma",
    "Lymphoma cells confined to vessel lumina."
   ],
   [
    "Undifferentiated carcinoma",
    "Keratin positive; CD20 negative."
   ],
   [
    "Marginal zone lymphoma with large cell transformation",
    "Associated low-grade component."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "lyg",
  "organ": "oth",
  "name": "Lymphomatoid granulomatosis of the lung",
  "group": "Lymphoid and Histiocytic Proliferations",
  "tag": "EBV-associated lymphoproliferative disease",
  "site": "Lymphomatoid granulomatosis involves the lung in all cases.",
  "clinical": [
   "Presenting symptoms are variable (i.e. cough, dyspnea, and/or chest pain) and may be accompanied by constitutional symptoms. Only one third to two thirds of patients present with overt respiratory symptoms; the rest are identified incidentally by imaging.",
   "Other symptoms are related to the site of involvement, such as CNS or skin.",
   "The disease appears to be more common in North American than in Asian populations. The incidence also appears to be higher in patients with immunodeficiencies, but because the disease is rare, reliable data are not available.",
   "The median age is in the fourth to sixth decade of life, with 2:1 male predominance."
  ],
  "gross": [
   "The lung shows single or multiple nodules of variable sizes, with or without central necrosis. The nodules are often multiple and bilateral in distribution."
  ],
  "criteria": [
   "Definition: Lymphomatoid granulomatosis is characterized by an angiocentric/angiodestructive polymorphous lymphoid infiltrate composed of EBV-positive B cells admixed with a large number of reactive T cells.",
   "Polymorphous lymphoid infiltrate with striking angiocentricity",
   "Transmural involvement of small to medium-sized arteries by small T lymphocytes",
   "Presence of variable numbers of large B cells positive for EBV by in situ hybridization",
   "ICD-O coding: 9766/1 Lymphomatoid granulomatosis, NOS",
   "Terminology: Not recommended: angiocentric immunoproliferative lesion (obsolete)."
  ],
  "histology": [
   "Lymphomatoid granulomatosis is characterized by nodules containing a polymorphous lymphoid infiltrate with an angiocentric distribution. The majority of the cells are small T cells admixed with a variable number of histiocytes, plasma cells, and immunoblasts.",
   "Central necrosis is often (although variably) present. The EBV-positive cells vary in size and may show cytological atypia. They may have an appearance of immunoblasts but can rarely resemble Reed–Sternberg cells with multinucleated forms.",
   "Despite the name of the lesion, well-formed granulomas are absent. The inflammatory infiltrate affecting the vessels is rich in T cells.",
   "Lymphomatoid granulomatosis is graded by comparing the proportion of EBV-positive B cells and their degree of cytological atypia to the background population of reactive T cells.",
   "Three grades are recognized, offering guidance to therapy, notwithstanding issues with reproducibility of the grading system. Grade 1 lesions are composed of a polymorphous lymphoid infiltrate without significant atypia; necrosis may be absent or focal. Large EBV-positive lymphoid cells are rare.",
   "In grade 2 lesions, large EBV-positive cells are typically present (40–400/mm²; 5–50/HPF of 0.12 mm²); necrosis is more common. Grade 3 lesions are characterized by a greater number of EBV-positive cells (> 400/mm²; > 50/HPF of 0.12 mm²); necrosis is common and often extensive.",
   "The large atypical cells may occur in clusters. However, if there is a uniform population of large atypical cells beyond the acceptable morphological spectrum of lymphomatoid granulomatosis, a diagnosis of EBV-positive large B-cell lymphoma is more appropriate."
  ],
  "ihc": [
   "The large atypical cells are positive for CD20 and EBV by in situ hybridization using EBV-encoded small RNA (EBER) probes. A subset of these positive cells may also stain for EBV LMP1. The cells may be variably positive for CD30 and are negative for CD15.",
   "Staining for kappa and lambda light chains is of limited utility, although rare cases may show light chain restriction in the plasma cells. The majority of lymphoid cells in the background are CD3+ T cells, with CD4+ cells outnumbering CD8+ cells."
  ],
  "molecular": [
   "Clonal IG gene rearrangements may be identified in most grade 2 and grade 3 lesions. Different clonal rearrangements may be identified in different lesions or from different sites of involvement.",
   "B-cell clonality may not be detected in grade 1 lesions, most likely due to the paucity of EBV-positive cells. Clonal TR gene rearrangements are usually not present, although restricted patterns may be observed."
  ],
  "reporting": [
   "The prognosis of lymphomatoid granulomatosis is variable. As many as 63% of patients die, with a median overall survival of 14 months. However, as many as 30% undergo spontaneous remission without treatment.",
   "Cause of death is related to extensive lung involvement or destruction of other involved organs.",
   "No staging system applies."
  ],
  "differential": [
   [
    "Granulomatosis with polyangiitis",
    "Vasculitis with geographic necrosis and neutrophilic microabscesses; lacks EBV-positive atypical B cells."
   ],
   [
    "EBV-positive diffuse large B-cell lymphoma",
    "Grade 3 lymphomatoid granulomatosis is graded by the proportion of EBV-positive B cells and their atypia relative to the reactive T-cell background; separate from DLBCL by clinical and histologic context."
   ],
   [
    "Extranodal NK/T-cell lymphoma",
    "Cytotoxic phenotype with EBV in T/NK cells."
   ],
   [
    "Fungal and mycobacterial infection",
    "Special stains and cultures."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "ivlbcl",
  "organ": "oth",
  "name": "Intravascular large B-cell lymphoma of the lung",
  "group": "Lymphoid and Histiocytic Proliferations",
  "tag": "Aggressive lymphoma",
  "site": "IVLBCL involving the lungs generally represents part of systemic disease.",
  "clinical": [
   "IVLBCL is a systemic disorder and thus may show various symptoms according to the involved organs. Hemophagocytic syndrome is observed predominantly in Asian populations (hemophagocytic subtype).",
   "IVLBCL may cause pulmonary hypertension, hypoxemia, and pulmonary embolism. A random skin biopsy and transbronchial lung biopsy are useful to make the diagnosis.",
   "IVLBCL occurs in adults, without sex predisposition."
  ],
  "gross": [
   "Not distinctive; see histology."
  ],
  "criteria": [
   "Definition: Intravascular large B-cell lymphoma (IVLBCL) is an aggressive extranodal non-Hodgkin lymphoma, characterized by the presence of large neoplastic B cells within, if not exclusive to, different-sized vessels, particularly capillaries.",
   "Large lymphoid cells resembling centroblasts or immunoblasts in blood vessels, especially capillaries",
   "Mature B-cell markers (e.g. CD20, CD79a, PAX5) are positive",
   "ICD-O coding: 9712/3 Intravascular large B-cell lymphoma",
   "Terminology: Not recommended (all obsolete): malignant angioendotheliomatosis; neoplastic angioendotheliomatosis; angiotropic lymphoma; intravascular lymphomatosis; angioendotheliotropic lymphoma."
  ],
  "histology": [
   "Large lymphoid cells with vesicular nuclei and often showing mitotic figures are observed within small vessels, especially capillaries, sometimes showing minimal extravasation. Rarely, the lymphoid cells can be anaplastic.",
   "Mature B-cell markers are expressed, often with CD5 and PDL1 (CD274) expression (20–40%). Most cases have a non–germinal-center B-cell immunophenotype, but approximately 13% are CD10-positive."
  ],
  "ihc": [],
  "molecular": [],
  "reporting": [
   "IVLBCL is an aggressive lymphoma. The poor prognosis is often caused by delayed diagnosis. Cases with disease limited to the skin (cutaneous form) have a better outcome. Chemotherapy with rituximab has improved the outcomes, with a 3-year overall survival rate of 60–81%.",
   "Staging is according to the Lugano modification of the Ann Arbor staging system."
  ],
  "differential": [
   [
    "Pulmonary thromboembolism, septic emboli, and vasculitis",
    "Large atypical CD20-positive cells confined within capillary lumina."
   ],
   [
    "Metastatic carcinoma in vessels",
    "Keratin positive."
   ],
   [
    "Other lymphomas with intravascular involvement",
    "Immunophenotype determines type."
   ]
  ],
  "pitfalls": []
 },
 {
  "id": "plch",
  "organ": "oth",
  "name": "Pulmonary Langerhans cell histiocytosis",
  "group": "Lymphoid and Histiocytic Proliferations",
  "tag": "Clonal histiocytic neoplasm",
  "site": "PLCH mainly involves the upper and middle lung fields, with relative sparing of the lung bases.",
  "clinical": [
   "PLCH in adults usually occurs in one of three clinical settings: (1) respiratory symptoms (cough and dyspnea), in about two thirds of patients, with or without constitutional symptoms (fever, malaise, sweats, and weight loss, seen in 15–20% of patients); (2) acute presentation with spontaneous pneumothorax, in 15–20% of cases, which can be bilateral or recurrent; or (3) as an incidental finding on routine chest X-ray, in 5–25% of cases.",
   "Hemoptysis is rare but should raise the possibility of complications or alternative diagnosis (e.g. infection and cancer).",
   "Approximately 15% of adults with PLCH have extrapulmonary involvement, including bone involvement, hypothalamic–pituitary axis involvement causing diabetes insipidus, and rarely skin disease.",
   "The systemic form of Langerhans cell histiocytosis (LCH) may have secondary lung involvement.",
   "Pulmonary function abnormalities vary according to the extent of cystic involvement and disease duration. Reduction of diffusing capacity of the lung for carbon monoxide (DLCO) is observed in 80–90% of cases.",
   "Obstructive ventilatory defects are more common than restrictive patterns, and mixed restrictive and obstructive patterns may be seen.",
   "The severity of airflow limitation on lung function testing correlates with the extent of cystic lesions on high-resolution CT.",
   "PLCH is uncommon and estimated as the cause of 3–5% of all adult diffuse lung disease. However, the prevalence of PLCH may be higher, given that it may be asymptomatic, may undergo spontaneous remission, or may be difficult to identify in very advanced forms.",
   "PLCH occurs predominantly in young smokers or ex-smokers, with a peak incidence between the ages of 20 and 40 years and equal frequency in men and women."
  ],
  "gross": [
   "The lungs may appear cystic, with variable numbers of solid nodules or fibrotic scars depending on the activity and severity of disease."
  ],
  "criteria": [
   "Definition: Pulmonary Langerhans cell histiocytosis (PLCH) is a proliferative, usually clonal, disorder of Langerhans cells, with associated interstitial changes in the lung tissue, manifesting as a variable combination of cellular, cystic, and fibrotic lesions.",
   "Langerhans cell aggregates, usually in a centriacinar distribution",
   "Immunohistochemical confirmation of Langerhans cells (e.g. CD1a, langerin)",
   "Background of smoking-related changes: Assessment of BRAF mutation status if targeted therapy contemplated",
   "ICD-O coding: 9751/1 Langerhans cell histiocytosis",
   "Terminology: Not recommended: pulmonary eosinophilic granuloma; pulmonary Langerhans cell granulomatosis; pulmonary histiocytosis X (obsolete)."
  ],
  "histology": [
   "The histological hallmark of PLCH is accumulation of Langerhans cells forming loose aggregates. The Langerhans cells have convoluted nuclei and pale, lightly eosinophilic cytoplasm. The cellular lesions are mainly present along the bronchioles and alveolar ducts.",
   "The aggregates of Langerhans cells may rarely be in the alveolar spaces. Variable numbers of lymphocytes, monocytes/macrophages, and eosinophils are admixed in the cellular lesions. As the lesions enlarge, rounded or stellate nodules develop and the bronchiolocentricity becomes less apparent.",
   "The nodules tend to progress from cellular lesions with abundant Langerhans cells to more-fibrotic (often stellate) scars with sparse to absent Langerhans cells at the end stage.",
   "Thus, the diagnosis of healed PLCH may be based on the presence of stellate centrilobular scarring in the appropriate clinical and radiological setting. Cystic changes are prominent in late stages of the disease.",
   "Background lung tissue usually shows concomitant features of smoking, including emphysema, respiratory bronchiolitis, smoking-related interstitial fibrosis, and even desquamative interstitial pneumonia in some cases."
  ],
  "ihc": [
   "Langerhans cells are positive for S100, CD1a, and langerin. Cellular PLCH shows numerous Langerhans cells, but burnt-out or healed PLCH may not show any identifiable Langerhans cells even on immunohistochemical stains.",
   "BRAF p.V600E immunohistochemical stain correlates well with the mutation status of BRAF in both PLCH and systemic LCH cases."
  ],
  "molecular": [
   "BRAF p.V600E immunohistochemical stain correlates well with the mutation status of this gene."
  ],
  "reporting": [
   "The natural history of PLCH is unpredictable. Some cases may remit or stabilize after smoking cessation. However, approximately 15% of patients develop progressive disease, often associated with airflow limitation and pulmonary vascular dysfunction.",
   "Predictors of shorter survival include older age, lower forced expiratory volume in 1 second (FEV1), higher residual volume, lower ratio of FEV1 to forced vital capacity (FVC), and reduced DLCO. Development of pulmonary hypertension is also associated with higher mortality.",
   "For treatment of PLCH, smoking cessation is essential, and a prospective multicenter study showed its effectiveness. Pharmaceutical treatment with corticosteroid or chemotherapeutic agents can be considered for patients with severe or progressive disease despite smoking cessation.",
   "Clinical trials with BRAF inhibitors have shown efficacy in systemic LCH with mutant BRAF, but the role of BRAF inhibitors in PLCH, if any, remains to be defined because the main morbidities in PLCH are due to complications of the disease rather than Langerhans cell proliferation (which tends to abate with disease course).",
   "There is no staging system for LCH."
  ],
  "differential": [
   [
    "Reactive Langerhans cell aggregates in smokers and other interstitial lung diseases",
    "PLCH forms stellate peribronchiolar nodules of CD1a- and langerin-positive cells with eosinophils."
   ],
   [
    "Erdheim-Chester disease",
    "Foamy CD68- and CD163-positive histiocytes; CD1a and langerin negative."
   ],
   [
    "Sarcoidosis",
    "Well-formed nonnecrotizing granulomas along lymphatic routes."
   ]
  ],
  "pitfalls": [
   "Langerhans cells in smokers can be reactive; require nodular or cystic disease and compatible imaging."
  ],
  "figs": [
   "plch"
  ]
 },
 {
  "id": "ecd",
  "organ": "oth",
  "name": "Pulmonary Erdheim-Chester disease",
  "group": "Lymphoid and Histiocytic Proliferations",
  "tag": "Histiocytic neoplasm",
  "site": "ECD can affect virtually any organ system, including lung and pleura.",
  "clinical": [
   "Patients mostly present with non-respiratory symptoms. Lung involvement may be asymptomatic or may cause cough and/or progressive dyspnea. Pleural effusion and/or mediastinal infiltration is also common.",
   "Pulmonary function studies can show a restrictive pattern or may be normal. ECD can rarely be associated with Langerhans cell histiocytosis and Rosai–Dorfman disease, as well as autoimmune diseases. Myeloid neoplasms can be present in as many as 10% of cases.",
   "ECD is a rare disease. The age range is 15–80 years, with a male predominance (~70%). ECD is extremely rare in children, in whom it is generally associated with Langerhans cell histiocytosis."
  ],
  "gross": [
   "The lung is firm, with pleural and interlobular septa often visible due to thickening."
  ],
  "criteria": [
   "Definition: Erdheim–Chester disease (ECD) is a systemic histiocytic neoplasm characterized by multiorgan accumulation of mature histiocytes in a background of fibrosis.",
   "ICD-O coding: 9749/3 Erdheim–Chester disease",
   "Terminology: Not recommended: lipogranulomatosis; lipoid granulomatosis; lipid (cholesterol) granulomatosis; polyostotic sclerosing histiocytosis"
  ],
  "histology": [
   "Lung involvement has a characteristic lymphangitic distribution, along with involvement of the visceral pleura, interlobular septa, and perivascular interstitium as well as lesser involvement of the peribronchiolar areas. The disease typically spares perialveolar spaces.",
   "The lesional histiocytes have foamy and/or eosinophilic cytoplasm, but they can be sparse and may have a distorted shape due to marked fibrosis admixed with chronic inflammatory cells. Eosinophils are rare to absent. Touton giant cells can be seen occasionally."
  ],
  "ihc": [
   "The lesional cells are positive for histiocytic markers (CD163, CD68, CD14, CD4, and factor XIIIa) and negative for CD1a and CD207 (langerin). S100 is variably positive.",
   "Immunostaining with BRAF p.V600E antibody (VE1) is not an optimal method to demonstrate BRAF p.V600E mutation in Erdheim–Chester disease."
  ],
  "molecular": [
   "Demonstration of a corroborating genomic alteration may aid in diagnosis and treatment."
  ],
  "reporting": [
   "Most patients require systemic therapy. Traditionally, drugs such as peginterferon and cladribine have been used as initial treatments. However, in recent years, BRAF mutations have been recognized and tyrosine kinase inhibitors are used more frequently.",
   "Recent studies reported a 43–100% response rate and almost no disease progression with the use of BRAF and/or MEK inhibitors. Prognosis depends on site and extent of the involvement. CNS involvement and multisystemic disease are poor prognostic factors.",
   "Lung involvement is not an independent poor prognostic factor in recent case series."
  ],
  "differential": [
   [
    "Pulmonary Langerhans cell histiocytosis",
    "CD1a and langerin positive with nuclear grooves; ECD is negative for these."
   ],
   [
    "Rosai-Dorfman disease",
    "S100-positive histiocytes with emperipolesis."
   ],
   [
    "Lipoid pneumonia and xanthogranulomatous inflammation",
    "Reactive; no clonal BRAF alteration, no systemic involvement."
   ]
  ],
  "pitfalls": []
 }
];
