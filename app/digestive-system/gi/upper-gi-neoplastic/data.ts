export type OrganId = "esophagus" | "stomach" | "small-intestine";
export type Group = "Benign / Precursor" | "Malignant";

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
  figs?: string[];
};

export const organs: {
  id: OrganId;
  n: number;
  label: string;
  short: string;
  sub: string;
}[] = [
  {
    id: "esophagus",
    n: 1,
    label: "Esophagus",
    short: "Esophagus",
    sub: "Squamous and Barrett pathways, adenocarcinoma, SCC",
  },
  {
    id: "stomach",
    n: 2,
    label: "Stomach",
    short: "Stomach",
    sub: "Polyps, adenomas, dysplasia, gastric carcinoma",
  },
  {
    id: "small-intestine",
    n: 3,
    label: "Small Intestine",
    short: "Small Intestine",
    sub: "Duodenum, ampulla, jejunum and ileum",
  },
];

/* ------------------------------------------------------------------ */
/* At a glance                                                          */
/* ------------------------------------------------------------------ */

export const glance: Record<OrganId, { points: string[] }> = {
  esophagus: {
    points: [
      "Two pathways: squamous (metaplasia → dysplasia → SCC) and glandular (GERD → Barrett → dysplasia → adenocarcinoma).",
      "Squamous dysplasia needs BOTH cytologic and architectural atypia; WHO uses two tiers (low-grade vs high-grade).",
      "Barrett dysplasia: negative / indefinite / low-grade / high-grade. Aberrant p53 supports dysplasia, but it does not grade.",
      "Adenocarcinoma vs SCC in poorly differentiated tumors: CK7/CDX2 vs p40/p63/CK5/6.",
      "pT1a = intramucosal (including between duplicated muscularis mucosae). Beware duplicated muscularis mucosae.",
      "Advanced adenocarcinoma: HER2, MMR/MSI, PD-L1 CPS, claudin-18.2.",
      "US Barrett needs both endoscopic extent (≥1 cm above the gastric folds) and goblet cells. Low-grade dysplasia is now managed like high-grade (ablation); expert confirmation of any dysplasia.",
    ],
  },
  stomach: {
    points: [
      "Cancerization field: chronic gastritis → atrophy → intestinal metaplasia → dysplasia → carcinoma. H. pylori is the main driver.",
      "Incomplete (colonic-type) intestinal metaplasia and OLGA/OLGIM stages III–IV = higher risk.",
      "Polyps: fundic gland (oxyntic), hyperplastic (foveolar; watch polyps >10 mm), adenomas (pyloric gland, oxyntic gland).",
      "Dysplasia: no stromal invasion. Lamina propria invasion = intramucosal carcinoma (pT1a). Forceps biopsy underestimates grade.",
      "Adenocarcinoma subtypes: tubular, papillary, poorly cohesive, mucinous, mixed, plus rare types. Grading applies to tubular and papillary only.",
      "Test HER2, claudin-18.2, MMR/MSI, PD-L1 CPS, and EBER when clinically indicated. Gastric cancer is in the Lynch spectrum.",
      "Adenomatous polyps: separate intestinal, foveolar, pyloric gland, and oxyntic gland types by surface change, deep glands, and cytoplasm (stepwise).",
      "Type 1 gastric NET arises in AMAG: always examine the background flat mucosa.",
    ],
  },
  "small-intestine": {
    points: [
      "Location decides the diagnosis: non-ampullary duodenum vs ampullary surface vs intra-ampullary channel (IAPN) vs jejunum/ileum.",
      "Adenomas: risk rises with size (≥20 mm), villous architecture, and high-grade dysplasia.",
      "Ampullary and IAPN: invasive carcinoma hides deep (about 75% of resected IAPNs). Biopsies miss it.",
      "Duodenal/ampullary cancers: tubular, mixed intestinal and pancreatobiliary/gastric phenotypes are common.",
      "MMR protein IHC (or MSI) for every small bowel and ampullary adenocarcinoma.",
      "Peutz–Jeghers polyp: arborizing smooth muscle; epithelial misplacement can mimic invasion.",
    ],
  },
};

export const rulesHeader = ["Topic", "Esophagus", "Stomach", "Small intestine"];
export const rules: string[][] = [
  [
    "High-grade dysplasia stage",
    "Tis",
    "pTis",
    "pTis (adenoma with HGD; if invasive carcinoma is present, stage the invasive part)",
  ],
  [
    "Earliest invasion",
    "Adenocarcinoma: pT1a = lamina propria / muscularis mucosae. Low-risk pT1b: <500 µm, no LVI, not poorly differentiated. SCC: deep submucosal invasion >200 µm needs surgery.",
    "Lamina propria invasion = intramucosal carcinoma (pT1a). Early gastric carcinoma = mucosa or submucosa.",
    "Ampulla: even a tiny invasive focus may be T2–T3, so report invasive tumor size.",
  ],
  [
    "Where is the tumor center?",
    "EGJ tumor with epicenter ≤20 mm into the proximal stomach = esophageal staging. >20 mm = gastric staging.",
    "Same rule. Tumors that do not cross the EGJ are gastric.",
    "Ampullary vs duodenal vs pancreatic vs bile duct: decided by the epicenter and careful gross dissection.",
  ],
  [
    "Pseudo-invasion trap",
    "Duplicated muscularis mucosae. High-grade squamous dysplasia extending along submucosal gland ducts.",
    "Prolapse-type glandular misplacement in oxyntic gland adenoma.",
    "Epithelial misplacement in Peutz–Jeghers polyps (can reach the serosa).",
  ],
  [
    "Biomarkers",
    "HER2 (IHC, ISH if 2+), MMR/MSI, PD-L1 CPS, CLDN18.2 (>75%). SWI/SNF IHC in undifferentiated carcinoma.",
    "HER2, CLDN18.2 (≥75% moderate–strong), MMR/MSI, PD-L1 CPS, EBER ISH. SWI/SNF IHC in undifferentiated carcinoma.",
    "MMR IHC or MSI (always). HER2 and broader profiling in advanced disease.",
  ],
  [
    "Specimen handling",
    "Score regression in the primary tumor bed only. Sample the entire bed before calling ypT0.",
    "Peritoneal cytology and longitudinal margin frozen section (if clearance <40 mm) for poorly cohesive carcinoma.",
    "Retrieve at least 8 lymph nodes (cutoff associated with better survival).",
  ],
];

/* ------------------------------------------------------------------ */
/* Organ-level panels                                                   */
/* ------------------------------------------------------------------ */

export const esophagusKey: { title: string; text: string }[] = [
  {
    title: "Squamous dysplasia",
    text: "Cytologic AND architectural atypia. High-grade: more than half of the epithelium, or severe atypia at any thickness.",
  },
  {
    title: "Barrett dysplasia",
    text: "Arises in metaplastic columnar epithelium. Look for abrupt transition, loss of surface maturation, and gland crowding.",
  },
  {
    title: "Epidermoid metaplasia",
    text: "Hyperplasia without atypia, prominent granular layer, compact hyperorthokeratosis. New WHO entity.",
  },
  {
    title: "Paris classification",
    text: "0-I polypoid (Ip, Is); 0-II flat (IIa elevated, IIb flat, IIc depressed); 0-III excavated. 0-IIc and 0-III raise concern for deep invasion.",
  },
];

export const esophagusAncillary: [string, string][] = [
  ["Barrett dysplasia", "p53 IHC supports dysplasia (overexpression or null); interpret with morphology"],
  ["Squamous dysplasia", "Aberrant p53 may support the diagnosis"],
  ["Squamous differentiation", "p40, p63, CK5/6"],
  ["Adenocarcinoma", "CK7+, CK19+, CDX2+, CK20 usually negative; PAS-D / Alcian blue / mucicarmine for mucin"],
  ["Neuroendocrine", "Synaptophysin, chromogranin A, INSM1"],
  ["SWI/SNF-deficient", "ARID1A, BRG1, BRM, INI1"],
  ["Advanced adenocarcinoma", "HER2, MMR/MSI, PD-L1 CPS, CLDN18.2"],
];

export const esophagusCompare = {
  head: ["Feature", "Squamous dysplasia", "Barrett dysplasia", "Invasive carcinoma"],
  rows: [
    ["Epithelium", "Squamous", "Metaplastic columnar", "Squamous or glandular"],
    ["Diagnostic basis", "Cytologic + architectural atypia", "Unequivocal glandular neoplasia", "Invasion"],
    ["Key pitfall", "Reactive atypia", "Inflammation-related atypia", "Duplicated muscularis mucosae; tangential cuts"],
    ["Stage", "Tis (high-grade)", "Tis (high-grade)", "pT per depth of invasion"],
  ],
};

export const esophagusChecklist = [
  "Level in the esophagus, tumor epicenter, relation to the EGJ, and Barrett mucosa.",
  "Precursors: state the lineage (squamous vs glandular) and grade; separate dysplasia from reactive change.",
  "Endoscopic resections: depth of invasion (µm from the muscularis mucosae), LVI, differentiation, margins.",
  "Adenocarcinoma: pattern, two-tier grade, HER2/MMR/PD-L1/CLDN18.2 when indicated.",
  "After neoadjuvant therapy: sample the entire tumor bed before ypT0; use a stated regression system (Mandard, Becker, CAP, or JES); report circumferential margin distance.",
  "Poorly differentiated carcinoma: focused panel for squamous, glandular, neuroendocrine, and SWI/SNF.",
];

export const stomachField = [
  "Correa cascade: chronic gastritis → atrophy → intestinal metaplasia → dysplasia → adenocarcinoma.",
  "Atrophy = loss of native glands. Non-metaplastic (fibrosis) or metaplastic (pseudopyloric or intestinal metaplasia).",
  "Pseudopyloric metaplasia: oxyntic antralization; clear cells, TFF2+; linked to pyloric gland adenoma.",
  "Intestinal metaplasia: complete (small-intestinal type) vs incomplete (colonic type, MUC2+, sulfomucin). Incomplete type = higher cancer risk.",
  "OLGA (atrophy) and OLGIM (intestinal metaplasia) stages III–IV = high risk. OLGIM is more reproducible.",
  "H. pylori: major driver of sporadic carcinoma. Autoimmune oxyntic atrophy: type I ECL-cell NETs; risk of carcinoma arises mainly with concurrent H. pylori.",
  "Atrophy persists after H. pylori eradication; risk stays above that of never-infected patients.",
];

export const stomachAncillary: [string, string][] = [
  ["Pyloric gland adenoma", "MUC6 diffuse; pepsinogen I / MIST1 partial; MUC5AC surface"],
  ["Oxyntic gland adenoma", "MUC6, pepsinogen I, H+/K+ ATPase, cyclin D1 (diffuse, strong)"],
  ["Squamous differentiation", "p40/p63, CK5/6, high-molecular-weight keratin"],
  ["EBV-associated carcinoma", "EBER in situ hybridization"],
  ["Gastric adenocarcinoma", "MMR proteins, p53, E-cadherin; HER2, CLDN18.2, PD-L1 CPS in advanced disease"],
  ["Undifferentiated carcinoma", "Pankeratin/EMA; SWI/SNF proteins; lineage markers to exclude mimics"],
];

export const stomachCompare = {
  head: ["Feature", "Gastric dysplasia", "Intramucosal adenocarcinoma", "Oxyntic gland adenoma"],
  rows: [
    ["Invasion", "Absent", "Into lamina propria", "Intramucosal; pushing or prolapse-type misplacement may occur"],
    ["Differentiation", "Intestinal or foveolar", "Glandular, invasive", "Chief-cell predominant; parietal and mucous neck cells variable"],
    ["Key clue", "Atypia without stromal invasion", "Irregular fused glands or discohesive cells in lamina propria", "Mild atypia, Ki-67 <5%, MUC6 / pepsinogen I+"],
  ],
};

export const stomachChecklist = [
  "Gastric site, lesion size and morphology, and relation to the EGJ.",
  "Dysplasia: grade, and state clearly whether lamina propria invasion is present. Forceps biopsy underestimates.",
  "Polyps: submit entire lesion when feasible, especially >10 mm or eroded.",
  "Oxyntic neoplasia: separate true submucosal invasion from prolapse-type misplacement.",
  "Adenocarcinoma: sample for mixed, poorly cohesive, lymphoid stroma, or sarcomatoid components.",
  "Report subtype, grade (tubular/papillary), depth, LVI, margins, nodes, and treatment response.",
  "Advanced disease: HER2, MMR/MSI, PD-L1 CPS, CLDN18.2 (and EBER when relevant).",
];

export const smallAncillary: [string, string][] = [
  ["Intestinal phenotype", "CDX2, MUC2 (CK7/CK20 coexpression is common)"],
  ["Gastric phenotype", "MUC5AC, MUC6"],
  ["Pancreatobiliary phenotype", "MUC1 (MUC1/MUC2/CDX2 help but are not specific)"],
  ["All adenocarcinomas", "MMR proteins (MLH1, PMS2, MSH2, MSH6) or MSI"],
  ["Squamous component", "p63, p40, squamous cytokeratins"],
  ["Undifferentiated / rhabdoid", "SMARCB1, SMARCA4, SMARCA2, ARID1A"],
];

export const smallSites = {
  head: ["Site", "Key distinction", "Implication"],
  rows: [
    ["Non-ampullary duodenum", "Ampulla not involved", "Non-ampullary adenoma or adenocarcinoma, by invasion"],
    ["Ampullary surface", "Duodenal-facing surface of the papilla", "Ampullary duodenal adenoma or adenocarcinoma"],
    ["Intra-ampullary channel", "Epicenter and bulk inside the channel", "IAPN and IAPN-associated carcinoma; ductal origin is separate"],
    ["Jejunum / ileum", "Establish the segment; exclude secondary involvement", "Jejunoileal adenoma or adenocarcinoma criteria"],
  ],
};

export const smallChecklist = [
  "Exact segment. For periampullary lesions: epicenter and relation to the ampullary channel, bile duct, pancreatic duct, pancreas, and duodenum.",
  "Ampullary resections: dissect to show the epicenter.",
  "Sample adenomatous/polypoid lesions in full depth (carcinoma hides deep).",
  "Strictures (especially Crohn disease): sample diffuse wall thickening even without a mass.",
  "Report subtype, grade, depth, LVI/PNI, budding, margins, and nodes (aim for ≥8).",
  "MMR IHC/MSI in all adenocarcinomas; broader profiling in advanced disease.",
];

/* ------------------------------------------------------------------ */
/* Entities                                                             */
/* ------------------------------------------------------------------ */

export const entities: Entity[] = [
  /* ============================ ESOPHAGUS ============================ */
  {
    id: "eso-papilloma",
    organ: "esophagus",
    name: "Squamous Papilloma",
    group: "Benign / Precursor",
    tag: "Benign",
    site: "Lower esophagus in the West; middle third more often in Asia.",
    clinical: [
      "Uncommon: 0.01–0.45% of endoscopies; median age ~50 years.",
      "Usually asymptomatic; small white wart-like lesion (median ~3 mm) with vessels crossing the surface.",
      "Chronic irritation implicated: reflux, alcohol, smoking, stents, dilation, sclerotherapy.",
      "Papillomatosis (multiple lesions): rare; linked to focal dermal hypoplasia (Goltz).",
    ],
    criteria: [
      "Papillary proliferation of benign squamous epithelium.",
      "Fibrovascular cores.",
      "No cytologic atypia.",
    ],
    histology: [
      "Papillary squamous fronds on lamina propria cores.",
      "Scattered vacuolated, koilocyte-like cells.",
      "No atypical nuclei, no viral inclusions.",
      "Usually exophytic; may be endophytic or spiked.",
    ],
    ihc: [],
    molecular: [
      "HPV is not a usual factor in recent data.",
      "HRAS/KRAS mutations in about two thirds in one study.",
    ],
    staging: [
      "Does not recur after resection.",
      "Carcinoma rarely reported with papilloma/papillomatosis.",
      "Dysplasia rarely arises in papillomatosis; look for atypia.",
    ],
    differential: [
      ["Squamous dysplasia / SCC", "Unequivocal cytologic and architectural atypia, or invasion."],
      ["Verrucous SCC", "Broad bulbous pushing invasion and deep keratinization."],
    ],
    pitfalls: ["Any true atypia: reconsider dysplasia or carcinoma."],
  },
  {
    id: "eso-epidermoid",
    organ: "esophagus",
    name: "Epidermoid Metaplasia",
    group: "Benign / Precursor",
    tag: "Premalignant (new WHO entity)",
    site: "Anywhere; about half in the lower third.",
    clinical: [
      "Found in 0.18% of routine esophageal specimens.",
      "Mean age: seventh decade; no sex predilection.",
      "About half present with dysphagia; others incidental on follow-up (Barrett, GERD, SCC).",
      "Associated: smoking, alcohol, GERD, rarely lichen planus.",
      "Endoscopy: sharply demarcated white patches, cobblestone look.",
    ],
    criteria: [
      "Epithelial hyperplasia without atypia.",
      "Prominent granular cell layer.",
      "Superficial compact hyperorthokeratosis.",
    ],
    histology: [
      "Sharp demarcation from normal squamous mucosa.",
      "Undulating surface, flattened rete pegs.",
      "Hypergranulosis under compact hyperorthokeratosis; focal parakeratosis between layers.",
      "Dysplasia or carcinoma may be adjacent.",
    ],
    ihc: [],
    molecular: [
      "TP53 mutations in metaplasia and in synchronous/metachronous squamous neoplasia: supports a precursor relationship. Not a diagnostic test.",
    ],
    staging: [
      "Premalignant by epidemiologic evidence; true progression risk unknown.",
      "Adjacent squamous neoplasia in 3.5–17% of series.",
      "\"Leukoplakia\" is no longer recommended.",
    ],
    differential: [
      ["Squamous dysplasia", "Needs unequivocal atypia; metaplasia has none."],
      ["Other surface keratinization", "Sharply demarcated hyperplasia with a prominent granular layer favors epidermoid metaplasia."],
    ],
    pitfalls: ["Search the adjacent mucosa for dysplasia or carcinoma."],
  },
  {
    id: "eso-sq-dysplasia",
    organ: "esophagus",
    name: "Squamous Dysplasia",
    group: "Benign / Precursor",
    tag: "Non-invasive neoplasia",
    site: "Anywhere in the esophagus; follows the distribution of SCC.",
    clinical: [
      "Prevalence ~3% worldwide, up to 38% in high-risk regions (China, Iran).",
      "Men in the fifth and sixth decades; mirrors SCC.",
      "Usually asymptomatic, small/flat, often occult.",
      "Lugol: low-grade weakly or unstained; high-grade consistently unstained. NBI: brownish area.",
    ],
    criteria: [
      "Unequivocal squamous neoplasia, no invasion.",
      "Cytologic AND architectural atypia are both required.",
      "Low-grade: lower half of epithelium, mild atypia, polarity kept, no atypical mitoses.",
      "High-grade: more than half of epithelium, or severe atypia at any extent (includes \"carcinoma in situ\").",
    ],
    histology: [
      "Cytologic: enlargement, pleomorphism, hyperchromasia, loss of polarity, overlap.",
      "Architectural: abnormal maturation; may show sharp demarcation.",
      "Two-tier WHO system preferred (some countries still use mild / moderate / severe).",
    ],
    ihc: ["Aberrant p53 may support dysplasia."],
    molecular: ["TP53 and CDKN2A are the key drivers. Not needed for diagnosis."],
    staging: [
      "High-grade dysplasia = Tis.",
      "Dutch study: annual SCC risk 4.0% (mild–moderate) vs 8.5% (higher grade).",
      "Endoscopic resection of high-grade dysplasia may prevent progression and find occult SCC.",
    ],
    differential: [
      ["Reactive / regenerative atypia", "Lacks combined unequivocal cytologic and architectural atypia."],
      ["Barrett dysplasia", "Arises in metaplastic glandular, not squamous, epithelium."],
      ["Invasive SCC", "Requires stromal invasion."],
    ],
    pitfalls: ["High-grade dysplasia can extend along submucosal gland ducts. This is not invasion."],
  },
  {
    id: "eso-barrett",
    organ: "esophagus",
    name: "Barrett Dysplasia",
    group: "Benign / Precursor",
    tag: "Non-invasive neoplasia",
    site: "Restricted to metaplastic columnar (Barrett) mucosa.",
    figs: ["bar-nfd","bar-lgd","bar-hgd","bar-imc","bar-bcd","bar-p53null"],
    clinical: [
      "Barrett esophagus: 1–2% of the population.",
      "Risk: chronic GERD, age >50, obesity, male sex, family history.",
      "Dysplasia is asymptomatic: flat, plaque-like, nodular, or ulcerated areas.",
      "Low-grade and high-grade each ~2–5% at index endoscopy (average risk).",
      "Paris 0-IIc and 0-III lesions are concerning.",
    ],
    criteria: [
      "US (ACG 2016) definition: salmon-colored mucosa extending at least 1 cm above the top of the gastric folds, with goblet cells on biopsy. Shorter segments with goblet cells are reported as intestinal metaplasia of the EGJ, not Barrett.",
      "Real goblet cells (blue mucin on Alcian blue, distinct vacuole) versus foveolar \"fake goblets\" (gastric mucin, PAS-positive/AB-negative): H&E is usually best.",
      "Unequivocal glandular neoplasia, no invasion, in metaplastic esophageal columnar epithelium.",
      "Categories: negative, indefinite, low-grade, high-grade.",
      "High-grade: severe cytologic atypia OR marked architectural complexity.",
      "Intestinal metaplasia (goblet cells) generally required for Barrett.",
    ],
    histology: [
      "Abrupt transition, loss of surface maturation, crowding; basophilic at low power.",
      "Intestinal (adenoma-like) vs gastric (foveolar/pyloric) phenotype; serrated and basal (crypt) patterns also occur.",
      "Low-grade: elongated, enlarged, hyperchromatic, stratified nuclei; polarity largely kept. Gastric type can look deceptively bland.",
      "High-grade: complex, cribriform, back-to-back glands, budding; nuclei 3–4× a lymphocyte, nucleoli, loss of polarity, atypical mitoses.",
      "Non-dysplastic Barrett shows four orderly layers (mucin cap, cap base, cytoplasm, nuclei).",
      "Basal dysplasia: confined to the basal third; additional levels may show surface involvement.",
      "Features of grades: Negative = surface maturation, bland small nuclei, polarity intact, inflammation proportionate. Low-grade = lacks surface maturation, abrupt transition, larger hyperchromatic nuclei, polarity intact. High-grade = low-grade features plus loss of polarity. Intramucosal carcinoma = high-grade features plus luminal necrosis, back-to-back glands, or prominent nucleoli.",
      "Dysplasia can be inflamed: judge atypia against the inflammation, not the other way around.",
    ],
    ihc: [
      "Aberrant p53 (overexpression or complete loss) in most dysplasias.",
      "Helps confirm dysplasia and may improve agreement; role in grading is inconclusive.",
    ],
    molecular: [
      "TP53 inactivation drives genomic instability.",
      "Nucleic-acid assays are not recommended for routine screening or surveillance.",
    ],
    staging: [
      "High-grade dysplasia = Tis; progresses to adenocarcinoma ~6.6% per patient-year; endoscopic treatment recommended.",
      "Low-grade: risk varies; expert consensus raises predictive value.",
      "Aberrant p53 = 4–17× more likely to progress.",
      "Confirm any grade of dysplasia with an expert GI pathologist. Agreement is poor to fair for low-grade, better for high-grade.",
      "ACG 2016 estimates: non-dysplastic 0.2–0.5%/yr; low-grade 0.7%/yr; high-grade ~7%/yr. Intramucosal carcinoma is pT1a (unlike colon, where it is pTis).",
      "Indefinite for dysplasia in about 3–5% of cases: repeat after acid-suppression optimization in 3–6 months; if again indefinite, follow in 12 months.",
    ],
    differential: [
      ["Reactive / inflammatory atypia", "Preserved maturation and polarity; no abrupt transition."],
      ["Indefinite for dysplasia", "Atypia does not meet low- or high-grade criteria."],
      ["Intramucosal adenocarcinoma", "Fused or anastomosing glands, detached cells, confluent growth."],
    ],
    pitfalls: [
      "Non-dysplastic Barrett with aberrant p53: send for peer review.",
      "Dysplasia and adenocarcinoma can occasionally arise without goblet cells.",
      "Do not screen for dysplasia at 40×; scan at low power for abrupt transitions. Barrett is darker near the squamous junction: raise the threshold for dysplasia there.",
      "Multilayered epithelium is not reported; it is a precursor and can mimic Barrett or dysplasia.",
      "p53: evaluate only atypical areas, beware weak wild-type reactivity in the proliferative zone, and remember the null phenotype (do not dismiss atypia because p53 is negative).",
      "Basal crypt dysplasia is controversial; err on the side of \"indefinite\". The four-line approach (mucin cap, cap base, cytoplasm, nuclei) reduced indefinite calls by 50%.",
    ],
  },
  {
    id: "eso-adenoca",
    organ: "esophagus",
    name: "Adenocarcinoma of the Esophagus and EGJ",
    group: "Malignant",
    tag: "Malignant",
    site: "Lower esophagus or esophagogastric junction (EGJ).",
    clinical: [
      "Seventh decade; male predominance (M:F up to 6:1). Global incidence 0.9 per 100,000.",
      "Highest in North America, northern/western Europe, Australia, New Zealand; incidence has risen for four decades.",
      "Risk: GERD, obesity, male sex, age; more common in White patients. Barrett esophagus is the principal precursor.",
      "Dysphagia, anemia, reflux, weight loss, pain. Most are advanced at diagnosis.",
      "EUS for local stage (less accurate in pT1); CT or PET/CT for distant disease.",
    ],
    criteria: [
      "Invasive carcinoma with glandular or mucinous differentiation.",
      "No squamous differentiation; neuroendocrine component ≤30%.",
      "EGJ landmarks and tumor epicenter distinguish esophageal/EGJ from proximal gastric tumors.",
    ],
    histology: [
      "Tubular (most common): irregular or anastomosing glands.",
      "Papillary (micropapillary is rare); mucinous: cells floating in mucin.",
      "Poorly cohesive / signet-ring: ~8%.",
      "Enteroblastic differentiation (rare; ~0.7% in one series): clear cells; AFP, glypican-3, SALL4.",
      "Invasion into lamina propria: fused or anastomosing glands, single cells, cribriform or confluent growth.",
      "Grade (tubular, papillary only): high-grade = <50% gland formation.",
      "Therapy effect: vacuolation, nuclear enlargement/hyperchromasia, fibrosis. Scattered neuroendocrine cells after treatment are not MiNEN.",
    ],
    ihc: [
      "CK7+, CK19+, CDX2+; CK20 usually negative.",
      "HER2 IHC 0 / 1+ / 2+ / 3+ (membranous); ISH for 2+.",
      "MMR proteins by IHC (or PCR MSI).",
      "PD-L1 CPS = (PD-L1+ tumor cells, lymphocytes, macrophages ÷ total tumor cells) × 100.",
      "Claudin-18 IHC: >75% of tumor cells.",
    ],
    molecular: [
      "TP53, CDKN2A, ARID1A, SMAD4; high mutation burden; copy-number change and whole-genome duplication follow TP53 loss.",
      "ERBB2 amplification: HER2-targeted therapy.",
      "MSI-high / MMR-deficient: checkpoint inhibitors.",
      "CLDN18.2 >75%: targeted antibody; FGFR2b under study.",
    ],
    staging: [
      "Stage by UICC/AJCC. EGJ tumor with epicenter ≤20 mm into the proximal stomach is staged as esophageal.",
      "pT1a: lamina propria or muscularis mucosae (also between duplicated muscularis mucosae). Low-risk pT1b: <500 µm, no LVI, not poorly differentiated.",
      "Pathologic stage is the strongest prognostic factor; also tumor size, grade, LVI, margins, regression.",
      "Regression systems: Mandard, Becker, CAP (modified Ryan), Japan Esophageal Society. Score the primary tumor bed only.",
      "Report circumferential margin distance (some centers use <1 mm = involved).",
    ],
    differential: [
      ["Poorly differentiated SCC", "CK5/6, p63, p40 positive. Adenocarcinoma: CDX2, CK7."],
      ["Neuroendocrine carcinoma / MiNEN", "Neuroendocrine morphology and markers; separate components suggest MiNEN."],
      ["Undifferentiated carcinoma", "No definite lineage; equivocal IHC."],
      ["Proximal gastric adenocarcinoma", "Depends on epicenter relative to the EGJ."],
    ],
    pitfalls: [
      "Duplicated muscularis mucosae: overcalls submucosal invasion or mistakes the second layer for muscularis propria.",
      "Hiatal hernia, Barrett, or tumor distort EGJ landmarks.",
      "Sample the entire tumor bed before ypT0.",
    ],
  },
  {
    id: "eso-mec-acc-asc",
    organ: "esophagus",
    name: "Mucoepidermoid, Adenoid Cystic, and Adenosquamous Carcinomas",
    group: "Malignant",
    tag: "Malignant (rare)",
    site: "Mid esophagus (adenoid cystic, adenosquamous); middle/distal (mucoepidermoid).",
    clinical: [
      "Rare: <1% of esophageal carcinomas.",
      "Men, median age ~60 years; dysphagia.",
      "Mucoepidermoid and adenoid cystic likely arise from submucosal glands; adenosquamous from SCC (or from adenocarcinoma in Barrett).",
      "Adenoid cystic: may be submucosal with intact mucosa early; mean size ~56 mm.",
    ],
    criteria: [
      "Mucoepidermoid: mucous, epidermoid, and intermediate cells.",
      "Adenoid cystic: epithelial + myoepithelial cells; cribriform, tubular, or solid; punched-out spaces.",
      "Adenosquamous: distinct malignant squamous AND glandular components; lacks intermediate cells and mucous-lined cysts.",
    ],
    histology: [
      "Mucoepidermoid: cysts and sheets; proportions vary with grade.",
      "Adenoid cystic: pseudolumina (PAS-D+ basement membrane material) and true lumina (Alcian blue+ GAG).",
      "Adenoid cystic: perineural invasion and lymphovascular permeation common.",
      "Adenosquamous: separate or intermingled; squamous part clearly malignant (Japanese system: each ≥20%).",
    ],
    ihc: [
      "Adenoid cystic, myoepithelial: p63, p40, S100, SMA, calponin.",
      "Adenoid cystic, epithelial: cytokeratin, CEA, KIT (CD117).",
      "MYB protein overexpression supports adenoid cystic.",
    ],
    molecular: ["MAML2 rearrangement: mucoepidermoid.", "MYB rearrangement: adenoid cystic."],
    staging: [
      "Stage by primary site (adenocarcinoma or SCC staging).",
      "Mucoepidermoid and adenoid cystic: follow salivary gland nomenclature (MSKCC grading for mucoepidermoid).",
      "Outcome data are limited and conflicting.",
    ],
    differential: [
      ["Basaloid SCC", "One cell population; no biphasic epithelial–myoepithelial pattern."],
      ["SCC with acantholysis", "Pseudoglandular spaces alone are not a glandular component."],
      ["Mucoepidermoid vs adenosquamous", "Mucoepidermoid: intermediate and mucous cells, bland squamous cells. Adenosquamous: both components clearly malignant."],
    ],
    pitfalls: ["Adenoid or microcystic change in an otherwise pure SCC does not make adenosquamous carcinoma."],
  },
  {
    id: "eso-scc",
    organ: "esophagus",
    name: "Squamous Cell Carcinoma",
    group: "Malignant",
    tag: "Malignant",
    site: "Middle third most often, then lower third.",
    clinical: [
      "Median age ~67.5 years. Seventh leading cause of cancer death worldwide.",
      "Highest rates (>50 per 100,000) in the Asian \"esophageal cancer belt\". Falling in the West and Japan while adenocarcinoma rises.",
      "Tobacco and alcohol drive a field effect: synchronous/metachronous tumors in esophagus and head and neck.",
      "Early: asymptomatic. Dysphagia usually means advanced disease; hoarseness if recurrent laryngeal nerve is involved.",
      "Paris 0-IIa/IIb/IIc early lesions; 0-III has high risk of deep invasion.",
    ],
    criteria: [
      "Invasion by neoplastic squamous epithelium.",
      "Keratinocyte-type cells with intercellular bridges and/or keratinization.",
    ],
    histology: [
      "Grade 1: abundant eosinophilic cytoplasm, keratin pearls, minimal atypia, low mitoses.",
      "Grade 2: evident atypia, easily found mitoses, surface parakeratosis, few pearls.",
      "Grade 3: predominantly basal-like cells in nests or sheets; central necrosis.",
      "Two-tier (1–2 vs 3) may be preferable: grade 1 vs 2 varies between observers.",
      "Verrucous: minimal atypia, papillary surface, abrupt keratinization, bulbous pushing front; biopsies show ≥7 of: hyperkeratosis, acanthosis, dyskeratosis, deep keratinization, intraepithelial neutrophils, microabscess, focal atypia, koilocyte-like cells.",
      "Sarcomatoid: polypoid, biphasic; spindle or pleomorphic malignant cells; heterologous differentiation possible.",
      "Basaloid (~5%): solid or nested basaloid cells, comedonecrosis, cribriform spaces, basement-membrane–like material; HPV-negative.",
      "After neoadjuvant therapy: keratin debris with giant cell reaction, fibrosis, vascular changes, atypical stromal cells.",
    ],
    ihc: [
      "p63, p40, CK5/6 for poorly differentiated tumors.",
      "Neuroendocrine or melanocytic markers if basaloid tumor mimics are possible.",
    ],
    molecular: ["TP53 mutation is an early driver; routine molecular testing not required."],
    staging: [
      "UICC/AJCC staging. Depth of invasion separates endoscopic cure from surgical disease.",
      "Lamina propria only, no LVI: negligible nodal risk. Muscularis mucosae invasion: increased risk. Deep submucosal invasion (>200 µm): high risk; surgery.",
      "Superficial disease: up to 40% of cases in Japan, 5-year survival ~87%. Clinical stage IV: <25%.",
      "Locally advanced: neoadjuvant chemoradiation + surgery, or neoadjuvant chemotherapy then immunotherapy; PD-L1 expression predicts benefit in metastatic disease.",
      "Regression grading and margin reporting as for adenocarcinoma.",
    ],
    differential: [
      ["Adenocarcinoma", "Glandular/mucinous differentiation; CK7/CDX2."],
      ["Undifferentiated carcinoma", "No squamous, glandular, or neuroendocrine differentiation."],
      ["Adenoid cystic carcinoma", "Biphasic population, characteristic cribriform pattern."],
      ["Sarcomatoid carcinoma vs sarcoma", "Find the squamous component; show epithelial differentiation."],
    ],
    pitfalls: [
      "Very well differentiated carcinoma is hard to diagnose on superficial biopsies, often with Candida.",
      "Dysplasia extending into submucosal gland ducts is not invasion.",
    ],
  },
  {
    id: "eso-undiff",
    organ: "esophagus",
    name: "Undifferentiated Carcinoma",
    group: "Malignant",
    tag: "Malignant (aggressive)",
    site: "Lower esophagus or EGJ.",
    clinical: [
      "0.18–4% of esophageal carcinomas (criteria vary). Ages 39–86, mostly after the seventh decade; male predominance.",
      "Progressive dysphagia, reflux, weight loss, anemia; exophytic mass.",
      "Prognosis poor; 1-year survival 25% in one US series.",
    ],
    criteria: [
      "Malignant epithelial tumor without definite squamous, glandular, or neuroendocrine differentiation.",
      "SWI/SNF-deficient: loss of ARID1A, SMARCA4 (BRG1), SMARCA2 (BRM), or SMARCB1 (INI1).",
      "Lymphoepithelioma-like: sheets of undifferentiated epithelioid cells with dense lymphoplasmacytic infiltrate.",
    ],
    histology: [
      "Nests and sheets of medium to large cells; syncytial look; amphophilic cytoplasm.",
      "Oval vesicular nuclei; pleomorphic giant or rhabdoid cells may occur.",
      "Lymphoepithelioma-like: prominent nucleoli, indistinct borders, lymphoplasmacytic stroma.",
    ],
    ihc: [
      "Cytokeratin to establish epithelial lineage.",
      "Chromogranin A, synaptophysin, INSM1 to exclude neuroendocrine carcinoma.",
      "p63, p40 for poorly differentiated SCC; mucin stains for adenocarcinoma.",
      "Loss of SWI/SNF proteins (can be heterogeneous or multiple).",
    ],
    molecular: [
      "SWI/SNF alterations by IHC or NGS.",
      "SWI/SNF-deficient tumors often arise from Barrett adenocarcinoma (12 of 16 in one series).",
      "EBV only occasionally positive in the lymphoepithelioma-like type.",
    ],
    staging: ["Stage like SCC or adenocarcinoma. Usually advanced at diagnosis."],
    differential: [
      ["Poorly differentiated SCC", "p63, p40; look for squamous morphology."],
      ["Poorly differentiated adenocarcinoma", "Mucin and glandular differentiation."],
      ["Neuroendocrine carcinoma", "Morphology plus chromogranin A, synaptophysin, INSM1."],
      ["Melanoma, lymphoma, sarcoma", "Lineage-specific studies when keratin is negative or equivocal."],
    ],
    pitfalls: ["SWI/SNF-deficient tumors do not always look undifferentiated or rhabdoid."],
  },

  /* ============================== STOMACH ============================ */
  {
    id: "gas-fgp",
    organ: "stomach",
    name: "Fundic Gland Polyp",
    group: "Benign / Precursor",
    tag: "Benign",
    site: "Oxyntic mucosa of the body and fundus.",
    figs: ["gas-fgp-dys"],
    clinical: [
      "Among the most common gastric polyps; usually incidental in the fifth and sixth decades; female predominance.",
      "Sporadic (often PPI-associated, but a direct link is debated) or syndromic (FAP, GAPPS, MUTYH-associated polyposis).",
      "Many polyps in a young patient: think syndrome (syndromic cases may appear in the third decade or earlier).",
      "Small, sessile, well circumscribed.",
    ],
    criteria: [
      "Disordered expansion of the deep oxyntic epithelial compartment.",
      "Dilated oxyntic glands (cysts).",
      "Parietal cell hyperplasia.",
    ],
    histology: [
      "Irregular, budding, cystically dilated oxyntic glands; shortened foveolae.",
      "PPI-related: cystic expansion, foveolar proliferation, parietal cell protrusion.",
      "GAPPS: hyperproliferative glands, inverted foveolar hyperplasia, hypermaturation.",
      "Dysplasia: foveolar, uncommon, usually low-grade (sporadic).",
    ],
    ihc: ["Not routinely required. Nuclear β-catenin does not reliably separate sporadic from FAP."],
    molecular: [
      "Sporadic: CTNNB1 mutation; APC wild-type.",
      "FAP: biallelic APC alteration; CTNNB1 wild-type.",
    ],
    staging: [
      "PPI-associated polyps regress after stopping therapy.",
      "No reliable reports of malignant transformation in the sporadic setting; progression is exceptionally rare even in syndromes.",
      "Dysplasia occurs in ~50% of FAP-associated FGPs but <1% of sporadic FGPs; risk of malignant transformation is negligible and no polyp surveillance is needed. FAP patients still need scheduled duodenal and periampullary surveillance (every 1–3 years).",
    ],
    differential: [
      ["Hyperplastic polyp", "Elongated, tortuous foveolae in edematous, inflamed stroma."],
      ["Adenoma / dysplasia", "Unequivocal cytologic and architectural neoplasia."],
      ["Syndromic polyposis", "Histology overlaps; use multiplicity, age, and family history."],
    ],
    pitfalls: [
      "Erosion-related regenerative atypia is not dysplasia. An abrupt border with normal epithelium supports dysplasia.",
    ],
  },
  {
    id: "gas-hyperplastic",
    organ: "stomach",
    name: "Hyperplastic Polyp",
    group: "Benign / Precursor",
    tag: "Benign (dysplasia possible)",
    site: "Antrum (H. pylori, chemical gastropathy); body/fundus (autoimmune gastritis).",
    clinical: [
      "Sixth to seventh decades (median 66 years); no sex difference.",
      "~2% of upper endoscopies; up to 50% of gastric polyps in some series.",
      "Usually <10 mm, dome-shaped, erythematous; larger ones are lobulated or pedunculated with erosion.",
      "Erosion may cause bleeding or iron-deficiency anemia; large pyloric-channel polyps can obstruct.",
    ],
    criteria: [
      "Elongated, tortuous, or branching foveolae with foveolar epithelium.",
      "Edematous, inflamed lamina propria.",
      "Cystic glands, erosion/ulceration are supportive.",
    ],
    histology: [
      "Foveolar compartment is disproportionately expanded.",
      "Smooth muscle bundles may be haphazard; antral polyps may contain thick-walled vessels.",
      "Globoid mucinous cells may occur (not dysplastic).",
      "Dysplasia 1–20%; carcinoma ~2%, particularly >10 mm.",
    ],
    ihc: ["No routine panel."],
    molecular: ["TP53 mutation / p53 overexpression in dysplastic or malignant foci; not routinely tested."],
    staging: [
      "Dysplasia or adenocarcinoma risk concentrates in polyps >10 mm; behaves like neoplasia arising in flat mucosa.",
    ],
    differential: [
      ["Fundic gland polyp", "Disordered cystic oxyntic glands with parietal cell hyperplasia."],
      ["Polypoid foveolar hyperplasia", "Smaller; elongated pits, little edema."],
      ["Gastritis cystica profunda", "Often after Billroth II; cystic glands extend into the submucosa."],
      ["Portal hypertensive polyp", "Often multiple in the body/fundus; dilated capillaries, thrombi."],
      ["Adenoma / dysplasia", "Unequivocal neoplastic atypia."],
    ],
    pitfalls: [
      "Globoid mucinous cells can mimic signet-ring cells.",
      "Examine polyps >10 mm carefully for focal dysplasia or carcinoma.",
      "Large distal antral polyps with smooth muscle and thick vessels: think mucosal prolapse.",
    ],
  },
  {
    id: "gas-dysplasia",
    organ: "stomach",
    name: "Gastric Dysplasia",
    group: "Benign / Precursor",
    tag: "Non-invasive neoplasia",
    site: "Incisura and antrum in atrophic mucosa; foveolar type in H. pylori–naïve stomachs favors the body/fundus.",
    clinical: [
      "Usually asymptomatic; bleeding or anemia if large or ulcerated.",
      "Intestinal type: age >60 in >70%, male predominance; prevalence 3–10% in China vs <1% in the US.",
      "Foveolar type: raspberry-like (small bright red) and flat (pale, >10 mm) lesions in H. pylori–naïve patients; also in FAP/GAPPS.",
      "Endoscopy: flat, depressed, or polypoid with color change; usually solitary and <20 mm.",
    ],
    criteria: [
      "Unequivocal intraepithelial neoplasia: cytologic + architectural atypia.",
      "No stromal invasion.",
      "Low-grade or high-grade.",
      "Intestinal or foveolar (apical neutral mucin cap) phenotype.",
    ],
    histology: [
      "Patterns: intestinal, foveolar, serrated, crypt dysplasia.",
      "High-grade: more atypia and architectural complexity.",
      "Irregular fused glands, abortive glands, or discohesive cells suggest intramucosal carcinoma.",
    ],
    ihc: ["No validated marker for routine diagnosis or grading; mucin phenotype markers are optional."],
    molecular: [
      "APC mutations are frequent.",
      "TP53 alterations and p53 overexpression: more in high-grade.",
    ],
    staging: [
      "High-grade dysplasia = pTis; lamina propria invasion = pT1a.",
      "In one series, 59% of high-grade cases had carcinoma within 12 months. Risk rises with grade.",
      "Sporadic foveolar dysplasia in H. pylori–naïve stomach: low malignant potential. In H. pylori–positive stomach or serrated/hybrid types: higher risk.",
      "FAP foveolar adenomas: ~4% progression over 6 years; higher with carpeting or >10 mm polyps.",
      "Any grade: eradicate H. pylori if present, resect endoscopically, then follow with dedicated endoscopic surveillance.",
    ],
    differential: [
      ["Reactive / regenerative atypia", "Limited atypia, surface/neck predominance, preserved polarity, gradual transition."],
      ["Indefinite for dysplasia", "Provisional category (inflammation, small or poorly oriented tissue)."],
      ["Intramucosal adenocarcinoma", "Invasion of lamina propria; fused, abortive glands or discohesive cells."],
    ],
    pitfalls: [
      "Forceps biopsy often underestimates grade; resection may show high-grade dysplasia or carcinoma.",
    ],
  },
  {
    id: "gas-pga",
    organ: "stomach",
    name: "Pyloric Gland Adenoma",
    group: "Benign / Precursor",
    tag: "Non-invasive neoplasm",
    site: "Body or fundus, in atrophic gastritis or pyloric metaplasia.",
    figs: ["gas-pga","gas-pga-ihc"],
    clinical: [
      "Rare (~3% of non-fundic gastric epithelial polyps); mean age ~66; men = women.",
      "Often elderly women with autoimmune gastritis; also H. pylori gastritis.",
      "Syndromic: FAP, GAPPS, McCune–Albright, juvenile polyposis, Lynch.",
      "Polyp or mass; average 20 mm (3–100 mm).",
    ],
    criteria: [
      "Closely packed pyloric / mucous neck–type glands.",
      "Cuboidal to low columnar cells with foamy, ground-glass cytoplasm.",
      "No well-defined apical mucin cap.",
    ],
    histology: [
      "Round to oval basal nuclei, small nucleoli.",
      "Large lesions: dilated glands; chief or parietal cells may be admixed.",
      "High-grade: crowded, hyperchromatic nuclei, loss of polarity, more mitoses.",
      "High-grade dysplasia or intramucosal carcinoma can occur; submucosal invasion is uncommon.",
    ],
    ihc: [
      "MUC6 consistently positive.",
      "Pepsinogen I and MIST1 partial; MUC5AC mainly surface.",
      "Focal MUC2/CDX2 or nuclear β-catenin may occur.",
    ],
    molecular: ["GNAS, KRAS, and APC mutations (sporadic and FAP)."],
    staging: [
      "High-grade dysplasia = pTis.",
      "Complete resection; local recurrence <10%.",
      "Higher risk: older age with autoimmune gastritis, large size, tubulovillous architecture, mixed phenotype.",
      "Reported rates in lecture series: high-grade dysplasia ~51%, adenocarcinoma ~30%. Background intestinal metaplasia in ~60%; ground-glass cytoplasm; ~40% with AMAG; ~6% of FAP patients.",
    ],
    differential: [
      ["Foveolar-type adenoma", "Distinct apical neutral mucin cap."],
      ["Oxyntic gland adenoma", "Chief and/or parietal cell differentiation."],
      ["Hyperplastic polyp", "Elongated foveolae in edematous stroma; no uniform pyloric proliferation."],
    ],
    pitfalls: [
      "Strong surface foveolar differentiation can blur the line with foveolar-type dysplasia.",
      "Search larger lesions and autoimmune gastritis for high-grade dysplasia or carcinoma.",
    ],
  },
  {
    id: "gas-oga",
    organ: "stomach",
    name: "Oxyntic Gland Adenoma",
    group: "Benign / Precursor",
    tag: "Indolent; invasive form = GA-FG",
    site: "Non-atrophic oxyntic mucosa of body/fundus (80%).",
    figs: ["gas-oga"],
    clinical: [
      "Rare: prevalence 0.01–0.36% of endoscopies; OGA : GA-FG ≈ 3 : 7.",
      "Ages 60–70; slight female predominance.",
      "Small (<10 mm) nodule, subepithelial lesion, or whitish flat area.",
      "H. pylori–naïve or post-eradication.",
    ],
    criteria: [
      "Small intramucosal neoplasm, mild atypia.",
      "Chief-cell predominant; variable parietal and mucous neck cells.",
      "Pushing interface and prolapse-type misplacement are not invasion.",
    ],
    histology: [
      "Tightly packed, anastomosing, branching, or cribriform glands; covered by normal foveolar epithelium.",
      "Monotonous basophilic columnar chief cells; scattered parietal cells.",
      "Mitoses rare; Ki-67 <5%.",
    ],
    ihc: [
      "MUC6 diffuse; pepsinogen I (chief cells); H+/K+ ATPase (parietal cells).",
      "Cyclin D1 strong and diffuse helps separate from normal oxyntic glands in biopsies.",
      "Synaptophysin may be positive; chromogranin A negative.",
    ],
    molecular: ["GNAS mutations recurrent; data limited. No TP53 mutations in cited series."],
    staging: [
      "Slow-growing, benign course.",
      "Submucosal invasion = gastric adenocarcinoma of fundic gland type (GA-FG), a low-grade malignancy; endoscopic resection is generally enough.",
    ],
    differential: [
      ["Adenocarcinoma of fundic gland type", "True submucosal invasion with atypical differentiation."],
      ["Pyloric gland adenoma", "MUC6+ mucous neck–type glands, ground-glass cytoplasm."],
      ["Gastric neuroendocrine tumor", "Neuroendocrine markers; chromogranin A is negative in OGA."],
    ],
    pitfalls: [
      "Prolapse-type misplacement is not submucosal invasion.",
      "Small biopsies may look like normal oxyntic glands; use cyclin D1.",
    ],
  },
  {
    id: "gas-adenoca",
    organ: "stomach",
    name: "Gastric Adenocarcinoma",
    group: "Malignant",
    tag: "Malignant",
    site: "Anywhere; distal in high-incidence regions, proximal/cardia in low-incidence regions.",
    clinical: [
      "Fifth most common cancer and fifth leading cause of cancer death; incidence falling.",
      "Age 60–80, men. Intestinal type declining faster than diffuse type (Laurén).",
      "~90% sporadic, ~10% familial. Risks: H. pylori, tobacco (established); EBV and processed meat (emerging). Germline CDH1 (hereditary diffuse), APC promoter 1B (GAPPS).",
      "Early: often silent. Advanced: dyspepsia, pain, weight loss, hematemesis, melena. Krukenberg tumor (ovary).",
      "Early gastric cancer: mucosa or submucosa. Advanced: muscularis propria or deeper (Borrmann 1–4, 5 = unclassifiable).",
      "Gastric cancer is within the Lynch syndrome spectrum (MMR germline). MSI occurs in 5–10% of diffuse and 15–40% of intestinal-type tumors; about 16% of MSI tumors across sites are Lynch-related.",
    ],
    criteria: [
      "Malignant epithelial tumor with glandular differentiation.",
      "Invasion of lamina propria or deeper.",
      "Classify by predominant subtype; report additional components in mixed tumors.",
    ],
    histology: [
      "Tubular: branching, dilated, slit-like, or acinar glands.",
      "Papillary: finger-like fronds with fibrovascular cores.",
      "Poorly cohesive: single cells or small clusters; signet-ring cells (mucin, eccentric nucleus).",
      "Mucinous: extracellular mucin >50% of tumor.",
      "Mixed: two or more distinct components (often glandular + poorly cohesive).",
      "Lymphoid stroma (EBV+): irregular sheets, trabeculae, syncytia; dense lymphocytes.",
      "Hepatoid: large polygonal eosinophilic cells; hyaline globules, bile.",
      "Micropapillary: clusters floating in clear spaces. Fundic gland type: oxyntic differentiation with submucosal invasion. Sarcomatoid: with sarcomatoid component.",
      "Grade (tubular, papillary only): low vs high (two tiers).",
    ],
    ihc: [
      "MMR proteins (MLH1, PMS2, MSH2, MSH6), p53, E-cadherin; EBER ISH: supports TCGA-like subtyping.",
      "Mucin phenotype: gastric (MUC5AC/TFF1, MUC6/TFF2), intestinal (MUC2, CD10, CDX2), mixed, null.",
      "Hepatoid/enteroblastic: AFP, SALL4, claudin-6, glypican-3. SALL4 and claudin-6 favor primary over metastatic HCC.",
      "HER2, claudin-18.2 (≥75% moderate–strong membranous), PD-L1 CPS.",
    ],
    molecular: [
      "TCGA: EBV-positive, MSI, genomically stable, chromosomally unstable.",
      "ACRG: MSI, MSS/EMT, MSS/TP53-active, MSS/TP53-inactive.",
      "ERBB2, MMR/MSI, PD-L1 CPS, CLDN18.2 are predictive.",
      "RHOA mutations and CLDN18::ARHGAP fusions in crawling-type carcinoma.",
      "MSI tumors: antrum, intestinal type, expanding growth, better stage-matched prognosis, multiple tumors. EBV ~10% (lymphoid stroma, fewer nodal metastases). PD-L1 is most often expressed in MSI-high and EBV-positive tumors.",
    ],
    staging: [
      "UICC TNM 9 / AJCC 9. EGJ tumors: epicenter >20 mm into the proximal stomach = gastric.",
      "Endoscopic resection stages superficial lesions; EUS, CT, MRI, PET/CT for advanced disease; laparoscopy and peritoneal washings if perioperative chemotherapy is planned.",
      "pTNM stage is the strongest prognostic factor. 5-year survival for pT1 pN0 is >90%.",
      "Poorly cohesive carcinoma with abundant fibrous stroma (linitis plastica) has the worst prognosis.",
      "Tubular/papillary: liver metastasis. Poorly cohesive: serosal spread beyond the visible tumor. Mixed: both patterns.",
      "Trastuzumab and trastuzumab deruxtecan (HER2+); zolbetuximab (CLDN18.2+, HER2-negative); checkpoint inhibitors (MMR-deficient; PD-L1 CPS).",
      "No consensus regression grading (Becker, Mandard).",
    ],
    differential: [
      ["Gastric dysplasia", "No stromal invasion; intramucosal carcinoma invades lamina propria."],
      ["Reactive atypia", "Preserved polarity, limited atypia, gradual transition."],
      ["Neuroendocrine carcinoma", "Morphology and neuroendocrine markers in solid tumors."],
      ["Metastatic hepatocellular carcinoma", "Clinical history, panel; SALL4/claudin-6 favor gastric hepatoid."],
      ["Squamous cell carcinoma", "Pure squamous after thorough sampling."],
    ],
    pitfalls: [
      "Heterogeneity is common: sample adequately for mixed or minor components.",
      "Biopsy may underestimate invasion or grade, especially in diffuse lesions.",
      "Poorly cohesive tumor spreads along the serosa beyond the gross lesion: consider frozen section of longitudinal margins if clearance <40 mm.",
      "Report LVI; document treatment response.",
    ],
  },
  {
    id: "gas-scc",
    organ: "stomach",
    name: "Squamous Cell Carcinoma",
    group: "Malignant",
    tag: "Malignant (rare)",
    site: "Upper stomach, then lower and middle.",
    clinical: [
      "0.04–0.5% of gastric cancers.",
      "Presents like other gastric cancers; often advanced; liver spread is frequent.",
    ],
    criteria: [
      "Squamous differentiation (keratinization and/or intercellular bridges).",
      "Proof of invasion.",
      "Exclude metastasis and distal extension of esophageal SCC.",
    ],
    histology: [
      "Pure squamous tumor on thorough sampling; no adenocarcinoma component.",
      "Verrucous type: very well-differentiated keratinizing cells, papillary surface, bulbous downgrowth.",
    ],
    ihc: ["p40, p63, CK5/6 or high-molecular-weight keratin when needed."],
    molecular: ["Limited data; no defining alteration."],
    staging: [
      "Stage as gastric adenocarcinoma.",
      "Stage is the main prognostic factor; seems more aggressive than adenocarcinoma of the same stage.",
    ],
    differential: [
      ["Esophageal SCC with distal extension", "Endoscopic correlation and gross epicenter."],
      ["Metastatic SCC", "Exclude another primary clinically and radiologically."],
      ["Adenosquamous carcinoma", "Needs a distinct adenocarcinoma component of ≥25%."],
    ],
    pitfalls: ["Sample exhaustively to exclude an adenocarcinoma component."],
  },
  {
    id: "gas-asc",
    organ: "stomach",
    name: "Adenosquamous Carcinoma",
    group: "Malignant",
    tag: "Malignant (rare, aggressive)",
    site: "Any region; exclude distal extension from the esophagus.",
    clinical: [
      "<0.4% of gastric cancers; men, mean age ~62.",
      "Often a large mass (mean ~60 mm); nodal, liver, lung, or peritoneal spread common.",
    ],
    criteria: [
      "Distinct adenocarcinoma and squamous cell carcinoma components.",
      "Each ≥25% of the tumor.",
    ],
    histology: [
      "Squamous part resembles conventional SCC.",
      "Adenoid or microcystic change in pure SCC is not enough.",
    ],
    ihc: [
      "Mucin stains highlight the glandular part.",
      "p40/p63, 34βE12, CK5/6 confirm and quantify the squamous part.",
    ],
    molecular: ["Limited data."],
    staging: [
      "Stage as gastric adenocarcinoma.",
      "More aggressive than adenocarcinoma of the same stage; a larger squamous fraction has been associated with worse outcome.",
    ],
    differential: [
      ["Pure SCC", "No glandular component meeting 25%."],
      ["Adenocarcinoma with focal squamous metaplasia", "Needs a substantial squamous carcinoma (≥25%)."],
      ["Esophageal adenosquamous with extension", "Gross and endoscopic epicenter."],
    ],
    pitfalls: [
      "Report the proportion of each component.",
      "Nodal metastases may contain either or both components.",
    ],
  },
  {
    id: "gas-undiff",
    organ: "stomach",
    name: "Undifferentiated Carcinoma",
    group: "Malignant",
    tag: "Malignant (highly aggressive)",
    site: "No predilection; often more than one region.",
    clinical: [
      "~0.2% of gastric carcinomas; men, mean age ~60.",
      "Large ulcerated, necrotic mass with regional metastases; death often within one year.",
    ],
    criteria: [
      "Malignant epithelial tumor without recognizable differentiation.",
      "Exclude poorly differentiated adenocarcinoma, lymphoma, melanoma, germ cell tumor, sarcoma.",
    ],
    histology: [
      "Anaplastic polygonal cells in solid or discohesive sheets; pleomorphic giant cells.",
      "Rhabdoid, spindle (sarcomatoid), or osteoclast-like giant cells (non-neoplastic) may occur.",
      "Extensive necrosis; myxoid stroma possible.",
      "Sample extensively for an adenocarcinoma component.",
    ],
    ihc: [
      "Pankeratin variable or absent; EMA may help.",
      "Vimentin often positive, sometimes perinuclear dot-like.",
      "Loss of SMARCB1, SMARCA4, SMARCA2, or ARID1A in a subset.",
    ],
    molecular: [
      "SWI/SNF loss, sometimes of more than one subunit.",
      "May coexist with MMR deficiency or EBV.",
    ],
    staging: [
      "Usually advanced with widespread metastasis; stage as gastric adenocarcinoma.",
      "Stage, SWI/SNF loss, and genotype are the main prognostic variables.",
    ],
    differential: [
      ["Poorly differentiated adenocarcinoma", "Extensive sampling and glandular markers reveal differentiation."],
      ["EBV-associated carcinoma with lymphoid stroma", "Lymphoid background; EBER+."],
      ["Aggressive lymphoma (including ALCL)", "Leukocyte and lineage markers."],
      ["Metastatic melanoma", "Melanocytic markers, history."],
      ["Epithelioid or other sarcoma", "Epithelial markers and SWI/SNF."],
    ],
    pitfalls: [
      "Keratin may be only focal or absent; EMA can help.",
      "Do not diagnose until lymphoma, melanoma, germ cell tumor, and sarcoma are excluded.",
    ],
  },

  /* ========================== SMALL INTESTINE ======================== */
  {
    id: "si-duod-adenoma",
    organ: "small-intestine",
    name: "Non-ampullary Duodenal Adenoma",
    group: "Benign / Precursor",
    tag: "Non-invasive neoplasm",
    site: "Duodenum away from the ampulla. Pyloric gland type favors the proximal duodenum.",
    clinical: [
      "Mean age ~62; slight male predominance.",
      "Small, solitary, asymptomatic; large lesions may obstruct.",
      "About 25% occur with a hereditary syndrome, mostly FAP.",
    ],
    criteria: [
      "Mucosal sessile or pedunculated lesion, non-ampullary.",
      "Non-invasive tubular, tubulovillous, or tubulopapillary dysplasia.",
      "Low-grade or high-grade; high-grade = pTis.",
    ],
    histology: [
      "Intestinal type (most common): tubular or tubulovillous.",
      "Low-grade: tall columnar cells, elongated nuclei, small nucleoli.",
      "High-grade: complex architecture, stratified nuclei, marked atypia.",
      "Serrated lesions (sessile serrated, traditional serrated) occur.",
      "Pyloric gland type: packed pyloric glands, foamy ground-glass cytoplasm.",
    ],
    ihc: ["Intestinal: CDX2, MUC2 (CK7/CK20 coexpression common).", "Pyloric gland: MUC6, variable MUC5AC."],
    molecular: [],
    staging: [
      "Risk of invasive disease: size, villous component, high-grade dysplasia. In sporadic cases, >20 mm with high-grade dysplasia at first biopsy predicts progression.",
      "Endoscopic removal if possible; larger lesions may need surgery.",
      "In FAP: Spigelman classification (number, size, histology, dysplasia). It does not apply to MUTYH-associated polyposis.",
    ],
    differential: [
      ["Reactive atypia", "No crowded dysplastic glands."],
      ["Ampullary adenoma", "On the papilla or in the channel; define location."],
      ["Invasive adenocarcinoma", "Needs unequivocal stromal invasion."],
    ],
    pitfalls: ["FAP lesions may be multiple and sessile."],
  },
  {
    id: "si-amp-adenoma",
    organ: "small-intestine",
    name: "Ampullary Adenomatous Neoplasm",
    group: "Benign / Precursor",
    tag: "Includes ampullary duodenal adenoma and IAPN",
    site: "Duodenal surface of the papilla, or inside the ampullary channel (IAPN).",
    clinical: [
      "Mean age ~62; FAP-associated cases are younger (~39).",
      "Often incidental; IAPN may cause jaundice, cholangitis, or pancreatitis.",
      "Sporadic: remove. FAP with lesions <10 mm: may be surveilled.",
    ],
    criteria: [
      "Visible intraepithelial neoplasm on the ampullary surface or in the channel.",
      "Dysplastic tubular, villous, or papillary epithelium without invasion.",
      "IAPN: epicenter and bulk in the channel.",
    ],
    histology: [
      "Surface adenomas: intestinal, tubular or tubulovillous.",
      "IAPN: exophytic intrachannel tumor; intestinal, pancreatobiliary, or mixed; >80% have both low- and high-grade areas.",
    ],
    ihc: [
      "Intestinal: CDX2, MUC2; usually MUC1-negative.",
      "Pancreatobiliary IAPN: MUC1, MUC5AC, MUC6.",
      "Overlap is frequent; IHC supports but does not define subtype.",
    ],
    molecular: [],
    staging: [
      "High-grade = pTis. If invasive carcinoma is present, stage the invasive component.",
      "Invasive carcinoma in ~75% of resected IAPNs; easily missed.",
      "IAPN without invasion: 3- and 5-year survival 100% after removal; recurrence possible.",
      "FAP-associated ampullary adenomas have lower malignant risk than sporadic.",
    ],
    differential: [
      ["Non-ampullary duodenal adenoma", "Away from the papilla."],
      ["Ampullary adenocarcinoma", "Unequivocal invasion; may be deep."],
      ["IPMN / intraductal papillary neoplasm of bile duct", "IAPN is centered in the ampullary channel."],
    ],
    pitfalls: [
      "Endoscopic biopsy has a high false-negative rate for invasion.",
      "Submit the whole lesion and sample carefully.",
    ],
  },
  {
    id: "si-duod-adenoca",
    organ: "small-intestine",
    name: "Non-ampullary Duodenal Adenocarcinoma",
    group: "Malignant",
    tag: "Malignant",
    site: "First and second parts of the duodenum; ampulla not involved.",
    clinical: [
      "Median age ~60; slight male predominance.",
      "Delayed presentation: pain; occult bleeding 30–40%; obstruction ~1/3.",
      "Often advanced at diagnosis.",
    ],
    criteria: [
      "Invasive gland-forming carcinoma of the duodenum outside the ampulla.",
      "Unequivocal invasion; exclude extension or mucosal colonization by pancreatic/ampullary cancer.",
      "Classify pattern; assess MMR.",
    ],
    histology: [
      "Mostly tubular; also mucinous, poorly cohesive/signet-ring, medullary, adenosquamous, undifferentiated.",
      "~40–50% show gastric or pancreatobiliary morphology; intestinal type resembles colorectal.",
      "Mixed phenotype is common.",
    ],
    ihc: [
      "Intestinal: CDX2, MUC2.",
      "Gastric: MUC5AC, MUC6.",
      "Pancreatobiliary: MUC1.",
      "MMR proteins: required (Lynch screening).",
    ],
    molecular: [
      "MMR deficiency/MSI: hereditary risk and immunotherapy.",
      "ERBB2 amplification/mutation and kinase fusions in a subset.",
    ],
    staging: [
      "UICC TNM. Survival is worse than colorectal cancer but better than pancreaticobiliary cancer.",
      "Examining ≥8 lymph nodes is associated with better survival.",
      "Subtyping (intestinal, gastric, pancreatobiliary) does not significantly affect survival.",
      "PD-1 inhibitors may help MSI-high/MMR-deficient tumors (50% partial response in one study). HER2 testing is useful.",
    ],
    differential: [
      ["Ampullary adenocarcinoma", "Epicenter in the ampulla; gross mapping decides."],
      ["Pancreatic ductal adenocarcinoma", "May colonize duodenal mucosa; correlate imaging and gross findings."],
      ["Metastatic adenocarcinoma", "History, imaging, site-directed IHC."],
      ["Jejunoileal adenocarcinoma", "Establish the segment of origin."],
    ],
    pitfalls: [
      "Mucosal involvement alone does not prove a duodenal primary.",
      "In periampullary lesions, sample the ampulla, pancreas, and bile duct.",
    ],
  },
  {
    id: "si-amp-adenoca",
    organ: "small-intestine",
    name: "Ampullary Adenocarcinoma",
    group: "Malignant",
    tag: "Malignant",
    site: "Ampulla of Vater: ampullary surface, IAPN-associated, or ampullary ductal origin.",
    clinical: [
      "Median age 60s; slight male predominance.",
      "Jaundice, pain, weight loss, bleeding.",
      "FAP and Lynch syndrome are associated.",
    ],
    criteria: [
      "Glandular carcinoma centered in the ampulla with invasion.",
      "Document the epicenter; exclude extension from pancreas or bile duct.",
      "Report invasive tumor size.",
    ],
    histology: [
      "Mostly tubular.",
      "Intestinal type: colorectal-like; goblet, Paneth, neuroendocrine cells may occur.",
      "Pancreatobiliary/gastric type: small glands in desmoplastic stroma.",
      "Hybrid features are common: classify the predominant direction.",
      "Mucinous: >50% extracellular mucin. Poorly cohesive: single cells/cords, signet-ring cells.",
      "Medullary: syncytial sheets, pushing borders, lymphocytes.",
      "Adenosquamous: squamous component >30%.",
      "Rhabdoid undifferentiated: dyscohesive cells with eosinophilic inclusions.",
    ],
    ihc: [
      "Intestinal: CDX2, MUC2.",
      "Pancreatobiliary: MUC1 (not entirely specific).",
      "Squamous part: p63, p40.",
      "SWI/SNF loss in rhabdoid undifferentiated carcinoma.",
      "MMR IHC routinely.",
    ],
    molecular: [
      "MMR deficiency/MSI in ~10–15%.",
      "Advanced disease: consider sequencing for fusions (ALK, FGFR2, NRG1, NTRK, RET, ROS1), BRAF, BRCA1/2, KRAS, PALB2, ERBB2 amplification.",
    ],
    staging: [
      "UICC/AJCC TNM. Because of the anatomy, even a minute invasive focus may be T2 or T3.",
      "5-year survival 40–70% (55% in updated cohorts), better than pancreatic and bile duct cancer.",
      "Lymph node metastasis (up to 60%) is the strongest prognostic factor; extranodal extension is worse.",
      "Other factors: perineural/vascular invasion, margins, tumor budding, pancreatic depth, MUC5AC.",
    ],
    differential: [
      ["Pancreatic ductal adenocarcinoma", "Exclude extension; map the epicenter."],
      ["Distal bile duct adenocarcinoma", "Relation to the common bile duct and channel."],
      ["Non-ampullary duodenal adenocarcinoma", "Needs an ampullary epicenter."],
      ["Metastatic squamous carcinoma", "Pure squamous at the ampulla: exclude metastasis."],
    ],
    pitfalls: [
      "Invasive carcinoma can hide under an adenomatous component.",
      "Do not force an intestinal or pancreatobiliary label on hybrid tumors.",
    ],
  },
  {
    id: "si-ji-adenoma",
    organ: "small-intestine",
    name: "Conventional Jejunoileal Adenoma",
    group: "Benign / Precursor",
    tag: "Non-invasive neoplasm",
    site: "Jejunum or ileum; less common than duodenal adenomas.",
    clinical: [
      "Usually sporadic; FAP and MUTYH-associated polyposis are associated.",
      "Residual adenoma in ~25% of jejunoileal adenocarcinomas: adenoma–carcinoma sequence in a subset.",
    ],
    criteria: [
      "Non-invasive dysplastic glandular epithelium in jejunum or ileum.",
      "No stromal invasion; grade the dysplasia.",
    ],
    histology: ["Limited specific data; features are analogous to colorectal adenomas."],
    ihc: [],
    molecular: [],
    staging: [
      "Likely behaves like colorectal adenoma of the same size.",
      "Risk rises with size, villous component, and high-grade dysplasia (≥20 mm and high-grade predict progression in the duodenum).",
    ],
    differential: [
      ["Reactive / inflammatory atypia", "Correlate with architecture and background injury."],
      ["Adenocarcinoma", "Requires unequivocal invasion."],
    ],
    pitfalls: ["Do not infer subtype-specific IHC or molecular findings."],
  },
  {
    id: "si-pj-polyp",
    organ: "small-intestine",
    name: "Peutz–Jeghers Polyp",
    group: "Benign / Precursor",
    tag: "Hamartomatous polyp",
    site: "Small intestine most often; whole GI tract possible.",
    clinical: [
      "Syndromic (Peutz–Jeghers syndrome) or solitary \"sporadic\".",
      "Intussusception is a hallmark in children.",
      "Syndrome: ~6× risk of any malignancy and ~3× risk of death. Solitary sporadic polyps do not confer that risk and do not recur.",
    ],
    criteria: [
      "Arborizing smooth-muscle core that divides epithelium into lobules.",
      "Normal or near-normal epithelium.",
      "Correlate with clinical history and consider genetic evaluation.",
    ],
    histology: [
      "Branching smooth muscle bundles in a tree-like pattern.",
      "Bland epithelium with no extensive dysplasia.",
      "Epithelial misplacement (prolapse/peristalsis) can extend deep, even to the serosa.",
      "Sporadic: haphazard fibromuscular proliferation around glands, no orderly lobules.",
    ],
    ihc: [],
    molecular: [
      "Germline STK11 variants in PJS (NGS).",
      "Solitary polyp: evaluate for PJS (including mosaicism) before calling it sporadic.",
    ],
    staging: [
      "Not staged.",
      "Consider panenteric endoscopy and genetic counseling for solitary polyps.",
    ],
    differential: [
      ["Adenoma with prolapse", "Dysplasia or serration."],
      ["Invasive adenocarcinoma", "Recognize arborizing muscle and bland epithelium."],
      ["Mucosal prolapse polyp", "Fibromuscular proliferation without the organized arborizing pattern."],
    ],
    pitfalls: [
      "Misplaced epithelium is not carcinoma without cytologic and stromal support.",
      "Small polyps may lack classic architecture.",
      "Do not call a polyp sporadic until PJS is evaluated.",
    ],
  },
  {
    id: "si-ji-adenoca",
    organ: "small-intestine",
    name: "Jejunoileal Adenocarcinoma",
    group: "Malignant",
    tag: "Malignant",
    site: "Jejunum or ileum. Ileal: Crohn disease; jejunal: celiac disease.",
    clinical: [
      "Sixth decade; pain, nausea/vomiting, bleeding, anemia, obstruction.",
      "~65% stage III–IV at presentation.",
      "Median survival ~24 months (vs 74 months for duodenal).",
    ],
    criteria: [
      "Invasive carcinoma of jejunum/ileum with glandular differentiation and/or mucin.",
      "Establish the primary site.",
      "Classify subtype and grade; assess MMR.",
    ],
    histology: [
      "Most resemble colorectal adenocarcinoma, often with luminal necrosis.",
      "Mucinous (>50% mucin), medullary (>50% syncytial with lymphocytes), low-grade tubuloglandular, poorly cohesive (>50%), undifferentiated (rhabdoid, SWI/SNF-deficient), adenosquamous (rare).",
      "Tumor budding, LVI, and serosal involvement are common.",
      "Grade by the least differentiated component (focus lacking glands ≥0.196 mm² = high-grade); medullary is not high-grade.",
    ],
    ihc: [
      "MMR loss: hereditary assessment and immunotherapy selection.",
      "MUC2 in mucinous tumors.",
      "CK7: infrequent in sporadic (20–30%), more common in Crohn-associated.",
      "CDX2+/MUC1− intestinal phenotype: better prognosis. SATB2 ~20% and cannot separate colorectal origin.",
    ],
    molecular: [
      "MMR deficiency/MSI in ~9–31%.",
      "Crohn-associated: IDH1 p.Arg132Cys (~20%); MGMT methylation.",
      "Celiac-associated: MSI/MMR deficiency 50–73% (MLH1 hypermethylation); WNT activation.",
      "Common: TP53, KRAS, APC, PIK3CA, SMAD4.",
    ],
    staging: [
      "UICC TNM. Nodal metastasis is the strongest prognostic factor; ≥8 nodes retrieved predicts better survival.",
      "PD-1 inhibitor activity in MSI-high tumors.",
      "Report budding and LVI separately from grade.",
    ],
    differential: [
      ["Colorectal adenocarcinoma involving small bowel", "Correlate history, imaging, epicenter."],
      ["Metastatic adenocarcinoma", "Exclude a secondary primary, especially colorectal."],
      ["Crohn-related stricture", "Poorly cohesive carcinoma can thicken the wall like a fibroinflammatory stricture."],
      ["Neuroendocrine neoplasm", "Nested/organoid or small-cell pattern; neuroendocrine markers."],
      ["Undifferentiated mimics", "Dedifferentiated carcinoma, lung metastasis, sarcoma, melanoma."],
    ],
    pitfalls: [
      "Crohn-associated poorly cohesive carcinoma may be diffuse without a mass: sample strictures thoroughly.",
    ],
  },
  {
    id: "gas-net",
    organ: "stomach",
    name: "Gastric Neuroendocrine Tumor (ECL-Cell; Types 1–4)",
    group: "Malignant",
    tag: "Well-differentiated NET; behavior by type",
    site: "Type 1 and 2: body/fundus. Type 3 and 4: anywhere.",
    figs: ["gas-net"],
    clinical: [
      "Always check the background flat mucosa: it identifies the type.",
      "Type 1 (70–80%): autoimmune metaplastic atrophic gastritis (AMAG) with hypergastrinemia and ECL-cell hyperplasia; women, 50s–60s; multifocal; 0.5–1.0 cm; usually benign.",
      "Type 2 (rare): MEN1 / Zollinger–Ellison with high gastrin; multifocal, ≤1.5 cm; ~30% metastasize.",
      "Type 3 (10–15%): sporadic, solitary, one third >2 cm; men; mean age ~50; behavior depends on size and depth.",
      "Type 4 (rare): sporadic, large, poorly differentiated; acts as high-grade carcinoma; poor prognosis.",
    ],
    criteria: [
      "WHO 2019: no size criterion for \"tumor\" versus hyperplasia; neoplasia is defined by invasion into the mucosa (lamina propria or muscularis mucosae) or vascular invasion.",
      "Use \"neuroendocrine tumor\"; avoid \"carcinoid\". Older systems: <0.5 mm hyperplasia or in situ, ≥0.5 mm NET (CAP); 0.5 mm–0.5 cm \"microcarcinoid\" (older WHO).",
      "In AMAG most lesions are hyperplasia; if the endoscopist can see it (a nodule), report it as a tumor.",
    ],
    histology: [
      "Type 1: linear and nodular ECL-cell hyperplasia progressing to small intramucosal nests and trabeculae; background of oxyntic atrophy, intestinal and pyloric metaplasia, low-lying lymphocytic inflammation.",
      "Well-differentiated G1: uniform round nuclei with salt-and-pepper chromatin, rare mitoses.",
      "Stage by depth: example nodule 1.2 cm invading submucosa = pT2 (AJCC 8).",
    ],
    ihc: [
      "Chromogranin A highlights ECL-cell hyperplasia and tumor.",
      "Gastrin IHC distinguishes antrum (band of G cells) from corpus (no G cells); helps when site is unlabeled.",
    ],
    molecular: ["Type 2: MEN1. Types 1 and 3: no routine molecular testing."],
    staging: [
      "Type 1: negligible nodal or distant metastasis; endoscopic resection is adequate when feasible; continued surveillance for dysplasia and adenocarcinoma in AMAG.",
      "Type 2: ~30% metastasize. Type 3: staged like carcinoma when large or deeply invasive; metastases common. Type 4: poor prognosis.",
      "AMAG surveillance: no consensus; every 3 years if extensive atrophy (MAPS/AGA).",
    ],
    differential: [
      ["ECL-cell hyperplasia", "Linear or nodular proliferation without invasion; typical background AMAG."],
      ["Oxyntic gland adenoma", "Chromogranin A negative; MUC6 and pepsinogen I positive."],
      ["Neuroendocrine carcinoma (type 4)", "High-grade morphology, necrosis, high Ki-67."],
    ],
    pitfalls: [
      "Missing the background AMAG changes leads to mistyping.",
      "Intestinal metaplasia limited to the corpus should prompt a gastrin stain and the full AMAG constellation.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Figures (numbered by order here)                                     */
/* ------------------------------------------------------------------ */

export type Fig = { id: string; file: string; caption: string; credit: string };

export const figures: Fig[] = [
  { id: "bar-goblet", file: "t01_goblet.jpg", caption: "Foveolar cells (\"fake goblets\", top) versus real goblet cells (bottom), H&E and PAS/AB. Foveolar mucin is PAS-positive and Alcian blue-negative; true goblet cells are Alcian blue-positive.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 84; slide 83 of the same series is credited \"Courtesy of Dr. Elizabeth Montgomery, JHMI\"; slide 84 does not restate it." },
  { id: "bar-nfd", file: "t02_nfd.jpg", caption: "Barrett mucosa, negative for dysplasia: surface maturation, small bland nuclei, preserved polarity. Circle marks a normal basal nuclear position.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 90; original image source not stated on the slide." },
  { id: "bar-lgd", file: "t03_lgd.jpg", caption: "Barrett mucosa, low-grade dysplasia: abrupt transition, loss of surface maturation, enlarged hyperchromatic nuclei.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 98; original image source not stated on the slide." },
  { id: "bar-hgd", file: "t04_hgd.jpg", caption: "Barrett mucosa, high-grade dysplasia: marked nuclear atypia with loss of polarity.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 101; original image source not stated on the slide." },
  { id: "bar-imc", file: "t05_imc.jpg", caption: "Intramucosal adenocarcinoma in Barrett mucosa (pT1a): crowded, back-to-back glands within the lamina propria.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 104; original image source not stated on the slide." },
  { id: "bar-bcd", file: "t06_bcd.jpg", caption: "Basal crypt dysplasia in Barrett mucosa: atypia confined to the base (bracket). Barrett is normally dark; true basal crypt dysplasia is distinct.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 107; original image source not stated on the slide." },
  { id: "bar-p53null", file: "t07_p53null.jpg", caption: "Intramucosal carcinoma in Barrett with p53 null phenotype (complete loss). Absent p53 staining does not exclude dysplasia.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 117; original image source not stated on the slide." },
  { id: "emr-dupmm", file: "t08_dupmm.jpg", caption: "Endoscopic mucosal resection with duplicated muscularis mucosae: tumor between the two layers is still mucosal (pT1a); submucosa begins beneath the original muscularis mucosae.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 121; original image source not stated on the slide." },
  { id: "msi-surface", file: "t09_msi_surface.jpg", caption: "Gastric adenocarcinoma in a Lynch syndrome patient (MSH2/MSH6 lost): tumor with surface dysplasia / cancerization.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Wendy L. Frankel, MD), Part B, slide 7; original image source not stated on the slide." },
  { id: "her2-3", file: "t10_her2_3.jpg", caption: "HER2 3+ gastric adenocarcinoma: strong complete, basolateral, or lateral membranous staining, visible at low magnification.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Wendy L. Frankel, MD), Part B, slide 20; original image source not stated on the slide." },
  { id: "her2-neg", file: "t11_her2_neg.jpg", caption: "HER2 negative: 1+ (faint, partial membrane) and 0 (no reactivity), high power.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Wendy L. Frankel, MD), Part B, slide 22; original image source not stated on the slide." },
  { id: "pdl1", file: "t12_pdl1.jpg", caption: "PD-L1 (22C3): membranous staining in tumor cells and granular staining in inflammatory cells both count toward the combined positive score (CPS).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Wendy L. Frankel, MD), Part B, slide 30; original image source not stated on the slide." },
  { id: "eber", file: "t13_eber.jpg", caption: "EBER in situ hybridization: negative tumor (left) and positive nuclear signal in tumor cells (right).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Wendy L. Frankel, MD), Part B, slide 34; original image source not stated on the slide." },
  { id: "gas-intest", file: "t14_intest.jpg", caption: "Intestinal-type gastric adenoma: surface adenomatous change, smooth cytoplasm, goblet cells, unremarkable deep glands.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part C, slide 45; original image source not stated on the slide." },
  { id: "gas-foveolar", file: "t15_foveolar.jpg", caption: "Foveolar-type gastric adenoma: surface adenomatous change with a foveolar mucin cap; deep glands unremarkable.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part C, slide 48; original image source not stated on the slide." },
  { id: "gas-fgp-dys", file: "t19_fgp.jpg", caption: "Dysplastic fundic gland polyp: surface adenomatous change over a background fundic gland polyp (low-grade dysplasia).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part C, slide 63; original image source not stated on the slide." },
  { id: "gas-pga", file: "t16_pga.jpg", caption: "Pyloric gland adenoma: closely packed tubules with a bland monolayer of cells and ground-glass cytoplasm (left); conventional low-grade dysplasia for comparison (right).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part C, slide 55; original image source not stated on the slide." },
  { id: "gas-pga-ihc", file: "t17_pga_ihc.jpg", caption: "Pyloric gland adenoma: MUC5AC (foveolar) and MUC6 (pyloric) positive; MUC2 and CDX2 negative.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part C, slide 57; original image source not stated on the slide." },
  { id: "gas-oga", file: "t18_oxyntic.jpg", caption: "Oxyntic gland neoplasm: oxyntic glands and chief cells, smooth muscle wisps, no desmoplasia.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part C, slide 60; original image source not stated on the slide." },
  { id: "gas-net", file: "t20_net.jpg", caption: "Type 1 gastric NET (case): endoscopic nodule, chromogranin-positive neoplasm, body-type mucosa confirmed by gastrin stain, well-differentiated G1 cytology, 1.2 cm (pT2).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part C, slide 35; original image source not stated on the slide." },
];

/* ------------------------------------------------------------------ */
/* Lecture-derived panels                                               */
/* ------------------------------------------------------------------ */

export const barrettGrading = {
  head: ["Category", "Key features", "Management (ACG 2016)", "Estimated progression"],
  rows: [
    ["Negative for dysplasia", "Surface maturation, abundant lamina propria, small bland nuclei, polarity intact", "Follow-up in 3–5 years", "0.2–0.5% per year"],
    ["Indefinite", "Neither definitely dysplastic nor reactive; confounding inflammation (3–5% of cases)", "Repeat after acid-suppression optimization in 3–6 months; if again indefinite, 12 months", "Unclear"],
    ["Low-grade dysplasia", "No surface maturation, abrupt transition, larger hyperchromatic nuclei, +/− pseudostratification, polarity intact", "Expert confirmation; ablation preferred over 12-month surveillance; then every 6 months in year 1, annually", "0.7% per year"],
    ["High-grade dysplasia", "Low-grade features plus loss of polarity; atypia out of proportion to inflammation", "Expert confirmation; ablation; every 3 months year 1, every 6 months year 2, then annually", "~7% per year"],
    ["Intramucosal carcinoma (pT1a)", "High-grade features plus luminal necrosis, back-to-back glands, or prominent nucleoli", "Endoscopic therapy if well differentiated with no lymphovascular invasion; same follow-up schedule", "Higher; treated as cancer"],
  ],
};

export const barrettPearls = [
  "Definition (US): endoscopic columnar mucosa ≥1 cm above the gastric folds plus goblet cells. Specialized intestinal metaplasia of the EGJ is used for segments <1 cm.",
  "Report goblet cells on H&E; Alcian blue/PAS adds little. Complete versus incomplete intestinal metaplasia need not be reported.",
  "Fake goblets: foveolar cells with distended mucin vacuoles. Multilayered epithelium has squamous and intestinal features, is not reported, and can mimic Barrett or dysplasia.",
  "Scan at low and medium power; non-dysplastic Barrett is darker near squamous mucosa, so raise the dysplasia threshold at the junction.",
  "Dysplasia is distinct from its surroundings with abrupt transitions; non-dysplastic Barrett shows the orderly four-line pattern.",
  "Other findings to check on every Barrett biopsy: Helicobacter, eosinophilia, candida, and other usual suspects.",
  "Any dysplasia needs review by two pathologists, at least one with GI expertise (poor interobserver agreement).",
  "No ancillary study is endorsed by ACG for routine use; deeper levels, p53, and a second opinion are the practical tools.",
];

export const emrSteps = [
  "Step 1: Identify the layers (epithelium, lamina propria, muscularis mucosae, submucosa). Beware a duplicated muscularis mucosae: pT1a includes the space between the two layers.",
  "Submucosal landmarks: tissue beneath the original muscularis mucosae, large-caliber vessels, submucosal glands.",
  "Step 2: Identify the margins (lateral and deep). EMR artifacts distort the planes, so do not assume an ideal specimen.",
  "Step 3: Assess Barrett, grade of dysplasia, and invasion.",
  "Step 4: Evaluate lateral and deep margins.",
  "Step 5: Look for the second diagnosis (e.g., Helicobacter, eosinophilia, foreign material).",
  "Submucosal lifting agents (e.g., Eleview, Orise) can mimic mucin or amyloid; see the non-tumor page for images.",
  "Sample report: \"Esophagus, EMR: high-grade dysplasia in Barrett esophagus; negative for invasion; all margins uninvolved.\"",
];

export const gastricHer2 = {
  head: ["Feature", "Gastric / GEJ cancer", "Breast cancer"],
  rows: [
    ["Scoring extent", "Biopsy: cluster of ≥5 cells. Resection: ≥10% of cells", ">10% of cells"],
    ["Staining pattern", "Membranous staining counts; completeness not required (often lateral or basolateral)", "Complete circumferential membranous staining"],
    ["Positivity", "~22% overall; intestinal > diffuse; GEJ > gastric", "15–25% (ductal, grade 2/3)"],
    ["Heterogeneity", "Common (5–50%): test the lowest grade, strongest staining area", "Less common"],
    ["Testing algorithm", "IHC first; ISH when IHC 2+", "IHC and ISH comparable"],
    ["Biopsies", "Minimum 5, ideally 6–8 fragments; biopsy, resection, primary, or metastasis all acceptable (repeat if 0/1+/2+ ISH-negative biopsy and resection available)", "—"],
  ],
};

export const gastricBiomarkers = [
  "HER2: scores 0 and 1+ negative, 2+ equivocal (reflex ISH), 3+ positive. Trastuzumab plus chemotherapy improved survival in HER2-positive advanced disease (ToGA, 11.1 versus 13.8 months).",
  "Use the CAP template; specify antibody and probes; IHC then ISH if 2+.",
  "PD-L1 (22C3): qualitative IHC at 20×, at least 100 viable tumor cells, combined positive score = (PD-L1 tumor cells + lymphocytes + macrophages) / viable tumor cells × 100. CPS ≥1 = expression.",
  "PD-L1 counts membranous tumor staining and membranous/cytoplasmic staining in tumor-associated mononuclear inflammatory cells. Ignore nuclear staining, fibroblasts, muscle, and benign epithelium.",
  "MMR / MSI: test advanced, metastatic, or recurrent disease, and anyone who is a PD-1 inhibitor candidate. Loss of MSH2/MSH6 prompts Lynch evaluation.",
  "EBV: ~10%, EBER in situ hybridization; lymphoid stroma, fewer nodal metastases, better prognosis; frequent PD-L1 expression.",
  "Checkpoint inhibition works best in PD-L1-positive, MSI-high, EBV-positive, or high tumor mutational burden tumors.",
];

export const familialGastric = [
  "Lynch syndrome (MLH1, MSH2, MSH6, PMS2): 2–4% of colorectal cancers; autosomal dominant; extracolonic cancers include stomach.",
  "Hereditary diffuse gastric cancer: CDH1 (E-cadherin) or CTNNA1; up to 80% risk by age 80; up to 50% risk of lobular breast cancer in women.",
  "APC-associated polyposis: FAP and attenuated FAP; GAPPS (gastric adenocarcinoma and proximal polyposis of the stomach; APC promoter 1B).",
  "Others: Li–Fraumeni, Peutz–Jeghers, juvenile polyposis, PTEN hamartoma syndrome, BRCA1/2.",
];

export const gastricAdenomaCompare = {
  head: ["Feature", "Intestinal-type adenoma", "Foveolar-type adenoma", "Pyloric gland adenoma", "Oxyntic gland neoplasm"],
  rows: [
    ["Surface adenomatous change", "Yes", "Yes", "+/−", "No"],
    ["Deep gland architecture", "Nonspecific", "Nonspecific", "Closely packed tubules", "Deep cords and clusters"],
    ["Cytoplasm", "Goblet cells, smooth cytoplasm", "Foveolar mucin cap", "Monolayer of cuboidal or columnar cells; ground-glass cytoplasm", "Oxyntic and chief cells"],
    ["Clues around the lesion", "Gastritis, intestinal metaplasia (virtually 100%)", "Fundic gland polyps (FAP)", "Gastritis; intestinal metaplasia 60%", "Smooth muscle wisps; no desmoplasia"],
    ["Size", "<2 cm", "<1 cm", "1–2 cm", "0.2–0.8 cm"],
    ["Location", "Antrum > body/fundus", "Body/fundus > antrum", "Body", "Fundus and cardia"],
    ["Mean age / sex", "60s; M >> F (3:1)", "40s; F = M", "70s; F >> M (3:1)", "60s; F = M"],
    ["High-grade dysplasia / carcinoma", "44% / 24%", "Low risk (<1% carcinoma)", "51% / 12–30%", "Biologically benign (gastric adenocarcinoma of fundic gland type: low malignant potential)"],
    ["Associations", "H. pylori (42%), EMAG (52%), AMAG (19%)", "FAP (70%)", "AMAG (40%); FAP (6%)", "—"],
    ["IHC", "MUC2+, CDX2+; MUC5AC−, MUC6−", "MUC5AC+; MUC6−, MUC2−", "MUC5AC+, MUC6+; MUC2−, CDX2−", "MUC6+; MUC5AC−, MUC2−, CDX2−"],
  ],
};

export const gastricNetTable = {
  head: ["Feature", "Type 1", "Type 2", "Type 3", "Type 4"],
  rows: [
    ["Frequency", "70–80%", "Rare", "10–15%", "Rare"],
    ["Focality / size", "Multifocal; 0.5–1.0 cm", "Multifocal; ≤1.5 cm", "Solitary; variable (one third >2 cm)", "Solitary; large, bulky"],
    ["Setting", "AMAG; high gastrin; achlorhydria", "MEN1; Zollinger–Ellison", "Sporadic", "Sporadic"],
    ["Behavior", "Usually benign", "~30% metastasize", "Depends on size and depth; metastases common", "Poorly differentiated; high-grade carcinoma"],
    ["Demographics", "F >> M; 50s–60s", "M = F; mean age 50", "M > F; mean age 65", "M > F"],
  ],
};

export const amagWorkup = [
  "Ask: is intestinal metaplasia antral or corporal? If unclear, gastrin IHC (antrum = band of G cells; corpus = none or spotty).",
  "Corporal-limited disease: look for the AMAG constellation: oxyntic gland atrophy, intestinal and pyloric metaplasia, low-lying lymphocytic inflammation, linear or nodular ECL-cell hyperplasia (chromogranin).",
  "The antrum is often normal or mildly reactive, with minimal inflammation. H. pylori gastritis, in contrast, shows superficial plasmacytic inflammation.",
  "AMAG consequences: ECL hyperplasia and NET, small intestinal bacterial overgrowth, pernicious anemia (loss of intrinsic factor), and intestinal metaplasia leading to dysplasia and carcinoma.",
];
