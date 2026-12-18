export type OrganId = "epi" | "stromal" | "ref";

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
] as const;
export const organs: Organ[] = [
 {
  "id": "epi",
  "n": 1,
  "label": "Epithelial Tumors",
  "sub": "Benign, precursor, intraductal, acinar, ductal, neuroendocrine, squamous, and basal cell neoplasms",
  "hasEntities": true
 },
 {
  "id": "stromal",
  "n": 2,
  "label": "Stromal Tumors",
  "sub": "Prostate-specific stromal tumors",
  "hasEntities": true
 },
 {
  "id": "ref",
  "n": 3,
  "label": "Grading, Ancillary & Workflow",
  "sub": "Grade groups, clinical significance, biopsy reporting, mimics, IHC, imaging, focal therapy, staging, and sign-out",
  "hasEntities": false
 }
];
export const overview: string[] = [
 "Scope: WHO 5th edition prostate tumors: epithelial (benign, precursor, intraductal, acinar, ductal, treatment-related neuroendocrine, squamous, basal cell) and prostate-specific stromal tumors, followed by grading, ancillary, imaging, and reporting panels.",
 "Terminology follows the WHO 5th edition: 'subtype' replaces 'variant' for morphologic categories; low-grade PIN and cribriform HGPIN are no longer recognized entities (use atypical intraductal proliferation).",
 "Prostate cancer diagnosis is primarily morphologic (infiltrative growth, absent basal cells, nuclear atypia); IHC (NKX3.1, AMACR, p63/HMWCK) supports but does not replace morphology.",
 "Grade with the Gleason system and ISUP/WHO grade groups; report percentage of pattern 4 in GG2/GG3 biopsies and invasive cribriform carcinoma; note IDC-P (adverse) and ductal features.",
 "Clinical significance (active surveillance candidacy) depends on grade, volume, and biology; pathologists contribute through accurate grading, volume reporting, and molecular markers such as PTEN.",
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
  "Grade groups and Gleason patterns, clinical significance, biopsy reporting, benign mimics, IHC, imaging (mpMRI/PI-RADS), focal therapy histology, staging and prognosis, workflow, and sign-out."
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
 "MRI images in the figures are courtesy of Dr. Adam Froemming, Mayo Clinic (as credited in the lecture)."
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
export const stagingPoints: string[] = [
 "Stage with UICC/AJCC 8th edition TNM; the pT2 subdivision is no longer used.",
 "Extraprostatic extension: periprostatic fat or beyond, dorsolateral nerve bundle involvement, or bulging beyond the prostatic contour.",
 "Seminal vesicle invasion requires involvement of the muscular wall of the extraprostatic portion.",
 "Spread: direct (bladder, rectum, pelvic soft tissue), lymphatic (regional nodes), and hematogenous (bone is the most common distant site).",
 "Urothelial carcinoma invading prostatic stroma is staged pT2 if originating in the urethra and pT4 if contiguous from a transmural bladder primary (see urinary tract tumors).",
 "Prognostic factors after prostatectomy: grade, pathologic stage, extraprostatic extension, seminal vesicle invasion, nodal status, lymphovascular invasion, margin, and (as continuous markers) PTEN and Ki-67."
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
   "Imaging often shows a large multiseptated mass; serum PSA is commonly elevated."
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
   "Rare coexistence with HGPIN or acinar adenocarcinoma has been reported."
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
   "Mean incidence in biopsy series 9% (range 4–16%)."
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
   "Cribriform HGPIN is controversial; atypical intraductal proliferation is preferred for intraductal lesions that fall short of IDC-P."
  ],
  "ihc": [
   "High-molecular-weight cytokeratin and/or p63 can demonstrate residual basal cells.",
   "Basal-cell stains may help distinguish HGPIN from PIN-like adenocarcinoma and other mimics."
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
   "WHO5 views IDC-P as two entities: a small minority truly in situ (from HGPIN) and most from intraductal spread (colonization) of high-grade invasive carcinoma."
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
   "Reproducibility is limited: lecture data: interobserver agreement was 26% for IDC versus 70% for HGPIN."
  ],
  "histology": [
   "Solid and dense cribriform growth are characteristic; dense cribriform growth has more epithelial than luminal area (>50%).",
   "Loose cribriform and micropapillary patterns are more controversial and require careful assessment of cytologic atypia.",
   "Tumor cells may show enlarged pleomorphic or hyperchromatic nuclei, mitoses, and apoptotic bodies.",
   "Residual basal cells are at least partially retained.",
   "Cribriform architecture without cytologic atypia may occur in benign central-zone glands or prostatic hyperplasia."
  ],
  "ihc": [
   "Basal-cell markers (high-molecular-weight cytokeratin and/or p63) demonstrate residual basal cells.",
   "Basal-cell IHC is recommended for isolated IDC-P on biopsy without concomitant invasive carcinoma.",
   "Prostate-specific and urothelial markers can help in difficult cases involving possible urothelial intraductal spread."
  ],
  "molecular": [
   "IDC-P commonly shares genomic alterations with aggressive invasive prostate carcinoma, including PTEN loss, MYC gain, and ERG rearrangement.",
   "PTEN loss is reported in up to approximately 85% of cases; ERG rearrangement is present in a majority of cases.",
   "Molecular testing is not routinely required to establish the diagnosis.",
   "Lecture data: PTEN loss in 84% of IDC-P versus 0% of HGPIN; ERG expression in 58% versus 13%; PTEN IHC can help in the atypical intraductal proliferation differential."
  ],
  "reporting": [
   "Report IDC-P: it correlates with higher grade, larger tumor volume, extraprostatic extension, seminal vesicle invasion, nodal metastasis, biochemical recurrence, progression-free survival, and cancer-specific mortality.",
   "Staging is based on the associated invasive carcinoma.",
   "Isolated IDC-P on biopsy is not graded; add a comment on its usual association with aggressive carcinoma. Whether IDC-P in the setting of invasive carcinoma should be incorporated into the grade remains controversial.",
   "Lecture data (needle biopsy): IDC-P alone is followed by an invasive component in about 90% of prostatectomies (60–70% ≥ pT3); IDC-P with low-grade carcinoma carries about an 80% risk of upgrading. Active surveillance is not appropriate."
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
   "Imaging: mpMRI (T2, DWI, DCE) reported with PI-RADS v2.1; targeted biopsy by MRI/TRUS fusion; PSMA PET-CT for N and M staging."
  ],
  "gross": [
   "Often not apparent macroscopically (clearly visible in 41%, 52%, and 92% of cases in published series, depending on technique and stage); solid, firm, poorly circumscribed, tan or white.",
   "79.2–90.9% arise in the peripheral zone, 8.5–19.4% in the transition zone, and 0.3–2.5% in the central zone."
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
   "Acinar subtypes: signet ring cell–like (≥ 25% of cells; usually mucin-negative; very rare in pure form), pleomorphic giant cell, sarcomatoid, and PIN-like carcinoma (Gleason score 3+3=6; RAF/RAS-pathway mutations)."
  ],
  "ihc": [
   "NKX3.1 is generally more sensitive and specific for prostatic adenocarcinoma than PSA.",
   "PSA, PAP, PSMA, and other prostate-lineage markers may support prostatic origin; a panel is recommended in difficult cases.",
   "ERG is positive in fewer than 50% of cases and is not a universal marker.",
   "Basal-cell markers (p63 and high-molecular-weight cytokeratin) help distinguish invasive carcinoma from benign glands and HGPIN.",
   "Triple stain (AMACR, p63, high-molecular-weight keratin) is common on small foci; p63-positive acinar adenocarcinoma has no proven prognostic significance."
  ],
  "molecular": [
   "TMPRSS2::ERG fusion is a recurrent molecular event; ERG rearrangement is found in a subset of tumors.",
   "DNA-repair gene alterations (including BRCA1, BRCA2, ATM, CHEK2, PALB2, FANCI, and MSH2) are clinically important in aggressive and metastatic disease.",
   "Mismatch-repair deficiency and homologous-recombination repair defects may guide therapeutic testing; germline/somatic testing is clinically relevant in selected patients.",
   "PIN-like adenocarcinoma frequently shows activating RAF/RAS-pathway mutations, differing from usual acinar and ductal carcinoma.",
   "Up to about 20% of aggressive or metastatic prostate cancers have germline or somatic alterations in DNA repair genes; HRR defects predict PARP inhibitor response and mismatch repair deficiency predicts checkpoint inhibitor response.",
   "Lecture data: PTEN deletion is found in about 45% of Gleason score 7 and higher cancers, and Gleason patterns 3 and 4 share the deletion in 84% of cases.",
   "Commercial genomic signatures: added value over clinicopathologic parameters for active surveillance remains to be determined."
  ],
  "reporting": [
   "Stage with UICC/AJCC 8th edition TNM; the pT2 subdivision was dropped (no prognostic value). Use ICCR datasets (biopsy, prostatectomy, TURP).",
   "After grade, pathologic stage is the most important predictor. Extraprostatic extension is independent; seminal vesicle invasion (muscular wall of the extraprostatic portion) carries disease-specific mortality of 6% at 6 years and 15–27% at 15 years.",
   "A positive margin raises biochemical recurrence risk, but its effect on cancer-specific mortality is uncertain and modest relative to grade and stage.",
   "Biopsy: report the number of positive cores and linear extent; in Gleason score 7 (GG2/GG3) report the percentage of pattern 4, and report invasive cribriform carcinoma in scores 7–8. Specify the Gleason system version used.",
   "Ki-67 (cut-offs vary, mostly 5–10%) and PTEN loss are best-validated IHC prognostic markers."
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
   "Do not diagnose carcinoma on IHC alone; morphology remains primary."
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
   "Present in 2.6% of prostatic adenocarcinomas, mostly mixed with acinar carcinoma."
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
   "Ductal carcinoma is graded using Gleason grading; ductal areas are assigned pattern 4 except comedonecrosis, which is pattern 5."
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
   "Occasional molecular discordance has been reported; molecular findings are not required for routine diagnosis."
  ],
  "reporting": [
   "Staged as acinar adenocarcinoma (UICC/AJCC 8th edition).",
   "Aggressive: any ductal component in a biopsy predicts higher biochemical failure and metastatic risk than matched acinar cancer; worse metastasis-free survival after prostatectomy; cribriform ductal tumors are more often advanced."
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
   "In prostatectomy specimens, ductal adenocarcinoma is arbitrarily reserved for tumors with > 50% ductal morphology (report the percentage)."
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
   "Primary small cell neuroendocrine carcinoma is < 1% of prostate cancers; most high-grade adenocarcinomas show at least focal neuroendocrine differentiation."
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
   "Metastatic deposits may show marked intratumoral heterogeneity."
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
   "Molecular testing is not required for routine morphologic diagnosis."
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
   "About 0.003% of prostate cancers; less common than pure squamous cell carcinoma."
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
   "The glandular component expresses prostate markers; the squamous component expresses basal-cell markers and is usually PSA-negative."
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
   "Pelvic nodal and osteolytic bone metastases are common."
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
   "PTEN loss or mutation has also been reported; molecular testing is not routinely established."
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
   "Often presents with urinary obstruction and is diagnosed on transurethral resection; serum PSA is usually normal unless concurrent acinar carcinoma is present."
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
   "Stroma may be desmoplastic; mitotic activity and Ki-67 vary widely."
  ],
  "ihc": [
   "Basal-cell markers highlight the outermost cell layers; CK7 labels adluminal cells.",
   "PSA is positive in a minority; AMACR and androgen receptor are negative to weak.",
   "ERG is negative; BCL2 may be strongly positive and Ki-67 elevated.",
   "ERBB2/HER2 overexpression has been reported, but protein findings are inconsistent."
  ],
  "molecular": [
   "MYB::NFIB fusion is detected in approximately 17–47% by FISH and is not found in benign basal-cell proliferations.",
   "TMPRSS2::ERG fusion has not been identified in this entity."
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
   "A subset is locally aggressive and can metastasize."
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
   "Diagnosed in 0.43% of a prostatectomy and TURP cohort; older than patients with stromal sarcoma."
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
   "Molecular testing is not routinely required for diagnosis."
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
   "Exclude STUMP, sarcomatoid carcinoma, postirradiation sarcoma, and other primary mesenchymal malignancies."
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
   "No routine diagnostic molecular test is established."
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
   "Do not classify a sarcomatoid carcinoma as stromal sarcoma without excluding epithelial differentiation."
  ]
 }
];
