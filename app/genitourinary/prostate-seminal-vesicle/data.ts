export type OrganId = "epi" | "stromal" | "ref" | "sv";

export type Entity = {
  id: string;
  organ: OrganId;
  name: string;
  group: string;
  tag: string;
  site: string;
  figs: string[];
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

export type Fig = { id: string; file: string; caption: string; credit: string };
export type Organ = { id: OrganId; n: number; label: string; sub: string; hasEntities: boolean };

export const groups = [
  "Benign / precursor",
  "Intraductal",
  "Acinar",
  "Ductal",
  "Treatment-related NE",
  "Squamous / adenosquamous",
  "Basal cell",
  "Stromal",
  "Seminal vesicle: glandular",
  "Seminal vesicle: squamous",
  "Seminal vesicle: mixed",
] as const;
export const organs: Organ[] = [
 {
  "id": "epi",
  "n": 1,
  "label": "Prostate: Epithelial Tumors",
  "sub": "Benign, precursor, intraductal, acinar, ductal, neuroendocrine, squamous, and basal cell neoplasms",
  "hasEntities": true
 },
 {
  "id": "stromal",
  "n": 2,
  "label": "Prostate: Stromal Tumors",
  "sub": "Prostate-specific stromal tumors",
  "hasEntities": true
 },
 {
  "id": "ref",
  "n": 3,
  "label": "Prostate: Grading, Ancillary & Workflow",
  "sub": "WHO5 changes, grading, testing, imaging, treatment effects, staging, and sign-out",
  "hasEntities": false
 },
 {
  "id": "sv",
  "n": 4,
  "label": "Seminal Vesicle Tumors",
  "sub": "Cystadenoma, adenocarcinoma, squamous cell carcinoma, and mixed epithelial and stromal tumor",
  "hasEntities": true
 }
];
export const overview: string[] = [
 "Scope: WHO 5th edition tumors of the prostate (epithelial and prostate-specific stromal) and of the seminal vesicle, followed by prostate grading, ancillary, imaging, treatment-effect, and reporting panels.",
 "Terminology follows WHO5: 'subtype' replaces 'variant'; low-grade PIN and cribriform HGPIN are no longer entities (use atypical intraductal proliferation); IDC-P is viewed as two entities; PIN-like carcinoma is an acinar subtype; ductal adenocarcinoma remains a separate type.",
 "Prostate cancer diagnosis is primarily morphologic (infiltrative growth, absent basal cells, nuclear atypia); IHC (NKX3.1, AMACR, p63/HMWCK) supports but does not replace morphology.",
 "Grade with the Gleason system and WHO/ISUP grade groups; report percentage of pattern 4 in GG2/GG3 biopsies and invasive cribriform carcinoma; always note IDC-P and ductal features; do not grade hormone-treated tumors.",
 "Seminal vesicle tumors are rare; secondary involvement (especially direct extension from prostatic carcinoma, pT3b) is far more common, so establish the epicenter and exclude secondary tumors first.",
 "Open an entity card for clinical features, gross, diagnostic criteria, histology, IHC, molecular findings, prognosis and staging, differential diagnosis, pitfalls, and images."
];
export const glance: Record<OrganId, string[]> = {
 "epi": [
  "Acinar adenocarcinoma is about 95% of cases; grade with Gleason and grade groups, and report pattern 4 percentage and invasive cribriform carcinoma.",
  "IDC-P is ominous: usually accompanies high-grade, high-volume invasive carcinoma; isolated IDC-P on biopsy is not graded.",
  "HGPIN keeps at least a discontinuous basal layer; PIN-like carcinoma lacks basal cells.",
  "Ductal adenocarcinoma (> 50% ductal at prostatectomy; 'adenocarcinoma with ductal features' on biopsy) is aggressive and understaged.",
  "t-NEPC follows androgen-deprivation therapy; do not Gleason grade the neuroendocrine component."
 ],
 "stromal": [
  "STUMP: atypical stroma without sarcoma features; behavior unpredictable (about 15% recur).",
  "Stromal sarcoma: increased or atypical mitoses, necrosis, marked hypercellularity; metastasizes to bone and lung.",
  "Exclude sarcomatoid carcinoma and other mesenchymal tumors with targeted IHC."
 ],
 "ref": [
  "WHO5 changes, Gleason patterns and grade groups, clinical significance, biopsy reporting, benign mimics, IHC, imaging, focal therapy, treatment effects, staging and prognosis, molecular testing, epidemiology, workflow, and sign-out."
 ],
 "sv": [
  "Primary seminal vesicle tumors are 'pathological curiosities'; secondary involvement is much more common.",
  "Primary adenocarcinoma: PAX8, CK7, CEA, and CA125 positive; prostate and urothelial markers negative; diagnosis of exclusion.",
  "Cystadenoma has a bland cuboidal lining and scant stroma; MEST has a prominent, often hypercellular ER/PR-positive stroma.",
  "Squamous cell carcinoma requires a seminal vesicle epicenter and no glandular differentiation."
 ]
};
export const rulesHeader = [
 "Finding",
 "Think of / do",
 "Why it matters"
];
export const rules: string[][] = [
 [
  "Infiltrative small glands, absent basal cells, prominent nucleoli",
  "Acinar adenocarcinoma; confirm with p63/HMWCK in small foci",
  "Basal cells are absent in invasive carcinoma; patchy basal cells suggest adenosis"
 ],
 [
  "Solid or dense cribriform growth within ducts with basal cells present",
  "IDC-P; use basal cell IHC if isolated on biopsy",
  "Adverse prognosis; isolated IDC-P is not graded"
 ],
 [
  "Intraductal proliferation more complex than HGPIN but short of IDC-P",
  "Atypical intraductal proliferation; consider re-biopsy",
  "Cribriform HGPIN is no longer a separate entity"
 ],
 [
  "Crowded flat or tufted large glands without basal cells",
  "PIN-like carcinoma (Gleason 3+3=6)",
  "Mimics HGPIN; lack of basal cells separates them"
 ],
 [
  "Papillae with fibrovascular cores, tall pseudostratified cells, slit-like cribriform lumina",
  "Ductal adenocarcinoma (> 50% at prostatectomy; 'with ductal features' on biopsy)",
  "Aggressive and often understaged; ductal pattern 4, comedonecrosis pattern 5"
 ],
 [
  "Small cell or large cell neuroendocrine carcinoma after androgen-deprivation therapy",
  "Treatment-related neuroendocrine prostatic carcinoma",
  "Median survival about 7 months; do not grade neuroendocrine component"
 ],
 [
  "Malignant squamous and glandular components",
  "Adenosquamous carcinoma; exclude urothelial carcinoma with divergent differentiation",
  "Aggressive; pure squamous carcinoma lacks a glandular component"
 ],
 [
  "Basaloid cells with adenoid cystic or cribriform pattern, MYB::NFIB",
  "Adenoid cystic (basal cell) carcinoma",
  "Potentially aggressive; distinguish from basal cell hyperplasia"
 ],
 [
  "Hypercellular atypical stroma without nodularity",
  "STUMP versus stromal sarcoma; sample extensively",
  "Behavior is unpredictable; sarcoma needs mitoses, necrosis, pleomorphism"
 ],
 [
  "Metastatic carcinoma of unknown origin",
  "NKX3.1 panel (PSA, PAP, PSMA); AMACR is not specific",
  "NKX3.1 is more sensitive and specific than PSA"
 ],
 [
  "Mass centered in seminal vesicle with malignant glands, PAX8+, CK7+, CA125+, prostate and urothelial markers negative",
  "Primary seminal vesicle adenocarcinoma (diagnosis of exclusion)",
  "Direct extension from prostate, bladder, or rectum is much more common"
 ],
 [
  "Bland cuboidal-lined cysts, scant stroma, seminal vesicle location",
  "Seminal vesicle cystadenoma",
  "Local excision is curative"
 ],
 [
  "Biphasic tumor with prominent hypercellular ER/PR-positive stroma and benign cysts",
  "Mixed epithelial and stromal tumor",
  "Rare tumors show stromal atypia and may behave malignantly"
 ],
 [
  "Spotty atypia, lipochrome pigment, and hyperchromasia in small acini on prostate biopsy",
  "Benign seminal vesicle epithelium; confirm with prostate markers",
  "Avoid overdiagnosis of prostatic adenocarcinoma"
 ]
];
export const figures: Fig[] = [
 {
  "id": "hgpin-ddx",
  "file": "hgpin-ddx.jpg",
  "caption": "HGPIN: morphologic patterns (tufted, flat, micropapillary).",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 47 (original image source not stated on the slide; contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "idcp-criteria",
  "file": "idcp-criteria.jpg",
  "caption": "IDC-P diagnostic criteria: dense cribriform or solid growth expanding ducts, or nuclei ≥ 6× normal or comedonecrosis (Guo and Epstein criteria).",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 34; criteria cited on the slide from Guo CC, Epstein JI, Mod Pathol 2006;19:1528-35 (contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "idcp-case",
  "file": "idcp-case.jpg",
  "caption": "IDC-P: expansile epithelial proliferation within prostatic ducts and acini (needle biopsy).",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 35 (original image source not stated on the slide; contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "idcp-p63",
  "file": "idcp-p63.jpg",
  "caption": "IDC-P examples with p63/racemase staining.",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 36 (original image source not stated on the slide; contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "idcp-patterns",
  "file": "idcp-patterns.jpg",
  "caption": "IDC-P: examples of architectural patterns on needle biopsy.",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 37 (original image source not stated on the slide; contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "idcp-vs-cribriform",
  "file": "idcp-vs-cribriform.jpg",
  "caption": "Large expansile invasive cribriform glands versus IDC-P; basal cells may be sparse in a markedly dilated duct.",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 44 (original image source not stated on the slide; contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "idcp-ddx",
  "file": "idcp-ddx.jpg",
  "caption": "Intraductal differential diagnosis: urothelial carcinoma in situ, ductal adenocarcinoma, and acinar cribriform carcinoma.",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 46 (original image source not stated on the slide; contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "idcp-atypical",
  "file": "idcp-atypical.jpg",
  "caption": "Atypical intraductal proliferation with racemase and p63 staining.",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 48 (original image source not stated on the slide; contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "acinar-case",
  "file": "acinar-case.jpg",
  "caption": "Acinar adenocarcinoma, needle core: H&E, p63 plus racemase, and 34βE12.",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 3 (original image source not stated on the slide; contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "gleason3",
  "file": "gleason3.jpg",
  "caption": "Gleason pattern 3: discrete, well-formed glands infiltrating between benign glands.",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 16 (original image source not stated on the slide; contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "gleason4",
  "file": "gleason4.jpg",
  "caption": "Gleason pattern 4: fused, cribriform, poorly formed, and glomeruloid glands.",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 17 (original image source not stated on the slide; contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "acinar-gg2",
  "file": "acinar-gg2.jpg",
  "caption": "Acinar adenocarcinoma, Gleason score 3+4=7 (grade group 2), from a directed (MRI-targeted) biopsy.",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 52 (original image source not stated on the slide; contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "mri-pirads5",
  "file": "mri-pirads5.jpg",
  "caption": "Multiparametric MRI (T2, DWI, ADC, DCE) of a PI-RADS 5 lesion.",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 51; the slide states: \"All MRI images courtesy of Dr. Adam Froemming, Radiology, Mayo Clinic.\""
 },
 {
  "id": "mri-staging",
  "file": "mri-staging.jpg",
  "caption": "MRI assessment of extraprostatic extension and seminal vesicle invasion.",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 68 (MRI images credited on slide 51 as courtesy of Dr. Adam Froemming, Radiology, Mayo Clinic; this slide does not restate the credit; contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "hifu",
  "file": "hifu.jpg",
  "caption": "Histology after HIFU focal therapy.",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 83; the slide cites Jimenez RE, Evans A, Kench J, Montironi R, Amin MB, in Polascik TJ (ed), Imaging and Focal Therapy of Early Prostate Cancer, 2nd ed, Springer, pp 417-29 (contact: jimenez.rafael@mayo.edu)."
 },
 {
  "id": "cryo",
  "file": "cryo.jpg",
  "caption": "Histology after cryotherapy.",
  "credit": "Rafael E. Jimenez, MD (Mayo Clinic), USCAP 2020 short course SC10, Part 2 (Prostate Pathology), slide 84; the slide cites Jimenez RE, Evans A, Kench J, Montironi R, Amin MB, in Polascik TJ (ed), Imaging and Focal Therapy of Early Prostate Cancer, 2nd ed, Springer, pp 417-29 (contact: jimenez.rafael@mayo.edu)."
 }
];
export const termsHead = [
 "WHO 5th edition change",
 "Practical consequence"
];
export const termsRows: string[][] = [
 [
  "'Subtype' replaces 'variant' for morphologic categories",
  "'Variant' is now reserved for genomic alterations"
 ],
 [
  "Low-grade PIN removed",
  "Not reproducibly distinguishable from benign hyperplasia; do not report"
 ],
 [
  "Cribriform HGPIN no longer a distinct entity",
  "Use atypical intraductal proliferation (more complex than HGPIN but short of IDC-P); do not diagnose cribriform HGPIN on biopsy"
 ],
 [
  "IDC-P recognized as two entities",
  "A small minority are truly in situ (from HGPIN); most represent intraductal spread of high-grade invasive carcinoma"
 ],
 [
  "PIN-like carcinoma moved into acinar adenocarcinoma",
  "Distinct behavior and genetics from ductal adenocarcinoma; graded Gleason 3+3=6"
 ],
 [
  "Ductal adenocarcinoma kept as a separate type",
  "Considered as an acinar subtype but retained because of distinct behavior and metastatic pattern"
 ],
 [
  "'Basal cell carcinoma' renamed adenoid cystic (basal cell) carcinoma",
  "Avoids confusion with the cutaneous tumor"
 ],
 [
  "Urothelial carcinoma of the prostate moved to the urinary tract chapter",
  "Staging retained: pT2 if urethral origin; pT4 if contiguous from a transmural bladder primary"
 ],
 [
  "Neuroendocrine, hematolymphoid, melanocytic, metastatic, and syndrome-related tumors in separate chapters",
  "Prostate chapter keeps only prostate-specific stromal tumors and treatment-related neuroendocrine carcinoma"
 ]
];
export const gradingPoints: string[] = [
 "Pattern 3: discrete well-formed glands. Pattern 4: fused, cribriform, poorly formed, or glomeruloid glands. Pattern 5: no gland formation or necrosis. Nuclear and cytoplasmic features are not graded.",
 "Patterns 1 and 2 are not assigned on biopsy. Biopsy score = primary + highest remaining pattern; prostatectomy score = primary + secondary (a tertiary higher pattern is counted as secondary if > 5% of tumor).",
 "The system was revised at the ISUP 2005, 2014, and 2019 conferences and in the 2019 GUPS white paper; the two 2019 proposals differ on some scenarios (for example a higher-grade component ≤ 5%). State which version is used.",
 "Both ISUP and GUPS advocate reporting the percentage of pattern 4 in Gleason score 7 biopsies (GG2/GG3) and the presence of invasive cribriform carcinoma in scores 7 and 8 (GG2–4).",
 "Reproducibility is limited for poorly formed and fused glands (kappa 0.27–0.34, fair agreement); invasive cribriform carcinoma is recognized more consistently, though its definition (small vs large glands) and distinction from IDC-P without IHC remain issues.",
 "Do not Gleason grade prominent hormonal effect (pseudo-patterns 4 and 5); the neuroendocrine component of small cell carcinoma is not graded, Gleason grading does not apply to squamous cell carcinoma, and Paneth cell–like single-cell growth should not upgrade the score.",
 "AI-based algorithms can grade at the level of experienced uropathologists and may reduce variability; prospective validation is still needed (first CE-certified products in 2020)."
];
export const gradeHead = [
 "Grade group",
 "Gleason score",
 "Description"
];
export const gradeRows: string[][] = [
 [
  "1",
  "≤ 6",
  "Only individual discrete well-formed glands"
 ],
 [
  "2",
  "3+4=7",
  "Predominantly well-formed glands with lesser poorly formed, fused, or cribriform component"
 ],
 [
  "3",
  "4+3=7",
  "Predominantly poorly formed, fused, or cribriform glands with lesser (> 5%) well-formed component"
 ],
 [
  "4",
  "4+4=8; 3+5=8; 5+3=8",
  "Only poorly formed, fused, or cribriform glands; or well-formed glands plus lesser lacking glands; or lacking glands plus lesser well-formed glands"
 ],
 [
  "5",
  "9–10",
  "Lacks gland formation (or has necrosis), with or without poorly formed, fused, or cribriform glands"
 ]
];
export const sigPoints: string[] = [
 "Insignificant cancer is one that would not threaten health within the patient's life expectancy.",
 "Lecture criteria for insignificant cancer: biopsy grade group 1, fewer than one third of cores involved, less than 50% of any core; PSA < 10 ng/mL; PSA density < 0.15; clinical stage T1–T2a. At prostatectomy: volume < 0.2 cm³, organ-confined, no pattern 4 or 5.",
 "Active surveillance (curative intent; life expectancy 10–20 years) differs from observation (palliative intent; life expectancy < 10 years).",
 "Lecture series: 10-year cancer-specific survival 99.9% (Johns Hopkins, grade group 1 inclusion) and 98.1% (Toronto); grade reclassification in 26% at 10 years in the Hopkins series.",
 "Pathologist contributions: accurate grading, core involvement and volume reporting, and molecular markers (for example PTEN).",
 "Genomic classifiers (for example Decipher, ProMark) exist; WHO5 states their added value over clinicopathologic parameters for active surveillance remains to be determined."
];
export const biopsyPoints: string[] = [
 "Report positive cores of total cores, linear extent (mm), and percentage of tissue involved; measuring from the first to last malignant gland (including intervening stroma) correlates better with prostatectomy findings in most studies.",
 "Small volume does not guarantee a low-volume tumor; large volume reliably indicates a large tumor.",
 "GG2/GG3 biopsies: report percentage of pattern 4; GG2–4: report invasive cribriform carcinoma.",
 "Report perineural invasion, extraprostatic extension, IDC-P, ductal features, and neuroendocrine differentiation when present.",
 "Do not routinely stain for neuroendocrine markers; focal neuroendocrine differentiation has no established routine role."
];
export const mimicHead = [
 "Mimic",
 "Distinguishing feature"
];
export const mimicRows: string[][] = [
 [
  "Atrophy",
  "Lobular glands without cytologic atypia"
 ],
 [
  "Adenosis",
  "Lobular, crowded small glands with patchy basal cells and no marked atypia"
 ],
 [
  "Seminal vesicle / ejaculatory duct",
  "Degenerative atypia and lipofuscin; PAX8 and MUC6 positive; NKX3.1 and PSA negative"
 ],
 [
  "Paraganglia",
  "Clusters of neuronal cells with clear to amphophilic cytoplasm and fine chromatin"
 ],
 [
  "Nephrogenic adenoma",
  "Small AMACR-positive glandular cluster within granulation tissue"
 ],
 [
  "Radiation or inflammatory change",
  "Profound atypia in benign epithelium; granulomatous prostatitis raises PSA and disrupts glands"
 ],
 [
  "Urothelial carcinoma in situ in ducts",
  "Marked pleomorphism; prostate markers negative; p63 and HMWCK positive throughout the proliferation (lecture)"
 ]
];
export const ihcHead = [
 "Marker",
 "Use in prostate pathology"
];
export const ihcRows: string[][] = [
 [
  "NKX3.1",
  "More sensitive and specific than PSA for prostatic origin"
 ],
 [
  "PSA, PAP, PSMA",
  "Prostate-lineage markers; use as a panel; some high-grade cancers (up to 13%) are PSA-negative"
 ],
 [
  "AMACR (racemase)",
  "Higher in carcinoma than benign epithelium; not specific (colon, papillary RCC); negative in about 30% of atrophic carcinomas"
 ],
 [
  "p63, HMWCK (34βE12, CK5)",
  "Basal cells: absent in invasive carcinoma; retained at least partially in HGPIN and IDC-P"
 ],
 [
  "ERG",
  "Positive in < 50% of cases (lower in Asian populations); low sensitivity"
 ],
 [
  "CK20",
  "Patchy positive in 23–60% of ductal carcinomas; not a discriminator"
 ],
 [
  "Synaptophysin, chromogranin",
  "Confirm neuroendocrine differentiation in t-NEPC; small cell component is typically PSA and PAP negative"
 ],
 [
  "PTEN, Ki-67",
  "Prognostic: PTEN loss (poor, more pronounced in ERG-negative cases); Ki-67 cut-offs mostly 5–10%"
 ]
];
export const mriPoints: string[] = [
 "mpMRI protocol: T2-weighted (anatomy), diffusion-weighted (cellular density), and dynamic contrast-enhanced (vascularity) sequences; report with PI-RADS v2.1 (categories 1–5; higher means greater likelihood of clinically significant cancer).",
 "Indications: elevated PSA with or without prior negative biopsy, active surveillance candidacy, surgical or focal therapy planning, and recurrence detection.",
 "Targeted biopsy (in-bore or MRI/TRUS fusion) can be combined with systematic cores.",
 "Lecture data (MRI-targeted versus standard biopsy): significant cancer detected in 38% versus 26%; insignificant cancer in 9% versus 22%.",
 "Lecture: in the peripheral zone T2 is bright; DWI is critical for separating significant from insignificant tumors; lower ADC values correlate with higher grade. Extraprostatic extension and seminal vesicle invasion can be assessed on MRI.",
 "MRI images in the figures are courtesy of Dr. Adam Froemming, Mayo Clinic (as credited in the lecture).",
 "Lymph node staging by CT or MRI has limited sensitivity (< 40%); diffusion-weighted and USPIO-enhanced MRI improve it.",
 "Bone: Tc-99m bone scan sensitivity and specificity are 79% and 82%; whole-body MRI reaches 97% and 95%. PSMA PET-CT (68Ga or 18F) shows high sensitivity and specificity for N and M staging.",
 "mpMRI caveats: moderate inter-rater agreement and limited standardization of MRI-guided biopsy protocols; where MRI is scarce, ultrasound-guided systematic 10- to 14-core sampling is used.",
 "AI decision support for mpMRI can improve reading efficiency and agreement (first FDA clearance and CE marking in 2020)."
];
export const focalHead = [
 "Modality",
 "Expected pathologic findings"
];
export const focalRows: string[][] = [
 [
  "Brachytherapy",
  "Radiation atypia and squamous metaplasia; variable response of neoplastic glands"
 ],
 [
  "HIFU",
  "Coagulative necrosis with inflammation, then fibrosis; corpora amylacea in spaces lacking epithelium; abrupt treated/untreated interface"
 ],
 [
  "Cryotherapy",
  "Coagulative necrosis, squamous metaplasia, hemorrhage; hyalinized fibrosis with hemosiderin-laden macrophages"
 ],
 [
  "Interstitial laser ablation",
  "Coagulative necrosis and ghosts of malignant glands"
 ],
 [
  "Photodynamic therapy",
  "Hyaline scars, atrophic glands, coagulative necrosis, organized thrombi"
 ],
 [
  "Irreversible electroporation",
  "Necrosis with neutrophils, reactive fibroblasts, and hemorrhage"
 ],
 [
  "Microwave or radiofrequency",
  "Coagulative necrosis"
 ]
];
export const focalNote: string[] = [
 "Desired outcome: no residual aggressive tumor in the treated zone; absence of tumor or at most small Gleason 3+3 (grade group 1) tumors in the untreated zone, which stays on active surveillance.",
 "Pathology role: diagnosis, significance assessment, and tumor mapping before therapy; assessing treatment success afterwards. Source of the table: Jimenez et al. in Polascik (ed.), Imaging and Focal Therapy of Early Prostate Cancer, 2nd ed., Springer."
];
export const treatHead = [
 "Treatment",
 "Histologic effect",
 "Practical point"
];
export const treatRows: string[][] = [
 [
  "Radiation",
  "Irregular epithelial–stromal relationship, loss of lobular organization, gland shrinkage, cytoplasmic vacuolation, nuclear enlargement and atypia; small nests and single cells",
  "Changes can be subtle; keratins, PSA, and AMACR help detect treated carcinoma; grading treatment effect after radiation may predict survival"
 ],
 [
  "Androgen blockade",
  "Fewer, small atrophic glands; collapsed lumina; histiocyte-like cords and single cells; pyknosis, hyperchromasia, loss of nucleoli; vacuolation; mucinous stromal pools and branched clefts",
  "Do not Gleason grade (pseudo-grades 4 and 5); IHC identifies residual tumor; maximal androgen blockade is associated with neuroendocrine differentiation"
 ],
 [
  "5α-reductase inhibitors",
  "Mild to non-existent effect on carcinoma",
  "Not reproducibly recognized"
 ],
 [
  "Chemotherapy, ablative and focal therapies",
  "Significant effects (see focal therapy panel)",
  "Correlate with treatment history"
 ]
];
export const stagingPoints: string[] = [
 "Stage with UICC/AJCC 8th edition TNM; the pT2 subdivision is no longer used.",
 "Extraprostatic extension: periprostatic fat or beyond, dorsolateral nerve bundle involvement, or bulging beyond the prostatic contour.",
 "Seminal vesicle invasion requires involvement of the muscular wall of the extraprostatic portion.",
 "Spread: direct (bladder, rectum, pelvic soft tissue), lymphatic (regional nodes), and hematogenous (bone is the most common distant site).",
 "Urothelial carcinoma invading prostatic stroma is staged pT2 if originating in the urethra and pT4 if contiguous from a transmural bladder primary (see urinary tract tumors).",
 "Prognostic factors after prostatectomy: grade, pathologic stage, extraprostatic extension, seminal vesicle invasion, nodal status, lymphovascular invasion, margin, and (as continuous markers) PTEN and Ki-67."
];
export const testPoints: string[] = [
 "Homologous recombination repair defects predict response to PARP inhibitors: guidelines recommend germline and somatic testing in men with aggressive primary tumors and in metastatic or castration-resistant disease before PARP inhibitor therapy.",
 "Mismatch repair deficiency predicts immune checkpoint inhibitor response: test by IHC, microsatellite instability, or NGS in advanced castration-resistant disease being considered for immunotherapy.",
 "AR-V7 in circulating tumor cells predicts poor response to abiraterone and enzalutamide; tissue AR-V7 IHC or in situ hybridization remains experimental.",
 "Best-validated tissue prognostic markers: Ki-67 (cut-offs mostly 5–10%) and PTEN loss (IHC or FISH; effect may be stronger in ERG-negative cases).",
 "Commercial transcript signatures have been validated retrospectively, but heterogeneity, multifocality, and sampling bias limit them; their added value for active surveillance remains to be determined."
];
export const epiPoints: string[] = [
 "Prostate cancer is the fourth most common cancer worldwide (about 1.41 million new cases and 375,000 deaths in 2020); incidence is highest in regions with high Human Development Index, largely reflecting PSA screening.",
 "In the USA, the probability of clinically detected cancer is 0.2% by age 49 but 11.6% (about 1 in 9) over a lifetime; autopsy prevalence, even at ages 30–50, is much higher than clinical incidence.",
 "Established risk factors: advancing age, family history (1.5- to 2.5-fold increase), germline variants (HOXB13, BRCA2, ATM; more than 160 low-penetrance SNPs), and race (incidence and mortality are higher in Black men and lowest in eastern and south-central Asia).",
 "Modifiable factors: obesity (lethal disease, recurrence after prostatectomy), diets high in saturated and animal fat, red and charred meat (heterocyclic amines such as PhIP); physical activity is associated with lower prostate cancer mortality; smoking with more cancer-specific deaths.",
 "Chronic inflammation and proliferative inflammatory atrophy may be risk-factor lesions that sometimes merge with HGPIN or small carcinoma; causation remains unproven."
];
export const pathoPoints: string[] = [
 "Early events: MYC overexpression, telomere shortening, GSTP1 hypermethylation, and ETS-family gene fusions (TMPRSS2::ERG) in 25–50%; about half of the remainder have mutually exclusive FLI1, SPOP, FOXA1, or IDH1 mutations.",
 "Progression: 8q24 (MYC) gain, PTEN loss, TP53 inactivation, and accumulating copy-number alterations (genomic instability predicts worse outcome).",
 "Metastatic disease is usually initially sensitive to androgen deprivation, then becomes castration-resistant through AR amplification, mutation, rearrangement, or splice variants; a small subset transdifferentiates into AR-negative disease, including small cell neuroendocrine carcinoma.",
 "As many as 20% of metastatic carcinomas harbor germline or somatic DNA repair gene alterations (BRCA1, BRCA2, ATM, CHEK2, FANCI, PALB2, MSH2).",
 "Lynch syndrome and homologous recombination repair defects are the hereditary syndromes of greatest relevance; IDC-P and cribriform histology are more likely to harbor DNA repair defects."
];
export const workflowGroups: { title: string; items: string[] }[] = [
 {
  "title": "Atypical glandular or intraductal proliferation",
  "items": [
   "First decide whether the proliferation is confined to pre-existing ducts or acini, or invasive.",
   "Use p63 and HMWCK to assess basal cell retention.",
   "HGPIN: atypical stratified secretory cells with prominent nucleoli; IDC-P: more complex architecture and/or greater cytologic atypia.",
   "Use atypical intraductal proliferation when the lesion is more complex than HGPIN but does not meet IDC-P criteria."
  ]
 },
 {
  "title": "Acinar versus ductal adenocarcinoma",
  "items": [
   "Ductal features: true papillae with fibrovascular cores, tall pseudostratified columnar cells, elongated nuclei.",
   "Prostate-lineage IHC overlaps; morphology is the key discriminator.",
   "Report the ductal percentage at prostatectomy; use 'adenocarcinoma with ductal features' on biopsy."
  ]
 },
 {
  "title": "High-grade or treatment-associated carcinoma",
  "items": [
   "After androgen-deprivation therapy, consider t-NEPC with rapid progression and small or large cell morphology.",
   "Confirm neuroendocrine differentiation with synaptophysin and/or chromogranin.",
   "Do not assign Gleason grade to the neuroendocrine component."
  ]
 },
 {
  "title": "Prostate-specific stromal lesions",
  "items": [
   "STUMP: atypical or hypercellular specialized stroma, often with benign glands, without overt sarcoma.",
   "Sarcoma: increased or atypical mitoses, necrosis, non-degenerative pleomorphism.",
   "Exclude sarcomatoid carcinoma and other lineage-defined tumors with morphology and targeted IHC."
  ]
 }
];
export const signout: string[] = [
 "Tumor type using WHO 5th edition terminology (acinar; ductal features; subtype or pattern)",
 "Gleason score and grade group; percentage of pattern 4 in GG2/GG3; invasive cribriform carcinoma; specify the grading system version",
 "IDC-P, perineural invasion, lymphovascular invasion",
 "Biopsy: positive cores and extent; prostatectomy: extraprostatic extension, seminal vesicle invasion, margins, lymph nodes, pathologic stage",
 "Consider germline and somatic DNA repair testing in advanced disease; mismatch repair testing for immunotherapy"
];
export const svApproach: string[] = [
 "Confirm the epicenter: imaging, gross examination, and relationship to prostate, bladder, and rectum.",
 "Exclude secondary tumors first: direct extension from prostatic carcinoma (most common), bladder or colorectal carcinoma, and metastasis.",
 "Classify the pattern: bland cystic lesion, malignant gland-forming tumor, keratinizing squamous carcinoma, or biphasic epithelial-stromal tumor.",
 "Use targeted IHC: PAX8, CK7, CEA, and CA125 with prostate, urothelial, and intestinal lineage markers."
];
export const svSecondary: string[] = [
 "The seminal vesicles are Wolffian duct derivatives and are relatively resistant to neoplastic transformation; primary tumors are 'pathological curiosities'.",
 "Secondary tumors are considerably more common than primary tumors; direct spread from prostatic adenocarcinoma is usual and has its own category (pT3b).",
 "Bladder and colorectal carcinomas can also invade; rarely, urothelial carcinoma spreads in situ from the urethra along the ejaculatory ducts to the seminal vesicle."
];
export const svMimics: string[] = [
 "Tumor-like lesions: developmental and acquired cysts, hamartomas, hyperplastic conditions, nodular calcification, and amyloidosis.",
 "Seminal vesicle epithelial atypia in prostate needle biopsies, especially with a small acinar (adenotic) pattern, can be misdiagnosed as prostatic adenocarcinoma.",
 "Features favoring seminal vesicle: spotty atypia, cytoplasmic lipochrome pigment, marked hyperchromasia, and intranuclear cytoplasmic inclusions; prostatic markers (negative in seminal vesicle) resolve difficult cases."
];
export const svIhcHead = [
 "Group",
 "Result"
];
export const svIhcRows: string[][] = [
 [
  "Primary SV adenocarcinoma: positive",
  "PAX8, CK7, CEA, CA125"
 ],
 [
  "Primary SV adenocarcinoma: negative",
  "PSA, PAP, AR, p63, GATA3, WT1, calretinin, CDX2 (CK20 variable; AMACR focal or negative)"
 ],
 [
  "Benign SV epithelium: positive",
  "PAX2, PAX8, 34βE12, p63"
 ],
 [
  "Benign SV epithelium: negative",
  "AMACR, PSA, PAP, NKX3.1, P501S"
 ],
 [
  "Prostatic adenocarcinoma (comparison)",
  "NKX3.1 and other prostate markers positive"
 ],
 [
  "Urothelial carcinoma (comparison)",
  "GATA3 and p63 frequently positive"
 ]
];
export const entities: Entity[] = [
 {
  "id": "cystadenoma",
  "organ": "epi",
  "name": "Prostatic Cystadenoma",
  "group": "Benign / precursor",
  "tag": "Benign; ~30 cases",
  "site": "Prostate, periprostatic/retrovesical region, or rarely retroperitoneum.",
  "figs": [],
  "clinical": [
   "Reported across the third to ninth decades; approximately 30 cases have been described.",
   "May cause urinary obstruction, constipation, abdominal distention, or pain.",
   "Imaging often shows a large multiseptated mass; serum PSA is commonly elevated.",
   "Serum PSA is commonly elevated, and biopsies (if performed) are often non-diagnostic."
  ],
  "gross": [
   "Large (7–45 cm) multilocular mass, intraprostatic, periprostatic on a pedicle, or separate; smooth or bosselated surface.",
   "Cysts (usually < 2 cm) separated by gray-white fibrous septa, with yellow-brown serous fluid or inspissated material."
  ],
  "criteria": [
   "Large multiloculated cystic mass in or around the prostate.",
   "Cysts lined by bland prostatic secretory cells with an outer basal-cell layer.",
   "Fibrous or fibromuscular septa separate the cysts.",
   "No marked epithelial atypia."
  ],
  "histology": [
   "Cysts have a dual epithelial lining: low columnar or atrophic secretory cells and flattened outer basal cells.",
   "Focal bland papillae may be present.",
   "The surrounding stroma is fibromuscular or fibrotic and may be hyalinized or chronically inflamed.",
   "Squamous metaplasia may occur."
  ],
  "ihc": [
   "Secretory epithelium: PSA, PAP, and other prostate-lineage markers are positive.",
   "Basal cells: high-molecular-weight cytokeratin and p63 are positive."
  ],
  "molecular": [
   "No clinically useful diagnostic molecular test is established."
  ],
  "reporting": [
   "Benign; complete surgical excision is the treatment of choice (local resection, prostatectomy, rarely pelvic exenteration).",
   "Incomplete removal may result in recurrence. Staging is not relevant."
  ],
  "differential": [
   [
    "Ductal adenocarcinoma / cystadenocarcinoma-like carcinoma",
    "Prominent intracystic papillary growth and cytologic atypia favor carcinoma rather than bland cystadenoma."
   ],
   [
    "Seminal vesicle lesion",
    "Use prostate-lineage markers to confirm prostatic epithelial origin when the site is uncertain."
   ]
  ],
  "pitfalls": [
   "Incomplete excision may lead to local recurrence; complete surgical excision is the treatment of choice.",
   "Rare coexistence with HGPIN or acinar adenocarcinoma has been reported.",
   "Ductal adenocarcinoma can rarely present as a large multilocular mass resembling cystadenoma; prominent intracystic papillary growth and cytologic atypia indicate cystadenocarcinoma rather than cystadenoma."
  ]
 },
 {
  "id": "hgpin",
  "organ": "epi",
  "name": "High-Grade Prostatic Intraepithelial Neoplasia (HGPIN)",
  "group": "Benign / precursor",
  "tag": "Precursor lesion",
  "site": "Most often peripheral zone; less commonly central or transition zones.",
  "figs": [
   "hgpin-ddx"
  ],
  "clinical": [
   "Usually identified incidentally in biopsies obtained during evaluation for prostate carcinoma.",
   "Isolated HGPIN does not cause clinical symptoms.",
   "Incidence increases with age.",
   "Mean incidence in biopsy series 9% (range 4–16%).",
   "Autopsy series show HGPIN in men in their 30s and 40s (9% and 20%, respectively); incidence is highest in African-American men and lowest in Asian men."
  ],
  "gross": [
   "Not identifiable macroscopically."
  ],
  "criteria": [
   "Atypical, crowded, stratified secretory cells within pre-existing normal-sized or expanded ducts/acini.",
   "Enlarged hyperchromatic nuclei with conspicuous nucleoli.",
   "Basal-cell layer remains identifiable, although it may be discontinuous or attenuated.",
   "No necrosis, marked nuclear pleomorphism, or brisk mitotic activity."
  ],
  "histology": [
   "Tufting, micropapillary, and flat patterns are recognized; routine pattern designation is not clinically useful.",
   "Cells are multilayered with enlarged hyperchromatic nuclei and amphophilic cytoplasm.",
   "Prominent nucleoli are a key diagnostic requirement.",
   "Cribriform HGPIN is controversial; atypical intraductal proliferation is preferred for intraductal lesions that fall short of IDC-P.",
   "Less frequent patterns: small cell, vacuolated (signet ring–like), foamy, mucinous, inverted (hobnail), and HGPIN with squamous differentiation."
  ],
  "ihc": [
   "High-molecular-weight cytokeratin and/or p63 can demonstrate residual basal cells.",
   "Basal-cell stains may help distinguish HGPIN from PIN-like adenocarcinoma and other mimics.",
   "Basal cell stains may help separate outpouchings of HGPIN from adjacent microscopic carcinoma, and HGPIN from foamy gland and pseudohyperplastic carcinoma."
  ],
  "molecular": [
   "Somatic alterations overlap with prostate carcinoma, including GSTP1 epigenetic silencing, MYC amplification, TMPRSS2::ERG fusion (reported in 20–30%), and PTEN loss.",
   "Molecular testing is not clinically relevant for routine diagnosis."
  ],
  "reporting": [
   "HGPIN alone does not require therapy; staging is not relevant.",
   "A single focus of HGPIN carries the same cancer risk on re-biopsy as no HGPIN (19% vs 21%); multifocal HGPIN almost doubles the risk (30–40%), so only an initial biopsy set with multiple HGPIN foci is currently advised to have repeat biopsy within a year."
  ],
  "differential": [
   [
    "Intraductal carcinoma of the prostate (IDC-P)",
    "IDC-P has more complex expansile architecture, dense/solid cribriform growth and/or marked cytologic atypia; comedonecrosis may be present."
   ],
   [
    "PIN-like adenocarcinoma",
    "PIN-like carcinoma shows crowded discrete glands lacking basal cells; HGPIN retains at least a discontinuous basal layer."
   ],
   [
    "Benign glandular hyperplasia",
    "HGPIN has stratification, enlarged hyperchromatic nuclei, and conspicuous nucleoli."
   ]
  ],
  "pitfalls": [
   "Do not diagnose low-grade PIN as a separate entity; it is not reproducibly distinguishable from benign glandular hyperplasia.",
   "Do not use the term cribriform HGPIN on needle biopsy; consider atypical intraductal proliferation when criteria for IDC-P are not met."
  ]
 },
 {
  "id": "idcp",
  "organ": "epi",
  "name": "Intraductal Carcinoma of the Prostate (IDC-P)",
  "group": "Intraductal",
  "tag": "Adverse prognostic marker",
  "site": "Usually peripheral zone, commonly accompanying high-grade and high-volume invasive carcinoma.",
  "figs": [
   "idcp-criteria",
   "idcp-case",
   "idcp-p63",
   "idcp-patterns",
   "idcp-vs-cribriform",
   "idcp-ddx",
   "idcp-atypical"
  ],
  "clinical": [
   "Most often occurs with high-grade, high-stage invasive prostate cancer.",
   "Detected in prostate biopsy or prostatectomy specimens; isolated IDC-P is exceedingly rare.",
   "Its presence has adverse prognostic and clinical-management implications.",
   "Seen in 15.4–31.1% of routinely processed radical prostatectomies; almost always with invasive carcinoma.",
   "WHO5 views IDC-P as two entities: a small minority truly in situ (from HGPIN) and most from intraductal spread (colonization) of high-grade invasive carcinoma.",
   "Prospective biopsy series: IDC-P in 2.8% of all biopsies and 14% of biopsies with invasive cancer; isolated IDC-P in 0.06–0.26%. Isolated IDC-P on biopsy generally reflects undersampling; completely sampled follow-up prostatectomies have virtually never shown IDC-P alone."
  ],
  "gross": [
   "Not relevant."
  ],
  "criteria": [
   "Expansile neoplastic epithelial proliferation within pre-existing ducts/acini, with at least partial basal-cell preservation.",
   "Lumen-spanning solid or dense cribriform architecture is the most widely accepted diagnostic pattern.",
   "Loose cribriform or micropapillary architecture requires marked cytologic atypia for diagnosis under commonly used criteria.",
   "Comedonecrosis strongly supports IDC-P.",
   "Atypical intraductal proliferation is preferred when an intraductal lesion falls short of IDC-P criteria.",
   "Reproducibility is limited. Lecture data: interobserver agreement was 26% for IDC versus 70% for HGPIN."
  ],
  "histology": [
   "Solid and dense cribriform growth are characteristic; dense cribriform growth has more epithelial than luminal area (>50%).",
   "Loose cribriform and micropapillary patterns are more controversial and require careful assessment of cytologic atypia.",
   "Tumor cells may show enlarged pleomorphic or hyperchromatic nuclei, mitoses, and apoptotic bodies.",
   "Residual basal cells are at least partially retained.",
   "Cribriform architecture without cytologic atypia may occur in benign central-zone glands or prostatic hyperplasia.",
   "Loose cribriform or micropapillary proliferations: many authors accept only lumen-spanning proliferations (solid, dense, or loose cribriform); micropapillary growth is included only with marked cytologic atypia.",
   "Ductal adenocarcinoma can rarely grow in an intraductal fashion; no standard terminology exists for this pattern, and it differs from usual IDC-P, which resembles complex acinar carcinoma."
  ],
  "ihc": [
   "Basal-cell markers (high-molecular-weight cytokeratin and/or p63) demonstrate residual basal cells.",
   "Basal-cell IHC is recommended for isolated IDC-P on biopsy without concomitant invasive carcinoma.",
   "Prostate-specific and urothelial markers can help in difficult cases involving possible urothelial intraductal spread.",
   "Basal cell IHC is not considered necessary when distinguishing IDC-P from invasive carcinoma would not change the assigned grade; staining of biopsies with invasive carcinoma and possible IDC-P is controversial."
  ],
  "molecular": [
   "IDC-P commonly shares genomic alterations with aggressive invasive prostate carcinoma, including PTEN loss, MYC gain, and ERG rearrangement.",
   "PTEN loss is reported in up to approximately 85% of cases; ERG rearrangement is present in a majority of cases.",
   "Molecular testing is not routinely required to establish the diagnosis.",
   "Lecture data: PTEN loss in 84% of IDC-P versus 0% of HGPIN; ERG expression in 58% versus 13%; PTEN IHC can help in the atypical intraductal proliferation differential.",
   "Other reported features: loss of CDH1 and BCAR1, MYC gain, SPOP, TP53, and FOXA1 mutations, and SCHLAP1 expression at more than 3 times the frequency of cancers without IDC-P or invasive cribriform pattern; biallelic BRCA2 loss is associated with IDC-P."
  ],
  "reporting": [
   "Report IDC-P: it correlates with higher grade, larger tumor volume, extraprostatic extension, seminal vesicle invasion, nodal metastasis, biochemical recurrence, progression-free survival, and cancer-specific mortality.",
   "Staging is based on the associated invasive carcinoma.",
   "Isolated IDC-P on biopsy is not graded; add a comment on its usual association with aggressive carcinoma. Whether IDC-P in the setting of invasive carcinoma should be incorporated into the grade remains controversial.",
   "Lecture data (needle biopsy): IDC-P alone is followed by an invasive component in about 90% of prostatectomies (60–70% ≥ pT3); IDC-P with low-grade carcinoma carries about an 80% risk of upgrading. Active surveillance is not appropriate.",
   "IDC-P on biopsy is associated with early biochemical recurrence, cancer-specific survival, survival in men with metastases at presentation, and metastatic failure after radiotherapy in intermediate- and high-risk cancer.",
   "IDC-P and/or invasive cribriform architecture is associated with more germline DNA repair gene alterations; some organizations recommend germline testing in these patients (and germline BRCA2 testing is formally recommended by NCCN and the Philadelphia Prostate Cancer Consensus Conference), but this remains controversial."
  ],
  "differential": [
   [
    "HGPIN",
    "IDC-P is more architecturally complex and/or cytologically atypical; solid/dense cribriform growth and comedonecrosis favor IDC-P."
   ],
   [
    "Atypical intraductal proliferation",
    "Use this descriptive category when intraductal atypia is greater than HGPIN but insufficient for IDC-P."
   ],
   [
    "Invasive cribriform acinar carcinoma",
    "Basal-cell layer is absent in invasive carcinoma; IDC-P retains at least partial basal cells."
   ],
   [
    "Urothelial carcinoma involving prostatic ducts",
    "Use prostate-lineage and urothelial markers; correlate with urothelial in situ disease."
   ],
   [
    "Ductal adenocarcinoma",
    "Tall pseudostratified columnar cells and papillae with fibrovascular cores favor ductal adenocarcinoma."
   ]
  ],
  "pitfalls": [
   "Report IDC-P when present because it is associated with adverse outcome.",
   "Do not grade isolated IDC-P on biopsy; describe its presence and the usual association with aggressive invasive carcinoma.",
   "Whether IDC-P should be incorporated into Gleason grading when invasive carcinoma is present remains controversial.",
   "Large expansile invasive cribriform glands can be difficult to separate from IDC-P; basal cells may be sparse in a markedly dilated duct and can appear absent in a given section.",
   "Solid IDC-P can mimic intraductal spread of urothelial carcinoma; use prostate and urothelial markers."
  ]
 },
 {
  "id": "acinar",
  "organ": "epi",
  "name": "Prostatic Acinar Adenocarcinoma",
  "group": "Acinar",
  "tag": "~95% of prostate cancer",
  "site": "Most commonly posterior or posterolateral peripheral zone; less often anterior peripheral or transition zone.",
  "figs": [
   "acinar-case",
   "gleason3",
   "gleason4",
   "acinar-gg2",
   "mri-pirads5",
   "mri-staging",
   "hifu",
   "cryo"
  ],
  "clinical": [
   "Predominantly affects older men; many cases are asymptomatic and detected through elevated serum PSA.",
   "May be found incidentally in tissue sampled for benign prostatic hyperplasia.",
   "Multifocality is common; urinary symptoms are not specific for carcinoma.",
   "Multifocal in 68–90% of prostatectomies (average 2–3 nodules). Bone is the most common metastatic site (88.7% of metastatic cases) and metastases are usually osteoblastic.",
   "As many as 13% of high-grade cancers are PSA-negative by IHC.",
   "Imaging: mpMRI (T2, DWI, DCE) reported with PI-RADS v2.1; targeted biopsy by MRI/TRUS fusion; PSMA PET-CT for N and M staging.",
   "Epidemiology: fourth most common cancer worldwide (about 1.41 million new cases and 375,000 deaths in 2020); US lifetime probability about 11.6% (1 in 9); autopsy prevalence far exceeds clinically detected disease.",
   "Risk factors: age, family history (1.5- to 2.5-fold), germline variants (HOXB13, BRCA2, ATM), and race (higher incidence and mortality in Black men); 60% of men with germline BRCA2, ATM, or BRCA1 mutations report no family history.",
   "Metastases are detected at diagnosis in 5–13%; at autopsy: bone 75–90%, lung 46–58%, liver 25–42%, pleura 21%, adrenal 13–31%.",
   "Serum PSA is useful for screening and for monitoring after treatment, but most men with a rising PSA after prostatectomy do not develop distant metastases."
  ],
  "gross": [
   "Often not apparent macroscopically (clearly visible in 41%, 52%, and 92% of cases in published series, depending on technique and stage); solid, firm, poorly circumscribed, tan or white.",
   "79.2–90.9% arise in the peripheral zone, 8.5–19.4% in the transition zone, and 0.3–2.5% in the central zone.",
   "Peripheral zone cancers are most often tan or white (67.9%) and transition zone cancers yellow or orange (80.7%); transition zone cancers are less often visible (39.2% vs 63.0%) because they grow within hyperplastic nodules."
  ],
  "criteria": [
   "Infiltrative malignant glands with secretory differentiation and absence of a substantial component of another prostatic carcinoma type.",
   "Basal cells are typically absent in invasive carcinoma.",
   "Diagnosis is primarily morphologic; prostate-lineage IHC supports difficult cases but does not replace morphology.",
   "Recognize and report adverse patterns including cribriform architecture and associated IDC-P.",
   "Major criteria: infiltrative growth, absent basal cells, nuclear atypia (prominent nucleoli most useful). Minor: amphophilic cytoplasm, hyperchromasia, intraluminal crystalloids or blue-tinged mucin, periacinar clefting.",
   "Pathognomonic features: perineural invasion (encircling or intraneural), glomerulations, mucinous fibroplasia."
  ],
  "histology": [
   "Architecture ranges from well-formed small glands to fused, poorly formed, cribriform, and solid patterns.",
   "Infiltrative growth, variation in gland size/shape, and absence of a basal layer support malignancy.",
   "Special morphologic subtypes include signet-ring cell-like, pleomorphic giant cell, sarcomatoid, and PIN-like carcinoma.",
   "Additional patterns include atrophic, pseudohyperplastic, microcystic, foamy-gland, and mucinous (colloid) patterns.",
   "PIN-like carcinoma shows large discrete flat or tufted glands lined by pseudostratified or cuboidal cells; it lacks basal cells and lacks true fibrovascular papillae, complex cribriform glands, and necrosis.",
   "Gleason pattern 3: discrete well-formed glands. Pattern 4: fused, cribriform, poorly formed, or glomeruloid glands. Pattern 5: no gland formation or necrosis. Nuclear features are not graded.",
   "Biopsy score = primary + highest remaining pattern; prostatectomy score = primary + secondary, with a tertiary pattern 5 counted as secondary if > 5% of tumor.",
   "Grade groups (WHO/ISUP): GG1 = 3+3; GG2 = 3+4; GG3 = 4+3; GG4 = 4+4, 3+5, 5+3; GG5 = 9–10.",
   "Patterns that mimic benign tissue: atrophic (up to 16% of prostatectomies; AMACR negative in 30%; some are p63-positive), pseudohyperplastic (behavior not different from other well-differentiated pattern 3 tumors; AMACR positive in 70–83%), microcystic (11% of prostatectomies), and foamy gland (17% of biopsies; mostly Gleason score 6 or 7).",
   "Mucinous (colloid) adenocarcinoma: ≥ 25% extraluminal mucin, diagnosable only in excision specimens; with < 25%, report adenocarcinoma with mucinous features.",
   "Acinar subtypes: signet ring cell–like (≥ 25% of cells; usually mucin-negative; very rare in pure form), pleomorphic giant cell, sarcomatoid, and PIN-like carcinoma (Gleason score 3+3=6; RAF/RAS-pathway mutations).",
   "Infiltrative growth: small atypical glands between larger benign glands; crowded glands in a linear arrangement spanning the width of the core raise concern. Single cells, cords, and fused or cribriform glands characterize high-grade carcinoma.",
   "Features against carcinoma: corpora amylacea, atrophic glands, substantial inflammation, and atypical glands merging with benign glands.",
   "Perineural invasion is diagnostic only if atypical glands encircle the nerve or show intraneural invasion (benign glands can indent nerves); glomerulations have an intraluminal tuft attached at one point; mucinous fibroplasia is delicate loose fibrous tissue with fibroblast ingrowth.",
   "Foamy gland: abundant xanthomatous cytoplasm and pyknotic nuclei without macronucleoli; vesicles lack lipid or neutral mucin; AMACR is positive in more than 90%; prognosis matches usual acinar carcinoma of the same grade.",
   "Pleomorphic giant cell subtype: extreme nuclear atypia with bizarre multinucleated giant cells and atypical mitoses; focal (~5%) to predominant (≥ 70%); often after androgen deprivation or radiation; usually positive for at least one prostate marker (PSA, P501S, NKX3.1, HOXB13, AR); clinically highly aggressive.",
   "Sarcomatoid subtype: exceedingly rare, usually in high-grade carcinoma after irradiation; spindle cells with possible heterologous elements; prognosis generally dismal; AR may be lost and PSA is usually negative; TMPRSS2::ERG FISH can confirm prostatic origin; differential includes stromal sarcoma, solitary fibrous tumor, and GIST.",
   "Signet ring cell–like subtype: ≥ 25% of tumor cells (about 2% in consecutive series); vacuolation is more common with higher Gleason patterns; true signet ring adenocarcinoma of the GI tract rarely metastasizes to the prostate.",
   "Mucinous adenocarcinoma behaves like non-mucinous cancer of similar grade (similar or better cancer-specific survival) and mostly retains PTEN."
  ],
  "ihc": [
   "NKX3.1 is generally more sensitive and specific for prostatic adenocarcinoma than PSA.",
   "PSA, PAP, PSMA, and other prostate-lineage markers may support prostatic origin; a panel is recommended in difficult cases.",
   "ERG is positive in fewer than 50% of cases and is not a universal marker.",
   "Basal-cell markers (p63 and high-molecular-weight cytokeratin) help distinguish invasive carcinoma from benign glands and HGPIN.",
   "Triple stain (AMACR, p63, high-molecular-weight keratin) is common on small foci; p63-positive acinar adenocarcinoma has no proven prognostic significance.",
   "Differential of metastatic carcinoma: GATA3, p63, CK20, and S100 favor urothelial carcinoma; NKX3.1 and other prostate markers favor prostatic adenocarcinoma. AMACR is of limited value for metastases (colonic adenocarcinoma and papillary RCC are also positive)."
  ],
  "molecular": [
   "TMPRSS2::ERG fusion is a recurrent molecular event; ERG rearrangement is found in a subset of tumors.",
   "DNA-repair gene alterations (including BRCA1, BRCA2, ATM, CHEK2, PALB2, FANCI, and MSH2) are clinically important in aggressive and metastatic disease.",
   "Mismatch-repair deficiency and homologous-recombination repair defects may guide therapeutic testing; germline/somatic testing is clinically relevant in selected patients.",
   "PIN-like adenocarcinoma frequently shows activating RAF/RAS-pathway mutations, differing from usual acinar and ductal carcinoma.",
   "Up to about 20% of aggressive or metastatic prostate cancers have germline or somatic alterations in DNA repair genes; HRR defects predict PARP inhibitor response and mismatch repair deficiency predicts checkpoint inhibitor response.",
   "Lecture data: PTEN deletion is found in about 45% of Gleason score 7 and higher cancers, and Gleason patterns 3 and 4 share the deletion in 84% of cases.",
   "Commercial genomic signatures: added value over clinicopathologic parameters for active surveillance remains to be determined.",
   "Pathogenesis: ETS-family drivers (for example TMPRSS2::ERG) occur in 25–50%; about half of the remaining cases have mutually exclusive mutations in FLI1, SPOP, FOXA1, or IDH1. Gain of 8q24 (MYC), PTEN loss, and TP53 inactivation are linked to progression.",
   "Black men have fewer TMPRSS2::ERG fusions and PTEN deletions and more SPOP mutations than men of European descent.",
   "Castration resistance: AR amplification, mutation, or rearrangement and AR splice variants (AR-V7 in circulating tumor cells predicts poor response to abiraterone and enzalutamide; tissue AR-V7 testing remains experimental); a small subset transdifferentiates to an AR-negative neuroendocrine phenotype.",
   "Testing for DNA repair defects (germline and somatic HRR) is recommended before PARP inhibitor therapy in castration-resistant disease; mismatch repair testing (IHC, MSI, or NGS) is indicated in advanced disease being considered for immunotherapy."
  ],
  "reporting": [
   "Stage with UICC/AJCC 8th edition TNM; the pT2 subdivision was dropped (no prognostic value). Use ICCR datasets (biopsy, prostatectomy, TURP).",
   "After grade, pathologic stage is the most important predictor. Extraprostatic extension is independent; seminal vesicle invasion (muscular wall of the extraprostatic portion) carries disease-specific mortality of 6% at 6 years and 15–27% at 15 years.",
   "A positive margin raises biochemical recurrence risk, but its effect on cancer-specific mortality is uncertain and modest relative to grade and stage.",
   "Biopsy: report the number of positive cores and linear extent; in Gleason score 7 (GG2/GG3) report the percentage of pattern 4, and report invasive cribriform carcinoma in scores 7–8. Specify the Gleason system version used.",
   "Ki-67 (cut-offs vary, mostly 5–10%) and PTEN loss are best-validated IHC prognostic markers.",
   "Tumor volume correlates with other prognostic factors, but its independent role is disputed; linear extent and number of positive cores on biopsy correlate with tumor volume, stage, and outcome.",
   "Perineural invasion on biopsy correlates with stage and outcome, but independent prognostic value is controversial. Lymphovascular invasion at prostatectomy (mostly high-grade cancer) is an independent predictor of recurrence and is rarely seen on biopsy.",
   "Extraprostatic extension can occasionally be diagnosed on biopsy when cancer infiltrates into or beyond attached adipose tissue.",
   "Regional nodes most often involved: external iliac, internal iliac, obturator, and presacral. Advanced cancers can reach liver, lung, and brain."
  ],
  "differential": [
   [
    "Benign mimics (atrophy, adenosis, crowded benign glands)",
    "Assess infiltrative architecture, cytology, basal-cell retention, and a panel of basal-cell markers."
   ],
   [
    "HGPIN",
    "HGPIN is confined to pre-existing glands and retains basal cells; invasive carcinoma lacks basal cells."
   ],
   [
    "IDC-P",
    "IDC-P is intraductal and retains at least partial basal cells; invasive acinar carcinoma lacks basal cells."
   ],
   [
    "Ductal adenocarcinoma",
    "Ductal morphology shows tall pseudostratified columnar cells with papillary or complex cribriform architecture."
   ],
   [
    "Urothelial or non-prostatic carcinoma",
    "Use a panel including NKX3.1/PSA/PAP and appropriate urothelial or organ-specific markers, with clinical correlation."
   ],
   [
    "PIN-like adenocarcinoma versus HGPIN",
    "PIN-like carcinoma has crowded glands without basal cells; HGPIN retains a basal layer."
   ]
  ],
  "pitfalls": [
   "Do not diagnose carcinoma on IHC alone; morphology remains primary.",
   "Cribriform architecture and/or IDC-P should be documented because of prognostic and potential genetic-testing implications.",
   "Sarcomatoid differentiation is a subtype/pattern of acinar adenocarcinoma, not a separate stromal sarcoma.",
   "Biopsy grade may differ from prostatectomy grade because of sampling and tumor heterogeneity.",
   "Small biopsy volume does not exclude significant cancer; large volume points to a large tumor.",
   "With prominent hormonal effects, Gleason grading is not recommended because treatment can create pseudo-patterns 4 and 5 and spurious upgrading.",
   "Paneth cell–like neuroendocrine differentiation (single-cell infiltrative pattern) should not upgrade the Gleason score.",
   "IHC-negative or aberrant results: about 13% of high-grade cancers are PSA-negative; some atrophic carcinomas are AMACR-negative or p63-positive."
  ]
 },
 {
  "id": "ductal",
  "organ": "epi",
  "name": "Prostatic Ductal Adenocarcinoma",
  "group": "Ductal",
  "tag": "Aggressive; often understaged",
  "site": "Often periurethral/central; may involve peripheral prostate and present as an exophytic urethral lesion.",
  "figs": [],
  "clinical": [
   "Usually affects older men; may present with urinary obstruction or hematuria, but can be asymptomatic.",
   "Serum PSA may be elevated or normal.",
   "May be mixed with acinar adenocarcinoma; pure ductal carcinoma is less common.",
   "Present in 2.6% of prostatic adenocarcinomas, mostly mixed with acinar carcinoma.",
   "Pure ductal adenocarcinoma accounts for only 0.2–0.4%. Periurethral tumors may project into the urethra and cause obstruction or gross hematuria; serum PSA is highly variable and may be lower than in acinar adenocarcinoma.",
   "Predilection for unusual metastases: lung, liver, and (rarely) brain, skin, penis, and testis; penile metastasis can masquerade as urothelial carcinoma because of its papillary features."
  ],
  "gross": [
   "Central tumors often protrude into the prostatic urethra as exophytic masses near the verumontanum; peripheral tumors look like acinar carcinoma; rarely multilocular cystic."
  ],
  "criteria": [
   "Papillary and/or complex cribriform glands lined by tall pseudostratified columnar cells.",
   "Papillae have true fibrovascular cores; cribriform lumina are often slit-like.",
   "In prostatectomy, report the percentage of ductal component; the WHO criterion uses >50% for ductal adenocarcinoma designation.",
   "On needle biopsy, even a pure lesion is termed prostate adenocarcinoma with ductal features."
  ],
  "histology": [
   "Tall columnar cells have abundant amphophilic or pale cytoplasm and elongated enlarged nuclei with prominent nucleoli.",
   "Papillary and large cribriform patterns are most characteristic; solid foci, comedonecrosis, and invasive single glands may coexist.",
   "Desmoplastic stroma and intraductal growth are frequent.",
   "Ductal carcinoma is graded using Gleason grading; ductal areas are assigned pattern 4 except comedonecrosis, which is pattern 5.",
   "Intraductal carcinoma is present in as many as 90% of cases, reflecting spread along prostatic ducts; ductal features (tall columnar cells, papillae) are often preserved in metastases.",
   "Stroma is often desmoplastic, unlike usual acinar carcinoma.",
   "Ductal tumors rarely appear in urine cytology as crowded columnar cells with palisading or pseudostratified hyperchromatic nuclei."
  ],
  "ihc": [
   "Usually positive for PSA, PAP, PSMA, NKX3.1, and AMACR.",
   "There is no IHC stain that reliably distinguishes ductal from acinar adenocarcinoma.",
   "CK20 is patchy positive in a subset (reported 23–60%).",
   "Use basal-cell markers when distinguishing intraductal growth from invasive carcinoma.",
   "GATA3 and p63 favor urothelial carcinoma; TTF1 supports lung adenocarcinoma in the appropriate differential."
  ],
  "molecular": [
   "Molecular findings overlap with acinar adenocarcinoma; shared ERG rearrangements support clonal relationship in many cases.",
   "Occasional molecular discordance has been reported; molecular findings are not required for routine diagnosis.",
   "Ductal carcinoma is typically clonally related to concurrent acinar carcinoma (shared ERG rearrangements); WHO5 kept it as a separate type because of its distinct behavior and metastatic pattern, while acknowledging possible future reclassification as an acinar subtype.",
   "May be enriched for DNA repair gene alterations (homologous recombination and mismatch repair); WNT pathway mutations (CTNNB1, APC) may be more common and are often mutually exclusive with PI3K pathway alterations."
  ],
  "reporting": [
   "Staged as acinar adenocarcinoma (UICC/AJCC 8th edition).",
   "Aggressive: any ductal component in a biopsy predicts higher biochemical failure and metastatic risk than matched acinar cancer; worse metastasis-free survival after prostatectomy; cribriform ductal tumors are more often advanced.",
   "Often understaged on biopsy; less responsive to androgen-deprivation therapy after failed local therapy than high-risk conventional adenocarcinoma; greater risk of metastatic disease than high-risk acinar cancer treated with radiotherapy.",
   "Large tumors at prostatectomy; risk of extraprostatic extension and seminal vesicle invasion correlates with the proportion of ductal component."
  ],
  "differential": [
   [
    "Acinar adenocarcinoma",
    "Ductal carcinoma has tall pseudostratified columnar cells, elongated nuclei, and papillary fibrovascular cores; prostate markers overlap."
   ],
   [
    "IDC-P / HGPIN",
    "Basal-cell markers and architecture are key; ductal carcinoma shows tall columnar epithelium and true papillae."
   ],
   [
    "Urothelial carcinoma involving ducts",
    "GATA3/p63 positivity and lack of prostate-lineage markers support urothelial origin."
   ],
   [
    "Colorectal or bladder adenocarcinoma",
    "Correlate with clinical/radiologic findings and use prostate-lineage markers; CDX2/villin are not reliable discriminators by themselves."
   ]
  ],
  "pitfalls": [
   "Ductal carcinoma may be under-sampled or under-staged on biopsy.",
   "Preserve the term ductal adenocarcinoma as a separate type in this WHO edition.",
   "Report ductal component percentage in prostatectomy; use 'adenocarcinoma with ductal features' on biopsy.",
   "In prostatectomy specimens, ductal adenocarcinoma is arbitrarily reserved for tumors with > 50% ductal morphology (report the percentage).",
   "Other differential diagnoses: urothelial carcinoma in situ involving ducts and acini, and extension from a colorectal, bladder, or urethral primary with enteric morphology; CDX2 and villin do not reliably separate these."
  ]
 },
 {
  "id": "tnepc",
  "organ": "epi",
  "name": "Treatment-Related Neuroendocrine Prostatic Carcinoma (t-NEPC)",
  "group": "Treatment-related NE",
  "tag": "After androgen-deprivation therapy",
  "site": "Prostate and metastatic sites; may show heterogeneous involvement.",
  "figs": [],
  "clinical": [
   "Arises after androgen-deprivation therapy, often in castration-resistant prostate cancer.",
   "May present with rapid progression despite androgen-receptor-directed therapy.",
   "Accounts for approximately 10–15% of castration-resistant prostate adenocarcinomas.",
   "Primary small cell neuroendocrine carcinoma is < 1% of prostate cancers; most high-grade adenocarcinomas show at least focal neuroendocrine differentiation.",
   "Arises by transdifferentiation of castration-resistant prostate cancer after potent androgen-deprivation therapy; lineage plasticity under AR signaling inhibitors (enzalutamide, abiraterone) is an emerging mechanism. Prostatic small cell carcinoma no longer responds to AR-targeted therapy; mean survival about 12 months."
  ],
  "gross": [
   "Nonspecific; same as other high-grade neuroendocrine carcinomas."
  ],
  "criteria": [
   "Prostatic carcinoma showing complete neuroendocrine differentiation or partial neuroendocrine differentiation admixed with adenocarcinoma after androgen-deprivation therapy.",
   "Correlate with a history of antiandrogen/androgen-deprivation therapy.",
   "Confirm neuroendocrine differentiation with synaptophysin and/or chromogranin in the appropriate morphology."
  ],
  "histology": [
   "Most commonly shows small-cell neuroendocrine carcinoma morphology; large-cell and mixed patterns also occur.",
   "May be pure neuroendocrine carcinoma or mixed with poorly differentiated adenocarcinoma.",
   "The transition between neuroendocrine and adenocarcinoma components is often abrupt.",
   "Metastatic deposits may show marked intratumoral heterogeneity.",
   "About 50% of tumors with a small cell component are mixed with adenocarcinoma; the overall Gleason score of such tumors is ≥ 8, but the neuroendocrine component is not graded.",
   "Paneth cell–like neuroendocrine differentiation (small nuclei, no prominent nucleoli, eosinophilic granules) is a separate pattern; its single-cell infiltrative growth should not upgrade the Gleason score.",
   "Most conventional high-grade adenocarcinomas show some neuroendocrine marker expression; routine chromogranin or synaptophysin staining of all biopsies is not necessary."
  ],
  "ihc": [
   "Synaptophysin and chromogranin support neuroendocrine differentiation.",
   "The small-cell component is typically negative for PSA and PAP.",
   "AR may be retained in a subset; TTF1 is positive in approximately half of small-cell components.",
   "p53 nuclear staining is common in small-cell carcinoma."
  ],
  "molecular": [
   "Losses of TP53, RB1, and PTEN and epigenetic alterations are implicated in lineage plasticity.",
   "EZH2 overexpression and altered DNA methylation profiles have been reported.",
   "Molecular testing is not required for routine morphologic diagnosis.",
   "Overexpression of MYCN and AURKA has been observed and may represent therapeutic opportunities."
  ],
  "reporting": [
   "Poor prognosis: more than half develop within 24 months of androgen-deprivation therapy; median survival after transdifferentiation about 7 months.",
   "Pure small cell carcinoma 8.9 months versus 26.1 months for mixed histology. Staged by UICC 8th edition."
  ],
  "differential": [
   [
    "Conventional acinar adenocarcinoma with focal neuroendocrine differentiation",
    "Focal neuroendocrine marker expression alone is common and does not establish t-NEPC; require appropriate morphology and clinical context."
   ],
   [
    "Primary small-cell or large-cell NEC",
    "Treatment history and clinical evolution support treatment-related disease; morphology/IHC may otherwise be similar."
   ],
   [
    "Metastatic small-cell carcinoma from another site",
    "Correlate with clinical history and imaging; prostate markers may be absent in the neuroendocrine component."
   ]
  ],
  "pitfalls": [
   "Do not perform routine neuroendocrine IHC on every conventional prostate biopsy; focal neuroendocrine differentiation alone has no established routine prognostic/therapeutic role.",
   "Do not include the small-cell component in Gleason grading."
  ]
 },
 {
  "id": "adenosq",
  "organ": "epi",
  "name": "Adenosquamous Carcinoma of the Prostate",
  "group": "Squamous / adenosquamous",
  "tag": "Very rare; aggressive",
  "site": "Prostate.",
  "figs": [],
  "clinical": [
   "Very rare; median reported age approximately 67–74 years.",
   "May arise de novo or after hormonal and/or radiation therapy for prostate adenocarcinoma.",
   "Patients commonly present with urinary obstruction/frequency; PSA may be elevated or normal; metastases may be present.",
   "About 0.003% of prostate cancers; less common than pure squamous cell carcinoma.",
   "Up to 72% have a prior diagnosis of prostate adenocarcinoma (often treated with hormone and/or radiation therapy); 29% present without such a history; up to 20% present with metastasis."
  ],
  "gross": [
   "Not well established."
  ],
  "criteria": [
   "Both malignant glandular (acinar) and malignant squamous components must be present.",
   "The components may be admixed, distinct, or show transition.",
   "Exclude urothelial carcinoma with divergent differentiation."
  ],
  "histology": [
   "Glandular component is commonly grade group 2 or higher.",
   "Squamous component varies widely in proportion and differentiation; nuclear pleomorphism is often more pronounced.",
   "A sarcomatous component is reported in a substantial subset (20–57%).",
   "The glandular component expresses prostate markers; the squamous component expresses basal-cell markers and is usually PSA-negative.",
   "The squamous component ranges from 5% to 95% of the tumor; transitions between glandular and squamous components are frequent."
  ],
  "ihc": [
   "Glandular component: PSA and/or PAP positive; ERG may be strong in the glandular component in ERG-rearranged cases.",
   "Squamous component: basal-cell markers positive and usually PSA-negative.",
   "NKX3.1 expression is not sufficiently characterized to serve as a defining feature."
  ],
  "molecular": [
   "Reported alterations include TMPRSS2::ERG fusion, PTEN deletion, and SPOP mutation.",
   "A FAM131A::BRAF fusion has been reported in an individual case; molecular testing may help in selected cases."
  ],
  "reporting": [
   "Aggressive: 20–31% present with metastasis; 5-year cancer-specific survival about 30%. Staged with AJCC/UICC TNM."
  ],
  "differential": [
   [
    "Urothelial carcinoma with divergent squamous/glandular differentiation",
    "Assess morphology and IHC of the non-squamous component, prior history, and radiologic findings."
   ],
   [
    "Pure squamous cell carcinoma",
    "Adenosquamous carcinoma requires a malignant glandular component as well as squamous carcinoma."
   ],
   [
    "Acinar adenocarcinoma with focal squamous differentiation",
    "Confirm a bona fide malignant squamous component and correlate with treatment history."
   ]
  ],
  "pitfalls": [
   "Do not classify as pure squamous carcinoma if a malignant glandular component is present.",
   "Document the components and consider a sarcomatous component."
  ]
 },
 {
  "id": "scc",
  "organ": "epi",
  "name": "Squamous Cell Carcinoma of the Prostate",
  "group": "Squamous / adenosquamous",
  "tag": "Extremely rare; poor prognosis",
  "site": "Prostate.",
  "figs": [],
  "clinical": [
   "Extremely rare; most reported patients are older than 70 years.",
   "Often occurs after hormone or radiation therapy for prostatic adenocarcinoma.",
   "Presents with urinary obstruction, dysuria, hematuria, or bone pain; PSA is usually not elevated.",
   "Pelvic nodal and osteolytic bone metastases are common.",
   "Radical prostatectomy or cystoprostatectomy is performed for organ-confined or locally advanced disease; there is no standard approach for metastatic disease and chemotherapy and radiation have questionable efficacy."
  ],
  "gross": [
   "Yellow-white, firm, often extensive, replacing most of the prostate; may compress the urethra or invade the bladder."
  ],
  "criteria": [
   "Malignant squamous architecture with keratinization and/or intercellular bridges and cellular anaplasia.",
   "No glandular component should be present.",
   "Exclude prostatic adenocarcinoma with squamous differentiation, direct extension of bladder carcinoma, and metastatic squamous carcinoma."
  ],
  "histology": [
   "Keratin pearls, intercellular bridges, and cytologic anaplasia resemble squamous carcinoma at other sites.",
   "Glandular elements should be absent.",
   "Grade as well, moderately, or poorly differentiated; Gleason grading/grade groups do not apply."
  ],
  "ihc": [
   "Usually positive for p63, 34βE12, CK5/6, and CK14.",
   "Usually negative for PSA, PAP, and PSMA.",
   "AMACR may be positive."
  ],
  "molecular": [
   "Limited case data report TMPRSS2::ERG fusion in 3 of 4 cases and SPOP mutation in one case.",
   "PTEN loss or mutation has also been reported; molecular testing is not routinely established.",
   "Pathogenesis is thought to follow treatment of adenocarcinoma (transdifferentiation after androgen deprivation or radiation, or squamous metaplasia of acini and ducts); the presence of TMPRSS2::ERG essentially confirms prostatic origin."
  ],
  "reporting": [
   "Poor prognosis with average survival 6–24 months and no known prognostic factors; staged with AJCC/UICC TNM."
  ],
  "differential": [
   [
    "Adenosquamous carcinoma",
    "Adenosquamous carcinoma contains a malignant glandular component."
   ],
   [
    "Urothelial carcinoma with squamous differentiation",
    "Use urothelial markers and assess for associated urothelial carcinoma/in situ disease."
   ],
   [
    "Bladder SCC extending into prostate",
    "Correlate with tumor epicenter and clinical/radiologic findings."
   ],
   [
    "Metastatic SCC",
    "Exclude a primary squamous carcinoma elsewhere; TMPRSS2::ERG fusion strongly supports prostatic origin in the appropriate setting."
   ]
  ],
  "pitfalls": [
   "Do not use PSA level alone to exclude prostate origin; serum PSA is usually not elevated.",
   "Gleason grading is not applicable.",
   "Prostatic origin should be established by exclusion and, in selected cases, molecular findings."
  ]
 },
 {
  "id": "acc",
  "organ": "epi",
  "name": "Adenoid Cystic (Basal Cell) Carcinoma of the Prostate",
  "group": "Basal cell",
  "tag": "Potentially aggressive",
  "site": "Prostate.",
  "figs": [],
  "clinical": [
   "Reported age range 42–93 years.",
   "Often presents with urinary obstruction and is diagnosed on transurethral resection; serum PSA is usually normal unless concurrent acinar carcinoma is present.",
   "Diagnosed most commonly on transurethral resection specimens, less often on biopsy; a concomitant acinar carcinoma is found in a minority."
  ],
  "gross": [
   "Not well established."
  ],
  "criteria": [
   "Basal-cell morphology and immunophenotype.",
   "Identify malignant features: cytoarchitectural atypia, stromal infiltration/between benign acini, perineural invasion, necrosis, or extraprostatic extension.",
   "Exclude metastatic adenoid cystic carcinoma from another primary site, including Cowper glands."
  ],
  "histology": [
   "Variable admixture of adenoid cystic/cribriform areas with inspissated secretions and basaloid solid nests.",
   "Less commonly, cords or small tubules with hyaline rims are present.",
   "Stroma may be desmoplastic; mitotic activity and Ki-67 vary widely.",
   "Five features support carcinoma over florid basal cell hyperplasia: cytoarchitectural atypia, stromal and interacinar invasion, perineural invasion, necrosis, and extraprostatic extension."
  ],
  "ihc": [
   "Basal-cell markers highlight the outermost cell layers; CK7 labels adluminal cells.",
   "PSA is positive in a minority; AMACR and androgen receptor are negative to weak.",
   "ERG is negative; BCL2 may be strongly positive and Ki-67 elevated.",
   "ERBB2/HER2 overexpression has been reported, but protein findings are inconsistent."
  ],
  "molecular": [
   "MYB::NFIB fusion is detected in approximately 17–47% by FISH and is not found in benign basal-cell proliferations.",
   "TMPRSS2::ERG fusion has not been identified in this entity.",
   "Most MYB::NFIB-positive cases (57%) have adenoid cystic–like morphology, whereas 93% of fusion-negative cases lack adenoid cystic–like features."
  ],
  "reporting": [
   "Extraprostatic extension in 44–71% at prostatectomy; distant metastasis in 14–29% (half died of disease); a potentially aggressive neoplasm requiring ablative therapy. Staged by UICC 8th edition."
  ],
  "differential": [
   [
    "Florid basal-cell hyperplasia",
    "Carcinoma shows atypia, infiltrative growth, perineural invasion, necrosis, or extraprostatic extension."
   ],
   [
    "Urothelial carcinoma",
    "Use morphology and prostate/basal-cell versus urothelial marker profile."
   ],
   [
    "High-grade acinar adenocarcinoma or NEC",
    "Basal-cell morphology and immunophenotype support adenoid cystic/basal-cell carcinoma."
   ],
   [
    "Metastatic adenoid cystic carcinoma",
    "Exclude a primary elsewhere, including salivary gland or Cowper gland."
   ]
  ],
  "pitfalls": [
   "The term 'basal cell carcinoma' can be confused with cutaneous basal cell carcinoma; use the full prostatic entity name.",
   "A subset is locally aggressive and can metastasize.",
   "WHO5 renamed this entity (formerly basal cell carcinoma) to avoid confusion with the far more common cutaneous tumor."
  ]
 },
 {
  "id": "stump",
  "organ": "stromal",
  "name": "Prostatic Stromal Tumor of Uncertain Malignant Potential (STUMP)",
  "group": "Stromal",
  "tag": "Unpredictable behavior",
  "site": "Transition or peripheral zone of the prostate.",
  "figs": [],
  "clinical": [
   "Rare; median age approximately 57.5 years (range 25–86).",
   "Usually presents with lower urinary tract obstruction; less commonly palpable mass, hematuria, hematospermia, or rectal fullness.",
   "May be incidental or form a large solid/partly cystic mass.",
   "Diagnosed in 0.43% of a prostatectomy and TURP cohort; older than patients with stromal sarcoma.",
   "Related terms not recommended: atypical stromal hyperplasia, stromal hyperplasia with atypia, phyllodes tumor, and cystic epithelial-stromal tumor."
  ],
  "gross": [
   "Whitish-tan, solid or partly cystic (smooth cysts with bloody, mucinous, or clear fluid); incidental microscopic foci to 15 cm."
  ],
  "criteria": [
   "Extensive proliferation of atypical prostatic stromal cells, without the nodularity and thick-walled vessels typical of benign prostatic hyperplasia.",
   "One or more characteristic stromal patterns may be present.",
   "Exclude prostatic stromal sarcoma and other mesenchymal tumors."
  ],
  "histology": [
   "Five patterns may occur alone or in combination: hypercellular atypical stromal cells with degenerative-appearing nuclei; hypercellular bland fusiform cells; phyllodes-like architecture; myxoid stroma with bland cells; and epithelioid stromal pattern.",
   "Benign prostatic glands may be admixed and may show crowding or other benign/proliferative changes.",
   "Extensive sampling is required to assess cellularity, atypia, mitotic activity, and possible sarcoma."
  ],
  "ihc": [
   "Vimentin and progesterone receptor are positive.",
   "CD34, SMA, and desmin are variably positive; ER is uncommon.",
   "KIT, S100, and STAT6 are negative."
  ],
  "molecular": [
   "Recurrent losses of chromosomes 13, 14, and 1p have been reported, supporting a distinct neoplastic entity.",
   "Molecular testing is not routinely required for diagnosis.",
   "Some consider the term to include benign prostatic hyperplasia with atypia; recurrent losses of chromosomes 13, 14, and 1p support a distinct neoplasm. STUMP and stromal sarcoma show similar alterations, with a higher mutation burden in sarcoma, but progression from STUMP to sarcoma has not been convincingly reported."
  ],
  "reporting": [
   "Most are not aggressive; about 15% recur after resection, and 14–22% coexist with stromal sarcoma in two cohorts. Histologic features do not predict behavior.",
   "Extensive sampling after needle biopsy detection is required. Staging is not relevant."
  ],
  "differential": [
   [
    "Florid benign prostatic hyperplasia",
    "STUMP shows extensive hypercellular atypical stroma and lacks the nodularity and thick-walled vessels typical of BPH."
   ],
   [
    "Prostatic stromal sarcoma",
    "Sarcoma shows increased mitoses, atypical mitoses, necrosis, marked hypercellularity, and non-degenerative nuclear pleomorphism."
   ],
   [
    "Other spindle-cell tumors",
    "Exclude solitary fibrous tumor, inflammatory myofibroblastic tumor, smooth-muscle tumors, rhabdomyosarcoma, GIST, sarcomatoid carcinoma, and seminal-vesicle tumors."
   ]
  ],
  "pitfalls": [
   "Clinical behavior is unpredictable; most cases are not aggressive, but recurrence after resection occurs in approximately 15%.",
   "Histologic pattern does not reliably predict clinical behavior or concurrent stromal sarcoma."
  ]
 },
 {
  "id": "pss",
  "organ": "stromal",
  "name": "Prostatic Stromal Sarcoma",
  "group": "Stromal",
  "tag": "Malignant stromal tumor",
  "site": "Transition and peripheral zones of the prostate.",
  "figs": [],
  "clinical": [
   "Very rare (<0.1% of prostatic cancers); mean age approximately 51.5 years (range 25–86).",
   "Approximately half of reported patients are younger than 50 years.",
   "Presents with lower urinary tract obstruction; other symptoms include palpable mass, hematuria, hematospermia, or rectal fullness."
  ],
  "gross": [
   "2–18 cm, gray, white, tan, or yellow; firm or fleshy; cystic change and hemorrhage possible."
  ],
  "criteria": [
   "Diffuse stromal neoplasm with hypercellularity and cytologic atypia.",
   "Increased mitotic activity and/or atypical mitoses; necrosis may be present.",
   "Exclude STUMP, sarcomatoid carcinoma, postirradiation sarcoma, and other primary mesenchymal malignancies.",
   "Desirable: IHC positive for CD34 and progesterone receptor."
  ],
  "histology": [
   "May be circumscribed or infiltrate between benign prostatic glands.",
   "Patterns include storiform, epithelioid, fibrosarcomatous, leaf-like/phyllodes-like, or patternless growth.",
   "Tumor cells show hypercellularity, atypia, increased mitoses, and atypical mitotic figures; necrosis may occur."
  ],
  "ihc": [
   "Vimentin is positive; CD34 is variable.",
   "SMA and desmin are usually negative; ER and PR are uncommon.",
   "Pancytokeratin is rarely positive."
  ],
  "molecular": [
   "Molecular alterations are heterogeneous and largely non-recurrent; chromosome 13/14 losses have been reported.",
   "MED12 mutations were not detected in the cited specialized prostatic stromal tumor series.",
   "No routine diagnostic molecular test is established.",
   "A next-generation sequencing study of 11 stromal sarcomas and 14 STUMP found largely non-recurrent, heterogeneous alterations; some tumors harbor aberrations seen in mesenchymal tumors at other sites."
  ],
  "reporting": [
   "Potential for aggressive behavior with distant metastasis to bone and lung; staged with the soft tissue sarcoma TNM system."
  ],
  "differential": [
   [
    "STUMP",
    "Sarcoma shows increased/atypical mitoses, necrosis, and more overt non-degenerative cytologic atypia."
   ],
   [
    "Sarcomatoid prostate carcinoma",
    "Often occurs after prostate carcinoma and treatment; focal pancytokeratin expression in the sarcomatoid component supports epithelial lineage."
   ],
   [
    "Postirradiation sarcoma",
    "A history of pelvic radiation raises this possibility."
   ],
   [
    "Other sarcomas",
    "Exclude leiomyosarcoma, rhabdomyosarcoma, and other lineage-defined mesenchymal tumors."
   ]
  ],
  "pitfalls": [
   "STUMP and stromal sarcoma may coexist; thorough sampling is important.",
   "Do not classify a sarcomatoid carcinoma as stromal sarcoma without excluding epithelial differentiation.",
   "Postirradiation sarcoma can be difficult to separate from high-grade stromal sarcoma; a history of pelvic radiation should raise this possibility."
  ]
 },
 {
  "id": "sv-cystadenoma",
  "organ": "sv",
  "name": "Cystadenoma of the Seminal Vesicle",
  "group": "Seminal vesicle: glandular",
  "tag": "Benign; fewer than two dozen cases",
  "site": "Confined to the seminal vesicle.",
  "figs": [],
  "clinical": [
   "Reported in men aged 23–66 years; fewer than two dozen cases documented since the term was introduced in 1951.",
   "Usually presents with obstructive urinary symptoms; may be an asymptomatic mass."
  ],
  "gross": [
   "Cystic to solid mass up to 150 mm; tan-white cut surface with cysts of variable size."
  ],
  "criteria": [
   "Seminal vesicle location with confinement to the organ.",
   "Variably sized cysts lined by bland cuboidal epithelium.",
   "No destructive stromal invasion or malignant epithelial component."
  ],
  "histology": [
   "Glandular spaces of varying sizes with branching lumina in a lobular arrangement and scant stroma.",
   "Cuboidal lining without atypia; cystic spaces often contain granular intraluminal secretions."
  ],
  "ihc": [
   "Epithelium is positive for cytokeratin and negative for PSA, PAP, and calretinin; focal luminal AMACR positivity can occur.",
   "Stromal cells are weakly positive for SMA and negative for S100."
  ],
  "molecular": [
   "Not relevant; no recurrent alteration is established."
  ],
  "reporting": [
   "Local excision is curative. Staging is not relevant."
  ],
  "differential": [
   [
    "Mixed epithelial and stromal tumor",
    "Cystadenoma has scant stroma; MEST has a more prominent, often hypercellular stromal component."
   ],
   [
    "Primary seminal vesicle adenocarcinoma",
    "Adenocarcinoma shows malignant cytology and invasive growth; cystadenoma has a bland cuboidal lining."
   ],
   [
    "Cystic lesions of adjacent organs",
    "Establish the epicenter and the relationship to prostate, bladder, and rectum."
   ]
  ],
  "pitfalls": [
   "A large cystic mass may obscure its site of origin; correlate with imaging and operative findings.",
   "Focal AMACR staining alone does not establish prostatic adenocarcinoma."
  ]
 },
 {
  "id": "sv-adenoca",
  "organ": "sv",
  "name": "Adenocarcinoma of the Seminal Vesicle",
  "group": "Seminal vesicle: glandular",
  "tag": "Rare; poor prognosis",
  "site": "Seminal vesicle; may invade adjacent structures.",
  "figs": [],
  "clinical": [
   "About 60 primary cases reported; mainly men aged 40–70 years (mean 62; range 19–90).",
   "Presents with urinary obstruction and hematuria; hematospermia is rare.",
   "Ultrasound, PET-CT, and MRI help define extent and exclude local spread from adjacent organs."
  ],
  "gross": [
   "Large cystic or solid mass (30–50 mm); may be bilateral."
  ],
  "criteria": [
   "Seminal vesicle location (or, for large tumors, a seminal vesicle epicenter).",
   "Adenocarcinoma, often with papillary-glandular and trabecular growth.",
   "Exclusion of metastasis and local spread, clinically and pathologically.",
   "Supportive immunohistochemistry."
  ],
  "histology": [
   "Glandular differentiation with trabecular and papillary patterns; papillary clear cell pattern with occasional hobnail cells.",
   "Goblet cells and mucin secretion may be seen; mucin production is helpful.",
   "Seminal vesicle intraepithelial neoplasia has been proposed as a precursor."
  ],
  "ihc": [
   "Tumor cells: positive for PAX8, CK7, CEA, and CA125; negative for PSA, PAP, AR, p63, GATA3, WT1, calretinin, and CDX2.",
   "CK20 is variable; AMACR is focally positive or negative.",
   "Benign seminal vesicle epithelium (for comparison): positive for PAX2, PAX8, 34βE12, and p63; negative for AMACR, PSA, PAP, NKX3.1, and P501S."
  ],
  "molecular": [
   "Not relevant; no recurrent alteration is established.",
   "Serum CA125 may help monitor recurrence (a marker, not a molecular diagnostic test)."
  ],
  "reporting": [
   "Poor prognosis, with survival usually < 3 years; complete resection plus chemotherapy can occasionally cure; some tumors respond to adjuvant hormone therapy.",
   "Penile and lung metastases have been reported. WHO5 lists staging as not relevant."
  ],
  "differential": [
   [
    "Prostatic adenocarcinoma involving seminal vesicle",
    "Usually expresses NKX3.1, PSA, PAP, or P501S; correlate with a prostatic primary and pattern of spread."
   ],
   [
    "Urothelial carcinoma of bladder",
    "GATA3 and/or p63 expression and a bladder primary favor urothelial origin."
   ],
   [
    "Colorectal adenocarcinoma",
    "CDX2 and often CK20 favor an intestinal primary."
   ],
   [
    "Squamous cell carcinoma",
    "Squamous differentiation and keratinization without glands."
   ],
   [
    "Other clear cell or papillary adenocarcinomas",
    "Use epicenter, clinical evaluation, mucin, and a lineage-directed panel."
   ]
  ],
  "pitfalls": [
   "Primary seminal vesicle adenocarcinoma is a diagnosis of exclusion; direct extension from the prostate is much more common.",
   "A PAX8-positive, CK7-positive phenotype supports but does not prove seminal vesicle origin.",
   "Large tumors may obscure the site of origin; imaging and operative findings are essential.",
   "Seminal vesicle involvement by prostatic carcinoma is staged pT3b (see the prostate section)."
  ]
 },
 {
  "id": "sv-scc",
  "organ": "sv",
  "name": "Squamous Cell Carcinoma of the Seminal Vesicle",
  "group": "Seminal vesicle: squamous",
  "tag": "Six reported cases; poor prognosis",
  "site": "Seminal vesicle; left and right involved equally.",
  "figs": [],
  "clinical": [
   "Six cases reported, all from eastern Asia; mean age 52 years (range 26–69).",
   "Gross hematuria is the most frequent presentation; also hematospermia, dysuria, and bladder outlet obstruction; PSA is normal.",
   "One tumor arose in an acquired cyst after gonorrhea and another in a patient with Zinner syndrome."
  ],
  "gross": [
   "Unilateral cystic and solid masses with tan to white cut surfaces, 40–110 mm."
  ],
  "criteria": [
   "Seminal vesicle epicenter.",
   "Squamous morphology with keratinization; no glandular differentiation or mucin.",
   "Exclusion of local spread or metastasis from other sites."
  ],
  "histology": [
   "Keratinizing squamous cell carcinoma with cystic spaces of variable size.",
   "Marked chronic inflammation and foci of squamous metaplasia are common."
  ],
  "ihc": [
   "Positive for p63 and CK5/6; negative for CK7, CK20, PSA, and CEA."
  ],
  "molecular": [
   "Not relevant; sporadic p53 accumulation without evident mutation was reported in metaplastic epithelium and carcinoma in one case."
  ],
  "reporting": [
   "Generally poor prognosis: reported courses include rectal metastasis 7 months after resection despite chemotherapy, and pelvic metastasis at 28 months with death 6 months later. Staging is not relevant."
  ],
  "differential": [
   [
    "Bladder or prostatic urethral SCC",
    "Look for a primary in the bladder or urethra with secondary seminal vesicle involvement."
   ],
   [
    "Prostatic adenosquamous carcinoma",
    "May contain glands and arise in the prostate; assess epicenter and sample extensively."
   ],
   [
    "Metastatic SCC",
    "Exclude a primary elsewhere by history, imaging, and distribution."
   ],
   [
    "Squamous metaplasia with inflammation",
    "Lacks destructive invasion, significant atypia, and a mass."
   ]
  ],
  "pitfalls": [
   "The diagnosis requires convincing seminal vesicle origin, not simply squamous carcinoma involving the seminal vesicle.",
   "Marked inflammation and adjacent squamous metaplasia are clues but not independently diagnostic."
  ]
 },
 {
  "id": "sv-mest",
  "organ": "sv",
  "name": "Mixed Epithelial and Stromal Tumor of the Seminal Vesicle",
  "group": "Seminal vesicle: mixed",
  "tag": "Usually benign; rare malignant behavior",
  "site": "Centered in the seminal vesicle.",
  "figs": [],
  "clinical": [
   "About a dozen well-described cases; mean age 54 years (range 39–82); average size 67 mm (5–160 mm).",
   "Obstructive lower urinary tract symptoms, hematospermia, fever, or abdominal pain; a mass above the prostate may be found on rectal examination or CT.",
   "Related terms not recommended: cystic epithelial-stromal tumor, fibroadenoma, adenomyoma, mesonephric hamartoma, Müllerian adenosarcoma–like tumor, phyllodes tumor, and cystosarcoma phyllodes."
  ],
  "gross": [
   "Well-circumscribed, solid and cystic, tan to white mass centered in the seminal vesicle; occasionally spongiform."
  ],
  "criteria": [
   "Origin in the seminal vesicle.",
   "Biphasic tumor with benign epithelium and spindled stromal cells; the stroma is more pronounced and often hypercellular than in cystadenoma.",
   "Exclusion of prostatic stromal tumors and sarcomas that incorporate epithelial elements.",
   "Desirable: stromal cells positive for ER and PR."
  ],
  "histology": [
   "Cysts lined by columnar or cuboidal epithelium with occasional hobnailing, papillary infolding, or tufting.",
   "Stroma may condense around distorted glandular spaces.",
   "Rare tumors show stromal atypia and mitotic activity and may behave malignantly."
  ],
  "ihc": [
   "Stroma: positive for ER, PR, vimentin, desmin, SMA, h-caldesmon, and CD34; negative for inhibin, S100, and KIT.",
   "Epithelium: positive for CK7; negative for CK20, PSA, and PAP."
  ],
  "molecular": [
   "Not relevant; no recurrent alteration is established."
  ],
  "reporting": [
   "Occasional patients develop local recurrence or metastasis. Staging is not relevant."
  ],
  "differential": [
   [
    "Cystadenoma",
    "Scant stroma versus a conspicuous, often hypercellular stromal component in MEST."
   ],
   [
    "Prostatic stromal tumor of uncertain malignant potential",
    "Establish the epicenter; prostatic stromal tumors arise in the prostate and may entrap glands."
   ],
   [
    "Prostatic stromal sarcoma",
    "Look for a prostatic primary and malignant stromal features."
   ],
   [
    "Fibroadenoma or adenomyoma",
    "Exceedingly rare terms with overlapping features; interpret in the context of biphasic morphology."
   ]
  ],
  "pitfalls": [
   "Do not classify as cystadenoma when the stromal component is substantial and hypercellular.",
   "Assess stromal atypia, mitotic activity, and necrosis because rare tumors behave malignantly.",
   "The anatomic epicenter is critical when separating this tumor from a prostatic stromal neoplasm."
  ]
 }
];

// ===== Added: mimickers, subtypes, and grading figures (Magi-Galluzzi lectures) =====

export const mimicIntro: string[] = [
 "Core message: most lesions that mimic cancer are small crowded glands (Gleason score 6 look-alikes) or cellular or foamy proliferations (Gleason score 7–10 look-alikes); knowing each lesion's setting and unique feature prevents overdiagnosis.",
 "Approach (lecture): at low power assess architecture and growth pattern and luminal contents; then cytoplasmic features; at high power assess nuclei; then look at the stroma (cellularity, hyalinization, inflammation); use IHC last.",
 "Cancer criteria (WHO5): pathognomonic = perineural invasion, glomerulations, mucinous fibroplasia; major = infiltrative growth, absent basal cells, nuclear atypia; minor = amphophilic cytoplasm, hyperchromasia, intraluminal eosinophilic material, crystalloids, blue-tinged mucin, adjacent HGPIN, periacinar clefting.",
 "Mimickers of Gleason score 6 (small crowded glands): adenosis, atrophy, basal cell hyperplasia, Cowper gland, mesonephric remnant hyperplasia, mucinous metaplasia, nephrogenic adenoma, radiation atypia, and verumontanum mucosal gland hyperplasia.",
 "Mimickers of Gleason score 7–10: clear cell cribriform hyperplasia, malakoplakia, nonspecific granulomatous prostatitis, paraganglia, sclerosing adenosis, signet ring–like lymphocytes or stromal cells, and xanthoma.",
 "Normal anatomic structures that can be mistaken for tumor: central zone glands, seminal vesicle and ejaculatory duct epithelium, Cowper gland, verumontanum mucosal glands, mesonephric remnants, and paraganglia."
];

export const mimicAHead: string[] = [
 "Mimicker",
 "Setting",
 "Key histology",
 "IHC",
 "How to separate from carcinoma"
];

export const mimicARows: string[][] = [
 [
  "Adenosis (atypical adenomatous hyperplasia)",
  "Transition zone and periurethral; 2–20% of TURP, about 1% of biopsies, up to 33% of prostatectomies; often multifocal",
  "Lobular proliferation of small crowded glands merging with larger benign glands; pale to clear cytoplasm; bland nuclei, rare small nucleoli; corpora amylacea common",
  "Fragmented HMWCK and p63; focal PSA and PSAP; AMACR positive in about 10%",
  "Lobular architecture, no markedly enlarged nuclei or very large nucleoli, fragmented basal layer; not associated with increased cancer risk"
 ],
 [
  "Atrophy (simple, cystic, partial) and post-atrophic hyperplasia",
  "Very common and age-related; mostly peripheral zone, also central and transition zones; often with inflammation",
  "Distorted glands with scant cytoplasm and crowded nuclei (basophilic look); partial atrophy has pale cytoplasm and an undulating luminal surface with papillary infolding; post-atrophic hyperplasia is a lobular cluster of small atrophic acini around a dilated duct with stromal sclerosis",
  "Basal cells intact or patchy (HMWCK, p63)",
  "Lobular pattern, bland nuclei, inconspicuous nucleoli, patchy basal cells (see the atrophy versus atrophic carcinoma table)"
 ],
 [
  "Basal cell hyperplasia (BCH)",
  "Mostly transition zone; 3–15%; uncommon in the peripheral zone",
  "Complete: solid nests of dark blue cells without luminal differentiation. Incomplete: small lumina lined by clear cells and surrounded by several layers of basal cells. Unusual patterns: intracytoplasmic globules, lamellar calcifications, pseudocribriform architecture, prominent nucleoli, mitoses, increased stromal cellularity",
  "Strong HMWCK and p63; weak or focal PSA and PSAP",
  "Basal-cell phenotype on IHC; nodular, BPH-associated growth in acellular stroma"
 ],
 [
  "Cowper (bulbourethral) gland",
  "Paired glands (about 1 cm) in skeletal muscle of the urogenital diaphragm near the apex; incidental in 0.006% of needle biopsies",
  "Circumscribed lobule of small uniform acini lined by mucin-filled cells with a central duct; bland small nuclei, inconspicuous nucleoli; mimics foamy gland carcinoma",
  "Mucicarmine, PAS-D, and Alcian blue positive; S-100 positive; PSA variable, PSAP negative; basal cells SMA positive; HMWCK positive in ducts, weak around acini",
  "Lobular configuration with a central duct, mucinous cytoplasm, apical location near skeletal muscle; p63-positive basal cells"
 ],
 [
  "Mesonephric remnant hyperplasia",
  "Uncommon; 0.6% of TURP",
  "Lobular or infiltrative proliferation of crowded small tubules lined by cuboidal cells with scant cytoplasm; small acini with colloid-like secretions; solid nests with empty lumina; bland nuclei, no prominent nucleoli",
  "PAS- and Alcian blue–positive secretions; variable HMWCK; PSA and PSAP negative",
  "Colloid-like eosinophilic secretions, bland cytology, PSA-negative"
 ],
 [
  "Nephrogenic adenoma",
  "Mostly urinary bladder; also prostatic urethra; associated with radiation, surgery, stones, instrumentation, BCG, and renal transplantation",
  "Tubules, cords, and signet ring–like tubules with prominent nucleoli; may involve muscle; blue-tinged secretions in about one third; patterns: tubular, cystic, polypoid-papillary, diffuse, flat",
  "AMACR focal to diffuse; PAX2 and CK7 positive; PSA focal in about one third and PSAP in about half; HMWCK negative in some; PSMA-block negative",
  "Hobnail cells in granulation tissue or urethral mucosa, history of instrumentation or radiation, PAX2 positive"
 ],
 [
  "Radiation atypia",
  "After radiotherapy; may coexist with residual carcinoma",
  "Severe cytologic atypia in benign glands (enlarged hyperchromatic nuclei, prominent nucleoli), prominent atrophy, urothelial or squamous metaplasia, stromal fibrosis and edema, arterial changes",
  "HMWCK or p63 is invaluable in difficult cases",
  "Atypia without an infiltrative architecture; basal cells present"
 ],
 [
  "Mucinous metaplasia",
  "Uncommon",
  "Benign glands lined by mucin-rich cells",
  "Basal cells retained",
  "Bland nuclei with preserved basal cells; do not confuse with foamy gland or mucinous carcinoma"
 ],
 [
  "Verumontanum mucosal gland hyperplasia",
  "Verumontanum (urethral crest)",
  "Crowded small glands at the verumontanum",
  "Basal cells present (patchy)",
  "Characteristic location and bland cytology"
 ]
];

export const mimicBRows: string[][] = [
 [
  "Clear cell cribriform hyperplasia",
  "8% of untreated prostates; central and transition zones",
  "Nodular at low power; glands with cribriform and complex papillary proliferation; clear cytoplasm, uniform round lumina, small bland nuclei without prominent nucleoli",
  "Prominent focal basal cell layer (HMWCK positive)",
  "Basal cells, bland nuclei; not a risk factor for neoplasia"
 ],
 [
  "Malakoplakia",
  "Rare; prostate involved in about 10% of cases; infiltrative lesion",
  "Diffuse sheets of macrophages admixed with lymphocytes and plasma cells; intra- and extracellular Michaelis-Gutmann bodies; variant of granulomatous prostatitis from defective lysosomal digestion of bacteria",
  "von Kossa and PAS-D positive bodies; CD68 positive; PSA, PSAP, and keratin negative",
  "Histiocytes with targetoid calcified bodies; no epithelial markers"
 ],
 [
  "Nonspecific granulomatous prostatitis",
  "3.4% of unselected specimens",
  "Focal or diffuse histiocytic process centered on ducts and acini with lymphocytes, plasma cells, eosinophils, and neutrophils; early phase has dilated ducts filled with neutrophils, debris, and desquamated cells; old phase is more fibrotic; no caseation",
  "AE1/3 negative, PSA negative; KP-1 and CD68 positive",
  "Inflammatory background with histiocytes; epithelioid cells are keratin negative"
 ],
 [
  "Paraganglia",
  "Prostatic stroma or bladder neck muscle next to the lateral neurovascular bundle",
  "Small solid nests with clear or amphophilic finely granular cytoplasm in a zellballen pattern; hyperchromatic nuclei with inconspicuous nucleoli",
  "Chromogranin, synaptophysin, NSE, and S-100 positive; PSA and PSAP negative; CAM5.2 negative in the lecture case",
  "Neuroendocrine phenotype; avoid misreading as extraprostatic tissue or tumor (overstaging of organ-confined cancer)"
 ],
 [
  "Sclerosing adenosis",
  "Largely restricted to the transition zone",
  "Circumscribed proliferation of well-formed glands and single cells in dense spindle cell stroma; thick eosinophilic basement membrane; clear or eosinophilic cytoplasm; prominent, sometimes hyperplastic basal cells; no significant atypia; crystalloids or acid mucin may be present",
  "Basal cells express HMWCK, p63, SMA, and S-100",
  "Basal cells that express myoepithelial markers (SMA, S-100)"
 ],
 [
  "Signet ring–like lymphocytes and stromal cells; crushed lymphocytes",
  "Small biopsies with crush artifact",
  "Single cells with clear or vacuolated cytoplasm or crushed dark nuclei in the stroma",
  "Keratin and prostate markers negative; lymphoid or stromal markers positive",
  "Lack of gland formation with negative epithelial stains; pursue IHC when single cells raise concern for pattern 5"
 ],
 [
  "Xanthoma",
  "Rare; circumscribed collections",
  "Circumscribed cluster of uniform lipid-laden histiocytes with clear to foamy vacuolated cytoplasm; benign-appearing nuclei without prominent nucleoli; no gland formation",
  "CD68 positive; CK, PSA, and PSAP negative",
  "Histiocytic phenotype; differential diagnosis is foamy high-grade adenocarcinoma"
 ]
];

export const mimicCHead: string[] = [
 "Carcinoma subtype or pattern",
 "Benign condition it mimics",
 "Clues that favor carcinoma"
];

export const mimicCRows: string[][] = [
 [
  "Atrophic pattern",
  "Atrophy",
  "Infiltrative single glands, prominent nucleoli, hard eosinophilic secretions, absent basal cells"
 ],
 [
  "Foamy gland",
  "Xanthoma, Cowper gland",
  "Glandular architecture; basal cells absent; AMACR positive in more than 90%"
 ],
 [
  "Pseudohyperplastic",
  "Epithelial hyperplasia, HGPIN",
  "Glandular crowding, nuclear enlargement, macronucleoli, intraluminal crystalloids; complete loss of basal cells; AMACR positive in 70–83%"
 ],
 [
  "Carcinoma with inflammation",
  "Inflammatory atypia",
  "Nuclear atypia and infiltrative growth beyond reactive change"
 ],
 [
  "Signet ring–like",
  "Artifactual change",
  "Vacuoles displacing nuclei; epithelial markers positive; at least 25% of tumor cells for the subtype"
 ],
 [
  "PIN-like carcinoma",
  "HGPIN",
  "Crowded glands, no basal cells, PSA positive, no fibrovascular papillae or necrosis"
 ],
 [
  "IDC-P",
  "HGPIN",
  "Preserved basal cells but dense cribriform or solid growth, comedonecrosis, or nuclei at least 6 times normal"
 ],
 [
  "Ductal adenocarcinoma, papillary pattern",
  "HGPIN",
  "True papillae with fibrovascular cores; tall pseudostratified cells"
 ]
];

export const atrophyHead: string[] = [
 "Feature",
 "Atrophy",
 "Atrophic pattern carcinoma"
];

export const atrophyRows: string[][] = [
 [
  "Architecture",
  "Preservation of lobular architecture; low-power feature",
  "Infiltrative appearance; single separate glands between larger benign glands"
 ],
 [
  "Basal cell layer",
  "Usually intact (patchy in partial atrophy)",
  "Absent"
 ],
 [
  "Adjacent acini",
  "Often atrophic",
  "Variable"
 ],
 [
  "Nuclei (enlargement)",
  "Normal or mild",
  "Moderate to severe; high nuclear-to-cytoplasmic ratio"
 ],
 [
  "Nucleoli",
  "Inconspicuous",
  "Prominent"
 ],
 [
  "Hard eosinophilic secretions",
  "Rare",
  "Very common"
 ],
 [
  "Basophilic mucin",
  "Rare",
  "Common"
 ],
 [
  "Crystalloids",
  "Rare",
  "Occasional"
 ]
];

export const atrophyPoints: string[] = [
 "Atrophy types: simple, cystic, partial, and post-atrophic hyperplasia; all can look infiltrative and basophilic at low power because of scant cytoplasm and crowded nuclei.",
 "Partial atrophy: lobular or diffuse pattern, pale cytoplasm lacking basophilia, nuclei spaced apart (may span the cell height), undulating luminal surface with papillary infolding; basal cells are patchy with HMWCK or p63, which is a benign finding.",
 "Post-atrophic hyperplasia: lobular distribution of small atrophic acini around a large dilated duct, with stromal fibrosis or sclerosis; basal cells are preserved.",
 "WHO5: atrophic pattern carcinoma (up to 16% of prostatectomies) is usually mixed with typical carcinoma; AMACR is negative in 30%; some are p63 positive (aberrant), so use HMWCK; usually Gleason pattern 3.",
 "Criteria table adapted from Cheville and Bostwick (Am J Surg Pathol 1995) and Elgan (Am J Surg Pathol 1997) as cited in the lecture."
];

export const hyperPoints: string[] = [
 "Adenosis: key features separating it from carcinoma are lack of significantly enlarged nuclei, absence of very large nucleoli, small crowded glands that share cytoplasmic and nuclear features with adjacent recognizably benign glands within the nodule, a fragmented basal cell layer, and corpora amylacea (common in adenosis, rare in carcinoma).",
 "Adenosis was the source of most historical Gleason score 2–4 diagnoses (original patterns 1 and 2); Gleason score 2–4 should not be diagnosed on needle biopsy.",
 "BCH: nodular or diffuse proliferation of round, occasionally cribriform glands associated with acellular stroma (part of the BPH spectrum); IHC pattern is strong HMWCK or p63 with weak or focal PSA and PSAP.",
 "Sclerosing adenosis: transition zone, circumscribed, spindle-cell stroma with a thick basement membrane; basal cells express HMWCK, p63, SMA, and S-100.",
 "Clear cell cribriform hyperplasia: cribriform nodules with clear cytoplasm and uniform round lumina, focal prominent basal cells; not a risk factor for neoplasia."
];

export const glandsPoints: string[] = [
 "Cowper gland: look for a circumscribed lobule of uniform mucinous acini with a central duct next to skeletal muscle near the apex; mucin stains (mucicarmine, PAS-D, Alcian blue) are positive, p63 highlights basal cells, and PSAP is negative.",
 "Nephrogenic adenoma: when a small group of AMACR-positive tubules appears in granulation tissue or urethral mucosa (often after radiation, instrumentation, or surgery), consider PAX2 and CK7 (positive) with p63, PSA, and PSMA-block (negative).",
 "Radiation: benign glands can show severe atypia, so base the diagnosis on architecture; HMWCK or p63 is invaluable.",
 "Mesonephric remnant hyperplasia: colloid-like secretions, bland cells, PSA and PSAP negative."
];

export const g710Points: string[] = [
 "Paraganglia: neuroendocrine marker positive, PSA and PSAP negative; a cluster of cells with clear granular cytoplasm in muscle or fibrous stroma is not high-grade carcinoma if keratin (CAM5.2), AMACR, and p63 are negative.",
 "Xanthoma versus foamy high-grade adenocarcinoma: xanthoma has no gland formation or nuclear atypia and is CD68 positive and CK negative; foamy carcinoma is keratin positive with nuclear atypia and nucleoli.",
 "Malakoplakia and granulomatous prostatitis: histiocytic infiltrates (CD68 or KP-1 positive, keratin negative); look for Michaelis-Gutmann bodies in malakoplakia."
];

export const casesHead: string[] = [
 "Biopsy or TURP scenario",
 "Diagnosis",
 "Key observations"
];

export const casesRows: string[][] = [
 [
  "Needle biopsy, right apex, elevated PSA; pale lobule in the core",
  "Cowper gland",
  "Lobule of mucinous glands with bland nuclei; p63-positive basal cells; differential was foamy gland carcinoma and mucinous metaplasia"
 ],
 [
  "TURP, 80-year-old man after radiotherapy for Gleason score 3+4=7, hematuria, calcified tissue",
  "Nephrogenic adenoma",
  "Tubules and signet ring–like cells; AE1/3, CAM5.2, CK7, and PAX2 positive; p63, PSA, and PSMA negative"
 ],
 [
  "Needle biopsy, nests of clear cells in muscle, PSA elevated",
  "Paraganglia",
  "CAM5.2 negative, S-100 positive; high-grade carcinoma in the differential is CAM5.2 positive and p63 negative"
 ],
 [
  "Needle biopsy with foamy cells around a benign gland",
  "Xanthoma",
  "CD68 positive, CAM5.2 negative; foamy high-grade carcinoma shows nuclear atypia and keratin positivity"
 ],
 [
  "Needle biopsy, nests and cords with deeply amphophilic cytoplasm",
  "Adenocarcinoma with Paneth cell–like neuroendocrine differentiation",
  "Chromogranin and synaptophysin positive, rare eosinophilic granules, low Ki-67 (under 5%); do not upgrade the Gleason score (WHO5)"
 ],
 [
  "Needle biopsy, a few atypical glands; p63/ERG negative",
  "Small focus of atypical glands (ASAP)",
  "Negative p63 in a small atypical focus is not diagnostic of cancer; repeat biopsy if clinically indicated"
 ],
 [
  "Needle biopsy, atrophic-looking glands, nests, and cords",
  "Adenocarcinoma with aberrant p63 expression",
  "Diffuse nonbasal nuclear p63; HMWCK and CK5/6 negative; about 0.3% of cases; usually coexists with typical carcinoma; no proven prognostic significance"
 ],
 [
  "Needle biopsy, large glands with tall columnar cells and mucin",
  "PIN-like carcinoma",
  "PSA positive; p63 labels only scattered basal cells; CDX2 negative; Gleason score 3+3=6 (WHO5)"
 ],
 [
  "TURP frozen section, tumor throughout the prostatic urethra",
  "Gleason score 4+5=9 (Grade Group 5) adenocarcinoma with intraductal features",
  "Frozen section was read as urothelial carcinoma colonizing ducts; NKX3.1 positive and GATA3 negative in the tumor confirmed prostatic origin"
 ]
];

export const subHead: string[] = [
 "Subtype or pattern",
 "Frequency and WHO5 status",
 "Key histology",
 "IHC and molecular",
 "Grade and behavior"
];

export const subRows: string[][] = [
 [
  "Atrophic pattern (includes carcinoma with aberrant p63)",
  "Pattern; up to 16% of prostatectomies",
  "Marked loss of cytoplasm mimicking atrophy; single separate infiltrative glands, usually mixed with typical carcinoma",
  "AMACR negative in 30%; some are p63 positive and HMWCK or CK5/6 negative; no basal cells with HMWCK",
  "Usually Gleason pattern 3; p63-positive tumors have no proven prognostic significance"
 ],
 [
  "Pseudohyperplastic pattern",
  "Pattern; nearly always with other acinar carcinoma in prostatectomies; may be up to 90% of tumor in a core",
  "Large branching glands with papillary infolding mimicking hyperplasia; crowding, nuclear enlargement, macronucleoli, crystalloids, debris",
  "Complete loss of basal cells; AMACR positive in 70–83%; HOXB13 G84E–related familial cancers often pseudohyperplastic",
  "Behaves like other well-differentiated Gleason pattern 3 tumors"
 ],
 [
  "Microcystic pattern",
  "Pattern; 11% of prostatectomies",
  "Dilated malignant glands, about 10 times the size of usual acini; resembles cystic atrophy",
  "—",
  "Gleason pattern 3; higher-grade carcinoma may be elsewhere"
 ],
 [
  "Foamy gland pattern",
  "Pattern; 17% of biopsies and a similar fraction of prostatectomies",
  "Abundant xanthomatous cytoplasm with pyknotic nuclei lacking macronucleoli; vesicles contain neither lipid nor neutral mucin",
  "AMACR positive in over 90%; basal cells absent",
  "Mostly Gleason score 6 or 7 (scores 8–10 reported); prognosis equals usual acinar carcinoma of the same grade"
 ],
 [
  "Mucinous (colloid) adenocarcinoma",
  "Pattern; at least 25% of tumor with extraluminal mucin, diagnosable only in excisions",
  "Glands with extraluminal mucin pools; below 25% report adenocarcinoma with mucinous features",
  "Mostly retains PTEN",
  "Similar to, or better than, non-mucinous cancer of the same grade"
 ],
 [
  "Signet ring cell–like carcinoma",
  "Subtype; at least 25% of tumor cells; about 2%",
  "Intracytoplasmic vacuoles that displace the nucleus; usually mucin negative",
  "Prostate-lineage markers; exclude metastatic gastric or colorectal signet ring carcinoma",
  "Associated with higher Gleason patterns; usually poor prognosis"
 ],
 [
  "Pleomorphic giant cell carcinoma",
  "Subtype; rare (small series of 30 patients or fewer)",
  "Bizarre multinucleated giant cells with atypical mitoses; 5% to 70% or more of tumor; often after ADT or radiation",
  "At least one prostate marker (PSA, P501S, NKX3.1, HOXB13, AR) positive; infrequent ERG rearrangement, frequent PTEN loss and TP53 mutation",
  "Clinically highly aggressive"
 ],
 [
  "Sarcomatoid carcinoma",
  "Subtype; exceedingly rare; usually after irradiation",
  "Spindle cell sarcoma, sometimes with heterologous leiomyomatous, angiosarcomatous, chondroid, or osseous elements",
  "AR may be lost; PSA usually negative; TMPRSS2::ERG FISH can confirm prostatic origin",
  "Prognosis generally dismal"
 ],
 [
  "PIN-like carcinoma",
  "Subtype; uncommon; moved to acinar chapter in WHO5",
  "Large discrete flat or tufted glands with pseudostratified or cuboidal cells; crowded; no fibrovascular papillae, complex cribriform glands, or necrosis",
  "No basal cells; frequent RAF/RAS-pathway mutations",
  "Favorable; assigned Gleason score 3+3=6"
 ],
 [
  "Ductal adenocarcinoma",
  "Separate type in WHO5; may be admixed with acinar carcinoma",
  "Papillary structures and complex or cribriform glands lined by tall columnar pseudostratified cells",
  "Immunophenotype similar to acinar; clonally related to coexisting acinar carcinoma",
  "Graded as pattern 4, or pattern 5 with comedonecrosis; often periurethral and understaged"
 ],
 [
  "Intraductal carcinoma of the prostate (IDC-P)",
  "Within pre-existing ducts and acini; two biologic situations (with invasive carcinoma, or isolated)",
  "Solid or dense cribriform growth, or loose cribriform or micropapillary growth with comedonecrosis or marked atypia (nuclei at least 6 times normal)",
  "Basal cells preserved (p63, HMWCK); ERG rearrangement in most; PTEN loss in about 85%",
  "Not graded when isolated on biopsy; note its presence with invasive cancer; adverse prognosis"
 ],
 [
  "Adenocarcinoma with Paneth cell–like neuroendocrine differentiation",
  "Rare pattern within acinar carcinoma",
  "Nests and cords with deeply amphophilic cytoplasm and rare eosinophilic granules; small nuclei without prominent nucleoli",
  "Chromogranin and synaptophysin positive; Ki-67 low",
  "The single-cell infiltrative pattern should not upgrade the Gleason score"
 ]
];

export const subGradeHead: string[] = [
 "Situation",
 "Grading rule (WHO5)"
];

export const subGradeRows: string[][] = [
 [
  "Usual acinar adenocarcinoma",
  "Gleason pattern 3 (discrete well-formed glands), 4 (fused, cribriform, poorly formed, glomeruloid), 5 (no gland formation, or necrosis); score = primary + highest remaining pattern on biopsy"
 ],
 [
  "Atrophic and microcystic patterns",
  "Usually Gleason pattern 3"
 ],
 [
  "Foamy gland pattern",
  "Mostly Gleason score 6 or 7; grade by architecture"
 ],
 [
  "PIN-like carcinoma",
  "Gleason score 3+3=6"
 ],
 [
  "Ductal adenocarcinoma",
  "Pattern 4; pattern 5 with comedonecrosis"
 ],
 [
  "IDC-P",
  "Isolated IDC-P on biopsy is not graded; comment on its association with aggressive cancer. With invasive carcinoma, note its presence"
 ],
 [
  "Paneth cell–like neuroendocrine differentiation",
  "Single-cell infiltrative pattern should not upgrade the Gleason score"
 ],
 [
  "Squamous cell carcinoma",
  "Gleason grading does not apply; grade as well, moderately, or poorly differentiated"
 ],
 [
  "Hormone-treated tumors",
  "Gleason grading is not recommended"
 ]
];

export const gleasonHead: string[] = [
 "Pattern",
 "Includes (2014 ISUP and WHO5)",
 "Excluded or reclassified"
];

export const gleasonRows: string[][] = [
 [
  "3",
  "Discrete, well-formed individual glands of variable size and shape; branching glands are allowed",
  "Small cribriform glands (all cribriform glands are pattern 4)"
 ],
 [
  "4",
  "Cribriform, fused, poorly formed, and glomeruloid glands",
  "The term hypernephromatoid should not be used; occasional or seemingly poorly formed or fused glands between well-formed glands are insufficient for pattern 4; pattern 4 is judged at 10× objective magnification"
 ],
 [
  "5",
  "Solid sheets, cords, or single cells; solid nests with or without comedonecrosis; unequivocal comedonecrosis even if focal",
  "—"
 ]
];

export const gleasonPoints: string[] = [
 "Gleason score 2–4 should not be diagnosed on needle biopsy (poor reproducibility; most historical cases were adenosis).",
 "Borderline pattern 3 versus 4 with crush artifact: favor the lower grade (98% consensus, 2014 ISUP).",
 "Pitfalls: very small well-formed glands versus ill-defined glands, and tangentially cut glands that look fused; evaluate multiple levels.",
 "Tertiary pattern 5 on prostatectomy: if more than 5% it becomes the secondary pattern; if 5% or less, report it as tertiary.",
 "Lecture: GS 6 is the lowest score on biopsy, and modification of patterns increased GS 7 and decreased GS 6; hazard ratios for biochemical recurrence on biopsy: Grade Group 2 about 2.5, GG3 5.7, GG4 9.1, GG5 13.8 versus GG1 (Epstein et al., Eur Urol 2016)."
];

export const newFigures: Fig[] = [
 {
  "id": "m-adenosis",
  "file": "m-adenosis.jpg",
  "caption": "Adenosis (atypical adenomatous hyperplasia): circumscribed lobular proliferation of small, closely spaced glands (dashed line, left) with minimal infiltration into the surrounding stroma (right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout page 5). Original image source not stated on the slide."
 },
 {
  "id": "m-adenosis2",
  "file": "m-adenosis2.jpg",
  "caption": "Adenosis: discontinuous (fragmented) p63 basal cell staining (left, H&E and p63); at high power (right) the cytoplasm is abundant and pale to clear, nuclei are bland with small nucleoli, and a rare prominent nucleolus may be seen (arrows).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 7, 6). Original image source not stated on the slide."
 },
 {
  "id": "m-atrophy-types",
  "file": "m-atrophy-types.jpg",
  "caption": "Four patterns of atrophy that can mimic carcinoma: simple atrophy, cystic atrophy, partial atrophy, and post-atrophic hyperplasia.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout page 8). Original image source not stated on the slide."
 },
 {
  "id": "m-atrophy-simple",
  "file": "m-atrophy-simple.jpg",
  "caption": "Simple atrophy (left) and post-atrophic hyperplasia (right; H&E and p63 with a preserved basal cell layer).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 9, 10). Original image source not stated on the slide."
 },
 {
  "id": "m-partial",
  "file": "m-partial.jpg",
  "caption": "Partial atrophy: H&E with p63 and HMWCK (left). Basal cell staining is patchy rather than absent (right, HMWCK), which supports a benign diagnosis.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 14, 13). Original image source not stated on the slide."
 },
 {
  "id": "m-atrophic-ca",
  "file": "m-atrophic-ca.jpg",
  "caption": "Atrophic pattern of adenocarcinoma: atrophic-appearing atypical glands infiltrating among larger benign glands (left); high nuclear-to-cytoplasmic ratio, enlarged hyperchromatic nuclei, and hard eosinophilic secretions (right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout page 17). Original image source not stated on the slide."
 },
 {
  "id": "m-atrophic-dd",
  "file": "m-atrophic-dd.jpg",
  "caption": "Low-grade adenocarcinoma mimicking partial atrophy (left) and a similar focus with HMWCK negative (right), showing absent basal cells.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 14, 16). Original image source not stated on the slide."
 },
 {
  "id": "m-bch1",
  "file": "m-bch1.jpg",
  "caption": "Basal cell hyperplasia (BCH): nodular or diffuse proliferation of round glands in acellular stroma (left). Complete BCH shows solid nests of dark blue basal cells; incomplete BCH shows residual small lumina lined by cells with clear cytoplasm, surrounded by multiple layers of basal cells (right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 18, 19). Original image source not stated on the slide."
 },
 {
  "id": "m-bch2",
  "file": "m-bch2.jpg",
  "caption": "BCH, unusual patterns: lamellar calcification and prominent nucleoli (arrows) in dense, hyperchromatic basal cell nests (left); basal cell nests with calcified secretion and a glandular lumen (right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 19, 21). Original image source not stated on the slide."
 },
 {
  "id": "m-bch3",
  "file": "m-bch3.jpg",
  "caption": "BCH: strong, diffuse p63 nuclear staining of the proliferating basal cells (upper right of the IHC pair), with H&E of the same pattern (below).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout page 20). Original image source not stated on the slide."
 },
 {
  "id": "m-cowper1",
  "file": "m-cowper1.jpg",
  "caption": "Cowper (bulbourethral) gland: a circumscribed lobule of uniform acini lined by mucin-filled cells with a central duct (arrows).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 22, 23). Original image source not stated on the slide."
 },
 {
  "id": "m-cowper2",
  "file": "m-cowper2.jpg",
  "caption": "Cowper gland special stains: mucicarmine- and PAS-positive mucin (left, PAS at right), and p63 highlighting basal cells around the acini (below).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 24, 26). Original image source not stated on the slide."
 },
 {
  "id": "m-cowper3",
  "file": "m-cowper3.jpg",
  "caption": "Differential diagnosis: low-grade or foamy gland adenocarcinoma (left) and foamy gland adenocarcinoma (right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 26, 28). Original image source not stated on the slide."
 },
 {
  "id": "m-cowper4",
  "file": "m-cowper4.jpg",
  "caption": "Case: Cowper gland in a right apical needle biopsy (circled), a lobule of mucinous cells with bland nuclei, and p63-positive basal cells.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Problem Diagnoses on Prostate Biopsies and TURP\" (Las Vegas), slides 3, 4, 8. Original image source not stated on the slide."
 },
 {
  "id": "m-mesonephric",
  "file": "m-mesonephric.jpg",
  "caption": "Mesonephric remnant hyperplasia: lobular or infiltrative proliferation of crowded small tubules lined by cuboidal cells with scant cytoplasm; small acini contain colloid-like secretions (PAS, Alcian blue positive).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 28, 29). Original image source not stated on the slide."
 },
 {
  "id": "m-na1",
  "file": "m-na1.jpg",
  "caption": "Nephrogenic adenoma: small tubules and cysts lined by cuboidal to hobnail cells (left), and tubular and cystic patterns at higher power (right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 30, 31). Original image source not stated on the slide."
 },
 {
  "id": "m-na2",
  "file": "m-na2.jpg",
  "caption": "Nephrogenic adenoma mimicking prostate cancer on TURP after radiotherapy: small tubules infiltrating muscle (arrows, left) with prominent nucleoli (right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout page 32). Original image source not stated on the slide."
 },
 {
  "id": "m-na-ihc",
  "file": "m-na-ihc.jpg",
  "caption": "Nephrogenic adenoma immunostains: AE1/3 and CAM5.2 positive; p63, PSA, and PSMA negative; AMACR weak or focal; CK7 positive and PAX2 positive (right panel); PSMA-block negative.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout page 33). Original image source not stated on the slide."
 },
 {
  "id": "m-na-case",
  "file": "m-na-case.jpg",
  "caption": "Case (TURP, 80-year-old man after radiotherapy for Gleason score 3+4=7 cancer): small tubules and signet-ring-like cells (above) and the immunostain panels (below).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Problem Diagnoses on Prostate Biopsies and TURP\" (Las Vegas), slides 11, 12, 15, 17. Original image source not stated on the slide."
 },
 {
  "id": "m-rad",
  "file": "m-rad.jpg",
  "caption": "Radiation atypia in benign glands and stroma: severe cytologic atypia with enlarged hyperchromatic nuclei and prominent nucleoli (arrows), but no infiltrative architecture.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout page 34). Original image source not stated on the slide."
 },
 {
  "id": "m-ccch",
  "file": "m-ccch.jpg",
  "caption": "Clear cell cribriform hyperplasia: nodular proliferation of glands with cribriform and complex papillary architecture (left); clear cytoplasm, uniform round lumina, and a prominent focal basal cell layer (right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout page 36). Original image source not stated on the slide."
 },
 {
  "id": "m-mal",
  "file": "m-mal.jpg",
  "caption": "Malakoplakia: diffuse sheets of macrophages with Michaelis-Gutmann bodies (arrows) admixed with lymphocytes and plasma cells.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout page 37). Original image source not stated on the slide."
 },
 {
  "id": "m-gran",
  "file": "m-gran.jpg",
  "caption": "Nonspecific granulomatous prostatitis: early phase (left, neutrophils and histiocytes with debris) and old phase (right, more prominent fibrous component).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout page 38). Original image source not stated on the slide."
 },
 {
  "id": "m-para1",
  "file": "m-para1.jpg",
  "caption": "Paraganglia: small solid nests of cells with clear or amphophilic finely granular cytoplasm in a zellballen arrangement (left); synaptophysin positive (right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout page 39). Original image source not stated on the slide."
 },
 {
  "id": "m-para2",
  "file": "m-para2.jpg",
  "caption": "Case: paraganglia in a needle biopsy (upper, nest of cells in muscle), with S-100 positive (lower left) and CAM5.2 negative (lower right) immunostains.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Problem Diagnoses on Prostate Biopsies and TURP\" (Las Vegas), slides 20, 24, 23. Original image source not stated on the slide."
 },
 {
  "id": "m-para-dd",
  "file": "m-para-dd.jpg",
  "caption": "Paraganglia versus high-grade adenocarcinoma on H&E (left), with p63, AMACR, and CAM5.2 immunostains of the carcinoma (right): the carcinoma is CAM5.2 positive and p63 negative.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Problem Diagnoses on Prostate Biopsies and TURP\" (Las Vegas), slides 28, 27. Original image source not stated on the slide."
 },
 {
  "id": "m-sa",
  "file": "m-sa.jpg",
  "caption": "Sclerosing adenosis: circumscribed proliferation of well-formed glands and single cells in dense spindle cell stroma with a thick basement membrane (left); basal cells express p63 and SMA (right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 43, 44). Original image source not stated on the slide."
 },
 {
  "id": "m-xan1",
  "file": "m-xan1.jpg",
  "caption": "Xanthoma: circumscribed collections of lipid-laden histiocytes (left) with clear to foamy vacuolated cytoplasm and benign nuclei without prominent nucleoli (right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout page 45). Original image source not stated on the slide."
 },
 {
  "id": "m-xan2",
  "file": "m-xan2.jpg",
  "caption": "Xanthoma immunophenotype: CD68 positive and CAM5.2 negative (left); CAM5.2 labels adjacent benign gland only, CD68 labels the xanthoma cells (right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 48, 49). Original image source not stated on the slide."
 },
 {
  "id": "m-xan-dd",
  "file": "m-xan-dd.jpg",
  "caption": "Xanthoma (left, upper) versus foamy high-grade adenocarcinoma (right): look for gland formation and nuclear atypia, then confirm with CD68 and keratin.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Problem Diagnoses on Prostate Biopsies and TURP\" (Las Vegas), slides 42, 31. Original image source not stated on the slide."
 },
 {
  "id": "c-foamy",
  "file": "c-foamy.jpg",
  "caption": "Foamy gland adenocarcinoma (upper): glands with abundant foamy cytoplasm, open lumina with crystalloids, and benign-looking nuclei. Foamy high-grade adenocarcinoma (lower): sheets of foamy cells with nuclear atypia and nucleoli.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign\" (Las Vegas, 2017; handout pages 28, 50, 51). Original image source not stated on the slide."
 },
 {
  "id": "c-foamy2",
  "file": "c-foamy2.jpg",
  "caption": "Foamy high-grade adenocarcinoma on needle biopsy: sheets and cords of foamy cells with nuclear atypia (lower panels); a benign gland is seen in the upper field.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Problem Diagnoses on Prostate Biopsies and TURP\" (Las Vegas), slides 38, 39, 41. Original image source not stated on the slide."
 },
 {
  "id": "c-paneth",
  "file": "c-paneth.jpg",
  "caption": "Adenocarcinoma with Paneth cell-like neuroendocrine differentiation: nests and cords in a small focus (upper); chromogranin, synaptophysin, and CAM5.2 positive with negative PIN cocktail (lower left); eosinophilic granular cytoplasm (lower right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Problem Diagnoses on Prostate Biopsies and TURP\" (Las Vegas), slides 45, 52, 58. Original image source not stated on the slide."
 },
 {
  "id": "c-p63",
  "file": "c-p63.jpg",
  "caption": "Prostatic adenocarcinoma with aberrant p63 expression: atrophic-appearing glands, nests, and cords (upper); tumor nuclei diffusely p63 positive while HMWCK and CK5/6 are negative (lower).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Problem Diagnoses on Prostate Biopsies and TURP\" (Las Vegas), slides 84, 85, 90. Original image source not stated on the slide."
 },
 {
  "id": "c-pinlike",
  "file": "c-pinlike.jpg",
  "caption": "PIN-like carcinoma on needle biopsy: large discrete glands lined by tall pseudostratified columnar cells with mucin in the lumina.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Problem Diagnoses on Prostate Biopsies and TURP\" (Las Vegas), slides 93, 94, 95. Original image source not stated on the slide."
 },
 {
  "id": "c-pinlike2",
  "file": "c-pinlike2.jpg",
  "caption": "PIN-like carcinoma, immunostains: PSA positive; p63 labels only scattered basal cells at the edge of the fragment; CDX2 negative (excludes a colonic adenoma).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Problem Diagnoses on Prostate Biopsies and TURP\" (Las Vegas), slide 99. Original image source not stated on the slide."
 },
 {
  "id": "c-idcp1",
  "file": "c-idcp1.jpg",
  "caption": "Intraductal carcinoma of the prostate (IDC-P): solid pattern (left) and dense cribriform pattern (right), expanding large glands and ducts.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"WHO 2016 and Beyond: What's New, True, Important in GU Pathology\" (Las Vegas, 2018), slides 6, 7. Original image source not stated on the slide."
 },
 {
  "id": "c-idcp2",
  "file": "c-idcp2.jpg",
  "caption": "IDC-P: loose cribriform pattern with comedonecrosis (upper); micropapillary pattern with marked nuclear atypia (lower left); nuclear pleomorphism (lower right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"WHO 2016 and Beyond: What's New, True, Important in GU Pathology\" (Las Vegas, 2018), slides 8, 9, 10. Original image source not stated on the slide."
 },
 {
  "id": "c-idcp-pbx",
  "file": "c-idcp-pbx.jpg",
  "caption": "High-grade prostatic adenocarcinoma with intraductal growth, read on frozen section as urothelial carcinoma colonizing ducts (upper, lower left): tumor nests are NKX3.1 positive and GATA3 negative, and p63 labels only basal cells around the nests (lower right).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"Problem Diagnoses on Prostate Biopsies and TURP\" (Las Vegas), slides 103, 105, 114. Original image source not stated on the slide."
 },
 {
  "id": "c-gleason",
  "file": "c-gleason.jpg",
  "caption": "Evolution of the Gleason system: original 1967 scheme, 2005 ISUP modification, and 2014 ISUP modification (outlined, patterns 3 and 4).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"WHO 2016 and Beyond: What's New, True, Important in GU Pathology\" (Las Vegas, 2018), slide 15. Original image source not stated on the slide."
 },
 {
  "id": "c-gp3",
  "file": "c-gp3.jpg",
  "caption": "Gleason pattern 3 (2014 ISUP): discrete well-formed glands including branching glands; all cribriform glands are graded as pattern 4.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"WHO 2016 and Beyond: What's New, True, Important in GU Pathology\" (Las Vegas, 2018), slide 17. Original image source not stated on the slide."
 },
 {
  "id": "c-gp4",
  "file": "c-gp4.jpg",
  "caption": "Gleason pattern 4 (2014 ISUP): cribriform, fused, poorly formed, and glomeruloid glands.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"WHO 2016 and Beyond: What's New, True, Important in GU Pathology\" (Las Vegas, 2018), slide 18. Original image source not stated on the slide."
 },
 {
  "id": "c-gp5",
  "file": "c-gp5.jpg",
  "caption": "Gleason pattern 5 (2014 ISUP): single cells, solid sheets, solid cylinders, and comedonecrosis.",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"WHO 2016 and Beyond: What's New, True, Important in GU Pathology\" (Las Vegas, 2018), slide 19. Original image source not stated on the slide."
 },
 {
  "id": "c-rfp",
  "file": "c-rfp.jpg",
  "caption": "Recurrence-free progression after radical prostatectomy by biopsy Grade Group (Epstein et al., Eur Urol 2016).",
  "credit": "Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic), \"WHO 2016 and Beyond: What's New, True, Important in GU Pathology\" (Las Vegas, 2018), slide 22. Original image source not stated on the slide."
 }
];

figures.push(...newFigures);
