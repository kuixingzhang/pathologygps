export type OrganId = "colorectum" | "appendix" | "anal-canal";
export type Group = "Benign / Precursor" | "Malignant" | "Tumor-like";

export type Entity = {
  id: string;
  organ: OrganId;
  name: string;
  group: Group;
  tag: string;
  site: string;
  clinical: string[];
  criteria: string[];
  histology: string[];
  ihc: string[];
  molecular: string[];
  staging: string[];
  differential: [string, string][];
  pitfalls: string[];
};

export type Pattern = {
  id: string;
  name: string;
  threshold: string;
  freq: string;
  grade: string;
  look: string[];
  ancillary: string[];
  behavior: string[];
  mimic: string;
};

export const organs: { id: OrganId; n: number; label: string; sub: string }[] = [
  {
    id: "colorectum",
    n: 1,
    label: "Colon and Rectum",
    sub: "Serrated and adenomatous precursors, IBD dysplasia, carcinoma and its histologic patterns",
  },
  {
    id: "appendix",
    n: 2,
    label: "Appendix",
    sub: "Serrated lesions, mucinous neoplasms, adenocarcinoma, goblet cell adenocarcinoma",
  },
  {
    id: "anal-canal",
    n: 3,
    label: "Anal Canal",
    sub: "HPV-related SIL, squamous carcinoma, adenocarcinoma, tumor-like lesions",
  },
];

/* ------------------------------------------------------------------ */
/* At a glance                                                          */
/* ------------------------------------------------------------------ */

export const glance: Record<OrganId, string[]> = {
  colorectum: [
    "Two main precursor routes: adenoma → carcinoma (APC, ~84% of CRC, microsatellite-stable) and serrated (BRAF, CIMP, MLH1 methylation → MSI). About 13% are hypermutated (MSI) and about 3% ultramutated (POLE).",
    "Serrated lesions: hyperplastic polyp (no basal distortion) vs sessile serrated lesion (one distorted serrated crypt is enough) vs traditional serrated adenoma (slit-like serration, eosinophilic cells, ectopic crypts).",
    ">95% of carcinomas are adenocarcinoma. Look for cribriform glands, luminal \"dirty\" necrosis, and desmoplasia.",
    "Histologic patterns have thresholds: mucinous and signet-ring >50%, medullary >50% solid, micropapillary ≥5%, adenoma-like >50% of invasion.",
    "Grade by gland formation only (two tiers). High-grade = a focus of ≥0.196 mm² without glands. Cribriform = glandular. No grade after neoadjuvant therapy.",
    "Report budding, poorly differentiated clusters, LVI, EMVI, PNI, margins (CRM ≤1 mm = positive), deposits, and nodes. Test MMR/MSI in every CRC; RAS and BRAF in advanced disease.",
    "CAP/AJCC 8 essentials with images (pT4a, venous invasion, tumor deposits, budding, ITC, regression grade), MMR IHC interpretation, HER2 criteria, and IBD dysplasia grading are in panels after the entity cards.",
  ],
  appendix: [
    "Mucinous lesions form a ladder: mucinous adenoma (intact muscularis mucosae) → LAMN → HAMN (≥10% high-grade cells) → mucinous adenocarcinoma (destructive invasion).",
    "LAMN/HAMN: pushing or diverticulum-like growth, loss of lamina propria, mural fibrosis or mucin, and/or extra-appendiceal mucin. No infiltrative invasion.",
    "Submit the entire appendix for any mucinous lesion. Do not spread luminal mucin onto the serosa.",
    "Serrated lesions: do not diagnose on circumferential post-inflammatory hyperplasia (goblet-rich, Paneth cells, lamina propria).",
    "Goblet cell adenocarcinoma: amphicrine-like, goblet-like and neuroendocrine/Paneth-like cells admixed. Three-tier grade by proportion; staged as adenocarcinoma.",
    "Peritoneal mucin: record acellular (pM1a) vs cellular (pM1b); grade drives outcome.",
    "LAMN, HAMN, and appendiceal serrated lesions are compared feature by feature in the histology table below; benign mimics include ruptured diverticulum and endometriosis with intestinal metaplasia.",
  ],
  "anal-canal": [
    "Anatomy decides the diagnosis: columnar (upper), transitional (transformation zone, HPV-susceptible), nonkeratinizing squamous (lower). Dentate line separates lymph drainage.",
    "Use two-tier LAST terminology: LSIL (lower third, koilocytes) vs HSIL (≥ two thirds). HSIL = block-type p16.",
    "HPV-independent precursors exist: differentiated intraepithelial neoplasia (TP53-mutant, basal atypia) and verruciform acanthotic type.",
    "Squamous cell carcinoma: ~90% HPV-associated (HPV16). Basaloid pattern is common; subtyping and grading have no proven clinical value. \"Cloacogenic\" is obsolete.",
    "Adenocarcinoma: mucosal (intestinal or transitional) vs extramucosal (anal gland, fistula-associated, perianal). Exclude rectal origin.",
    "Tumor-like lesions (hemorrhoid, fibroepithelial polyp, inflammatory cloacogenic polyp, ectopia) can mimic condyloma or neoplasia.",
  ],
};

export const rulesHeader = ["Topic", "Colon and rectum", "Appendix", "Anal canal"];
export const rules: string[][] = [
  [
    "Key threshold",
    "Mucinous and signet-ring >50%; medullary >50% solid; micropapillary ≥5%; adenoma-like >50% pushing. High-grade focus ≥0.196 mm².",
    "HAMN: ≥10% high-grade cells. Mucinous adenocarcinoma: >50% mucin. Signet-ring: >50% cells (G3 if ≥10% in mucinous).",
    "HSIL: marked atypia in ≥ two thirds of thickness. Giant condyloma vs invasive SCC: invasion decides.",
  ],
  [
    "Grading",
    "Two-tier by gland formation. Medullary, SCC, undifferentiated, mesenchymal: not applicable. Not applicable after neoadjuvant therapy.",
    "Mucinous adenocarcinoma = grade 2; grade 3 with ≥10% signet-ring cells. Non-mucinous: two-tier. Goblet cell adenocarcinoma: three-tier.",
    "No convincing role for grading anal SCC.",
  ],
  [
    "Staging notes",
    "pT1 sub-staging (sm1–3, Haggitt, or depth in mm). pN1 = 1–3 nodes, pN2 = ≥4. Tumor deposits. M1c = peritoneum.",
    "LAMN confined to submucosa/muscularis propria = pTis; subserosa pT3; serosa pT4a. HAMN staged as adenocarcinoma. M1a acellular, M1b cellular peritoneal disease.",
    "HSIL = Tis. SCC staged by UICC TNM (also for anal margin and perianal tumors within 50 mm). Adenocarcinoma: TNM sizing not validated; depth may work better.",
  ],
  [
    "Biomarkers",
    "MMR/MSI (all), RAS (codons 12, 13, 59, 61, 117, 146), BRAF V600E, HER2, NTRK, POLE.",
    "MMR/MSI (rarely deficient). KRAS, GNAS, TP53 have prognostic value.",
    "p16 (block-type), high-risk HPV ISH/PCR, p53 for HPV-independent lesions. PD-L1 in ~50% of SCC.",
  ],
  [
    "Pseudo-invasion trap",
    "Epithelial misplacement in adenoma; mucosal herniation in SSL; acellular mucin after treatment.",
    "Post-inflammatory hyperplasia, diverticular disease, interval appendectomy (mucin with benign epithelium).",
    "Pseudoepitheliomatous hyperplasia; mimics colonizing surface (pagetoid).",
  ],
  [
    "Specimen handling",
    "Orientation with crypt bases for serrated lesions. Rectum: assess CRM and plane of surgery.",
    "Submit entire appendix for mucinous lesions. Sample base, tip, fibrotic or perforated areas.",
    "Sample whole condyloma (LSIL and HSIL coexist). Do not diagnose verrucous carcinoma on a small biopsy.",
  ],
];

/* ------------------------------------------------------------------ */
/* Colorectal panels                                                    */
/* ------------------------------------------------------------------ */

export const crcLocation = [
  "Right (cecum, ascending, transverse): more common in women, Black patients, age >60; worse outcome; more complications.",
  "Left (splenic flexure to sigmoid): most CRCs, but proportion falling with screening.",
  "Rectum: neoadjuvant radiation or chemoradiation; CRM and plane of surgery matter.",
  "Young-onset (<50 years) increase is mainly distal.",
  "Epidemiology: third most common cancer; second in mortality; 1.9 million new cases in 2022.",
];

export const crcMolecular: [string, string][] = [
  ["Non-hypermutated (~84%)", "MSS, chromosomal instability: APC ~80%, TP53 ~60%, KRAS ~45%"],
  ["Hypermutated (~13%)", "MSI from MMR loss (MLH1 methylation, CIMP, BRAF) or Lynch (3–4%)"],
  ["Ultramutated (~3%)", "POLE (rarely POLD1) proofreading mutation"],
  ["Serrated pathway (~10%)", "BRAF, CIMP; MLH1 methylation → MSI"],
  ["CMS (transcriptomic)", "CMS1 MSI-immune 14%; CMS2 canonical 37%; CMS3 metabolic 13%; CMS4 mesenchymal 23%"],
  ["Routine predictive tests", "MMR/MSI, RAS, BRAF; HER2 and NTRK in selected advanced disease"],
];

export const crcGrading = [
  "Grade by gland formation, not cytology. Two tiers: low-grade (well to moderately differentiated) vs high-grade (poorly differentiated).",
  "Use the least differentiated component. High-grade = at least one focus lacking glands, ≥0.196 mm² (about one 40× field).",
  "Do not grade the invasive front; report budding and poorly differentiated clusters separately.",
  "Cribriform architecture is glandular differentiation, not high-grade.",
  "Automatically high-grade: signet-ring, micropapillary, adenosquamous. Automatically low-grade: pure adenoma-like, low-grade tubuloglandular.",
  "Not applicable: medullary, squamous, undifferentiated, mesenchymal, and any treated tumor.",
];

export const crcFeatures: [string, string][] = [
  ["Tumor budding", "Single cells or clusters ≤4 cells at the invasive front; 3-tier hotspot score on H&E; poor outcome, including pT1; predicts poor response to neoadjuvant therapy"],
  ["Poorly differentiated clusters", "≥5 cells without gland formation; adverse; a continuum with budding"],
  ["Growth pattern", "Infiltrative (budding, clusters) vs pushing; pushing = better outcome, lower stage"],
  ["Lymphatic invasion", "Risk factor for nodal metastasis in pT1/pT2; D2-40 helps"],
  ["Vascular invasion", "Intramural (IMVI) vs extramural (EMVI); EMVI worse. Orphan artery sign, protruding tongue sign; elastin stain helps"],
  ["Perineural invasion", "~20%; more in rectal, higher stage; local and distant recurrence"],
  ["Immune response", "Intratumoral lymphocytes and Crohn-like reaction = better outcome; CD3/CD8 at invasive front is prognostic"],
  ["Margins", "CRM positive if tumor ≤1 mm (primary tumor, deposits; not a positive node). Deep margin matters in local excision; assess surgical plane (mesorectal or mesocolic)"],
];

export const crcPredictive: [string, string][] = [
  ["MMR / MSI", "Reflex testing in all CRC. Good prognosis, less 5-FU benefit; checkpoint inhibitors (3–4% of stage IV). Lynch screening"],
  ["RAS (KRAS/NRAS)", "~50% mutated: no anti-EGFR antibody"],
  ["BRAF V600E", "Adverse prognosis; no anti-EGFR benefit; in MLH1-lost tumor suggests sporadic (not Lynch)"],
  ["HER2 (ERBB2)", "IHC/ISH, usually stage IV; anti-HER2 therapy"],
  ["NTRK fusion", "0.15–0.3% overall; ~5% of MSI, BRAF-wildtype; TRK inhibitors"],
  ["POLE / POLD1", "Rare ultramutated subset; context-dependent"],
  ["PIK3CA", "10–20%; may predict poorer outcome in RAS-wildtype; aspirin benefit"],
];

export const serratedCompare = {
  head: ["Feature", "Hyperplastic polyp", "Sessile serrated lesion", "Traditional serrated adenoma"],
  rows: [
    ["Crypt bases", "Preserved; no basal dilation", "Dilated, horizontal, L- or T-shaped", "Slit-like serration; ectopic crypts"],
    ["Cytology", "Mature, bland", "Non-dysplastic; dysplasia may arise", "Eosinophilic cytoplasm, pencillate nuclei"],
    ["Key clue", "Superficial serration", "One unequivocally distorted serrated crypt", "Villous growth with TSA cytology"],
    ["Molecular", "MVHP: BRAF; GCHP: KRAS", "BRAF, CIMP, MLH1 methylation", "BRAF (CIMP, RNF43) or KRAS (RSPO fusions)"],
  ],
};

export const crcChecklist = [
  "Site, polyp size, multiplicity, endoscopic morphology; colitis-affected mucosa or not.",
  "Serrated lesions: well-oriented sections with crypt bases; deeper levels if needed.",
  "IBD: document visibility, grade, extent, inflammation; use \"indefinite\" when reactive change cannot be excluded.",
  "Carcinoma: type, grade, depth, LVI, EMVI, PNI, budding, poorly differentiated clusters, deposits, margins, nodes.",
  "Rectum: CRM, plane of surgery, regression after neoadjuvant therapy (acellular mucin is not tumor).",
  "pT1: submucosal depth (sm1–3, Haggitt, or mm), grade, lymphatic invasion, budding.",
  "MMR IHC/MSI in all cases; RAS/BRAF when treatment decisions require.",
];

/* ------------------------------------------------------------------ */
/* Appendix and anal panels                                             */
/* ------------------------------------------------------------------ */

export const appxLadder = {
  head: ["Feature", "Mucinous adenoma", "LAMN / HAMN", "Mucinous adenocarcinoma"],
  rows: [
    ["Muscularis mucosae", "Intact all around", "Often disrupted or lost", "Variable; infiltrative invasion"],
    ["Wall growth", "Confined to mucosa", "Pushing or diverticulum-like", "Destructive infiltrative glands or cells"],
    ["Mural mucin / fibrosis", "Absent", "Often present", "May accompany infiltrative mucin"],
    ["Extra-appendiceal mucin", "Absent (serosal mucin excludes adenoma)", "May be present, acellular or cellular", "May be present"],
    ["Desmoplasia", "Absent", "Not the defining pattern", "Supports destructive invasion"],
  ],
};

export const appxMolecular: [string, string][] = [
  ["Serrated lesions", "KRAS (more) and BRAF; some KRAS-mutant SSLs may precede LAMN; no routine testing"],
  ["Conventional adenoma", "KRAS + APC or RNF43; TP53 in high-grade dysplasia"],
  ["LAMN / HAMN", "KRAS 60–90%, GNAS 50–60% (co-occur); MSI not a feature; BRAF rare"],
  ["Adenocarcinoma", "Mucinous: KRAS 55–80%, GNAS 30–70%. TP53 more in non-mucinous (54%). GNAS and TP53 nearly exclusive. Test MMR/MSI (rarely deficient)"],
  ["Goblet cell adenocarcinoma", "KRAS/APC/BRAF rare; TP53 in high-grade; no routine diagnostic test"],
];

export const appxChecklist = [
  "Length, diameter, dilatation, wall integrity, perforation, and serosal mucin.",
  "Handle mucinous lesions gently to avoid rupture and mucin spread onto the serosa.",
  "Submit the entire appendix when a mucinous neoplasm or adenocarcinoma is possible.",
  "Sample base, tip, fibrotic or thickened wall, perforation, serosal mucin, solid areas.",
  "Extra-appendiceal mucin: acellular or cellular; record distribution.",
  "Adenocarcinoma: subtype, grade, invasion pattern, LVI, PNI, margins, nodes.",
  "Goblet cell adenocarcinoma: grade and proportion of low- and high-grade components.",
];

export const analAnatomy = [
  { t: "Anal canal", x: "30–50 mm; anorectal junction to anal verge; extraperitoneal." },
  { t: "Upper zone", x: "Colorectal-type columnar epithelium." },
  { t: "Middle zone", x: "Transitional epithelium (anal transformation zone); HPV-susceptible." },
  { t: "Lower zone", x: "Nonkeratinizing squamous epithelium, no skin appendages." },
  { t: "Perianal skin", x: "Hair-bearing keratinizing epithelium beyond the verge (about 50 mm)." },
  { t: "Lymph drainage", x: "Above dentate line: perirectal and internal iliac. Below: inguinal and femoral." },
];

export const analAncillary: [string, string][] = [
  ["Anal HSIL", "p16 strong, continuous block-type; correlate with morphology"],
  ["HPV-associated lesions", "High-risk HPV RNA ISH or PCR in equivocal cases"],
  ["HPV-independent, TP53-mutant", "Aberrant p53 with absent p16 block"],
  ["Anal SCC", "Pancytokeratin, CK5/6, p40; p16 supports HPV"],
  ["Anal gland adenocarcinoma", "CK7+, MUC5AC+, CK20−, CDX2−; CK5/6 and p63 negative"],
  ["Primary anal Paget disease", "CK7+, GCDFP-15+; CK20−, CDX2−"],
];

export const analAdenoCompare = {
  head: ["Feature", "Mucosal type", "Anal gland / duct", "Fistula-associated"],
  rows: [
    ["Origin", "Luminal mucosa", "Anal gland or duct", "Longstanding fistula (usually ≥10 years)"],
    ["Surface in situ component", "May be present", "Absent by definition", "Absent by definition"],
    ["Morphology", "Intestinal or transitional-zone", "Haphazard glands, cuboidal cells, scant mucin", "Usually mucinous, colorectal-like"],
    ["Phenotype", "Variable; HPV subset CK7+/p16+", "CK7+/MUC5AC+, CK20−/CDX2−", "Intestinal (CK20, MUC2) or anal gland–like"],
    ["Key exclusion", "Direct extension from rectum", "Genital tract or breast primary", "Colorectal primary"],
  ],
};

export const analChecklist = [
  "Exact site relative to the dentate line, anal verge, and perianal skin.",
  "SIL/condyloma: sample the whole lesion (LSIL and HSIL coexist).",
  "Suspected SCC: prove invasion; do not call verrucous carcinoma on a small biopsy.",
  "Adenocarcinoma: mucosal vs extramucosal origin; correlate with endoscopy, imaging, fistula history.",
  "Fistula-associated: document fistula duration and exclude a colorectal primary.",
  "Paget disease: primary vs secondary (focused IHC panel).",
  "Report type, invasion, margins, LVI/PNI, and associated precursor.",
];

/* ------------------------------------------------------------------ */
/* Colorectal carcinoma histologic patterns                             */
/* ------------------------------------------------------------------ */

export const patterns: Pattern[] = [
  {
    id: "pat-nos",
    name: "Adenocarcinoma, NOS",
    threshold: "Infiltrating glands; >95% of CRCs are adenocarcinomas",
    freq: "Most common",
    grade: "Two-tier gland-based grade",
    look: [
      "Infiltrative glands through the muscularis mucosae into submucosa and deeper.",
      "Cribriform architecture, luminal \"dirty\" necrosis, desmoplastic stroma.",
      "Intramucosal carcinoma (invasion limited to the lamina propria) is very rare (<0.1%) and linked to hereditary syndromes; clues are poor differentiation, signet-ring cells, or budding.",
    ],
    ancillary: ["MMR IHC/MSI, RAS, BRAF as indicated.", "D2-40, elastin, CD3/CD8 optional."],
    behavior: ["Stage, grade, budding, EMVI, margins, MSI status drive outcome."],
    mimic: "Metastatic adenocarcinoma; appendiceal primary; treatment effect (acellular mucin).",
  },
  {
    id: "pat-mucinous",
    name: "Mucinous adenocarcinoma",
    threshold: ">50% extracellular mucin containing malignant epithelium",
    freq: "5–20%; most common subtype",
    grade: "Graded by scheme (low or high)",
    look: [
      "Mucin pools with clumps, layers, or single cells; may include some signet-ring cells.",
      "<50% mucin: report \"mucinous component\".",
      "Acellular mucin after neoadjuvant therapy is not mucinous adenocarcinoma.",
    ],
    ancillary: ["MSI more frequent than NOS (no independent prognostic value)."],
    behavior: ["No clear prognostic difference from NOS; poorer response to systemic therapy in metastatic disease."],
    mimic: "Treated tumor with acellular mucin; appendiceal mucinous neoplasm.",
  },
  {
    id: "pat-serrated",
    name: "Serrated adenocarcinoma",
    threshold: "Serrated glandular morphology; no validated cutoff (~10% of CRC)",
    freq: "~10%",
    grade: "Graded by scheme",
    look: [
      "Glandular serration with mucinous areas (cell balls, papillary rods); minimal necrosis.",
      "Abundant eosinophilic or clear cytoplasm, low N:C ratio, vesicular nuclei.",
      "Not every cancer from a serrated polyp looks serrated.",
    ],
    ancillary: ["BRAF mutation, MSI/CIMP association inconsistent across studies."],
    behavior: ["Prognostic relevance unclear; interobserver variability."],
    mimic: "Conventional adenocarcinoma with luminal serration.",
  },
  {
    id: "pat-micropap",
    name: "Micropapillary adenocarcinoma",
    threshold: "≥5% of tumor",
    freq: "4–20% in single-center series",
    grade: "High-grade",
    look: [
      "Small clusters of inverted eosinophilic cells in retracted stromal spaces that mimic vascular channels.",
      "Frequent LVI, EMVI, and PNI.",
    ],
    ancillary: ["Stem-cell markers and EMT features."],
    behavior: ["High risk of nodal metastasis, even if not beyond muscularis propria.", "Stage-matched prognosis not consistently worse."],
    mimic: "Retraction artifact; mucinous pools with floating clusters.",
  },
  {
    id: "pat-medullary",
    name: "Medullary carcinoma",
    threshold: ">50% solid sheets",
    freq: "~4% (under-reported)",
    grade: "Not applicable (do not call high-grade)",
    look: [
      "Sheets of cells: vesicular nuclei, prominent nucleoli, abundant eosinophilic cytoplasm, high mitotic rate.",
      "Necrosis; prominent lymphocytes and neutrophils; a glandular component may be present.",
    ],
    ancillary: [
      "Frequently MSI (often with BRAF); morphologic diagnosis, ancillary tests not required.",
      "Often loss of CDX2 and CK20; inhibin positive; neuroendocrine markers negative.",
    ],
    behavior: ["Generally good prognosis, likely from MSI. Use caution if known MSS."],
    mimic: "Poorly differentiated adenocarcinoma; undifferentiated carcinoma; lymphoma.",
  },
  {
    id: "pat-adenomalike",
    name: "Adenoma-like adenocarcinoma",
    threshold: ">50% of invasive areas with pushing, villous adenoma-like growth",
    freq: "3–9%",
    grade: "Low-grade when pure",
    look: [
      "Villous adenoma-like architecture, low-grade cytology, minimal desmoplasia.",
      "A mucinous component may underlie the growth.",
      "Invasion is hard to prove on biopsy.",
    ],
    ancillary: ["High KRAS mutation rate."],
    behavior: ["Favorable prognosis, especially when purely adenoma-like."],
    mimic: "Adenoma with epithelial misplacement or high-grade dysplasia.",
  },
  {
    id: "pat-signet",
    name: "Signet-ring cell carcinoma",
    threshold: ">50% signet-ring cells",
    freq: "~1%; right colon",
    grade: "High-grade",
    look: [
      "Intracytoplasmic mucin displaces and molds the nucleus.",
      "Sheets of single or loosely cohesive cells; float in mucin or diffusely infiltrate (often mucin-poor).",
      "Mucin-rich signet-ring: >50% mucin AND >50% signet-ring cells. <50% = \"signet-ring component\".",
    ],
    ancillary: ["Mucin-rich type: high MSI, strong Lynch association, possible MSI/PD-L1 enrichment."],
    behavior: ["Advanced stage; worse stage-adjusted outcome; rapid metastasis to atypical sites."],
    mimic: "Poorly cohesive carcinoma without signet-ring cells (rare); metastatic gastric or lobular carcinoma.",
  },
  {
    id: "pat-adenosq",
    name: "Adenosquamous carcinoma",
    threshold: "Distinct adenocarcinoma and squamous carcinoma components",
    freq: "<0.1%",
    grade: "High-grade",
    look: [
      "Both components in varying proportions.",
      "Benign squamoid morules in adenocarcinoma do not qualify.",
    ],
    ancillary: ["TP53 and APC mutations; MSI up to 33%; not HPV-related."],
    behavior: ["Often advanced; very poor prognosis."],
    mimic: "Adenocarcinoma with squamous metaplasia or morules.",
  },
  {
    id: "pat-scc",
    name: "Squamous cell carcinoma",
    threshold: "Pure squamous differentiation",
    freq: "Very rare",
    grade: "Not applicable",
    look: [
      "Same features as SCC elsewhere; overlying mucosa may show squamous dysplasia or metaplasia.",
      "HPV in some; ulcerative colitis a possible risk factor.",
    ],
    ancillary: ["PTEN and PIK3CA mutations (similar to anal SCC)."],
    behavior: ["Poor prognosis."],
    mimic: "Extension from anal canal; metastasis from another site.",
  },
  {
    id: "pat-tubuloglandular",
    name: "Low-grade tubuloglandular adenocarcinoma",
    threshold: "Haphazard, well-differentiated glands without desmoplasia",
    freq: "Rare; almost only in IBD",
    grade: "Low-grade",
    look: [
      "Often no discrete mass; sometimes incidental.",
      "May arise from low-grade conventional or non-conventional colitis-associated dysplasia.",
    ],
    ancillary: ["CK7 sometimes positive; IDH1 mutations common."],
    behavior: ["Good prognosis; rare progression to high-grade morphology."],
    mimic: "Reactive atypia or dysplasia in colitis; misplaced glands.",
  },
  {
    id: "pat-lymphoglandular",
    name: "Lymphoglandular complex–like adenocarcinoma",
    threshold: "Prominent lymphoid tissue with malignant glands (dome / GALT carcinoma)",
    freq: "Rare",
    grade: "Graded by scheme",
    look: [
      "Resembles lymphoglandular complexes but has haphazard glands, desmoplasia, necrosis, or single cells.",
      "Mostly confined to submucosa; deeper invasion reported.",
    ],
    ancillary: ["Some MSI; limited molecular data."],
    behavior: ["Overall good prognosis; nodal metastasis can occur."],
    mimic: "Benign lymphoglandular complex; lymphoma.",
  },
  {
    id: "pat-undiff",
    name: "Undifferentiated carcinoma",
    threshold: "No glandular, squamous, or neuroendocrine differentiation",
    freq: "Rare",
    grade: "Not applicable",
    look: [
      "Large tumors of dyscohesive rhabdoid cells with abundant eosinophilic cytoplasm.",
      "Nests in myxoid matrix; minor glandular areas may be present.",
    ],
    ancillary: ["Frequent loss of SMARCA2, SMARCA4, SMARCB1, ARID1A; MSI in some."],
    behavior: ["Poor prognosis."],
    mimic: "Poorly differentiated adenocarcinoma, melanoma, lymphoma, sarcoma.",
  },
  {
    id: "pat-mesenchymal",
    name: "Carcinoma with mesenchymal differentiation",
    threshold: ">30% epithelial AND >30% mesenchymal differentiation",
    freq: "Extremely rare (case reports)",
    grade: "Not applicable",
    look: [
      "Spindle cells with keratin, admixed glandular and mesenchymal areas, or overt sarcomatous (osteo-, rhabdomyo-) elements.",
      "Focal spindle change alone is insufficient.",
    ],
    ancillary: ["Variable; MSI or SWI/SNF abnormalities in a few."],
    behavior: ["Usually advanced; poor prognosis."],
    mimic: "Primary colorectal sarcoma; adenocarcinoma with reactive stroma.",
  },
];

/* ------------------------------------------------------------------ */
/* Entities                                                             */
/* ------------------------------------------------------------------ */

export const entities: Entity[] = [
  /* ============================ COLORECTUM =========================== */
  {
    id: "crc-hp",
    organ: "colorectum",
    name: "Hyperplastic Polyp",
    group: "Benign / Precursor",
    tag: "Benign",
    site: "Distal colon and rectum (75–90%).",
    clinical: [
      "Very common (up to ~30% of colorectal polyps); after age 50; men more often.",
      "Usually <5 mm, sessile, asymptomatic.",
      "Risk factors: smoking, alcohol, high BMI, age.",
    ],
    criteria: [
      "Non-dysplastic serrated epithelium.",
      "Crypt architecture largely preserved; no basal dilation or distortion.",
    ],
    histology: [
      "Microvesicular type: superficial serration, stellate lumina, funnel-shaped crypts; fine apical mucin vacuoles; small basal nuclei.",
      "Goblet cell–rich type: elongated, widened, sometimes branched crypts lined by goblet cells; serration limited to the surface; round cross-sections.",
      "Proliferation confined to crypt bases (symmetric Ki-67).",
    ],
    ihc: ["Ki-67: symmetric basal labeling."],
    molecular: ["Microvesicular: often BRAF. Goblet cell–rich: often KRAS."],
    staging: [
      "Small distal polyps: no substantial malignant potential; no change in surveillance.",
      "Larger polyps: closer surveillance. Many or large serrated polyps may meet serrated polyposis criteria.",
    ],
    differential: [
      ["Sessile serrated lesion", "Unequivocal basal dilation, horizontal growth, serration to crypt bases."],
      ["Reactive epithelial hyperplasia", "No convincing polypoid serrated proliferation."],
    ],
    pitfalls: [
      "Subtypes have no established clinical significance.",
      "Do not call SSL from proximal location alone.",
    ],
  },
  {
    id: "crc-ssl",
    organ: "colorectum",
    name: "Sessile Serrated Lesion (SSL)",
    group: "Benign / Precursor",
    tag: "Precursor; dysplasia = higher-risk step",
    site: "Proximal colon (70–80%), especially with dysplasia.",
    clinical: [
      "Prevalence 1–18% in average-risk screening (rising); age ~50s; slight male predominance.",
      "Subtle, mucus-capped; found at screening.",
      "Size >10 mm = advanced lesion in most guidelines; larger lesions more often dysplastic.",
    ],
    criteria: [
      "Serrated crypts with unequivocal architectural distortion; one distorted serrated crypt is enough.",
      "SSL without dysplasia: no cytologic dysplasia.",
      "SSL with dysplasia: added architectural complexity and cytologic dysplasia.",
    ],
    histology: [
      "Basal third dilation, horizontal growth along the muscularis mucosae, serration to the base, asymmetric proliferation.",
      "L-shaped or inverted T-shaped bases; branching common but not specific.",
      "Goblet cells plus non-goblet cells with microvesicular mucin.",
      "Dysplasia is sharply demarcated; may be villous, crowded or cribriform, or serrated.",
      "Dysplastic cytology: conventional adenomatous, serrated (eosinophilic, nucleoli), or subtle hypermucinous/minimal-deviation.",
    ],
    ihc: ["MLH1 loss in the dysplastic component supports SSL-associated dysplasia (not in every case)."],
    molecular: [
      "BRAF mutation in most; KRAS uncommon.",
      "CpG island methylation; MLH1 promoter methylation → MMR deficiency in dysplasia.",
      "MMR-proficient dysplastic SSL: some TP53 alterations; rare NTRK rearrangements.",
    ],
    staging: [
      "Index SSL: more large metachronous serrated polyps and higher cancer risk; complete removal and good detection lower risk.",
      "Once dysplastic, may progress to cancer relatively fast.",
      "Report presence of dysplasia; do not grade it.",
    ],
    differential: [
      ["Hyperplastic polyp", "No basal distortion, horizontal growth, or serration to the base."],
      ["Mucosal prolapse / inflammatory polyp", "No microvesicular population or distorted serrated bases."],
      ["Mucosal herniation", "Elements can herniate through the muscularis mucosae near lymphoid aggregates; not invasion without destruction or desmoplasia."],
    ],
    pitfalls: [
      "Well-oriented sections with crypt bases are needed; cut deeper levels.",
      "Never diagnose SSL by size, location, or endoscopic look alone.",
    ],
  },
  {
    id: "crc-tsa",
    organ: "colorectum",
    name: "Traditional Serrated Adenoma (TSA)",
    group: "Benign / Precursor",
    tag: "Benign neoplasm; precursor",
    site: "~70% distal colon and rectum.",
    clinical: [
      "<1% of colorectal polyps (probably underestimated).",
      "Proximal: plaque-like. Distal: broad-based, pinecone or coral-like surface.",
      "Large lesions may bleed.",
    ],
    criteria: [
      "Flat or polypoid, non-invasive, with slit-like serration and/or ectopic crypt foci.",
      "Desirable: dense eosinophilic cytoplasm and pale pencillate nuclei.",
    ],
    histology: [
      "Tubulovillous or villous; slit-like serrations.",
      "Tall columnar cells, eosinophilic cytoplasm, elongated pale pencillate nuclei, smooth membranes.",
      "Ectopic crypt foci: crypts not anchored to the muscularis mucosae.",
      "Conventional-type dysplasia may coexist; any TSA component = TSA.",
      "Grade by nuclear cytology.",
    ],
    ihc: ["Ki-67 highlights proliferation in ectopic crypts."],
    molecular: [
      "BRAF-mutant: CIMP, RNF43 alterations.",
      "KRAS-mutant (often distal): RSPO fusions; conventional-like dysplasia.",
    ],
    staging: [
      "More large metachronous serrated polyps and cancer, especially if large.",
      "Surveillance intervals vary by country (low-level evidence).",
    ],
    differential: [
      ["Conventional adenoma", "Hyperchromatic pseudostratified nuclei, not pencillate nuclei."],
      ["SSL with dysplasia", "Distinctive TSA component (eosinophilic cells or ectopic crypts) = TSA."],
      ["Hyperplastic polyp", "No villous architecture, ectopic crypts, or TSA cytology."],
    ],
    pitfalls: [
      "Do not use \"mixed adenoma\" or \"serrated tubulovillous adenoma\".",
      "Ectopic crypts may be absent in flat lesions.",
    ],
  },
  {
    id: "crc-sps",
    organ: "colorectum",
    name: "Serrated Polyposis Syndrome",
    group: "Benign / Precursor",
    tag: "Clinical syndrome; higher CRC risk",
    site: "Colon and rectum only (no upper GI or small intestine involvement).",
    clinical: [
      "Most common colorectal polyposis; diagnosed at 50–60; both sexes.",
      "Mostly sporadic; no established causative gene (RNF43 germline <2%); environmental factors increasingly implicated.",
      "Often 30–40 cumulative polyps, pancolonic.",
      "CRC diagnosed in 16% and 29% in two large cohorts, mostly at or before diagnosis.",
    ],
    criteria: [
      "WHO 2019 criterion 1: ≥5 serrated lesions proximal to the rectum, all ≥5 mm, ≥2 of them ≥10 mm.",
      "Criterion 2: >20 serrated lesions of any size throughout the colon, ≥5 proximal to the rectum.",
      "Cumulative counts across colonoscopies; all serrated subtypes count.",
    ],
    histology: [
      "Hyperplastic polyps, SSLs (± dysplasia), and TSAs, as in sporadic lesions.",
      "Conventional adenomas may coexist; not counted as serrated.",
    ],
    ihc: [],
    molecular: ["Serrated polyps resemble sporadic counterparts molecularly."],
    staging: [
      "Higher cancer risk with both criteria, >2 SSLs proximal to the splenic flexure, a dysplastic serrated polyp, or an advanced adenoma.",
      "Managed by serial colonoscopy with polypectomy; surgery in selected cases.",
    ],
    differential: [
      ["MUTYH-associated polyposis", "May have serrated lesions; defined hereditary syndrome."],
      ["Hereditary mixed polyposis (GREM1)", "Mixed polyp types plus family history."],
      ["PTEN hamartoma / juvenile polyposis", "Other polyp types and extraintestinal findings."],
    ],
    pitfalls: [
      "Clinical diagnosis; not from one biopsy.",
      "Counts are cumulative.",
      "Offer genetic evaluation, but most cases have no known variant.",
    ],
  },
  {
    id: "crc-juvenile",
    organ: "colorectum",
    name: "Juvenile Polyp",
    group: "Benign / Precursor",
    tag: "Hamartomatous polyp",
    site: "Colorectum, mostly rectosigmoid.",
    clinical: [
      "Isolated polyp in up to 2% of children <10; painless rectal bleeding or prolapse.",
      "Solitary sporadic polyps carry no increased cancer risk.",
      "Multiple polyps: think juvenile polyposis syndrome (BMPR1A, SMAD4).",
    ],
    criteria: [
      "Hamartomatous polyp with cystically dilated, mucus-filled glands in expanded edematous, inflamed lamina propria.",
      "No dysplasia in typical sporadic polyps.",
    ],
    histology: [
      "Cysts contain mucin, debris, blood; non-dysplastic lining.",
      "Lamina propria: edema, inflammation, granulation tissue.",
      "Surface erosion and regenerative change.",
    ],
    ihc: [],
    molecular: [],
    staging: ["Not staged. Clinical context decides syndrome versus sporadic."],
    differential: [
      ["Inflammatory polyp", "No cystically dilated mucus-filled glands."],
      ["Mucosal prolapse polyp", "Fibromuscular obliteration and smooth muscle extension."],
      ["Juvenile polyposis syndrome", "Multiple polyps and family history."],
    ],
    pitfalls: ["One juvenile polyp is not juvenile polyposis syndrome."],
  },
  {
    id: "crc-adenoma",
    organ: "colorectum",
    name: "Conventional Adenoma",
    group: "Benign / Precursor",
    tag: "Dysplastic precursor",
    site: "Ileocecal valve to anorectal junction.",
    clinical: [
      "Incidence rises with age, peaks after 70; men more often; >40% of screened patients have more than one.",
      "Usually asymptomatic; occult bleeding common.",
      "Large villous distal lesions: secretory diarrhea and electrolyte loss (McKittrick–Wheelock).",
    ],
    criteria: [
      "Conventional adenomatous dysplasia: enlarged hyperchromatic nuclei, pseudostratification, loss of polarity and maturation.",
      "Tubular (<25% villous), tubulovillous (>25%), villous (>75%).",
      "High-grade: architectural complexity (crowding, cribriform glands, luminal necrosis) with cytologic change.",
    ],
    histology: [
      "Tubular: crowded, elongated crypts; most common.",
      "Villous structures like small-bowel villi define tubulovillous/villous types.",
      "Low-grade: stratified hyperchromatic nuclei, preserved polarity.",
      "High-grade: complex glands, cribriform pattern, intraluminal necrosis, loss of polarity, nucleoli, atypical mitoses.",
      "Rare patterns: Paneth cell–rich (to 20%), squamous morules, clear cell, osseous, signet-ring–like; small neuroendocrine foci (<30%).",
    ],
    ihc: [],
    molecular: [
      "APC/WNT first, then KRAS, SMAD4, PIK3CA/PTEN, TP53.",
      "Lynch: MMR deficiency after a second hit.",
    ],
    staging: [
      "Advanced adenoma: ≥10 mm, villous/tubulovillous (definitions vary), or high-grade dysplasia.",
      "Most adenomas do not progress; risk is higher with advanced features.",
    ],
    differential: [
      ["Traditional serrated adenoma", "Slit-like serration, eosinophilic cytoplasm, ectopic crypts."],
      ["SSL with dysplasia", "Serrated background with distorted crypts."],
      ["Reactive atypia", "Surface maturation retained."],
    ],
    pitfalls: [
      "Villous subtyping is poorly reproducible; size and grade matter more.",
      "Superficial nuclear atypia without architectural change is not high-grade dysplasia.",
      "Epithelial misplacement (pseudoinvasion) mimics pT1 cancer: mucin, hemorrhage, hemosiderin, common in FIT-screened polyps.",
      "Squamous morules and signet-ring–like cells may mimic carcinoma.",
    ],
  },
  {
    id: "crc-ibd",
    organ: "colorectum",
    name: "IBD-Associated Dysplasia",
    group: "Benign / Precursor",
    tag: "Colitis-associated neoplasia",
    site: "Colorectum affected by ulcerative colitis or Crohn colitis.",
    clinical: [
      "CRC risk in IBD: 1%, 3%, 7% after 10, 20, 30 years.",
      "Visible or invisible lesions; grade and visibility guide management.",
      "Active inflammation makes dysplasia vs reactive atypia hard.",
    ],
    criteria: [
      "Unequivocal epithelial atypia, ideally in surface epithelium.",
      "Low-grade: mild enlargement, hyperchromasia, stratification, mostly basal half.",
      "High-grade: marked atypia, loss of polarity, full-thickness stratification, cribriforming.",
      "Indefinite for dysplasia when inflammation prevents a call.",
    ],
    histology: [
      "Conventional (adenomatous): most common.",
      "Serrated dysplasia (SSL- or TSA-like), mixed patterns possible.",
      "Hypermucinous: villous, tall cells with multilayered mucin vacuoles; subtle atypia.",
      "Goblet cell–deficient: tubular, eosinophilic enterocyte-like cytoplasm, almost no goblet cells.",
      "Crypt cell dysplasia: mild nuclear change, little architectural change.",
      "Intramucosal carcinoma: invades lamina propria or muscularis mucosae; desmoplasia = submucosal invasion.",
    ],
    ihc: [
      "Aberrant p53 may support basal crypt, hypermucinous, goblet cell–deficient dysplasia (not stand-alone).",
      "MLH1 loss in some serrated dysplasia.",
    ],
    molecular: [
      "Hypermucinous: KRAS. Goblet cell–deficient: PIK3CA, KRAS.",
      "Not required for diagnosis.",
    ],
    staging: [
      "Occult adenomatous low-grade dysplasia: >50% progress to advanced neoplasia in 5 years; occult high-grade: 40–67% have CRC at colectomy.",
      "Polypoid adenomatous dysplasia: low progression (annualized CRC 0.5%).",
    ],
    differential: [
      ["Reactive atypia", "Active inflammation; no unequivocal surface dysplasia; re-biopsy after treatment."],
      ["Sporadic adenoma", "Lesion outside colitis; correlate with distribution."],
      ["Serrated epithelial change", "May look like a hyperplastic polyp; no proven benefit of intensified surveillance."],
    ],
    pitfalls: [
      "Reproducible dysplasia diagnosis and grade matter more than subtype.",
      "Basal crypt dysplasia without surface involvement: consider \"indefinite\".",
    ],
  },
  {
    id: "crc-adenoca",
    organ: "colorectum",
    name: "Colorectal Adenocarcinoma (overview)",
    group: "Malignant",
    tag: "Malignant; histologic patterns below",
    site: "Right colon, left colon, or rectum.",
    clinical: [
      "Older adults; men; rising in adults <50, mainly distal.",
      "Bowel habit change, pain, hematochezia, anemia; increasingly screen-detected.",
      "Risk: processed and red meat, alcohol, smoking, obesity; protective: fiber, activity, NSAIDs.",
      "Hereditary: FAP (lifetime risk up to 100%), Lynch; family history alone also raises risk.",
    ],
    criteria: [
      "Malignant epithelial tumor of large bowel with unequivocal invasion.",
      "Subtype by thresholds (see histologic patterns); grade by glands.",
      "Report LVI, EMVI, PNI, budding, poorly differentiated clusters, margins, deposits, nodes, response.",
    ],
    histology: [
      "Gross: annular stricture, polypoid mass, or ulcer with rolled edge.",
      "Adenocarcinoma NOS: infiltrative glands, cribriform pattern, dirty necrosis, desmoplasia.",
      "Grade from the least differentiated component (≥0.196 mm² focus without glands = high-grade).",
      "Invasive front: budding (≤4 cells), poorly differentiated clusters (≥5 cells), infiltrative vs pushing border.",
      "Pattern-specific thresholds and prognosis: see the pattern table.",
    ],
    ihc: [
      "MMR proteins (MLH1, PMS2, MSH2, MSH6).",
      "D2-40 (lymphatics), elastin (EMVI), CD3/CD8 (immune response).",
    ],
    molecular: [
      "RAS, BRAF V600E, MMR/MSI, HER2, NTRK, POLE: see predictive table.",
      "CIN (~84%), MSI (~13%), POLE (~3%); CMS1–4.",
    ],
    staging: [
      "pT1: sm1–3, Haggitt (stalked), or depth in mm, with grade, lymphatic invasion, budding.",
      "pN1 = 1–3 nodes; pN2 = ≥4. Deposits: soft-tissue tumor nodules; (mi) if metastasis ≤2 mm; isolated tumor cells ≤0.2 mm are not metastases.",
      "pM1a one organ; pM1b more than one organ; pM1c peritoneum.",
      "Right-sided tumors have worse outcomes; MSI good prognosis; MSS with BRAF poor.",
      "Neoadjuvant response: regression grading not reproducible; downstaging is an alternative.",
    ],
    differential: [
      ["Metastatic adenocarcinoma", "Clinical history, distribution, organ-specific IHC."],
      ["Appendiceal adenocarcinoma", "Epicenter and appendiceal involvement."],
      ["Anal gland / gynecologic / prostate carcinoma", "Site-specific markers and imaging."],
      ["Treatment effect", "Fibrosis and acellular mucin are not viable tumor or mucinous histotype."],
    ],
    pitfalls: [
      "No grade after neoadjuvant therapy.",
      "Cribriform growth is not high-grade.",
      "Budding and poorly differentiated clusters are reported separately from grade.",
      "Positive CRM = tumor ≤1 mm; a positive node alone does not count.",
    ],
  },

  /* ============================== APPENDIX =========================== */
  {
    id: "app-serrated",
    organ: "appendix",
    name: "Serrated Lesions",
    group: "Benign / Precursor",
    tag: "Non-dysplastic or dysplastic precursor",
    site: "Anywhere in the appendix.",
    clinical: [
      "Usually incidental; ages 60–80; men = women; common in serrated polyposis.",
      "TSA-like dysplastic lesions may obstruct and cause appendicitis.",
      "Appendiceal neoplasms are rare (~0.4% of digestive tumors).",
    ],
    criteria: [
      "Hyperplastic polyp: polypoid non-dysplastic serrated crypts; incomplete circumference.",
      "SSL: architecturally distorted serrated crypts; preserved lamina propria; circumferential.",
      "Serrated dysplasia: serrated crypts with dysplastic cells (conventional, serrated, TSA-like, or NOS).",
    ],
    histology: [
      "Hyperplastic polyp: elongated crypts, luminal serration, more goblet cells; deep crypts normal.",
      "SSL: serration to bases; dilated bases; L- or inverted T-shaped; wall layers clearly separated.",
      "Dysplasia: villous conventional, serrated, or TSA-like (slit-like serration, tall eosinophilic cells, abortive crypts); patterns may mix.",
    ],
    ihc: [],
    molecular: [
      "More KRAS and less BRAF than colonic SSL; KRAS 38–57% vs BRAF 13–14% in dysplastic lesions; MMR deficiency not prominent.",
      "KRAS-mutant SSLs may be precursors of LAMN.",
    ],
    staging: [
      "Cured by appendectomy.",
      "Indicates high risk of colorectal neoplasia.",
    ],
    differential: [
      ["Post-inflammatory mucosal hyperplasia", "Goblet-rich, Paneth cells, well-formed crypts, preserved lamina propria, inflammation."],
      ["LAMN", "Mucinous epithelium, reduced lamina propria, mural change. SSL keeps normal wall."],
      ["Conventional adenoma", "Intestinal dysplasia without serrated architecture."],
    ],
    pitfalls: [
      "No SSL or HP in circumferential reactive hyperplasia after appendicitis or in diverticular disease.",
      "Serration alone is not LAMN; mixed SSL/LAMN features = LAMN.",
    ],
  },
  {
    id: "app-mucadenoma",
    organ: "appendix",
    name: "Mucinous Adenoma",
    group: "Benign / Precursor",
    tag: "Benign; cured by appendectomy",
    site: "Any part; focal or diffuse.",
    clinical: [
      "Asymptomatic; imaging or appendectomy for presumed appendicitis.",
      "Median age 55 (range 42–68); men = women.",
      "Rare; molecular data limited (grouped with LAMN in studies).",
    ],
    criteria: [
      "Circumferential mucin-containing columnar neoplasia confined to the mucosa.",
      "Muscularis mucosae intact all around, separate from submucosa.",
      "No pushing or diverticulum-like growth, mural mucin, extensive fibrosis, or extra-appendiceal mucin.",
    ],
    histology: [
      "Filiform, villous, undulating, or flat; lamina propria may be markedly reduced.",
      "Tall mucin-rich cells (or attenuated, mucin-poor) with basal hyperchromatic nuclei; few mitoses.",
      "Focal high-grade dysplasia: cribriform glands, micropapillae, stratification, loss of polarity, necrosis, mitoses.",
    ],
    ihc: [],
    molecular: [],
    staging: [
      "Benign; cured by appendectomy.",
      "Margin involvement does not affect prognosis.",
      "Submit the entire appendix to prove it is confined to the mucosa.",
    ],
    differential: [
      ["LAMN / HAMN", "Incomplete muscularis mucosae, pushing growth, mural mucin, fibrosis, or extra-appendiceal mucin."],
      ["Post-inflammatory hyperplasia", "Goblet-rich with Paneth cells and lamina propria."],
      ["Serrated lesion", "Complex serration rather than filiform/villous/undulating pattern."],
    ],
    pitfalls: [
      "Examine all tissue to exclude LAMN or HAMN.",
      "Obsolete: mucinous cystadenoma, borderline tumor.",
      "Serosal mucin excludes the diagnosis.",
    ],
  },
  {
    id: "app-adenoma",
    organ: "appendix",
    name: "Conventional Adenoma",
    group: "Benign / Precursor",
    tag: "Benign; high-grade = pTis",
    site: "Appendix proper (not cecal adenoma extending in).",
    clinical: [
      "Incidence 0.03–0.06% of appendectomies for appendicitis.",
      "Usually incidental; may cause appendicitis or intussusception.",
      "Sporadic or FAP-associated.",
    ],
    criteria: [
      "Tubular, villous, or tubulovillous neoplasm with conventional intestinal dysplasia.",
      "No invasion.",
    ],
    histology: [
      "Enlarged, variable crypts; columnar cells with little mucin; occasional goblet cells.",
      "Low-grade: elongated pseudostratified nuclei, simple architecture.",
      "High-grade: papillary or cribriform complexity, stratification, loss of polarity, nucleoli.",
      "No mural mucinous-neoplasm changes (lymphoid atrophy, fibromuscularization, hyalinization).",
    ],
    ihc: [],
    molecular: ["KRAS with APC or RNF43; TP53 in high-grade."],
    staging: [
      "High-grade dysplasia = pTis.",
      "Can progress to adenocarcinoma (adenoma–carcinoma sequence); risk by size, villous, or grade is not defined.",
    ],
    differential: [
      ["Mucinous adenoma", "Mucin-rich epithelium; intact muscularis mucosae."],
      ["LAMN / HAMN", "Mural remodeling, pushing growth, mucin."],
      ["Cecal adenoma at orifice", "Establish the epicenter."],
    ],
    pitfalls: [
      "Reduced lamina propria alone does not mean mucinous neoplasm.",
      "Not a precursor of pseudomyxoma peritonei.",
    ],
  },
  {
    id: "app-lamn",
    organ: "appendix",
    name: "Mucinous Neoplasms (LAMN / HAMN)",
    group: "Malignant",
    tag: "Non-infiltrative; peritoneal spread possible",
    site: "Any part; focal or diffuse.",
    clinical: [
      "Often incidental on imaging; may mimic appendicitis (RLQ pain, fever).",
      "Dilated or fluid-filled appendix, wall calcification.",
      "Peritoneal spread: distension, new umbilical hernia, mass.",
      "Sixth decade; women ~60%. Incidence <0.05% of GI tumors.",
    ],
    criteria: [
      "Circumferential mucinous epithelium with reduced lamina propria and wall remodeling.",
      "At least one: disrupted muscularis mucosae, hyalinized wall, pushing/diverticulum-like growth, mural mucin, extra-appendiceal mucin ± epithelium.",
      "LAMN: low-grade atypia. HAMN: unequivocal high-grade features in ≥10% of cells.",
      "No infiltrative destructive invasion.",
    ],
    histology: [
      "LAMN: filiform, villous, undulating, or flat mucin-rich epithelium; basal mildly enlarged hyperchromatic nuclei; few mitoses or apoptoses.",
      "Lymphoid tissue lost; muscularis mucosae focally lost.",
      "Wall: dissecting mucin, expansile growth, fibrosis, hyalinization, calcification.",
      "HAMN: micropapillary or cribriform growth, piling, marked atypia, loss of polarity, frequent mitoses, necrosis.",
      "Extra-appendiceal mucin: acellular or with neoplastic epithelium.",
      "Mixed SSL-like and LAMN areas = LAMN.",
    ],
    ihc: [],
    molecular: [
      "LAMN: KRAS 60–90%, GNAS 50–60% (GNAS linked to mucin).",
      "HAMN: KRAS common, GNAS variable.",
      "MSI not a feature; BRAF rare.",
    ],
    staging: [
      "LAMN in submucosa or muscularis propria = pTis; subserosa pT3; serosa pT4a. HAMN staged like adenocarcinoma.",
      "Peritoneal: acellular mucin pM1a; epithelial cells pM1b.",
      "10-year survival with peritoneal disease: acellular mucin ~90%, low-grade ~60%, high-grade ~40%.",
      "Complete cytoreduction plus HIPEC improves survival. Confined HAMN: cured by excision.",
    ],
    differential: [
      ["Mucinous adenoma", "Intact muscularis mucosae; no mural change or extra-appendiceal mucin."],
      ["Diverticular disease / interval appendectomy", "Goblet and Paneth cells, lamina propria, lymphoid tissue, intact muscularis mucosae."],
      ["Sessile serrated lesion", "Normal lamina propria and wall layers; no mural mucin."],
      ["Mucinous adenocarcinoma", "Destructive infiltrative glands or small dissecting cellular mucin pools with desmoplasia."],
    ],
    pitfalls: [
      "Peritoneal dissemination alone does not separate HAMN from adenocarcinoma; look at the invasion pattern.",
      "Submit the whole appendix.",
      "Distinguish acellular from cellular peritoneal mucin.",
      "Do not spread luminal mucin onto the serosa while grossing.",
    ],
  },
  {
    id: "app-adenoca",
    organ: "appendix",
    name: "Adenocarcinoma",
    group: "Malignant",
    tag: "Malignant; infiltrative invasion",
    site: "Anywhere along the appendix.",
    clinical: [
      "Fifth to seventh decade; incidence 0.9–5.4 per 100,000.",
      "Sex: mucinous slightly female; non-mucinous slightly male; signet-ring female.",
      "Appendicitis or pain, mass, obstruction, bleeding, or metastasis.",
      "~11.5% have a germline predisposition (MUTYH, Lynch genes, APC, CHEK2, SMAD4, TP53).",
    ],
    criteria: [
      "Glandular neoplasm with infiltrative invasion and/or mucin production.",
      "Mucinous: >50% extracellular mucin with infiltrative growth.",
      "Signet-ring: >50% signet-ring cells.",
      "Non-mucinous: infiltrative glands like colorectal adenocarcinoma.",
    ],
    histology: [
      "Mucinous (most common): infiltrative or cribriform glands, incomplete glands, single cells in mucin with desmoplasia; small dissecting cellular mucin pools with floating nests.",
      "Signet-ring: in mucin pools or infiltrating tissue.",
      "Non-mucinous: jagged glands, desmoplasia, luminal necrosis.",
      "Undifferentiated: rare, like colorectal.",
      "Precursors: LAMN, HAMN, SSL.",
      "Grade: mucinous = grade 2; mucinous with ≥10% signet-ring cells = grade 3; non-mucinous two-tier.",
    ],
    ihc: ["MMR IHC and/or MSI (deficiency rare, mostly non-mucinous)."],
    molecular: [
      "Mucinous: KRAS 55–80%, GNAS 30–70%, co-mutation 65–85%.",
      "TP53 in all subtypes, more in non-mucinous (54%); GNAS and TP53 nearly exclusive.",
      "Others: SMAD4, APC, ARID1A, RNF43, BRAF (2–5%), PIK3CA.",
      "Signet-ring: less KRAS/GNAS.",
    ],
    staging: [
      "AJCC 9. Deposits matter only for non-mucinous (N1c). In mucinous, pericolonic fat involvement is likely peritoneal spread.",
      "M1a acellular mucin only; M1b peritoneal incl. mucinous epithelium (ovary, omentum, organ surface); M1c non-peritoneal.",
      "5-year survival 25–54%; mucinous better than non-mucinous. Grade 2 mucinous 30–60%; grade 3 20–30%.",
      "Molecular subtypes: RAS-mutant/GNAS-/TP53-wildtype with peritoneal spread best; TP53-mutant and triple-negative worse.",
    ],
    differential: [
      ["LAMN / HAMN", "Broad pushing growth with mural remodeling; adenocarcinoma is destructive with desmoplasia."],
      ["Goblet cell adenocarcinoma", "Admixed goblet-like, neuroendocrine, and Paneth-like cells; no surface dysplasia."],
      ["Metastatic colorectal adenocarcinoma", "History, imaging, appendiceal epicenter."],
    ],
    pitfalls: [
      "Submit the entire appendix when a mucinous neoplasm is in the differential.",
      "Broad pushing invasion with wall hyalinization is not destructive adenocarcinoma.",
      "Signet-ring cells carry adverse prognosis.",
    ],
  },
  {
    id: "app-gca",
    organ: "appendix",
    name: "Goblet Cell Adenocarcinoma",
    group: "Malignant",
    tag: "Amphicrine-like carcinoma; staged as adenocarcinoma",
    site: "Any part; distal predilection.",
    clinical: [
      "Mean age 56 (23–90); men = women. Incidence 0.05–0.3 per 100,000.",
      "Acute appendicitis most common; abdominal pain or mass; may be incidental.",
      "Metastases: peritoneum, omentum, abdominal wall, ovaries.",
    ],
    criteria: [
      "Amphicrine-like: intimately admixed goblet-like mucinous cells with neuroendocrine and Paneth-like cells.",
      "Low-grade: cohesive smooth tubules or nests, peripheral small nuclei, no desmoplasia, no mitoses.",
      "High-grade: loss of cohesive architecture, single cells or single files, complex irregular glands, confluent sheets, desmoplasia, marked atypia.",
    ],
    histology: [
      "Often circumferential wall involvement; early tumors can be grossly inconspicuous.",
      "Low-grade: crypt-like tubules, goblet-like mucin, granular eosinophilic cytoplasm.",
      "High-grade: can look like signet-ring carcinoma, conventional adenocarcinoma, NEC, or undifferentiated carcinoma; often keeps rudimentary clustering and focal low-grade areas.",
      "No surface dysplasia (clue).",
      "PNI common at all grades (not prognostic); LVI more in high-grade.",
      "Rarely forms abundant mucinous ascites.",
    ],
    ihc: ["Chromogranin and synaptophysin: variable, not required."],
    molecular: [
      "KRAS, APC, BRAF, SMAD4 rare; TP53 in high-grade.",
      "WNT pathway and chromatin-remodeling gene mutations reported; CDH1/RHOA in a subset.",
    ],
    staging: [
      "Three-tier grade by proportion of low- and high-grade components; staged as appendiceal adenocarcinoma.",
      "Survival at 1, 3, 5 years: 95.5%, ~86–88%, ~76–81%.",
      "Low-grade usually stage I–II; 50–70% of high-grade present at stage IV.",
      "Adjuvant chemotherapy for high-grade with nodal metastasis. >50% extracellular mucin in high-grade metastases = shorter survival.",
    ],
    differential: [
      ["Signet-ring cell adenocarcinoma", "Predominant signet-ring population; GCA keeps clustering and low-grade foci."],
      ["Conventional / mucinous adenocarcinoma", "Surface precursor dysplasia present; no amphicrine admixture."],
      ["Neuroendocrine carcinoma", "Goblet-like and Paneth-like components in GCA."],
      ["Mucinous carcinoma peritonei", "Metastatic GCA: classify and grade as GCA."],
    ],
    pitfalls: [
      "Obsolete terms: goblet cell carcinoid, crypt cell carcinoma, microglandular carcinoma, adenocarcinoid.",
      "Appendicitis can inflate atypia: avoid overgrading.",
    ],
  },

  {
      "id": "app-mimics",
      "organ": "appendix",
      "name": "Mimics of Mucinous Neoplasms (Ruptured Diverticulum, Endometriosis)",
      "group": "Tumor-like",
      "tag": "Benign mimics; lecture addition",
      "site": "Appendix and periappendiceal tissue.",
      "clinical": [
          "Ruptured appendiceal diverticula: 11 cases initially misdiagnosed as mucinous neoplasms; none progressed to pseudomyxoma peritonei on long-term follow-up (Reetesh Pai, citing Hsu 2009)",
          "Endometriosis with intestinal metaplasia can produce copious extracellular mucin; no patient progressed to pseudomyxoma peritonei (Reetesh Pai, citing Misdraji 2014)"
      ],
      "criteria": [
          "Mucin or mucin-rich epithelium without the epithelial atypia and mural remodeling that define LAMN",
          "Search the sections for the diverticulum or for conventional endometriosis (Reetesh Pai)"
      ],
      "histology": [
          "Ruptured diverticulum: mucosal hyperplasia in most cases; rare non-neoplastic epithelium may lie within extra-appendiceal mucin",
          "Endometriosis with intestinal metaplasia: intestinal-type, mucin-rich epithelium with copious extracellular mucin; areas of conventional endometriosis are almost always present",
          "Acute appendicitis with mucosal hyperplasia can also mimic a mucinous neoplasm (see the comparison table)"
      ],
      "ihc": [
          "ER and CDX2 immunostains help separate endometrial-type from intestinal-type epithelium (Reetesh Pai)"
      ],
      "molecular": [],
      "staging": [
          "Not staged; benign. No progression to pseudomyxoma peritonei in the cited series."
      ],
      "differential": [
          [
              "LAMN / HAMN",
              "Atypical mucinous epithelium with loss of lamina propria and muscularis mucosae, pushing growth, or mural fibrosis"
          ],
          [
              "Post-inflammatory mucosal hyperplasia",
              "Goblet-rich, Paneth cells, preserved lamina propria and inflammation"
          ],
          [
              "Mucinous adenocarcinoma",
              "Destructive infiltrative glands or cellular mucin pools with desmoplasia"
          ]
      ],
      "pitfalls": [
          "Do not diagnose a mucinous neoplasm from extra-appendiceal mucin with benign epithelium alone",
          "Sample the wall thoroughly for the diverticulum or for endometriosis"
      ]
  },

  /* ============================ ANAL CANAL =========================== */
  {
    id: "anal-sil",
    organ: "anal-canal",
    name: "Squamous Intraepithelial Lesion (LSIL / HSIL)",
    group: "Benign / Precursor",
    tag: "Non-invasive squamous neoplasia",
    site: "Anal canal (often transformation zone), perianal region, perianal skin.",
    clinical: [
      "Classic condyloma: young adults (20s), men who have sex with men, HIV; giant condyloma: men in their 40s (M:F 2.7:1).",
      "Often asymptomatic; warty masses, itching, discomfort, bleeding.",
      "Risks: HIV or other immunosuppression, transplant, smoking, sexual exposure.",
      "Screening of high-risk groups: cytology, then high-resolution anoscopy; acetic acid or Lugol highlights lesions.",
    ],
    criteria: [
      "LSIL: atypia and mitoses in the lower third, or unequivocal koilocytosis.",
      "HSIL: marked atypia in at least two thirds of the epithelium; loss of polarity; atypical mitoses.",
      "Use two-tier LAST terminology (add AIN grades in parentheses if needed).",
      "HPV-independent: differentiated intraepithelial neoplasia (TP53-mutant) and verruciform acanthotic type.",
    ],
    histology: [
      "LSIL: koilocytes (enlarged irregular nuclei, halos).",
      "Condyloma: exophytic, papillomatous, thick epithelium, broad rete, parakeratosis.",
      "HSIL: immature atypical cells, increased mitoses, no maturation.",
      "Condylomas may contain both LSIL and HSIL.",
      "Differentiated type: basal and parabasal atypia. Verruciform acanthotic: hyperkeratosis, hypergranulosis, upper-layer pallor.",
    ],
    ihc: [
      "HSIL: strong continuous block-type p16 (basal cells upward, beyond the lower third).",
      "LSIL: focal or non-block p16 (high-risk HPV LSIL can be block-positive).",
      "TP53-mutant HPV-independent: aberrant p53, p16 negative.",
    ],
    molecular: [
      "HPV6/11 cause >90% of condylomas; HPV16/18 drive HSIL.",
      "E6/E7 inactivate p53/RB1 → p16 overexpression.",
      "HPV PCR or RNA ISH helps separate LSIL from reactive change.",
    ],
    staging: [
      "HSIL = Tis.",
      "Most LSIL regress in immunocompetent patients. Large and giant condylomas do not regress and may transform.",
      "HSIL treatment recurrence 10–75%. ANCHOR trial: progression to cancer at 48 months 0.9% with treatment vs 1.8% with monitoring.",
      "HPV vaccination before exposure recommended.",
    ],
    differential: [
      ["Reactive squamous atypia", "No convincing koilocytes or SIL maturation pattern; p16 not block-positive."],
      ["Anal transformation zone", "Immature squamous metaplasia; interpret p16 in context."],
      ["Pseudoepitheliomatous hyperplasia", "Little atypia, no destructive invasion; look for underlying cause (infection, granular cell tumor)."],
      ["Invasive SCC", "Requires stromal invasion."],
    ],
    pitfalls: [
      "Do not use the old three-tier AIN grades as primary terms.",
      "Negative p16 does not exclude LSIL.",
      "Do not call HSIL on p16 alone.",
      "Small biopsies can miss HSIL or invasion within a condyloma.",
    ],
  },
  {
    id: "anal-scc",
    organ: "anal-canal",
    name: "Squamous Cell Carcinoma",
    group: "Malignant",
    tag: "Malignant",
    site: "Anal canal and anal margin.",
    clinical: [
      "Most common anal cancer; incidence 0.2 (Asia) to 1.7 (North America, northern Europe) per 100,000, rising.",
      "Age 60+; immunodeficiency → younger. Women have higher rates in many countries.",
      "~90% HPV-associated (mostly HPV16).",
      "Bleeding, pain, mass, indurated or friable ulcer; itching, discharge, tenesmus.",
    ],
    criteria: [
      "Invasive squamous neoplasia from anal squamous mucosa.",
      "Destructive stromal invasion by atypical squamous cells; in situ component supports but is not required.",
      "Record exact site (canal, verge, perianal skin).",
    ],
    histology: [
      "Keratinizing: large eosinophilic cells, keratinization (non-HPV-driven).",
      "Basaloid (HPV-associated; old \"cloacogenic\"): hyperchromatic nuclei, scant cytoplasm, peripheral palisading.",
      "Rare: hyalinized nests (adenoid cystic-like), urothelial-like.",
      "Patterns overlap; subtyping and grading have no clinical value.",
      "Verrucous: exophytic and endophytic bulbous fronds, pushing border, minimal atypia, no HPV effect; does not metastasize unless conventional SCC arises.",
    ],
    ihc: [
      "Pancytokeratin, CK5/6, p40 positive; p16 block-positive in HPV-associated tumors (not fully specific).",
      "Use melanocytic or neuroendocrine markers if the tumor is poorly differentiated.",
    ],
    molecular: [
      "HPV testing is informative but not required.",
      "PIK3CA most frequent; FBXW7, KMT2D; low mutation burden.",
      "TP53 mutation is typical of HPV-negative SCC.",
      "PD-L1 in ~50%; checkpoint inhibitors for progression on first line.",
    ],
    staging: [
      "UICC TNM (also anal verge and perianal tumors within 50 mm); N1 subdivided by node location.",
      "Poorer outcome: male sex, skin ulceration, nodal metastasis, size >50 mm.",
      "p16+, HPV+, p53 wildtype tumors do better. Imaging response correlates with outcome. HIV: more toxicity, same disease-specific outcome.",
    ],
    differential: [
      ["Pseudoepitheliomatous hyperplasia", "Little atypia, no invasion; look for granular cell tumor or syphilis."],
      ["Perianal basal cell carcinoma", "Retraction, no atypical mitoses, no in situ squamous component."],
      ["Giant condyloma (Buschke–Löwenstein)", "HPV6/11, broad pushing growth; no conventional SCC unless a malignant component is present."],
      ["Melanoma / neuroendocrine carcinoma", "Specific markers."],
    ],
    pitfalls: [
      "\"Cloacogenic carcinoma\" is not recommended.",
      "Do not diagnose verrucous carcinoma on a small biopsy; sample thoroughly.",
      "In situ-like surface involvement can come from mimics.",
      "p16 alone does not prove HPV-driven SCC.",
    ],
  },
  {
    id: "anal-adenoca",
    organ: "anal-canal",
    name: "Adenocarcinoma (including Paget disease)",
    group: "Malignant",
    tag: "Malignant glandular neoplasm",
    site: "Anal canal or perianal/ischiorectal region.",
    clinical: [
      "5–10% of anal cancers; median age ~67; 48% women.",
      "Mucosal type resembles distal rectal cancer or SCC.",
      "Anal gland type: bleeding, firm infiltrative mass 20–50 mm in the anorectal wall.",
      "Fistula-associated: fistula usually ≥10 years, mostly Crohn disease; new mucous discharge is a warning.",
      "Risks: smoking, HIV, anoreceptive intercourse, anal Crohn disease.",
    ],
    criteria: [
      "Invasive glandular neoplasm of the anal canal or its glands, fistulas, or perianal structures.",
      "Mucosal (intestinal, HPV-independent; transitional, HPV-associated) vs extramucosal (anal gland, fistula-associated, perianal).",
      "Extramucosal tumors have no luminal in situ component (surface involvement can occur).",
      "Exclude colorectal or other primary.",
    ],
    histology: [
      "Intestinal-type: like colorectal adenocarcinoma.",
      "HPV-associated pattern 1: stratified mucin-producing, nests, palisading, apoptosis, neutrophils.",
      "HPV-associated pattern 2: usual endocervical-like, papillary fronds, apical apoptotic bodies.",
      "Anal gland: haphazard glands, cuboidal cells, scant mucin (solid, stratified, mucinous variants).",
      "Fistula-associated: usually mucinous; adenoma-like part possible.",
      "Perianal: may arise with developmental cysts.",
      "Pagetoid spread → secondary Paget disease; primary Paget = intraepithelial carcinoma with skin appendage differentiation.",
    ],
    ihc: [
      "HPV-associated: CK7+, p16+; CK20 and p40 usually negative.",
      "Anal gland: CK7+, MUC5AC+, CK20−, CDX2−; CK5/6 and p63 negative.",
      "Fistula-associated: variable, CK20/MUC2 or anal gland–like.",
      "Primary Paget: CK7+, GCDFP-15+; secondary: often CK20+ (± CK7).",
    ],
    molecular: [
      "HPV16 drives a subset (transitional phenotype).",
      "KRAS ~47%; PIK3CA, NRAS, BRAF less; MSI very rare; no routine test.",
    ],
    staging: [
      "Currently staged with TNM for SCC; size not prognostic; depth of invasion (as in rectum) may work better. Managed like rectal adenocarcinoma.",
      "Prognosis worse than SCC. Better: younger, mucinous, localized; role of grade unclear.",
    ],
    differential: [
      ["Rectal adenocarcinoma extending distally", "Epicenter, mucosal precursor, imaging."],
      ["Anal gland adenocarcinoma", "CK7+/MUC5AC+, CK20−/CDX2−, no in situ component."],
      ["Fistula-associated adenocarcinoma", "Longstanding fistula; exclude colorectal primary."],
      ["Metastatic gynecologic, prostatic, breast carcinoma", "Exclude a primary elsewhere."],
      ["Primary vs secondary Paget disease", "Primary: CK7+/GCDFP-15+. Secondary: often CK20+ with underlying adenocarcinoma."],
    ],
    pitfalls: [
      "Not every anal adenocarcinoma is colorectal-type.",
      "Pagetoid spread does not mean primary Paget disease.",
      "CK7 alone does not prove anal gland origin.",
      "Take new mucous discharge from an old fistula seriously.",
    ],
  },
  {
    id: "anal-icp",
    organ: "anal-canal",
    name: "Inflammatory Cloacogenic Polyp",
    group: "Tumor-like",
    tag: "Mucosal prolapse lesion",
    site: "Anal transformation zone.",
    clinical: [
      "Uncommon; mainly North America and Europe.",
      "Rectal bleeding, prolapse symptoms, or a polyp.",
      "Caused by raised intraluminal or abdominal pressure (mucosal prolapse).",
    ],
    criteria: [
      "Polyp with a mucosal prolapse pattern in the transformation zone.",
      "Hyperplastic epithelium with complex tubulovillous glands plus inflammatory and stromal changes.",
    ],
    histology: [
      "Complex tubulovillous hyperplastic glands.",
      "Active chronic inflammation, granulation tissue.",
      "Vascular ectasia, smooth muscle proliferation.",
      "Cystic glands and mucin pools in lamina propria.",
    ],
    ihc: [],
    molecular: [],
    staging: ["Part of the mucosal prolapse syndrome (solitary rectal ulcer, rectal prolapse, proctitis cystica profunda)."],
    differential: [
      ["Conventional adenoma", "True dysplasia; no prolapse-type stromal pattern."],
      ["Anal SIL", "Squamous atypia; HSIL block p16."],
      ["Solitary rectal ulcer / prolapse polyp", "Same spectrum; site and context."],
    ],
    pitfalls: ["Do not overcall reactive hyperplasia as dysplasia or carcinoma."],
  },
  {
    id: "anal-fep",
    organ: "anal-canal",
    name: "Fibroepithelial Polyp (Anal Tag / Hypertrophied Papilla)",
    group: "Tumor-like",
    tag: "Benign reactive polyp",
    site: "Anal transformation zone.",
    clinical: [
      "Second most common benign lesion; chronic inflammation, hemorrhoids, prolapse, fissures, Crohn disease.",
      "Often mistaken clinically for condyloma.",
    ],
    criteria: [
      "Polyp covered by nonkeratinizing squamous or transitional epithelium.",
      "Stroma with vessels, smooth muscle, chronic inflammation.",
    ],
    histology: [
      "Fibrovascular polypoid core.",
      "Reactive hyperkeratosis or parakeratosis possible.",
    ],
    ihc: [],
    molecular: [],
    staging: ["Not staged."],
    differential: [
      ["Condyloma acuminatum", "Papillomatous epithelium and koilocytes; polyp has a dominant stromal core."],
      ["Anal SIL", "Needs squamous atypia."],
      ["Inflammatory cloacogenic polyp", "Complex tubulovillous epithelium and granulation tissue."],
    ],
    pitfalls: ["Reactive keratosis is not HPV dysplasia."],
  },
  {
    id: "anal-hemorrhoid",
    organ: "anal-canal",
    name: "Hemorrhoids",
    group: "Tumor-like",
    tag: "Benign vascular plexus dilation",
    site: "Internal (above dentate line) or external (below).",
    clinical: [
      "Most common mass-like anal lesion; elevated intra-abdominal pressure.",
      "Often coexists with other anal lesions.",
    ],
    criteria: [
      "Dilated venous plexus.",
      "Internal: transitional or columnar epithelium. External: squamous.",
    ],
    histology: ["Dilated, congested vascular channels.", "Covering epithelium reflects position."],
    ihc: [],
    molecular: [],
    staging: ["Not staged."],
    differential: [
      ["Vascular neoplasm", "No atypical or destructive endothelial proliferation."],
      ["Fibroepithelial polyp", "Dominant fibrovascular core."],
    ],
    pitfalls: ["Hemorrhoids may coexist with a separate epithelial lesion."],
  },
  {
    id: "anal-ectopia",
    organ: "anal-canal",
    name: "Ectopic Tissue",
    group: "Tumor-like",
    tag: "Benign heterotopia",
    site: "Anal canal.",
    clinical: [
      "Rare; ectopic gastric mucosa more often in men (bleeding, ulcer, pain).",
      "Ectopic prostatic tissue also reported.",
    ],
    criteria: [
      "Tissue native to another organ in the anal canal.",
      "Exclude direct extension or metastasis when relevant.",
    ],
    histology: ["Gastric-type glands.", "Prostatic glands and stroma."],
    ihc: [],
    molecular: [],
    staging: ["Not staged."],
    differential: [
      ["Metastatic or extending carcinoma", "Cytologic atypia, destructive invasion, history, imaging."],
      ["Anal gland adenocarcinoma", "Invasive infiltrative glands."],
    ],
    pitfalls: ["Glands at an unusual site are not malignant by themselves."],
  },
];

/* ------------------------------------------------------------------ */
/* Lecture additions (Pai lectures)                                     */
/* ------------------------------------------------------------------ */

export type Fig = { id: string; file: string; caption: string; credit: string };
export const figures: Fig[] = [
  {
    "id": "lamn-circ",
    "file": "lamn-circ.jpg",
    "caption": "LAMN: circumferential involvement of the appendiceal wall by mucinous epithelium.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 7."
  },
  {
    "id": "lamn-loss",
    "file": "lamn-loss.jpg",
    "caption": "LAMN: loss of lamina propria and muscularis mucosae with submucosal fibrosis.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 8."
  },
  {
    "id": "lamn-arch",
    "file": "lamn-arch.jpg",
    "caption": "LAMN epithelial architecture, top to bottom: villous, undulating, and flattened.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 9-11."
  },
  {
    "id": "lamn-div",
    "file": "lamn-div.jpg",
    "caption": "LAMN: diverticulum-like growth.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 12."
  },
  {
    "id": "lamn-acell",
    "file": "lamn-acell.jpg",
    "caption": "LAMN: acellular mucin on the visceral peritoneal surface.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 13."
  },
  {
    "id": "hamn-low",
    "file": "hamn-low.jpg",
    "caption": "HAMN: low-power features are those of LAMN.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 15."
  },
  {
    "id": "hamn-cyto",
    "file": "hamn-cyto.jpg",
    "caption": "HAMN: high-grade cytologic features (nuclear enlargement and stratification, loss of polarity, prominent nucleoli).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 16-17."
  },
  {
    "id": "ssl-nodys",
    "file": "ssl-nodys.jpg",
    "caption": "Appendiceal serrated polyp/lesion without dysplasia: prominent luminal sawtooth infolding, confined to the mucosa with lamina propria and muscularis mucosae retained.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 21-22."
  },
  {
    "id": "ssl-lgd",
    "file": "ssl-lgd.jpg",
    "caption": "Serrated polyp/lesion with low-grade dysplasia resembling a traditional serrated adenoma.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 23."
  },
  {
    "id": "mimic-div",
    "file": "mimic-div.jpg",
    "caption": "Ruptured appendiceal diverticulum: mucin dissecting the wall and extending outside the appendix, with mucosal hyperplasia.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 25-26. Slide cites Hsu M et al. Am J Surg Pathol 2009;33:1515."
  },
  {
    "id": "mimic-div-epi",
    "file": "mimic-div-epi.jpg",
    "caption": "Ruptured diverticulum: rare non-neoplastic epithelium within extra-appendiceal mucin.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 27."
  },
  {
    "id": "mimic-endo",
    "file": "mimic-endo.jpg",
    "caption": "Endometriosis with intestinal metaplasia and extracellular mucin mimicking LAMN.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 29-30. Slide cites Misdraji J et al. Am J Surg Pathol 2014;38:698."
  },
  {
    "id": "mimic-endo-ihc",
    "file": "mimic-endo-ihc.jpg",
    "caption": "Endometriosis with intestinal metaplasia: ER (top) and CDX2 (bottom) immunostains.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 31."
  },
  {
    "id": "conv-villous",
    "file": "conv-villous.jpg",
    "caption": "Conventional (colorectal-type) villous adenoma of the appendix.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 32."
  },
  {
    "id": "g2-a",
    "file": "g2-a.jpg",
    "caption": "Mucinous adenocarcinoma, moderately differentiated (G2): low-power view.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 57."
  },
  {
    "id": "g2-b",
    "file": "g2-b.jpg",
    "caption": "Mucinous adenocarcinoma, moderately differentiated (G2): neoplastic glands in mucin pools with high-grade cytology.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 58."
  },
  {
    "id": "g2-c",
    "file": "g2-c.jpg",
    "caption": "Mucinous adenocarcinoma, moderately differentiated (G2): wall involvement (left) and infiltrating high-grade glands (right).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 59-60."
  },
  {
    "id": "g3",
    "file": "g3.jpg",
    "caption": "Signet ring cell carcinoma (more than 50% signet ring cells), poorly differentiated (G3).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 61-62."
  },
  {
    "id": "cyto",
    "file": "cyto.jpg",
    "caption": "Cytologic grade in peritoneal disease: low grade (G1, left) versus high grade (G2, middle and right).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 67."
  },
  {
    "id": "heterog",
    "file": "heterog.jpg",
    "caption": "Grade heterogeneity: low-grade and high-grade epithelium can coexist in one tumor (three fields).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 68-69."
  },
  {
    "id": "mucin-pool",
    "file": "mucin-pool.jpg",
    "caption": "\"Small cellular mucin pool\" pattern of invasion (left), shown with diffuse high-grade cytology (right).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 73-74."
  },
  {
    "id": "inv-glands",
    "file": "inv-glands.jpg",
    "caption": "Infiltrating glands (left) and cribriform growth (right).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 75-76."
  },
  {
    "id": "not-inv",
    "file": "not-inv.jpg",
    "caption": "Isolated glands in stroma with bland cytology are not invasion; best classified as low grade (G1).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 77."
  },
  {
    "id": "organ-inv",
    "file": "organ-inv.jpg",
    "caption": "Organ involvement: infiltrative invasion (left) versus pushing growth, which is not invasion (right).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 78-79."
  },
  {
    "id": "gcc-low",
    "file": "gcc-low.jpg",
    "caption": "Goblet cell adenocarcinoma, low grade: nests and tubules of goblet-like cells with low-grade nuclei.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 83-84."
  },
  {
    "id": "gcc-low2",
    "file": "gcc-low2.jpg",
    "caption": "Low-grade goblet cell adenocarcinoma: C-shaped gland within mucin (left) and tubules with oncocytic cytoplasm (right).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 85. Slide cites Yozu M et al. Am J Surg Pathol 2018;42:898-910."
  },
  {
    "id": "gcc-high1",
    "file": "gcc-high1.jpg",
    "caption": "High-grade features: single infiltrating cells (top), single infiltrating signet ring-like cells (bottom left), and large groups of signet ring-like cells (bottom right).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 87-89."
  },
  {
    "id": "gcc-high2",
    "file": "gcc-high2.jpg",
    "caption": "High-grade features: single-file growth with high-grade nuclei (left) and sheet-like growth (right).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 90-91."
  },
  {
    "id": "gcc-high3",
    "file": "gcc-high3.jpg",
    "caption": "High-grade feature: infiltrating glands with high-grade cytology resembling conventional adenocarcinoma.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 92."
  },
  {
    "id": "stg-tis",
    "file": "stg-tis.jpg",
    "caption": "pTis(LAMN): LAMN confined to the appendiceal wall (left); pushing into the muscularis propria (right).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 35-36."
  },
  {
    "id": "stg-t3",
    "file": "stg-t3.jpg",
    "caption": "pT3: acellular mucin in the subserosa/mesoappendix.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 39."
  },
  {
    "id": "stg-t4a-a",
    "file": "stg-t4a-a.jpg",
    "caption": "pT4a LAMN due to acellular mucin on the serosa.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 41."
  },
  {
    "id": "stg-carry",
    "file": "stg-carry.jpg",
    "caption": "Mucin on the visceral peritoneal surface from carry-over during sectioning (knife artifact): a cause of over-staging.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 43."
  },
  {
    "id": "stg-infl",
    "file": "stg-infl.jpg",
    "caption": "Mucin on the visceral peritoneal surface with inflammatory reaction and neovascularization (true serosal involvement).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 44."
  },
  {
    "id": "stg-t4a-c",
    "file": "stg-t4a-c.jpg",
    "caption": "pT4a LAMN due to cellular mucin.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 45."
  },
  {
    "id": "stg-mesoth",
    "file": "stg-mesoth.jpg",
    "caption": "pT4a LAMN due to acellular mucin associated with mesothelial hyperplasia.",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 46."
  },
  {
    "id": "stg-m1b",
    "file": "stg-m1b.jpg",
    "caption": "Low-grade appendiceal mucinous neoplasm with cellular peritoneal disease (M1b, stage IVA).",
    "credit": "Pai RK. \"An Update on the Diagnosis, Grading, & Staging of Appendiceal Neoplasia.\" University of Pittsburgh Medical Center lecture, slide 71-72."
  },
  {
    "id": "c-clefts",
    "file": "c-clefts.jpg",
    "caption": "Serosal involvement: look in the clefts.",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 5."
  },
  {
    "id": "c-deeper",
    "file": "c-deeper.jpg",
    "caption": "pT4a can be found only on deeper levels: original section (left) and deeper section (right).",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 8."
  },
  {
    "id": "c-pt3-4a",
    "file": "c-pt3-4a.jpg",
    "caption": "Top row: pT3. Bottom row: pT4a (tumor at the serosal surface with inflammatory reaction or erosion).",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 14-17."
  },
  {
    "id": "c-vi",
    "file": "c-vi.jpg",
    "caption": "Venous invasion: orphan arteriole and protruding tongue signs on H&E, with Movat or VVG elastic stains (A-D).",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 22."
  },
  {
    "id": "c-vi-b",
    "file": "c-vi-b.jpg",
    "caption": "Protruding tongue sign (top) and orphan arteriole sign on H&E (bottom left) and elastic stain (bottom right).",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 23-24."
  },
  {
    "id": "c-ln-td",
    "file": "c-ln-td.jpg",
    "caption": "Lymph node (left; 7/7 reviewers) versus tumor deposit (right; 7/7 reviewers).",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 29-30. Slide cites Rock JB et al. Arch Pathol Lab Med 2014;138:636-42."
  },
  {
    "id": "c-td-vi",
    "file": "c-td-vi.jpg",
    "caption": "Discrete tumor focus in pericolic fat (left); a remnant of a large vein identified in the focus (right) makes it venous invasion, not a tumor deposit, under AJCC 8.",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 34-35."
  },
  {
    "id": "c-bud",
    "file": "c-bud.jpg",
    "caption": "Peritumoral tumor budding (high tumor budding score).",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 40."
  },
  {
    "id": "c-itc",
    "file": "c-itc.jpg",
    "caption": "Isolated tumor cell in a lymph node, pT3 N0(i+) colon adenocarcinoma.",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 45."
  },
  {
    "id": "c-trg",
    "file": "c-trg.jpg",
    "caption": "Tumor regression grade 0 to 3 in reading order (top row 0 and 1, bottom row 2 and 3): no viable cancer; single cells or small groups; residual cancer outgrown by fibrosis; extensive residual cancer.",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 49-52."
  },
  {
    "id": "c-mmr",
    "file": "c-mmr.jpg",
    "caption": "MMR IHC: preserved expression (top left), loss (top right), preserved (bottom left), and equivocal (bottom right).",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 62."
  },
  {
    "id": "c-mmr-lynch",
    "file": "c-mmr-lynch.jpg",
    "caption": "MLH1 and PMS2 lost (top row) with MSH2 and MSH6 preserved (bottom row); the slide notes BRAF V600E positive.",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 64."
  },
  {
    "id": "c-mmr-odd",
    "file": "c-mmr-odd.jpg",
    "caption": "Unusual MMR IHC patterns in reading order: punctate nuclear MLH1, nucleolar MSH6, membranous MLH1, and clonal loss of MLH1/PMS2.",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 68-70."
  },
  {
    "id": "c-her2",
    "file": "c-her2.jpg",
    "caption": "HER2 in colorectal carcinoma in reading order: IHC 3+ (positive), 2+ (equivocal, reflex to ISH), 1+ (negative), and FISH with HER2:CEP17 ratio greater than 2.",
    "credit": "Pai RK (Rish K. Pai, MD, PhD). \"Colorectal Carcinoma: CAP/AJCC8 Updates and Beyond.\" Mayo Clinic Arizona; California Society of Pathology lecture, slide 80-84."
  },
  {
    "id": "i-react",
    "file": "i-react.jpg",
    "caption": "Reactive changes, negative for dysplasia: atypia is uniform with surface maturation and active inflammation.",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 30."
  },
  {
    "id": "i-lgd",
    "file": "i-lgd.jpg",
    "caption": "Low-grade dysplasia: non-uniform atypia without surface maturation; nuclei limited to the basal two thirds of the cell.",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 31-32."
  },
  {
    "id": "i-lgd-bx",
    "file": "i-lgd-bx.jpg",
    "caption": "Random sigmoid biopsies: non-uniform cytologic change, diagnosed as invisible low-grade dysplasia.",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 33-34."
  },
  {
    "id": "i-hgd",
    "file": "i-hgd.jpg",
    "caption": "High-grade dysplasia: marked pleomorphism, loss of polarity, and full-thickness nuclear stratification (three examples).",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 37-39."
  },
  {
    "id": "i-hgd-arch",
    "file": "i-hgd-arch.jpg",
    "caption": "High-grade dysplasia based on both cytology and architecture.",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 40."
  },
  {
    "id": "i-ind",
    "file": "i-ind.jpg",
    "caption": "Indefinite for dysplasia: cytology concerning for low-grade dysplasia but severely inflamed (left); concerning for high-grade dysplasia but limited to crypt bases (right).",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 43-44."
  },
  {
    "id": "i-ind-b",
    "file": "i-ind-b.jpg",
    "caption": "Indefinite for dysplasia: cytologic atypia limited to the crypt bases.",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 45-46."
  },
  {
    "id": "i-p53",
    "file": "i-p53.jpg",
    "caption": "H&E (left) and abnormal p53 (diffuse strong nuclear staining, right).",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 48."
  },
  {
    "id": "i-p53-b",
    "file": "i-p53-b.jpg",
    "caption": "Atypia limited to crypt bases (left) with p53 immunostain (right) used to resolve indefinite for dysplasia versus high-grade dysplasia.",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 50-51."
  },
  {
    "id": "i-villous",
    "file": "i-villous.jpg",
    "caption": "Villous and hypermucinous dysplasia: villous architecture with abundant mucin; \"bottom-up\" atypia with surface maturation (three views).",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 54-56."
  },
  {
    "id": "i-muc-ca",
    "file": "i-muc-ca.jpg",
    "caption": "Mucinous adenocarcinoma arising from villous and hypermucinous dysplasia.",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 57."
  },
  {
    "id": "i-villous-p53",
    "file": "i-villous-p53.jpg",
    "caption": "Preoperative biopsy read as low-grade dysplasia with villous features (left) with abnormal strong p53 (right).",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 59-60."
  },
  {
    "id": "i-tubulo",
    "file": "i-tubulo.jpg",
    "caption": "Low-grade tubuloglandular adenocarcinoma arising from invisible low-grade dysplasia: haphazard well-formed glands without desmoplasia; pT3 tumor (three views).",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 62-64."
  },
  {
    "id": "i-serr",
    "file": "i-serr.jpg",
    "caption": "Serrated polyp, unclassifiable (possible TSA) in IBD, and the same lesion with invasive adenocarcinoma (three views).",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 66-68."
  },
  {
    "id": "i-sec",
    "file": "i-sec.jpg",
    "caption": "Visible polypoid lesion with low-grade dysplasia associated with serrated epithelial changes (top); endoscopically unresectable lesion with high-grade dysplasia (bottom).",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 72-73."
  },
  {
    "id": "i-sec-case",
    "file": "i-sec-case.jpg",
    "caption": "Serrated epithelial changes without dysplasia in a quiescent colitis polyp.",
    "credit": "Pai RK (Reetesh K. Pai, MD). \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management.\" University of Pittsburgh Medical Center lecture, slide 94-95."
  }
];
export const entityFigs: Record<string, string[]> = {
  "app-lamn": [
    "lamn-circ",
    "lamn-loss",
    "lamn-arch",
    "lamn-div",
    "lamn-acell",
    "hamn-low",
    "hamn-cyto"
  ],
  "app-serrated": [
    "ssl-nodys",
    "ssl-lgd"
  ],
  "app-mimics": [
    "mimic-div",
    "mimic-div-epi",
    "mimic-endo",
    "mimic-endo-ihc"
  ],
  "app-adenoma": [
    "conv-villous"
  ],
  "app-adenoca": [
    "g2-a",
    "g2-b",
    "g2-c",
    "g3",
    "cyto",
    "heterog",
    "mucin-pool",
    "inv-glands",
    "not-inv",
    "organ-inv"
  ],
  "app-gca": [
    "gcc-low",
    "gcc-low2",
    "gcc-high1",
    "gcc-high2",
    "gcc-high3"
  ],
  "crc-ibd": [
    "i-react",
    "i-lgd",
    "i-lgd-bx",
    "i-hgd",
    "i-hgd-arch",
    "i-ind",
    "i-ind-b",
    "i-p53",
    "i-p53-b",
    "i-villous",
    "i-muc-ca",
    "i-villous-p53",
    "i-tubulo",
    "i-serr",
    "i-sec",
    "i-sec-case"
  ]
};
export const panelFigs: Record<string, string[]> = {
  "appx-staging": [
    "stg-tis",
    "stg-t3",
    "stg-t4a-a",
    "stg-carry",
    "stg-infl",
    "stg-t4a-c",
    "stg-mesoth",
    "stg-m1b"
  ],
  "crc-report": [
    "c-clefts",
    "c-deeper",
    "c-pt3-4a",
    "c-vi",
    "c-vi-b",
    "c-ln-td",
    "c-td-vi",
    "c-bud",
    "c-itc",
    "c-trg"
  ],
  "crc-mmr": [
    "c-mmr",
    "c-mmr-lynch",
    "c-mmr-odd"
  ],
  "crc-her2": [
    "c-her2"
  ]
};
export const supplements: Record<string, string[]> = {
  "app-lamn": [
    "PSOGI/WHO definition: mucinous neoplasm with low-grade cytology plus any of: loss of lamina propria and muscularis mucosae, submucosal fibrosis, \"pushing invasion\" (expansile or diverticulum-like growth), dissection of acellular mucin in the wall, or mucin and/or neoplastic cells outside the appendix (Reetesh Pai)",
    "Epithelial growth may be undulating, flattened, or villous; the changes are usually circumferential (Reetesh Pai)",
    "Most are incidental; about 60% present with acute appendicitis (Reetesh Pai)",
    "HAMN is a new, very rare category: high-grade cytology without infiltrative invasion; submit the entire appendix to evaluate for invasion and for cellular deposits on the serosa (Reetesh Pai)",
    "Staging pitfalls (pTis, pT3, pT4a acellular vs cellular mucin, carry-over artifact) are illustrated in the panel \"LAMN staging (AJCC 8): practical pitfalls\" below (Reetesh Pai)"
  ],
  "app-serrated": [
    "Serrated polyp/lesion = prominent luminal \"sawtooth\" infolding, confined to the mucosa, with lamina propria and muscularis mucosae retained; histologically resembles the colorectal counterparts (Reetesh Pai)",
    "Preferred PSOGI/WHO term: serrated polyp/lesion with or without dysplasia; dysplastic lesions can resemble a traditional serrated adenoma (Reetesh Pai)",
    "Acute appendicitis with mucosal hyperplasia is a common mimic; see the histology comparison table above (Reetesh Pai)"
  ],
  "app-adenoma": [
    "Colorectal-type (conventional) adenoma is rare in the appendix; it lacks the mural remodeling of LAMN (Reetesh Pai)"
  ],
  "app-adenoca": [
    "Grade by AJCC 8 / WHO 5th: G1 (low cytologic grade, no infiltrative invasion; corresponds to LAMN), G2 (high cytologic grade without signet ring cells), G3 (high cytologic grade, usually with signet ring cells); G2 and G3 are considered high grade (Reetesh Pai)",
    "High-grade cytology uses the same criteria as the rest of the GI tract: nuclear enlargement and rounding, hyperchromasia, irregular chromatin, macronucleoli, increased mitoses, loss of polarity (Reetesh Pai)",
    "G2 tumors: usually high cellularity at 2x, destructive infiltrative stromal or organ invasion, and a common \"small cellular mucin pool\" pattern of invasion; lymph node metastases in about 20% (Reetesh Pai)",
    "Isolated bland glands in stroma are not invasion (classify as G1); pushing growth into an organ is not infiltrative invasion (Reetesh Pai)",
    "Grade heterogeneity is common; a small biopsy may sample only low-grade areas, and low-grade disease can recur as G2 (Reetesh Pai)",
    "Peritoneal grade drives outcome: if primary and peritoneal grades differ, assign the peritoneal grade (low-grade LAMN with G2 peritoneal disease is G2; focal high-grade cytology in the primary with G1 peritoneal disease is G1) (Reetesh Pai)",
    "Stage IV peritoneal disease, 5-year survival: G1 about 70-85%, G2 about 30-60%, G3 about 20-30% (Reetesh Pai)",
    "Therapy: low-grade (G1) peritoneal disease benefits from cytoreductive surgery with HIPEC and not from systemic chemotherapy; high-grade (G2/G3) disease is usually treated with systemic chemotherapy, with CRS-HIPEC at some centers (Reetesh Pai)",
    "Molecular by grade (G1/G2/G3): KRAS 61%/72%/19%; GNAS 35%/37%/13%; BRAF 0% in all (Reetesh Pai)"
  ],
  "app-gca": [
    "WHO 5th edition abandons \"carcinoid\" terminology; at least a component of classic low-grade tumor is required, and neuroendocrine immunostains are not needed for the diagnosis (Reetesh Pai)",
    "Low-grade features: low-grade nuclei, small rounded nests or tubules (compressed tubules in the muscularis propria), extracellular mucin, and non-mucinous tubules with oncocytic cytoplasm (Reetesh Pai)",
    "High-grade features: high-grade nuclei, single cells or signet ring-like cells, large aggregates of signet ring-like cells, fused anastomosing clusters, sheet-like growth, and infiltrating glands resembling conventional adenocarcinoma (Reetesh Pai)",
    "WHO 5th grade by proportion of low-grade component: G1 more than 75%, G2 50-75%, G3 less than 50% (outcomes in the table below) (Reetesh Pai)"
  ],
  "app-mimics": [],
  "crc-ssl": [
    "Sporadic MMR deficiency arises through the serrated pathway: MLH1 promoter hypermethylation with BRAF V600E (Rish Pai)"
  ],
  "crc-adenoca": [
    "CAP/AJCC 8 reporting rules (pT4a vs pT3, venous invasion, tumor deposits, budding, ITC, regression grade), MMR IHC interpretation, and HER2 criteria are in the panels directly below, with images (Rish Pai)",
    "Universal MMR/MSI testing of all colorectal carcinomas is the goal; MMR deficiency is prognostic and predicts benefit from checkpoint inhibitors, and most oncologists do not give adjuvant chemotherapy for MMR-deficient stage II tumors (Rish Pai)"
  ],
  "crc-ibd": [
    "Report with four categories: negative, indefinite, low-grade, or high-grade dysplasia; do not use mild, moderate, or severe (Reetesh Pai)",
    "Reproducibility is moderate: overall kappa 0.3-0.4 (best for high-grade, about 0.5-0.6; worst for low-grade and indefinite, about 0.2-0.3); invisible dysplasia should be confirmed by a second pathologist (Reetesh Pai)",
    "Features guiding the grade: surface maturation (important), cytologic atypia, glandular architecture, and inflammation; they occur on a continuum, and the overall combination decides (Reetesh Pai)",
    "p53 immunostain (clone DO-7) is not routine: use it when high-grade dysplasia is suspected but inflammation interferes, when atypia is limited to crypt bases or a few crypts, and for villous and hypermucinous variants; abnormal = strong diffuse nuclear staining (more common) or complete loss (Reetesh Pai)",
    "Indefinite for dysplasia: if atypia is limited to crypt bases or inflammation is severe, treat inflammation and repeat colonoscopy with extensive biopsies (Reetesh Pai)",
    "Villous and hypermucinous dysplasia shows \"bottom-up\" atypia with surface maturation and subtle nuclear change; if no endoscopic lesion is present, report at least indefinite for dysplasia with villous features and recommend repeat extensive sampling (Reetesh Pai)",
    "Low-grade tubuloglandular adenocarcinoma is a very well-differentiated variant without desmoplasia; it may arise from invisible low-grade dysplasia and can progress to conventional adenocarcinoma (Reetesh Pai)",
    "Mucinous and signet ring cell adenocarcinomas are common in IBD (Reetesh Pai)",
    "Serrated lesions in IBD: hyperplastic polyps carry no dysplasia risk; SSL and TSA-like lesions probably increase the risk of visible dysplasia; the significance of serrated epithelial change is uncertain (definition table below) (Reetesh Pai)"
  ]
};
export const appxHisto = {
  "head": [
    "Histology",
    "Serrated polyp/lesion (SSL)",
    "LAMN",
    "HAMN"
  ],
  "rows": [
    [
      "Architecture",
      "Serrated (sawtooth) crypts with luminal infolding; dilated crypt bases, L- or inverted T-shaped; serration extends to the crypt base",
      "Flat, undulating, villous, or filiform mucinous epithelium; usually circumferential",
      "Same low-power architecture as LAMN; micropapillary or cribriform growth may appear"
    ],
    [
      "Epithelium and cytology",
      "Non-dysplastic: goblet cells plus non-goblet cells with microvesicular mucin; small basal nuclei",
      "Tall mucin-rich cells; basal, mildly enlarged hyperchromatic nuclei; few mitoses or apoptoses (low grade)",
      "Unequivocal high-grade features in at least 10% of cells: piling, nuclear enlargement and rounding, macronucleoli, loss of polarity, frequent mitoses, necrosis"
    ],
    [
      "Lamina propria",
      "Retained",
      "Reduced or lost; lymphoid tissue lost",
      "Reduced or lost"
    ],
    [
      "Muscularis mucosae",
      "Intact",
      "Focally disrupted or lost",
      "Focally disrupted or lost"
    ],
    [
      "Wall",
      "Layers clearly separated; no mural change",
      "Pushing or diverticulum-like growth, dissecting acellular mucin, submucosal fibrosis, hyalinization, calcification",
      "Same wall changes as LAMN"
    ],
    [
      "Extra-appendiceal mucin or cells",
      "None",
      "May be present: acellular or with neoplastic epithelium",
      "May be present; look for cellular deposits on the serosa"
    ],
    [
      "Infiltrative invasion",
      "None",
      "None (otherwise mucinous adenocarcinoma)",
      "None (otherwise mucinous adenocarcinoma)"
    ],
    [
      "Dysplasia",
      "With or without (conventional, serrated, TSA-like, or NOS)",
      "Low grade by definition",
      "High grade by definition"
    ],
    [
      "Circumferential extent",
      "Hyperplastic polyp: incomplete circumference; SSL: circumferential",
      "Circumferential",
      "Circumferential"
    ],
    [
      "Molecular",
      "KRAS more than BRAF; MMR deficiency not prominent",
      "KRAS 60-90%, GNAS 50-60%",
      "KRAS common, GNAS variable"
    ],
    [
      "Staging",
      "Cured by appendectomy",
      "pTis(LAMN) if confined to the wall; pT3 and pT4a with subserosal or serosal mucin; M1a/M1b for peritoneal disease",
      "Staged like adenocarcinoma"
    ],
    [
      "Main mimic",
      "Post-inflammatory mucosal hyperplasia (goblet-rich, Paneth cells, preserved lamina propria)",
      "Ruptured diverticulum, endometriosis with intestinal metaplasia, mucinous adenoma",
      "Mucinous adenocarcinoma (destructive invasion, desmoplasia)"
    ],
    [
      "Sampling",
      "Examine circumferential extent and crypt bases",
      "Submit the entire appendix",
      "Submit the entire appendix"
    ]
  ]
};
export const appxMimics = {
  "head": [
    "Mimic",
    "Key histology",
    "Helpful clue",
    "Behavior (lecture series)"
  ],
  "rows": [
    [
      "Ruptured appendiceal diverticulum",
      "Mucosal hyperplasia in most; mucin dissecting the wall and extending outside; rare benign epithelium within mucin",
      "Locate the diverticulum; benign epithelium in mucin",
      "None of 11 patients progressed to pseudomyxoma peritonei"
    ],
    [
      "Endometriosis with intestinal metaplasia",
      "Intestinal-type mucin-rich epithelium with copious extracellular mucin",
      "Areas of conventional endometriosis; ER and CDX2",
      "No progression to pseudomyxoma peritonei"
    ],
    [
      "Acute appendicitis with mucosal hyperplasia",
      "Goblet-rich hyperplastic mucosa with Paneth cells and inflamed, preserved lamina propria",
      "Circumferential hyperplasia is not SSL",
      "Benign"
    ],
    [
      "Conventional villous adenoma",
      "Colorectal-type villous adenoma without mural remodeling",
      "No mucin dissection of the wall",
      "Rare"
    ]
  ]
};
export const appxGrade = {
  "head": [
    "Grade (AJCC 8 / WHO 5th)",
    "Definition",
    "5-year overall survival (stage IV)",
    "KRAS / GNAS"
  ],
  "rows": [
    [
      "G1, well differentiated",
      "Low cytologic grade without infiltrative invasion (corresponds to LAMN); low-grade peritoneal disease",
      "About 70-85%",
      "61% / 35%"
    ],
    [
      "G2, moderately differentiated",
      "High cytologic grade without signet ring cells",
      "About 30-60%",
      "72% / 37%"
    ],
    [
      "G3, poorly differentiated",
      "High cytologic grade, usually with signet ring cells (WHO: mucinous with at least 10% signet ring cells)",
      "About 20-30%",
      "19% / 13%"
    ]
  ]
};
export const gcaGrade = {
  "head": [
    "WHO 5th grade",
    "Low-grade component",
    "5-year survival",
    "Presentation",
    "Management"
  ],
  "rows": [
    [
      "G1, low grade",
      "More than 75%",
      "About 80%",
      "Most stage I or II",
      "Right hemicolectomy for pT3, pT4, or positive margin; consider oophorectomy; CRS-HIPEC for intraperitoneal spread is beneficial"
    ],
    [
      "G2, intermediate",
      "50-75%",
      "About 50%",
      "30-40% metastatic",
      "Not specified in the lecture"
    ],
    [
      "G3, high grade",
      "Less than 50%",
      "About 30%",
      "50-70% metastatic",
      "Systemic chemotherapy; CRS-HIPEC likely does not improve survival"
    ]
  ]
};
export const ibdDesc = {
  "head": [
    "AGA (2010)",
    "SCENIC (2015)"
  ],
  "rows": [
    [
      "Flat dysplasia",
      "Invisible dysplasia"
    ],
    [
      "DALM, adenoma-like",
      "Visible dysplasia with distinct borders"
    ],
    [
      "DALM, non-adenoma-like",
      "Visible dysplasia with indistinct borders"
    ]
  ]
};
export const ibdReactive = {
  "head": [
    "Feature",
    "Reactive changes (negative)",
    "Low-grade dysplasia"
  ],
  "rows": [
    [
      "Shared features",
      "Mitoses, hyperchromasia, nuclear enlargement, crowding and stratification",
      "Mitoses, hyperchromasia, nuclear enlargement, crowding and stratification"
    ],
    [
      "Surface maturation",
      "Present",
      "Absent"
    ],
    [
      "Distribution of atypia",
      "Uniform and diffuse",
      "Non-uniform"
    ],
    [
      "Inflammation",
      "Active",
      "Minimal"
    ]
  ]
};
export const ibdLgdHgd = {
  "head": [
    "Feature",
    "Low-grade dysplasia",
    "High-grade dysplasia"
  ],
  "rows": [
    [
      "Nuclei",
      "Uniform atypia and polarity; limited to the basal two thirds of the cell; small nucleoli if any",
      "Marked pleomorphism; loss of polarity; full-thickness stratification to the cell surface; prominent nucleoli may be present"
    ],
    [
      "Architecture",
      "Dysplastic epithelium conforms to the shape of the background crypts; crowding or cribriform pattern not required",
      "Crowding or cribriform pattern may be present but is not required; can be diagnosed on cytology alone"
    ],
    [
      "Reporting",
      "Negative, indefinite, low-grade, high-grade (never mild, moderate, or severe)",
      "Same categories"
    ]
  ]
};
export const ibdSerr = {
  "head": [
    "Feature",
    "Serrated epithelial change",
    "Hyperplastic polyp",
    "Sessile serrated lesion"
  ],
  "rows": [
    [
      "Architecture",
      "Distorted crypts; some do not reach the muscularis mucosae; goblet cell-rich",
      "Straight crypts that reach the muscularis mucosae",
      "L-shaped or inverted T-shaped crypts that reach the muscularis mucosae"
    ],
    [
      "Extent of serration",
      "Crypt bases and surface",
      "Surface to mid-crypt, not the bases",
      "Crypt bases and surface"
    ],
    [
      "Significance in IBD",
      "Uncertain; correlate with endoscopy and continue surveillance",
      "No dysplasia risk",
      "Probably higher risk of visible dysplasia"
    ]
  ]
};
export const appxStaging: string[] = [
  "pTis(LAMN): LAMN confined to the appendiceal wall; mucin or mucinous epithelium may extend into the muscularis propria; T1 and T2 do not apply to LAMN (Reetesh Pai)",
  "Entire appendix must be submitted; pTis(LAMN) patients do not develop recurrence and are essentially cured by appendectomy (Reetesh Pai)",
  "pT3: acellular mucin in the subserosa or mesoappendix (Reetesh Pai)",
  "pT4a: acellular mucin or mucinous epithelium involving the serosa of the appendix or mesoappendix; pT4b: adjacent organs or structures (luminal or mural spread into the cecum does not count) (Reetesh Pai)",
  "Peritoneal recurrence after pT4a LAMN: about 3% (2 of 58) when only acellular mucin is present versus about 36% when cellular mucin is present (Reetesh Pai)",
  "Over-staging trap: acellular mucin can be carried onto the serosa by the knife during sectioning; the images show mucin on the serosa with inflammatory reaction, neovascularization, or mesothelial hyperplasia as true serosal involvement (Reetesh Pai)",
  "M1a: intraperitoneal acellular mucin; M1b: peritoneal metastasis including mucinous deposits with tumor cells (also surfaces of bowel, ovary, liver, spleen); M1c: non-peritoneal sites (Reetesh Pai)",
  "Acellular peritoneal mucin has a low recurrence risk compared with cellular disease (series of 19 patients: no recurrences at median follow-up of 49 months) (Reetesh Pai)"
];
export const mmrPatterns: string[] = [
  "Punctate or speckled nuclear MLH1: usually with PMS2 loss and BRAF V600E or MLH1 methylation; likely technical (Rish Pai)",
  "Nucleolar MSH6 or membranous MLH1: not evidence of preserved expression; perform MSI PCR (Rish Pai)",
  "Clonal loss of MLH1 and PMS2: abrupt loss in large tumor areas from MLH1 promoter methylation in a clone (Rish Pai)",
  "Concurrent loss of MLH1, PMS2, and MSH6: MSH6 loss is often a secondary somatic mutation of coding mononucleotide repeats; germline mutation is unlikely, but counseling is still advised (Rish Pai)",
  "Decreased MSH6 after rectal cancer therapy: test the pre-treatment biopsy when available (Rish Pai)"
];
export const ibdBullets: string[] = [
  "Visible dysplasia (80-90%) is found on targeted biopsies; invisible dysplasia (10-20%) on random biopsies without a visible lesion (Reetesh Pai)",
  "Shape: polypoid (2.5 mm or more of protrusion; pedunculated or sessile) versus nonpolypoid (up to 2.5 mm; superficial elevated, flat, or depressed) (Reetesh Pai)",
  "Endoscopically resectable: distinct margins, appears completely removed, histology consistent with complete removal (not possible if piecemeal), and adjacent biopsies free of dysplasia (Reetesh Pai)",
  "Sporadic adenoma versus colitis-associated polypoid dysplasia no longer matters if the polyp can be removed endoscopically (Reetesh Pai)",
  "Surveillance begins 8 years after symptom onset (at diagnosis in PSC), repeated about every 1-3 years; high-definition colonoscopy, with chromoendoscopy suggested (Reetesh Pai)",
  "Dysplasia in IBD carries moderate interobserver agreement; low-grade dysplasia is the most difficult call (Reetesh Pai)"
];
export const crcReport: [string, string][] = [
  [
    "pT4a versus pT3",
    "pT4a: tumor at the serosal surface with inflammatory reaction, mesothelial hyperplasia, and/or erosion or ulceration; free tumor cells on the serosa with underlying ulceration; or perforation with tumor continuous with the serosa through inflammation. About 20% of pT3 tumors are probably pT4a: look in clefts and cut deeper levels"
  ],
  [
    "Tumor within 1 mm of the serosa",
    "With serosal reaction, 46% had tumor cells in serosal scrapings and 11% peritoneal recurrence. Practical approach: a small rind of fibrosis = pT3; only fibrin and inflammatory cells between tumor and surface = pT4a"
  ],
  [
    "Venous invasion",
    "Small vessel: thin-walled, no smooth muscle or elastic lamina. Venous (large vessel): smooth muscle layer or elastic lamina, or a circumscribed nodule surrounded by an elastic lamina. Classify as intramural or extramural. Elastic stains raise detection (orphan arteriole and protruding tongue signs)"
  ],
  [
    "Tumor deposit versus lymph node (AJCC 8)",
    "Deposit: tumor focus in pericolorectal fat or mesentery without identifiable lymph node tissue, vascular, or neural structure (pN1c if no nodal metastasis). Lymph node: round, thick capsule, peripheral lymphoid follicles or lymphocyte rim. A focus containing a large vein or nerve remnant is not a deposit"
  ],
  [
    "Tumor budding (CAP)",
    "Report buds per 0.785 mm2 (a 20x field of 0.95 mm2 divided by 1.21): low less than 5, intermediate 5-9, high 10 or more. Cutoff for pT1 polyps 5 or more; for resections 10 or more"
  ],
  [
    "Isolated tumor cells",
    "Up to 0.2 mm: pN0(i+); larger than 0.2 to 2.0 mm: pN1 (no pN1mi category). CAP: identify on H&E only; cytokeratin immunostains are not recommended"
  ],
  [
    "Treatment effect (CAP)",
    "Score 0 no viable cancer; 1 single cells or small groups; 2 residual cancer outgrown by fibrosis; 3 extensive residual cancer. Submit the entire ulcer or scar when no tumor is evident. In 538 rectal cancers, regression grade predicted survival independent of stage"
  ]
];
export const mmrRows: [string, string][] = [
  [
    "Interpretation",
    "Preserved if more than 10% of tumor nuclei stain; fewer than 10% is equivocal (repeat or reflex to MSI PCR); call loss only with complete absence of staining; use normal crypt bases or lymphocytes as internal control"
  ],
  [
    "Loss of MLH1 and PMS2",
    "MLH1 defect: sporadic (MLH1 promoter methylation with BRAF V600E) or Lynch syndrome; test BRAF V600E or MLH1 methylation"
  ],
  [
    "Loss of MSH2 and MSH6",
    "MSH2 (or EPCAM): suggests Lynch syndrome; genetic counseling"
  ],
  [
    "Isolated MSH6 loss",
    "MSH6: suggests Lynch syndrome"
  ],
  [
    "Isolated PMS2 loss",
    "PMS2 or MLH1: suggests Lynch syndrome"
  ],
  [
    "Reporting",
    "Write 'preserved expression' or 'loss of expression' rather than positive or negative; state the MSS or MSI-high implication"
  ],
  [
    "Clinical use",
    "Lynch screening (universal testing endorsed), prognosis, and prediction of response to PD-1 checkpoint inhibitors (MMR deficiency; PD-L1 staining is not used to select colorectal patients outside trials)"
  ]
];
export const her2Rows: [string, string][] = [
  [
    "Who to test",
    "RAS wild-type colorectal carcinoma (about 5% of KRAS wild-type tumors are HER2 positive)"
  ],
  [
    "Positive",
    "IHC 3+ (strong complete or basolateral/lateral membranous staining, visible at 2x-4x) in more than 50% of cells, or IHC 2+ with HER2:CEP17 ratio above 2.0 in more than 50% of cells"
  ],
  [
    "Equivocal",
    "IHC 2+ in more than 50% of cells: reflex to ISH"
  ],
  [
    "Negative",
    "IHC 0, 1+ in any proportion, or 2+ in less than 50% of cells"
  ],
  [
    "Pre-analytic",
    "At least 5 biopsy fragments (preferably 6-8) because of heterogeneity; formalin within 1 hour; 10% neutral buffered formalin for 6-72 hours"
  ],
  [
    "Platform",
    "Ventana 4B5 performed better than HercepTest against ISH in the HERACLES trial"
  ],
  [
    "Therapy",
    "Trastuzumab plus lapatinib: 59% disease control in a phase 2 trial"
  ]
];
