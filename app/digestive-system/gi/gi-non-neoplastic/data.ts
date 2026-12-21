export type OrganId =
  | "foreign"
  | "esophagus"
  | "stomach"
  | "small-intestine"
  | "colon"
  | "ibd";
export type Group =
  | "Foreign material"
  | "Drug injury"
  | "Inflammatory / infectious"
  | "Immune-mediated"
  | "Ischemic / vascular"
  | "IBD"
  | "Dysplasia / preneoplastic"
  | "Other pattern";

export type Entity = {
  id: string;
  organ: OrganId;
  name: string;
  group: Group;
  tag: string;
  site: string;
  figs?: string[];
  supplement?: string[];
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
    sub: "Barrett esophagus, hyperkeratotic, eosinophilic, lymphocytic, and viral patterns",
  },
  {
    id: "stomach",
    n: 3,
    label: "Stomach",
    sub: "Gastritis, gastropathy, atrophy, infection, medication injury",
  },
  {
    id: "small-intestine",
    n: 4,
    label: "Small Intestine",
    sub: "Malabsorption pattern and its causes",
  },
  {
    id: "colon",
    n: 5,
    label: "Colon: Non-IBD Colitis",
    sub: "Infectious, ischemic, drug, microscopic, and immune patterns",
  },
  {
    id: "ibd",
    n: 6,
    label: "Inflammatory Bowel Disease",
    sub: "Ulcerative colitis, Crohn disease, IBD-related dysplasia",
  },
];

/* ------------------------------------------------------------------ */
/* At a glance                                                          */
/* ------------------------------------------------------------------ */

export const glance: Record<OrganId, string[]> = {
  colon: [
    "Start with the pattern of injury: active, chronic, ischemic, lymphocytic or collagenous, paucicellular with apoptosis, or eosinophil-mediated.",
    "Chronic colitis needs crypt distortion plus basal plasmacytosis; the normal rectum and crypts next to lymphoid aggregates are traps.",
    "Pseudomembranes occur in C. difficile and in ischemia; the biopsy cannot always separate them.",
    "Microscopic colitis: watery diarrhea, normal endoscopy; collagen band thicker than 10 microns (collagenous) or intraepithelial lymphocytosis only (lymphocytic).",
    "Increased apoptosis: think GVHD, mycophenolate, checkpoint inhibitors, CMV, and drugs; correlate with history.",
    "Too many eosinophils: exclude parasites, drugs, IBD, and mast cell disease (CD117 and CD25).",
  ],
  ibd: [
    "Ulcerative colitis: continuous from the rectum, mucosal; Crohn disease: segmental, transmural, granulomas, ileum.",
    "Treated or pediatric UC can be patchy with rectal sparing; backwash ileitis and cecal patch are variants, not Crohn disease.",
    "\"Indeterminate colitis\" is overused; look for unrecognized UC variants, treatment effect, or a second disease.",
    "Grade IBD dysplasia as negative, indefinite, LGD, or HGD; do not use DALM; polypoid dysplasia is not called a tubular adenoma.",
    "Cancer risk in UC rises to about 2%, 8%, and 18% at 10, 20, and 30 years.",
  ],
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
  /* ---- new figures (Allende and Patil lectures) ---- */
  { id: "hsv", file: "g001_hsv.jpg", caption: "HSV esophagitis: ulcer edge with multinucleated cells, molding, and ground-glass nuclei; HSV immunostain below.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 5; original image source not stated on the slide." },
  { id: "pill-eso", file: "g002_pill-eso.jpg", caption: "Pill esophagitis: neutrophil-rich ulcer with refractile or pigmented pill material.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 6; original image source not stated on the slide." },
  { id: "kayex-eso", file: "g003_kayex-eso.jpg", caption: "Kayexalate (sodium polystyrene) crystals in esophageal ulcer and granulation tissue; basophilic mosaic (\"fish scale\") pattern.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 7; original image source not stated on the slide." },
  { id: "lymph-eso", file: "g004_lymph-eso.jpg", caption: "Lymphocytic esophagitis: increased intraepithelial lymphocytes with intercellular edema and few neutrophils.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 15; original image source not stated on the slide." },
  { id: "lichenoid-eso", file: "g005_lichenoid-eso.jpg", caption: "Lichenoid esophagitis: subepithelial band-like lymphocytic infiltrate with basal keratinocyte injury.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 18; original image source not stated on the slide." },
  { id: "be-goblet", file: "g006_be-goblet.jpg", caption: "Barrett esophagus: true goblet cells (top) versus pseudogoblet cells, which are distended foveolar cells (bottom).", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 3, lower slide; original image source not stated on the slide." },
  { id: "be-alcian", file: "g007_be-alcian.jpg", caption: "Alcian blue-PAS stain: blue acidic mucin in goblet cells; pink neutral mucin in gastric foveolar epithelium.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 4, upper slide; original image source not stated on the slide." },
  { id: "be-multilayer", file: "g008_be-multilayer.jpg", caption: "Multilayered epithelium (squamous and columnar) favors distal esophageal intestinal metaplasia over cardiac intestinal metaplasia.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 7, lower slide; original image source not stated on the slide." },
  { id: "be-hybrid", file: "g009_be-hybrid.jpg", caption: "Hybrid glands: intestinal-type and cardiac-type glands with squamous overgrowth.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 8, upper slide; original image source not stated on the slide." },
  { id: "be-cle", file: "g010_be-cle.jpg", caption: "Columnar-lined esophagus without goblet cells: endoscopy (salmon-colored mucosa >1 cm) and histology.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 10, upper slide; original image source not stated on the slide." },
  { id: "be-baseline", file: "g011_be-baseline.jpg", caption: "Barrett esophagus, negative for dysplasia: crypts are hyperchromatic, but the surface epithelium matures.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 14, lower slide; original image source not stated on the slide." },
  { id: "be-lgd", file: "g012_be-lgd.jpg", caption: "Low-grade dysplasia in Barrett esophagus: abrupt transition from non-dysplastic to dysplastic epithelium (arrows) at low power.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 15, lower slide; original image source not stated on the slide." },
  { id: "be-hgd", file: "g013_be-hgd.jpg", caption: "High-grade dysplasia in Barrett esophagus.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 16, upper slide; original image source not stated on the slide." },
  { id: "be-imc", file: "g014_be-imc.jpg", caption: "Intramucosal adenocarcinoma in Barrett esophagus: single cells and small glands infiltrating the lamina propria.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 16, lower slide; original image source not stated on the slide." },
  { id: "be-subm", file: "g015_be-subm.jpg", caption: "Submucosal adenocarcinoma in Barrett esophagus with stromal desmoplasia.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 17, upper slide; original image source not stated on the slide." },
  { id: "be-indef", file: "g016_be-indef.jpg", caption: "Indefinite for dysplasia: inflammatory atypia can mimic true dysplasia.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 17, lower slide; original image source not stated on the slide." },
  { id: "be-foveolar", file: "g017_be-foveolar.jpg", caption: "Gastric foveolar-type dysplasia in Barrett esophagus: non-stratified, basally located nuclei with abundant cytoplasm.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 19, upper slide; original image source not stated on the slide." },
  { id: "be-hgdmad", file: "g018_be-hgdmad.jpg", caption: "HGD-MAD: high-grade dysplasia with marked glandular architectural distortion and cribriform architecture (intramucosal carcinoma cannot be excluded).", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 22, upper slide; original image source not stated on the slide." },
  { id: "be-emr", file: "g019_be-emr.jpg", caption: "Endoscopic mucosal resection specimen: orientation and fixation define lamina propria, submucosa, and lateral and deep margins.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 23, lower slide; original image source not stated on the slide." },
  { id: "be-dupmm", file: "g020_be-dupmm.jpg", caption: "Duplicated muscularis mucosae in Barrett esophagus (smooth muscle actin): do not mistake the duplicated layer for muscularis propria.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 25, upper slide; original image source not stated on the slide." },
  { id: "be-esd", file: "g021_be-esd.jpg", caption: "Endoscopic submucosal dissection specimen with superficial submucosal invasion.", credit: "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 26, upper slide; original image source not stated on the slide." },
  { id: "phleg", file: "g022_phleg.jpg", caption: "Acute suppurative (phlegmonous) gastritis: neutrophil-rich infiltrate with submucosal microabscesses and mucosal injury.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 27; original image source not stated on the slide." },
  { id: "hp-ihc2", file: "g023_hp-ihc2.jpg", caption: "Helicobacter immunostain: H. pylori (left) and H. heilmannii (right).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 29; original image source not stated on the slide." },
  { id: "hp-ppi", file: "g024_hp-ppi.jpg", caption: "PPI effect: fewer organisms, shifted proximally into deeper oxyntic glands, with intracellular and coccoid forms (immunostain).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 30; original image source not stated on the slide." },
  { id: "crypto-g", file: "g025_crypto-g.jpg", caption: "Gastric Warthin-Starry stain in a patient with HIV (arrow: organisms at the surface epithelium).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 35; the case on slide 33 is credited \"Courtesy of Lisa Yerian\"." },
  { id: "cmv-g", file: "g026_cmv-g.jpg", caption: "CMV gastritis: inclusion-bearing cells on H&E with confirmatory CMV immunostain.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 38; original image source not stated on the slide." },
  { id: "ebv-g", file: "g027_ebv-g.jpg", caption: "EBV-associated gastritis: EBER chromogenic in situ hybridization highlights positive lymphocytes.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 40; original image source not stated on the slide." },
  { id: "fe-gastritis", file: "g028_fe-gastritis.jpg", caption: "Focally enhanced gastritis: a focal inflammatory infiltrate within otherwise uninflamed gastric mucosa.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 41; original image source not stated on the slide." },
  { id: "crohn-g", file: "g029_crohn-g.jpg", caption: "Crohn gastritis: chronic gastritis with focal neutrophilic inflammation and a granuloma.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 42; original image source not stated on the slide." },
  { id: "lymph-g", file: "g030_lymph-g.jpg", caption: "Lymphocytic gastritis: nodular body-type mucosa with increased intraepithelial lymphocytes (>25 per 100 epithelial cells).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 45; original image source not stated on the slide." },
  { id: "ici-g", file: "g031_ici-g.jpg", caption: "Checkpoint inhibitor gastritis: lymphocytic infiltrate with apoptotic epithelial injury (arrow).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 46; original image source not stated on the slide." },
  { id: "coll-g", file: "g032_coll-g.jpg", caption: "Collagenous gastritis: discontinuous subepithelial collagen band (>10 microns) with entrapped capillaries.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 48; original image source not stated on the slide." },
  { id: "gastrin", file: "g033_gastrin.jpg", caption: "Gastrin immunostain: G cells are present in normal antrum (left) and absent in an antral-like (pseudopyloric) body biopsy (right).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 56; original image source not stated on the slide." },
  { id: "atrophic-body", file: "g034_atrophic-body.jpg", caption: "Atrophic body mucosa: mucus glands, foveolar hyperplasia, and pseudopyloric metaplasia, without parietal cells.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 57; original image source not stated on the slide." },
  { id: "chromogranin", file: "g035_chromogranin.jpg", caption: "Chromogranin immunostain: linear and nodular ECL-cell hyperplasia in atrophic gastritis.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 61; original image source not stated on the slide." },
  { id: "foveolar-hyp", file: "g036_foveolar-hyp.jpg", caption: "Reactive gastropathy: elongated, tortuous, serrated pits (foveolar hyperplasia).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 67; original image source not stated on the slide." },
  { id: "mucin-loss", file: "g037_mucin-loss.jpg", caption: "Reactive gastropathy: reactive mucin loss with regenerative epithelium.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 68; original image source not stated on the slide." },
  { id: "iron-erosion", file: "g038_iron-erosion.jpg", caption: "Iron pill gastropathy: erosion with greyish-brown crystalline pigment; Prussian blue stain (inset) confirms iron.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 73; original image source not stated on the slide." },
  { id: "gave-cd61", file: "g039_gave-cd61.jpg", caption: "GAVE: dilated lamina propria capillaries with fibrin thrombi, highlighted by CD61.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 76; original image source not stated on the slide." },
  { id: "phg", file: "g040_phg.jpg", caption: "Portal hypertensive gastropathy: reactive mucin loss, subepithelial edema, and ectatic congested capillaries with little inflammation.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 78; original image source not stated on the slide." },
  { id: "sma-necrosis", file: "g041_sma-necrosis.jpg", caption: "Gastric necrosis due to superior mesenteric artery thrombosis.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 81; original image source not stated on the slide." },
  { id: "iel", file: "g042_iel.jpg", caption: "Intraepithelial lymphocytes in the duodenum: normal gradient (left) versus mild intraepithelial lymphocytosis at the villus tips (right).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 86; original image source not stated on the slide." },
  { id: "histochem", file: "g043_histochem.jpg", caption: "Histochemical stains in the duodenum: PAS-D (left) and AFB (right).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 93; original image source not stated on the slide." },
  { id: "whipple", file: "g044_whipple.jpg", caption: "Whipple disease: expanded villi with dilated lacteals and macrophages (PAS-D positive).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 94; original image source not stated on the slide." },
  { id: "mai", file: "g045_mai.jpg", caption: "Mycobacterium avium-intracellulare infection: macrophage-rich lamina propria, AFB positive (top right) and PAS-D positive (bottom right).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 95; original image source not stated on the slide." },
  { id: "peg", file: "g046_peg.jpg", caption: "Primary eosinophilic gastroenteritis: sheets of eosinophils, including deeper layers.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 97; original image source not stated on the slide." },
  { id: "adeno-si", file: "g047_adeno-si.jpg", caption: "Adenovirus enteritis: adenovirus immunostain highlights infected epithelium.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 100; original image source not stated on the slide." },
  { id: "tufting", file: "g048_tufting.jpg", caption: "Tufting enteropathy in a pediatric patient with diarrhea.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Updates in the diagnosis of upper GI inflammatory conditions\" (lecture slides), slide 101; original image source not stated on the slide." },
  { id: "cdiff", file: "g049_cdiff.jpg", caption: "Pseudomembranous colitis (C. difficile): \"volcano\" eruption of fibrin, mucus, and neutrophils.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 10; original image source not stated on the slide." },
  { id: "crypto-c", file: "g050_crypto-c.jpg", caption: "Cryptosporidium in the colon: 4 to 6 micron organisms along the brush border (partial AFB-positive).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 11; the slide credits \"courtesy of Dr Ana Bennett\"." },
  { id: "cmv-c", file: "g051_cmv-c.jpg", caption: "CMV colitis: viral inclusions in the lamina propria with CMV immunostain (inset).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 12; original image source not stated on the slide." },
  { id: "adeno-c", file: "g052_adeno-c.jpg", caption: "Adenovirus colitis: immunostain highlights infected surface and crypt epithelium.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 14; original image source not stated on the slide." },
  { id: "prep", file: "g053_prep.jpg", caption: "Bowel preparation artifact: surface epithelial flattening and mild injury without true colitis.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 15; original image source not stated on the slide." },
  { id: "isch", file: "g054_isch.jpg", caption: "Ischemic colitis: superficial mucosal necrosis with sparing of deeper crypts and hemorrhage in the lamina propria.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 19; original image source not stated on the slide." },
  { id: "isch-pm", file: "g055_isch-pm.jpg", caption: "Ischemic colitis with pseudomembranes that can mimic C. difficile infection.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 24; original image source not stated on the slide." },
  { id: "resin-crystals", file: "g056_resin-crystals.jpg", caption: "Gallery of medication resins (colesevelam, colestipol, cholestyramine, Kayexalate, sevelamer) on H&E, AFB, and Congo red.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 36; the figure comes from a published paper shown on slide 35 (journal citation not legible on the slide)." },
  { id: "rad-fibro", file: "g057_rad-fibro.jpg", caption: "Radiation colitis: crypt with epithelial injury and surrounding stromal change (high power).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 40; original image source not stated on the slide." },
  { id: "rad-chronic", file: "g058_rad-chronic.jpg", caption: "Chronic radiation injury: vascular hyalinization and ischemic changes.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 41; original image source not stated on the slide." },
  { id: "chr-branched", file: "g059_chr-branched.jpg", caption: "Chronic colitis: branched glands, basal plasmacytosis, and Paneth cell metaplasia.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 46; original image source not stated on the slide." },
  { id: "chr-pyloric", file: "g060_chr-pyloric.jpg", caption: "Chronic colitis: pyloric gland metaplasia (glands resemble gastric antrum; arrows).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 48; original image source not stated on the slide." },
  { id: "chr-paneth", file: "g061_chr-paneth.jpg", caption: "Chronic colitis: left-sided Paneth cell metaplasia (arrow).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 50; original image source not stated on the slide." },
  { id: "chr-granuloma", file: "g062_chr-granuloma.jpg", caption: "Non-necrotizing granuloma in chronic colitis.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 51; original image source not stated on the slide." },
  { id: "srus", file: "g063_srus.jpg", caption: "Solitary rectal ulcer syndrome: fibromuscular obliteration of the lamina propria with distorted crypts.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 57; original image source not stated on the slide." },
  { id: "diverticular", file: "g064_diverticular.jpg", caption: "Diverticular disease-associated colitis: inflammation adjacent to diverticula.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 63; original image source not stated on the slide." },
  { id: "tb", file: "g065_tb.jpg", caption: "Intestinal tuberculosis: chronic active colitis with granulomatous inflammation.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 65; original image source not stated on the slide." },
  { id: "ameba", file: "g066_ameba.jpg", caption: "Amebiasis: flask-shaped ulcer; trophozoites resemble macrophages with bubbly cytoplasm (PAS-positive).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 67; original image source not stated on the slide." },
  { id: "cc", file: "g067_cc.jpg", caption: "Collagenous colitis: intraepithelial lymphocytosis and thickened subepithelial collagen with entrapped inflammatory cells.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 70; original image source not stated on the slide." },
  { id: "cc-perf", file: "g068_cc-perf.jpg", caption: "Collagenous colitis, rare severe case: linear ulcers with sharp edges in colonic perforation specimens.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 77; original image source not stated on the slide." },
  { id: "amyloid", file: "g069_amyloid.jpg", caption: "Trichrome stain highlights the subepithelial collagen band in collagenous colitis; rule out amyloid.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 79; original image source not stated on the slide." },
  { id: "lc", file: "g070_lc.jpg", caption: "Lymphocytic colitis: low-power \"top-heavy\" lamina propria inflammation.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 81; original image source not stated on the slide." },
  { id: "lc-iel", file: "g071_lc-iel.jpg", caption: "Lymphocytic colitis: intraepithelial lymphocytosis with surface epithelial injury.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 82; original image source not stated on the slide." },
  { id: "eos-c", file: "g072_eos-c.jpg", caption: "Eosinophilic colitis pattern: increased eosinophils in the lamina propria.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 85; original image source not stated on the slide." },
  { id: "mast", file: "g073_mast.jpg", caption: "Systemic mastocytosis in the colon: CD117 and aberrant CD25 immunostains.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 93; original image source not stated on the slide." },
  { id: "gvhd-apop", file: "g074_gvhd-apop.jpg", caption: "GVHD: crypt epithelial apoptotic bodies (arrows) with eosinophils in the lamina propria.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 99; the slide cites Hum Pathol 2009;40:909-917." },
  { id: "mmf", file: "g075_mmf.jpg", caption: "Mycophenolate toxicity: glands with epithelial injury and increased apoptosis.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 106; the topic slide 105 cites Mod Pathol 2009;22:737-743." },
  { id: "pd1-pembro", file: "g076_pd1-pembro.jpg", caption: "Pembrolizumab-associated colitis (low-power view of the case on the slide).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 113; original image source not stated on the slide." },
  { id: "pd1-nivo", file: "g077_pd1-nivo.jpg", caption: "Anti-PD1 colitis (nivolumab, top; pembrolizumab, bottom) with crypt apoptosis (arrows).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 118; the slide cites Virchows Arch 2018;472:125-133." },
  { id: "pd1-ipi", file: "g078_pd1-ipi.jpg", caption: "Ipilimumab (anti-CTLA4) colitis with crypt epithelial apoptosis (arrows).", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 119; the slide cites Virchows Arch 2018;472:125-133." },
  { id: "pd1-chronic", file: "g079_pd1-chronic.jpg", caption: "Chronic mucosal injury associated with anti-PD1 therapy.", credit: "Daniela Allende, MD, Cleveland Clinic, \"Non IBD colitis\" (lecture slides), slide 121; the slide cites J Clin Pathol 2018;71:665-671." },
  { id: "ibd-chronic", file: "g080_ibd-chronic.jpg", caption: "Chronic colitis pattern of injury: loss of crypt parallelism, crypt foreshortening, and basal lymphoplasmacytosis.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 2, lower slide; original image source not stated on the slide." },
  { id: "ibd-ti", file: "g081_ibd-ti.jpg", caption: "Terminal ileum with chronic mucosal injury: villous blunting, crypt distortion, and expanded lamina propria.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 3, lower slide; original image source not stated on the slide." },
  { id: "ibd-normal-rectum", file: "g082_ibd-normal-rectum.jpg", caption: "Pitfall 1: the normal rectum always shows slight crypt architectural distortion; do not interpret it as chronic colitis.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 4, upper slide; original image source not stated on the slide." },
  { id: "ibd-lymphagg", file: "g083_ibd-lymphagg.jpg", caption: "Pitfall 2: crypt distortion near a lymphoid aggregate.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 4, lower slide; original image source not stated on the slide." },
  { id: "uc-gross", file: "g084_uc-gross.jpg", caption: "Ulcerative colitis, gross: diffuse, continuous mucosal involvement.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 6, upper slide; original image source not stated on the slide." },
  { id: "uc-micro", file: "g085_uc-micro.jpg", caption: "Ulcerative colitis: inflammation restricted to the mucosa and superficial submucosa.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 6, lower slide; original image source not stated on the slide." },
  { id: "uc-cryptitis", file: "g086_uc-cryptitis.jpg", caption: "Ulcerative colitis: cryptitis and crypt abscess (activity); basal lymphoplasmacytosis.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 7, lower slide; original image source not stated on the slide." },
  { id: "uc-polyp", file: "g087_uc-polyp.jpg", caption: "Inflammatory (filiform) polyp in ulcerative colitis.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 9, upper slide; original image source not stated on the slide." },
  { id: "uc-quiescent", file: "g088_uc-quiescent.jpg", caption: "Quiescent colitis (chronic inactive): mild crypt architectural distortion with reduced inflammation.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 10, upper slide; original image source not stated on the slide." },
  { id: "cd-gross", file: "g089_cd-gross.jpg", caption: "Crohn disease, gross: thickened, fibrotic bowel that does not lie flat.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 11, upper slide; original image source not stated on the slide." },
  { id: "cd-cobble", file: "g090_cd-cobble.jpg", caption: "Crohn disease: cobblestone appearance of the mucosa.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 12, upper slide; original image source not stated on the slide." },
  { id: "cd-fissure", file: "g091_cd-fissure.jpg", caption: "Small bowel Crohn disease: fissuring ulcers and transmural lymphoid aggregates.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 12, lower slide; original image source not stated on the slide." },
  { id: "cd-rosary", file: "g092_cd-rosary.jpg", caption: "Crohn disease: deep, serosal lymphoid aggregates (\"Crohn rosary\").", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 13, upper slide; original image source not stated on the slide." },
  { id: "cd-mm", file: "g093_cd-mm.jpg", caption: "Crohn disease: thickened muscularis mucosae (arrows).", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 14, upper slide; original image source not stated on the slide." },
  { id: "cd-neural", file: "g094_cd-neural.jpg", caption: "Crohn disease: neural hypertrophy.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 14, lower slide; original image source not stated on the slide." },
  { id: "cd-gastritis-gran", file: "g095_cd-gastritis-gran.jpg", caption: "Crohn disease in the stomach: chronic antral gastritis with a granuloma.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 16, upper slide; original image source not stated on the slide." },
  { id: "uc-backwash", file: "g096_uc-backwash.jpg", caption: "Backwash ileitis in ulcerative colitis.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 20, upper slide; original image source not stated on the slide." },
  { id: "uc-duod", file: "g097_uc-duod.jpg", caption: "Duodenitis in ulcerative colitis.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 21, lower slide; the slide cites Am J Surg Pathol 2010;34:1672-1677." },
  { id: "uc-gran", file: "g098_uc-gran.jpg", caption: "Crypt rupture-associated granuloma in ulcerative colitis.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 22, upper slide; original image source not stated on the slide." },
  { id: "cd-gran", file: "g099_cd-gran.jpg", caption: "Epithelioid granuloma in Crohn disease.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 23, upper slide; original image source not stated on the slide." },
  { id: "uc-fulm", file: "g100_uc-fulm.jpg", caption: "Fulminant colitis: deep ulcers with transmural lymphoid aggregates.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 24, lower slide; original image source not stated on the slide." },
  { id: "dalm-scheme", file: "g101_dalm-scheme.jpg", caption: "Adenoma-like versus non-adenoma-like DALM (historical terms; the DALM term is not used in reports).", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 26, lower slide; original image source not stated on the slide." },
  { id: "dalm-nonadenoma", file: "g102_dalm-nonadenoma.jpg", caption: "Non-adenoma-like DALM: velvety plaque or irregular nodule, strongly associated with carcinoma.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 27, upper slide; original image source not stated on the slide." },
  { id: "dys-neg", file: "g103_dys-neg.jpg", caption: "IBD, negative for dysplasia: normal surface epithelial maturation.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 28, upper slide; original image source not stated on the slide." },
  { id: "dys-indef", file: "g104_dys-indef.jpg", caption: "IBD, indefinite for dysplasia.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 29, upper slide; original image source not stated on the slide." },
  { id: "dys-lgd", file: "g105_dys-lgd.jpg", caption: "IBD low-grade dysplasia: often shows an abrupt transition (arrows).", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 29, lower slide; original image source not stated on the slide." },
  { id: "dys-hgd", file: "g106_dys-hgd.jpg", caption: "IBD high-grade dysplasia.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 30, upper slide; original image source not stated on the slide." },
  { id: "dys-adenomalike", file: "g107_dys-adenomalike.jpg", caption: "Adenoma-like polypoid dysplasia: sporadic adenoma versus IBD-related dysplasia.", credit: "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 30, lower slide; original image source not stated on the slide." },
];

/* ------------------------------------------------------------------ */
/* Panels                                                               */
/* ------------------------------------------------------------------ */

export const foreignCompare = {
  head: ["Material", "H&E appearance", "Polarized light", "Special stains / clues", "Report?"],
  rows: [
    ["Crospovidone", "Dense purple-blue, coral-like or serpiginous fragments", "—", "Often with blood or debris; no tissue reaction", "No (inert; ~10%)"],
    ["Microcrystalline cellulose", "Pale gray-pink rods, plates, hollow forms", "Refractile (polarized view)", "No tissue reaction", "No (inert)"],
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
    pitfalls: ["Hyperkeratosis types: orthokeratosis (no nuclei) versus parakeratosis (retained nuclei)."],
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
    figs: ["hp-gastritis", "hp-ihc", "hp-ihc2", "hp-ppi"],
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
    figs: ["foveolar-hyp", "mucin-loss"],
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
    figs: ["mycophenolate", "iron-erosion"],
    clinical: [
      "Iron pill gastritis (see the iron pill entity), colchicine, mycophenolate (GVHD-like), immune checkpoint inhibitors and PI3Kδ inhibitors (idelalisib), NSAIDs, yttrium-90.",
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
    figs: ["lymph-g"],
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
    figs: ["cmv-g"],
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
  /* ===================== NEW: ESOPHAGUS (Allende, Patil) ===================== */
  {
    id: "eso-barrett",
    organ: "esophagus",
    name: "Barrett Esophagus: Diagnosis and Gastroesophageal Junction Intestinal Metaplasia",
    group: "Dysplasia / preneoplastic",
    tag: "Goblet cells required in the US",
    site: "Distal esophagus; columnar-lined segment extending proximal to the gastroesophageal junction (GEJ).",
    figs: ["be-goblet", "be-alcian", "be-multilayer", "be-hybrid", "be-cle"],
    clinical: [
      "Columnar-type mucosa seen at endoscopy in the distal esophagus, confirmed by biopsy.",
      "American College of Gastroenterology (2008) definition: any length of columnar mucosa with intestinal metaplasia on biopsy of the tubular esophagus.",
      "Current guideline wording (2016): salmon-colored mucosa extending at least 1 cm proximal to the GEJ, with biopsy confirmation of intestinal metaplasia.",
      "Neoplastic progression: reflux (acid, bile) leads to esophagitis, then Barrett esophagus, dysplasia, and adenocarcinoma.",
      "Risk factors: obesity, smoking, male sex, white race.",
    ],
    criteria: [
      "United States: goblet cells (intestinal metaplasia) are required for the diagnosis.",
      "United Kingdom and Japan: columnar-lined esophagus without goblet cells also meets the definition of Barrett esophagus.",
      "Count only true goblet cells (blue, acidic mucin); pseudogoblet cells are distended foveolar cells.",
      "Biopsy is not recommended for a normal or only slightly irregular EGJ.",
    ],
    histology: [
      "True goblet cells: sharply defined blue-gray mucin vacuoles in columnar epithelium.",
      "Pseudogoblet cells: distended foveolar cells with pale, gastric-type mucin.",
      "Distal esophageal intestinal metaplasia: multilayered epithelium (squamous and columnar) and hybrid glands.",
      "Cardiac intestinal metaplasia: no multilayered epithelium; chronic gastritis background.",
      "Hybrid glands, intestinal-type and cardiac-type glands, and squamous overgrowth can all be present.",
    ],
    ihc: [
      "Alcian blue-PAS: acidic mucin (blue) marks goblet cells; neutral mucin (pink) marks gastric foveolar epithelium.",
      "Alcian blue-PAS is not required for diagnosis; esophageal submucosal glands and ducts stain nonspecifically.",
    ],
    genetics: [
      "No molecular test is in routine use for diagnosis.",
      "Candidate biomarkers (trefoil factor 3, p53, DNA content and aneuploidy, methylation markers, microRNAs, clonal diversity) show promising or inconsistent data; none replaces dysplasia grading.",
    ],
    significance: [
      "Focal intestinal metaplasia at the GEJ is found in about 9% to 36% of biopsies; it can represent Barrett esophagus or intestinal metaplasia of the gastric cardia.",
      "Associations of GEJ intestinal metaplasia: GERD, age, and multifocal atrophic gastritis due to H. pylori.",
      "Cardiac intestinal metaplasia has a much lower cancer risk and is usually secondary to chronic H. pylori infection.",
      "Interobserver variability is high when separating Barrett esophagus from cardiac intestinal metaplasia.",
      "Columnar-lined esophagus without goblet cells has neoplastic potential; 20% to 40% of esophageal adenocarcinomas are not associated with intestinal metaplasia.",
      "Sampling: about 8 biopsies per endoscopy are optimal for finding intestinal metaplasia (4 biopsies detect about 35%; more than 16 give 100%).",
      "Intestinal metaplasia has a proximal-to-distal gradient, especially with increasing age.",
    ],
    differential: [
      ["Cardiac intestinal metaplasia", "No multilayered epithelium or hybrid glands; H. pylori gastritis; lower cancer risk."],
      ["Pseudogoblet cells (distended foveolar cells)", "Pale, gastric-type mucin; Alcian blue negative."],
      ["Esophageal submucosal gland or duct", "Normal structures that stain with Alcian blue and PAS; do not count as Barrett esophagus."],
      ["Gastric fundic or cardia-type columnar lining", "Columnar-lined esophagus without goblet cells; not Barrett esophagus by US criteria."],
    ],
    pitfalls: [
      "Do not diagnose Barrett esophagus from a GEJ biopsy alone; correlate with the endoscopic length of columnar mucosa.",
      "Do not count pseudogoblet cells.",
      "Absence of goblet cells in a limited sample does not exclude Barrett esophagus; the report can recommend rebiopsy.",
      "Insurance and surveillance consequences: a Barrett diagnosis leads to lifelong cancer surveillance.",
    ],
  },
  {
    id: "eso-be-dysplasia",
    organ: "esophagus",
    name: "Barrett-Related Dysplasia and Early Adenocarcinoma",
    group: "Dysplasia / preneoplastic",
    tag: "Dysplasia is the biomarker of cancer risk",
    site: "Barrett segment; sampled by Seattle protocol biopsies and endoscopic resection.",
    figs: ["be-baseline", "be-indef", "be-lgd", "be-hgd", "be-foveolar", "be-hgdmad", "be-imc", "be-subm", "be-emr", "be-dupmm", "be-esd"],
    clinical: [
      "Dysplasia: neoplastic epithelium confined within the basement membrane of the gland in which it arises.",
      "Best available biomarker of Barrett carcinogenesis; accurate grading guides surveillance and therapy.",
      "Dysplastic mucosa cannot be distinguished reliably from non-dysplastic Barrett esophagus endoscopically.",
      "Seattle protocol: four-quadrant biopsies with jumbo forceps every 1 to 2 cm through the Barrett segment; biopsy any mucosal irregularity.",
      "Visible nodularity or irregularity: endoscopic mucosal resection (EMR) or endoscopic submucosal dissection (ESD).",
    ],
    criteria: [
      "Categories used in the US: negative, indefinite, low-grade dysplasia (LGD), high-grade dysplasia (HGD), intramucosal carcinoma (IMC), invasive adenocarcinoma.",
      "Revised Vienna and Dysplasia Morphology Study Group classifications (used in Europe and Asia) map to the same spectrum.",
      "Look for abrupt transition: dysplasia stands out at low magnification.",
      "Per ACG and the American Cancer Society, a diagnosis of dysplasia should be confirmed by an expert GI pathologist.",
    ],
    histology: [
      "Negative: crypts are always hyperchromatic (baseline atypia), but the surface epithelium matures.",
      "Indefinite: markedly inflamed epithelium with atypia, or non-inflamed mucosa with partial surface maturation that falls short of LGD; also thermal artifact or denuded surface.",
      "LGD: crowded, hyperchromatic, stratified nuclei extending to the surface with abrupt transition.",
      "HGD: marked architectural complexity and cytologic atypia at the surface.",
      "HGD-MAD (marked glandular architectural distortion): more than 3 dilated dysplastic glands with necrotic debris or cribriform architecture; a hedge term when IMC cannot be excluded.",
      "Intramucosal carcinoma: invasion into lamina propria (single cells, fused or cribriform glands).",
      "Submucosal invasion: invasive glands with stromal desmoplasia beyond the true muscularis mucosae.",
      "Gastric foveolar-type dysplasia: 7% to 15% of dysplasia; non-stratified, basally located nuclei with abundant cytoplasm; often high-grade; more common in women.",
    ],
    ihc: [
      "Smooth muscle actin separates a duplicated muscularis mucosae from muscularis propria.",
      "p53 is not helpful for predicting response to therapy; no biomarker replaces histologic grading.",
    ],
    genetics: ["Aneuploidy, p16 and p53 abnormalities, and methylation changes are investigational for risk stratification."],
    significance: [
      "Interobserver agreement is good for HGD or carcinoma versus LGD.",
      "Agreement is poor for indefinite versus LGD and for HGD versus IMC.",
      "Management (ACG 2008): negative, repeat per protocol; LGD, confirm by expert pathologist, then surveillance or ablation; HGD, endoscopic eradication (EMR plus radiofrequency ablation); esophagectomy is no longer the necessary response to HGD.",
      "2016 best-practice pathway: nodularity leads to EMR or ESD; LGD or HGD confirmed leads to endoscopic eradication; T1a carcinoma with favorable histology leads to endoscopic therapy; unfavorable histology or T1b leads to multidisciplinary oncology discussion.",
      "For resection specimens report grade, depth, lateral and deep margins, lymphovascular invasion, and tumor differentiation.",
    ],
    differential: [
      ["Reactive or inflammatory atypia", "Surface maturation persists; atypia fades toward the surface; use indefinite when unsure."],
      ["Regenerative change (after ulcer or ablation)", "Nuclear enlargement with nucleoli but smooth contours and surface maturation."],
      ["Thermal or crush artifact", "Distorted nuclei at EMR margins; cannot grade a margin with thermal artifact."],
      ["Duplicated muscularis mucosae (versus submucosal invasion)", "Glands between two layers of muscle are still intramucosal; confirm with actin."],
      ["Gastric foveolar dysplasia", "Easy to underdiagnose; look for non-stratified basal nuclei and abundant cytoplasm."],
    ],
    pitfalls: [
      "Dysplasia often is patchy: a negative biopsy does not exclude it (sampling error).",
      "Do not diagnose LGD in markedly inflamed or ulcerated epithelium; use indefinite and re-biopsy after acid suppression (PPI).",
      "In EMR, a duplicated muscularis mucosae is not submucosa; true muscularis mucosae is deeper.",
      "Lateral margin thermal artifact prevents accurate assessment of a margin.",
      "Orient and pin EMR specimens promptly; poor fixation compromises staging.",
    ],
  },
  {
    id: "eso-viral",
    organ: "esophagus",
    name: "Herpes Simplex and Cytomegalovirus Esophagitis",
    group: "Inflammatory / infectious",
    tag: "Neutrophilic or paucicellular pattern",
    site: "Mid and distal esophagus.",
    figs: ["hsv"],
    clinical: [
      "HSV-1 (sometimes HSV-2): ulcers in the mid and distal esophagus.",
      "Self-limited in immunocompetent patients; acyclovir is the usual treatment.",
      "CMV mainly affects immunocompromised patients.",
    ],
    criteria: [
      "HSV: squamous epithelium at the ulcer edge shows viral cytopathic effect.",
      "CMV: intranuclear and cytoplasmic inclusions, mostly in endothelial and stromal cells at the ulcer base.",
    ],
    histology: [
      "HSV: smudgy chromatin, Cowdry A and B inclusions, nuclear molding, multinucleated cells, and margination of chromatin.",
      "CMV: large cells with intranuclear (owl-eye) and granular cytoplasmic inclusions.",
      "Viral infections belong to both the neutrophilic and the paucicellular patterns of esophagitis.",
    ],
    ihc: ["HSV and CMV immunostains confirm the diagnosis and detect infection when inclusions are sparse."],
    genetics: [],
    significance: [
      "Report as viral esophagitis (HSV or CMV) with the stain result.",
      "Include other causes of ulcers in the comment (drugs, GERD, resins, pills).",
    ],
    differential: [
      ["CMV versus HSV", "CMV inclusions are intranuclear or cytoplasmic in stromal and endothelial cells; HSV is in squamous epithelium."],
      ["Pill esophagitis and reflux ulcers", "No viral cytopathic effect; stains negative."],
      ["Candida", "Pseudohyphae with PAS-D or GMS."],
    ],
    pitfalls: ["Biopsy the ulcer edge (HSV) and ulcer base (CMV); necrotic debris alone is nondiagnostic."],
  },
  {
    id: "eso-pill",
    organ: "esophagus",
    name: "Pill Esophagitis and Resin (Kayexalate) Injury",
    group: "Drug injury",
    tag: "Neutrophilic pattern; look for refractile material",
    site: "Mid esophagus near the aortic arch and left main bronchus; any site with resin.",
    figs: ["pill-eso", "kayex-eso"],
    clinical: [
      "Common offenders: tetracycline and doxycycline, iron, bisphosphonates.",
      "Kayexalate (sodium polystyrene sulfonate) treats hyperkalemia; mural thickening, white plaques, and ulcers on endoscopy.",
    ],
    criteria: [
      "Neutrophil-mediated injury with ulcer.",
      "Refractile cellulose filler or brown iron pigment in the exudate.",
      "Kayexalate: basophilic, angulated crystals with a mosaic (\"fish scale\") pattern embedded in granulation tissue.",
    ],
    histology: [
      "Ulcer with granulation tissue and acute inflammation.",
      "Pill fragments: refractile, polarizable cellulose or pigment.",
      "Kayexalate crystals are purple-blue and angulated; stain variably with AFB and Congo red.",
    ],
    ihc: ["Iron stain (Prussian blue) for iron pills; polarization for fillers; AFB and Congo red patterns can help identify resin crystals."],
    genetics: [],
    significance: [
      "Report the injury pattern and any identified material.",
      "Correlate with the medication list; stopping the offending agent is curative.",
      "Resins in granulation tissue indicate ulcerated mucosa and prolonged exposure.",
    ],
    differential: [
      ["Reflux esophagitis", "Eosinophils, basal cell hyperplasia, no pill material."],
      ["Viral esophagitis", "Cytopathic effect and positive immunostain."],
      ["Candidiasis", "Pseudohyphae in parakeratosis."],
    ],
    pitfalls: ["A single biopsy may miss the pill fragment; deeper levels and polarization help."],
  },
  {
    id: "eso-lymphocytic",
    organ: "esophagus",
    name: "Lymphocytic Esophagitis",
    group: "Immune-mediated",
    tag: "Lymphocytic pattern",
    site: "Distal and mid esophagus; peripapillary region.",
    figs: ["lymph-eso"],
    clinical: [
      "Dysphagia in about 40% to 75%; GERD in about 25%; none in about 30%.",
      "Endoscopy normal in about 30%; rings in about 20%; plaques or furrows rare.",
      "Associations: medications, immune-mediated disorders (CVID, celiac disease), dysmotility (about 30%; achalasia), Crohn disease (more in children; up to 19%), and post-ablation biopsies in Barrett esophagus.",
    ],
    criteria: [
      "Increased intraepithelial lymphocytes (CD8+ T cells), predominantly in the peripapillary region.",
      "Intercellular edema (spongiosis) with few or no neutrophils.",
    ],
    histology: [
      "Lymphocytes with irregular nuclei around the papillae.",
      "Little or no neutrophils or eosinophils.",
    ],
    ihc: ["CD3 and CD8 are optional to confirm lymphocytes."],
    genetics: [],
    significance: [
      "Report as lymphocytic esophagitis pattern of injury with a comment suggesting clinical correlation (Crohn disease, immune disorders, medications).",
      "Avoid this diagnosis in GEJ biopsies, where GERD can cause the same pattern.",
    ],
    differential: [
      ["GERD", "Neutrophils or eosinophils, basal cell hyperplasia; distal and GEJ-predominant."],
      ["Lichenoid esophagitis", "Subepithelial band-like infiltrate with basal keratinocyte damage."],
      ["Viral esophagitis", "Cytopathic effect."],
    ],
    pitfalls: ["Do not diagnose in a GEJ biopsy; the diagnosis requires distal or mid esophageal tissue."],
  },
  {
    id: "eso-lichenoid",
    organ: "esophagus",
    name: "Lichenoid Esophagitis and Esophageal Lichen Planus",
    group: "Immune-mediated",
    tag: "Subepithelial band-like lymphocytes",
    site: "Esophagus; often with oral involvement.",
    figs: ["lichenoid-eso"],
    clinical: [
      "Lichen planus of the esophagus is rare and occurs with oral disease.",
      "Lacy white papules, erosion, desquamation, and stenosis; increased risk of squamous cell carcinoma.",
    ],
    criteria: [
      "Lymphocyte-rich inflammation with a subepithelial band-like infiltrate.",
      "Degenerated basal keratinocytes and dyskeratosis (Civatte bodies).",
    ],
    histology: [
      "Band-like lymphocytic infiltrate hugging the epithelial junction.",
      "Apoptotic basal cells and basal layer damage.",
    ],
    ihc: [
      "Direct immunofluorescence: globular IgM at the basal squamous junction and complement in necrotic keratinocytes support lichen planus.",
      "Without immunofluorescence, report lichenoid esophagitis.",
    ],
    genetics: [],
    significance: [
      "Lichenoid esophagitis has a differential that includes lichen planus, drugs, GVHD, and other immune diseases.",
      "Recommend clinical correlation, including oral and skin examination.",
    ],
    differential: [
      ["Lymphocytic esophagitis", "Intraepithelial rather than subepithelial infiltrate."],
      ["GVHD", "Apoptosis in the proper clinical setting."],
      ["Drug-induced injury", "History."],
    ],
    pitfalls: ["Without immunofluorescence the term lichen planus cannot be proven; use lichenoid esophagitis."],
  },
  /* ===================== NEW: STOMACH (Allende) ===================== */
  {
    id: "gas-phleg",
    organ: "stomach",
    name: "Acute Suppurative (Phlegmonous) Gastritis",
    group: "Inflammatory / infectious",
    tag: "Neutrophilic pattern; surgical emergency",
    site: "Gastric wall; stomach.",
    figs: ["phleg"],
    clinical: [
      "Local or disseminated bacterial infection (Streptococcus, Staphylococcus, Klebsiella, Enterococcus, others).",
      "Immunosuppressed patients and status post endoscopic resection.",
      "Mortality about 27%.",
    ],
    criteria: [
      "Neutrophil-rich infiltrate with submucosal microabscesses.",
      "Extensive mucosal injury or necrosis.",
      "No gas in the wall (different from emphysematous gastritis).",
    ],
    histology: [
      "Dense neutrophilic infiltrate in the mucosa and submucosa.",
      "Microabscesses and necrosis; bacteria on Gram stain.",
    ],
    ihc: ["Gram stain and cultures; H. pylori immunostain to exclude ordinary active gastritis."],
    genetics: [],
    significance: [
      "Clinical emergency; communicate promptly.",
      "Active gastritis differential: H. pylori (also chronic), syphilis, Crohn disease, infectious gastritis, NSAIDs.",
    ],
    differential: [
      ["Active H. pylori gastritis", "Superficial neutrophils with a chronic infiltrate and organisms."],
      ["Emphysematous gastritis", "Gas within the wall."],
      ["Ischemic necrosis", "Coagulative necrosis without microabscesses."],
    ],
    pitfalls: ["Small mucosal biopsies may show only nonspecific active inflammation; clinical severity drives the diagnosis."],
  },
  {
    id: "gas-ebv-crypto",
    organ: "stomach",
    name: "EBV-Associated and Cryptosporidium Gastritis",
    group: "Inflammatory / infectious",
    tag: "Infectious mimics of chronic gastritis",
    site: "Stomach (antrum or body).",
    figs: ["crypto-g", "ebv-g"],
    clinical: [
      "EBV gastritis: can occur in immunocompetent hosts (infectious mononucleosis); granular mucosa, erosions, ulcers, and even necrosis.",
      "Cryptosporidium parvum: coccidial infection of any part of the GI tract, most often the small intestine; watery diarrhea, weight loss, and abdominal pain.",
      "Cryptosporidium affects immunocompromised or immunocompetent patients, travelers, and institutionalized persons.",
    ],
    criteria: [
      "EBV: dense lymphocytic infiltrate lacking prominent plasma cells, neutrophils, or intestinal metaplasia; may have lymphoepithelial lesions.",
      "EBV: H. pylori immunostain negative; EBER in situ hybridization positive.",
      "Cryptosporidium: 4 to 6 micron organisms on the brush border.",
    ],
    histology: [
      "EBV: dense lymphoid infiltrate with epithelial injury.",
      "Cryptosporidium: small basophilic dots on the luminal surface of epithelial cells, with active gastritis.",
    ],
    ihc: [
      "EBER chromogenic in situ hybridization for EBV; H. pylori immunostain.",
      "Modified AFB (partial acid fast) and Warthin-Starry stains highlight Cryptosporidium.",
    ],
    genetics: [],
    significance: [
      "Consider these when chronic gastritis has no H. pylori on adequate stains.",
      "Caution: about 2% of H. pylori gastritis can be EBER positive.",
    ],
    differential: [
      ["H. pylori gastritis", "Organisms on stain; plasma cell rich."],
      ["Lymphocytic gastritis", "Intraepithelial lymphocytosis, no EBER."],
      ["Gastric lymphoma (including EBV-associated)", "Atypical cells and architectural effacement."],
    ],
    pitfalls: ["EBER positivity can occur with H. pylori gastritis; interpret with the morphologic pattern."],
  },
  {
    id: "gas-focal-granulomatous",
    organ: "stomach",
    name: "Focally Enhanced and Granulomatous Gastritis",
    group: "Inflammatory / infectious",
    tag: "Think Crohn disease; exclude infection",
    site: "Stomach; antrum more than body for granulomas.",
    figs: ["fe-gastritis", "crohn-g"],
    clinical: [
      "Focally enhanced gastritis occurs in 30% to 70% of Crohn disease patients (more in children) and in about 20% of pediatric ulcerative colitis.",
      "Crohn gastritis: nodularity, fold thickening, friable mucosa, aphthous ulcers.",
    ],
    criteria: [
      "Chronic gastritis with focal neutrophilic inflammation; granulomas more often in the antrum.",
      "Granulomatous inflammation categories: infections and noninfectious causes.",
    ],
    histology: [
      "Focally enhanced gastritis: a discrete focus of inflammation around glands, with the rest of the mucosa spared.",
      "Granulomas: epithelioid histiocytes, with or without giant cells.",
    ],
    ihc: ["H. pylori immunostain and special stains for mycobacteria and fungi when granulomas are present."],
    genetics: [],
    significance: [
      "Report the pattern and suggest correlation with Crohn disease or inflammatory bowel disease.",
      "Granulomatous gastritis infectious causes: mycobacteria; fungi (Candida, Aspergillus, mucormycosis, Histoplasma); parasites (Anisakis, Strongyloides, schistosomes).",
      "Noninfectious causes: Crohn disease, sarcoidosis (1% to 22%), isolated granulomatous disease, lymphoma, foreign-body reaction, vasculitis, drugs.",
    ],
    differential: [
      ["H. pylori gastritis", "Focal enhancement can also occur; stain and look for organisms."],
      ["Sarcoidosis", "Non-necrotizing granulomas, systemic disease."],
      ["Infectious granulomas", "Necrosis, special stains positive."],
    ],
    pitfalls: ["Focally enhanced gastritis is not specific for Crohn disease; always correlate."],
  },
  {
    id: "gas-collagenous",
    organ: "stomach",
    name: "Collagenous Gastritis",
    group: "Immune-mediated",
    tag: "Look at the subepithelial collagen table",
    site: "Stomach; adults may have diffuse GI involvement.",
    figs: ["coll-g"],
    clinical: [
      "In adults it can diffusely involve the GI tract (also collagenous sprue and colitis); in children it is limited to the stomach.",
    ],
    criteria: [
      "Discontinuous thickening of the subepithelial collagen table (more than 10 microns).",
      "Entrapped capillaries and inflammatory cells.",
    ],
    histology: [
      "Surface epithelial injury and intraepithelial lymphocytes.",
      "Chronic inflammation in the lamina propria.",
    ],
    ihc: ["Trichrome stain highlights the collagen band."],
    genetics: [],
    significance: ["Recommend evaluating the small bowel and colon in adults."],
    differential: [
      ["Radiation injury", "History; atypical stromal cells; vascular hyalinization."],
      ["Amyloid", "Congo red positive."],
      ["Healing ulcer", "Adjacent ulcer scar; focal."],
      ["Scleroderma", "Muscular and submucosal involvement."],
    ],
    pitfalls: ["Tangential sectioning of the basement membrane zone can mimic a thick collagen table; collagen should be discontinuous and entrap capillaries."],
  },
  {
    id: "gas-ici",
    organ: "stomach",
    name: "Immune Checkpoint Inhibitor Gastritis",
    group: "Drug injury",
    tag: "Lymphocytic or active pattern with apoptosis",
    site: "Stomach.",
    figs: ["ici-g"],
    clinical: ["Patients treated with anti-PD1, anti-PD-L1, or anti-CTLA4 agents; may be asymptomatic or have dyspepsia, nausea, and pain."],
    criteria: ["Lymphocytic or active gastritis with increased epithelial apoptosis and a lymphoplasmacytic lamina propria infiltrate."],
    histology: [
      "Intraepithelial lymphocytosis or neutrophilic cryptitis.",
      "Apoptotic bodies (arrow).",
      "Chronic gastritis pattern may occur.",
    ],
    ihc: ["H. pylori immunostain to exclude infection."],
    genetics: [],
    significance: ["Correlate with drug history; report pattern and suggest checkpoint inhibitor injury."],
    differential: [
      ["Lymphocytic gastritis (idiopathic, celiac, H. pylori)", "No drug history."],
      ["H. pylori gastritis", "Organisms; plasma cells."],
      ["GVHD or mycophenolate", "Transplant history."],
    ],
    pitfalls: ["Without the drug history, the pattern is nonspecific."],
  },
  {
    id: "gas-atrophy",
    organ: "stomach",
    name: "Evaluating Gastric Atrophy: Gastrin, Chromogranin, and ECL-Cell Hyperplasia",
    group: "Inflammatory / infectious",
    tag: "Antrum-like body biopsy",
    site: "Gastric body (corpus) and antrum.",
    figs: ["atrophic-body", "gastrin", "chromogranin"],
    clinical: [
      "Atrophic gastritis causes: autoimmune, H. pylori, and other environmental factors.",
      "Hypergastrinemia is marked in autoimmune gastritis, mild in H. pylori gastritis.",
    ],
    criteria: [
      "Atrophy is glandular dropout (less specific) or metaplasia (intestinal or pseudopyloric; more specific).",
      "Corpus biopsy algorithm: oxyntic mucosa (no atrophy); rare oxyntic glands, which may be antrum-like (pseudopyloric) or intestinal metaplasia.",
      "Gastrin immunostain separates a pseudopyloric corpus (no G cells) from true antral mucosa (G cells present).",
      "Describe distribution: body versus antrum, focal, multifocal, or diffuse.",
    ],
    histology: [
      "Mucus glands, foveolar hyperplasia, and pseudopyloric metaplasia without parietal cells (atrophic body mucosa).",
      "Loss of normal oxyntic epithelium.",
    ],
    ihc: [
      "Gastrin: location of mucosa (antrum versus antral-like body).",
      "Chromogranin: ECL-cell hyperplasia, linear (glands with at least 5 adjacent cells) or nodular (aggregates of at least 5 cells).",
    ],
    genetics: [],
    significance: [
      "ECL-cell hyperplasia occurs in about 40% of autoimmune atrophic gastritis; carcinoids in 2% to 10%.",
      "Neuroendocrine tumors arising in chronic atrophic gastritis are relatively innocuous (more than 95% 5-year survival).",
      "Suggest checking serum gastrin when neuroendocrine proliferation is seen.",
    ],
    differential: [
      ["Normal antral mucosa in a body biopsy", "G cells present; correlate with biopsy site."],
      ["H. pylori-associated atrophy", "Antral-predominant, multifocal, organisms may be sparse."],
      ["Autoimmune gastritis", "Body-limited, deep plasma cell-rich inflammation, antral G-cell hyperplasia."],
    ],
    pitfalls: ["Biopsies from the incisura or transition zone can look atrophic; confirm with site labels and gastrin stain."],
  },
  {
    id: "gas-phg",
    organ: "stomach",
    name: "Portal Hypertensive Gastropathy and Gastric Ischemic Necrosis",
    group: "Ischemic / vascular",
    tag: "Paucicellular pattern; clinical correlation",
    site: "Gastric body (PHG), antrum (GAVE).",
    figs: ["phg", "gave-cd61", "sma-necrosis"],
    clinical: [
      "History of portal hypertension for PHG; endoscopy shows snake-skin (mosaic) mucosa.",
      "GAVE: rare, associated with autoimmune disorders; 70% women older than 65 years.",
    ],
    criteria: [
      "PHG: reactive mucin loss, subepithelial edema, numerous ectatic congested capillaries, little inflammation; histology is not specific.",
      "GAVE: dilated lamina propria capillaries with fibrin thrombi (CD61 positive).",
    ],
    histology: [
      "PHG and GAVE both resemble reactive gastropathy.",
      "Gastric necrosis (for example due to superior mesenteric artery thrombosis) shows coagulative necrosis of the mucosa with vascular thrombosis.",
    ],
    ihc: ["CD61 highlights fibrin thrombi in GAVE."],
    genetics: [],
    significance: [
      "Report PHG as a descriptive pattern requiring clinical correlation.",
      "Spectrum of disease: watermelon stomach (longitudinal stripes) and snake skin (mosaic).",
    ],
    differential: [
      ["Reactive gastropathy", "Prominent foveolar hyperplasia and mucin depletion; no vascular ectasia."],
      ["GAVE", "Antral; CD61-positive thrombi; focal."],
      ["PHG", "Body; ectasia; no CD61 thrombi."],
    ],
    pitfalls: ["PHG and reactive gastropathy overlap; the clinical history is essential."],
  },
  /* ===================== NEW: SMALL INTESTINE (Allende) ===================== */
  {
    id: "si-iel",
    organ: "small-intestine",
    name: "Intraepithelial Lymphocytosis with Preserved Villi",
    group: "Inflammatory / infectious",
    tag: "Approach to the duodenal biopsy",
    site: "Duodenum.",
    figs: ["iel"],
    clinical: ["Common finding; the differential is broad and depends on clinical context."],
    criteria: [
      "Approach: low power architecture, mucosal surface (Giardia), epithelium, lamina propria.",
      "Normal intraepithelial lymphocytes decrease from villus base to tip; increased IELs at the tips with a normal villous architecture is mild intraepithelial lymphocytosis.",
    ],
    histology: [
      "Epithelium: foveolar metaplasia, epithelial injury, lack of certain cell types, subepithelial collagen thickness.",
      "Lamina propria: plasma cells present? abnormal infiltrates? amyloid?",
    ],
    ihc: ["CD3 can highlight IELs; special stains for Giardia or organisms when indicated."],
    genetics: [],
    significance: [
      "Report as increased intraepithelial lymphocytosis with intact villous architecture and add a comment.",
      "Differential: celiac disease, infections (H. pylori, Giardia, Cryptosporidium), NSAIDs, bacterial overgrowth, Crohn disease, immune deficiencies (CVID, IgA deficiency), dietary hypersensitivity (cow milk, soy, cereals).",
    ],
    differential: [
      ["Celiac disease", "Serology positive; may progress to villous blunting."],
      ["Medication injury (NSAIDs)", "History; apoptosis."],
      ["Infection (Giardia, H. pylori)", "Organisms or active gastritis."],
    ],
    pitfalls: ["Do not diagnose celiac disease from histology alone; serology and clinical response are required."],
  },
  {
    id: "si-whipple-mai",
    organ: "small-intestine",
    name: "Whipple Disease and Mycobacterium avium-intracellulare (MAI)",
    group: "Inflammatory / infectious",
    tag: "Macrophage-rich lamina propria; special stains",
    site: "Duodenum and jejunum.",
    figs: ["histochem", "whipple", "mai"],
    clinical: [
      "Whipple disease: caused by failed phagocytosis of Tropheryma whipplei.",
      "MAI: seen in immunocompromised patients.",
    ],
    criteria: [
      "Macrophages with foamy cytoplasm distend the lamina propria (PAS-D positive in Whipple disease).",
      "AFB stain is positive in MAI and negative in Whipple disease.",
    ],
    histology: [
      "Whipple: dilated lacteals and extracellular lipid deposits; PAS-D positive macrophages.",
      "MAI: macrophages packed with organisms, positive for both AFB and PAS-D.",
    ],
    ihc: [
      "PAS-D and AFB stains separate the two (Whipple is PAS-D positive/AFB negative).",
      "PCR for T. whipplei confirms Whipple disease.",
    ],
    genetics: [],
    significance: ["Always run PAS-D and AFB when the lamina propria shows foamy macrophages."],
    differential: [
      ["Macrophage-rich changes (foamy histiocytes)", "Special stains negative."],
      ["Crohn disease or sarcoid", "Granulomas rather than sheets of macrophages."],
    ],
    pitfalls: ["MAI also stains with PAS-D: look at the AFB result to separate it from Whipple disease."],
  },
  {
    id: "si-peg-adeno",
    organ: "small-intestine",
    name: "Eosinophilic Gastroenteritis, Adenovirus Enteritis, and Tufting Enteropathy",
    group: "Other pattern",
    tag: "Less common duodenal patterns",
    site: "Small intestine; pediatric patients for adenovirus and tufting enteropathy.",
    figs: ["peg", "adeno-si", "tufting"],
    clinical: [
      "Primary eosinophilic gastroenteritis is a diagnosis of exclusion.",
      "Adenovirus enteritis: infection of epithelial cells, diarrhea in immunocompromised patients.",
      "Tufting enteropathy: congenital pediatric disorder with intractable diarrhea.",
    ],
    criteria: [
      "Eosinophilic gastroenteritis: sheets of eosinophils, eosinophil-mediated injury with microabscesses, degranulating eosinophils, involvement of deeper layers (muscularis propria, subserosa).",
      "Adenovirus: smudged nuclei in surface epithelium highlighted by immunostain.",
      "Tufting enteropathy: epithelial tufts with villous atrophy.",
    ],
    histology: [
      "Eosinophilic gastroenteritis: same differential as other GI sites (parasites, drugs, Crohn disease, GVHD, vasculitis).",
      "Adenovirus: nuclear smudging in epithelial cells.",
      "Tufting enteropathy: focal surface epithelial tufts.",
    ],
    ihc: ["Adenovirus immunostain."],
    genetics: ["Tufting enteropathy: associated with EPCAM and SPINT2 variants."],
    significance: ["Eosinophilic gastroenteritis: exclude secondary causes before assigning a primary diagnosis."],
    differential: [
      ["Celiac disease and autoimmune enteropathy", "IELs, apoptosis, or lack of goblet cells."],
      ["Infection (viral, parasitic)", "Special stains."],
    ],
    pitfalls: ["Eosinophils are normal in the lamina propria; absolute thresholds are not defined."],
  },
  /* ===================== NEW: COLON, NON-IBD (Allende) ===================== */
  {
    id: "col-pattern",
    organ: "colon",
    name: "Active and Chronic Colitis Patterns of Injury",
    group: "Other pattern",
    tag: "Start here: acute versus chronic",
    site: "Colon and rectum.",
    figs: ["chr-branched", "chr-pyloric", "chr-paneth", "chr-granuloma", "prep"],
    clinical: [
      "Approach: pattern of injury (acute or chronic?), distribution (diffuse or segmental, proximal or distal, mucosal or transmural), accompanying findings, then differential.",
      "Patterns: active and/or chronic colitis; ischemic; lymphocytic or collagenous; paucicellular with increased apoptosis; eosinophil-mediated.",
    ],
    criteria: [
      "Active (acute) colitis: neutrophil-mediated epithelial injury (cryptitis, crypt abscesses), erosion or ulcer; may or may not have chronic features.",
      "Chronic colitis: crypt architectural distortion; basal plasmacytosis or lymphoplasmacytosis; Paneth cell metaplasia (left colon) or pyloric gland metaplasia; may also show activity.",
      "Chronic features: loss of crypt parallelism, crypt foreshortening (tips do not reach the muscularis mucosae), basal lymphoid aggregates.",
    ],
    histology: [
      "Acute: crypt architecture preserved; superficial lamina propria expansion with neutrophils (eosinophils variable).",
      "Chronic: crypt distortion; diffuse (superficial and deep) mixed lymphocytes and plasma cells; basal plasmacytosis always present.",
      "Neutrophilic injury is present in acute colitis and variable in chronic colitis; Paneth cells (left colon) are absent in acute and variable in chronic colitis.",
    ],
    ihc: ["Special stains and immunostains as needed for infection (CMV, adenovirus, organisms)."],
    genetics: [],
    significance: [
      "Acute colitis differential: infections (bacteria, C. difficile, CMV), ischemia, medications (NSAIDs), IBD, bowel preparation.",
      "Chronic (active) colitis differential: infections (amebas, TB), ischemia, medications, IBD, radiation, diverticular disease, solitary rectal ulcer syndrome.",
      "Report the pattern, then the differential and a clinical correlation line.",
    ],
    differential: [
      ["Acute self-limited (infectious) colitis", "Preserved architecture, superficial neutrophils; no basal plasmacytosis."],
      ["Chronic IBD", "Architectural distortion, basal plasmacytosis, Paneth cell metaplasia."],
      ["Bowel preparation artifact", "Flattened surface epithelium and mild injury without true inflammation."],
    ],
    pitfalls: [
      "Normal rectum always has slight crypt architectural distortion.",
      "Crypt distortion adjacent to a lymphoid aggregate is not chronic colitis.",
      "Early or treated IBD may lack chronic features.",
    ],
  },
  {
    id: "col-infection",
    organ: "colon",
    name: "Infectious Colitis: C. difficile, CMV, Adenovirus, Cryptosporidium, TB, Amebiasis",
    group: "Inflammatory / infectious",
    tag: "Acute colitis differential",
    site: "Colon; cecum for TB and amebiasis.",
    figs: ["cdiff", "crypto-c", "cmv-c", "adeno-c", "tb", "ameba"],
    clinical: [
      "C. difficile: antibiotic-associated colitis; pseudomembranes on endoscopy.",
      "Cryptosporidium: watery diarrhea in immunocompromised patients and others.",
      "CMV and adenovirus: immunocompromised hosts.",
      "Tuberculosis and amebiasis: chronic infections; travel or endemic exposure.",
    ],
    criteria: [
      "C. difficile (pseudomembranous colitis): volcano-like fibrin and neutrophil eruptions from injured crypts.",
      "CMV: viral inclusions; confirm with immunostain.",
      "Adenovirus: smudged nuclei; confirm with immunostain.",
      "Cryptosporidium: 4 to 6 micron organisms on the brush border.",
      "TB: caseating or non-caseating granulomas; AFB positive (sparse).",
      "Amebiasis: flask-shaped ulcers; trophozoites resemble macrophages (6 to 40 microns, bubbly cytoplasm, PAS positive).",
    ],
    histology: [
      "Pseudomembranes can also occur in ischemic colitis, so the pattern is not specific.",
      "Chronic infections (TB, amebiasis) create chronic active colitis with granulomas or ulcers.",
    ],
    ihc: ["CMV and adenovirus immunostains; AFB and PAS-D; Warthin-Starry or modified AFB for Cryptosporidium."],
    genetics: ["C. difficile toxin PCR is a stool test; PCR on biopsy has limited sensitivity."],
    significance: [
      "Pseudomembranes: the biopsy does not distinguish C. difficile from ischemic colitis reliably; correlate with stool testing.",
      "Dignan and Greenson (AJSP 1997): ischemic colitis and C. difficile colitis may overlap morphologically.",
    ],
    differential: [
      ["Ischemic colitis", "Withered crypts, hyalinized lamina propria, thrombi."],
      ["Crohn disease", "Granulomas with chronic changes; transmural."],
      ["Other infections", "Special stains and cultures."],
    ],
    pitfalls: ["Do not diagnose C. difficile from pseudomembranes alone."],
  },
  {
    id: "col-ischemic",
    organ: "colon",
    name: "Ischemic Colitis (Acute and Chronic)",
    group: "Ischemic / vascular",
    tag: "Superficial necrosis with crypt withering",
    site: "Watershed areas: splenic flexure, rectosigmoid junction; right colon in low flow states.",
    figs: ["isch", "isch-pm"],
    clinical: [
      "Causes: low-flow states (sepsis, shock, cardiac failure, strenuous exercise); thrombi or emboli (atherosclerosis, hypercoagulable state, oral contraceptives); mechanical (adhesions, volvulus, intussusception); drugs (estrogen compounds, cocaine, migraine medications); vasculitis (collagen vascular disease, CMV); enterohemorrhagic E. coli O157:H7.",
    ],
    criteria: [
      "Superficial mucosal necrosis with sparing of the deeper crypts.",
      "Hemorrhage in the lamina propria.",
      "Withered or atrophic crypts, regenerative-type crypts, and hyalinized lamina propria.",
    ],
    histology: [
      "Erosion and regenerative changes; fibrin thrombi may be present.",
      "Pseudomembranes can mimic C. difficile.",
      "Can be secondary to vasculitis or amyloidosis.",
      "Chronic ischemia: crypt atrophy, hyalinization, fibrosis, and strictures.",
    ],
    ihc: ["Congo red when amyloid is considered."],
    genetics: [],
    significance: [
      "Report as ischemic-type injury with the differential (infection, medications, radiation, vasculitis).",
      "Clinical history and distribution decide.",
    ],
    differential: [
      ["C. difficile colitis", "Overlapping morphology; stool testing."],
      ["Radiation colitis", "Atypical stromal cells and vascular hyalinization with history."],
      ["Kayexalate or other drug injury", "Crystals or history."],
    ],
    pitfalls: ["Thrombi are uncommon; absence does not exclude ischemia."],
  },
  {
    id: "col-drug-rad",
    organ: "colon",
    name: "Kayexalate (Resin) and Radiation Colitis",
    group: "Drug injury",
    tag: "Crystals; atypical stromal cells",
    site: "Colon and rectum.",
    figs: ["resin-crystals", "rad-fibro", "rad-chronic"],
    clinical: [
      "Kayexalate (sodium polystyrene) is an ion-exchange resin for hyperkalemia; with sorbitol it can cause ischemia and intestinal necrosis.",
      "Radiation colitis: diarrhea and abdominal pain; endoscopy shows edema and dusky mucosa; injury requires about 4500 rads, and lesions occur in 25% to 50% after 5000 to 6000 rads.",
      "Acute radiation injury develops hours to days after therapy; chronic injury in 5% to 15% of pelvic radiation cases at 6 to 24 months.",
    ],
    criteria: [
      "Kayexalate: purple-blue angulated crystals in the lumen or ulcer; other resins (colesevelam, colestipol, cholestyramine, sevelamer) have distinctive colors and stains.",
      "Acute radiation: epithelial flattening, apoptosis, mucin loss, decreased mitoses, increased inflammatory cells (often eosinophils).",
      "Chronic radiation: strictures, fistulas, and ulcers; dilated mucosal and submucosal vessels with hyalinization; atypical fibroblasts and endothelial cells.",
    ],
    histology: [
      "Resin crystals with fish-scale cracking and mosaic pattern.",
      "Chronic radiation shows ischemic-type injury and stromal atypia.",
    ],
    ihc: ["AFB and Congo red patterns help identify resin type."],
    genetics: [],
    significance: ["Report the pattern with the likely cause and correlate with the medication and radiation history."],
    differential: [
      ["Ischemic colitis", "No resin; no radiation history."],
      ["Collagenous colitis", "Subepithelial collagen without stromal atypia."],
    ],
    pitfalls: ["Atypical stromal cells in radiation injury should not be called malignant."],
  },
  {
    id: "col-srus",
    organ: "colon",
    name: "Solitary Rectal Ulcer Syndrome (Mucosal Prolapse)",
    group: "Other pattern",
    tag: "Fibromuscular obliteration; mimics IBD",
    site: "Rectum, 4 to 18 cm from the anal margin; anal canal or sigmoid.",
    figs: ["srus"],
    clinical: [
      "Also called mucosal prolapse syndrome; includes inflammatory cloacogenic polyp (lower rectum and anal transition zone).",
      "Solitary or multiple ulcerated or polypoid lesions; usually age 20s to 30s, rarely in children.",
    ],
    criteria: [
      "Proliferation of fibroblasts and smooth muscle cells in the lamina propria (fibromuscular obliteration).",
      "Architectural distortion with a relatively paucicellular lamina propria; surface ulceration.",
    ],
    histology: [
      "Distorted, elongated crypts with serrated or villiform surface.",
      "Smooth muscle fibers extending upward between crypts.",
    ],
    ihc: [],
    genetics: [],
    significance: ["Include in the chronic colitis differential; correlate with rectal prolapse and straining."],
    differential: [
      ["Ulcerative colitis or Crohn disease", "Dense plasma cell-rich inflammation."],
      ["Ischemic colitis", "Crypt withering and hyalinization."],
      ["Neoplasia (adenoma)", "Cytologic atypia."],
    ],
    pitfalls: ["Reactive atypia in regenerating crypts can be mistaken for dysplasia."],
  },
  {
    id: "col-diverticular",
    organ: "colon",
    name: "Diverticular Disease-Associated Colitis",
    group: "Inflammatory / infectious",
    tag: "Localized chronic colitis near diverticula",
    site: "Sigmoid colon.",
    figs: ["diverticular"],
    clinical: ["Chronic active colitis adjacent to diverticula; mucosa away from the diverticulum is normal."],
    criteria: ["Chronic active colitis restricted to the segment with diverticula."],
    histology: ["Crypt distortion, basal plasmacytosis, and granulomas can be present; normal mucosa away from the diverticulum."],
    ihc: [],
    genetics: [],
    significance: ["Can mimic IBD; avoid a diagnosis of IBD from sigmoid biopsies in a patient with diverticulosis unless other sites are involved."],
    differential: [
      ["Ulcerative colitis or Crohn disease", "Involvement beyond the diverticular segment; rectal involvement."],
    ],
    pitfalls: ["Sample normal-appearing mucosa away from the diverticula when possible."],
  },
  {
    id: "col-microscopic",
    organ: "colon",
    name: "Microscopic Colitis: Collagenous and Lymphocytic Colitis",
    group: "Immune-mediated",
    tag: "Watery diarrhea with normal endoscopy",
    site: "Colon, any segment.",
    figs: ["cc", "amyloid", "cc-perf", "lc", "lc-iel"],
    clinical: [
      "Collagenous colitis: incidence 0.6 to 2.3 per 100,000; chronic watery diarrhea; normal colonoscopy (patchy edema or abnormal vascular pattern in about 30%); 85% women in their 50s to 60s, often smokers; more in Western countries.",
      "17% to 40% have autoimmune disease (celiac disease, myasthenia gravis, thyroiditis, rheumatoid arthritis, autoimmune gastritis).",
      "Lymphocytic colitis: incidence 5.7 per 100,000; more even sex distribution (F:M 2.4:1); associated with celiac disease and drugs (ticlopidine, carbamazepine, ranitidine, simvastatin); increased HLA-A1.",
      "Rare complication: colonic perforation in severe collagenous colitis, with linear ulcers.",
    ],
    criteria: [
      "Collagenous colitis: thickened subepithelial collagen band with entrapment of inflammatory cells and capillaries, intraepithelial lymphocytosis, and surface epithelial injury.",
      "Lymphocytic colitis: intraepithelial lymphocytosis (more than 20 per 100 surface epithelial cells) with lamina propria chronic inflammation and no thickened collagen.",
      "Relatively preserved architecture with top-heavy lamina propria inflammation (blue at low power).",
    ],
    histology: [
      "Eosinophils may be prominent; may or may not have signs of chronicity.",
      "Epithelial injury: flattening, mucin loss, detachment.",
    ],
    ihc: ["Trichrome stain shows the collagen band; Congo red when amyloid is possible."],
    genetics: [],
    significance: ["Rule out amyloid in thick subepithelial bands."],
    differential: [
      ["Nonspecific changes (diverticulitis, solitary rectal ulcer, ischemia)", "Collagen is thick or tapered; no true entrapment."],
      ["Tangentially cut subepithelial basement membrane", "Lacks inflammation."],
      ["Lymphocytic colitis", "No collagen thickening."],
      ["Scleroderma", "Involves the muscularis propria."],
    ],
    pitfalls: ["Take biopsies from right and left colon; changes can be patchy and more prominent proximally."],
  },
  {
    id: "col-eosinophilic",
    organ: "colon",
    name: "Eosinophilic Colitis and Systemic Mastocytosis Involving the Colon",
    group: "Immune-mediated",
    tag: "Too many eosinophils: look at the cause",
    site: "Colon; eosinophil counts vary by segment.",
    figs: ["eos-c", "mast"],
    clinical: [
      "Normal eosinophils in lamina propria decrease from proximal to distal (about 10 to 70 per HPF in the right colon; 1 to 30 per HPF in the rectum); geographic variation.",
      "Allergic colitis of infancy: diarrhea and rectal bleeding in the first months of life; immune reaction to cow milk or soy protein.",
      "Primary eosinophilic colitis (adults and older children): rare; peripheral eosinophilia in about 50%.",
    ],
    criteria: [
      "Increased eosinophils (more than 60 per 10 HPF in lamina propria), degranulation, eosinophil-mediated injury and crypt abscesses, minimal acute and chronic inflammation, eosinophils in muscularis mucosae or submucosa.",
      "Systemic mastocytosis (WHO 2017): major criterion (compact aggregates of more than 15 mast cells) plus 1 minor criterion, or 3 minor criteria (abnormal morphology, aberrant CD2 and/or CD25, KIT mutation, serum tryptase above 20 ng/mL).",
    ],
    histology: [
      "No absolute quantitative threshold is defined; increase is subjective.",
      "Mast cells: confluent sheets of CD117-positive cells with spindled or ovoid morphology and CD25 coexpression indicate systemic mastocytosis.",
      "Scattered mast cells without aggregates and without aberrant CD25 are not mastocytosis.",
    ],
    ihc: ["CD117 (KIT) and CD25 immunostains; tryptase."],
    genetics: ["KIT mutation (D816V) is a minor criterion in systemic mastocytosis."],
    significance: [
      "Eosinophilic pattern differential: parasites (Strongyloides, schistosomes, Trichuris), drugs (aspirin, ticlopidine, carbamazepine, clozapine, NSAIDs, tacrolimus, gold), IBD, connective tissue disorders, vasculitis (Churg-Strauss, polyarteritis nodosa), malignancies (chronic eosinophilic leukemia, systemic mastocytosis, lymphoma).",
      "Mastocytosis in the colon: many have an asymptomatic or indolent clinical course; report CD25 coexpression.",
    ],
    differential: [
      ["Parasitic infection", "Stool studies and travel history."],
      ["Crohn disease", "Granulomas, architectural distortion."],
      ["Normal right colon eosinophilia", "Proximal colon has more eosinophils normally."],
    ],
    pitfalls: ["Do not diagnose eosinophilic colitis from a count alone."],
  },
  {
    id: "col-gvhd",
    organ: "colon",
    name: "Graft-Versus-Host Disease and Mycophenolate Toxicity",
    group: "Immune-mediated",
    tag: "Paucicellular pattern with apoptosis",
    site: "Rectum, colon; any GI level.",
    figs: ["gvhd-apop", "mmf"],
    clinical: [
      "GVHD: complication of hematopoietic stem cell transplantation, rare in solid organ transplantation; 4% to 13% involve the GI tract; diarrhea; rectal biopsy is the usual sample.",
      "Mycophenolate (MMF): immunosuppressive used in solid organ transplantation; GI effects in about 45% (diarrhea, nausea, vomiting, abdominal pain, colonic necrosis or perforation).",
    ],
    criteria: [
      "Apoptosis: patchy (assess at least 8 sections), no minimum threshold (one apoptotic body per biopsy fragment; total bodies at least the number of biopsy pieces; scattered bodies in more than 1 crypt); deeper crypts; eosinophils in lamina propria; pericapillary hemorrhage.",
      "Lerner grading: 1 isolated apoptotic epithelial cells without crypt loss; 2 loss of isolated crypts without contiguous loss; 3 loss of 2 or more contiguous crypts; 4 extensive crypt loss with mucosal denudation.",
      "Chronic GVHD: destruction of glands, ulcers, submucosal fibrosis (not specific).",
    ],
    histology: [
      "MMF toxicity patterns: GVHD-like, IBD-like, ischemic, self-limited colitis-like.",
      "MMF: individual glands with epithelial injury; variable lamina propria inflammation; increased apoptosis.",
    ],
    ihc: ["CMV immunostain is required to exclude infection."],
    genetics: [],
    significance: [
      "Diagnosing GVHD in three tiers: not GVHD; possible GVHD (cannot exclude CMV or drugs); likely GVHD (unequivocal findings without confounders).",
      "Histologic grade often does not correlate with endoscopy or clinical severity.",
      "Differential for apoptosis: conditioning regimens (first weeks after transplant), CMV, cryptosporidium, MMF, proton pump inhibitors.",
    ],
    differential: [
      ["Conditioning regimen toxicity", "Within about 20 days after transplantation."],
      ["CMV", "Inclusions and immunostain."],
      ["Mycophenolate", "Drug history; indistinguishable from GVHD in many cases."],
    ],
    pitfalls: ["Single apoptotic bodies occur normally in some crypts, especially in the right colon and after bowel preparation."],
  },
  {
    id: "col-pd1",
    organ: "colon",
    name: "Immune Checkpoint Inhibitor (Anti-PD1 and Anti-CTLA4) Colitis",
    group: "Drug injury",
    tag: "Active colitis with apoptosis, or lymphocytic pattern",
    site: "Colon; terminal ileum and upper GI can be involved.",
    figs: ["pd1-pembro", "pd1-nivo", "pd1-ipi", "pd1-chronic"],
    clinical: [
      "Seen with pembrolizumab, nivolumab, ipilimumab, and combinations in patients with melanoma and other cancers; diarrhea is the main symptom.",
      "Ipilimumab (anti-CTLA4) can cause an autoimmune-like enteropathy.",
    ],
    criteria: [
      "Active colitis with increased crypt epithelial apoptosis; neutrophilic cryptitis.",
      "Lymphocytic colitis pattern with intraepithelial lymphocytosis.",
      "Chronic mucosal injury with prominent lymphoplasmacytic infiltrate and eosinophils occurs.",
    ],
    histology: [
      "Increased crypt apoptosis; crypt abscesses; features of chronicity in recurrent cases.",
      "Ipilimumab: increased apoptosis, intraepithelial lymphocytes, crypt abscesses.",
      "Anti-PD1: active colitis with apoptosis, lymphocytic colitis, or chronic active colitis.",
    ],
    ihc: ["CMV immunostain to exclude superimposed infection."],
    genetics: [],
    significance: [
      "Diagnosis rests on the pattern plus drug history; review other causes (infection, ischemia).",
      "Summary approach: identify the pattern of injury, differential diagnosis, review clinical history including medications.",
    ],
    differential: [
      ["Ulcerative colitis or Crohn disease", "Preceding disease; chronic features."],
      ["GVHD and mycophenolate", "Transplant history."],
      ["Infectious colitis", "Stool studies, immunostains."],
    ],
    pitfalls: ["Histology alone cannot prove drug causation; always communicate the pattern and suggest drug-induced injury."],
  },
  /* ===================== NEW: IBD (Patil) ===================== */
  {
    id: "ibd-uc",
    organ: "ibd",
    name: "Ulcerative Colitis (Including Unusual Patterns)",
    group: "IBD",
    tag: "Continuous mucosal disease from the rectum",
    site: "Rectum and colon; backwash ileitis in some; occasional upper GI involvement.",
    figs: ["uc-gross", "uc-micro", "uc-cryptitis", "uc-polyp", "uc-quiescent", "uc-backwash", "uc-duod", "uc-gran", "ibd-chronic", "ibd-ti", "ibd-normal-rectum", "ibd-lymphagg"],
    clinical: [
      "Diffuse, continuous inflammation beginning at the rectum; usually left-sided and progressing proximally.",
      "Inflammation is restricted to the mucosa and superficial submucosa.",
      "Quiescent UC: thin colonic wall that lies flat on opening.",
      "Ileal pouch-anal anastomosis (IPAA) is a continence-restoring procedure; it is contraindicated in Crohn disease, so the UC versus Crohn distinction matters (pouch failure, fistulas, short bowel).",
    ],
    criteria: [
      "Chronic colitis pattern: crypt distortion, basal lymphoplasmacytosis, Paneth or pyloric metaplasia, with activity (cryptitis, crypt abscesses).",
      "Distribution: diffuse and continuous with the rectum; terminal ileum usually uninflamed (backwash ileitis in about 10%).",
      "Mucosal atrophy marked; serosa uninflamed; strictures and fistulae rare.",
    ],
    histology: [
      "Basal lymphoplasmacytosis; cryptitis and crypt abscesses indicate activity.",
      "Inflammatory (filiform) polyps; quiescent colitis shows mild architectural distortion with reduced inflammation.",
      "Unusual variants: discontinuous distribution (oral or topical therapy), cecal or ascending colon inflammation in left-sided colitis (patch), appendiceal involvement as a skip lesion, pediatric UC at presentation, backwash ileitis, upper GI involvement, granulomas, fulminant colitis.",
      "Treated UC: patchy disease is expected and should not be misread as Crohn disease (Kleer and Appelman 1998: 38 of 41 patients had non-diffuse disease at some time).",
      "Pediatric untreated UC: relative or complete rectal sparing or patchy disease in about 21% to 26%; minimal chronicity; do not misdiagnose as Crohn disease.",
      "Backwash ileitis: 5% to 35%; usually 1 to 2 cm of terminal ileum in continuity with cecal inflammation; no implication for pouchitis or dysplasia.",
      "Upper GI in UC: stomach changes are nonspecific (focal gastritis, basal mixed inflammation, superficial plasmacytosis); diffuse chronic duodenitis.",
      "Granulomas in UC: usually crypt rupture-associated; epithelioid granulomas favor Crohn disease.",
    ],
    ihc: ["No immunostain is diagnostic; use stains to exclude infection (CMV) in refractory cases."],
    genetics: [],
    significance: [
      "Cancer risk: about 2% after 10 years of disease, 8% after 20 years, and 18% after 30 years; other risk factors include extent of disease, primary sclerosing cholangitis, and family history of colorectal cancer.",
      "Report the activity, chronicity, extent, and any dysplasia; recognize unusual variants because they change the diagnosis.",
    ],
    differential: [
      ["Crohn disease", "Segmental, transmural, granulomas, rectal sparing, ileum involved."],
      ["Infectious colitis", "Acute pattern; organisms or positive cultures."],
      ["Ischemic colitis and radiation colitis", "History and stromal or vascular changes."],
      ["Treated UC", "Patchiness and reduced activity do not mean Crohn disease."],
    ],
    pitfalls: [
      "Normal rectum always shows slight crypt architectural distortion; do not call it chronic colitis (Pitfall 1).",
      "Crypt distortion near lymphoid aggregates is not chronic colitis (Pitfall 2).",
      "Pediatric and treated UC can have rectal sparing or patchy disease.",
    ],
  },
  {
    id: "ibd-crohn",
    organ: "ibd",
    name: "Crohn Disease",
    group: "IBD",
    tag: "Segmental, transmural, granulomatous",
    site: "Any GI level; terminal ileum most often (more than 80%); colon, usually right-sided; upper GI.",
    figs: ["cd-gross", "cd-cobble", "cd-fissure", "cd-rosary", "cd-mm", "cd-neural", "cd-gran", "cd-gastritis-gran"],
    clinical: [
      "Bowel is thickened and fibrotic and does not lie flat.",
      "Cobblestone mucosa with serpiginous (fissuring) ulcers; creeping fat and adhesions.",
      "Strictures and fistulae are common; anal disease is common (++++).",
    ],
    criteria: [
      "Segmental distribution (about 50% have a normal rectum).",
      "Transmural inflammation with fissuring ulcers and transmural lymphoid aggregates.",
      "Granulomas: found in 30% to 40% of resections; often perivascular; deeper (submucosal or deeper) granulomas are more specific.",
    ],
    histology: [
      "Deep serosal lymphoid aggregates (\"Crohn rosary\"), thickened muscularis mucosae, neural hypertrophy, pyloric gland metaplasia.",
      "Granulomas: epithelioid; in biopsies of the esophagus, stomach, small bowel, and colon.",
      "Upper GI involvement may show focally enhanced gastritis or granulomas.",
    ],
    ihc: ["Special stains and PCR to exclude infection when granulomas are numerous or necrotizing."],
    genetics: [],
    significance: [
      "Numerous or necrotizing granulomas should prompt workup for infection (special stains, PCR).",
      "Report as Crohn disease only with supporting clinical, endoscopic, and radiologic correlation; biopsies often show only chronic active colitis.",
    ],
    differential: [
      ["Ulcerative colitis", "Continuous disease, mucosal restriction, backwash ileitis only."],
      ["Intestinal tuberculosis", "Caseating granulomas; AFB positive."],
      ["Diverticular disease-associated colitis", "Confined to the diverticular segment."],
    ],
    pitfalls: ["Granulomas can occur in UC (crypt rupture) and in infection; context is needed."],
  },
  {
    id: "ibd-indeterminate",
    organ: "ibd",
    name: "Fulminant Colitis and Inflammatory Bowel Disease, Unclassified (\"Indeterminate Colitis\")",
    group: "IBD",
    tag: "Overlapping features; overused term",
    site: "Colectomy specimens and biopsies.",
    figs: ["uc-fulm"],
    clinical: [
      "5% to 20% of patients show overlapping UC and Crohn features.",
      "Fulminant colitis may show deep fissuring ulcers, relative rectal sparing, and transmural lymphoid aggregates in areas of deep ulcers.",
    ],
    criteria: [
      "Use \"chronic inflammatory bowel disease, unknown type\" for true overlap.",
      "Distinguishing severe UC from Crohn disease in fulminant colitis can be extremely challenging.",
    ],
    histology: ["Deep ulcers with lymphoid aggregates; chronic changes."],
    ihc: [],
    genetics: [],
    significance: [
      "The term is overused when clinical, radiologic, or treatment information is lacking.",
      "Causes of overuse: unrecognized UC variants, pathologic changes due to therapy, absence of rectal involvement in otherwise classic UC, a second complicating disease (ischemia, infection), and limited resections.",
    ],
    differential: [["Severe UC versus Crohn disease", "Review the entire specimen and clinical course."]],
    pitfalls: ["Do not use \"indeterminate\" when the lack of information is the reason."],
  },
  {
    id: "ibd-dysplasia",
    organ: "ibd",
    name: "IBD-Associated Dysplasia and Carcinoma",
    group: "Dysplasia / preneoplastic",
    tag: "Do not use the term DALM",
    site: "Colon and rectum with long-standing colitis.",
    figs: ["dalm-scheme", "dalm-nonadenoma", "dys-neg", "dys-indef", "dys-lgd", "dys-hgd", "dys-adenomalike"],
    clinical: [
      "Historic gross categories: mass-forming dysplasia-associated lesion or mass (DALM) and non-mass-forming flat dysplasia.",
      "Adenoma-like DALM (polypoid dysplasia): well-circumscribed, smooth or papillary, sessile or pedunculated, removable by endoscopy.",
      "Non-adenoma-like DALM: velvety patch or plaque, irregular nodule, broad-based wart-like polyp; cannot be removed endoscopically; carcinoma in 38% to 83%.",
      "SCENIC endoscopic classification: visible dysplasia (polypoid: pedunculated, sessile; non-polypoid: superficial elevated, flat, depressed) and invisible dysplasia (found on random biopsies).",
    ],
    criteria: [
      "Grading: negative, indefinite, low-grade dysplasia (LGD), high-grade dysplasia (HGD).",
      "Indefinite: features concerning but not unequivocally neoplastic, because of obscuring inflammation, ulceration, absent surface, or quantitative or qualitative shortfall.",
      "LGD often shows an abrupt transition from non-dysplastic epithelium.",
    ],
    histology: [
      "Negative: normal surface epithelial maturation.",
      "Dysplasia can be flat, villous, or serrated; compare with adjacent mucosa.",
      "Sporadic adenoma versus adenoma-like IBD dysplasia: villous architecture, dysplastic and normal epithelium mixed at the polyp surface, bottom-up (not top-down) dysplasia, inflammation in the polyp, and stalk dysplasia favor IBD; none is specific enough for practice.",
    ],
    ihc: [],
    genetics: ["IBD-related dysplasia has a high frequency of p53 mutations and a low frequency of KRAS mutations (not specific enough for clinical use)."],
    significance: [
      "SCENIC: terms to abandon are DALM, adenoma-like dysplasia, and non-adenoma-like dysplasia.",
      "Endoscopically resectable lesion: distinct margins; complete removal by endoscopy and histology; adjacent biopsies free of dysplasia.",
      "Flat HGD: synchronous cancer in up to two thirds; progression to cancer in 25% to 32% if left alone; colectomy is the general consensus.",
      "Flat LGD: synchronous cancer in 19% to 27%; progression to HGD or cancer in about 18%; multifocal LGD or prevalent LGD are indications for colectomy; therapy is individualized.",
      "Polypoid dysplasia in an IBD patient (sample report): polypoid LGD or HGD; do not call it a tubular adenoma; comment that distinguishing sporadic adenoma from IBD-related polypoid dysplasia is difficult and that endoscopic correlation is essential.",
      "In studies, adenoma-like dysplasia after polypectomy did not carry a different subsequent neoplasia risk than sporadic adenomas (Kisiel 2012).",
    ],
    differential: [
      ["Reactive epithelial atypia (regeneration)", "Surface maturation; gradual transition."],
      ["Sporadic adenoma", "Younger age and long disease duration favor IBD; indistinguishable by histology alone."],
      ["Invasive carcinoma", "In many non-adenoma-like lesions the biopsy is only the surface of an underlying carcinoma."],
    ],
    pitfalls: [
      "Do not grade dysplasia in markedly inflamed or ulcerated epithelium; use indefinite.",
      "Do not use the term DALM in reports.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* NEW panels: esophagus                                                */
/* ------------------------------------------------------------------ */

export const esophagusPatterns = {
  head: ["Pattern (predominant cell)", "Main causes to consider"],
  rows: [
    ["Eosinophilic", "Eosinophilic esophagitis, GERD, infections (Candida, parasites), eosinophilic gastroenteritis, achalasia, drugs, Crohn disease, GVHD."],
    ["Neutrophilic", "Infections (Candida, HSV, CMV), GERD, pill or drug injury, resins, other erosive causes."],
    ["Lymphocytic", "GERD, infections, dysmotility (achalasia), Crohn disease, CVID, celiac disease, drugs, post-ablation Barrett esophagus; lichenoid esophagitis if subepithelial band-like."],
    ["Granulomatous", "Crohn disease, sarcoidosis, infection, drugs."],
    ["Paucicellular", "CMV or HSV (inclusions, immunostain); GVHD or mycophenolate (apoptosis); corrosive injury (necrosis); pemphigus (vesicles, bullae); scleroderma (submucosal fibrosis); amyloidosis (perivascular deposits, Congo red)."],
  ],
};

export const gerdVsEoe = {
  head: ["Feature", "GERD", "Eosinophilic esophagitis"],
  rows: [
    ["Allergy or asthma history", "Uncommon", "Common"],
    ["Food impaction", "Uncommon", "Common"],
    ["Heartburn / reflux symptoms", "Common", "Possible"],
    ["Dysphagia", "Possible", "Common"],
    ["Endoscopy: erosions or ulcers", "Common", "Uncommon"],
    ["Endoscopy: linear furrows or rings", "Uncommon", "Common"],
    ["Location", "Distal predominant", "Mid and upper predominant"],
    ["Peak eosinophil count", "Fewer than 10 per HPF", "15 or more per HPF"],
    ["Eosinophil aggregates, full-thickness infiltration, degranulation", "Uncommon", "Common"],
    ["Basal cell hyperplasia", "Mild", "Severe"],
    ["Subepithelial fibrosis", "Uncommon", "Present (severe cases)"],
  ],
};

export const barrettNomenclature = {
  head: ["Routinely used in the US", "Revised Vienna classification", "Dysplasia Morphology Study Group"],
  rows: [
    ["Negative for dysplasia", "Negative for neoplasia", "Negative for dysplasia"],
    ["Indefinite for dysplasia", "Indefinite for neoplasia", "Indefinite for dysplasia"],
    ["Low-grade dysplasia (LGD)", "Mucosal low-grade neoplasia (low-grade adenoma or dysplasia)", "Low-grade dysplasia"],
    ["High-grade dysplasia (HGD)", "Mucosal high-grade neoplasia (high-grade adenoma or dysplasia, non-invasive carcinoma, suspicious for invasive carcinoma, intramucosal carcinoma)", "High-grade dysplasia"],
    ["Intramucosal carcinoma (IMC)", "(included above)", "Intramucosal carcinoma"],
    ["Invasive adenocarcinoma (submucosal invasion)", "Submucosal invasion by carcinoma", "Invasive adenocarcinoma"],
  ],
};

export const barrettChecklist = [
  "US diagnosis: columnar-lined esophagus with goblet cells (true intestinal metaplasia).",
  "Separate goblet cells from pseudogoblet cells; Alcian blue-PAS is optional.",
  "Look for multilayered epithelium and hybrid glands to favor distal esophageal over cardiac intestinal metaplasia.",
  "Grade dysplasia at low power for abrupt transition; confirm LGD, HGD, and IMC with an expert GI pathologist.",
  "Use indefinite for dysplasia when inflammation or artifact obscures the surface.",
  "For EMR or ESD: orient, report depth and margins; check actin for duplicated muscularis mucosae.",
  "Interobserver agreement: good for HGD versus LGD; poor for indefinite versus LGD and for HGD versus IMC.",
];

/* ------------------------------------------------------------------ */
/* NEW panels: stomach and small intestine                              */
/* ------------------------------------------------------------------ */

export const gastritisPatterns = {
  head: ["Predominant cell type", "Entities"],
  rows: [
    ["Eosinophilic", "Eosinophilic gastritis, GVHD, parasites."],
    ["Neutrophilic", "Phlegmonous gastritis, erosions, Crohn disease; active H. pylori gastritis."],
    ["Lymphoplasmacytic", "H. pylori and other organisms, autoimmune gastritis, lymphocytic gastritis, collagenous gastritis, Crohn disease."],
    ["Lamina propria infiltrate (histiocytic)", "Crohn disease, sarcoidosis, infections, xanthoma, siderosis, calcinosis."],
    ["Pauci-inflammatory", "Reactive gastropathy, GVHD, GAVE or portal hypertensive gastropathy, drugs, amyloid."],
  ],
};

export const atrophicCompare = {
  head: ["Feature", "H. pylori-associated atrophic gastritis", "Autoimmune atrophic gastritis"],
  rows: [
    ["Anti-parietal cell / anti-intrinsic factor antibodies", "Negative or low titer", "Often high titer"],
    ["Anti-H. pylori antibody", "Positive", "Negative (0% to 18% positive)"],
    ["Hypergastrinemia", "Mild", "Marked"],
    ["Other autoimmune diseases", "1%", "56%"],
    ["Lamina propria infiltrate", "Lymphoplasmacytic, superficial, band-like, often with activity", "Lymphoplasmacytic, diffuse or patchy, deep"],
    ["Corpus", "Atrophy with intestinal or pseudopyloric metaplasia; H. pylori rare (more common with PPI); ECL hyperplasia uncommon (10%); no neuroendocrine tumor", "Atrophy with intestinal, pseudopyloric, or pancreatic acinar metaplasia; no H. pylori; ECL hyperplasia common; neuroendocrine tumor in about 20%"],
    ["Antrum", "Chronic atrophic gastritis with intestinal metaplasia; intact G cells; H. pylori stain may be positive", "Reactive gastropathy with intestinal metaplasia; marked G-cell hyperplasia; no H. pylori"],
  ],
};

export const paucicellularStomach = {
  head: ["Feature", "Reactive gastropathy", "GAVE", "Portal hypertensive gastropathy"],
  rows: [
    ["Foveolar hyperplasia", "+++", "+/-", "+/-"],
    ["Mucin depletion", "+++", "+/-", "+/-"],
    ["Vascular ectasia", "+", "+++", "+++"],
    ["Location", "Antral", "Antral", "Body"],
    ["Increased apoptosis", "-", "-", "-"],
    ["CD61 (fibrin thrombi)", "-", "+", "-"],
  ],
};

export const duodenalApproach = [
  "Villous blunting: celiac disease, collagenous sprue, refractory sprue, autoimmune enteropathy.",
  "Partial villous blunting or normal: choose by predominant cell type.",
  "Eosinophilic: eosinophilic gastroenteritis, GVHD, parasites. Neutrophilic: Crohn disease, peptic duodenitis, NSAIDs. Lymphoplasmacytic: peptic duodenitis, autoimmune enteropathy, celiac disease, IBD, immunodeficiency. Lamina propria infiltrate: Whipple disease, siderosis, granulomatous disease, MAI. Pauci-inflammatory: infections, GVHD, CVID, drugs.",
  "Check the surface for Giardia and other organisms.",
  "Count IELs at villus tips; correlate with serology.",
];

export const ielCompare = {
  head: ["Feature", "Celiac disease", "Collagenous sprue", "IBD", "Autoimmune enteropathy"],
  rows: [
    ["Antibodies", "Anti-tTG, antigliadin", "Anti-tTG", "None", "Anti-enterocyte or anti-goblet cell"],
    ["Ileal and colonic involvement", "+/-", "-", "+++", "+/-"],
    ["Granulomas", "-", "-", "+++", "-"],
    ["Neutrophilic inflammation", "+/-", "+/-", "+++", "+/-"],
    ["Lack of goblet cells", "-", "-", "-", "+++"],
    ["Apoptosis", "-", "-", "-", "+++"],
    ["Subepithelial collagen", "-", "+++", "-", "-"],
  ],
};

/* ------------------------------------------------------------------ */
/* NEW panels: colon and IBD                                            */
/* ------------------------------------------------------------------ */

export const colitisAcuteChronic = {
  head: ["Feature", "Acute (self-limited) colitis", "Chronic colitis"],
  rows: [
    ["Crypt architecture", "Preserved", "Often distorted"],
    ["Lamina propria", "Superficial expansion; neutrophils (eosinophils variable)", "Diffuse (superficial and deep); mixed lymphocytes and plasma cells"],
    ["Basal lymphoid aggregates", "Usually absent", "Often present"],
    ["Basal plasmacytosis", "Usually absent", "Always present"],
    ["Cryptitis and crypt abscesses (activity)", "Present, superficial and deep", "Present, superficial and deep"],
    ["Pyloric or Paneth cell metaplasia", "Absent", "Often present"],
    ["Etiology", "Acute self-limited (infectious) colitis, pseudomembranous colitis, NSAIDs", "IBD, chronic infections, chronic ischemia"],
  ],
};

export const colitisDifferential = {
  head: ["Acute colitis", "Chronic (active) colitis"],
  rows: [
    ["Infections (CMV, E. histolytica, bacteria)", "Infections (amebas, TB, others)"],
    ["Ischemia", "Ischemia"],
    ["Medications (NSAIDs)", "Medications"],
    ["IBD", "IBD"],
    ["Bowel preparation", "Radiation"],
    ["", "Diverticular disease"],
    ["", "Solitary rectal ulcer syndrome"],
  ],
};

export const ucVsCrohn = {
  head: ["Feature", "Ulcerative colitis", "Crohn disease"],
  rows: [
    ["Distribution", "Diffuse, continuous from the rectum", "Segmental; 50% have a normal rectum"],
    ["Colonic involvement", "Usually left-sided, progresses proximally", "Usually right-sided"],
    ["Terminal ileum", "Backwash ileitis in about 10%", "Usually involved (more than 80%)"],
    ["Serosa", "Uninflamed", "Creeping fat, adhesions"],
    ["Mucosa", "Granular, ulcers", "Serpiginous ulcers, cobblestoning"],
    ["Mucosal atrophy", "Marked", "Minimal"],
    ["Strictures and fistulae", "Rare", "Common"],
    ["Perforation / toxic megacolon", "Present (toxic megacolon)", "Rare"],
    ["Anal disease", "Present (++)", "Common (++++)"],
    ["Microscopy: depth", "Mucosa and superficial submucosa", "Transmural; lymphoid aggregates"],
    ["Granulomas", "Only crypt rupture-associated", "30% to 40% of resections; epithelioid"],
  ],
};

export const ibdReporting = [
  "Report activity, chronicity, and extent; do not equate patchy treated UC with Crohn disease.",
  "Grade dysplasia as negative, indefinite, LGD, or HGD.",
  "Do not use DALM, adenoma-like dysplasia, or non-adenoma-like dysplasia (SCENIC).",
  "Polypoid dysplasia in IBD: report as polypoid LGD or HGD, not tubular adenoma; correlate with endoscopy.",
  "Management: flat HGD usually leads to colectomy; LGD is managed individually; multifocal or prevalent LGD may be an indication for colectomy.",
  "Therapy depends on correlating clinical and pathologic findings and a dialogue with the clinician and the patient.",
];

/* ------------------------------------------------------------------ */
/* NEW: extra at-a-glance bullets, rules columns                        */
/* ------------------------------------------------------------------ */

glance.esophagus.push(
  "Barrett esophagus (US): columnar-lined esophagus with true goblet cells; dysplasia grade (negative, indefinite, LGD, HGD, IMC) drives surveillance and therapy.",
  "Lymphocytic and lichenoid patterns point to Crohn disease, immune disorders, drugs, or lichen planus; viral and pill injuries are neutrophilic or paucicellular.",
);
glance.stomach.push(
  "Gastritis by predominant cell type: eosinophilic, neutrophilic, lymphoplasmacytic, histiocytic, or pauci-inflammatory.",
  "Atrophy: use gastrin (location) and chromogranin (ECL-cell hyperplasia); autoimmune gastritis has marked hypergastrinemia.",
  "EBV, CMV, and Cryptosporidium mimic chronic gastritis when H. pylori is absent; collagenous and checkpoint inhibitor gastritis are pattern diagnoses.",
);
glance["small-intestine"].push(
  "Increased IELs with preserved villi have a broad differential; Whipple disease (PAS-D positive) and MAI (AFB positive) are macrophage-rich mimics.",
);

export const rulesExtra: string[][] = [
  ["Which pattern: active or chronic, ischemic, microscopic, apoptotic, or eosinophilic?", "Is it UC or Crohn: continuous or segmental, rectum, ileum, granulomas, transmural?"],
  ["Pattern plus differential and clinical correlation; name drug injury when history fits.", "Activity, chronicity, extent; grade dysplasia; avoid DALM."],
  ["CMV and adenovirus IHC, trichrome, Congo red, CD117 and CD25.", "No diagnostic stain; AFB and CMV to exclude infection."],
  ["Rectal or diverticular distortion called IBD; pseudomembranes are not always C. difficile.", "Treated or pediatric UC with rectal sparing misread as Crohn disease."],
];
rulesHeader.push("Colon (non-IBD)", "IBD");
rules.forEach((row, i) => row.push(...rulesExtra[i]));

/* ------------------------------------------------------------------ */
/* NEW (lectures: Patil, R. K. Pai, Gonzalez et al.): figures, entities, supplements, tables */
/* ------------------------------------------------------------------ */

figures.push(
  {"id": "be-duct", "file": "be-duct.jpg", "caption": "Alcian blue-PAS: esophageal duct (blue, acidic mucin) versus gastric foveolar epithelium (pink, neutral mucin).", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 4, lower slide; original image source not stated on the slide."},
  {"id": "be-sglands", "file": "be-sglands.jpg", "caption": "Non-specific Alcian blue staining in esophageal submucosal glands; do not count these as Barrett esophagus.", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 5, upper slide; original image source not stated on the slide."},
  {"id": "be-gej", "file": "be-gej.jpg", "caption": "Gastroesophageal junction biopsy with intestinal metaplasia (arrows); this can represent Barrett esophagus or intestinal metaplasia of the gastric cardia.", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 6, upper slide; original image source not stated on the slide."},
  {"id": "be-imtable", "file": "be-imtable.jpg", "caption": "Histologic clues that favor distal esophageal intestinal metaplasia (Barrett esophagus) over carditis with intestinal metaplasia: squamous epithelium overlying crypts, multilayered epithelium, hybrid glands, and esophageal gland ducts (table reproduced on the slide).", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 7, upper slide; the slide reproduces a published table; the citation is as printed on the slide."},
  {"id": "be-squam", "file": "be-squam.jpg", "caption": "Squamous overgrowth of Barrett glands.", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 8, lower slide; original image source not stated on the slide."},
  {"id": "be-sampling", "file": "be-sampling.jpg", "caption": "Yield of intestinal metaplasia by number of biopsies per endoscopy: about 8 biopsies are optimal; 4 biopsies detect about 35%.", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 11, lower slide; the slide cites Harrison R et al., Am J Gastroenterol 2007;102:1154-1161."},
  {"id": "be-abrupt", "file": "be-abrupt.jpg", "caption": "Barrett dysplasia at low magnification: look for abrupt transition; dysplasia stands out from the non-dysplastic epithelium.", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 15, upper slide; original image source not stated on the slide."},
  {"id": "be-fovlgd", "file": "be-fovlgd.jpg", "caption": "Gastric foveolar-type dysplasia, low grade; inset: intestinal-type dysplasia for comparison.", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 18, lower slide; original image source not stated on the slide."},
  {"id": "be-hgdmad2", "file": "be-hgdmad2.jpg", "caption": "HGD-MAD: more than 3 dilated dysplastic glands with necrotic debris (marked glandular architectural distortion).", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 21, lower slide; original image source not stated on the slide."},
  {"id": "be-algos", "file": "be-algos.jpg", "caption": "Management algorithms: ACG 2008 for Barrett dysplasia (top) and 2016 best-practice guideline (bottom).", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), pages 19, lower slide; 22, lower slide; the slides cite Shaheen N et al., Am J Gastroenterol 2016;111:30-50 (bottom)."},
  {"id": "be-emrtech", "file": "be-emrtech.jpg", "caption": "Endoscopic mucosal resection: saline injection into the submucosa improves diagnostic consistency and facilitates accurate staging.", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 23, upper slide; original image source not stated on the slide."},
  {"id": "be-emrmargin", "file": "be-emrmargin.jpg", "caption": "EMR specimens: intramucosal adenocarcinoma (top); thermal artifact at the lateral margin prevents accurate assessment (bottom).", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 24, upper and lower slides; original image source not stated on the slide."},
  {"id": "be-dupinv", "file": "be-dupinv.jpg", "caption": "Dysplastic glands (arrows) in relation to a duplicated muscularis mucosae; confirm the layers before calling submucosal invasion.", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 25, lower slide; original image source not stated on the slide."},
  {"id": "be-esdinv", "file": "be-esdinv.jpg", "caption": "Endoscopic submucosal dissection specimen: superficial submucosal invasion.", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 26, lower slide; original image source not stated on the slide."},
  {"id": "be-ablate", "file": "be-ablate.jpg", "caption": "Ablative therapy: photodynamic therapy (squamous mucosa replaces Barrett glands; top) and radiofrequency ablation (bottom).", "credit": "Deepa Patil, MD, Cleveland Clinic, \"Barrett's Esophagus and Barrett's-Related Dysplasia - Role of A Pathologist\" (slide handout dated 12/29/2016), page 27, upper and lower slides; the slides cite Lauwers G et al., Mod Pathol 2009;22:489-498 (top) and Sampliner R, Clin Gastroenterol Hepatol 2009;7:716-720 (bottom)."},
  {"id": "ce-normal", "file": "ce-normal.jpg", "caption": "Normal duodenum: villus-to-crypt ratio 3:1 to 5:1 (top); intraepithelial lymphocytes are normal, prominent along the villus sides with few at the tips (decrescendo pattern; bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), pages 3, lower slide; 4, upper slide; original image source not stated on the slide."},
  {"id": "ce-endo", "file": "ce-endo.jpg", "caption": "Endoscopy: normal duodenum versus scalloping and mosaic pattern of the mucosa in celiac disease.", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), page 9, lower slide; original image source not stated on the slide."},
  {"id": "ce-ielassess", "file": "ce-ielassess.jpg", "caption": "Counting IELs: assess 3 to 4 consecutive, well-oriented villi. Pitfalls: fragments with anastomosing villi cause over-interpretation of IELs; villous blunting over Brunner glands (arrows). Panels are in reading order (left to right, top to bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), pages 10, upper and lower slides; 11, upper slide; original image source not stated on the slide."},
  {"id": "ce-cd3", "file": "ce-cd3.jpg", "caption": "CD3 immunostain highlights IELs but is not recommended for routine use.", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), page 12, upper slide; original image source not stated on the slide."},
  {"id": "ce-marshtable", "file": "ce-marshtable.jpg", "caption": "Classification of mucosal changes in celiac disease: Marsh-Oberhuber and Corazza-Villanacci systems.", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), page 12, lower slide; original image source not stated on the slide."},
  {"id": "ce-marshseries", "file": "ce-marshseries.jpg", "caption": "Infiltrative lesion (Marsh 1; grade A): normal villi with increased IELs. Destructive lesion (Marsh 3b; grade B1): moderate villous atrophy with crypt hyperplasia. Flat lesion (Marsh 3c; grade B2): total villous atrophy. Panels are in reading order (left to right, top to bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), pages 13, lower slide; 14, upper and lower slides; original image source not stated on the slide."},
  {"id": "ce-collag", "file": "ce-collag.jpg", "caption": "Collagenous sprue: villous and crypt atrophy (classic celiac disease instead has crypt hyperplasia) with a thickened subepithelial collagen layer (arrow).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), page 19, upper slide; original image source not stated on the slide."},
  {"id": "rcd-he", "file": "rcd-he.jpg", "caption": "H&E fields shown on the refractory celiac disease slides (case details are not given on the slides).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), pages 15, upper slide; 16, upper slide; original image source not stated on the slide."},
  {"id": "rcd-ihc", "file": "rcd-ihc.jpg", "caption": "Immunostains shown on the slides, labeled as printed: CD3, CD7, CD5, CD8. Panels are in reading order (left to right, top to bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), pages 16, lower slide; 17, upper and lower slides; 18, upper slide; original image source not stated on the slide."},
  {"id": "eatl", "file": "eatl.jpg", "caption": "Enteropathy-associated T-cell lymphoma.", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), page 18, lower slide; original image source not stated on the slide."},
  {"id": "iel-cases", "file": "iel-cases.jpg", "caption": "Normal villous architecture with increased IELs: 25-year-old woman with abdominal pain and normal celiac titers (lactose intolerance; top); same pattern with Helicobacter pylori gastritis (bottom; inset: Helicobacter immunostain).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), pages 20, lower slide; 21, upper slide; original image source not stated on the slide."},
  {"id": "iel-crohn", "file": "iel-crohn.jpg", "caption": "Crohn disease: villous blunting with increased IELs and neutrophils in a 22-year-old man with bloody diarrhea (top); ileocecal resection with fissuring ulcers and transmural lymphoid aggregates (bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), pages 28, lower slide; 29, lower slide; original image source not stated on the slide."},
  {"id": "sibo-bypass", "file": "sibo-bypass.jpg", "caption": "Normal villous architecture with increased IELs in a 60-year-old woman with a history of jejunoileal bypass (bacterial overgrowth).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), page 21, lower slide; original image source not stated on the slide."},
  {"id": "aie-case", "file": "aie-case.jpg", "caption": "Autoimmune enteropathy case (27-year-old man with malnutrition and chronic diarrhea, normal endoscopy, no response to a gluten-free diet): villi are normal; crypts show increased IELs and apoptosis; goblet and Paneth cells are absent. Panels are in reading order (left to right, top to bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), pages 22, lower slide; 23, upper and lower slides; 24, upper slide; original image source not stated on the slide."},
  {"id": "aie-ab", "file": "aie-ab.jpg", "caption": "Anti-enterocyte and anti-goblet cell antibodies by immunofluorescence (adult autoimmune enteropathy, Mayo Clinic Rochester experience).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), page 25, lower slide; original image source not stated on the slide."},
  {"id": "cvid-case", "file": "cvid-case.jpg", "caption": "CVID: 53-year-old man with diarrhea and recurrent sinus infections; no plasma cells in the lamina propria (serum IgG, IgM, and IgA markedly low).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), page 26, upper and lower slides; original image source not stated on the slide."},
  {"id": "whip-pat", "file": "whip-pat.jpg", "caption": "Whipple disease: 22-year-old man with arthritis and diarrhea; lamina propria expanded by histiocytes with villous blunting (top, middle); PAS with diastase highlights numerous intracellular bacilli (bottom). Panels are in reading order (left to right, top to bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), pages 34, upper and lower slides; 35, upper slide; original image source not stated on the slide."},
  {"id": "mai-pat", "file": "mai-pat.jpg", "caption": "Mycobacterium avium-intracellulare in a 36-year-old man with HIV: villous blunting with lamina propria expansion; Ziehl-Neelsen stain highlights the organisms. Panels are in reading order (left to right, top to bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), pages 35, lower slide; 36, upper and lower slides; original image source not stated on the slide."},
  {"id": "giardia", "file": "giardia.jpg", "caption": "Giardia: normal villi with increased IELs in a 5-year-old with watery diarrhea; \"falling leaves\" sign (circled organisms on the surface); trophozoite diagram (pear-shaped, two nuclei, axostyle, flagella). Panels are in reading order (left to right, top to bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), pages 30, lower slide; 31, upper and lower slides; original image source not stated on the slide."},
  {"id": "crypto-iso", "file": "crypto-iso.jpg", "caption": "Cryptosporidium in a 53-year-old renal transplant recipient (small blue dots on the surface); life-cycle diagram of intracellular coccidia and microsporidia; Isospora (Cystoisospora) belli is intracellular. Panels are in reading order (left to right, top to bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"Diagnostic Approach to Small Bowel Pathology\" (slide handout dated 12/29/2016), pages 32, upper and lower slides; 33, upper and lower slides; original image source not stated on the slide."},
  {"id": "uc-basal", "file": "uc-basal.jpg", "caption": "Basal lymphoplasmacytosis (arrows) in chronic colitis. Panels are in reading order (left to right, top to bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), pages 3, upper slide; 7, upper slide; original image source not stated on the slide."},
  {"id": "uc-polypgross", "file": "uc-polypgross.jpg", "caption": "Inflammatory (filiform) polyps: gross specimen (top) and low-power histology (bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 8, upper and lower slides; original image source not stated on the slide."},
  {"id": "uc-quiesgross", "file": "uc-quiesgross.jpg", "caption": "Quiescent ulcerative colitis, gross: thin colonic wall that lies flat on opening.", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 9, lower slide; original image source not stated on the slide."},
  {"id": "uc-gastritis", "file": "uc-gastritis.jpg", "caption": "Patterns of gastritis in ulcerative colitis (focal gastritis, basal mixed inflammation, superficial plasmacytosis; panels A to D).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 21, upper slide; original image source not stated on the slide."},
  {"id": "cd-pyloric", "file": "cd-pyloric.jpg", "caption": "Crohn disease: pyloric gland metaplasia (circled).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 13, lower slide; original image source not stated on the slide."},
  {"id": "cd-granln", "file": "cd-granln.jpg", "caption": "Granulomas in Crohn disease: often perivascular (top); lymph node (bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 15, upper slide; original image source not stated on the slide."},
  {"id": "cd-upper", "file": "cd-upper.jpg", "caption": "Upper GI Crohn disease, same patient: esophageal biopsy (top); chronic active enteritis (bottom).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), pages 15, lower slide; 16, lower slide; original image source not stated on the slide."},
  {"id": "uc-colectomy", "file": "uc-colectomy.jpg", "caption": "Total colectomy with extensive mucosal ulceration (fulminant colitis).", "credit": "Deepa T. Patil, MD, Cleveland Clinic, \"IBD and IBD-Related Dysplasia\" (slide handout dated 12/29/2016), page 23, lower slide; original image source not stated on the slide."},
  {"id": "pai-sampling", "file": "pai-sampling.jpg", "caption": "Surveillance problem: random biopsies sample about 0.003% of the mucosa per biopsy (33 biopsies still sample about 0.1%); some carcinomas (10-20%) arise without conventional dysplasia of the overlying mucosa. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 6, 7; the slides cite Rubin CE et al., Gastroenterology 1992;103:1611-1620."},
  {"id": "pai-aga", "file": "pai-aga.jpg", "caption": "AGA 2010 endoscopic types of dysplasia (left) and SCENIC descriptors for visible dysplasia (polypoid: pedunculated, sessile; nonpolypoid: superficial elevated, flat, depressed). Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 8, 16; the slides cite Farraye F et al., Gastroenterology 2010;138:738-774 and Laine L et al., Gastroenterology 2015;148:639-651."},
  {"id": "pai-scope", "file": "pai-scope.jpg", "caption": "High-definition versus standard-definition colonoscopy, and chromoendoscopy in IBD surveillance. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 12, 13; the slides cite Laine L et al., Gastroenterology 2015;148:639-651 and Soetikno R et al., Gastrointest Endosc Clin N Am 2014;24:483-520."},
  {"id": "pai-resect", "file": "pai-resect.jpg", "caption": "SCENIC: endoscopically resectable versus not resectable visible dysplasia, and the consensus management algorithm. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 18, 19; the slides cite Laine L et al., Gastroenterology 2015;148:639-651."},
  {"id": "pai-cont", "file": "pai-cont.jpg", "caption": "Cytoarchitectural atypia is a continuum with \"grey zone\" cases (top); features guiding the diagnosis: surface maturation, cytologic atypia, glandular architecture, inflammation (bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 26, 28; original image source not stated on the slide."},
  {"id": "pai-react", "file": "pai-react.jpg", "caption": "Reactive changes, negative for dysplasia (surface maturation present, uniform atypia); low-grade dysplasia (non-uniform atypia, no surface maturation); low-grade dysplasia with nuclei limited to the basal two thirds of the cell. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 30, 31, 32; original image source not stated on the slide."},
  {"id": "pai-lgdbx", "file": "pai-lgdbx.jpg", "caption": "Random sigmoid biopsies: non-uniform cytologic changes; invisible low-grade dysplasia; background of inactive chronic colitis. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 33, 34, 35; original image source not stated on the slide."},
  {"id": "pai-hgd", "file": "pai-hgd.jpg", "caption": "High-grade dysplasia based on cytology and full-thickness nuclear stratification; high-grade dysplasia; high-grade dysplasia based entirely on cytology; high-grade dysplasia based on both cytology and architecture. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 37, 38, 39, 40; original image source not stated on the slide."},
  {"id": "pai-indef", "file": "pai-indef.jpg", "caption": "Indefinite for dysplasia: cytology concerning for low-grade dysplasia but severely inflamed; cytology concerning for high-grade dysplasia but limited to the crypt bases (three examples). Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 43, 44, 45, 46; original image source not stated on the slide."},
  {"id": "pai-p53", "file": "pai-p53.jpg", "caption": "Abnormal p53 (diffuse, strong nuclear staining); indefinite for dysplasia versus high-grade dysplasia with cytology limited to crypt bases, and the corresponding p53 stain. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 48, 50, 51; original image source not stated on the slide."},
  {"id": "pai-villous", "file": "pai-villous.jpg", "caption": "Villous and hypermucinous dysplasia: villous architecture with abundant mucin; \"bottom-up\" dysplasia (atypia greatest at the crypt bases) with surface maturation. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 54, 55, 56; original image source not stated on the slide."},
  {"id": "pai-mucca", "file": "pai-mucca.jpg", "caption": "Mucinous adenocarcinoma arising from villous and hypermucinous dysplasia; the pre-operative biopsy read as low-grade dysplasia with villous features showed abnormal strong p53. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 57, 59, 60; original image source not stated on the slide."},
  {"id": "pai-ltga", "file": "pai-ltga.jpg", "caption": "Low-grade tubuloglandular adenocarcinoma: arising from invisible low-grade dysplasia (left), and invasive glands without desmoplasia (center, right; pT3). Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 62, 63, 64; original image source not stated on the slide."},
  {"id": "pai-serr", "file": "pai-serr.jpg", "caption": "Serrated polyp, unclassifiable (? traditional serrated adenoma), and the same type of lesion with invasive adenocarcinoma. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 66, 67, 68; original image source not stated on the slide."},
  {"id": "pai-sec", "file": "pai-sec.jpg", "caption": "Serrated epithelial changes: definition and comparison with hyperplastic polyp and sessile serrated lesion (endoscopic and histologic panels, top); low-grade dysplasia associated with serrated epithelial changes in a polypoid lesion at 15 cm; high-grade dysplasia in an endoscopically unresectable lesion at 25 cm. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 70, 72, 73; the slides cite Parian A et al., Gastrointest Endosc 2016;84:87-95."},
  {"id": "pai-seccase", "file": "pai-seccase.jpg", "caption": "Case: endoscopically resectable 15 mm sessile lesion in a patient with quiescent ulcerative colitis; histology shows serrated epithelial changes without dysplasia. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 93, 94, 95; original image source not stated on the slide."},
  {"id": "pai-case1", "file": "pai-case1.jpg", "caption": "Case 1: visible sessile polypoid lesion in the sigmoid colon in long-standing ulcerative colitis (piecemeal removal); low-grade dysplasia; adjacent mucosa with chronic active colitis and no dysplasia. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 75, 76, 77, 78; original image source not stated on the slide."},
  {"id": "pai-case2", "file": "pai-case2.jpg", "caption": "Case 2: 0.7 cm polyp at the hepatic flexure in a 51-year-old man with long-standing, well-controlled UC and complete mucosal healing; polypoid low-grade dysplasia. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 81, 82, 83; original image source not stated on the slide."},
  {"id": "pai-case3", "file": "pai-case3.jpg", "caption": "Case 3: random biopsies without chromoendoscopy from the sigmoid colon in long-standing UC; high-grade dysplasia arising in quiescent chronic colitis. Panels are in reading order (left to right, top to bottom).", "credit": "Reetesh K. Pai, MD, University of Pittsburgh Medical Center, \"Dysplasia in Inflammatory Bowel Disease: New Guidelines on Diagnosis, Surveillance & Management\" (lecture slides), slides 86, 87, 88, 89; original image source not stated on the slide."},
  {"id": "rs-classic", "file": "rs-classic.jpg", "caption": "Classic features of medication resins: bile acid sequestrants (bright orange, smooth), Kayexalate (purple, fish scales), sevelamer (two-toned pink center with yellow edges, fish scales); AFB stain and clinical context in the table.", "credit": "Gonzalez RS, Lagana SM, Szeto O, Arnold CA. \"Challenges in Diagnosing Medication Resins in Surgical Pathology Specimens: A Crystal-Clear Review Guide.\" Arch Pathol Lab Med. 2017;141:1276-1282, Figure 1 (H&E unless stated; magnifications as in the original legend)."},
  {"id": "rs-color", "file": "rs-color.jpg", "caption": "Resin color is sometimes misleading: sevelamer can be deep red (A) or light purple (B); bile acid sequestrants can appear black in thick sections (C) or dull orange (D).", "credit": "Gonzalez RS, Lagana SM, Szeto O, Arnold CA. \"Challenges in Diagnosing Medication Resins in Surgical Pathology Specimens: A Crystal-Clear Review Guide.\" Arch Pathol Lab Med. 2017;141:1276-1282, Figure 2 (H&E unless stated; magnifications as in the original legend)."},
  {"id": "rs-fish", "file": "rs-fish.jpg", "caption": "Fish scales are sometimes misleading: gallbladder calculi (A), dystrophic calcification (B), unspecified luminal material (C), large bile acid sequestrant fragments (C and F, Figures 4 and 5); Kayexalate can lack fish scales (D); specimen ink is a mimic (E, F). Panels are in reading order (left to right, top to bottom).", "credit": "Gonzalez RS, Lagana SM, Szeto O, Arnold CA. \"Challenges in Diagnosing Medication Resins in Surgical Pathology Specimens: A Crystal-Clear Review Guide.\" Arch Pathol Lab Med. 2017;141:1276-1282, Figure 3 (H&E unless stated; magnifications as in the original legend)."},
  {"id": "rs-fish2", "file": "rs-fish2.jpg", "caption": "Narrow (top row: A Kayexalate, B sevelamer, C bile acid sequestrant) and broad (bottom row: D Kayexalate, E sevelamer, F bile acid sequestrant) fish scales: the shape does not identify the resin.", "credit": "Gonzalez RS, Lagana SM, Szeto O, Arnold CA. \"Challenges in Diagnosing Medication Resins in Surgical Pathology Specimens: A Crystal-Clear Review Guide.\" Arch Pathol Lab Med. 2017;141:1276-1282, Figure 4 (H&E unless stated; magnifications as in the original legend)."},
  {"id": "rs-mixed", "file": "rs-mixed.jpg", "caption": "More than one resin can be present: fatal ischemic colitis with Kayexalate (arrow) and a large bile acid sequestrant fragment with broad fish scales (bracket); smaller bile acid sequestrant fragments are smooth (asterisks). Second: round colestipol granule with pink inclusions (arrows).", "credit": "Gonzalez RS, Lagana SM, Szeto O, Arnold CA. \"Challenges in Diagnosing Medication Resins in Surgical Pathology Specimens: A Crystal-Clear Review Guide.\" Arch Pathol Lab Med. 2017;141:1276-1282, Figure 5 (H&E unless stated; magnifications as in the original legend)."},
  {"id": "rs-amyloid", "file": "rs-amyloid.jpg", "caption": "Resins as clues to other diagnoses: sevelamer (arrows, A) beside amyloid (brackets, B; bright orange on Congo red, C) in a patient with renal failure.", "credit": "Gonzalez RS, Lagana SM, Szeto O, Arnold CA. \"Challenges in Diagnosing Medication Resins in Surgical Pathology Specimens: A Crystal-Clear Review Guide.\" Arch Pathol Lab Med. 2017;141:1276-1282, Figure 7 (H&E unless stated; magnifications as in the original legend)."},
  {"id": "rs-algo", "file": "rs-algo.jpg", "caption": "Diagnostic algorithm for resin reporting: Kayexalate or sevelamer with significant mucosal injury, convey emergently to the clinician; classic morphology with confirmation, top-line the specific resin; otherwise top-line a descriptive diagnosis.", "credit": "Gonzalez RS, Lagana SM, Szeto O, Arnold CA. \"Challenges in Diagnosing Medication Resins in Surgical Pathology Specimens: A Crystal-Clear Review Guide.\" Arch Pathol Lab Med. 2017;141:1276-1282, Figure 8 (H&E unless stated; magnifications as in the original legend)."},
  {"id": "colch-ring", "file": "colch-ring.jpg", "caption": "Colchicine effect in gastric mucosa: increased apoptosis; inset: ring mitosis.", "credit": "USCAP 2020 short course SC46, \"Getting the Upper Hand on Upper GI\" (presented by Wendy L. Frankel, MD), Part B, slide 51; original image source not stated on the slide."},
);

const extraFigs: Record<string, string[]> = {"eso-barrett": ["be-duct", "be-sglands", "be-gej", "be-imtable", "be-squam", "be-sampling"], "eso-be-dysplasia": ["be-abrupt", "be-fovlgd", "be-hgdmad2", "be-algos", "be-emrtech", "be-emrmargin", "be-dupinv", "be-esdinv", "be-ablate"], "si-celiac": ["ce-normal", "ce-endo", "ce-ielassess", "ce-cd3", "ce-marshtable", "ce-marshseries"], "si-collagenous": ["ce-collag"], "si-iel": ["iel-cases", "iel-crohn"], "si-sibo": ["sibo-bypass"], "si-aie": ["aie-case", "aie-ab"], "si-cvid": ["cvid-case"], "si-whipple-mai": ["whip-pat", "mai-pat"], "ibd-uc": ["uc-basal", "uc-polypgross", "uc-quiesgross", "uc-gastritis"], "ibd-crohn": ["cd-pyloric", "cd-granln", "cd-upper"], "ibd-indeterminate": ["uc-colectomy"], "ibd-dysplasia": ["pai-cont", "pai-react", "pai-lgdbx", "pai-hgd", "pai-indef", "pai-p53"]};
const supplements: Record<string, string[]> = {"eso-barrett": ["History: Tileston 1906 (reflux-induced esophageal ulcers); Barrett 1950 (chronic peptic ulcer of the esophagus, surrounded by columnar mucosa); Allison and Johnstone 1953 (esophagus lined with gastric mucosa); Barrett 1957 (lower esophagus lined by columnar epithelium) (Patil)", "Paull 1976: columnar metaplasia of the distal esophagus is a mosaic of three epithelia: fundic-type, cardiac-type, and specialized intestinal-type (Patil)", "Is intestinal metaplasia required? For: almost all esophageal adenocarcinomas arise from intestinal metaplasia precursors; intestinalized epithelium proliferates more than gastric-type; cancer may destroy its precursors (a higher proportion of small tumors show intestinal metaplasia than bulky ones) (Patil)", "Against: 20% to 40% of esophageal adenocarcinomas are not associated with intestinal metaplasia; no difference in dysplasia risk between columnar metaplasia with and without intestinal differentiation (Gatenby 2008); in short-segment Barrett esophagus, cardiac or fundic-type mucosa was more often associated with adenocarcinoma (Takubo 2009) (Patil)", "Columnar-lined esophagus without goblet cells has neoplastic potential and meets the Barrett definition in the UK and Japan; in the US goblet cells are still required (consequences elsewhere: insurance difficulties and lifelong surveillance) (Patil)", "Alcian blue-PAS is not required: esophageal submucosal glands and ducts stain non-specifically (blue acidic mucin), so they must not be counted as intestinal metaplasia (Patil)", "Barrett esophagus should be diagnosed when salmon-colored mucosa extends 1 cm or more proximal to the GEJ into the tubular esophagus with biopsy confirmation of intestinal metaplasia (ACG 2016, as cited) (Patil)", "Histologic clues for distal esophageal intestinal metaplasia over carditis with intestinal metaplasia (published comparison shown on the slide): squamous epithelium overlying crypts with intestinal metaplasia, hybrid glands, multilayered epithelium, and esophageal gland ducts were each more frequent in Barrett esophagus (Patil)"], "eso-be-dysplasia": ["Dysplasia is the best biomarker of Barrett carcinogenesis; the morphologic spectrum (negative, low-grade, high-grade, adenocarcinoma) cannot be cleanly compartmentalized (Patil)", "Nomenclature used in the US is the Dysplasia Morphology Study Group system; the revised Vienna classification (Europe and Asia) splits mucosal low-grade and high-grade neoplasia and separates submucosal invasion (Patil)", "Look for abrupt transition: dysplasia stands out from the non-dysplastic epithelium at low magnification; the baseline atypia of non-dysplastic Barrett mucosa is hyperchromatic crypts with surface epithelial maturation (Patil)", "Indefinite for dysplasia may be used for: markedly inflamed epithelium with cytologic atypia; non-inflamed mucosa with partial surface maturation and cytoarchitectural changes that fall short of low-grade dysplasia; mechanical artifacts (thermal, denuded surface) (Patil)", "HGD-MAD (high-grade dysplasia with marked glandular architectural distortion; cannot exclude intramucosal carcinoma) is a hedge term: more than 3 dilated dysplastic glands with necrotic debris, or cribriform architecture (Patil)", "Management (ACG 2008 algorithm): negative on two endoscopies, surveillance every 3 years; low-grade dysplasia confirmed by an expert GI pathologist, annual surveillance until no dysplasia on two examinations; high-grade dysplasia confirmed by an expert, then EMR for focal disease or mucosal irregularity, intervention (possibly surgical) for multifocal disease; esophagectomy is no longer the necessary response to HGD (Patil)", "Best-practice pathway (2016): flat mucosa, negative: repeat biopsy in 3 to 5 years; indefinite: PPI therapy and repeat biopsy; confirmed LGD, HGD, or T1a adenocarcinoma: endoscopic eradication (radiofrequency ablation); visible nodularity: EMR or ESD, then eradication for LGD, HGD, or T1a with favorable histology, and multidisciplinary oncology discussion (esophagectomy, neoadjuvant therapy) for T1a with unfavorable histology or T1b (Patil)", "EMR specimens: injecting saline into the submucosa improves diagnostic consistency and facilitates accurate staging; proper orientation and fixation are critical (deep and lateral margins); thermal artifact at a lateral margin prevents accurate assessment (Patil)", "Duplicated muscularis mucosae: use smooth muscle actin to separate the true muscularis mucosae from the duplicated layer and from muscularis propria before calling submucosal invasion (Patil)", "Ablation: photodynamic therapy and radiofrequency ablation replace Barrett glands with squamous mucosa, so post-treatment biopsies can show squamous epithelium over buried glands (Patil)", "Summary points: goblet cells are required in the US; accurate dysplasia grading drives surveillance and therapy (Patil)"], "si-celiac": ["Definition: immunologic disorder in which gluten ingestion injures the small intestinal mucosa in genetically predisposed people, AND withdrawal of gluten promptly improves symptoms and mucosal pathology (unless refractory sprue has developed) (Patil)", "Pathogenesis: genetics (HLA-DQ2 and DQ8 present gluten peptides on antigen-presenting cells), environment, and immune dysregulation (Patil)", "Clinical forms: typical (GI symptoms, positive serology and biopsy); atypical (extraintestinal symptoms); latent (positive serology, biopsy without villous atrophy at first); silent (found by screening high-risk persons) (Patil)", "Serology: IgA tissue transglutaminase is the test of choice (patients older than 2 years). If negative, consider selective IgA deficiency (use IgG-based tests), age under 2 years (deamidated gliadin peptides), non-atrophic lesions, and seronegative celiac disease (Patil)", "Genetic testing: HLA-DQ2 in about 95% and DQ8 in about 5%; routine testing is not recommended; useful to exclude celiac disease when histology is equivocal; results are not affected by diet (Patil)", "Biopsy is the gold standard, ideally before a gluten-free diet; serology may normalize in 6 to 12 months but histologic changes can persist up to 4 years (Rubio-Tapia 2010); AGA: take 4 to 6 biopsies including the duodenal bulb and proximal duodenum (proximal-to-distal gradient) (Patil)", "Diffuse, uniform infiltration by IELs is the most sensitive morphologic feature; upper limit of normal was 40 IELs per 100 epithelial cells (older) and 25 per 100 (recent); 25 to 29 is a borderline increase and 30 or more a definite increase (Patil)", "Practical counting: scan fragments at low power, select well-oriented villi, and count 6 or more IELs per 20 enterocytes in 5 randomly selected villous tips; assess 3 to 4 consecutive villi; CD3 immunostain is not recommended for routine use (Patil)", "Pitfalls: fragments with anastomosing villi cause over-interpretation of IELs; villous blunting over Brunner glands is normal (Patil)", "Normal duodenum: villus-to-crypt ratio 3:1 to 5:1; IELs are normal T lymphocytes that are prominent along the sides of villi with few at the tips (decrescendo pattern) (Patil)", "Look for six things in every small bowel biopsy: villous architecture, IELs, plasma cells, goblet and Paneth cells, parasites, and lymphatics (occult cancer) (Patil)", "Classification of mucosal change (Marsh-Oberhuber and Corazza-Villanacci) is tabulated in the panel above the entity list (Patil)"], "si-collagenous": ["Severe malabsorptive disorder with villous atrophy and a thickened subepithelial collagen layer (more than 12 microns); women far more than men, middle-aged to older; celiac serologies are often negative (Patil)", "Villous and crypt atrophy, unlike classic celiac disease, which has crypt hyperplasia (Patil)", "Relationship with celiac disease and refractory celiac disease is controversial; fewer than 50% respond to a gluten-free diet and nearly 50% need immunomodulator therapy (Vakiani, Mod Pathol 2010) (Patil)"], "si-iel": ["Differential diagnosis with normal villous architecture and increased IELs: food hypersensitivity (cow's milk, soy, fish, egg, rice, chicken), peptic duodenitis, H. pylori-associated gastroduodenitis, drugs (NSAIDs, PPIs), infections (viral enteritis, Giardia, Cryptosporidium), immune dysregulation (autoimmune diseases, autoimmune enteropathy), GVHD, IBD, bacterial overgrowth, lymphocytic and collagenous colitis (Patil)", "Suggested report: duodenal mucosa with normal villous architecture and increased IELs; comment that the pattern is non-specific and lists protein intolerance, peptic duodenitis, H. pylori gastritis, bacterial overgrowth, Crohn disease, autoimmune enteropathy, celiac disease, and other immunologic conditions; add 'consistent with celiac disease' only if celiac serology is positive (Patil)"], "si-sibo": ["Colonization by gram-negative aerobic and anaerobic bacteria normally found only in the colon; predisposing factors include surgical adhesions, blind loop, stricture, progressive systemic sclerosis, jejunal diverticulosis, hypothyroidism, and renal failure (Patil)", "Diagnosis: duodenal or jejunal fluid culture with at least 10^5 colony-forming units per mL; histology may show normal villi with increased IELs (case: jejunoileal bypass) (Patil)"], "si-aie": ["Term coined by Unsworth and Walker-Smith; common in children (Patil)", "Proposed adult criteria: chronic diarrhea over 6 weeks; malabsorption; specific small bowel histology (partial or complete villous blunting, deep crypt lymphocytosis, increased crypt apoptotic bodies, minimal surface intraepithelial lymphocytosis); exclusion of other causes of villous atrophy (Patil)", "Anti-enterocyte and anti-goblet cell antibodies (immunofluorescence) support the diagnosis; the case shown did not respond to a gluten-free diet after a diagnosis of celiac disease (Patil)"], "si-cvid": ["Second most common primary immunodeficiency (first is selective IgA deficiency); hypogammaglobulinemia, poor vaccine responses, frequent infections; B-cell differentiation defect (decreased IgA, IgG, IgM), with T-cell dysfunction in about 40%; about 80% sporadic; onset in early childhood or late adolescence (Patil)", "Duodenal biopsy findings (Daniels, Am J Surg Pathol 2007): villous blunting 83%; markedly decreased or absent plasma cells 68% (about one third show functionally abnormal plasma cells); increased IELs 63%; lymphoid aggregates 47%; increased apoptosis 21%; granulomas 11%; infections 5% (Patil)"], "si-whipple-mai": ["Whipple disease: expanded lamina propria with histiocytes and villous blunting; PAS with diastase highlights numerous intracellular bacilli (Patil)", "MAI in a patient with HIV: villous blunting with lamina propria expansion; Ziehl-Neelsen stain highlights the mycobacteria (Patil)"], "ibd-uc": ["Chronic colitis pattern: loss of crypt parallelism, crypt foreshortening (tips do not reach the muscularis mucosae), basal lymphoplasmacytosis, and lymphoid aggregates (Patil)", "Skip lesions in left-sided UC: in 20 patients (D'Haens, Am J Gastroenterol 1997), 6 had sharp and 14 gradual demarcation between affected and unaffected areas, and 75% had a cecal patch separate from the distal inflamed segment (Patil)", "Backwash ileitis: 5% to 35%; usually 1 to 2 cm of terminal ileum in continuity with cecal inflammation, from an incompetent ileocecal valve; no implication for pouchitis or dysplasia (Patil)", "Upper GI involvement: stomach shows three non-specific patterns (focal gastritis, basal mixed inflammation, superficial plasmacytosis); duodenum shows diffuse chronic duodenitis (Patil)"], "ibd-crohn": ["Granulomas: found in 30% to 40% of resections, often perivascular; submucosal or deeper granulomas are more specific for Crohn disease; numerous or necrotizing granulomas should prompt a work-up for infection (Patil)", "Upper GI Crohn disease can be shown by esophageal biopsy and chronic active enteritis in the same patient; antral granulomas support the diagnosis (Patil)"], "ibd-dysplasia": ["Dysplasia is the best marker of synchronous or metachronous colorectal carcinoma in IBD, even though 10% to 20% of carcinomas appear to arise without conventional dysplasia of the overlying mucosa (R. Pai)", "Risk factors: extent (Crohn disease: more than one third of colon involved; UC: pancolitis 10- to 15-fold, left-sided colitis 2-fold, limited with proctitis only), duration (most apparent after 8 years), histologic activity, concurrent primary sclerosing cholangitis (risk from diagnosis, often right-sided), and family history of colorectal cancer in a first-degree relative (R. Pai)", "Surveillance: AGA 2010 begins colonoscopy 8 years after symptom onset, repeated about every 1 to 3 years, and at diagnosis (yearly) in PSC; SCENIC 2015 recommends high-definition over standard colonoscopy and suggests chromoendoscopy; ASGE 2015 prefers chromoendoscopy with targeted biopsies (R. Pai)", "Sampling problem: one 3 x 3 mm biopsy samples about 0.003% of the colon surface; even 33 random biopsies sample only about 0.1% of the mucosa; in 1000 chromoendoscopy patients, 12 had dysplasia detected only by random biopsy (Moussata 2018) (R. Pai)", "SCENIC descriptors replace DALM: visible dysplasia (80% to 90%; targeted biopsies) with distinct or indistinct borders, polypoid (protrusion 2.5 mm or more; pedunculated or sessile) or non-polypoid (superficial elevated, flat, depressed); invisible dysplasia (10% to 20%; random biopsies) (R. Pai)", "Visible dysplasia: colectomy versus endoscopic resection depends on the endoscopic appearance and resectability, not on the degree of dysplasia or its relation to the underlying IBD (R. Pai)", "After complete resection of polypoid dysplasia, surveillance colonoscopy is recommended: larger or sessile lesions return at 3 to 6 months, then yearly; small lesions resected en bloc are followed yearly (R. Pai)", "Invisible dysplasia: confirm by a second pathologist (preferably GI expertise); refer to an expert endoscopist for high-definition chromoendoscopy; if a resectable lesion appears, manage as visible dysplasia; otherwise individualize (surveillance versus colectomy); multifocal LGD carries more risk than unifocal; invisible HGD carries more risk than LGD and most patients are counseled to have colectomy (R. Pai)", "Report with four categories: negative, indefinite, low-grade, or high-grade dysplasia (Riddell); do not use mild, moderate, or severe (R. Pai)", "Reproducibility is only moderate: overall kappa 0.3 to 0.4 for GI pathologists and 0.28 for general pathologists; best for high-grade (about 0.5 to 0.6), worst for low-grade and indefinite (about 0.2 to 0.3) (R. Pai)", "Features guiding the grade: surface maturation (most important), cytologic atypia, glandular architecture, and inflammation; they form a continuum and the overall combination decides; 'grey zone' cases limit reproducibility (R. Pai)", "Reactive versus LGD and LGD versus HGD criteria are tabulated in the panels below the entity cards (R. Pai)", "Indefinite for dysplasia, scenario 1: cytologic changes concerning for dysplasia in the setting of severe inflammation: treat inflammation, then repeat colonoscopy with extensive sampling (R. Pai)", "Indefinite for dysplasia, scenario 2: cytologic changes concerning for dysplasia limited to the crypt bases: repeat colonoscopy with extensive sampling of the involved area (R. Pai)", "p53 immunostain (clone DO-7) is not routine: if LGD or HGD is definite, diagnose it as such. Useful when HGD is suspected but inflammation interferes, HGD is mostly at crypt bases, HGD is focal (one fragment or few crypts), or a villous or hypermucinous variant is evaluated. Abnormal: strong diffuse nuclear staining (more common) or complete loss (rare); normal: patchy weak staining; AMACR and CK7 are not used in practice (R. Pai)", "Sporadic adenoma versus visible colitis-associated dysplasia: adenoma occurs outside colitis, without flat dysplasia elsewhere, usually older than 60; colitis-associated dysplasia lies within the colitic segment, flat dysplasia may coexist, usually younger than 60; the distinction no longer matters if the polyp is endoscopically removable (R. Pai)"]};
const newEntities: Entity[] = [
 {
  "id": "fm-resins",
  "organ": "foreign",
  "name": "Medication Resins: Bile Acid Sequestrants, Kayexalate, and Sevelamer",
  "group": "Foreign material",
  "tag": "Colorful crystals; Kayexalate and sevelamer can injure",
  "site": "Anywhere in the tubular GI tract (colon most often); rarely lung (aspiration), gallbladder, pancreas, or skin of ostomies.",
  "clinical": [
   "Resins are non-absorbable ion-exchange medications taken by mouth (sometimes as enemas).",
   "Bile acid sequestrants (BAS) treat diarrhea and are considered biologically inert: colesevelam (Welchol), colestipol (Colestid), cholestyramine (LoCholest, Prevalite, Questran).",
   "Kayexalate (sodium polystyrene sulfonate) binds potassium in renal failure; it is associated with ischemia, ulceration, necrosis, pseudotumors, and perforation (often attributed to sorbitol, but rat studies show the resin alone can cause fatal colonic necrosis).",
   "Sevelamer (Renagel, Renvela) binds phosphate in renal failure; mucosal injury is dose-dependent in the original series.",
   "In an online survey of 99 GI-interested pathologists, 75% had never seen resin administration documented on a requisition and 24% misidentified the classic resin appearance."
  ],
  "criteria": [
   "BAS: rectangular, bright orange on H&E, smooth or glassy texture, occasional minute pink dot-like inclusions; no fish scales.",
   "Kayexalate: rectangular, purple, with internal 'fish scales'.",
   "Sevelamer: usually two-toned with a pink center and yellow edges, with fish scales."
  ],
  "histology": [
   "Crystalline or rectangular fragments in the lumen, on the surface, or in ulcers; colestipol granules can be round.",
   "Atypical color: sevelamer can be brown, deep red, or light purple; BAS can be black (thick sections), deep red, or dull orange.",
   "Fish scales are not specific: they occur in large or thick BAS fragments and in gallbladder calculi, dystrophic calcification, and luminal food-like material, which suggests knife-cutting artifact; Kayexalate can lack them.",
   "Mimic: specimen ink (granular at high power).",
   "More than one resin can be present in one patient, especially with complications (for example fatal ischemic colitis with Kayexalate and BAS)."
  ],
  "ihc": [
   "AFB stain is the most reliable ancillary test: BAS dull yellow, Kayexalate black, sevelamer magenta.",
   "PAS is too inconsistent to help.",
   "Scan every resin fragment on the slide: atypical features are usually focal and classic morphology is seen in other fragments."
  ],
  "genetics": [],
  "significance": [
   "Always report resins when present.",
   "Top-line a specific resin only when morphology and location are classic and the medication list confirms it; otherwise use a descriptive diagnosis (for example 'eosinophilic crystals, see note') and discuss the favored resin and the risk of injury.",
   "Kayexalate or sevelamer with mucosal injury is a clinical emergency: convey the finding to the clinician and document the call.",
   "Kayexalate or sevelamer without injury: report and explain the known association in the note; no emergency call.",
   "BAS are best called 'bile acid sequestrants' (histologically identical products), not 'cholestyramine'.",
   "Resins are clues to other diagnoses: BAS (used for diarrhea) should prompt a search for CMV, mycophenolate injury, and GVHD; Kayexalate and sevelamer (renal failure) should prompt a search for amyloidosis, CMV, HSV, Candida, and mycophenolate injury."
  ],
  "differential": [
   [
    "Pharmaceutical fillers (crospovidone, microcrystalline cellulose)",
    "Basophilic coral-like fragments or pale refractile rods; inert."
   ],
   [
    "Gallbladder calculi, dystrophic calcification, food material",
    "Can reproduce fish scales; no resin color or AFB pattern."
   ],
   [
    "Specimen ink",
    "Granular at high power."
   ],
   [
    "Bile pigment or iron",
    "Prussian blue for iron; no crystalline rectangular fragments."
   ]
  ],
  "pitfalls": [
   "Color, fish scales, shape, and location are all unreliable alone.",
   "A negative medication list does not exclude a resin (histories are often incomplete).",
   "Do not miss amyloid or infection beside the resin."
  ],
  "figs": [
   "rs-classic",
   "rs-color",
   "rs-fish",
   "rs-fish2",
   "rs-mixed",
   "rs-amyloid",
   "rs-algo"
  ]
 },
 {
  "id": "col-mitotic",
  "organ": "stomach",
  "name": "Mitotic Arrest: Colchicine and Taxane (Paclitaxel, Docetaxel) Effect",
  "group": "Drug injury",
  "tag": "Ring mitoses and apoptosis; mimics high-grade dysplasia",
  "site": "Gastric antrum and duodenum are best seen; also esophagus, small bowel, colon, and other GI sites.",
  "clinical": [
   "Colchicine (gout, pericarditis) binds tubulin and blocks microtubule polymerization; toxicity causes abdominal pain, cramping, and diarrhea, and can cause bone marrow suppression or alopecia.",
   "Colchicine toxicity risk rises with renal failure, liver disease, altered CYP3A4 or P-glycoprotein, and interacting drugs (calcium channel blockers, some antibiotics).",
   "Taxanes (paclitaxel [Taxol], docetaxel [Taxotere]) stabilize microtubules and block mitosis; epithelial changes can appear without clinical toxicity; in a review of 71 patients (221 GI specimens), striking mitotic arrest was found in 5 samples, all taken 1 to 3 days after taxane administration (AJSP 2008).",
   "Other microtubule agents (for example ixabepilone) produce similar changes.",
   "Treatment of colchicine toxicity: withdraw the drug with supportive care."
  ],
  "criteria": [
   "Numerous metaphase ('ring') mitoses in the epithelium.",
   "Increased apoptotic bodies.",
   "Epithelial stratification and loss of nuclear polarity, which can mimic high-grade dysplasia.",
   "Changes sit in the proliferative zone with preserved surface maturation and no true cytologic atypia.",
   "Colchicine and taxane effects cannot be separated by histology alone; medication history decides."
  ],
  "histology": [
   "Gastric antrum or duodenum: scattered to numerous ring mitoses in glands and crypts, with apoptosis; the lamina propria is otherwise unremarkable or mildly inflamed.",
   "Taxane effect also shows nuclear enlargement and loss of polarity in the crypt epithelium; mitotic activity stops abruptly below the surface.",
   "Grade of arrest in the AJSP series: 0 none, 1 rare, 2 scattered, 3 striking mitotic arrest with apoptosis."
  ],
  "ihc": [
   "Ki-67 stains arrested cells; p53 can be positive in cells with ring mitoses, so it should not be read as a TP53 mutation or as dysplasia.",
   "Carboplatin causes acute inflammation and cytopathic changes (eosinophilic cytoplasm, atypia, apoptosis) but usually not mitotic arrest."
  ],
  "genetics": [],
  "significance": [
   "Report the pattern (ring mitoses with apoptosis) and suggest colchicine or taxane effect after checking the medication list; state that it is not dysplasia.",
   "Ring mitoses without drug exposure are rare, and the changes do not necessarily indicate toxicity (taxanes) or correlate with toxicity severity.",
   "Literature sources for the taxane content: Am J Surg Pathol 2008;32:473-477; University of Rochester 'Pathology Now' case 47 (colchicine toxicity) and case 50 (ixabepilone); ENGIP case of the month, March 2025. The lecture material is the colchicine slide (USCAP SC46, Part B)."
  ],
  "differential": [
   [
    "High-grade dysplasia",
    "True atypia, loss of surface maturation, architectural complexity; no abrupt stop beneath the surface."
   ],
   [
    "GVHD or mycophenolate injury",
    "Apoptosis with transplant history; ring mitoses not prominent."
   ],
   [
    "CMV or other viral infection",
    "Viral inclusions; CMV immunostain."
   ],
   [
    "Radiation or other chemotherapy injury",
    "History; stromal atypia and vascular change in radiation."
   ]
  ],
  "pitfalls": [
   "Reading p53-positive ring-mitosis cells as dysplasia.",
   "Missing the 1 to 3 day interval after taxane dosing when changes are most striking.",
   "Calling colchicine toxicity without asking about renal or hepatic failure and interacting drugs."
  ],
  "figs": [
   "colch-ring"
  ]
 },
 {
  "id": "si-rcd",
  "organ": "small-intestine",
  "name": "Refractory Celiac Disease and Enteropathy-Associated T-Cell Lymphoma (EATL)",
  "group": "Immune-mediated",
  "tag": "Persistent villous atrophy on a gluten-free diet",
  "site": "Duodenum and small bowel.",
  "clinical": [
   "Persistent or recurrent symptoms and signs of malabsorption with villous atrophy despite a strict gluten-free diet for more than 12 months, with other causes excluded.",
   "Affects 1% to 2% of patients with celiac disease."
  ],
  "criteria": [
   "Type I RCD: histologically similar to celiac disease; CD3-positive, CD8-positive T cells; often needs steroids or immunosuppression.",
   "Type II RCD: abnormal T-cell phenotype (surface CD3 negative, CD8 negative, intracellular CD3 positive); T-cell receptor analysis may show an oligoclonal expansion; steroids or immunosuppression; risk of transformation to EATL; poor prognosis."
  ],
  "histology": [
   "Villous atrophy with a dense lymphoid infiltrate of epithelium and lamina propria (H&E fields from the lecture).",
   "Immunostains used in the work-up: CD3, CD5, CD7, CD8 (lecture panel).",
   "EATL: sheet-like atypical lymphoid infiltrate in mucosa and epithelium."
  ],
  "ihc": [
   "CD3, CD8, CD5, CD7 panel; flow cytometry and T-cell receptor clonality studies where available (as listed under Type II)."
  ],
  "genetics": [],
  "significance": [
   "Distinguish Type I from Type II: prognosis and lymphoma risk differ.",
   "Always consider refractory disease or EATL when villous atrophy persists on a strict gluten-free diet."
  ],
  "differential": [
   [
    "Gluten exposure or non-adherence",
    "Response to strict diet; serology falls."
   ],
   [
    "Collagenous sprue",
    "Subepithelial collagen layer over 12 microns."
   ],
   [
    "Other causes of villous atrophy",
    "Autoimmune enteropathy, CVID, drugs (olmesartan, MMF), infections."
   ],
   [
    "Enteropathy-associated T-cell lymphoma",
    "Atypical lymphoid cells and architectural effacement."
   ]
  ],
  "pitfalls": [
   "Do not accept a celiac diagnosis without checking adherence to the diet.",
   "Aberrant surface phenotype is not detectable on H&E."
  ],
  "figs": [
   "rcd-he",
   "rcd-ihc",
   "eatl"
  ]
 },
 {
  "id": "si-parasites",
  "organ": "small-intestine",
  "name": "Intestinal Parasites: Giardia, Cryptosporidium, and Cystoisospora (Isospora)",
  "group": "Inflammatory / infectious",
  "tag": "Look at the surface; often normal villi",
  "site": "Duodenum and small bowel.",
  "clinical": [
   "Giardia: watery diarrhea and abdominal pain in children and adults; normal or mildly blunted villi with increased IELs are possible.",
   "Cryptosporidium: diarrhea in immunocompromised patients, including transplant recipients.",
   "Cystoisospora (Isospora) belli: intracellular parasite, often in immunocompromised patients."
  ],
  "criteria": [
   "Giardia: pear-shaped trophozoites with two nuclei, axostyle, and flagella lying on the surface ('falling leaves' sign).",
   "Cryptosporidium: small blue dots on the surface of the epithelium.",
   "Isospora belli: think 'I' for intracellular; new name Cystoisospora belli."
  ],
  "histology": [
   "Giardia: normal villous architecture with increased IELs; organisms in mucus on the surface.",
   "Cryptosporidium: round basophilic organisms at the brush border.",
   "Cystoisospora: organisms within epithelial cells."
  ],
  "ihc": [
   "Giardia: look for organisms on H&E; modified acid-fast stain for Cryptosporidium and Cystoisospora."
  ],
  "genetics": [],
  "significance": [
   "The six-things habit includes parasites: always inspect the surface of a duodenal biopsy."
  ],
  "differential": [
   [
    "Celiac disease or other IEL patterns",
    "Organisms on the surface."
   ],
   [
    "Bacterial overgrowth",
    "No organisms on surface; clinical history."
   ]
  ],
  "pitfalls": [
   "Organisms are easy to miss when villi are normal."
  ],
  "figs": [
   "giardia",
   "crypto-iso"
  ]
 },
 {
  "id": "ibd-dys-variants",
  "organ": "ibd",
  "name": "IBD Dysplasia Variants: Villous and Hypermucinous Dysplasia and Low-Grade Tubuloglandular Adenocarcinoma",
  "group": "Dysplasia / preneoplastic",
  "tag": "Subtle 'bottom-up' dysplasia",
  "site": "Colon and rectum with long-standing colitis.",
  "clinical": [
   "Villous and hypermucinous dysplasia is a very difficult diagnosis in a small, superficial biopsy.",
   "Mucinous and signet ring cell adenocarcinomas are very common in IBD.",
   "Low-grade tubuloglandular adenocarcinoma (Levi, Am J Surg Pathol 2006) can arise from invisible low-grade dysplasia and progress to conventional adenocarcinoma."
  ],
  "criteria": [
   "Villous and hypermucinous dysplasia: villous architecture with abundant cytoplasmic mucin; 'bottom-up' pattern with very subtle nuclear change (mild hyperchromasia); atypia is greatest at the crypt bases with maturation toward the villous tips.",
   "Low-grade tubuloglandular adenocarcinoma: very low-grade histology without significant desmoplasia."
  ],
  "histology": [
   "Villous fronds lined by mucin-rich epithelium with surface maturation.",
   "Mucinous adenocarcinoma may arise from villous and hypermucinous dysplasia.",
   "Low-grade tubuloglandular adenocarcinoma: well-formed, small glands infiltrating without desmoplasia, including into the muscularis (pT3 example)."
  ],
  "ihc": [
   "p53 can be abnormal (strong) in villous dysplasia read as low-grade on biopsy."
  ],
  "genetics": [],
  "significance": [
   "With an endoscopic lesion: suggest complete endoscopic removal.",
   "Without an endoscopic lesion: at a minimum report 'indefinite for dysplasia with villous features' and recommend repeat colonoscopy with extensive sampling of the area."
  ],
  "differential": [
   [
    "Reactive epithelium",
    "Mucin depletion and top-down maturation."
   ],
   [
    "Sporadic villous adenoma",
    "Occurs outside the colitis; top-down atypia."
   ],
   [
    "Conventional adenocarcinoma",
    "Desmoplasia and higher-grade cytology."
   ]
  ],
  "pitfalls": [
   "Subtle nuclear atypia leads to under-calling; use p53 as an aid.",
   "Do not dismiss mucin-rich villous lesions in colitis as reactive."
  ],
  "figs": [
   "pai-villous",
   "pai-mucca",
   "pai-ltga"
  ]
 },
 {
  "id": "ibd-serrated",
  "organ": "ibd",
  "name": "Serrated Lesions and Serrated Epithelial Change in IBD",
  "group": "Dysplasia / preneoplastic",
  "tag": "Significance of SEC uncertain",
  "site": "Colon and rectum in IBD.",
  "clinical": [
   "Hyperplastic polyps are not associated with synchronous or metachronous dysplasia.",
   "Sessile serrated adenoma/polyp and traditional serrated adenoma probably carry a higher risk of synchronous and metachronous visible dysplasia, especially lesions resembling TSA.",
   "Some serrated polyps remain unclassifiable."
  ],
  "criteria": [
   "Serrated epithelial change (SEC): serration at both surface and crypt bases; distorted crypts with some not reaching the muscularis mucosae; goblet cell-rich epithelium."
  ],
  "histology": [
   "SEC: distorted crypts; serration at crypt bases and surface.",
   "Hyperplastic polyp: straight crypts reaching the muscularis mucosae; serration surface to mid-crypt, not bases.",
   "SSA/P: L-shaped or inverted T-shaped crypts reaching the muscularis mucosae; serration at crypt bases and surface.",
   "Unclassifiable serrated polyp (? TSA) can harbor invasive adenocarcinoma."
  ],
  "ihc": [],
  "genetics": [],
  "significance": [
   "Suggested report for SEC without dysplasia: 'Serrated epithelial changes. No evidence of dysplasia.' with the comment that the significance of SEC in IBD is uncertain (some series report later dysplasia on follow-up), correlate with endoscopic findings, and continue surveillance (Parian 2016; Johnson 2014)."
  ],
  "differential": [
   [
    "Hyperplastic polyp",
    "Straight crypts, serration not at bases."
   ],
   [
    "Sessile serrated lesion",
    "L-shaped or inverted T-shaped crypts."
   ],
   [
    "Traditional serrated adenoma",
    "Slit-like serration, eosinophilic cells, ectopic crypts."
   ]
  ],
  "pitfalls": [
   "Do not equate SEC with SSA/P.",
   "Dysplasia may coexist in a polypoid lesion with SEC."
  ],
  "figs": [
   "pai-serr",
   "pai-sec",
   "pai-seccase"
  ]
 }
];
entities.push(...newEntities);
for (const e of entities) {
  if (extraFigs[e.id]) e.figs = [...(e.figs ?? []), ...extraFigs[e.id]];
  if (supplements[e.id]) e.supplement = supplements[e.id];
}
export const panelFigs: Record<string, string[]> = {"ibd-endo": ["pai-sampling", "pai-aga", "pai-scope", "pai-resect"], "ibd-cases": ["pai-case1", "pai-case2", "pai-case3"]};
export const xt = {
 "resinCompare": {
  "head": [
   "Feature",
   "Bile acid sequestrants (BAS)",
   "Kayexalate (sodium polystyrene sulfonate)",
   "Sevelamer"
  ],
  "rows": [
   [
    "Products",
    "Colesevelam (Welchol), colestipol (Colestid), cholestyramine (LoCholest, Prevalite, Questran)",
    "Kayexalate",
    "Renagel, Renvela"
   ],
   [
    "Target ion",
    "Bile acids",
    "Potassium",
    "Phosphate"
   ],
   [
    "Clinical history",
    "Diarrhea",
    "Chronic renal failure",
    "Chronic renal failure"
   ],
   [
    "Mucosal injury",
    "No",
    "Yes",
    "Possible (dose-dependent)"
   ],
   [
    "Fish scales",
    "None (large fragments or thick sections can show them)",
    "Yes",
    "Yes"
   ],
   [
    "H&E",
    "Bright orange, smooth or glassy",
    "Purple",
    "Two-toned: pink center, yellow edges"
   ],
   [
    "AFB stain",
    "Dull yellow",
    "Black",
    "Magenta"
   ]
  ]
 },
 "celiacForms": {
  "head": [
   "Form",
   "GI symptoms",
   "Extraintestinal symptoms",
   "Serology",
   "Biopsy"
  ],
  "rows": [
   [
    "Typical",
    "+",
    "+/-",
    "+",
    "+"
   ],
   [
    "Atypical",
    "-",
    "+",
    "+",
    "+"
   ],
   [
    "Latent (no villous atrophy at first biopsy)",
    "-",
    "-",
    "+",
    "+/-"
   ],
   [
    "Silent (found by screening)",
    "-",
    "-",
    "+",
    "+"
   ]
  ]
 },
 "marshCorazza": {
  "head": [
   "Marsh-Oberhuber type",
   "Histology",
   "Corazza-Villanacci grade"
  ],
  "rows": [
   [
    "Type 1",
    "Normal villous and crypt architecture; 30 or more IELs per 100 enterocytes",
    "Grade A (non-atrophic): normal villous architecture with or without crypt hyperplasia; 25 or more IELs per 100 enterocytes"
   ],
   [
    "Type 2",
    "Normal villous architecture; crypt hyperplasia; 30 or more IELs",
    "Grade A"
   ],
   [
    "Type 3a",
    "Partial villous atrophy (villous/crypt ratio under 3:1 or 2:1); crypt hyperplasia; 30 or more IELs",
    "Grade B1 (atrophic): villous/crypt ratio under 3:1, 2:1, or 1:1; villi still detectable; 25 or more IELs"
   ],
   [
    "Type 3b",
    "Subtotal villous atrophy (villous/crypt ratio under 1:1); crypt hyperplasia; 30 or more IELs",
    "Grade B1"
   ],
   [
    "Type 3c",
    "Total villous atrophy (flat mucosa); marked crypt hyperplasia; 30 or more IELs",
    "Grade B2: atrophic and completely flat; villi no longer detectable; 25 or more IELs"
   ],
   [
    "Type 4",
    "Atrophic hypoplastic lesion (flat mucosa) with few crypts and near-normal IEL counts",
    "Deleted"
   ]
  ]
 },
 "iel2": {
  "head": [
   "Normal villous architecture with increased IELs",
   "Villous atrophy with or without increased IELs"
  ],
  "rows": [
   [
    "Food hypersensitivity (cow's milk, soy, fish, egg, rice, chicken)",
    "Infections (tropical sprue, Giardia, Whipple disease, Mycobacterium avium complex)"
   ],
   [
    "Peptic duodenitis",
    "Refractory sprue"
   ],
   [
    "H. pylori-associated gastroduodenitis",
    "Collagenous sprue"
   ],
   [
    "Drugs (NSAIDs, PPIs)",
    "Autoimmune enteropathy"
   ],
   [
    "Infections (viral enteritis, Giardia, Cryptosporidium)",
    "Immunodeficiency (CVID)"
   ],
   [
    "Immune dysregulation (autoimmune diseases, autoimmune enteropathy)",
    "GVHD"
   ],
   [
    "GVHD",
    "Crohn disease"
   ],
   [
    "IBD",
    "Drugs (MMF, colchicine, olmesartan)"
   ],
   [
    "Bacterial overgrowth",
    "Chemoradiation therapy"
   ],
   [
    "Lymphocytic and collagenous colitis",
    "Eosinophilic gastroenteritis; bacterial overgrowth; EATL; nutritional deficiency"
   ]
  ]
 },
 "barrettBiomarkers": {
  "head": [
   "Biomarker",
   "Category",
   "Status in the 2016 lecture"
  ],
  "rows": [
   [
    "Trefoil factor 3",
    "Diagnosis",
    "Phase 4 trial; promising data"
   ],
   [
    "FISH",
    "Risk stratification; response to therapy",
    "Phase 3 and 4 trials; promising data"
   ],
   [
    "DNA content abnormalities (aneuploidy)",
    "Risk stratification",
    "No clinical trial; potential biomarker"
   ],
   [
    "Methylation (p16, RUNX3, MGMT, SFRP1, TIMP3, CDH13)",
    "Risk stratification",
    "Phase 2 to 4; inconsistent data"
   ],
   [
    "MicroRNA (miR-192, -215, -194, -205, -203)",
    "Diagnosis",
    "Phase 2; promising data"
   ],
   [
    "p53",
    "Diagnosis; response to therapy",
    "Phase 4; promising, but not helpful for predicting response"
   ],
   [
    "Clonal diversity",
    "Risk stratification",
    "Phase 2; promising; computationally challenging"
   ],
   [
    "Proliferation markers",
    "Risk stratification",
    "No trial; limited use"
   ]
  ]
 },
 "agaScenic": {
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
 },
 "reactiveLgd": {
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
 },
 "lgdHgd": {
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
    "Conforms to the shape of the background crypts; crowding and cribriform pattern not required",
    "Crowding and cribriform pattern may occur but are not required; diagnosis can rest on cytology alone"
   ]
  ]
 },
 "secTable": {
  "head": [
   "Feature",
   "Serrated epithelial change",
   "Hyperplastic polyp",
   "Sessile serrated adenoma/polyp"
  ],
  "rows": [
   [
    "Architecture",
    "Distorted crypts, some not reaching the muscularis mucosae",
    "Straight crypts reaching the muscularis mucosae",
    "L-shaped or inverted T-shaped crypts reaching the muscularis mucosae"
   ],
   [
    "Extent of serration",
    "Crypt bases and surface",
    "Surface to mid-crypt, not bases",
    "Crypt bases and surface"
   ]
  ]
 }
};
export const xb = {
 "celiacSerology": [
  "IgA tissue transglutaminase is the first test (patients older than 2 years); a negative result with high suspicion: check total IgA (IgG-based testing if deficient), deamidated gliadin peptides in children under 2, and consider non-atrophic and seronegative disease.",
  "HLA-DQ2 (about 95%) or DQ8 (about 5%): not routine; a negative result essentially excludes celiac disease in equivocal cases.",
  "Biopsy before a gluten-free diet: 4 to 6 specimens including the bulb and proximal duodenum.",
  "Serology normalizes in 6 to 12 months of diet; histology can take up to 4 years."
 ],
 "celiacCount": [
  "Older upper limit of normal: 40 IELs per 100 epithelial cells; recent: 25 per 100; borderline 25 to 29; definite increase 30 or more.",
  "Practical count: 6 or more IELs per 20 enterocytes in 5 randomly selected villous tips of well-oriented villi.",
  "IEL distribution: normal decrescendo (more at villus sides, few at tips); in celiac disease a diffuse, uniform increase including the tips.",
  "Pitfalls: anastomosing villi; blunting over Brunner glands; CD3 stain not recommended routinely."
 ],
 "sixThings": [
  "Villous architecture.",
  "Intraepithelial lymphocytes.",
  "Plasma cells (CVID).",
  "Goblet and Paneth cells (autoimmune enteropathy).",
  "Parasites (Giardia, Cryptosporidium, Cystoisospora).",
  "Lymphatics (occult cancer)."
 ],
 "malabsMech": [
  "Inadequate digestion: pancreatic disorders, decreased intestinal bile salt concentration.",
  "Mucosal disorders: inflammatory or immunologic injury, microorganisms, infiltrative disorders.",
  "Biochemical or genetic diseases: celiac disease, disaccharidase deficiency, abetalipoproteinemia, hypogammaglobulinemia.",
  "Post-mucosal disorders: lymphatic obstruction, vascular disease, cardiac failure.",
  "Endocrine and metabolic: diabetes mellitus, thyroid disorders, Zollinger-Ellison syndrome."
 ],
 "barrettPath": [
  "Flat mucosa, negative for dysplasia: repeat biopsy in 3 to 5 years.",
  "Indefinite for dysplasia: PPI therapy and repeat biopsy.",
  "Confirmed LGD, HGD, or T1a adenocarcinoma: endoscopic eradication (radiofrequency ablation).",
  "Visible nodularity: EMR or ESD; LGD, HGD, or T1a with favorable histology go to endoscopic eradication; T1a with unfavorable histology or T1b go to multidisciplinary oncology discussion (esophagectomy, neoadjuvant therapy).",
  "Confirmation of dysplasia by an expert GI pathologist is expected (ACG and American Cancer Society)."
 ],
 "resinReport": [
  "Always include resins in the pathology report.",
  "Classic morphology and location with confirmation by the clinician or medication record: top-line the specific resin and note the risk of injury.",
  "Kayexalate or sevelamer with significant mucosal injury: convey to the clinician emergently and document it.",
  "Atypical morphology, atypical location, or no confirmation: descriptive top-line diagnosis (for example 'eosinophilic crystals, see note') and a note on the favored resin.",
  "Example wording (sevelamer, no injury): 'Sevelamer resins identified in otherwise unremarkable colonic mucosa, see note' with the note that sevelamer was associated with mucosal injury in a dose-dependent manner.",
  "Example wording (bile acid sequestrant): note yellow color on AFB and that BAS have no established role in mucosal damage."
 ],
 "ibdCases": [
  "Case 1: visible sessile polypoid lesion in long-standing UC (piecemeal removal): 'Low-grade dysplasia arising in active chronic colitis (see comment)'; comment on the endoscopic impression, no dysplasia in adjacent mucosa, and need for endoscopic correlation to ensure complete removal.",
  "Case 2: 0.7 cm polyp in UC with complete mucosal healing: 'Polypoid low-grade dysplasia (sporadic tubular adenoma versus colitis-associated low-grade dysplasia)'; both are treated by complete endoscopic removal with continued surveillance.",
  "Case 3: random sigmoid biopsy: 'High-grade colitis-associated dysplasia' arising in quiescent chronic colitis; require endoscopic correlation and a second pathologist's agreement.",
  "Case 4: 15 mm resectable sessile lesion in quiescent UC: 'Serrated epithelial changes, no evidence of dysplasia'; comment that significance in IBD is uncertain and surveillance continues."
 ]
};
export const panelLinks: Record<string, [string, string][]> = {"foreign": [["p-resin", "Resin comparison table"]], "esophagus": [["p-barrett-bio", "Barrett biomarkers table"], ["p-barrett-path", "Barrett 2016 pathway"]], "small-intestine": [["p-celiac-forms", "Celiac clinical forms"], ["p-celiac-testing", "Celiac testing and IEL counts"], ["p-marsh", "Marsh vs Corazza table"], ["p-iel2", "IEL differential"], ["p-six", "Six things to check"]], "ibd": [["p-ibd-aga", "AGA vs SCENIC table"], ["p-ibd-lgd", "LGD vs reactive and HGD"], ["p-ibd-sec", "SEC vs HP vs SSL"], ["p-ibd-endo", "Surveillance images"], ["p-ibd-cases", "Reporting cases"]]};
glance["foreign"].push(
  "Medication resins: bile acid sequestrants (bright orange, inert), Kayexalate (purple, fish scales, can injure), sevelamer (two-toned); AFB stain colors: yellow, black, magenta. Color, fish scales, and shape are unreliable alone.",
);
glance["esophagus"].push(
  "Barrett esophagus: biopsy at least 8 times per endoscopy for goblet cells; 2016 pathway: nodularity leads to EMR or ESD; confirmed LGD, HGD, or T1a leads to endoscopic eradication; EMR needs orientation, actin for duplicated muscularis mucosae.",
);
glance["stomach"].push(
  "Mitotic arrest (colchicine, taxanes): ring mitoses with apoptosis and loss of polarity, but surface maturation is preserved; it mimics high-grade dysplasia and needs the medication history.",
);
glance["small-intestine"].push(
  "Celiac disease: IgA tTG first, HLA-DQ2/DQ8 only to exclude; 25 to 29 IELs per 100 is borderline and 30 or more is definite; Marsh and Corazza classifications; refractory disease (Type II) can progress to EATL.",
  "Look for six things in every duodenal biopsy: villi, IELs, plasma cells, goblet and Paneth cells, parasites, lymphatics.",
);
glance["ibd"].push(
  "IBD dysplasia: SCENIC descriptors (visible with distinct or indistinct borders, invisible); the endoscopic appearance and resectability drive therapy; invisible dysplasia needs a second pathologist.",
  "Reactive versus low-grade dysplasia: surface maturation, uniform atypia, and active inflammation favor reactive change. Villous and hypermucinous dysplasia is 'bottom-up'; p53 helps in difficult cases.",
);
