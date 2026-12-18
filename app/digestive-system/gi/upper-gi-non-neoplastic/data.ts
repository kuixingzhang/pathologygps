export type OrganId = "foreign" | "esophagus" | "stomach" | "small-intestine";
export type Group =
  | "Foreign material"
  | "Drug injury"
  | "Inflammatory / infectious"
  | "Other pattern";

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
  genetics: string[];
  significance: string[];
  differential: [string, string][];
  pitfalls: string[];
};

export type Fig = { id: string; file: string; caption: string; credit: string };

export const organs: { id: OrganId; n: number; label: string; sub: string }[] = [
  {
    id: "foreign",
    n: 1,
    label: "Foreign Material",
    sub: "Pill fillers, lifting agents, microspheres, binders, iron, deposits",
  },
  {
    id: "esophagus",
    n: 2,
    label: "Esophagus",
    sub: "Hyperkeratotic and eosinophilic patterns",
  },
  {
    id: "stomach",
    n: 3,
    label: "Stomach",
    sub: "Gastritis, gastropathy, medication injury",
  },
  {
    id: "small-intestine",
    n: 4,
    label: "Small Intestine",
    sub: "Malabsorption pattern and its causes",
  },
];

/* ------------------------------------------------------------------ */
/* At a glance                                                          */
/* ------------------------------------------------------------------ */

export const glance: Record<OrganId, string[]> = {
  foreign: [
    "Most foreign material in GI biopsies is inert (pill fillers); the job is to recognize it, avoid over-calling it, and not report it unless it matters.",
    "Crospovidone (purple, coral-like) and microcrystalline cellulose (pale, refractile) are pharmaceutical fillers seen in ~10% of GI specimens; do not report.",
    "Submucosal lifting agents mimic mucin (minutes) and amyloid (weeks; Congo red negative).",
    "Yttrium-90 microspheres: colorless bullseye beads (TheraSphere) or purple beads (SIR-Spheres); cause gastric ulcer after misdirected radiation.",
    "Lanthanum carbonate: histiocytes with granular material in the lamina propria; differential includes oral iron and calcinosis.",
    "Crystal-storing histiocytosis is not foreign material but a clue to a hematolymphoid process.",
  ],
  esophagus: [
    "Hyperkeratotic pattern: reactive change (GERD, EoE), candidiasis, sloughing esophagitis, epidermoid metaplasia.",
    "Candidiasis: >50% of endoscopic impressions are wrong; ~30% have no acute inflammation; pseudohyphae (not yeast buds) mean invasion.",
    "Sloughing esophagitis: intraepithelial splitting, mummified superficial layer, ghost nuclei; usually medication-related and self-limited.",
    "Epidermoid metaplasia (leukoplakia): orthokeratosis and hypergranulosis; shares TP53 and other defects with squamous neoplasia, so surveillance may be worthwhile.",
    "Eosinophilic esophagitis is a clinicopathologic diagnosis made by clinicians; pathologists report intraepithelial eosinophils per HPF (≥15 peak) and the supporting changes.",
  ],
  stomach: [
    "Biopsy antrum and body separately (plus incisura) to classify gastritis and find atrophy and metaplasia.",
    "H&E is excellent for Helicobacter; stain only when H&E is negative but gastritis pattern suggests infection. Medications and prior treatment change distribution.",
    "AMAG is body-predominant: oxyntic atrophy, intestinal and pyloric metaplasia, low-lying lymphocytes, ECL-cell hyperplasia; antrum spared.",
    "Reactive (chemical) gastropathy: foveolar hyperplasia, little inflammation; check bile reflux, NSAIDs, alcohol, and other medications.",
    "Peristomal gastropathy after Billroth II (10–30%) can form polyps or masses that mimic cancer.",
  ],
  "small-intestine": [
    "Malabsorption pattern = intraepithelial lymphocytosis, crypt hyperplasia, and/or villous blunting; it is etiologically nonspecific.",
    "Celiac disease needs clinical, serologic (tTG-IgA), genetic (HLA-DQ2/DQ8), and histologic correlation; absence of DQ2/DQ8 essentially excludes it.",
    "Report IEL count (>25 per 100 enterocytes) and distribution; Marsh scores only on request.",
    "Medication injury: NSAIDs (mild changes, diaphragm disease), olmesartan (can mimic celiac), lanthanum (foreign material).",
    "Always check plasma cells, goblet cells, Paneth cells, and enteroendocrine cells (CVID, autoimmune enteropathy), and the subepithelial collagen band.",
  ],
};

export const rulesHeader = ["Topic", "Foreign material", "Esophagus", "Stomach", "Small intestine"];
export const rules: string[][] = [
  [
    "First question",
    "Is it inert, a drug effect, or a clue to disease?",
    "Which pattern: hyperkeratotic or eosinophilic?",
    "Which distribution: antrum, body, or both?",
    "Which feature: IELs, crypts, villi, or collagen?",
  ],
  [
    "Report it?",
    "Fillers: no. Radiation beads, lanthanum, crystal storage: yes (with context).",
    "Candidiasis with pseudohyphae; EoE counts; epidermoid metaplasia with comment.",
    "Helicobacter, atrophy, metaplasia, AMAG features, drug injury patterns.",
    "Pattern plus a differential list; correlate clinically.",
  ],
  [
    "Key stains",
    "Congo red (amyloid mimic), Prussian blue, polarization.",
    "PAS or GMS only if candida is suspected and not obvious.",
    "Helicobacter IHC (selectively), gastrin, chromogranin.",
    "Trichrome (collagen), CD3 optional; special stains seldom needed.",
  ],
  [
    "Main trap",
    "Calling filler dysplasia, mucin, or amyloid.",
    "Artifactual splitting mimics sloughing.",
    "Reactive change next to ulcer or cancer is nonspecific.",
    "Calling celiac from histology alone.",
  ],
];

/* ------------------------------------------------------------------ */
/* Figures (ordered as they appear on the page)                         */
/* ------------------------------------------------------------------ */

export const figures: Fig[] = [
  { id: "crospovidone", file: "n07_crospovidone.jpg", caption: "Crospovidone: dense purple, coral-like fragments within blood and debris on a biopsy surface.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 34; original image source not stated on the slide." },
  { id: "mcc", file: "n08_mcc.jpg", caption: "Microcrystalline cellulose: pale, refractile rod-shaped and hollow fragments (polarized view).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 35; original image source not stated on the slide." },
  { id: "lift", file: "n09_eleview.jpg", caption: "Submucosal lifting agent (Orise). Top: minutes after injection, pale mucin-like material with vacuolated appearance. Bottom: three months later, hyalinized material in the submucosa.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 132; Pezhouh MK et al., Am J Surg Pathol (in press at the time), as cited on the slide." },
  { id: "lift-ribbons", file: "n25_orise_ribbons.jpg", caption: "Weeks to months after injection: hyalinized, amyloid-like ribbons with a giant-cell reaction (Congo red negative).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 130; slide 132 cites Pezhouh MK et al., Am J Surg Pathol (in press at the time)." },
  { id: "y90", file: "n10_y90.jpg", caption: "Yttrium-90 microspheres in gastric mucosa: TheraSphere (A, B; arrows) and SIR-Spheres (C; purple-black spheres).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slides 139–141; Arnold et al., Am J Surg Pathol (in press at the time); case from Dr. Maryam Pezhouh, Northwestern, as cited on the slides." },
  { id: "y90-pol", file: "n11_y90_pol.jpg", caption: "Yttrium-90 TheraSphere: colorless beads on H&E, bullseye with the condenser in, internal cross under polarized light.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 143; Arnold et al., Am J Surg Pathol (in press at the time), as cited on the slide." },
  { id: "y90-gastritis", file: "n14_yttrium_gastritis.jpg", caption: "Yttrium gastritis/ulcer: dark microspheres scattered through inflamed, eroded gastric mucosa.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Wendy L. Frankel, MD), Part B, slide 54; slide cites South, W J Surg Oncol 2008; Crowder, Am J Surg Pathol 2009; Martin, Clin Colorectal Cancer 2012; Sun, Hum Pathol 2016." },
  { id: "lanthanum-low", file: "n16_lanthanum_low.jpg", caption: "Lanthanum carbonate, low power: normal duodenum (left) versus mucosa with a cellular, expanded lamina propria (right).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part C, slide 102; original image source not stated on the slide." },
  { id: "lanthanum-high", file: "n17_lanthanum_high.jpg", caption: "Lanthanum carbonate, high power: histiocytes with granular, pink-gray deposits in the lamina propria.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part C, slide 104; original image source not stated on the slide." },
  { id: "iron-colchicine", file: "n12_ironpill.jpg", caption: "Iron pill gastritis (brown-gold crystalline material with surface injury) and colchicine effect (apoptosis and ring mitoses).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Wendy L. Frankel, MD), Part B, slide 51; original image source not stated on the slide." },
  { id: "csh", file: "n26_csh.jpg", caption: "Crystal-storing histiocytosis in the stomach: histiocytes packed with eosinophilic, fibrillary cytoplasmic inclusions.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 135; original image source not stated on the slide." },
  { id: "candida", file: "n01_candida.jpg", caption: "Esophageal candidiasis: detached parakeratotic layer with organisms (arrows) and mild inflammation.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 18; original image source not stated on the slide." },
  { id: "pseudohyphae", file: "n02_pseudohyphae.jpg", caption: "Candida pseudohyphae in the superficial squamous layer: the finding that signifies tissue invasion.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 20; original image source not stated on the slide." },
  { id: "kerat", file: "n03_kerat.jpg", caption: "Hyperkeratosis types: parakeratosis (retained nuclei, left) and orthokeratosis (no nuclei, right).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 15; original image source not stated on the slide." },
  { id: "eoe-normal", file: "n04_eoe.jpg", caption: "Normal esophageal squamous mucosa (left) versus esophageal eosinophilia pattern (right): basal zone hyperplasia and intraepithelial eosinophils.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 52; original image source not stated on the slide." },
  { id: "eoe-degran", file: "n05_degran.jpg", caption: "Eosinophilic esophagitis: increased, degranulated eosinophils; boxed area shows an eosinophil cluster (microabscess).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 53; original image source not stated on the slide." },
  { id: "eoe-sclerotic", file: "n06_sclerotic.jpg", caption: "Normal lamina propria (left) versus sclerotic lamina propria in EoE (right).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part A, slide 55; original image source not stated on the slide." },
  { id: "hp-gastritis", file: "n24_hp_gastritis.jpg", caption: "Chronic gastritis, Helicobacter associated: antral (left) and body (right) biopsies.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Wendy L. Frankel, MD), Part B, slide 73; original image source not stated on the slide." },
  { id: "hp-ihc", file: "n19_hp_ihc.jpg", caption: "Helicobacter immunostain, antrum (negative) and body (positive organisms). Prior antibiotics and PPIs alter distribution.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Wendy L. Frankel, MD), Part B, slide 62; original image source not stated on the slide." },
  { id: "peristomal", file: "n18_peristomal.jpg", caption: "Peristomal gastropathy: foveolar hyperplasia with cystic dilatation and regenerative change.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Wendy L. Frankel, MD), Part B, slide 45; original image source not stated on the slide." },
  { id: "gave", file: "n15_gave.jpg", caption: "Gastric antral vascular ectasia (watermelon stomach): endoscopic stripes and histology with tortuous foveolae and ectatic capillaries.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Wendy L. Frankel, MD), Part B, slide 55; original image source not stated on the slide." },
  { id: "mycophenolate", file: "n13_mycophenolate.jpg", caption: "Mycophenolate injury (GVHD-like): acute inflammation, apoptosis, dilated glands, and ulcer.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Wendy L. Frankel, MD), Part B, slide 52; original image source not stated on the slide." },
  { id: "marsh", file: "n20_marsh.jpg", caption: "Celiac disease, Marsh 3a: villous blunting with crypt hyperplasia and increased intraepithelial lymphocytes (arrowheads).", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part C, slide 87; original image source not stated on the slide." },
  { id: "cvid", file: "n21_cvid.jpg", caption: "Common variable immunodeficiency: intraepithelial lymphocytosis and absence of plasma cells in the lamina propria.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part C, slide 119; original image source not stated on the slide." },
  { id: "aie", file: "n22_aie.jpg", caption: "Autoimmune enteropathy: absence of goblet cells in villi and crypts.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part C, slide 125; original image source not stated on the slide." },
  { id: "collagenous", file: "n23_collagenous.jpg", caption: "Collagenous enteritis: abnormal subepithelial collagen band and subepithelial cleft.", credit: "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Dora Lam-Himlin, MD, Wendy L. Frankel, MD, and Christina A. Arnold, MD), Part C, slide 130; original image source not stated on the slide." },
];

/* ------------------------------------------------------------------ */
/* Panels                                                               */
/* ------------------------------------------------------------------ */

export const foreignCompare = {
  head: ["Material", "H&E appearance", "Polarized light", "Special stains / clues", "Report?"],
  rows: [
    ["Crospovidone", "Dense purple-blue, coral-like or serpiginous fragments", "—", "Often with blood or debris; no tissue reaction", "No (inert; ~10%)"],
    ["Microcrystalline cellulose", "Pale gray-pink rods, plates, hollow forms", "Refractile (polarized view, Figure 2)", "No tissue reaction", "No (inert)"],
    ["Lifting agents (Eleview, Orise)", "Minutes: pale vacuolated mucin-like material. Weeks: hyalinized pink ribbons with giant cells", "Not diagnostic", "Congo red negative (amyloid mimic)", "Mention if confusing; clinical history"],
    ["Yttrium-90 microspheres", "TheraSphere: colorless 20–30 µm beads with bullseye. SIR-Spheres: 20–60 µm purple beads", "Internal cross (TheraSphere)", "Ulcer or gastritis with radiation injury; check history", "Yes, with injury"],
    ["Lanthanum carbonate", "Histiocytes with granular pink-gray deposits in lamina propria", "Variable", "Prussian blue +/−, CD68+, PAS +/− faint, von Kossa −/+, trichrome +/−, AFB−, GMS−", "Yes (clinical significance unclear)"],
    ["Iron pill", "Brown-gold crystalline material on surface with erosion", "—", "Prussian blue positive; injured epithelium", "Yes (iron pill gastritis)"],
    ["Crystal-storing histiocytosis", "Histiocytes with eosinophilic fibrillary inclusions", "—", "CD68+; AE1/3 and S100 negative; CD3/CD20 to look for lymphoma", "Yes; recommend work-up"],
  ],
};

export const esophagusHyperkeratotic = [
  "Checklist: reactive change (GERD, EoE), candidiasis, sloughing esophagitis, epidermoid metaplasia.",
  "Normal esophagus: basal layer 1–2 cells thick; papillae in the lower third of the epithelium.",
  "Parakeratosis has retained nuclei; orthokeratosis has none.",
  "Candidiasis: ~5% of esophageal specimens; >95% of pseudohyphae sit in superficial detached parakeratosis.",
];

export const esophagusEosinophilia = [
  "ACG 2013: EoE is a clinicopathologic diagnosis by clinicians: symptoms, peak eosinophils typically >15 per HPF, eosinophilia limited to the esophagus and persistent after PPI, other causes excluded; response to diet or steroids supportive.",
  "Differential of eosinophilia: GERD, achalasia, drug reaction, celiac disease, Crohn disease, infection, graft-versus-host disease, hypereosinophilic syndrome, vasculitis, pemphigoid vegetans, photodynamic therapy, connective tissue disease.",
  "Reporting (quick method): scan all tissue; report the densest intraepithelial eosinophils per HPF including degranulated forms; give proximal versus distal distribution; compare with prior material.",
  "Scoring system (EoEHSS): eosinophil density, basal zone hyperplasia (>15% thickness), eosinophil abscesses, surface layering, dilated intercellular spaces, surface alteration, dyskeratotic cells, lamina propria fibrosis.",
  "PPI-responsive esophageal eosinophilia looks like EoE but normalizes with PPI; its relationship to EoE and GERD is debated.",
];

export const gastricBiopsyProtocol = [
  "Sample greater and lesser curvatures of the antrum, the incisura angularis, and the body: yields H. pylori, atrophy, and metaplasia.",
  "Body biopsies are needed to recognize diffuse corporal atrophic (autoimmune) gastritis. Compare antrum with body to identify multifocal atrophic gastritis.",
  "Correlation between endoscopic and histologic findings is poor; lesion-only sampling misses background disease.",
  "Cancer risk rises with intestinal metaplasia and atrophy, so identify and report them.",
];

export const gastritisCompare = {
  head: ["Feature", "Diffuse antral-predominant (DAG)", "Multifocal atrophic (MAG/EMAG)", "Diffuse corporal atrophic (AMAG)"],
  rows: [
    ["Distribution", "Antrum", "Antrum and body", "Body and fundus"],
    ["Etiology", "H. pylori", "H. pylori, genetics, diet, environment", "Autoimmune / genetic"],
    ["Ulcer", "Duodenal, pyloric", "Gastric", "None"],
    ["Metaplasia / cancer risk", "No (rare intestinal metaplasia)", "Yes", "Yes"],
    ["Acid / gastrin", "Normal or ↑ / normal", "↓ / normal or ↑", "↓ / ↑"],
    ["Autoantibodies / pernicious anemia", "No", "No", "Yes"],
  ],
};

export const hpyloriPractice = [
  "Review H&E at low and high power first; sensitivity of H&E is high. Up-front special stains are not cost-effective.",
  "Do not stain when organisms are visible on H&E, the biopsy is normal or near normal, there is reactive gastropathy, the clinician asked without histologic findings, or the biopsy is esophageal Barrett.",
  "Stain (immunohistochemistry) when H&E is negative and there is chronic active gastritis, a moderate to dense lymphoplasmacytic infiltrate with lymphoid aggregates, or mild inactive gastritis with a history of H. pylori, gastric ulcer, MALT lymphoma, or adenocarcinoma.",
  "Negative gastritis: consider sampling, PPI redistribution (check parietal cells), recent antibiotics, reactive gastropathy, focally enhanced gastritis, other infection, or non-infectious causes (autoimmune, lymphocytic, Crohn).",
  "Round (coccoid) organisms after therapy are not invasive; \"invasive\" H. pylori are not intracellular and not resistant to therapy.",
];

export const smallBowelChecklist = [
  "Celiac disease (gluten-sensitive enteropathy).",
  "Non-gluten protein enteropathy.",
  "Medications: NSAIDs, olmesartan, lanthanum carbonate.",
  "Small intestinal bacterial overgrowth (SIBO).",
  "Tropical sprue.",
  "Common variable immunodeficiency (CVID).",
  "Autoimmune enteropathy.",
  "Collagenous enteritis (collagenous sprue).",
];

export const marshTable = {
  head: ["Marsh type", "Histology"],
  rows: [
    ["0", "Normal mucosa"],
    ["1", "Increased intraepithelial lymphocytes (IELs)"],
    ["2", "IELs plus crypt hyperplasia"],
    ["3a / 3b / 3c", "Villous blunting: mild / moderate / total atrophy"],
  ],
};

export const malabsorptionReporting = [
  "Mild pattern (e.g., mild IEL with preserved architecture): nonspecific; differential includes SIBO, NSAIDs and olmesartan, peptic injury, celiac disease, infection.",
  "Severe pattern (near-total villous atrophy, crypt hyperplasia, marked IEL, lamina propria expansion): celiac disease, hypersensitivity (non-gluten protein), olmesartan, autoimmune enteropathy, CVID, tropical sprue, others.",
  "End the note with the differential and a recommendation for clinical, serologic, and genetic correlation.",
];

/* ------------------------------------------------------------------ */
/* Entities                                                             */
/* ------------------------------------------------------------------ */

export const entities: Entity[] = [
  /* ========================== FOREIGN MATERIAL ======================= */
  {
    id: "fm-crospovidone",
    organ: "foreign",
    name: "Crospovidone (Pharmaceutical Filler)",
    group: "Foreign material",
    tag: "Inert; do not report",
    site: "Any GI level; stomach, small bowel, colon.",
    figs: ["crospovidone"],
    clinical: [
      "Binder and disintegrant widely used in tablets and consumables.",
      "Incidence of crospovidone and MCC combined: ~10% of GI specimens.",
      "Usually lying in debris, blood, or mucus on the surface; patient is on pills.",
    ],
    criteria: [
      "Dense purple-blue fragments with a coral-like or lacelike outline.",
      "No cellular reaction in the mucosa.",
    ],
    histology: [
      "Basophilic, serpiginous or fragmented granular material.",
      "Often admixed with hemorrhage, fibrin, or mucus.",
      "Must be separated from mucin, calcification, and bacterial or fungal colonies.",
    ],
    ihc: ["Special stains are rarely needed; use GMS or Gram if organisms are in the differential."],
    genetics: [],
    significance: [
      "Biologically inert; do not report.",
      "Mention only if it could be confused with a lesion or infection.",
    ],
    differential: [
      ["Mucin / mucin pools", "Wispy, pale, not dense purple."],
      ["Fungal or bacterial colonies", "Organisms are discrete and stain with GMS or Gram."],
      ["Calcification or other crystals", "Different color and texture; von Kossa."],
    ],
    pitfalls: ["Do not mistake dense purple fragments for dysplastic epithelium or tissue debris."],
  },
  {
    id: "fm-mcc",
    organ: "foreign",
    name: "Microcrystalline Cellulose (MCC)",
    group: "Foreign material",
    tag: "Inert; do not report",
    site: "Any GI level.",
    figs: ["mcc"],
    clinical: [
      "Common tablet filler and anticaking agent.",
      "Incidence, with crospovidone, ~10% of GI specimens.",
    ],
    criteria: [
      "Pale gray, pink, or colorless rods, plates, and hollow polygonal forms.",
      "Strongly refractile under polarized light.",
    ],
    histology: [
      "Angular fragments, often fibrous or woody-looking, lying in the lumen or on the surface.",
      "No inflammatory response.",
    ],
    ihc: ["Polarization is the quickest confirmation."],
    genetics: [],
    significance: ["Biologically inert; do not report."],
    differential: [
      ["Plant material (vegetable matter)", "Cell walls and cellular structure."],
      ["Suture or surgical material", "History; fibers or knots."],
      ["Crospovidone", "Basophilic, not pale and refractile."],
    ],
    pitfalls: ["Large collections can distort the tissue; avoid over-interpretation."],
  },
  {
    id: "fm-lift",
    organ: "foreign",
    name: "Submucosal Lifting Agents (Eleview, Orise)",
    group: "Foreign material",
    tag: "Mimics mucin, then amyloid",
    site: "Submucosa of endoscopic mucosal resection and submucosal dissection specimens.",
    figs: ["lift", "lift-ribbons"],
    clinical: [
      "Injected under sessile lesions to make them polypoid for resection.",
      "Appearance depends on time since injection.",
    ],
    criteria: [
      "Minutes: pale, vacuolated, mucin-like material in the submucosa.",
      "Weeks to months: hyalinized pink ribbons with a foreign-body giant-cell reaction.",
    ],
    histology: [
      "Early: bubbly pale-blue to gray material that can look like extravasated mucin.",
      "Late: amorphous eosinophilic, hyalinized, amyloid-like ribbons with multinucleated giant cells.",
    ],
    ihc: ["Congo red is negative (rules out amyloid)."],
    genetics: [],
    significance: [
      "Avoid calling mucinous carcinoma or amyloidosis.",
      "Note the history of prior injection on re-excision or scar specimens.",
    ],
    differential: [
      ["Mucinous carcinoma / extravasated mucin", "No malignant epithelium; vacuolated bubbly material and recent injection."],
      ["Amyloid", "Congo red negative; giant-cell reaction."],
      ["Fat necrosis / other foreign material", "Vacuoles are not lipid."],
    ],
    pitfalls: ["Clinical history of EMR and lifting agent is the key clue."],
  },
  {
    id: "fm-y90",
    organ: "foreign",
    name: "Yttrium-90 Microspheres (TheraSphere, SIR-Spheres)",
    group: "Foreign material",
    tag: "Radioembolization beads; gastric ulcer",
    site: "Stomach and duodenum after misdirected embolization; also liver.",
    figs: ["y90", "y90-pol", "y90-gastritis"],
    clinical: [
      "Internal radiation for unresectable hepatic malignancy (e.g., hepatocellular carcinoma, metastatic colorectal cancer).",
      "Extrahepatic radiation complication: gastric ulcer in ~11%.",
      "Patient presents weeks to months later with pain, bleeding, or ulcer.",
    ],
    criteria: [
      "TheraSphere (HCC): 20–30 µm, colorless glass beads with a bullseye (condenser in) and internal cross under polarized light.",
      "SIR-Spheres (metastatic colorectal cancer to liver): 20–60 µm, purple beads.",
    ],
    histology: [
      "Rounded refractile beads within the mucosa, submucosa, or ulcer base.",
      "Radiation injury: ulcer, atypical regenerative epithelium, fibrosis, vascular changes.",
    ],
    ihc: ["Polarized light and condenser maneuver highlight TheraSphere beads."],
    genetics: [],
    significance: [
      "Report the beads and the related injury; correlate with embolization history.",
      "May prompt dose or technique review.",
    ],
    differential: [
      ["Peptic ulcer or H. pylori ulcer", "Beads and radiation changes; history."],
      ["Other bead-like material", "Size, color, and polarization pattern."],
      ["Medication gastropathy", "No refractile beads."],
    ],
    pitfalls: [
      "Colorless TheraSphere beads can be missed without polarized light.",
      "Radiation atypia can mimic dysplasia: use clinical history.",
    ],
  },
  {
    id: "fm-lanthanum",
    organ: "foreign",
    name: "Lanthanum Carbonate Deposits",
    group: "Foreign material",
    tag: "Phosphate binder; histiocytic reaction",
    site: "Stomach, duodenum (and elsewhere in the GI tract).",
    figs: ["lanthanum-low", "lanthanum-high"],
    clinical: [
      "Non-aluminum, non-calcium phosphate binder in dialysis patients with end-stage renal disease.",
      "Binds phosphate to form an insoluble complex excreted in stool.",
      "Long-term consequences unknown.",
    ],
    criteria: [
      "Foreign material in the lamina propria with a histiocytic reaction.",
      "Granular pink-gray deposits in macrophages.",
    ],
    histology: [
      "Expanded lamina propria with histiocytes containing granular or amorphous pink-gray material.",
      "Mucosal architecture may be preserved or show mild malabsorption-pattern change.",
    ],
    ihc: [
      "CD68 positive; Prussian blue +/− (variable); PAS +/− (faint); von Kossa −/+ (few cases); trichrome +/−.",
      "AFB and GMS negative.",
    ],
    genetics: [],
    significance: ["Clinical significance unclear; report with drug history."],
    differential: [
      ["Oral iron deposits", "Strongly Prussian blue positive; brown pigment."],
      ["Mucosal calcinosis", "von Kossa positive."],
      ["Mycobacterial or fungal histiocytosis", "AFB, GMS positive."],
      ["Whipple disease", "PAS-positive diastase-resistant macrophages."],
    ],
    pitfalls: ["Clues are a patient with renal failure and an unusual histiocytic infiltrate."],
  },
  {
    id: "fm-iron",
    organ: "foreign",
    name: "Iron Pill Gastritis",
    group: "Foreign material",
    tag: "Drug injury; pigment",
    site: "Stomach (also esophagus and small bowel).",
    figs: ["iron-colchicine"],
    clinical: [
      "Oral iron tablets; erosive injury where tablets lodge.",
      "Epigastric pain or bleeding.",
    ],
    criteria: [
      "Brown-gold crystalline or amorphous iron on the surface or in the lamina propria with epithelial injury.",
    ],
    histology: [
      "Erosion, reactive epithelium, mucin depletion.",
      "Yellow-brown, refractile crystals on the surface; possible macrophages with pigment.",
    ],
    ihc: ["Prussian blue highlights iron (blue)."],
    genetics: [],
    significance: ["Report as iron pill injury and correlate with medication use."],
    differential: [
      ["Hemosiderin (old bleeding)", "Within macrophages, not surface crystals."],
      ["Bile or food pigment", "Prussian blue negative."],
      ["Lanthanum", "Different staining profile."],
    ],
    pitfalls: ["Do not overlook iron when erosion is unexplained."],
  },
  {
    id: "fm-csh",
    organ: "foreign",
    name: "Crystal-Storing Histiocytosis (Mimic)",
    group: "Other pattern",
    tag: "Not foreign material; signals hematolymphoid disease",
    site: "Stomach (and other GI sites).",
    figs: ["csh"],
    clinical: [
      "Often mass or plaques on endoscopy.",
      "Almost always associated with a hematolymphoid process (lymphoma, plasma cell neoplasm); also inflammatory disease or medications such as clofazimine.",
    ],
    criteria: [
      "Macrophages with eosinophilic, fibrillary cytoplasmic inclusions (usually kappa light chains).",
    ],
    histology: [
      "Sheets of histiocytes with abundant eosinophilic cytoplasm and needle-like or fibrillary crystals.",
      "May obscure an underlying lymphoma.",
    ],
    ihc: ["CD68 positive in histiocytes; CD3/CD20 critical to find lymphoma; AE1/3 and S100 negative."],
    genetics: [],
    significance: [
      "Recommend work-up: imaging for lymphadenopathy, hepatosplenomegaly, or masses; CBC; serum and urine protein electrophoresis; bone marrow biopsy if indicated.",
    ],
    differential: [
      ["Granular cell tumor, histiocytic lesions", "S100 positive (granular cell tumor); crystals absent."],
      ["Carcinoma or signet-ring cells", "Keratin negative."],
      ["Russell bodies / plasma cell neoplasm", "Immunoglobulin restriction."],
    ],
    pitfalls: ["Looking only at the histiocytes and not searching for the lymphoproliferative disorder."],
  },

  /* ============================== ESOPHAGUS ========================== */
  {
    id: "eso-candida",
    organ: "esophagus",
    name: "Esophageal Candidiasis",
    group: "Inflammatory / infectious",
    tag: "Hyperkeratotic pattern",
    site: "Esophageal squamous mucosa.",
    figs: ["candida", "pseudohyphae"],
    clinical: [
      "~5% of esophageal specimens; endoscopic impression is wrong in more than half (white plaques or ulcers are the correct ones).",
      "Risks: immunosuppression, inhaled steroids, antibiotics, diabetes, stasis.",
    ],
    criteria: [
      "Pseudohyphae within detached superficial parakeratosis (>95%).",
      "Yeast buds alone are clinically unimportant and need not be reported.",
      "Candidiasis when no inflammation is present versus candida esophagitis when inflammation is present.",
    ],
    histology: [
      "~70% have acute inflammation (usually focal and superficial); ~30% have none.",
      "Other clues: lymphocytosis, dead keratinocytes, bacterial overgrowth, hyperkeratosis.",
    ],
    ihc: ["PAS or GMS confirms organisms when suspected."],
    genetics: [],
    significance: ["Pseudohyphae signify tissue invasion; treat per clinical context."],
    differential: [
      ["GERD / EoE", "Reactive change without organisms."],
      ["Sloughing esophagitis", "No pseudohyphae; intraepithelial splitting."],
      ["Epidermoid metaplasia", "Orthokeratosis with hypergranulosis."],
    ],
    pitfalls: [
      "Absence of acute inflammation does not exclude candidiasis.",
      "Look carefully at the detached parakeratotic layer.",
    ],
  },
  {
    id: "eso-sloughing",
    organ: "esophagus",
    name: "Sloughing Esophagitis (Esophagitis Dissecans Superficialis)",
    group: "Drug injury",
    tag: "Hyperkeratotic pattern; usually self-limited",
    site: "Middle and distal esophagus.",
    clinical: [
      "Endoscopy: peeling of squamous mucosa over >2 cm.",
      "Associations: medications (anti-epileptics, SSRIs, opiates, benzodiazepines, bisphosphonates, NSAIDs, antibiotics), polypharmacy, chronic debilitation, bullous dermatoses, motility disorders, physical or thermal injury, autoimmune disease.",
      "Most resolve spontaneously with no specific therapy.",
    ],
    criteria: [
      "Fragmented squamous mucosa with intraepithelial cystic degeneration.",
      "Mummified superficial layer, ghost nuclei, hyperkeratosis.",
    ],
    histology: [
      "Intraepithelial splitting with a detached, eosinophilic superficial layer.",
      "Inflammation is not prominent.",
    ],
    ihc: [],
    genetics: [],
    significance: ["Supports a clinicopathologic diagnosis; comment on associated medications."],
    differential: [
      ["Artifactual splitting", "Artifact from handling mimics sloughing; look for degeneration and mummification."],
      ["Candidiasis", "Pseudohyphae."],
      ["Pemphigus / bullous disease", "Acantholysis; immunofluorescence."],
    ],
    pitfalls: ["Do not over-call artifactual splitting as sloughing esophagitis."],
  },
  {
    id: "eso-epidermoid",
    organ: "esophagus",
    name: "Epidermoid Metaplasia (Esophageal Leukoplakia)",
    group: "Other pattern",
    tag: "Preneoplastic",
    site: "Upper and middle esophagus.",
    figs: ["kerat"],
    clinical: [
      "Risk factors: tobacco, alcohol, head and neck pathology, distal dysmotility (including scleroderma).",
      "Endoscopy: white plaque that cannot be rubbed off.",
    ],
    criteria: ["Orthokeratosis and hypergranulosis."],
    histology: [
      "Compact orthokeratosis with a prominent granular layer.",
      "Epithelium without significant atypia.",
    ],
    ihc: [],
    genetics: ["Shares genetic defects with squamous neoplasia (TP53, PIK3CA, EGFR, MYCN, HRAS, TERT promoter); TP53 mutation correlates with progression to high-grade dysplasia or carcinoma."],
    significance: [
      "Preneoplastic: associated with squamous neoplasia; periodic surveillance may be worthwhile.",
      "Sample note: orthokeratosis and hypergranulosis, compatible with epidermoid metaplasia (esophageal leukoplakia).",
    ],
    differential: [
      ["Squamous dysplasia", "Cytologic and architectural atypia."],
      ["Reactive hyperkeratosis (GERD, EoE)", "Different distribution; basal zone hyperplasia."],
      ["Candidiasis", "Parakeratosis with pseudohyphae."],
    ],
    pitfalls: ["Hyperkeratosis types: orthokeratosis (no nuclei) versus parakeratosis (retained nuclei); see Figure 14."],
  },
  {
    id: "eso-eoe",
    organ: "esophagus",
    name: "Eosinophilic Esophagitis and the Esophageal Eosinophilia Pattern",
    group: "Inflammatory / infectious",
    tag: "Clinicopathologic diagnosis",
    site: "Entire esophagus; proximal biopsies are important.",
    figs: ["eoe-normal", "eoe-degran", "eoe-sclerotic"],
    clinical: [
      "EoE: young white men with asthma or allergies; dysphagia (adults), vomiting (children); food impaction.",
      "Endoscopy: trachealization, felinization, furrowing.",
      "Treatment: diet modification, topical steroids. GERD: overweight adult men; changes mostly distal; acid-lowering therapy.",
    ],
    criteria: [
      "Peak eosinophil count typically >15 intraepithelial eosinophils per HPF.",
      "Eosinophilia must be limited to the esophagus, persist after PPI trial, and have other causes excluded.",
      "Diagnosis is made by clinicians; the pathologist reports the pattern and counts.",
    ],
    histology: [
      "Basal zone hyperplasia, dilated intercellular spaces, eosinophil microabscesses (≥4 clustered), surface layering.",
      "Degranulated eosinophils; sclerotic lamina propria (soft, nonspecific features).",
    ],
    ihc: [],
    genetics: [],
    significance: [
      "Quick reporting: scan all tissue, report intraepithelial eosinophils per HPF in the densest field (include degranulated), give proximal versus distal distribution, and compare with prior material.",
      "Sample note with history: over 80 intraepithelial eosinophils per HPF in proximal esophagus supports a clinicopathologic diagnosis of EoE.",
      "Without history: describe the eosinophilic pattern and state that GERD versus EoE are among the considerations.",
    ],
    differential: [
      ["GERD", "Lower counts, distal predominance, response to acid suppression."],
      ["PPI-responsive esophageal eosinophilia", "Normalizes with PPI; controversial entity."],
      ["Other causes", "Achalasia, drug reaction, celiac disease, Crohn disease, infection, GVHD, hypereosinophilic syndrome, vasculitis."],
    ],
    pitfalls: [
      "No single eosinophil threshold is diagnostic: do not render EoE without clinical correlation.",
      "Include degranulated eosinophils in the count.",
    ],
  },

  /* ================================ STOMACH ========================== */
  {
    id: "gas-hp",
    organ: "stomach",
    name: "Helicobacter pylori Gastritis",
    group: "Inflammatory / infectious",
    tag: "Most common infectious gastritis",
    site: "Antrum, and body if multifocal.",
    figs: ["hp-gastritis", "hp-ihc"],
    clinical: [
      "Gram-negative curved flagellated bacillus; ~90% prevalence in developing countries, 20–30% of adults by age 50 in industrialized countries (declining).",
      "Associated with: chronic non-atrophic gastritis (90–100%), chronic atrophic gastritis (75–100%), MALT lymphoma (90+%), duodenal ulcer (80+%), gastric ulcer (~50%), adenocarcinoma.",
      "Nobel Prize 2005 (Marshall and Warren).",
    ],
    criteria: [
      "Chronic active gastritis with dense lymphoplasmacytic infiltrate, often superficial (\"top-heavy\"), lymphoid aggregates, neutrophils.",
      "Organisms in the mucus along the foveolar surface.",
    ],
    histology: [
      "Intestinal metaplasia and multifocal atrophy with long-standing disease.",
      "After PPI: organisms redistribute to the body. After antibiotics: round (coccoid) forms and focal inflammation.",
      "H. heilmannii: longer tightly coiled organisms, antral, less severe gastritis, same treatment, cross-reacts with IHC.",
    ],
    ihc: [
      "H. pylori immunostain is more specific than histochemical stains and avoids repeats for other bacteria.",
      "Use selectively (see practice points).",
    ],
    genetics: [],
    significance: [
      "Report organism presence, activity, atrophy, and intestinal metaplasia.",
      "Sample note when H&E and IHC are negative: \"very suspicious for H. pylori; clinical correlation with laboratory tests suggested.\"",
    ],
    differential: [
      ["Reactive gastropathy", "Little inflammation, foveolar hyperplasia."],
      ["Autoimmune gastritis", "Body-predominant, low-lying lymphocytes, spared antrum."],
      ["Lymphocytic gastritis", ">25 intraepithelial lymphocytes per 100 epithelial cells."],
      ["Crohn disease", "Focally enhanced gastritis, granulomas."],
    ],
    pitfalls: [
      "Previous antibiotics, PPIs, or recent unrelated antibiotics change distribution and may make the stain negative despite infection.",
      "Report minimal gastritis with caution; no data support routine up-front stains in normal biopsies.",
    ],
  },
  {
    id: "gas-amag",
    organ: "stomach",
    name: "Autoimmune Metaplastic Atrophic Gastritis (AMAG)",
    group: "Inflammatory / infectious",
    tag: "Body-predominant atrophy",
    site: "Body and fundus; antrum spared.",
    clinical: [
      "Immune destruction of parietal cells: achlorhydria, hypergastrinemia, ECL-cell hyperplasia; loss of intrinsic factor causes pernicious anemia.",
      "Other names: diffuse corporal atrophic gastritis, autoimmune chronic atrophic gastritis.",
      "Consequences: type 1 gastric NET, small intestinal bacterial overgrowth, intestinal metaplasia to dysplasia and carcinoma.",
    ],
    criteria: [
      "Constellation in the body/fundus: oxyntic gland atrophy, intestinal metaplasia, pyloric metaplasia, low-lying lymphocytic inflammation, linear or nodular ECL-cell hyperplasia.",
      "Antrum normal or mildly reactive; gastrin IHC confirms antrum versus corpus.",
    ],
    histology: [
      "Bottom-heavy chronic inflammation; moderate to marked atrophy; decreased parietal cells.",
      "Metaplasia: intestinal, antral (pyloric), pancreatic acinar.",
      "Difference from H. pylori: low-lying lymphocytes versus superficial plasmacytic inflammation.",
    ],
    ihc: [
      "Gastrin: negative in corpus (confirms body), band of G cells in the antrum.",
      "Chromogranin: linear or nodular ECL-cell hyperplasia (≥5 cells).",
    ],
    genetics: [],
    significance: [
      "ECL hyperplasia may become neuroendocrine tumor (see the tumor page); surveillance consensus is lacking (every 3 years if extensive atrophy).",
      "When to consider AMAG: any intestinal metaplasia in the corpus.",
    ],
    differential: [
      ["H. pylori multifocal atrophic gastritis", "Antral involvement and neutrophils; organisms."],
      ["Reactive gastropathy", "Foveolar hyperplasia without atrophy."],
    ],
    pitfalls: ["Do not call antral intestinal metaplasia AMAG; check site and use gastrin."],
  },
  {
    id: "gas-reactive",
    organ: "stomach",
    name: "Reactive (Chemical) Gastropathy",
    group: "Drug injury",
    tag: "Very common pattern",
    site: "Antrum most often.",
    clinical: [
      "Etiologies: bile reflux, NSAIDs and other medications, alcohol, portal hypertensive gastropathy, GAVE, AMAG (antrum).",
      "H. pylori is less likely but can coexist.",
    ],
    criteria: [
      "Foveolar hyperplasia, regenerative change, little inflammation, mucin depletion.",
    ],
    histology: [
      "Erosions, focal acute inflammation, edema, vascular congestion, smooth muscle proliferation.",
    ],
    ihc: [],
    genetics: [],
    significance: [
      "Suggest an etiology if possible; check medications.",
      "If focal, consider a polyp with foveolar hyperplasia; if focal after Billroth II, consider peristomal gastropathy; if diffuse, consider hypertrophic gastropathy.",
      "Findings adjacent to cancer or ulcer are nonspecific.",
    ],
    differential: [
      ["H. pylori gastritis", "Dense lymphoplasmacytic infiltrate, active inflammation."],
      ["Hyperplastic polyp", "Polypoid; foveolar hyperplasia in a mass."],
      ["Ménétrier disease", "Diffuse foveolar hyperplasia with protein loss."],
    ],
    pitfalls: ["Do not diagnose dysplasia in reactive epithelium adjacent to erosion."],
  },
  {
    id: "gas-peristomal",
    organ: "stomach",
    name: "Peristomal Gastropathy (Gastritis Cystica Polyposa/Profunda)",
    group: "Drug injury",
    tag: "Cancer mimic after gastric surgery",
    site: "Mucosa next to a gastrojejunal anastomosis.",
    figs: ["peristomal"],
    clinical: [
      "10–30% of patients after Billroth II develop polypoid lesions near the anastomosis; bile reflux is greater after Billroth II than Billroth I.",
      "Nausea, vomiting, pain, bleeding; thickened mucosa without normal folds.",
      "Example: 70-year-old man, antrectomy and Billroth II 10 years earlier for peptic ulcer disease.",
    ],
    criteria: [
      "Foveolar hyperplasia with cystic dilatation, regenerative change, inflammation, and atypia in a peristomal location.",
      "No dysplasia or carcinoma.",
    ],
    histology: [
      "Polyps, nodules, erosions or mass lesions.",
      "Chronic irritation from bile and prolapse.",
    ],
    ihc: [],
    genetics: [],
    significance: [
      "Can mimic cancer clinically; cancer risk is increased after Billroth II, so exclude adenocarcinoma.",
    ],
    differential: [
      ["Adenocarcinoma", "Invasion and malignant cytology."],
      ["Hyperplastic or juvenile polyp", "Isolated polyp with foveolar hyperplasia."],
      ["Ménétrier disease", "Diffuse involvement."],
    ],
    pitfalls: ["Atypia in regenerative glands near ulcer can look worrisome: sample generously."],
  },
  {
    id: "gas-gave",
    organ: "stomach",
    name: "Gastric Antral Vascular Ectasia (GAVE, Watermelon Stomach)",
    group: "Other pattern",
    tag: "Vascular cause of occult bleeding",
    site: "Antrum.",
    figs: ["gave"],
    clinical: [
      "Women over 65; connective tissue and autoimmune disease; occult bleeding, melena.",
      "Endoscopy: linear red stripes radiating from the pylorus.",
    ],
    criteria: [
      "Dilated, congested mucosal capillaries with fibrin thrombi.",
    ],
    histology: [
      "Little inflammation; hyperplastic and tortuous foveolae; mucin depletion and degenerative change.",
      "Fibromuscular hyperplasia of lamina propria.",
    ],
    ihc: [],
    genetics: [],
    significance: ["Clinical-endoscopic correlation; treat endoscopically."],
    differential: [
      ["Reactive gastropathy", "No ectatic capillaries."],
      ["Portal hypertensive gastropathy", "Diffuse in body; cirrhosis."],
    ],
    pitfalls: ["Capillary thrombi may be focal: deeper levels help."],
  },
  {
    id: "gas-med",
    organ: "stomach",
    name: "Medication-Associated Gastric Injury",
    group: "Drug injury",
    tag: "Pattern recognition",
    site: "Stomach (and rest of GI tract).",
    figs: ["mycophenolate"],
    clinical: [
      "Iron pill gastritis (see Figure 10), colchicine, mycophenolate (GVHD-like), immune checkpoint inhibitors and PI3Kδ inhibitors (idelalisib), NSAIDs, yttrium-90.",
    ],
    criteria: [
      "Pattern of injury matched to drug history.",
    ],
    histology: [
      "Colchicine: apoptosis and ring mitoses.",
      "Mycophenolate: acute inflammation, apoptosis, dilated glands, ulcer (GVHD-like).",
      "Checkpoint inhibitors (PD-1, PD-L1, CTLA-4): expanded lamina propria, acute inflammation, epithelial apoptosis, villous blunting; chronic change rare. PD-1/PD-L1 injury: intraepithelial lymphocytes not increased; apoptosis mostly ileum and colon; crypt rupture with granuloma.",
    ],
    ihc: [],
    genetics: [],
    significance: ["State the pattern and recommend drug correlation."],
    differential: [
      ["GVHD", "Transplant history."],
      ["Infection (CMV)", "Viral cytopathic effect; IHC."],
      ["H. pylori gastritis", "Organisms, plasma cells."],
    ],
    pitfalls: ["Apoptosis in biopsies is a prompt to check medications, not only GVHD or infection."],
  },
  {
    id: "gas-lymphocytic",
    organ: "stomach",
    name: "Lymphocytic Gastritis",
    group: "Inflammatory / infectious",
    tag: "Uncommon pattern",
    site: "Antrum and body.",
    clinical: [
      "1–4% of endoscopies.",
      "Associations: celiac disease, H. pylori and HIV, lymphocytic colitis or Crohn disease, lymphoma, medications (NSAIDs, PPIs, ticlopidine, olmesartan).",
    ],
    criteria: [">25 intraepithelial lymphocytes per 100 epithelial cells (CD8+ T cells)."],
    histology: ["Epithelial degeneration and mucin depletion."],
    ihc: ["CD3 or CD8 confirms the intraepithelial T cells; Helicobacter immunostain."],
    genetics: [],
    significance: [
      "Etiologically nonspecific; sample note lists celiac disease and Helicobacter first.",
    ],
    differential: [
      ["H. pylori gastritis", "Neutrophils, organisms."],
      ["Celiac disease", "Duodenal biopsies and serology."],
    ],
    pitfalls: ["Always examine duodenal biopsies for celiac disease."],
  },
  {
    id: "gas-other",
    organ: "stomach",
    name: "Other Gastritides: Crohn, Focally Enhanced, CMV",
    group: "Inflammatory / infectious",
    tag: "Pattern awareness",
    site: "Stomach.",
    clinical: ["Three common non-infectious causes of H. pylori-negative gastritis: autoimmune, lymphocytic, and Crohn disease."],
    criteria: [
      "Focally enhanced gastritis: patchy inflammation with histiocytes and lymphocytes surrounding glands with neutrophils; not specific for Crohn disease.",
      "Crohn disease: non-necrotizing granuloma.",
      "CMV: viral inclusions in stromal or endothelial cells.",
    ],
    histology: ["Granulomas, focal gland-centered inflammation, or viral cytopathic effect."],
    ihc: ["CMV immunostain."],
    genetics: [],
    significance: ["Correlate with clinical and ileocolonoscopy findings."],
    differential: [["H. pylori gastritis", "Organisms and diffuse chronic active gastritis."]],
    pitfalls: ["Focally enhanced gastritis alone does not prove Crohn disease."],
  },

  /* ============================ SMALL INTESTINE ====================== */
  {
    id: "si-celiac",
    organ: "small-intestine",
    name: "Celiac Disease",
    group: "Inflammatory / infectious",
    tag: "Malabsorption pattern; needs correlation",
    site: "Duodenum (bulb and second portion).",
    figs: ["marsh"],
    clinical: [
      "Immune-mediated systemic disorder triggered by gluten in genetically susceptible people (clinical, serologic, genetic, histologic elements).",
      "Diarrhea, steatorrhea, weight loss, abdominal pain and distension, aphthous stomatitis, hepatic steatosis; endoscopy: scalloping and fissuring.",
    ],
    criteria: [
      "Serology: tissue transglutaminase IgA preferred (sensitivity 90–98%, specificity 95–97%); IgA deficiency is a pitfall.",
      "HLA-DQ2 or DQ8 in >95% of patients; absence essentially excludes celiac disease.",
      "Histology: >25 IELs per 100 enterocytes, crescendo of IELs to villous tips, crypt hyperplasia, villous blunting.",
    ],
    histology: [
      "Marsh 1: IELs. Marsh 2: plus crypt hyperplasia. Marsh 3a–3c: mild to total villous atrophy.",
      "Acute inflammation (neutrophils) common in active disease (>50% newly diagnosed).",
      "CDX2 and CD3 do not improve detection; special stains not required.",
    ],
    ihc: ["Trichrome for collagenous variants; not routinely required."],
    genetics: ["HLA-DQ2 (30–40% of the population carry DQ2 or DQ8); only ~1% develop disease."],
    significance: [
      "Do not report a Marsh score unless the clinician asks; it presupposes the diagnosis and serves as a response indicator.",
      "Histology alone is insufficient for diagnosis.",
    ],
    differential: [
      ["SIBO", "No crescendo of IELs to villous tips."],
      ["Medication injury (olmesartan, NSAIDs)", "Drug history; resolves after stopping."],
      ["Other enteropathies", "See other entities below."],
    ],
    pitfalls: ["Do not diagnose celiac disease on histology alone; correlate with serology and HLA typing."],
  },
  {
    id: "si-nongluten",
    organ: "small-intestine",
    name: "Non-Gluten Protein Enteropathy",
    group: "Inflammatory / infectious",
    tag: "Mimics celiac",
    site: "Small bowel.",
    clinical: [
      "Cow's milk, soy, egg, wheat protein hypersensitivity.",
      "Infants: vomiting, diarrhea, dehydration, failure to thrive.",
    ],
    criteria: ["Patchy malabsorption pattern, similar to celiac disease; mucosal eosinophilia more common."],
    histology: ["Villous blunting with increased eosinophils."],
    ihc: [],
    genetics: [],
    significance: ["Treatment: avoidance of offending antigens."],
    differential: [["Celiac disease", "Serology, HLA, response to a gluten-free diet."]],
    pitfalls: ["Eosinophilia should prompt consideration of this entity."],
  },
  {
    id: "si-med",
    organ: "small-intestine",
    name: "Medication Injury (NSAIDs, Olmesartan, Lanthanum)",
    group: "Drug injury",
    tag: "Mild to celiac-like",
    site: "Proximal small bowel (NSAIDs: ileum for diaphragm disease).",
    clinical: [
      "NSAIDs: most common medication injury; mild nonspecific change.",
      "Olmesartan (Benicar): sprue-like illness with progressive diarrhea and weight loss; no serologic celiac; no response to gluten-free diet.",
      "Lanthanum carbonate: see Foreign Material.",
    ],
    criteria: [
      "NSAID: mild malabsorption pattern; severe diffuse blunting not seen; repeated ulceration and scarring can cause diaphragm disease of the terminal ileum.",
      "Olmesartan: lymphocytic or collagenous enteritis, with or without villous atrophy; can be indistinguishable from celiac disease; involves stomach, small bowel, colon.",
    ],
    histology: ["Mild IELs and blunting (NSAIDs); more severe (olmesartan)."],
    ihc: [],
    genetics: [],
    significance: ["Complete clinical and histologic resolution follows drug cessation (olmesartan)."],
    differential: [["Celiac disease", "Negative serology and HLA typing; drug history."]],
    pitfalls: ["Always ask about olmesartan in seronegative sprue-like disease."],
  },
  {
    id: "si-sibo",
    organ: "small-intestine",
    name: "Small Intestinal Bacterial Overgrowth (SIBO)",
    group: "Inflammatory / infectious",
    tag: "Nonspecific pattern",
    site: "Duodenum and jejunum.",
    clinical: [
      "Bloating, diarrhea, steatorrhea, fat-soluble vitamin deficiency.",
      "Predisposition: anatomic abnormalities (anastomosis, blind loops, strictures, diverticula), abnormal motility (diabetic neuropathy, scleroderma, pseudo-obstruction), hypochlorhydria (PPIs, autoimmune gastritis), immunodeficiency.",
    ],
    criteria: [
      "Gold standard: duodenal aspirate with >100,000 CFU/mL anaerobic enteric bacteria; breath tests available.",
    ],
    histology: [
      "Range from mild IELs to total villous atrophy.",
      "No crescendo of IELs to villous tips.",
    ],
    ihc: [],
    genetics: [],
    significance: ["Treatment: antibiotics."],
    differential: [["Celiac disease", "Crescendo pattern; serology."]],
    pitfalls: ["Histology is nonspecific; list SIBO in the differential."],
  },
  {
    id: "si-sprue",
    organ: "small-intestine",
    name: "Tropical Sprue",
    group: "Inflammatory / infectious",
    tag: "Travel-related",
    site: "Entire small bowel, including terminal ileum.",
    clinical: ["Acquired malabsorption with abrupt onset after travel to the tropics."],
    criteria: [
      "Malabsorption pattern throughout the small bowel; terminal ileum resembles the duodenum.",
      "Exclusion of infectious causes and response to treatment (e.g., antibiotics).",
    ],
    histology: ["Villous blunting, crypt hyperplasia, IELs in duodenum and ileum."],
    ihc: [],
    genetics: [],
    significance: ["Diagnosis of exclusion with clinical history."],
    differential: [["Celiac disease", "Ileal involvement and travel history favor sprue."]],
    pitfalls: ["Terminal ileal biopsy helps."],
  },
  {
    id: "si-cvid",
    organ: "small-intestine",
    name: "Common Variable Immunodeficiency (CVID)",
    group: "Other pattern",
    tag: "Check plasma cells",
    site: "Duodenum and other sites.",
    figs: ["cvid"],
    clinical: [
      "Ineffective immunoglobulin production; recurrent infections.",
      "Chronic diarrhea.",
    ],
    criteria: [
      "Malabsorption pattern with absent plasma cells in the lamina propria.",
      "One third of CVID patients have hypofunctional plasma cells present; their presence does not exclude CVID.",
    ],
    histology: ["Intraepithelial lymphocytosis; absence of plasma cells."],
    ihc: ["CD138 for plasma cells if needed."],
    genetics: [],
    significance: ["Habit: always check plasma cells, goblet cells, Paneth cells, and enteroendocrine cells."],
    differential: [["Celiac disease", "Plasma cells present."]],
    pitfalls: ["Missing plasma cell deficiency in a celiac-like biopsy."],
  },
  {
    id: "si-aie",
    organ: "small-intestine",
    name: "Autoimmune Enteropathy",
    group: "Other pattern",
    tag: "Intractable diarrhea",
    site: "Small bowel; also stomach and colon.",
    figs: ["aie"],
    clinical: [
      "Intractable diarrhea; mostly infants, adult onset occurs.",
      "Two thirds have FOXP3 mutations (regulatory T-cell function).",
    ],
    criteria: [
      "Absent goblet cells and/or Paneth cells.",
      "Crypt apoptoses.",
      "Anti-goblet cell or anti-enterocyte antibodies in most cases.",
    ],
    histology: ["Villous blunting, IELs, crypt apoptosis, goblet and Paneth cell loss."],
    ihc: [],
    genetics: ["FOXP3 mutations (IPEX) in two thirds."],
    significance: ["Habit: always check plasma cells, goblet cells, Paneth cells, enteroendocrine cells."],
    differential: [["Celiac disease / GVHD", "Goblet cell absence and antibodies; transplant history."]],
    pitfalls: ["Subtle goblet cell loss can be missed without looking for it."],
  },
  {
    id: "si-collagenous",
    organ: "small-intestine",
    name: "Collagenous Enteritis (Collagenous Sprue)",
    group: "Other pattern",
    tag: "Look at the collagen table",
    site: "Duodenum and small bowel.",
    figs: ["collagenous"],
    clinical: [
      "Associated: celiac disease, collagenous gastritis or colitis, lymphocytic gastritis, ulcerative jejunitis, olmesartan.",
    ],
    criteria: [
      "Subepithelial collagen band, which can be overshadowed by the malabsorption pattern.",
    ],
    histology: ["Abnormal collagen band and subepithelial clefts."],
    ihc: ["Masson trichrome highlights the collagen layer."],
    genetics: [],
    significance: ["Look beyond the obvious features and check the subepithelial collagen table."],
    differential: [["Celiac disease", "No thick collagen band."]],
    pitfalls: ["Easily missed when villous atrophy dominates."],
  },
];
