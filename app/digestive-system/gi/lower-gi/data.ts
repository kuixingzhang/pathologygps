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
  ],
  appendix: [
    "Mucinous lesions form a ladder: mucinous adenoma (intact muscularis mucosae) → LAMN → HAMN (≥10% high-grade cells) → mucinous adenocarcinoma (destructive invasion).",
    "LAMN/HAMN: pushing or diverticulum-like growth, loss of lamina propria, mural fibrosis or mucin, and/or extra-appendiceal mucin. No infiltrative invasion.",
    "Submit the entire appendix for any mucinous lesion. Do not spread luminal mucin onto the serosa.",
    "Serrated lesions: do not diagnose on circumferential post-inflammatory hyperplasia (goblet-rich, Paneth cells, lamina propria).",
    "Goblet cell adenocarcinoma: amphicrine-like, goblet-like and neuroendocrine/Paneth-like cells admixed. Three-tier grade by proportion; staged as adenocarcinoma.",
    "Peritoneal mucin: record acellular (pM1a) vs cellular (pM1b); grade drives outcome.",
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
