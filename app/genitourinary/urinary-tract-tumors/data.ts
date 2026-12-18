export type OrganId = "urothelial" | "non-urothelial" | "ancillary";

export type Group =
  | "Benign"
  | "Non-invasive / flat"
  | "Invasive urothelial"
  | "Mimic"
  | "Squamous"
  | "Glandular"
  | "Gland origin / Müllerian";

export type Entity = {
  id: string;
  organ: OrganId;
  name: string;
  group: Group;
  tag: string;
  site: string;
  figs?: string[];
  clinical: string[];
  criteria: string[];
  histology: string[];
  ihc: string[];
  molecular: string[];
  reporting: string[];
  differential: [string, string][];
  pitfalls: string[];
};

export type Fig = { id: string; file: string; caption: string };

export const organs: {
  id: OrganId;
  n: number;
  label: string;
  sub: string;
  hasEntities: boolean;
}[] = [
  {
    id: "urothelial",
    n: 1,
    label: "Urothelial Tumors",
    sub: "Benign, non-invasive, flat, invasive, and variants",
    hasEntities: true,
  },
  {
    id: "non-urothelial",
    n: 2,
    label: "Non-Urothelial Tumors",
    sub: "Squamous, glandular, urachal, urethral gland, Müllerian",
    hasEntities: true,
  },
  {
    id: "ancillary",
    n: 3,
    label: "IHC, Staging & Reporting",
    sub: "Marker panels, T1 substaging, pT3a, prostatic invasion, sign-out",
    hasEntities: false,
  },
];

/* ------------------------------------------------------------------ */
/* At a glance                                                          */
/* ------------------------------------------------------------------ */

export const glance: Record<OrganId, string[]> = {
  urothelial: [
    "Morphology first: grade papillary tumors by architecture plus cytology (never by mitotic count alone); ancillary tests support, not replace, the diagnosis.",
    "Three-tier papillary grading: PUNLMP, low-grade, high-grade. Report as high-grade when the high-grade component is ≥5%.",
    "Flat and papillary lesions are analogs: normal urothelium and papilloma, hyperplasia and PUNLMP, dysplasia and low-grade, CIS and high-grade.",
    "Always document lamina propria invasion and whether muscularis propria is present and involved (TURBT).",
    "Histologic subtypes (formerly called variants) change management: micropapillary, plasmacytoid, and sarcomatoid (and nested) are high-risk. Name each subtype with its percentage.",
    "WHO 5th edition: UPUMP and papillary hyperplasia are no longer separate entities (early low-grade papillary carcinoma); the term 'variant' is replaced by 'subtype'.",
    "Pure squamous or adenocarcinoma is managed differently from urothelial carcinoma with divergent differentiation; search the tumor for a focal urothelial component.",
  ],
  "non-urothelial": [
    "Start with the site: bladder, urachus, diverticulum, urethra, or periurethral gland. Epicenter and relationship to surface urothelium decide many diagnoses.",
    "Glandular phenotype alone does not prove a primary: exclude colorectal, prostatic, and gynecologic extension or metastasis.",
    "Urachal carcinoma is a diagnosis of exclusion (dome or anterior wall, deep epicenter, sharp separation from surface urothelium).",
    "Verrucous carcinoma: pushing, tongue-like deep border; sample the whole lesion to exclude conventional SCC.",
    "Diverticular carcinoma: no true detrusor muscle, so pT2 cannot be assigned by muscle invasion.",
    "Clear cell adenocarcinoma overlaps with nephrogenic adenoma; assess atypia, mitoses, invasion, and p53.",
  ],
  ancillary: [
    "No ideal marker confirms urothelial origin; use GATA3, CK20, p63, and HMWCK or CK5/6 chosen by the differential.",
    "GATA3 is not specific: positive in paraganglioma, some squamous carcinomas, and breast carcinoma.",
    "Uroplakin II is more sensitive than uroplakin III (metastatic 73% vs 37%; variants 70% vs 19%).",
    "Spindle cell bladder tumor: ALK1, SMA, desmin, AE1/AE3, p63 with HMWCK or CK5/6; IMT is almost always benign.",
    "T1 substaging: report extent of lamina propria invasion (for example 0.5 mm or 1 HPF cutoff); about half of T1 tumors are upstaged at cystectomy.",
    "pT3a needs tumor in perivesical fat, not lymphovascular invasion alone. Intraurethral prostatic stromal invasion is not pT4a.",
  ],
};

export const rulesHeader = ["Topic", "Rule", "Why it matters"];

export const rules: string[][] = [
  [
    "Grade",
    "Cytology plus architecture; not mitotic count alone. High-grade if ≥5% high-grade component.",
    "Separates PUNLMP, low-grade, and high-grade papillary carcinoma.",
  ],
  [
    "Invasion (TURBT)",
    "State lamina propria invasion, muscularis propria presence, and involvement.",
    "Drives cystectomy versus conservative management.",
  ],
  [
    "Subtypes",
    "Name histologic subtypes and give percentages; put descriptive terms in a comment.",
    "Micropapillary, plasmacytoid, sarcomatoid, and nested are high-risk in guidelines.",
  ],
  [
    "Pure versus divergent",
    "Pure squamous or adenocarcinoma needs a hunt for urothelial elements.",
    "Pure forms have no proven neoadjuvant or adjuvant chemotherapy role.",
  ],
  [
    "Glandular tumors",
    "Exclude colorectal, prostate, and gynecologic primaries before calling primary bladder.",
    "Glandular phenotype is not site-specific.",
  ],
  [
    "Diverticulum",
    "No true detrusor layer; hypertrophic muscularis mucosae can mimic muscle.",
    "pT2 cannot be assigned by invasion of a nonexistent muscularis propria.",
  ],
  [
    "GATA3",
    "Positive in non-urothelial tumors (paraganglioma, breast, some SCC).",
    "Interpret with morphology and a panel.",
  ],
  [
    "T1 tumors",
    "Substage by extent of lamina propria invasion (0.5 mm, 1 HPF, ALLICA).",
    "48% to 50% of T1 tumors are upstaged to ≥pT2 at cystectomy.",
  ],
  [
    "pT3a",
    "Lymphovascular invasion alone in perivesical fat is not pT3a.",
    "pT3a is an indication for adjuvant chemotherapy and trials.",
  ],
  [
    "Prostatic stromal invasion",
    "Intraurethral PSI is pT2 (urethral staging); transmural PSI is pT4a.",
    "In TURP chips, do not automatically stage as pT4a.",
  ],
];

/* ------------------------------------------------------------------ */
/* Figures (numbered by position in this array, in page order)          */
/* ------------------------------------------------------------------ */

export const figures: Fig[] = [
  {
    id: "normal-papilloma",
    file: "b01_normal_papilloma.jpg",
    caption:
      "Normal urothelium (left) and urothelial papilloma (right). Both show normal-appearing urothelium; the papilloma adds papillary architecture.",
  },
  {
    id: "hyperplasia-punlmp",
    file: "b02_hyperplasia_punlmp.jpg",
    caption:
      "Urothelial hyperplasia (flat) and PUNLMP (papillary). Both show hyperplastic-appearing urothelium without significant atypia.",
  },
  {
    id: "dysplasia-lg",
    file: "b03_dysplasia_lowgrade.jpg",
    caption:
      "Urothelial dysplasia (flat) and low-grade papillary urothelial carcinoma. Key features: mild loss of polarity and mild nuclear atypia (enlargement, rounding, hyperchromasia).",
  },
  {
    id: "cis-hg",
    file: "b04_cis_highgrade.jpg",
    caption:
      "Urothelial CIS (flat) and high-grade papillary urothelial carcinoma. Key features: high-grade cytology, widespread nucleomegaly, and brisk mitoses.",
  },
  {
    id: "incipient",
    file: "b05_incipient_lesions.jpg",
    caption:
      "Incipient lesions: flat lesions with early papillary formation may show dysplasia-like morphology (left) or CIS-like morphology (right). Classify by cytology.",
  },
  {
    id: "inverted",
    file: "b06_inverted_grading.jpg",
    caption:
      "Grading of inverted growth follows the papillary scheme (papilloma, PUNLMP, low-grade, high-grade). The main differential for non-invasive inverted tumors is invasion (right).",
  },
  {
    id: "mpc-classic",
    file: "b07_mpc_classic.jpg",
    caption:
      "Classic micropapillary carcinoma: multiple cell nests in the same lacuna, vacuoles and epithelial ring forms, and reverse polarization (high specificity; 93% interobserver agreement among experts).",
  },
  {
    id: "mpc-ta",
    file: "b08_mpc_noninvasive.jpg",
    caption:
      "Papillae with thin filiform processes (left; rare non-invasive form, not uniformly associated with worse outcome) versus invasive micropapillae (right).",
  },
  {
    id: "mpc-retraction",
    file: "b09_mpc_mimic_retraction.jpg",
    caption:
      "Mimic: conventional urothelial carcinoma with retraction spaces in a T1 tumor. Overcalling micropapillary carcinoma may lead to unnecessary cystectomy.",
  },
  {
    id: "plasmacytoid-1",
    file: "b10_plasmacytoid_cd138.jpg",
    caption:
      "Plasmacytoid urothelial carcinoma: discohesive cells with eccentric nuclei (top) and CD138 positivity (bottom), a plasma cell mimic and pitfall.",
  },
  {
    id: "plasmacytoid-2",
    file: "b11_plasmacytoid_infiltration.jpg",
    caption:
      "Plasmacytoid carcinoma: diffuse, subtle infiltration of the bladder wall and perivesical fat; high chance of positive margins.",
  },
  {
    id: "plasmacytoid-linitis",
    file: "b12_plasmacytoid_linitis.jpg",
    caption:
      "Linitis plastica-like bladder infiltration: thickened rigid wall (gross), and cytokeratin AE1/AE3 highlighting diffusely infiltrating cells.",
  },
  {
    id: "plasmacytoid-ihc",
    file: "b13_plasmacytoid_ihc.jpg",
    caption:
      "Plasmacytoid carcinoma immunophenotype: GATA3, CK7, and CK20 positivity, with the differential diagnosis (gastric signet ring, breast lobular).",
  },
  {
    id: "sarcomatoid",
    file: "b14_sarcomatoid_carcinosarcoma.jpg",
    caption:
      "Sarcomatoid carcinoma (malignant spindle cells) and carcinosarcoma (heterologous elements, here with a polypoid gross specimen).",
  },
  {
    id: "sarcomatoid-spindle",
    file: "b15_sarcomatoid_spindle.jpg",
    caption:
      "High-grade spindle cells in sarcomatoid urothelial carcinoma, with focal p63 positivity.",
  },
  {
    id: "imt",
    file: "b16_imt.jpg",
    caption:
      "Inflammatory myofibroblastic tumor (pseudosarcomatous myofibroblastic proliferation): loose stellate cells in a myxoid, inflamed background; intramural, may infiltrate muscularis propria.",
  },
  {
    id: "imt-ihc",
    file: "b17_imt_ihc.jpg",
    caption:
      "IMT: ALK1 positivity (top) and pankeratin with peripheral cytoplasmic accentuation (bottom).",
  },
  {
    id: "nested",
    file: "b18_nested.jpg",
    caption:
      "Nested urothelial carcinoma: infiltrative nests of bland cells without desmoplasia, resembling von Brunn nests.",
  },
  {
    id: "nested-large",
    file: "b19_nested_large.jpg",
    caption:
      "Large nested variant: large nests of bland cells with a broad, pushing, verrucous-like border and connection to the surface.",
  },
  {
    id: "microcystic",
    file: "b20_microcystic.jpg",
    caption:
      "Microcystic urothelial carcinoma: infiltrative nests with lumina or cysts and no desmoplasia; resembles cystitis cystica at the surface.",
  },
  {
    id: "squamous",
    file: "b24_squamous.jpg",
    caption:
      "Pure squamous carcinoma with keratinizing squamous metaplasia (left) and urothelial carcinoma with squamous differentiation (right).",
  },
  {
    id: "gland-1",
    file: "b21_glandular_diff.jpg",
    caption:
      "Urothelial carcinoma with glandular differentiation: adenocarcinoma component admixed with surface urothelial carcinoma (left) or infiltrative urothelial carcinoma (right).",
  },
  {
    id: "gland-ihc",
    file: "b22_glandular_ihc.jpg",
    caption:
      "Match morphology to IHC: urothelial component p63+, GATA3+/-, CDX2-/+; adenocarcinoma component CDX2+, GATA3+/-. Pure adenocarcinoma is p63-, GATA3-, CDX2+.",
  },
  {
    id: "gland-comp",
    file: "b23_glandular_components.jpg",
    caption:
      "Adenocarcinoma component patterns: enteric (left), mucinous (center), and signet ring cell (right).",
  },
  {
    id: "gata3-a",
    file: "b25_gata3_caution_a.jpg",
    caption:
      "GATA3-positive non-urothelial tumors: bladder paraganglioma (left) and squamous cell carcinoma (right).",
  },
  {
    id: "gata3-b",
    file: "b26_gata3_caution_b.jpg",
    caption:
      "GATA3-positive non-urothelial tumors: metastatic breast ductal carcinoma (left) and lobular carcinoma (right).",
  },
  {
    id: "uroplakin",
    file: "b27_uroplakin.jpg",
    caption:
      "Uroplakin III versus uroplakin II in a high-grade upper tract urothelial carcinoma (left) and its duodenal metastasis (right). Uroplakin II is more sensitive.",
  },
  {
    id: "t1-micrometric",
    file: "b28_t1_micrometric.jpg",
    caption:
      "Micrometric T1 substaging: microinvasive (≤0.5 mm, circled) versus extensive (>0.5 mm or multifocal) lamina propria invasion.",
  },
  {
    id: "t1-allica",
    file: "b29_t1_allica.jpg",
    caption:
      "Other T1 approaches: aggregate linear length of invasive carcinoma (ALLICA, 2.3 mm cutoff; top) and depth and diameter measurements (bottom).",
  },
  {
    id: "pt3a-lvi",
    file: "b30_pt3a_lvi.jpg",
    caption:
      "Lymphovascular invasion alone in perivesical fat (circled) is not considered pT3a.",
  },
  {
    id: "pt3a-boundary",
    file: "b31_pt3a_boundary.jpg",
    caption:
      "Irregular outer muscularis propria boundary: experts commonly draw a line along the outer contour of the muscularis propria to define the boundary; pT3a is an indication for adjuvant chemotherapy and trials.",
  },
  {
    id: "pt3a-vs-pt2b",
    file: "b32_pt3a_vs_pt2b.jpg",
    caption:
      "Perivesical fat invasion (pT3a) or not? More experts would call this example pT2b.",
  },
  {
    id: "pt2",
    file: "b33_pt2.jpg",
    caption:
      "Muscularis propria invasion (pT2): tumor within the muscularis propria layer.",
  },
  {
    id: "psi-diagram",
    file: "b34_psi_diagram.jpg",
    caption:
      "Prostatic stromal invasion routes: intraurethral (pT2 by urethral staging) and transmural (pT4a).",
  },
  {
    id: "psi-cases",
    file: "b35_psi_cases.jpg",
    caption:
      "Case 1: pT1 bladder cancer with intraurethral PSI (pT2 urethral cancer). Case 2: transmural PSI (pT4a bladder cancer).",
  },
];

/* ------------------------------------------------------------------ */
/* Section 1 panels                                                     */
/* ------------------------------------------------------------------ */

export const papillaryCompare = {
  head: [
    "Entity",
    "Papillary architecture",
    "Thickness / polarity",
    "Cytology",
    "Recurrence / progression",
  ],
  rows: [
    [
      "Urothelial papilloma",
      "Delicate, slender fibrovascular cores; no fusion.",
      "Normal thickness (6 to 7 layers); polarity preserved.",
      "No atypia; mitoses absent or rare and basal.",
      "Very low / <1%",
    ],
    [
      "PUNLMP",
      "Complex papillae with branching and fusion.",
      "Increased cellularity and thickness; polarity maintained.",
      "No significant nuclear atypia; cells relatively uniform.",
      "36% / 4%",
    ],
    [
      "Low-grade papillary UC",
      "Complex branching and fused papillae.",
      "Usually thickened; mild architectural disorder, focal loss of polarity.",
      "Mild but definite atypia: nuclear enlargement, limited variation, occasional hyperchromasia.",
      "50% / 10% to 20%",
    ],
    [
      "High-grade papillary UC",
      "Often complex; architecture may vary.",
      "Marked disorder and loss of polarity.",
      "Nucleomegaly, pleomorphism, irregular contours, clumped chromatin, readily identified mitoses; may be focal.",
      "60% / 25%",
    ],
  ],
};

export const keyDistinctions = [
  [
    "Papilloma versus PUNLMP",
    "Papilloma: delicate, non-fused papillae with normal-thickness urothelium. PUNLMP: branching or fused papillae and thickened urothelium, but orderly polarity and no significant atypia.",
  ],
  [
    "PUNLMP versus low-grade carcinoma",
    "Both may show complex papillae and thickening. Low-grade carcinoma has definite (if mild) nuclear enlargement and focal loss of polarity.",
  ],
  [
    "Supportive only",
    "Umbrella cell prominence may be reduced in PUNLMP and papillary carcinoma; not a stand-alone grading criterion.",
  ],
];


export const variantList = [
  "Micropapillary",
  "Sarcomatoid",
  "Plasmacytoid / signet ring cell / diffuse",
  "With divergent differentiation: squamous, glandular, trophoblastic, Müllerian",
  "Nested (including large nested)",
  "Tubular and microcystic",
  "Lymphoepithelioma-like",
  "Lipid-rich",
  "Clear cell (glycogen-rich)",
  "Giant cell",
  "Poorly differentiated (including osteoclast-like giant cells)",
];

export const variantWhy = [
  "Subtypes share demographics with conventional urothelial carcinoma, but agreement between TURBT and cystectomy is low, and about 45% were not documented in TURBT reports (2013 data).",
  "2016 AUA/SUO: micropapillary, nested, plasmacytoid, neuroendocrine, sarcomatoid, and extensive squamous or glandular differentiation are high-risk features.",
  "2019 EAU: micropapillary, plasmacytoid, and sarcomatoid carry a poorer prognosis.",
  "NCCN (2020): micropapillary, plasmacytoid, and sarcomatoid histologies are at higher risk for muscle-invasive disease; a more aggressive approach should be considered (early cystectomy in non-muscle-invasive disease).",
  "SIU-ICD consultation: nested and micropapillary carcinomas, regardless of stage, should be treated with aggressive extirpative therapy (level 3 evidence, grade B).",
  "Small cell components: neoadjuvant chemotherapy regardless of stage (NCCN).",
];

export const variantReporting = [
  "Follow the 2016 WHO classification and terminology.",
  "Specify the percentage of each variant, for example: invasive urothelial carcinoma with micropapillary features (40%); with squamous differentiation (30%), glandular differentiation (20%), and sarcomatoid change (5%).",
  "Avoid descriptive terms in the main diagnosis that clinicians may read as subtypes (basaloid features, luminal or gland-like spaces, pseudosarcomatous stroma); put these in a comment.",
];

export const molecularPanel = [
  [
    "Low-grade pathway",
    "FGFR3 and RAS/MAPK alterations are common; TERT promoter mutations may also occur.",
  ],
  [
    "High-grade pathway",
    "TP53, RB1, CDKN2A, chromatin-regulating genes, and DNA damage-response pathways are frequently altered.",
  ],
  [
    "Subtypes",
    "Micropapillary carcinoma evolves through the luminal pathway (GATA3 and uroplakin II expression). Micropapillary also shows ERBB2 overexpression. Plasmacytoid carcinoma: CDH1 alteration with E-cadherin loss. Nested subtype: TERT mutation.",
  ],
  [
    "Clinical translation",
    "FGFR3 alterations can guide targeted therapy in eligible advanced disease. Molecular classification does not replace histologic diagnosis.",
  ],
];

/* ------------------------------------------------------------------ */
/* Section 3 panels                                                     */
/* ------------------------------------------------------------------ */

export const ihcClues = [
  [
    "CK20",
    "CIS may show full-thickness staining; normal or reactive urothelium highlights umbrella cells.",
  ],
  [
    "p53",
    "Aberrant pattern may support CIS in context; wild-type staining does not exclude it.",
  ],
  [
    "CD44",
    "Often reduced or absent in CIS; retained basal staining in normal or reactive urothelium.",
  ],
  [
    "Ki-67",
    "May be increased in high-grade lesions; not a substitute for morphologic grading.",
  ],
  [
    "GATA3, p63, uroplakins",
    "Support urothelial differentiation when the differential requires it.",
  ],
];

export const ucPositivity = {
  head: ["Antibody", "Positivity in urothelial carcinoma"],
  rows: [
    ["GATA3", "67% to 100%"],
    ["p63", "46% to 100%"],
    ["CK20", "25% to 63%"],
    ["HMWCK", "35% to 100%"],
    ["S100P", "71% to 100%"],
    ["Uroplakin III", "14% to 60%"],
    ["Thrombomodulin", "46% to 81%"],
    ["CK7", "70% to 100%"],
  ],
};

export const ucPositivityNotes = [
  "No ideal marker or established panel confirms urothelial differentiation (bladder or metastatic site).",
  "Choose by differential: positivity for GATA3, CK20, p63, and either HMWCK or CK5/6 is of value.",
  "Uroplakin II: excellent specificity, overall positivity 69% to 83%; more sensitive than uroplakin III in metastatic carcinoma (73% vs 37%) and variants (70% vs 19%).",
];

export const mpcDdx = {
  head: ["Tumor", "Uroplakin III", "CK20", "TTF1", "ER", "Mammaglobin", "WT1", "PAX8"],
  rows: [
    ["Bladder micropapillary", "+/-", "+/-", "-", "-", "-", "-", "-"],
    ["Breast micropapillary", "-", "-", "-", "+", "+/-", "-", "-"],
    ["Lung micropapillary", "-", "-/+", "+", "-", "-", "-", "-"],
    ["Ovary micropapillary", "-", "-", "-", "+", "-", "+", "+"],
  ],
};

export const spindleTable = {
  head: ["Marker", "Sarcomatoid carcinoma (%)", "IMT (%)", "Leiomyosarcoma (%)"],
  rows: [
    ["ALK1", "0", "20 to 89", "0 to 10"],
    ["SMA", "15 to 80", "63 to 100", "43 to 100"],
    ["Desmin", "0 to 40", "27 to 80", "0 to 60"],
    ["PanCK (AE1/AE3)", "67 to 100", "36 to 89", "0 to 58"],
    ["p63", "50 to 58", "0", "23"],
    ["HMWCK", "0 to 27", "0", "0"],
    ["CK5/6", "27 to 65", "0", "0"],
  ],
};

export const spindleNotes = [
  "ISUP recommends a panel of ALK1, SMA, desmin, AE1/AE3, and p63 with HMWCK or CK5/6.",
  "Overlap is substantial; interpret with morphology and clinical context.",
];

export const t1Points = [
  "T1 tumors are frequently upstaged at cystectomy: 48% to 50% to ≥pT2 and 33% to ≥pT3 or pN+.",
  "AJCC 2017 recommended T1 subcategories but did not specify an approach.",
  "Histoanatomic approach (muscularis mucosae, vascular plexus): landmarks inconsistent, not feasible in all tumors, not recommended.",
  "Micrometric approach, 0.5 mm or 1 HPF: ≤0.5 mm is microinvasive; >0.5 mm or multifocal is extensive. Feasible in 100% of tumors; predictive of recurrence, progression, or survival in 71% of studies.",
  "Other cutoffs: ALLICA (aggregate linear length of invasive carcinoma, 2.3 mm); 1 mm (200x field, comparable to 0.5 mm); 1.5 mm; depth 3 mm and diameter 6 mm.",
];

export const pT3aPoints = [
  "pT3a: tumor in perivesical fat. Lymphovascular invasion alone in perivesical fat is not pT3a.",
  "pT3a is an indication for adjuvant chemotherapy and clinical trials, so borderline calls matter.",
  "Irregular outer muscularis propria boundary: define the boundary by a line along the outer contour (most common expert approach); several other approaches exist.",
  "In the Figure 32 example, more experts would call the tumor pT2b.",
  "pT2: tumor within the muscularis propria layer.",
];

export const psiPoints = [
  "Prostatic involvement occurs in 13% to 29% of bladder cancers by two routes: intraurethral and transmural.",
  "Intraurethral PSI has better survival than transmural PSI.",
  "AJCC 2017: stage intraurethral PSI as pT2 (urethral staging) and give the bladder tumor its own pT stage; transmural PSI is pT4a.",
  "TUR prostate chips: do not automatically stage as pT4a unless transmural extension is clinically detected.",
];

export const ajccChanges = [
  "N: perivesical lymph node involvement is classified as N1.",
  "M: M1a is non-regional lymph node only; M1b is non-lymph node distant metastasis.",
  "Prognostic groups: stage III is subdivided into IIIA and IIIB; stage IV into IVA and IVB.",
  "No actual changes to T categories in the 8th edition.",
];

export const workflow = [
  "Establish the exact site: bladder, urachus, diverticulum, urethra, or periurethral gland; confirm specimen type, adequacy, and orientation.",
  "Determine the growth pattern: exophytic papillary, inverted, flat, or invasive; and the dominant phenotype (urothelial, squamous, enteric, mucinous, clear cell, endometrioid).",
  "Grade by nuclear features plus architectural disorder, not mitotic count alone.",
  "Search for lamina propria and muscularis propria invasion, lymphovascular invasion, CIS, necrosis, and desmoplasia.",
  "Look for subtypes and divergent differentiation; estimate each percentage. Search pure squamous or glandular tumors for a urothelial component.",
  "For warty squamous lesions, evaluate the entire deep interface; for glandular tumors, exclude extension or metastasis from adjacent organs.",
  "Use IHC as a differential-directed panel; morphology remains the foundation.",
  "Document the tumor epicenter, relationship to surface urothelium or urachal remnants, and anatomic staging limitations.",
];

export const signout = [
  "Specify anatomic site and procedure.",
  "State histologic type and grade.",
  "Report subtypes and divergent differentiation with percentages.",
  "Document lamina propria invasion and its extent (T1 substage).",
  "Document muscularis propria presence and involvement.",
  "Report CIS, lymphovascular invasion, perineural invasion, and margins.",
  "For diverticular tumors, note the absence of a true detrusor layer.",
  "For suspected primary adenocarcinoma, document exclusion of an adjacent or distant primary.",
  "Describe cautery artifact or other limitations affecting interpretation.",
];

/* ------------------------------------------------------------------ */
/* Entities                                                             */
/* ------------------------------------------------------------------ */

export const entities: Entity[] = [
  /* ================= UROTHELIAL ================= */
  {
    id: "uro-papilloma",
    organ: "urothelial",
    name: "Urothelial Papilloma",
    group: "Benign",
    tag: "Benign; RAS/ERK-driven",
    site: "Solitary exophytic papillary lesion; trigone most common",
    clinical: [
      "Rare: <4% of non-invasive urothelial neoplasms with restrictive criteria; mainly fifth decade, male predominance (age range 8 to 87 years).",
      "Rare in patients with a history of urothelial carcinoma.",
      "Benign course with very low recurrence; progression <1% in de novo lesions. Treatment is complete transurethral resection.",
          ],
    criteria: [
      "Solitary exophytic papillary neoplasm (usually 2 to 28 mm).",
      "Slender fibrovascular cores covered by urothelium of normal thickness and cellularity (≤7 cell layers).",
      "Examine the entire lesion.",
    ],
    histology: [
      "Delicate papillae; fronds may branch but do not fuse.",
      "Cells perpendicularly oriented with preserved polarity; no atypia.",
      "Umbrella cells may be inconspicuous, slightly enlarged, vacuolated, hobnail, or show mucinous metaplasia.",
      "Mitoses absent or rare and basal.",
    ],
    ihc: [
      "CK20 only in umbrella cells; CD44 only in basal cells (like normal urothelium).",
      "p63 positive; Ki-67 basal; p53 wild-type.",
    ],
    molecular: [
      "Almost all have oncogenic HRAS or KRAS mutations (RAS/ERK pathway activation).",
      "Benign behavior is attributed to the absence of TERT promoter, TP53, and chromatin-modifier alterations.",
      "With prior non-muscle-invasive bladder cancer, molecular profiling can separate recurrence from a new, clonally unrelated papilloma.",
    ],
    reporting: [
      "Use extreme caution when there is a history of urothelial carcinoma; examine the whole lesion.",
      "Cytology cannot detect it; The Paris System places papilloma in the low-grade urothelial neoplasm category.",
    ],
    differential: [
      ["PUNLMP", "Complex branching or fused papillae with increased thickness or cellularity."],
      [
        "Polypoid or papillary cystitis",
        "Broad, edematous stromal cores blending into the lamina propria, covered by reactive benign urothelium; inflammatory setting.",
      ],
      ["Squamous papilloma", "Keratinizing squamous lining (see Non-Urothelial section)."],
    ],
    pitfalls: [
      "Exclude papillary or polypoid cystitis before diagnosing papilloma.",
      "Atypia, fusion of papillae, or thickened urothelium should prompt reconsideration.",
    ],
  },
  {
    id: "uro-inverted",
    organ: "urothelial",
    name: "Inverted Urothelial Papilloma",
    group: "Benign",
    tag: "Benign, endophytic",
    site: "Bladder neck and trigone (also renal pelvis, ureter, urethra)",
    clinical: [
      "<1% of urothelial neoplasms; fifth and sixth decades; male predominance (M:F 5.8 to 7.3:1).",
      "Hematuria most common; flank pain with upper tract lesions.",
      "Recurrence 1% to 2%; treated by transurethral resection.",
      "Cystoscopy: smooth raised or polypoid lesion, mean 12 mm (range 1 to 30 mm).",
    ],
    criteria: [
      "Trabecular, anastomosing cords of urothelium of normal thickness (5 to 10 cells) growing endophytically from normal overlying urothelium.",
      "No cytologic atypia; only minimal surface exophytic growth.",
    ],
    histology: [
      "Peripheral palisaded darker basal layer with streaming central cells; sharply delineated periphery.",
      "Mitoses rare and basal.",
      "Occasional luminal spaces with colloid-like material lined by foamy or mucin-secreting columnar cells.",
      "Rare: focal non-keratinizing squamous metaplasia, degenerative atypia, cribriform adenoid cystic-like areas, Paneth-like granular cells.",
    ],
    ihc: ["CK20 negative; low p53 expression; low Ki-67 index."],
    molecular: [
      "HRAS and KRAS mutations in almost all lesions; no other genomic alterations typical of malignancy.",
      "Useful when separating from malignant urothelial neoplasms with inverted growth.",
    ],
    reporting: [
      "If cords are thicker or nodular, consider inverted PUNLMP or inverted carcinoma and grade by the papillary scheme.",
    ],
    differential: [
      [
        "Inverted PUNLMP or inverted carcinoma",
        "Thicker cords or nodular endophytic structures; cellular atypia (grade by the papillary scheme; see Figure 6).",
      ],
      [
        "Invasive urothelial carcinoma with inverted growth",
        "Severe nuclear atypia, atypical mitoses, or an infiltrative border into the lamina propria.",
      ],
      ["Nested carcinoma", "Bland nests but infiltrative, with confluence and increasing atypia deeper."],
    ],
    pitfalls: [
      "Atypia, atypical mitoses, or an infiltrative interface argues against benign inverted papilloma.",
      "Urine cytology is non-contributory.",
    ],
  },
  {
    id: "uro-upump",
    organ: "urothelial",
    name: "Papillary Urothelial Hyperplasia / UPUMP (Historical Terms)",
    group: "Non-invasive / flat",
    tag: "Not a separate entity in WHO 5th edition",
    site: "Flat or undulating urothelium, often adjacent to papillary tumors",
    clinical: [
      "Lesions formerly called papillary urothelial hyperplasia or urothelial proliferation of uncertain malignant potential are no longer recognized as a unique entity.",
      "They are considered early low-grade non-invasive papillary carcinoma or an extension of such a tumor.",
      "Flat urothelial hyperplasia occurs with various conditions and is believed to be benign, although chromosome 9 alterations and clonality have been reported.",
    ],
    criteria: [
      "Tented architecture: short, non-branching papillae covered by mildly atypical urothelium.",
      "Cytology similar to low-grade non-invasive papillary carcinoma.",
    ],
    histology: ["Hyperplastic-appearing urothelium without true branching papillae (Figure 2)."],
    ihc: [],
    molecular: ["Chromosome 9 deletions and FGFR3 abnormalities are reported."],
    reporting: [
      "Diagnose as early low-grade non-invasive papillary carcinoma when atypia is present; correlate with the papillary tumor history.",
    ],
    differential: [
      ["PUNLMP", "True branching papillary architecture with fibrovascular cores."],
      ["Reactive hyperplasia", "Inflammation, uniform nuclei, no neoplastic architecture."],
    ],
    pitfalls: ["Older reports use these terms; map them to current terminology."],
  },
  {
    id: "uro-punlmp",
    organ: "urothelial",
    name: "PUNLMP",
    group: "Non-invasive / flat",
    tag: "Low malignant potential; pTa",
    site: "Papillary urothelial neoplasm; overwhelmingly bladder",
    clinical: [
      "Strong male predominance; sixth or seventh decade. In children and young adults it is 40% to 50% of urothelial neoplasms.",
      "No history of urothelial carcinoma; lesions usually small and single.",
      "Recurrence about 36% and progression about 4% . Lower than carcinoma; recurrence higher with multiple tumors.",
      "Interobserver variability is recognized.",
    ],
    criteria: [
      "Papillary fibrovascular structures lined by thickened urothelium or increased cellularity with mild cytologic atypia.",
      "Monotonous cells with mild nuclear enlargement; no variation in nuclear size, shape, or chromatin.",
    ],
    histology: [
      "Branching papillae; polarity maintained; mitoses rare and basal.",
      "Inverted PUNLMP: accepted category when architecture does not meet inverted papilloma and atypia is insufficient for inverted carcinoma.",
      "Umbrella cell prominence may be reduced (supportive only).",
    ],
    ihc: ["CK20 and p53 are of little help."],
    molecular: [
      "TERT promoter and FGFR3 mutations reported, as in low-grade carcinoma; TERT mutation may associate with higher recurrence.",
      "Telomeres are longer than in carcinoma (with overlap).",
    ],
    reporting: [
      "Stage pTa. The Paris System places PUNLMP in the low-grade urothelial neoplasm category; cytology is usually negative.",
    ],
    differential: [
      ["Papilloma", "Delicate, non-fused papillae and normal thickness."],
      ["Low-grade papillary carcinoma", "Definite mild atypia: nuclear enlargement and focal loss of polarity."],
      ["Hyperplasia / early low-grade carcinoma", "No true branching papillae."],
    ],
    pitfalls: [
      "A history of urothelial carcinoma and marked cytologic atypia should prompt reconsideration.",
    ],
  },
  {
    id: "uro-lgpuc",
    organ: "urothelial",
    name: "Low-Grade Papillary Urothelial Carcinoma",
    group: "Non-invasive / flat",
    tag: "Non-invasive, low grade; pTa",
    site: "Anywhere in the urinary tract; most common in the bladder",
    clinical: [
      "Male predominance, mean age >60 years.",
      "Frequent recurrence (about 50%), low progression (10% to 20% grade or stage progression).",
      "Cystoscopy: exophytic, often translucent, single or multiple; inverted tumors appear endophytic or nodular.",
    ],
    criteria: [
      "Papillary cores or expanded, inverted nests lined by cells with at most mild atypia and architectural disorder.",
      "No marked nuclear size variation or hyperchromasia; no lamina propria invasion.",
    ],
    histology: [
      "Thin cores, variable thickness, branching and fusion.",
      "Mild nuclear enlargement, scattered hyperchromasia, mild loss of polarity; occasional mitoses away from the basal layer.",
      "No definite mitotic cutoff; do not grade by mitoses alone.",
      "Inverted growth: thickened nests with similar atypia (contrast with thin, uniform inverted papilloma).",
    ],
    ihc: ["E-cadherin, p53, Ki-67, and CK20 are of limited assistance."],
    molecular: [
      "FGFR3 mutations and fusions; TERT promoter mutations in 70% to 80%; HRAS, PIK3CA, PTEN, STAG2, TSC1.",
      "Crossover to the high-grade pathway: CDKN2A deletion, TP53 or RB1 loss. Chromosome 9 loss occurs in low and high grade.",
      "FGFR3 and PIK3CA mutations predict lower recurrence; PTEN loss higher; none is recommended for routine use.",
    ],
    reporting: [
      "Confirm absence of lamina propria invasion; look for a high-grade component.",
      "Use caution when incompletely resected, particularly in the upper tract.",
    ],
    differential: [
      ["PUNLMP", "No definite nuclear atypia."],
      ["High-grade carcinoma", "Nucleomegaly, pleomorphism, clumped chromatin, readily identified mitoses."],
    ],
    pitfalls: ["Do not grade by mitotic count alone."],
  },
  {
    id: "uro-hgpuc",
    organ: "urothelial",
    name: "High-Grade Papillary Urothelial Carcinoma",
    group: "Non-invasive / flat",
    tag: "Non-invasive, high grade; pTa",
    site: "Posterior bladder wall most common; any urothelial surface",
    clinical: [
      "70% to 85% of initial bladder cancer diagnoses (all non-invasive papillary carcinoma); mean age 70; M:F 3:1; women recur and progress more often.",
      "Recurrence about 60%; progression about 25%.",
      "Risk models use: number and size of tumors, prior recurrence, pTa versus pT1, concomitant CIS, grade. High-risk: high grade, pT1, >30 mm, multifocal, CIS.",
      "AUA 2016: HG Ta ≤3 cm is intermediate risk; lamina propria invasion (pT1) with CIS (pTis): consider cystectomy if fit for surgery.",
    ],
    criteria: [
      "Marked architectural and cytologic disorder; cytology (not architecture) determines the high-grade call.",
      "Disorderly orientation, loss of polarity, significant nuclear size variation, hyperchromasia, prominent irregular nucleoli, irregular contours, frequent mitoses including atypical forms.",
      "Regular, smooth stromal-epithelial interface and no stromal reaction confirm non-invasion.",
    ],
    histology: [
      "More complex papillae than low grade, with fusion and frequent branching.",
      "Inverted component: broad sheets or thick trabeculae pushing into lamina propria; exclude invasion by absence of retraction artifact and desmoplasia.",
      "Heterogeneity of grade occurs in up to one third of tumors.",
      "Patterns that can occur: non-invasive micropapillary, villoglandular, glandular.",
    ],
    ihc: [
      "Usually GATA3, p63, CK20, or CK5/6 positive; CD44 often lost; Ki-67 increased.",
      "Grading is purely morphologic; using IHC to establish high grade is discouraged.",
    ],
    molecular: [
      "TERT promoter mutations in 70% to 80%; FGFR3 alterations; TP53 and CDKN2A; chromosome 9 allelic loss.",
      "Precursor of most invasive urothelial carcinomas.",
      "No molecular marker has sufficient evidence for routine surgical pathology use (2019 ISUP consensus).",
    ],
    reporting: [
      "Report as high grade when the high-grade component is ≥5% (WHO 5th edition).",
      "Describe tumors with <5% as 'low grade with <5% high-grade component'.",
      "Urine cytology (TPS) is sensitive for high-grade carcinoma: ≥5 to 10 well-preserved cells with N:C ratio ≥0.7, hyperchromasia, coarse chromatin, irregular nuclear membrane.",
    ],
    differential: [
      ["Low-grade carcinoma", "Only mild atypia; focal loss of polarity."],
      ["Invasive carcinoma", "Look for lamina propria invasion, retraction clefts, desmoplasia."],
    ],
    pitfalls: [
      "Cytology determines grade, not architecture alone.",
      "Do not use IHC to make the grade call.",
    ],
  },
  {
    id: "uro-dysplasia",
    organ: "urothelial",
    name: "Urothelial Dysplasia",
    group: "Non-invasive / flat",
    tag: "Flat, atypia short of CIS",
    site: "Flat urothelium",
    clinical: [
      "De novo dysplasia is rare; mostly seen on follow-up of papillary neoplasm.",
      "Biologic behavior debated; some studies suggest a significant progression risk, but reproducibility is poor.",
    ],
    criteria: [
      "Atypia considered neoplastic but insufficient for CIS. Not a synonym of 'intraepithelial neoplasia'.",
      "Mild loss of polarity and mild nuclear atypia (enlargement, rounding, hyperchromasia).",
    ],
    histology: [
      "Flat counterpart of low-grade papillary carcinoma (Figure 3).",
      "Early papillary formation may occur (incipient lesion; Figure 5).",
    ],
    ihc: [],
    molecular: [],
    reporting: [
      "WHO 5th edition retains the term but discusses it under CIS; use cautiously and describe the findings.",
      "Not recommended terms: high-grade or low-grade dysplasia for CIS.",
    ],
    differential: [
      ["Reactive atypia", "Inflammation, uniform nuclei, retained polarity, CD44 full thickness."],
      ["CIS", "High-grade cytology with widespread nucleomegaly."],
    ],
    pitfalls: [
      "No reproducible criteria separate dysplasia from atypia of uncertain significance; correlate with history.",
    ],
  },
  {
    id: "uro-cis",
    organ: "urothelial",
    name: "Urothelial Carcinoma In Situ (CIS)",
    group: "Non-invasive / flat",
    tag: "Flat, high grade; pTis",
    site: "Flat urothelium; usually multifocal, may extend to distal ureter and prostatic urethra",
    clinical: [
      "De novo CIS is only 1% to 3% of urothelial malignancies; it is usually secondary, with concurrent CIS in 50% to 60% of T1 or higher tumors.",
      "Presents with hematuria or irritative symptoms, or is found at surveillance. Cystoscopy: erythematous, granular, or velvety patches (blue-light cystoscopy aids detection).",
      "High-risk non-muscle-invasive disease; about 50% progress to muscle invasion within 5 years untreated. Treated with intravesical therapy (BCG); cystectomy or immunotherapy for BCG failure.",
      "AUA 2016: pT1 plus CIS, consider cystectomy if fit for surgery.",
    ],
    criteria: [
      "Flat high-grade malignant cells with markedly atypical nuclei visible at low to intermediate magnification, and no papillary formation.",
      "Large pleomorphic hyperchromatic nuclei, irregular chromatin and contours, loss of polarity, brisk mitoses (not required).",
    ],
    histology: [
      "Cells need not occupy the full thickness: pagetoid spread or cells undermining benign urothelium suffice.",
      "Patterns (morphologic only; no prognostic meaning): large cell, small cell (no neuroendocrine differentiation), plasmacytoid, denuding cystitis or clinging, in situ glandular (adenocarcinoma in situ).",
      "Early papillary formation with CIS-like cytology is classified as CIS (Figure 5).",
    ],
    ihc: [
      "Abnormal full-thickness CK20; abnormal p53 (diffuse strong or null); decreased CD44 (basal only or absent).",
      "Less established: Ki-67, AMACR, ERBB2, p16, CK5/6, CD138.",
      "No marker is fully sensitive or specific; routine IHC is not necessary.",
    ],
    molecular: [
      "High-grade pathway: TERT promoter, TP53, chromatin modifiers (ARID1A, KDM6A), DNA repair genes (BRCA2, ATM), PI3K and MAPK genes.",
      "UroVysion FISH (chromosomes 3, 7, 17, 9p21) is an adjunct in urine specimens.",
    ],
    reporting: [
      "Report CIS separately from invasive carcinoma and document its extent (multifocal, prostatic urethra).",
      "Cytology: loss of cohesion makes CIS detectable; findings equal high-grade urothelial carcinoma in TPS.",
    ],
    differential: [
      ["Reactive atypia", "Milder enlargement, regular chromatin and contours, preserved polarity, full-thickness CD44."],
      ["Dysplasia", "Mild atypia only."],
    ],
    pitfalls: [
      "Denuded mucosa with clinging cells can be subtle; ask for deeper levels.",
      "Poor prognostic factors: BCG failure, multifocality, prostatic urethral CIS.",
    ],
  },
  {
    id: "uro-conventional",
    organ: "urothelial",
    name: "Conventional Invasive Urothelial Carcinoma",
    group: "Invasive urothelial",
    tag: "Invasive; always high grade in practice",
    site: "Bladder (vast majority); upper tract 5% to 10%",
    clinical: [
      "10th most common cancer worldwide; M:F about 4:1; >90% of bladder cancers in high-income countries; mostly seventh decade or later.",
      "70% to 85% present as non-muscle-invasive disease (Tis, pTa, pT1); 10% to 20% progress to muscle-invasive disease.",
      "Risk factors: smoking (more than half of cases), aromatic amines and benzidine dyes, arsenic, aristolochic acid (upper tract), radiation, cyclophosphamide, chlornaphazine, phenacetin, schistosomiasis, neurogenic bladder, exstrophy, opium, Lynch syndrome (upper tract), Costello syndrome.",
      "T1 tumors are frequently upstaged at cystectomy (48% to 50% to ≥pT2).",
    ],
    criteria: [
      "Nests, sheets, trabeculae, cords, and single cells; marked pleomorphism, angulated contours, numerous mitoses.",
      "Every invasive urothelial carcinoma must be graded; subtypes and divergent differentiation are all considered high grade.",
      "Surface papillary tumor or CIS supports a primary urothelial origin.",
    ],
    histology: [
      "Pale to eosinophilic cytoplasm may look squamous; call squamous differentiation only with intercellular bridges or keratinization.",
      "Retraction spaces can mimic micropapillary pattern (Figure 9).",
      "List and quantify every subtype or divergent component.",
    ],
    ihc: [
      "Lineage markers: p63, GATA3, HMWCK (overlap with squamous carcinoma); CK7 and CK20 often coexpressed but not always.",
      "p16 is often positive, so it is of limited use for HPV-associated SCC extension; use HPV testing.",
    ],
    molecular: [
      "TERT promoter mutations are the most common alteration (all grades, stages, and subtypes; not in benign conditions).",
      "Frequent: TP53, RB1, CDKN2A, ARID1A, KDM6A, FGFR3, ERBB2, PIK3CA, STAG2; APOBEC mutagenesis in about two thirds of muscle-invasive tumors.",
      "FGFR3 alterations: anti-FGFR therapy. ERCC2 and other DNA repair gene alterations: cisplatin response. PD-L1, TMB, MSI/MMR: checkpoint inhibitor selection.",
      "Consensus molecular classes (muscle-invasive): see Section 3 panel.",
    ],
    reporting: [
      "In TURBT, state whether muscularis propria is present and involved; hyperplastic muscularis mucosae can mimic muscularis propria.",
      "Convey the extent of lamina propria invasion using any proposed pT1 method (Section 3).",
      "Report grade, subtypes with percentages, CIS, lymphovascular invasion, and margins; at cystectomy document nodes examined, positive nodes, and extracapsular extension.",
    ],
    differential: [
      ["Pseudoinvasion or cautery artifact", "Bland nests, no atypia increase with depth."],
      ["Nested carcinoma", "Bland nests without desmoplasia, confluent, deeper atypia."],
      ["Direct extension from colorectal or cervical or anal SCC", "Surface colonization; clinical and imaging correlation; HPV testing."],
    ],
    pitfalls: [
      "Cautery artifact may limit interpretation; document it.",
      "Do not call squamous differentiation on cytoplasm color alone.",
    ],
  },
  {
    id: "uro-micropap",
    organ: "urothelial",
    name: "Micropapillary Urothelial Carcinoma",
    group: "Invasive urothelial",
    tag: "Aggressive subtype",
    site: "Invasive; rare non-invasive form reported",
    figs: ["mpc-classic", "mpc-ta", "mpc-retraction"],
    clinical: [
      "Aggressive; most present as locally advanced or lymph node-positive disease.",
      ">90% of ≤T2 tumors on TURBT are upstaged. Radical cystectomy can be considered in non-muscle-invasive disease with a substantial micropapillary component.",
      "In an SUO survey, 80% of urologists would treat T1 micropapillary with upfront cystectomy.",
      "SIU-ICD: aggressive extirpative therapy regardless of stage (level 3, grade B). NCCN: consider early cystectomy.",
    ],
    criteria: [
      "Small clusters of tumor cells without fibrovascular cores, often surrounded by lacunae that resemble vascular invasion.",
      "Multiple clusters within the same lacuna (typical); peripherally oriented nuclei; occasional vacuoles distorting nuclear contours (ring forms); reverse polarization.",
      "Cutoff varies; most require ≥10% micropapillary pattern. High specificity; 93% interobserver agreement among experts when features are applied together.",
    ],
    histology: [
      "Lymphovascular invasion is common; CIS is present in more than half of cases.",
      "Non-invasive (Ta) form: papillae with thin filiform processes; some experts advise against labeling it micropapillary because outcome is not uniformly worse.",
    ],
    ihc: [
      "Similar to conventional carcinoma: uroplakin II+, GATA3+, CK7+, CK20+/-, p63+/-.",
      "GATA3 (86%) more sensitive than p63 (54%; only 19% diffuse); 82% p63-negative in one series. Be cautious with p63.",
    ],
    molecular: [
      "Evolves through the luminal pathway (GATA3 and UPK2 high).",
      "ERBB2 overexpression or amplification is more frequent and may be a therapeutic target.",
    ],
    reporting: [
      "Report the percentage of micropapillary pattern.",
      "For a focus suspicious for micropapillary features on T1 TURBT, a repeat TUR may avoid unnecessary cystectomy.",
    ],
    differential: [
      ["Conventional carcinoma with retraction spaces", "Retraction clefts around nests but no ring forms or reverse polarization."],
      ["Metastatic breast micropapillary", "ER+, mammaglobin +/-; uroplakin III negative."],
      ["Metastatic lung micropapillary", "TTF1+."],
      ["Metastatic ovarian micropapillary", "ER+, WT1+, PAX8+."],
    ],
    pitfalls: [
      "Retraction spaces cause overcalling; misdiagnosis of T1 tumors may lead to unnecessary cystectomy.",
      "Do not rely on p63 alone.",
    ],
  },
  {
    id: "uro-plasmacytoid",
    organ: "urothelial",
    name: "Plasmacytoid Urothelial Carcinoma",
    group: "Invasive urothelial",
    tag: "Aggressive subtype",
    site: "Diffuse bladder wall infiltration; spreads along tissue planes and peritoneum",
    figs: ["plasmacytoid-1", "plasmacytoid-2", "plasmacytoid-linitis", "plasmacytoid-ihc"],
    clinical: [
      "Mostly higher stage: 73% to 85% ≥T3; lymph node-positive 40% to 70%; positive margins about 40%.",
      "About one third have intraperitoneal spread at cystectomy; may reach prerectal space, ovary, vagina, bowel serosa, omentum.",
      "Poor survival.",
    ],
    criteria: [
      "Single infiltrating discohesive cells, with or without cytoplasmic lumina or vacuoles, resembling plasma cells or inflammatory cells.",
      "May resemble signet ring cells but lacks extracellular mucin (unlike signet ring adenocarcinoma).",
      "Cutoff varies: 30% or 50% plasmacytoid is most used.",
    ],
    histology: [
      "Linitis plastica-like bladder infiltration; subtle in TURBT. Keratin AE1/AE3 helps (Figure 12).",
      "Frozen section: check grossly inapparent positive margins, especially soft tissue around the ureters.",
    ],
    ihc: [
      "Urothelial markers: GATA3+ (79%), uroplakin II (33% to 74%), p63 (45%), CK7+, CK20+/-.",
      "CD138 may be positive (misleading). CDX2 in 48%, GCDFP-15 in 24%.",
      "To separate from metastatic lobular breast carcinoma (also GATA3+): ER, PR, mammaglobin.",
    ],
    molecular: [
      "CDH1 mutation with E-cadherin loss (like lobular breast and signet ring gastric carcinoma); specific for plasmacytoid.",
      "TERT promoter mutation supports urothelial origin versus lobular breast or diffuse gastric cancer.",
    ],
    reporting: [
      "Report percentage of plasmacytoid pattern; document margins carefully.",
    ],
    differential: [
      ["Gastric signet ring carcinoma", "GATA3 negative, p63 negative; extracellular mucin."],
      ["Breast lobular carcinoma", "Mammaglobin+, ER+, uroplakin II-; GATA3 positive."],
      ["Plasma cell neoplasm or lymphoma", "Keratin positive in carcinoma; CD138 is a pitfall."],
    ],
    pitfalls: [
      "CD138 positivity can mislead toward plasmacytoma.",
      "Cells can be subtle in TURBT; use keratin stains when suspicious.",
    ],
  },
  {
    id: "uro-sarcomatoid",
    organ: "urothelial",
    name: "Sarcomatoid Urothelial Carcinoma (Including Carcinosarcoma)",
    group: "Invasive urothelial",
    tag: "Aggressive subtype",
    site: "Biphasic epithelial and mesenchymal tumor",
    figs: ["sarcomatoid", "sarcomatoid-spindle"],
    clinical: [
      "Rapidly growing; higher stage. >50% are ≥T3 and 18% lymph node-positive.",
      "5-year cancer-specific survival 28% and median overall survival 14 months (one series).",
      "Heterologous components may impart more adverse behavior.",
    ],
    criteria: [
      "Areas indistinguishable from sarcoma, from nondescript spindle cells to undifferentiated pleomorphic sarcoma.",
      "Carcinosarcoma: malignant heterologous elements (osteosarcoma, chondrosarcoma, rhabdomyosarcoma, angiosarcoma).",
      "WHO terminology: sarcomatoid carcinoma includes all biphasic neoplasms with malignant epithelial and mesenchymal components.",
    ],
    histology: [
      "Conventional urothelial, squamous, glandular, or small cell neuroendocrine components are frequently admixed.",
    ],
    ihc: [
      "Focal p63, GATA3, or HMWCK supports the diagnosis: GATA3 about 30% (more intense in epithelioid cells), p63 50% to 58%, AE1/AE3 67% to 100%.",
    ],
    molecular: [],
    reporting: ["Report as sarcomatoid carcinoma; state percentage and heterologous elements."],
    differential: [
      ["Inflammatory myofibroblastic tumor", "Intramural, no surface urothelial neoplasm, ALK1 often positive; benign."],
      ["Postoperative spindle cell nodule", "Bland, brisk mitoses possible, recent instrumentation; urothelial markers negative."],
      ["Leiomyosarcoma", "Keratin negative or weak; desmin and SMA positive."],
    ],
    pitfalls: [
      "Overlap of SMA, desmin, and keratin among sarcomatoid carcinoma, IMT, and leiomyosarcoma.",
    ],
  },
  {
    id: "mimic-imt",
    organ: "urothelial",
    name: "Inflammatory Myofibroblastic Tumor",
    group: "Mimic",
    tag: "Benign mimic of sarcomatoid carcinoma",
    site: "Bladder wall (intramural)",
    figs: ["imt", "imt-ihc"],
    clinical: [
      "Young or older patients; the vast majority are benign.",
      "Treated with local resection or partial cystectomy.",
    ],
    criteria: [
      "Typically intramural; lacks a surface urothelial neoplasm.",
      "Loose stellate cells in a myxoid background with inflammatory cells; may infiltrate muscularis propria.",
    ],
    histology: [
      "Spindle and stellate myofibroblasts with inflammatory infiltrate and myxoid or collagenous stroma.",
      "Brisk mitotic activity can occur.",
    ],
    ihc: [
      "ALK1 positive in up to about two thirds; SMA 63% to 100%; desmin 27% to 80%; AE1/AE3 36% to 89%.",
      "Pankeratin with peripheral cytoplasmic accentuation; p63, HMWCK, and CK5/6 negative.",
    ],
    molecular: ["ALK rearrangement in a subset."],
    reporting: ["Use the ISUP spindle panel (Section 3); avoid overcalling as sarcomatoid carcinoma."],
    differential: [
      ["Sarcomatoid carcinoma", "Pleomorphism, conventional urothelial component, p63 or HMWCK positive."],
      ["Leiomyosarcoma", "Fascicles of cigar-shaped cells; desmin and SMA strongly positive."],
    ],
    pitfalls: ["A crucial distinction: overcalling carcinoma leads to unnecessary radical surgery."],
  },
  {
    id: "uro-nested",
    organ: "urothelial",
    name: "Nested Urothelial Carcinoma",
    group: "Invasive urothelial",
    tag: "Deceptively bland, aggressive",
    site: "Invasive; usually involves muscularis propria at the base",
    figs: ["nested"],
    clinical: [
      "Aggressive behavior similar to conventional urothelial carcinoma despite bland histology.",
      "SIU-ICD: nested and micropapillary tumors, regardless of stage, should be treated with aggressive extirpative therapy. AUA/SUO lists nested as high-risk.",
    ],
    criteria: [
      "Small round to ovoid nests with limited atypia, mimicking von Brunn nests; no desmoplasia.",
      "Clues: confluence of multiple nests, irregular infiltrative base (usually involving muscularis propria), increasing atypia in the deeper tumor.",
    ],
    histology: [
      "Often pure but can be mixed with other subtypes; usual urothelial immunophenotype.",
      "Diagnostic challenge in superficial specimens; a deep biopsy is suggested.",
    ],
    ihc: ["Urothelial markers (GATA3, p63, uroplakins) positive."],
    molecular: [
      "TERT promoter mutation distinguishes nested carcinoma from benign proliferations (florid von Brunn nests, proliferative cystitis).",
    ],
    reporting: ["Report the nested pattern and depth of invasion; suggest deeper sampling if superficial."],
    differential: [
      ["Von Brunn nests and cystitis cystica", "No atypia increase with depth, no confluence or infiltration."],
      ["Inverted papilloma", "Smooth pushing interface and peripheral palisading."],
      ["Paraganglioma", "Zellballen with S100+ sustentacular cells; GATA3 can be positive."],
    ],
    pitfalls: [
      "A superficial biopsy may be read as benign; correlate with imaging and rebiopsy deeper.",
    ],
  },
  {
    id: "uro-large-nested",
    organ: "urothelial",
    name: "Large Nested Urothelial Carcinoma",
    group: "Invasive urothelial",
    tag: "Rare; bland but advanced",
    site: "Invasive; often connected to a surface papillary component",
    figs: ["nested-large"],
    clinical: [
      "Despite bland cytology: 70% present as pT2, 58% have extravesical disease (≥pT3 and/or ≥pN1), about one fifth recur or metastasize, and 24% died of disease in one series.",
    ],
    criteria: [
      "Medium to large nests with borders from rounded and circumscribed to irregular and ragged; broad pushing (verrucous-like) border; no desmoplasia.",
      "Distinguished from inverted growth of non-invasive carcinoma and expanded von Brunn nests by muscularis propria invasion, irregular infiltrating nests, or stromal reaction.",
    ],
    histology: ["Bland cytology despite aggressive behavior."],
    ihc: ["Urothelial markers positive."],
    molecular: [],
    reporting: ["Report the pattern and depth of invasion."],
    differential: [
      ["Inverted urothelial carcinoma", "No muscle invasion, smooth interface."],
      ["Expanded von Brunn nests", "Superficial, no infiltration."],
    ],
    pitfalls: ["Bland cytology can lead to underdiagnosis."],
  },
  {
    id: "uro-microcystic",
    organ: "urothelial",
    name: "Tubular and Microcystic Urothelial Carcinoma",
    group: "Invasive urothelial",
    tag: "Related to nested subtype",
    site: "Invasive; resembles cystitis cystica at the surface",
    figs: ["microcystic"],
    clinical: ["May occur with the nested subtype; a 25% cutoff has been proposed for microcystic."],
    criteria: [
      "Infiltrative large or small nests of bland cells lining small tubular or microcystic distended structures; no desmoplasia.",
      "Deep irregular infiltration, including muscularis propria, distinguishes it from cystitis cystica.",
    ],
    histology: ["Cystic spaces may contain mucin or debris."],
    ihc: ["GATA3 and p63 typically positive."],
    molecular: [],
    reporting: ["Report the percentage when it coexists with the nested subtype."],
    differential: [
      ["Cystitis cystica", "Confined to superficial lamina propria, no deep infiltration."],
      ["Adenocarcinoma", "Glandular phenotype, enteric markers (CDX2, CK20)."],
    ],
    pitfalls: ["Benign mimics (cystitis cystica, nephrogenic adenoma) may resemble the surface pattern."],
  },
  {
    id: "uro-squamous-diff",
    organ: "urothelial",
    name: "Urothelial Carcinoma with Squamous Differentiation",
    group: "Invasive urothelial",
    tag: "Most common divergent differentiation",
    site: "Mixed tumor; urothelial component matters",
    figs: ["squamous"],
    clinical: [
      "Up to 30% to 40% of cases in most series.",
      "Tends to present at more locally advanced stage, but stage for stage is not associated with worse cancer-specific survival.",
      "AUA/SUO: extensive squamous differentiation is a high-risk feature.",
      "Pure squamous carcinoma is managed differently (no proven neoadjuvant or adjuvant chemotherapy role, NCCN 2020), so look for a urothelial component.",
    ],
    criteria: [
      "Transition from conventional morphology to squamous morphology with intercellular bridges or keratinization.",
    ],
    histology: [
      "Pure squamous carcinoma may arise with keratinizing squamous metaplasia (Figure 21, left).",
    ],
    ihc: ["Lineage markers overlap with pure squamous carcinoma (p63, HMWCK, GATA3 variable)."],
    molecular: ["Basal-squamous molecular subtype tumors tend to show squamous morphology."],
    reporting: ["Specify the percentage (for example squamous differentiation 30%)."],
    differential: [
      ["Pure squamous cell carcinoma", "Exclusively squamous after extensive sampling."],
      ["Metastatic or extending squamous carcinoma", "Cervical or anal HPV-associated SCC; use HPV testing (p16 is unreliable)."],
    ],
    pitfalls: [
      "Do not call squamous differentiation on eosinophilic cytoplasm alone.",
      "Searching for focal urothelial carcinoma matters more than looking for focal squamous change.",
    ],
  },
  {
    id: "uro-glandular-diff",
    organ: "urothelial",
    name: "Urothelial Carcinoma with Glandular Differentiation",
    group: "Invasive urothelial",
    tag: "Second most common divergent differentiation",
    site: "Mixed tumor; urothelial component matters",
    figs: ["gland-1", "gland-ihc", "gland-comp"],
    clinical: [
      "Up to 18% of tumors in one study; often intestinal type like colorectal adenocarcinoma.",
      "Often presents at advanced stage, but does not influence prognosis once stage is accounted for.",
      "Pure adenocarcinoma (including urachal): no proven neoadjuvant or adjuvant chemotherapy role (NCCN 2020).",
    ],
    criteria: [
      "True glandular differentiation (enteric, mucinous, signet ring cell) versus the common gland-like luminal spaces of conventional carcinoma.",
      "A bona fide conventional urothelial component helps establish bladder origin.",
    ],
    histology: [
      "Adenocarcinoma component admixed with surface urothelial carcinoma or infiltrative urothelial carcinoma (Figure 22).",
      "Adenocarcinoma patterns: enteric, mucinous, signet ring cell (Figure 24).",
    ],
    ihc: [
      "Urothelial component: p63+, GATA3+/-, CDX2-/+. Adenocarcinoma component: CDX2+, GATA3+/-. Pure adenocarcinoma: p63-, GATA3-, CDX2+ (Figure 23).",
      "IHC cannot reliably separate primary bladder from enteric adenocarcinoma (both CDX2 and CK20 positive); nuclear β-catenin absence is only suggestive. Resolve clinically and by imaging.",
    ],
    molecular: [],
    reporting: ["Specify each component with percentage (for example glandular differentiation 20%)."],
    differential: [
      ["Pure adenocarcinoma", "No urothelial component or CIS after extensive sampling."],
      ["Metastatic or extending colorectal adenocarcinoma", "Clinical and imaging correlation; surface urothelial precursor supports primary."],
    ],
    pitfalls: [
      "Missing a small urothelial component misclassifies a mixed tumor as pure adenocarcinoma.",
    ],
  },
  {
    id: "uro-trophoblastic",
    organ: "urothelial",
    name: "Urothelial Carcinoma with Trophoblastic Differentiation",
    group: "Invasive urothelial",
    tag: "Rare divergent differentiation",
    site: "Mixed tumor",
    clinical: [
      "Serum β-hCG usually elevated. Elevated β-hCG also occurs in many metastatic urothelial carcinomas without trophoblastic histology and has been used to monitor therapy.",
    ],
    criteria: ["Component of syncytiotrophoblastic and cytotrophoblastic cells."],
    histology: ["Rarely indistinguishable from choriocarcinoma."],
    ihc: ["hCG positive in the trophoblastic component."],
    molecular: [],
    reporting: ["Report the trophoblastic component and percentage."],
    differential: [
      ["Choriocarcinoma", "Search for a conventional urothelial component or CIS."],
      ["Giant cell urothelial carcinoma", "Bizarre pleomorphic giant cells without trophoblastic features."],
    ],
    pitfalls: ["Distinguish trophoblastic giant cells from bizarre tumor giant cells and osteoclast-like cells."],
  },
  {
    id: "uro-lelc",
    organ: "urothelial",
    name: "Lymphoepithelioma-Like Urothelial Carcinoma",
    group: "Invasive urothelial",
    tag: "Rare; chemosensitive",
    site: "Invasive",
    clinical: [
      "Pure or predominant (>50%) LELC has been suggested (not by all) to have better overall survival than mixed tumors.",
      "Enriched for basal-squamous markers and PD-L1 expression; known chemosensitivity supports checkpoint inhibitor potential.",
    ],
    criteria: [
      "Sheets and clusters of undifferentiated cells with poorly defined cytoplasmic borders (syncytial appearance).",
      "Large pleomorphic nuclei with prominent nucleoli; dense lymphocyte and plasma cell infiltrate.",
    ],
    histology: ["Morphologically similar to nasopharyngeal lymphoepithelioma but not associated with EBV or HPV."],
    ihc: ["Cytokeratin and urothelial markers highlight the epithelial cells."],
    molecular: [],
    reporting: ["Report the percentage; pure versus mixed may matter."],
    differential: [
      ["High-grade lymphoma", "Cytokeratin and urothelial markers positive in LELC."],
      ["Metastatic nasopharyngeal carcinoma", "EBV status and clinical history."],
    ],
    pitfalls: ["The dense inflammatory infiltrate can obscure the tumor cells."],
  },
  {
    id: "uro-lipid",
    organ: "urothelial",
    name: "Lipid-Rich Urothelial Carcinoma",
    group: "Invasive urothelial",
    tag: "Rare; admixed with other patterns",
    site: "Invasive",
    clinical: ["Poor 5-year survival (42%) in the largest multi-institutional series."],
    criteria: ["Lipoblast-like cells with one or more cytoplasmic vacuoles indenting the nucleus."],
    histology: [
      "Lipid nature confirmed by electron microscopy and histochemical staining.",
      "Usually admixed with conventional carcinoma and other subtypes.",
    ],
    ihc: ["Epithelial markers frequently positive."],
    molecular: [],
    reporting: ["Report the percentage."],
    differential: [
      ["Liposarcoma", "Epithelial markers positive in carcinoma; associated conventional carcinoma."],
      ["Signet ring or plasmacytoid carcinoma", "Vacuoles are lipid, not mucin."],
    ],
    pitfalls: ["Recognition requires sampling the associated conventional carcinoma."],
  },
  {
    id: "uro-clearcell",
    organ: "urothelial",
    name: "Clear Cell (Glycogen-Rich) Urothelial Carcinoma",
    group: "Invasive urothelial",
    tag: "Rare",
    site: "Invasive",
    clinical: [
      "Not the same as clear cell adenocarcinoma, which is generally more aggressive (see Non-Urothelial).",
    ],
    criteria: ["Accumulation of glycogen within tumor cells producing a clear cell appearance."],
    histology: ["Urothelial architecture; often admixed with conventional carcinoma."],
    ihc: ["Profile similar to conventional carcinoma (GATA3, p63 positive); PAX8 negative."],
    molecular: [],
    reporting: ["Report the percentage."],
    differential: [
      ["Metastatic clear cell renal cell carcinoma", "Urothelial markers help; PAX8 positive in RCC."],
      ["Clear cell adenocarcinoma (Müllerian)", "PAX8+, napsin A+, urothelial markers negative."],
    ],
    pitfalls: ["Use a focused panel; clear cytoplasm alone is nonspecific."],
  },
  {
    id: "uro-giant",
    organ: "urothelial",
    name: "Giant Cell Urothelial Carcinoma",
    group: "Invasive urothelial",
    tag: "Very rare; highly aggressive",
    site: "Invasive; often with conventional carcinoma",
    clinical: ["Highly aggressive behavior."],
    criteria: [
      "Bizarre pleomorphic giant tumor cells (like pulmonary giant cell carcinoma).",
      "Distinguish from trophoblastic giant cells and osteoclast-like giant cells.",
    ],
    histology: ["Often accompanied by conventional urothelial carcinoma."],
    ihc: ["Epithelial and urothelial markers positive in at least some bizarre cells."],
    molecular: [],
    reporting: ["Report the percentage."],
    differential: [
      ["Trophoblastic differentiation", "hCG positive, syncytiotrophoblast."],
      ["Undifferentiated carcinoma with osteoclast-like giant cells", "Benign osteoclast-like cells, CD68 positive."],
    ],
    pitfalls: ["Epithelial marker positivity may be focal."],
  },
  {
    id: "uro-poorly",
    organ: "urothelial",
    name: "Poorly Differentiated Urothelial Carcinoma",
    group: "Invasive urothelial",
    tag: "Including osteoclast-like giant cells",
    site: "Invasive",
    clinical: ["Behavior appears aggressive; data are scant."],
    criteria: [
      "Carcinoma lacking morphologic features that point to urothelial origin; IHC is needed to establish epithelial differentiation.",
      "Undifferentiated carcinoma with osteoclast-like giant cells (resembles giant cell tumor of bone) is the best-described member.",
    ],
    histology: [
      "Mononuclear carcinoma cells (epithelial markers), host histiocytes, and multinucleated osteoclast-like giant cells (CD68 positive).",
      "A conventional urothelial component or CIS, when present, supports the diagnosis.",
    ],
    ihc: ["Epithelial markers confirm carcinoma; giant cells are histiocytic (CD68)."],
    molecular: [],
    reporting: ["Report as poorly differentiated carcinoma with percentage."],
    differential: [
      ["Metastatic carcinoma of other site", "History and imaging."],
      ["Lymphoma or sarcoma", "Epithelial marker positivity."],
    ],
    pitfalls: ["Neuroendocrine (small cell) carcinoma must be excluded; small cell components change management."],
  },
  /* ================= NON-UROTHELIAL ================= */
  {
    id: "squ-papilloma",
    organ: "non-urothelial",
    name: "Squamous Papilloma",
    group: "Squamous",
    tag: "Benign; not HPV-related",
    site: "Bladder and urethra",
    clinical: [
      "Elderly patients; age range 27 to 84 years (median 62); M:F 3:2.",
      "Asymptomatic, or gross hematuria, frequency, urgency, dysuria. Exophytic tan-white lesion that can look suspicious for malignancy at cystoscopy.",
      "Resolves with complete endoscopic resection; infrequent recurrence.",
    ],
    criteria: [
      "Essential: papillary growth with fibrovascular cores lined by squamous epithelium with no architectural or cytologic atypia.",
      "Desirable: negative for HPV.",
    ],
    histology: [
      "Papillary projections covered by benign, keratinizing squamous epithelium; Ki-67 limited to basal cells.",
    ],
    ihc: ["p63 positive; CK7 and CK20 negative; p53 wild-type."],
    molecular: ["Usually diploid with minimal p53 accumulation; EGFR protein expression reported."],
    reporting: ["State absence of invasion."],
    differential: [
      ["Verrucous carcinoma", "Broad, pushing invasive front and tongue-like downward projections."],
      ["Conventional squamous cell carcinoma", "Infiltrative nests, significant atypia, destructive invasion."],
    ],
    pitfalls: [
      "A papillary keratinizing lesion may look alarming endoscopically; diagnosis rests on bland epithelium and no invasion.",
    ],
  },
  {
    id: "squ-verrucous",
    organ: "non-urothelial",
    name: "Verrucous Carcinoma of the Bladder",
    group: "Squamous",
    tag: "Malignant; usually indolent",
    site: "Bladder; exophytic fungating, typically solitary",
    clinical: [
      "Most often with schistosomiasis in endemic areas; rare sporadic cases. More frequent in men, often fifth decade. HPV is not associated.",
      "Presents with hematuria, dysuria, frequency, or obstruction.",
      "Classically indolent with excellent prognosis; rarely locally aggressive, with extravesical extension or transformation to invasive SCC. Most cases are stage I.",
    ],
    criteria: [
      "Essential: warty mass grossly; verrucous or papillary growth, minimal nuclear and architectural atypia, rounded pushing deep borders.",
      "Requires examination of the entire lesion to exclude conventional invasive SCC.",
    ],
    histology: [
      "Large hyperkeratotic papillae with acanthosis and minimal atypia; rare mitoses.",
      "Broad, pushing front with tongue-like downward projections, unlike the small irregular nests with paradoxical maturation of conventional SCC.",
    ],
    ihc: ["Not diagnostic; focal EGFR and TGF-α expression and increased p53 reported."],
    molecular: ["Not clinically relevant."],
    reporting: ["Report that the entire lesion was examined and conventional SCC was excluded."],
    differential: [
      ["Squamous papilloma", "No broad pushing front."],
      ["Conventional squamous carcinoma", "Irregular infiltrative nests, marked atypia, destructive invasion."],
    ],
    pitfalls: [
      "A conventional invasive squamous carcinoma component can coexist; sample the whole lesion.",
    ],
  },
  {
    id: "squ-scc",
    organ: "non-urothelial",
    name: "Pure Squamous Cell Carcinoma of the Urothelial Tract",
    group: "Squamous",
    tag: "Malignant",
    site: "Bladder; solitary bulky lesions (mean 38 to 56 mm)",
    clinical: [
      "Second most common bladder cancer type but about 5% in high-income countries; 20.8% in sub-Saharan Africa, 33.7% in Sudan and Egypt, 17% in Yemen (schistosomiasis, mainly S. haematobium).",
      "Other causes: indwelling catheters >10 years, clean intermittent catheterization (possible), long-standing bladder stones, smoking, recurrent UTI, neurogenic bladder.",
      "Advanced stage at presentation; up to one quarter have metastasis. Worse outcome than conventional UC, but stage-matched cancer-specific survival is similar.",
      "Standard of care: radical cystectomy for muscle-invasive cases (neoadjuvant chemotherapy debated). Lower M:F ratio than UC.",
    ],
    criteria: [
      "Essential: lesion exclusively invasive squamous carcinoma with overt keratinization and/or intercellular bridges; exclusion of metastatic or invasive SCC from other organs.",
      "Grade by differentiation (keratinization) and nuclear pleomorphism; no generally accepted system.",
    ],
    histology: [
      "Rounded to irregular nests; poorly differentiated tumors grow as cords or single cells.",
      "Well differentiated: keratin, abundant eosinophilic cytoplasm, intercellular bridges; poorly differentiated: marked atypia, no keratin.",
      "Pitfall morphologies: bizarre giant cells, clear cell squamous.",
      "Schistosomiasis: eggs (some calcified), foreign body giant cells, lymphoplasmacytic infiltrate, many eosinophils; tumors tend to be better differentiated.",
      "Precursors and associations: squamous, glandular, or urothelial CIS; verrucous squamous hyperplasia; rarely extensive condylomas.",
    ],
    ihc: [
      "Rarely helpful: CK5, CK6, CK14, desmocollin-2, desmoglein-3, MAC387 positive; GATA3, FOXA1, uroplakin II, uroplakin III negative.",
    ],
    molecular: [
      "Metaplasia then dysplasia probably precedes carcinoma; chronic inflammation causes DNA damage.",
      "9p and CDKN2A loss, high-frequency TP53 mutations (distinct from UC), TERT promoter mutations; 17p and 18p losses in schistosomiasis-associated tumors.",
      "HPV plays little or no role; p16 must not be used as an HPV surrogate.",
      "Urine BTA TRAK and TERT promoter testing may be useful.",
    ],
    reporting: [
      "Prognostic indicators: TNM stage, age, surgical approach, tumor size, lymphovascular and perineural invasion, margins.",
      "Cytology: dysplastic squamous cells, anucleated squames, necrotic debris; cannot separate pure SCC from UC with squamous differentiation.",
    ],
    differential: [
      ["Urothelial carcinoma with squamous differentiation", "Conventional urothelial component or CIS present."],
      ["Metastatic or extending squamous carcinoma", "Exclude another primary (cervix, anus, lung)."],
      ["Verrucous carcinoma", "Pushing front and low-grade cytology."],
    ],
    pitfalls: [
      "A pure squamous diagnosis needs extensive sampling for a urothelial component.",
    ],
  },
  {
    id: "gl-villous",
    organ: "non-urothelial",
    name: "Villous Adenoma",
    group: "Glandular",
    tag: "Benign; may coexist with carcinoma",
    site: "Bladder and urachus most common; anywhere in the urinary tract",
    clinical: [
      "Mean age 62 years (range 23 to 94), slight male predominance; hematuria or irritative symptoms; mucusuria rare.",
      "Etiology unknown; association with intestinal metaplasia in a subset; augmentation cystoplasty may be a risk factor.",
      "Excellent prognosis for pure villous adenoma after complete excision; a subset are precursors that progress to adenocarcinoma.",
    ],
    criteria: [
      "Histologically identical to colorectal counterpart: villoglandular fronds lined by pseudostratified columnar epithelium; tubular and tubulovillous patterns also exist.",
      "Essential: classic features and no invasion in a pure villous adenoma; the whole lesion must be examined.",
    ],
    histology: [
      "Most show low-grade dysplasia; high-grade dysplasia, CIS, and invasive adenocarcinoma occur (invasion in as many as 35% of cases).",
      "Adjacent urothelium often shows cystitis glandularis and intestinal or squamous metaplasia.",
      "Cystoscopy: indistinguishable from a papillary urothelial neoplasm.",
    ],
    ihc: [
      "Enteric phenotype: CK20 and CDX2 positive. GATA3, PSA, and PAP negative; P501S and PSMA may be expressed.",
    ],
    molecular: ["APC, PRKDC, ROS1, ATM, and KMT2D mutations described in a subset."],
    reporting: ["Examine the entire lesion to exclude invasion and an associated malignant component."],
    differential: [
      ["Primary enteric-type adenocarcinoma", "Destructive invasion, desmoplasia, high-grade areas, necrosis."],
      ["Urothelial carcinoma with glandular differentiation", "Identify a conventional urothelial component."],
      ["Metastatic colorectal adenocarcinoma", "Correlate clinically and radiologically."],
    ],
    pitfalls: [
      "Do not diagnose pure villous adenoma on a limited biopsy; invasive adenocarcinoma is found in up to 35%.",
    ],
  },
  {
    id: "gl-adeno",
    organ: "non-urothelial",
    name: "Urinary Tract Adenocarcinoma, NOS and Subtypes",
    group: "Glandular",
    tag: "Malignant",
    site: "Bladder, renal pelvis, ureter, urethra",
    clinical: [
      "0.5% to 2% of bladder tumors and 0.7% of upper tract tumors (high-income countries); about 10% in schistosomiasis-endemic regions. Peak seventh decade; M:F about 2 to 3:1.",
      "Hematuria in about 90%; irritative symptoms; mucusuria uncommon.",
      "Risk factors: bladder exstrophy (4.1% to 7.1%), augmentation, chronic irritation, obstruction, non-functional bladder, schistosomiasis, pelvic lipomatosis; urethral: stricture, diverticula, infection, arsenic.",
      "Poor prognosis because of advanced stage (pT2 or T3). Bladder disease-specific survival at 2, 5, and 10 years: 62%, 47%, 40%. Signet ring is worst; female sex and urachal location are favorable.",
      "Urethral: about 60% are stage IV at presentation; distal tumors 67% 5-year survival versus 21% for proximal.",
    ],
    criteria: [
      "Essential: malignant tumor arising from urothelium with an exclusively glandular phenotype.",
      "Desirable: no urothelial carcinoma or CIS; transition to surface glandular change (urethritis cystica et glandularis, adenoma, AIS); exclusion of adjacent primaries; mucin stains (PAS, Alcian blue).",
    ],
    histology: [
      "Enteric: intestinal-type glands with pseudostratified columnar cells, villoglandular structures, mucin-filled microcysts, necrosis.",
      "Mucinous: extracellular mucin >50% of the tumor dissecting stroma; single cells or clusters floating in mucin.",
      "Signet ring: diffusely infiltrative cells with intracytoplasmic mucin displacing the nucleus; may produce linitis plastica.",
      "NOS: non-descriptive glandular growth. Mixed: more than one pattern. Occasionally hepatoid morphology.",
      "Adenocarcinoma in situ: papillary, glandular, cribriform, or flat with prominent atypia and frequent mitoses; associated with small cell and micropapillary patterns. Mixed lesions are interpreted as UC with glandular differentiation.",
      "Grading by differentiation and nuclear pleomorphism (no accepted system).",
    ],
    ihc: [
      "Resembles colon: CK20, villin, CDX2 positive; CK7 invariably positive. GATA3 may be positive in a subset, especially signet ring.",
      "Nuclear β-catenin is less frequent than in colorectal metastases.",
    ],
    molecular: [
      "Overlaps substantially with colorectal adenocarcinoma: TP53 (enteric), KRAS (mucinous; 11.5% overall, absent in UC with glandular differentiation), PIK3CA, CTNNB1, APC, FBXW7, ARID1A, BRAF, SMAD4.",
      "TERT promoter mutation in 17% to 28.5% (versus 60% to 80% in UC). No EGFR mutations or ALK rearrangements.",
      "Low tumor mutation burden; usually intact mismatch repair; lacks PD-L1.",
      "Possible origin from intestinal metaplasia (disputed) or divergent differentiation of UC.",
    ],
    reporting: ["Document the exclusion of an adjacent or distant primary (prostate, colorectum, gynecologic tract)."],
    differential: [
      ["Metastatic colorectal adenocarcinoma", "More common; clinical and radiologic correlation plus focused panel."],
      ["Urothelial carcinoma with glandular differentiation", "Search for conventional UC or CIS."],
      ["Urachal adenocarcinoma", "Dome or anterior wall epicenter, urachal remnant."],
    ],
    pitfalls: [
      "Glandular phenotype alone does not establish a primary urinary tract origin.",
      "Not recommended terms: columnar carcinoma, mucin-producing urothelial-type adenocarcinoma.",
    ],
  },
  {
    id: "gl-urachal",
    organ: "non-urothelial",
    name: "Urachal Carcinoma",
    group: "Glandular",
    tag: "Malignant; diagnosis of exclusion",
    site: "Bladder dome (rarely anterior wall or midline supravesical)",
    clinical: [
      "Rare (<1 per million person-years); fifth or sixth decade; M:F 1.2 to 1.4:1. Hematuria most common; CT often shows calcifications (especially mucinous).",
      "Staging: Sheldon (most used), Mayo, Ontario; TNM is not designed for tumors with extravesical epicenter.",
      "5-year survival about 50% (better than stage-matched bladder adenocarcinoma or UC). Adverse: Sheldon ≥IIIB, Mayo ≥II, positive margins, nodal or distant metastasis. Metastases: bone, lung, liver, non-regional nodes, peritoneum.",
      "Cystic tumors have a more favorable prognosis and a risk of pseudomyxoma peritonei. Advanced disease: colorectal-type chemotherapy regimens appear advantageous.",
    ],
    criteria: [
      "Essential: carcinoma arising from urachal remnants.",
      "Desirable: bladder dome or anterior wall or midline supravesical to the umbilicus; sharp demarcation from surface urothelium or an epicenter away from the surface; metastasis from other sites excluded.",
    ],
    histology: [
      "Most are non-cystic adenocarcinomas: enteric (identical to colorectal), mucinous, signet ring (permeative growth), NOS, mixed.",
      "Cystic spectrum: benign mucinous cystadenoma (single layer, no atypia), low malignant potential (mild proliferation, mild to moderate atypia), intraepithelial carcinoma, mucinous cystadenocarcinoma (microinvasive <2 mm and <5% of tumor, or frankly invasive).",
      "Rare urothelial, squamous, and neuroendocrine (small or large cell) carcinomas; residual urachal remnants may be present.",
    ],
    ihc: [
      "Non-cystic: CDX2 and CK20 usually positive; about 50% CK7; CD15 and CEA usually positive; GATA3 negative.",
      "Nuclear β-catenin, AMACR, and PTEN loss are rare.",
    ],
    molecular: [
      "Between UC and colorectal adenocarcinoma, closer to colorectal: TP53 enriched; MAPK and PI3K activation (KRAS more than NRAS, PIK3CA, BRAF, NF1).",
      "TERT promoter mutations very rare; MSI, MMR deficiency, and POLE less frequent. No routine predictive markers.",
    ],
    reporting: ["Document the epicenter and relationship to urachal remnants and surface urothelium."],
    differential: [
      ["Non-urachal bladder adenocarcinoma", "Not dome-based, no sharp demarcation, no remnant."],
      ["Metastatic colorectal adenocarcinoma", "Exclude another primary."],
      ["Urothelial carcinoma with glandular differentiation", "Urothelial component or CIS."],
    ],
    pitfalls: ["Diagnosis of exclusion; do not assign by phenotype alone. Urine cytology has limited value."],
  },
  {
    id: "gl-diverticular",
    organ: "non-urothelial",
    name: "Diverticular Carcinoma",
    group: "Glandular",
    tag: "Malignant; any type may occur",
    site: "Bladder diverticulum (lateral walls near ureteric orifices, dome)",
    clinical: [
      "Rare: <1% of bladder tumors (range 0.8% to 10.8%); sixth decade; mostly men.",
      "Risk is increased by urinary stasis. A diverticulum raises bladder cancer risk, and tumors are more often found within the diverticulum. Tumors can be single or multiple and very large.",
      "A narrow or concealed orifice limits cystoscopy and cytology sensitivity; imaging helps.",
      "Upstaging from TUR to cystectomy is common; prognostic significance of stage is debated.",
      "Not recommended term: intradiverticular carcinoma.",
    ],
    criteria: [
      "Essential: carcinoma arising from or mainly in a diverticulum; the morphologic criteria of non-diverticular carcinomas apply.",
      "Diverticula lack detrusor muscle but often have a hypertrophic muscularis mucosae.",
    ],
    histology: ["Most common type is urothelial carcinoma; other types seem more frequent than in the main bladder."],
    ihc: [],
    molecular: ["No specific molecular pathology described."],
    reporting: ["State the absence of a true detrusor layer; pT2 cannot be assigned. TNM is otherwise used."],
    differential: [
      ["Non-diverticular bladder carcinoma", "Establish that the tumor arises in a diverticulum."],
      ["Muscularis propria invasion", "Hypertrophic muscularis mucosae can mimic detrusor."],
    ],
    pitfalls: ["Do not assign pT2 on the basis of invasion into a nonexistent muscularis propria layer."],
  },
  {
    id: "gl-littre",
    organ: "non-urothelial",
    name: "Littré Gland Adenocarcinoma",
    group: "Gland origin / Müllerian",
    tag: "Extremely rare",
    site: "Penile urethral glands",
    clinical: [
      "Age 30 to 66 years. Bloody or mucous urethral discharge, hematospermia, hematuria, palpable mass; distal tumors with mucous secretion may be detected early.",
      "Prognosis related to stage; no recurrences or distant metastases documented after complete resection. AJCC/UICC 8th edition TNM applies.",
      "Not recommended term: urethral accessory gland adenocarcinoma.",
    ],
    criteria: [
      "Essential: diagnosis of exclusion with clinical and radiologic correlation; normal urethral surface epithelium.",
      "Desirable: dysplasia or in situ change in the remaining Littré gland.",
    ],
    histology: [
      "Papillary or tubulopapillary adenocarcinoma; columnar cells with voluminous cytoplasm and mucinous vacuoles; large oval nuclei without marked pleomorphism.",
      "Gross: ranges from flat mucosa to friable hemorrhagic masses or deep ulceration of the penile shaft.",
    ],
    ihc: ["Very limited data: CK7 positive, PSA negative."],
    molecular: [],
    reporting: ["State the relationship to the penile urethral glands."],
    differential: [
      ["Urothelial carcinoma with extensive glandular differentiation", "Urothelial component."],
      ["Bladder or prostatic adenocarcinoma extending into the urethra", "Primary site elsewhere."],
      ["Metastatic colonic adenocarcinoma", "Enteric markers and history."],
    ],
    pitfalls: ["Confirm the relationship to the penile urethral glands and exclude a more common primary."],
  },
  {
    id: "gl-skene",
    organ: "non-urothelial",
    name: "Skene Gland Adenocarcinoma",
    group: "Gland origin / Müllerian",
    tag: "Extremely rare",
    site: "Female periurethral (Skene) glands; distal urethra",
    clinical: [
      "Women, mostly postmenopausal (age 46 to 91). Gross hematuria, urgency, or asymptomatic; serum PSA may be elevated and can be used for follow-up after resection.",
      "Flat to polypoid, 10 to 35 mm; anterior vaginal wall or bladder neck mass possible. One case with inguinal node metastasis; PTEN mutation and LOH in one case.",
    ],
    criteria: [
      "Essential: acinar to cribriform architecture, usually columnar epithelium; morphology almost identical to prostatic acinar adenocarcinoma.",
      "Desirable: positive prostatic markers (PSA, NKX3-1).",
    ],
    histology: [
      "Tubular or cribriform (with pseudostratification); solid areas, single-file pattern, even intestinal-like morphology.",
    ],
    ihc: ["PSA, PAP, NKX3-1, AMACR, P501S positive."],
    molecular: [],
    reporting: ["Correlate with tumor location and clinical and radiologic findings. AJCC/UICC 8th edition TNM applies."],
    differential: [
      ["Prostatic adenocarcinoma (metastatic or extending)", "Primary site."],
      ["Other urethral adenocarcinomas", "Different phenotype."],
      ["Urothelial carcinoma with glandular differentiation", "Urothelial component."],
    ],
    pitfalls: ["A prostatic immunophenotype is expected and does not prove a prostate primary."],
  },
  {
    id: "gl-cowper",
    organ: "non-urothelial",
    name: "Cowper Gland Adenocarcinoma",
    group: "Gland origin / Müllerian",
    tag: "Extremely rare; adenoid cystic-like",
    site: "Bulbomembranous periurethral glands",
    clinical: [
      "Men in the fifth to seventh decade. Perianal or perirectal pain, urinary retention, hard fixed infraprostatic mass.",
      "Most are advanced at presentation and destroy the gland; metastases to lung and liver reported.",
      "Not recommended terms: adenoid cystic carcinoma of the Cowper gland.",
    ],
    criteria: [
      "Essential: adenoid cystic carcinoma morphology; relationship to Cowper glands confirmed clinically and radiologically; negative prostatic markers.",
      "Desirable: MYB::NFIB fusion.",
    ],
    histology: [
      "Cribriform, trabecular, and solid patterns; deceptively bland dark nuclei forming gland-like spaces (rarely true tubules) with mucoid material.",
      "Perineural spread frequent. Gross: firm lobulated whitish-tan to yellow mass.",
    ],
    ihc: ["CK7 and HMWCK positive; PSA, PAP, CEA, S100, SMA negative."],
    molecular: ["MYB::NFIB fusion (also in adenoid cystic carcinoma of salivary gland and breast)."],
    reporting: ["Prostatic markers should be negative."],
    differential: [
      ["Urothelial carcinoma with extensive glandular differentiation", "Urothelial component."],
      ["Prostatic ductal adenocarcinoma", "PSA and NKX3-1 positive."],
      ["Basal cell carcinoma of the prostate", "Basaloid nests in prostate."],
    ],
    pitfalls: ["Do not assign Cowper gland origin on morphology alone."],
  },
  {
    id: "gl-clearcell",
    organ: "non-urothelial",
    name: "Clear Cell Adenocarcinoma of the Urinary Tract",
    group: "Gland origin / Müllerian",
    tag: "Müllerian-type; stage-driven",
    site: "Mostly urethra; also bladder; often with Müllerianosis",
    clinical: [
      "About 250 reported cases; female predominance (M:F 1:4.6), age 8 to 93. Hematuria or urinary symptoms; often advanced stage with nodal and distant metastases.",
      "5-year survival about 40%, but the course is stage-driven (stage-matched bladder tumors did not differ from UC). Prostatic locations do poorly; low-stage exophytic tumors do well.",
      "Histogenesis debated: urothelial, Müllerian precursors, or mesonephric remnants; may arise from Müllerian duct cyst, urethral diverticulum, prostatic utricle, or endometriosis.",
      "Not recommended terms: mesonephric carcinoma, mesonephroma. Acceptable: Müllerian-type tumor, clear cell type.",
    ],
    criteria: [
      "Essential: combination of solid, tubulocystic, and papillary growth; hobnail cells with eosinophilic or clear cytoplasm.",
      "Desirable: PAX8 positive and urothelial markers negative.",
    ],
    histology: [
      "Hyalinized papillary cores and myxoid stroma; flat, cuboidal, and hobnail cells; moderate to severe atypia; variable mitoses and necrosis (mean size 40 mm).",
      "Some are deceptively bland and resemble nephrogenic adenoma. An associated urothelial component or endometriosis may be present.",
    ],
    ihc: [
      "CK7, CA125, PAX8, AMACR, HNF1β, napsin A, and p53 positive; CK20 variable.",
      "Negative for GATA3, p63, 34βE12, PSA, ER, PR, and WT1.",
    ],
    molecular: [
      "PIK3CA variants in 3 of 4 cases (2 with KRAS); in another case ANKRD28::FNDC3B candidate fusion, SMAD4 and ARID2 loss.",
    ],
    reporting: ["Assess invasion (especially muscularis propria), grade, mitoses, and p53. Staging follows urothelial urethral or bladder systems."],
    differential: [
      ["Nephrogenic adenoma", "Favor carcinoma if mitoses, muscularis propria invasion, hyperchromasia, and aberrant p53."],
      ["Clear cell urothelial carcinoma", "PAX8 positive and urothelial markers negative favors clear cell adenocarcinoma."],
      ["Metastatic Müllerian clear cell carcinoma", "Clinical history and imaging."],
    ],
    pitfalls: ["Do not rely on clear cytoplasm or PAX8 alone."],
  },
  {
    id: "gl-endometrioid",
    organ: "non-urothelial",
    name: "Endometrioid Carcinoma of the Urinary Tract",
    group: "Gland origin / Müllerian",
    tag: "Exceptionally rare",
    site: "Bladder (posterior wall or trigone) and ureter, with endometriosis",
    clinical: [
      "Middle-aged and elderly women with endometriosis or Müllerianosis (malignancy in up to 1% of endometriosis; bladder involved in <1% of extraovarian endometriosis).",
      "Intermittent painless hematuria, frequency, menstrual-related micturition pain; ureteral cases: pelvic pain, cystitis, hydronephrosis.",
      "Unopposed estrogen replacement is a possible risk factor. Arises deep in the muscularis propria near serosa, so stage is T2 to T3; prognosis follows pathologic stage.",
    ],
    criteria: [
      "Essential: infiltrating malignant glands with endometrioid differentiation; endometriosis on histology or in history.",
      "Desirable: benign urothelial lining over most of the luminal surface; continuum between malignant glands and benign endometriosis.",
    ],
    histology: [
      "Back-to-back glands lined by large columnar cells with eosinophilic granular cytoplasm, vesicular nuclei, prominent nucleoli; graded low to high.",
      "Clear cell change, squamous nests, basaloid differentiation, or hobnail cells may occur.",
    ],
    ihc: ["ER and PR strongly positive; CK7, CAM5.2, and EMA positive; CA125, PAX8, PAX2 variable."],
    molecular: [],
    reporting: ["Exclude a uterine or other pelvic primary (urine cytology is not useful)."],
    differential: [
      ["Urothelial carcinoma with glandular differentiation", "Typical UC and intestinal metaplasia not expected."],
      ["Urachal adenocarcinoma", "Not characteristically dome-centered."],
      ["Metastatic endometrioid carcinoma", "Extravesical primary."],
    ],
    pitfalls: ["Correlate with gynecologic history and look for a transition from endometriosis to carcinoma."],
  },
];

/* ------------------------------------------------------------------ */
/* WHO 5th edition additions                                            */
/* ------------------------------------------------------------------ */

export const whoUpdates = [
  "Histology remains the gold standard for classification; molecular classification is informative but not yet routine.",
  "Three-tier papillary grading is retained (PUNLMP, low grade, high grade) and reflects the two molecular pathways (FGFR3/TERT low-grade; TP53/RB1 high-grade).",
  "Grade heterogeneity (up to one third of non-invasive papillary carcinomas): high grade if the high-grade component is ≥5%; otherwise 'low grade with <5% high-grade component'.",
  "Papillary urothelial hyperplasia and UPUMP are no longer a unique entity (early low-grade papillary carcinoma or an extension of it).",
  "Dysplasia is retained as a term but discussed under CIS; it is not a synonym of intraepithelial neoplasia.",
  "Inverted growth: inverted papilloma is reserved for almost exclusively inverted lesions; inverted PUNLMP and inverted low- and high-grade carcinoma are described within the exophytic entities.",
  "'Variant' is replaced by 'subtype' (variant now denotes genomic alterations in the WHO series). Subtypes and divergent differentiation are all high grade.",
  "The Paris System (TPS) is adopted for urine cytology; VI-RADS (mpMRI) is noted as a staging adjunct to TURBT.",
  "No separate chapters for upper tract or urethral urothelial tumors; the bladder descriptions apply.",
];

export const tpsPoints = [
  "TPS prioritizes high-grade urothelial carcinoma (HGUC); low-grade neoplasms (papilloma, PUNLMP, low-grade carcinoma) form one category because cytology cannot detect them reliably.",
  "HGUC: cellular specimen; N:C ratio >0.7 (or ≥0.7 with ≥5 to 10 well-preserved cells), hyperchromasia, coarse clumpy chromatin, irregular contours.",
  "Cytology of HGUC is indistinguishable from CIS (staging is not possible).",
  "Pitfalls: plasmacytoid and micropapillary carcinoma can have bland cells; squamous differentiation lowers N:C ratio; rare HGUC cells are hypochromatic.",
];

export const riskFactors = [
  "Tobacco: more than half of cases; aromatic amines form DNA adducts; GSTM1 and CYP1A1 polymorphisms modify risk.",
  "Occupational and environmental: benzidine dyes, aromatic amines, arsenic (drinking water); aluminum, auramine, magenta, rubber, painters.",
  "Drugs and radiation: cyclophosphamide, chlornaphazine, phenacetin (renal pelvis and ureter), pelvic radiation.",
  "Aristolochic acid: herbal medicines or contaminated grain; upper tract carcinoma (Taiwan, China, Balkans).",
  "Infection and irritation: S. haematobium (squamous and urothelial carcinoma), neurogenic bladder, long-term catheters, bladder exstrophy.",
  "Hereditary: Lynch syndrome (upper tract, especially MSH2), Costello syndrome (HRAS).",
  "Opium (raw or minimally processed) is carcinogenic to the bladder.",
];

export const consensusClasses = {
  head: ["Consensus class (muscle-invasive)", "Frequency", "Notes"],
  rows: [
    ["Luminal-papillary", "24%", "FGFR3 mutations most notable (33%)."],
    ["Luminal non-specified", "8%", ""],
    ["Luminal-unstable", "15%", "TP53 76%; most genomic alterations; worse survival."],
    ["Stroma-rich", "15%", ""],
    ["Basal-squamous", "35%", "TP53 61%; worse survival; squamous morphology."],
    ["Neuroendocrine-like", "3%", "TP53 100%; worse survival."],
  ],
};

export const consensusNotes = [
  "Luminal tumors express CK20, uroplakins, FGFR3, FOXA1, GATA3, PPARG; basal-squamous tumors express CK5, CK6, CK14, CD44, desmocollins, and desmogleins.",
  "APOBEC signatures, higher mutation burden, and neoantigen load correlated with better 5-year survival (TCGA).",
  "Predictive use: FGFR3 (anti-FGFR therapy), ERCC2 and DNA repair genes (cisplatin), PD-L1, TMB, and MSI/MMR (checkpoint inhibitors).",
];

export const whoStagingExtra = [
  "Hyperplastic muscularis mucosae can be mistaken for muscularis propria; use bundle number and orientation, relationship to urothelium, and the lamina propria vascular plexus. The muscularis propria is superficial at the trigone and ureteric insertions.",
  "pT2a versus pT2b (depth into muscularis propria) has prognostic value; the irregular outer boundary affects pT2b versus pT3a; pT3b relies largely on gross assessment.",
  "Prostatic stromal invasion is pT4a only if contiguous with transmural bladder invasion; otherwise it is a separate focus from the prostatic urethra.",
  "Document the number of nodes resected, number positive, and extracapsular extension; lymphovascular invasion without nodal metastasis predicts worse outcome.",
  "Upper tract and urethral tumors use site-specific TNM systems.",
];
