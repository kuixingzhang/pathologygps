export type OrganId = "rcc" | "other" | "peds" | "ref";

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
  "Clear cell",
  "Papillary",
  "Oncocytic/chromophobe",
  "Collecting duct",
  "Other RCC",
  "Molecularly defined",
  "Metanephric",
  "Mixed epithelial-stromal",
  "Mesenchymal",
  "Germ cell",
  "Pediatric non-Wilms",
  "Nephroblastic",
] as const;

export const organs: Organ[] = [
 {
  "id": "rcc",
  "n": 1,
  "label": "Renal Cell Tumors",
  "sub": "Clear cell, papillary, oncocytic, collecting duct, other, and molecularly defined RCC",
  "hasEntities": true
 },
 {
  "id": "other",
  "n": 2,
  "label": "Other Adult Renal Tumors",
  "sub": "Metanephric, mixed epithelial and stromal, mesenchymal, germ cell",
  "hasEntities": true
 },
 {
  "id": "peds",
  "n": 3,
  "label": "Pediatric Renal Tumors",
  "sub": "Cystic, mesenchymal, malignant non-Wilms, and nephroblastic lesions",
  "hasEntities": true
 },
 {
  "id": "ref",
  "n": 4,
  "label": "IHC, Molecular & Workflow",
  "sub": "Comparison tables, hereditary syndromes, and sign-out",
  "hasEntities": false
 }
];
export const overview: string[] = [
 "Scope: all WHO 5th edition renal tumor entities, organized as renal cell tumors, other adult renal tumors, and pediatric renal tumors, followed by comparison tables and sign-out points.",
 "Terminology and criteria follow the WHO 5th edition (for example, clear cell papillary renal cell tumor, TFE3-rearranged and TFEB-altered RCC, FH-deficient RCC, SDH-deficient RCC, and SMARCB1-deficient renal medullary carcinoma).",
 "Practical sequence: (1) clinical and imaging context (age, syndrome, sickle trait, end-stage kidney disease); (2) architecture and cytology; (3) first-line IHC (PAX8, CAIX, CK7, AMACR, KIT); (4) targeted IHC for molecularly defined entities (SDHB, FH/2SC, TFE3/TFEB, INI1, ALK); (5) molecular confirmation.",
 "CCRCC drives most of the clinical risk, so correct classification and staging of CCRCC remains the core task; many 'clear cell' look-alikes are indolent or require different work-up.",
 "Entities that trigger genetic counseling: FH-deficient RCC, SDH-deficient RCC, and RCC with Birt–Hogg–Dubé, VHL, or tuberous sclerosis features.",
 "Open an entity card for clinical features, gross, diagnostic criteria, histology, IHC, molecular findings, prognosis and staging, differential diagnosis, pitfalls, and images."
];
export const glance: Record<OrganId, string[]> = {
 "rcc": [
  "CCRCC is the most common RCC (60–75%) and carries most of the clinical risk; grade with WHO/ISUP and report stage, sarcomatoid or rhabdoid features, and tumor necrosis.",
  "Clear cytoplasm is not specific: separate CCRCC from clear cell papillary renal cell tumor (cup-like CAIX, diffuse CK7), MCNLMP, chromophobe RCC, and TFE3/TFEB or ELOC tumors.",
  "Papillary RCC is no longer divided into type 1 and type 2; high-grade papillary-pattern tumors need FH/2SC.",
  "Chromophobe RCC and oncocytoma are not graded with WHO/ISUP; use CK7 and KIT patterns and look for raisinoid nuclei and halos.",
  "Use SDHB, FH/2SC, TFE3/TFEB, INI1, and ALK in unusual eosinophilic, young-patient, or high-grade tumors; collecting duct carcinoma is a diagnosis of exclusion."
 ],
 "other": [
  "Metanephric adenoma, adenofibroma, and stromal tumor are benign and share BRAF p.V600E; WT1 is positive in the epithelial component.",
  "Angiomyolipoma/PEComa expresses melanocytic markers; epithelioid forms with ≥ 80% epithelioid cells can be malignant, so assess atypia, mitoses, and necrosis.",
  "MEST and adult cystic nephroma occur mainly in women and are ER/PR positive.",
  "Hemangioblastoma is sporadic here (no VHL alteration); juxtaglomerular cell tumor presents with renin-driven hypertension."
 ],
 "peds": [
  "Nephroblastoma is the most common pediatric renal malignancy; stage with SIOP or COG, and look for anaplasia (TP53).",
  "Rhabdoid tumor shows loss of SMARCB1 (INI1); clear cell sarcoma of the kidney is cyclin D1 and BCOR positive.",
  "Congenital mesoblastic nephroma (cellular type, ETV6::NTRK3) and metanephric stromal tumor (BRAF p.V600E) are infant spindle cell tumors.",
  "Cystic lesions: pediatric cystic nephroma lacks blastema; cystic partially differentiated nephroblastoma contains blastemal and immature elements."
 ],
 "ref": [
  "Comparison tables for IHC, clear cell look-alikes, high-grade infiltrating tumors, molecularly defined RCC, and hereditary syndromes."
 ]
};
export const rulesHeader = [
 "Finding",
 "Think of / do",
 "Why it matters"
];
export const rules: string[][] = [
 [
  "Clear cells, delicate arborizing capillaries, diffuse box-like CAIX",
  "CCRCC; report stage, WHO/ISUP grade, sarcomatoid or rhabdoid change, and necrosis",
  "Most common RCC and the main driver of outcome"
 ],
 [
  "Clear cells with linear apical nuclei, diffuse CK7, cup-like CAIX, AMACR negative, pT1",
  "Clear cell papillary renal cell tumor",
  "Indolent; avoid calling it CCRCC; no VHL or 3p alteration"
 ],
 [
  "Purely cystic with thin septa and bland clear lining",
  "MCNLMP (needs complete resection for diagnosis)",
  "Any solid expansile nodule excludes it"
 ],
 [
  "Eosinophilic cells, round uniform nuclei, hyalinized stroma, CK7 only in single cells",
  "Oncocytoma; raisinoid nuclei, halos, and CK7-positive groups favor chromophobe RCC",
  "Benign versus malignant; chromophobe RCC is not graded"
 ],
 [
  "Bland eosinophilic cells with vacuoles or inclusions, KIT negative, weak keratin",
  "Check SDHB; loss defines SDH-deficient RCC",
  "Germline testing; metastatic risk is high with necrosis or sarcomatoid change"
 ],
 [
  "High-grade papillary, tubulocystic, or cribriform tumor with macronucleoli",
  "Check FH and 2SC",
  "FH-deficient RCC is aggressive and may signal HLRCC"
 ],
 [
  "Young patient; papillary or nested clear and eosinophilic cells; psammoma bodies",
  "TFE3 and TFEB IHC, then break-apart FISH or RNA sequencing",
  "TFE3 IHC alone is unreliable; keratins are often low"
 ],
 [
  "High-grade infiltrating tumor centered in the medulla with desmoplasia",
  "Exclude SMARCB1-deficient medullary carcinoma, FH-deficient RCC, SDH-deficient RCC, and urothelial carcinoma first",
  "Collecting duct carcinoma is a diagnosis of exclusion; treatment differs from urothelial carcinoma"
 ],
 [
  "Young patient with sickle hemoglobinopathy and INI1 loss",
  "SMARCB1-deficient renal medullary carcinoma",
  "Poor prognosis; median survival about 8 months"
 ],
 [
  "Child under 3 years with a solid renal mass",
  "Nephroblastoma, congenital mesoblastic nephroma, clear cell sarcoma, or rhabdoid tumor; use histology, INI1, BCOR, cyclin D1, and ETV6::NTRK3",
  "Treatment protocols and risk stratification differ"
 ],
 [
  "High-grade tumor that fits no type",
  "Exclude molecularly defined entities and metastasis before RCC-NOS",
  "RCC-NOS is now below 5% of RCC"
 ]
];
export const figures: Fig[] = [
 {
  "id": "ccrcc-nested",
  "file": "ccrcc-nested.jpg",
  "caption": "CCRCC: classic nested growth (left) and delicate, prominent vasculature (right).",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 28 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "ccrcc-invasion",
  "file": "ccrcc-invasion.jpg",
  "caption": "CCRCC: invasion of renal vein branches (left) and of the pelvicalyceal system, pT3a (right).",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 29 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "ccrcc-granular",
  "file": "ccrcc-granular.jpg",
  "caption": "CCRCC: granular eosinophilic cytoplasm in higher-grade tumor.",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 30 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "ccrcc-rhabdoid",
  "file": "ccrcc-rhabdoid.jpg",
  "caption": "CCRCC with rhabdoid differentiation (grade 4).",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 31 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "ccrcc-sarcomatoid",
  "file": "ccrcc-sarcomatoid.jpg",
  "caption": "CCRCC with sarcomatoid differentiation (grade 4).",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 33 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "ccrcc-caix-pax8",
  "file": "ccrcc-caix-pax8.jpg",
  "caption": "CCRCC: diffuse membranous CAIX (left) and nuclear PAX8 (right).",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 36–37 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "mcn-lmp",
  "file": "mcn-lmp.jpg",
  "caption": "MCNLMP: multilocular cysts with thin septa and a bland clear cell lining (low and higher power).",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 68 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "ccp-gross",
  "file": "ccp-gross.jpg",
  "caption": "Clear cell papillary renal cell tumor: gross appearance (cystic and solid examples).",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 50 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "ccp-solid-cystic",
  "file": "ccp-solid-cystic.jpg",
  "caption": "Clear cell papillary renal cell tumor: well-circumscribed tumors, predominantly solid (left) and predominantly cystic (right).",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 52 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "ccp-patterns",
  "file": "ccp-patterns.jpg",
  "caption": "Clear cell papillary renal cell tumor: tubular, papillary, and tubulopapillary patterns.",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 53 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "ccp-shark",
  "file": "ccp-shark.jpg",
  "caption": "Clear cell papillary renal cell tumor: angulated contours (\"shark smile\") and prominent myomatous (fibromyomatous) stroma.",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 54 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "ccp-apical",
  "file": "ccp-apical.jpg",
  "caption": "Clear cell papillary renal cell tumor: apical nuclei and optically clear cytoplasm.",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 56 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "ccp-ihc",
  "file": "ccp-ihc.jpg",
  "caption": "Clear cell papillary renal cell tumor: diffuse CK7 (like papillary RCC), AMACR negative (like CCRCC), and cup-like CAIX (unique pattern).",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 60 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "ccp-caix",
  "file": "ccp-caix.jpg",
  "caption": "CAIX staining: cup-like (basolateral) in clear cell papillary renal cell tumor versus circumferential membranous in CCRCC.",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 61 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "chromophobe",
  "file": "chromophobe.jpg",
  "caption": "Chromophobe RCC: pale cells with prominent membranes; CAIX negative and KIT (CD117) positive, in contrast to CCRCC.",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 71 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "cdc-gross",
  "file": "cdc-gross.jpg",
  "caption": "Collecting duct carcinoma: medullary-centered gray-white tumor (left) and infiltrating tubules in desmoplastic stroma (right).",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 110 (slide cites Singh and Smith, Pathol Int, in press at the time)."
 },
 {
  "id": "utuc-ihc",
  "file": "utuc-ihc.jpg",
  "caption": "Urothelial carcinoma (a mimic of collecting duct carcinoma): p63 and GATA3 positivity.",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 93 (case from the lecture's pre-meeting clinical vignette; original source not stated on the slide)."
 },
 {
  "id": "mit",
  "file": "mit.jpg",
  "caption": "Left: TFE3-rearranged RCC (Xp11) with TFE3 break-apart FISH. Right: TFEB-altered RCC (t(6;11)) with TFEB FISH.",
  "credit": "Courtesy of Rohit Mehra, MD (University of Michigan), as credited on slide 72 of the lecture by Steven C. Smith, MD, PhD (VCU), USCAP 2020 SC10 Part 3."
 },
 {
  "id": "fh-nucleoli",
  "file": "fh-nucleoli.jpg",
  "caption": "FH-deficient RCC: large nuclei with prominent eosinophilic macronucleoli.",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 162 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "fh-tubulocystic",
  "file": "fh-tubulocystic.jpg",
  "caption": "FH-deficient RCC: cystic and tubulocystic growth patterns.",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 168 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "fh-ihc",
  "file": "fh-ihc.jpg",
  "caption": "FH-deficient RCC: FH lost in carcinoma and retained in entrapped normal tubules.",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 167 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "sdh-hist",
  "file": "sdh-hist.jpg",
  "caption": "SDH-deficient RCC: sheets of bland eosinophilic cells with microcysts and entrapped tubules.",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 151–152 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "sdh-vacuoles",
  "file": "sdh-vacuoles.jpg",
  "caption": "SDH-deficient RCC: cytoplasmic vacuoles and inclusions (arrows).",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 153 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "sdh-kit",
  "file": "sdh-kit.jpg",
  "caption": "SDH-deficient RCC: KIT (CD117) negative in tumor cells (internal control mast cells positive).",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 154 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 },
 {
  "id": "rmc-patterns",
  "file": "rmc-patterns.jpg",
  "caption": "Renal medullary carcinoma: tubular, papillary, reticular (yolk sac–like), and cribriform/adenoid cystic–like patterns, with gross appearance.",
  "credit": "Steven C. Smith, MD, PhD (VCU School of Medicine), USCAP 2020 short course SC10, Part 3 (Kidney Tumor Pathology), slide 105 (original image source not stated on the slide; contact: steven.c.smith@vcuhealth.org)."
 }
];
export const ihcMarkers: string[] = [
 "Pankeratin",
 "PAX8",
 "CAIX",
 "CK7",
 "CD117/KIT",
 "CD10",
 "RCC",
 "AMACR",
 "Vimentin",
 "HMB45",
 "Melan-A",
 "Cathepsin K",
 "FH",
 "2SC",
 "SDHB",
 "TFE3",
 "TFEB",
 "ALK",
 "INI1",
 "WT1",
 "CD34",
 "α-inhibin",
 "HMWCK",
 "GATA3"
];
export const ihcRows: string[][] = [
 [
  "Clear cell RCC",
  "+",
  "+",
  "+ (box-like)",
  "−",
  "−",
  "+",
  "+",
  "−/+",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Papillary RCC",
  "+",
  "+",
  "+/−",
  "+",
  "−",
  "+",
  "+",
  "+",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Clear cell papillary renal cell tumor",
  "+",
  "+",
  "+ (cup-like)",
  "+",
  "−",
  "−",
  "+/−",
  "−",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Oncocytoma",
  "+",
  "+",
  "−",
  "−/+",
  "+",
  "−",
  "−/+",
  "−",
  "−",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Chromophobe RCC",
  "+",
  "+",
  "−",
  "+",
  "+",
  "−/+",
  "+/−",
  "−/+",
  "−",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Mucinous tubular and spindle cell carcinoma",
  "+",
  "+",
  "−/+",
  "+",
  "−",
  "−/+",
  "+/−",
  "+",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Tubulocystic RCC",
  "+",
  "+",
  "+/−",
  "−/+",
  "−",
  "+",
  "+",
  "+",
  "−/+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "TFE3-rearranged RCC",
  "+",
  "+",
  "−/+",
  "−/+",
  "−",
  "+/−",
  "+/−",
  "+/−",
  "+",
  "+/−",
  "+/−",
  "+",
  "retained",
  "−",
  "retained",
  "+",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "TFEB-altered RCC",
  "+",
  "+",
  "−/+",
  "−/+",
  "−",
  "+/−",
  "+/−",
  "+/−",
  "+",
  "+/−",
  "+/−",
  "+",
  "retained",
  "−",
  "retained",
  "−",
  "+",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "ELOC-mutated RCC",
  "+",
  "+",
  "+",
  "+/−",
  "−",
  "+",
  "+/−",
  "−/+",
  "−/+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "FH-deficient RCC",
  "+",
  "+",
  "−",
  "−/+",
  "−",
  "−",
  "−",
  "+/−",
  "+",
  "−",
  "−",
  "−",
  "loss",
  "+",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "SDH-deficient RCC",
  "+",
  "+",
  "−",
  "−/+",
  "−",
  "−/+",
  "−/+",
  "−/+",
  "−/+",
  "−",
  "−",
  "−/+",
  "retained",
  "−",
  "loss",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "ALK-rearranged RCC",
  "+",
  "+",
  "−",
  "+/−",
  "−",
  "−/+",
  "+/−",
  "−/+",
  "+/−",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "+",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "SMARCB1-deficient renal medullary carcinoma",
  "+",
  "+",
  "−",
  "+",
  "−",
  "−/+",
  "+/−",
  "−/+",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "loss",
  "−",
  "−",
  "−",
  "+/−",
  "−"
 ],
 [
  "Metanephric adenoma",
  "+",
  "−/+",
  "−",
  "−/+",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "+",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Metanephric stromal tumor",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "+",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Angiomyolipoma / PEComa",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "+",
  "+",
  "+",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Renal hemangioblastoma",
  "−",
  "+",
  "−",
  "−",
  "−",
  "−/+",
  "−",
  "−",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "+",
  "+",
  "−",
  "−"
 ],
 [
  "Rhabdoid tumor of kidney",
  "+/−",
  "−/+",
  "−",
  "+/−",
  "−",
  "−",
  "−",
  "−",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "loss",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Clear cell sarcoma of kidney",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Nephroblastoma",
  "+/−",
  "+/−",
  "−",
  "+/−",
  "−",
  "−",
  "−",
  "−",
  "+/−",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Multilocular cystic renal neoplasm of low malignant potential",
  "+",
  "+",
  "+ (box-like)",
  "−/+",
  "−",
  "+",
  "+",
  "−/+",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Other oncocytic tumors of kidney",
  "+",
  "+",
  "variable",
  "variable",
  "variable",
  "variable",
  "variable",
  "variable",
  "variable",
  "−",
  "−",
  "variable",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Metanephric adenofibroma",
  "+/−",
  "+",
  "−",
  "−/+",
  "−",
  "−",
  "−",
  "−",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "+",
  "+",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Mixed epithelial and stromal tumor",
  "+ (epithelial)",
  "+ (epithelial)",
  "−",
  "+ (epithelial)",
  "−",
  "−",
  "−",
  "−",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−/+",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Pediatric cystic nephroma",
  "+/−",
  "variable",
  "−",
  "variable",
  "−",
  "−",
  "−",
  "−",
  "variable",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−/+",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Epithelioid angiomyolipoma / PEComa",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−/+",
  "+",
  "+",
  "+",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Juxtaglomerular cell tumor",
  "−",
  "−/+",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "+",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Renomedullary interstitial cell tumor",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Ossifying renal tumor of infancy",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "+/−",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Congenital mesoblastic nephroma",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Nephrogenic rests",
  "+/−",
  "+/−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−",
  "−/+",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "+",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Cystic partially differentiated nephroblastoma",
  "+/−",
  "+/−",
  "−",
  "+/−",
  "−",
  "−",
  "−",
  "−",
  "+/−",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "+/−",
  "−",
  "−",
  "−",
  "−",
  "−"
 ],
 [
  "Germ cell tumors of kidney",
  "−",
  "−",
  "−",
  "−/+",
  "−",
  "−",
  "−",
  "−",
  "+/−",
  "−",
  "−",
  "−",
  "retained",
  "−",
  "retained",
  "−",
  "−",
  "−",
  "−/+",
  "−",
  "−",
  "−",
  "−",
  "−"
 ]
];
export const ihcLegend = "Legend: + usually positive; − usually negative; +/− variable or frequent positivity; −/+ occasional positivity; “loss” indicates loss of tumor-cell expression with retained internal controls. Marker profiles are screening summaries and must be interpreted with morphology and valid internal controls. Pankeratin denotes broad-spectrum cytokeratin; positivity may be restricted to epithelial components in mixed lesions.";
export const molecularRows: string[][] = [
 [
  "TFE3-rearranged RCC",
  "TFE3 gene rearrangement/fusion",
  "TFE3 nuclear IHC; break-apart FISH; RNA sequencing for cryptic inversions",
  "TFE3 rearrangement or fusion demonstrated"
 ],
 [
  "TFEB-altered RCC",
  "TFEB rearrangement or amplification",
  "TFEB nuclear IHC; TFEB break-apart FISH",
  "Specify rearranged versus amplified when possible"
 ],
 [
  "ELOC-mutated RCC",
  "ELOC (formerly TCEB1) mutation",
  "Complex molecular analysis / sequencing",
  "Molecular demonstration required; morphology and IHC are insufficient"
 ],
 [
  "FH-deficient RCC",
  "Biallelic FH inactivation",
  "FH loss and/or aberrant 2SC IHC; confirm genetically as appropriate",
  "FH loss is highly specific but not fully sensitive; 2SC is more sensitive but less specific"
 ],
 [
  "SDH-deficient RCC",
  "SDHA/B/C/D inactivation",
  "SDHB IHC (± SDHA); germline testing",
  "Loss of SDHB with valid internal positive control is required"
 ],
 [
  "ALK-rearranged RCC",
  "ALK gene rearrangement/fusion",
  "ALK IHC screen followed by molecular confirmation",
  "ALK IHC alone is not definitive"
 ],
 [
  "SMARCB1-deficient renal medullary carcinoma",
  "SMARCB1 inactivation",
  "INI1/SMARCB1 IHC; molecular testing as needed",
  "Complete tumor-cell INI1 loss in the characteristic clinicopathologic setting"
 ]
];
export const clearHead = [
 "Tumor",
 "Key morphology",
 "CAIX",
 "CK7",
 "Other helpful findings"
];
export const clearRows: string[][] = [
 [
  "CCRCC",
  "Nested or alveolar clear cells with arborizing capillaries",
  "Diffuse, circumferential (box-like)",
  "Negative or focal (aberrant positivity in cystic areas)",
  "AMACR negative; CD10 positive; VHL or 3p loss"
 ],
 [
  "Clear cell papillary renal cell tumor",
  "Tubules, papillae, cysts; linear apical nuclei; fibromyomatous stroma; pT1",
  "Cup-like (basolateral)",
  "Diffuse positive",
  "AMACR negative; GATA3 may be positive; no VHL or 3p alteration"
 ],
 [
  "MCNLMP",
  "Cysts only; bland clear cell lining; small clear cell nests in septa",
  "Positive, CCRCC-like",
  "—",
  "No solid expansile growth, necrosis, or invasion; VHL or 3p alteration in a subset"
 ],
 [
  "Chromophobe RCC",
  "Large pale cells, prominent membranes, perinuclear halos, raisinoid nuclei",
  "Negative",
  "Positive (at least in groups)",
  "KIT (CD117) positive; vimentin negative"
 ],
 [
  "TFE3-rearranged / TFEB-altered RCC",
  "Papillary or nested clear and eosinophilic cells; psammoma bodies (TFE3); hyaline globules with small cells (TFEB)",
  "Variable",
  "Often weak or negative",
  "TFE3 or TFEB nuclear stain; melanocytic markers in some (especially TFEB); confirm with FISH or RNA sequencing"
 ],
 [
  "ELOC-mutated RCC",
  "Thick fibromuscular bands; tubules and papillae of clear cells with prominent cell borders",
  "Membranous (typically complete)",
  "Patchy to diffuse",
  "CD10 positive; 34βE12 negative or focal; ELOC mutation required"
 ],
 [
  "Epithelioid AML/PEComa",
  "Large eosinophilic ganglion-like cells in nests",
  "Negative",
  "Negative",
  "HMB45, melan-A, and cathepsin K positive; keratin and PAX8 negative"
 ]
];
export const highHead = [
 "Tumor",
 "Clinical and morphologic clues",
 "IHC and molecular clues"
];
export const highRows: string[][] = [
 [
  "Collecting duct carcinoma",
  "Medullary tumor with tubular growth, desmoplasia, neutrophils; high-grade cytology",
  "PAX8 positive; SMARCB1, FH, and SDHB retained; p63 and GATA3 usually negative"
 ],
 [
  "SMARCB1-deficient renal medullary carcinoma",
  "Young patient with sickle hemoglobinopathy; reticular, cribriform, or yolk sac–like growth; sickled red cells",
  "SMARCB1 (INI1) lost"
 ],
 [
  "FH-deficient RCC",
  "Mixed papillary, tubulocystic, solid, or cribriform patterns; macronucleoli with halos",
  "FH lost and/or 2SC positive; FH mutation"
 ],
 [
  "SDH-deficient RCC with high-grade features",
  "Necrosis, sarcomatoid change, prominent nucleoli on a background of bland eosinophilic cells",
  "SDHB lost; KIT negative"
 ],
 [
  "Upper tract urothelial carcinoma",
  "Pelvicalyceal origin; carcinoma in situ; variant histology is common",
  "p63 and GATA3 positive in about 90% in the cited series; PAX8 usually negative"
 ]
];
export const hereditaryHead = [
 "Syndrome",
 "Gene",
 "Renal tumors",
 "Clues to look for"
];
export const hereditaryRows: string[][] = [
 [
  "von Hippel–Lindau disease",
  "VHL",
  "CCRCC (multifocal, bilateral); clear cell papillary–like tumors",
  "Early onset; hemangioblastomas, pheochromocytoma, pancreatic cysts"
 ],
 [
  "Hereditary leiomyomatosis and RCC (HLRCC)",
  "FH",
  "FH-deficient RCC",
  "Cutaneous and uterine leiomyomas"
 ],
 [
  "Hereditary paraganglioma–pheochromocytoma",
  "SDHA, SDHB, SDHC, SDHD",
  "SDH-deficient RCC",
  "Paraganglioma, pheochromocytoma, SDH-deficient GIST, pituitary adenoma"
 ],
 [
  "Birt–Hogg–Dubé syndrome",
  "FLCN",
  "Chromophobe RCC, hybrid oncocytic tumors, oncocytoma",
  "Fibrofolliculomas, lung cysts, spontaneous pneumothorax"
 ],
 [
  "Tuberous sclerosis complex",
  "TSC1, TSC2",
  "Angiomyolipoma; eosinophilic solid and cystic RCC",
  "Skin, brain, and lung findings; multiple angiomyolipomas"
 ],
 [
  "Hereditary papillary RCC",
  "MET",
  "Multiple low-grade papillary RCC",
  "Innumerable bilateral papillary tumors"
 ]
];
export const workflowGroups: { title: string; items: string[] }[] = [
 {
  "title": "Clear cell tumors",
  "items": [
   "Diffuse box-like CAIX with limited CK7 favors CCRCC.",
   "Diffuse CK7 with cup-like CAIX and linear apical nuclei favors clear cell papillary renal cell tumor.",
   "In younger patients or unusual papillary or nested tumors, exclude TFE3-rearranged and TFEB-altered RCC.",
   "Purely cystic clear cell lesions: consider MCNLMP, but do not diagnose it on biopsy."
  ]
 },
 {
  "title": "Eosinophilic and oncocytic tumors",
  "items": [
   "KIT and CK7 patterns help separate chromophobe RCC from oncocytoma, but heterogeneity limits core biopsy.",
   "Use SDHB in unusual eosinophilic tumors; loss is required for SDH-deficient RCC.",
   "Use FH and 2SC for high-grade, papillary, or tubulocystic tumors suspicious for FH deficiency.",
   "CK20 and cathepsin K support eosinophilic solid and cystic RCC in the right morphology."
  ]
 },
 {
  "title": "High-grade medullary and infiltrating tumors",
  "items": [
   "Collecting duct carcinoma is a diagnosis of exclusion; assess PAX8, p63/GATA3, FH, SDHB, and INI1.",
   "INI1 loss in a young patient with sickle hemoglobinopathy strongly supports renal medullary carcinoma.",
   "ALK-positive renal carcinoma requires molecular confirmation of ALK rearrangement.",
   "Upper tract urothelial carcinoma can mimic high-grade RCC; clinical work-up and p63/GATA3 help."
  ]
 },
 {
  "title": "When morphology is not classifiable",
  "items": [
   "Do not default to RCC-NOS before excluding molecularly defined entities.",
   "Choose molecular tests based on age, site, morphology, and IHC pattern.",
   "Interpret negative IHC only when internal controls are valid."
  ]
 }
];
export const signout: string[] = [
 "Tumor type using WHO 5th edition terminology",
 "WHO/ISUP grade (CCRCC and papillary RCC only)",
 "Sarcomatoid and rhabdoid differentiation (extent), and tumor necrosis",
 "Extent: renal sinus fat, perinephric fat, renal vein branches, vena cava, pelvicalyceal system, adrenal gland",
 "Margins and lymph nodes",
 "Recommend genetic counseling for FH-deficient RCC, SDH-deficient RCC, and syndromic features"
];
export const entities: Entity[] = [
 {
  "id": "ccrcc",
  "organ": "rcc",
  "name": "Clear cell renal cell carcinoma (CCRCC)",
  "group": "Clear cell",
  "tag": "Most common RCC",
  "site": "Usually solitary, unilateral renal cortical mass.",
  "figs": [
   "ccrcc-nested",
   "ccrcc-invasion",
   "ccrcc-granular",
   "ccrcc-rhabdoid",
   "ccrcc-sarcomatoid",
   "ccrcc-caix-pax8"
  ],
  "clinical": [
   "Most common sporadic RCC (60–75%).",
   "Usually adults aged ≥60 years; median age approximately 62 years.",
   "More common in men.",
   "May present with hematuria or flank pain; many are detected incidentally.",
   "May first present with hematogenous metastasis.",
   "Fewer than 5% are multifocal or bilateral; together with early onset this suggests a hereditary syndrome such as VHL disease.",
   "Spreads hematogenously through renal sinus veins, renal vein, and vena cava; may first present at a metastatic site."
  ],
  "gross": [
   "Usually solitary cortical mass; round to oval, expansile, sometimes with a pseudocapsule.",
   "Golden-yellow cut surface with frequent hemorrhage, necrosis, and cystic change; mean size about 6 cm in recent series.",
   "Sample extensively, targeting staging parameters (renal sinus fat, renal vein branches, pelvicalyceal system, perinephric fat)."
  ],
  "criteria": [
   "Renal mass with nested, tubular, or alveolar architecture.",
   "Predominantly clear cells with delicate arborizing vasculature.",
   "Diffuse membranous CAIX or VHL pathway alteration is supportive, especially in atypical cases."
  ],
  "histology": [
   "Nested, alveolar, tubular, or cystic architecture.",
   "Optically clear cytoplasm is typical; eosinophilic cells may increase with grade.",
   "A rich capillary network surrounds tumor nests.",
   "High-grade tumors may show necrosis, sarcomatoid change, or rhabdoid differentiation.",
   "A complex capillary network surrounds nearly every nest; this helps separate CCRCC from chromophobe RCC.",
   "Exceptions to classic morphology: focal papillary or pseudopapillary growth, branching glands or nuclear alignment mimicking clear cell papillary renal cell tumor, granular eosinophilic cytoplasm or hyaline globules at higher grade, and bizarre giant cells.",
   "Sarcomatoid differentiation: biphasic tumor with fibrosarcoma-like, pleomorphic, or undifferentiated spindle cells; heterologous elements are rare.",
   "Rhabdoid differentiation: solid sheets or discohesive cells with eccentric nuclei, prominent nucleoli, and eosinophilic cytoplasmic inclusions."
  ],
  "ihc": [
   "CAIX: strong, diffuse, circumferential membranous staining.",
   "PAX8: positive; supports renal epithelial origin.",
   "CD10 and RCC antigen: commonly positive.",
   "CK7: usually negative or focal.",
   "Vimentin: commonly positive.",
   "KIT (CD117): typically negative."
  ],
  "molecular": [
   "3p loss and VHL inactivation occur in >90% of sporadic cases.",
   "PBRM1, SETD2, and BAP1 are recurrently altered; BAP1 alteration is associated with more aggressive biology.",
   "VHL pathway activation drives CAIX and other hypoxia-inducible proteins.",
   "Absence of 3p loss and VHL alteration is rare; if all are absent, reconsider the diagnosis (for example, TFE3-rearranged RCC, ELOC-mutated RCC, or clear cell papillary renal cell tumor)."
  ],
  "reporting": [
   "pT1a ≤ 4 cm; pT1b > 4–7 cm; pT2a > 7–10 cm; pT2b > 10 cm (kidney-confined).",
   "pT3a: renal sinus fat or perinephric fat, renal vein or segmental veins, or pelvicalyceal system invasion. pT3b: IVC below the diaphragm. pT3c: IVC above the diaphragm or IVC wall invasion. pT4: beyond Gerota fascia or direct adrenal extension.",
   "The renal sinus is the principal pathway of extrarenal spread; sample it carefully.",
   "WHO/ISUP grade is based on nucleolar prominence; sarcomatoid and rhabdoid differentiation are grade 4.",
   "Independent predictors: stage, grade, sarcomatoid or rhabdoid differentiation, and tumor-type (granular) necrosis.",
   "Coagulative necrosis from thromboembolic infarction is different from tumor-type necrosis; extensive necrosis in a low-grade RCC is associated with a more favorable outcome."
  ],
  "differential": [
   [
    "Clear cell papillary renal cell tumor",
    "CK7 is usually diffuse and CAIX has a cup-shaped pattern; CCRCC usually has diffuse box-like CAIX and limited CK7."
   ],
   [
    "TFE3-rearranged or TFEB-altered RCC",
    "Consider in younger patients or tumors with papillary/nested architecture; use TFE3/TFEB IHC and molecular confirmation."
   ],
   [
    "Chromophobe RCC",
    "Perinuclear halos and distinct cell borders; usually KIT-positive and CAIX-negative."
   ],
   [
    "Metastatic clear cell carcinoma",
    "PAX8 supports renal origin but is not specific; correlate with clinical history and organ-specific markers."
   ]
  ],
  "pitfalls": [
   "Grade heterogeneity is common; report the highest grade represented by at least one high-power field.",
   "Sarcomatoid and rhabdoid differentiation are grade 4 features, not separate RCC entities.",
   "Clear cytoplasm alone is not diagnostic: clear cell papillary renal cell tumor, MCNLMP, chromophobe RCC, TFE3/TFEB-altered RCC, ELOC-mutated RCC, and epithelioid AML can all contain clear cells. Treatment guidelines refer to true CCRCC, not to any tumor with clear cells.",
   "CCRCC can show cysts, scar-like degeneration, and eosinophilic or papillary areas, especially in high-grade tumors and biopsies."
  ]
 },
 {
  "id": "mcnlmp",
  "organ": "rcc",
  "name": "Multilocular cystic renal neoplasm of low malignant potential",
  "group": "Clear cell",
  "tag": "Indolent cystic neoplasm",
  "site": "Renal cortex; usually a well-circumscribed multicystic mass.",
  "figs": [
   "mcn-lmp"
  ],
  "clinical": [
   "Usually adults; often detected incidentally.",
   "Represents 0.5–2.5% of renal tumors; median age 55 years; male predominance (about 1.8:1).",
   "Up to 90% are found incidentally; imaging shows a Bosniak multilocular cystic lesion."
  ],
  "gross": [
   "Well-demarcated mass with a fibrous pseudocapsule, composed entirely of cysts (clear, serous, gelatinous, or hemorrhagic fluid) with thin septa.",
   "No solid nodules or necrosis; size 1.7–11 cm (mean 4.1 cm); pT1 in about 90%."
  ],
  "criteria": [
   "Multiloculated cystic renal neoplasm composed of clear cells in cyst septa, without expansile solid nodules."
  ],
  "histology": [
   "Multiple cysts lined by clear cells or containing small clusters of clear cells in fibrous septa.",
   "No expansile solid growth; careful sampling is essential.",
   "Cyst lining of one or a few layers of bland clear cells; WHO/ISUP grade 1 (about 70%) or 2 (about 30%).",
   "Clusters of clear cells may lie in septa or the capsule but must not form expansile growth or exceed one 20× (1 mm) field.",
   "Necrosis, frequent or atypical mitoses, lymphovascular invasion, and rhabdoid or sarcomatoid change exclude the diagnosis.",
   "Immunophenotype resembles CCRCC (CAIX, EMA, CAM5.2, PAX8, PAX2 positive)."
  ],
  "ihc": [
   "Typically shares the clear-cell phenotype: PAX8+, CAIX+, CD10 often+; CK7 variable."
  ],
  "molecular": [
   "Loss of chromosome 3 or 3p in about 77%; VHL mutation in 25–40%."
  ],
  "reporting": [
   "Benign behavior in an analysis of more than 500 cases; no reports of progression, metastasis, or cancer-related death.",
   "Staging systems may not be suitable because outcomes are excellent regardless of size, stage, and nuclear grade."
  ],
  "differential": [
   [
    "Clear cell RCC with cystic change",
    "Any expansile solid nodule or infiltrative solid component favors clear cell RCC."
   ],
   [
    "Cystic nephroma",
    "Cystic nephroma lacks the characteristic clear-cell epithelial clusters."
   ]
  ],
  "pitfalls": [
   "Do not use this diagnosis when expansile solid nodules are identified.",
   "Do not make an unequivocal diagnosis on needle biopsy: cystic CCRCC and nearly entirely cystic clear cell papillary renal cell tumor overlap.",
   "Any solid expansile nodule means CCRCC (or another tumor), not MCNLMP."
  ]
 },
 {
  "id": "ccprct",
  "organ": "rcc",
  "name": "Clear cell papillary renal cell tumor (CCPRCT)",
  "group": "Clear cell",
  "tag": "Indolent; WHO5 uses \"tumor\"",
  "site": "Renal cortex.",
  "figs": [
   "ccp-gross",
   "ccp-solid-cystic",
   "ccp-patterns",
   "ccp-shark",
   "ccp-apical",
   "ccp-ihc",
   "ccp-caix"
  ],
  "clinical": [
   "Usually small, localized tumors in adults.",
   "Often detected incidentally.",
   "Indolent behavior led WHO5 to designate this lesion a tumor rather than a carcinoma.",
   "About 3% of adult renal cell neoplasms (age 8–88 years); common in end-stage kidney disease and acquired cystic disease; identical morphology can occur in VHL disease and tuberous sclerosis.",
   "Nearly all are found incidentally."
  ],
  "gross": [
   "Usually < 4 cm, well circumscribed and encapsulated; solid or cystic (cystic common in end-stage kidney disease).",
   "No necrosis; more than 95% are pT1."
  ],
  "criteria": [
   "Tubular, papillary, or branching architecture lined by clear cells.",
   "Low-grade nuclei are aligned away from the basement membrane (apically oriented).",
   "Diffuse CK7 and cup-shaped CAIX are characteristic."
  ],
  "histology": [
   "Tubules and papillae are lined by cells with clear cytoplasm.",
   "Nuclei are characteristically aligned toward the luminal/apical surface.",
   "High-grade features and necrosis argue against this diagnosis.",
   "Admixture of tubules, papillae, nests, and cysts; some tumors are nearly entirely cystic.",
   "Branching tubules with angulated contours (\"shark smile\"), apical nuclei in a linear arrangement, and optically clear cytoplasm.",
   "Fibromyomatous (smooth muscle) stroma may be prominent in the capsule and within the tumor; tumors with conspicuous fibromyomatous stroma may be a distinct entity with TSC1, TSC2, MTOR, or ELOC alterations.",
   "High-grade areas, tumor necrosis, or local invasion indicate CCRCC."
  ],
  "ihc": [
   "CK7: diffuse, strong positivity.",
   "CAIX: cup-shaped/basolateral staining rather than circumferential box-like staining.",
   "PAX8: positive.",
   "CD10 and AMACR: usually negative or limited.",
   "CK7 diffuse positive; CAIX cup-like (basolateral, no luminal staining); AMACR negative; GATA3 may be positive; CD10 patchy to negative.",
   "High-molecular-weight keratin (34βE12) is often patchy positive."
  ],
  "molecular": [
   "Typically lacks the VHL/3p alterations characteristic of CCRCC.",
   "No 3p loss, no VHL alteration, and no trisomy 7/17 or Y loss."
  ],
  "reporting": [
   "Indolent; nearly all are pT1N0M0 with no vascular, lymphatic, renal sinus, or perinephric fat invasion.",
   "WHO5 designates this lesion a tumor rather than a carcinoma; report it with this terminology."
  ],
  "differential": [
   [
    "CCRCC",
    "Usually CK7-negative/focal, CD10-positive, and circumferential CAIX-positive."
   ],
   [
    "Papillary RCC",
    "Usually AMACR-positive and lacks the characteristic apically aligned nuclei/cup-shaped CAIX pattern."
   ],
   [
    "TFE3-rearranged or TFEB-altered RCC",
    "Can show papillary architecture; use appropriate molecular workup when atypical."
   ]
  ],
  "pitfalls": [
   "Do not diagnose this indolent tumor when high-grade cytology, necrosis, or destructive invasion is present.",
   "CAIX pattern matters: cup-like in this tumor versus circumferential (box-like) membranous in CCRCC (Figure 14).",
   "On needle biopsy, a definitive diagnosis may not be possible because CCRCC can contain histologically identical foci."
  ]
 },
 {
  "id": "prcc",
  "organ": "rcc",
  "name": "Papillary renal cell carcinoma (PRCC)",
  "group": "Papillary",
  "tag": "Second most common RCC",
  "site": "Renal cortex; often well circumscribed.",
  "figs": [],
  "clinical": [
   "Usually adults; male predominance.",
   "May be multifocal or bilateral, particularly in hereditary settings.",
   "Often detected as an incidental renal mass.",
   "13–20% of renal epithelial tumors; usually adults, occasionally children.",
   "Innumerable low-grade basophilic papillary tumors raise hereditary papillary renal carcinoma, although multiple tumors also occur without the syndrome."
  ],
  "gross": [
   "Usually well circumscribed, with or without a fibrous capsule; may be multifocal or bilateral.",
   "Yellow, red-brown, or variegated; friable or granular with variable necrosis or cystic degeneration."
  ],
  "criteria": [
   "Papillary or tubulopapillary architecture with fibrovascular cores.",
   "Foamy macrophages and psammoma bodies may be present.",
   "Classic papillary morphology is the defining pattern; do not retain the former type 2 category as a single entity."
  ],
  "histology": [
   "Papillae are lined by cuboidal to columnar tumor cells.",
   "Foamy macrophages may accumulate within papillary cores.",
   "Psammoma bodies may be present.",
   "Eosinophilic and high-grade patterns broaden the differential diagnosis.",
   "Subclassification into type 1 and type 2 is no longer recommended.",
   "Deceptive patterns: solid growth obscuring papillae, vacuolated cells mimicking CCRCC, biphasic squamoid cells in lumina, brisk inflammation resembling Warthin tumor, and a pattern of thin papillae with low-grade oncocytic cells and apical nuclei (papillary renal neoplasm with reverse polarity)."
  ],
  "ihc": [
   "AMACR: typically diffuse and strong.",
   "CK7: commonly positive, often substantial; may be reduced or absent in eosinophilic tumors.",
   "CD10 and vimentin: often positive.",
   "PAX8: positive."
  ],
  "molecular": [
   "MET pathway alterations occur in a subset, especially in hereditary and some sporadic tumors.",
   "Molecular testing may be useful in high-grade or morphologically atypical papillary-pattern tumors to exclude distinct molecularly defined entities.",
   "Trisomy or tetrasomy of chromosomes 7 and 17 and loss of Y are typical; MET mutations are more frequent in low-grade tumors."
  ],
  "reporting": [
   "Staged with UICC/AJCC systems; vascular and renal sinus involvement is less frequent than in CCRCC, so tumors can be large without these findings.",
   "Generally more favorable than CCRCC or unclassified RCC; WHO/ISUP nucleolar grading applies."
  ],
  "differential": [
   [
    "FH-deficient RCC",
    "High-grade cytology and prominent viral inclusion-like nucleoli; assess FH and 2SC."
   ],
   [
    "TFE3/TFEB-rearranged RCC",
    "Consider in younger patients or unusual papillary tumors; confirm rearrangement."
   ],
   [
    "Collecting duct carcinoma",
    "Infiltrative high-grade tubules in desmoplastic stroma, often medullary."
   ],
   [
    "Eosinophilic solid and cystic RCC",
    "Solid/cystic architecture and characteristic CK20/cathepsin K profile."
   ]
  ],
  "pitfalls": [
   "The historical type 2 papillary RCC category is heterogeneous and should prompt exclusion of other defined entities."
  ]
 },
 {
  "id": "oncocytoma",
  "organ": "rcc",
  "name": "Oncocytoma of the kidney",
  "group": "Oncocytic/chromophobe",
  "tag": "Benign",
  "site": "Renal cortex.",
  "figs": [],
  "clinical": [
   "Benign renal neoplasm; broad adult age range, mean age approximately 62 years; male predominance.",
   "Often incidental; may be large and may show a central or peripheral scar.",
   "6–9% of renal tumors; mean age 62 years; M:F 2:1; a stellate scar on imaging may suggest the diagnosis.",
   "Associated with Birt–Hogg–Dubé syndrome (germline FLCN mutation) in some patients."
  ],
  "gross": [
   "Well-circumscribed, unencapsulated, mahogany-brown to yellow-tan; central stellate or peripheral scar is common.",
   "Average size 4.4 cm; necrosis extremely rare."
  ],
  "criteria": [
   "Well-circumscribed oncocytic neoplasm with nested/solid architecture and bland round nuclei.",
   "No significant mitotic activity, atypical mitoses, or coagulative tumor necrosis."
  ],
  "histology": [
   "Round to polygonal cells with densely granular eosinophilic cytoplasm rich in mitochondria.",
   "Uniform nuclei with smoothly dispersed chromatin and small central nucleoli.",
   "Solid nests, tubules, and microcysts in hypocellular hyalinized or myxoid stroma.",
   "Degenerative atypia may occur; fat or vascular invasion does not alter benign classification.",
   "Round to polygonal cells with densely granular eosinophilic cytoplasm, uniform round nuclei, and a small central nucleolus in a hypocellular hyalinized or myxoid stroma.",
   "Solid nests, microcysts, or tubules; no true papillae. Telangiectatic (hemorrhage-filled cysts) and small-cell (oncoblast) patterns occur.",
   "Mitoses are exceptional and necrosis is essentially absent; scattered hyperchromatic pleomorphic cells do not change the diagnosis."
  ],
  "ihc": [
   "KIT/CD117 usually positive; CK7 typically negative or limited to scattered cells.",
   "S100A1 is commonly positive; CD10 and vimentin are usually negative or limited."
  ],
  "molecular": [
   "Recurrent chromosomal losses (including 1, 14, 21, X, Y) occur; a subgroup has CCND1 rearrangement.",
   "Mitochondrial gene mutations have been reported; no routine molecular test is required for classic cases."
  ],
  "reporting": [
   "Benign; staging is not relevant."
  ],
  "differential": [
   [
    "Chromophobe RCC",
    "ChRCC usually has broader CK7, raisinoid nuclei, perinuclear halos, and distinct cell borders."
   ],
   [
    "Other oncocytic renal tumors",
    "Use CK7 distribution, KIT, S100A1, morphology, and molecular context; no single stain is sufficient."
   ],
   [
    "Oncocytoma-like angiomyolipoma",
    "HMB45/Melan-A/cathepsin K positivity and PAX8/keratin negativity favor PEComa."
   ]
  ],
  "pitfalls": [
   "Focal CK7 positivity does not exclude oncocytoma.",
   "Oncocytoma-like areas may occur in other renal tumors; correlate with the whole tumor.",
   "Raisinoid nuclei and perinuclear halos favor chromophobe RCC; CK7 should be negative or limited to single cells."
  ]
 },
 {
  "id": "otheronc",
  "organ": "rcc",
  "name": "Other oncocytic tumors of the kidney",
  "group": "Oncocytic/chromophobe",
  "tag": "Low-grade, indolent group",
  "site": "Kidney.",
  "figs": [],
  "clinical": [
   "A heterogeneous group of oncocytic renal neoplasms that cannot be assigned to classic oncocytoma or chromophobe RCC on morphology alone."
  ],
  "gross": [
   "Typically small, well circumscribed, gray-tan to brown, solid; solitary, multifocal, or bilateral."
  ],
  "criteria": [
   "Use only after considering oncocytoma, ChRCC, hybrid oncocytic/chromophobe tumor, and molecularly defined oncocytic RCC entities."
  ],
  "histology": [
   "Variable oncocytic cytology and architecture; some show hybrid or overlapping features.",
   "Heterogeneous group with eosinophilic or oncocytic cytoplasm and features intermediate between oncocytoma and chromophobe RCC.",
   "Includes emerging low-grade subtypes (for example, eosinophilic vacuolated tumor and low-grade oncocytic tumor) and hybrid oncocytic tumors of Birt–Hogg–Dubé syndrome (multifocal, bilateral, often with a checkerboard mosaic of clear and eosinophilic cells)."
  ],
  "ihc": [
   "A panel including CK7, KIT, S100A1, PAX8, SDHB, FH/2SC, and cathepsin K may be appropriate, guided by morphology."
  ],
  "molecular": [
   "Molecular findings are entity-dependent; this is a heterogeneous group without one defining alteration.",
   "Some entities carry mTOR pathway mutations (TSC1, TSC2, MTOR) or FLCN mutations (hybrid tumors in Birt–Hogg–Dubé syndrome)."
  ],
  "reporting": [
   "Staged with UICC/AJCC systems; adverse behavior is exceptional in this group.",
   "Important to separate from high-grade unclassified oncocytic RCC, which behaves aggressively."
  ],
  "differential": [
   [
    "Oncocytoma",
    "Usually scattered CK7-positive cells and diffuse KIT."
   ],
   [
    "Chromophobe RCC",
    "Usually broad CK7 and characteristic cytologic features."
   ],
   [
    "SDH-deficient RCC",
    "Loss of SDHB is diagnostic in the appropriate setting."
   ],
   [
    "ESC-RCC",
    "CK20 and cathepsin K expression with solid/cystic morphology may support ESC-RCC."
   ]
  ],
  "pitfalls": [
   "Avoid using a generic oncocytic category before excluding molecularly defined tumors."
  ]
 },
 {
  "id": "chrcc",
  "organ": "rcc",
  "name": "Chromophobe renal cell carcinoma (ChRCC)",
  "group": "Oncocytic/chromophobe",
  "tag": "Favorable; not graded by ISUP",
  "site": "Renal cortex.",
  "figs": [
   "chromophobe"
  ],
  "clinical": [
   "Usually adults, commonly in the sixth decade.",
   "Often an incidental renal mass; may be large at presentation.",
   "5–7% of RCC; median age 59 years; some are associated with Birt–Hogg–Dubé syndrome (FLCN germline mutation).",
   "Birt–Hogg–Dubé syndrome: fibrofolliculomas, bilateral multifocal renal tumors, and lung cysts with spontaneous pneumothorax."
  ],
  "gross": [
   "Often large (mean 8 cm), circumscribed, unencapsulated; gray or light-tan, with brown color correlating with eosinophilic cells.",
   "Central scar in 15%; hemorrhage or necrosis in 25%."
  ],
  "criteria": [
   "Solid sheets, nests, or trabeculae of pale or eosinophilic cells.",
   "Distinct cell borders, perinuclear halos, and irregular wrinkled nuclei.",
   "A characteristic chromosomal-loss profile supports the diagnosis."
  ],
  "histology": [
   "Classic cells have pale reticulated cytoplasm and sharply defined borders.",
   "The eosinophilic cell population has abundant granular eosinophilic cytoplasm.",
   "Perinuclear halos and raisinoid nuclear contours are characteristic.",
   "Sarcomatoid transformation may occur.",
   "Solid sheets separated by hyalinized vascular septa; nested, trabecular, alveolar, microcystic, or occasionally papillary patterns; patchy or absent pseudocapsule entraps benign tubules.",
   "Pale cells with prominent plant cell–like membranes, finely reticulated cytoplasm, and perinuclear halos; eosinophilic granular cells are mixed in randomly.",
   "Raisinoid (wrinkled) hyperchromatic nuclei and binucleation are characteristic."
  ],
  "ihc": [
   "KIT (CD117): typically positive.",
   "CK7: usually diffuse or broad, although distribution can vary.",
   "CAIX: generally negative.",
   "CD10: usually negative or limited."
  ],
  "molecular": [
   "Multiple chromosome losses are characteristic.",
   "TP53 and PTEN alterations occur in subsets.",
   "WHO/ISUP grading is not applicable to ChRCC.",
   "Typical monosomy of multiple chromosomes can be shown by FISH."
  ],
  "reporting": [
   "5-year survival 78–100%; independent predictors are stage, sarcomatoid change (2–8%), and tumor necrosis.",
   "WHO/ISUP grading is not applicable; several grading proposals exist but none is recommended."
  ],
  "differential": [
   [
    "Renal oncocytoma",
    "Oncocytoma typically has diffuse KIT and absent or scattered CK7; ChRCC usually shows broader CK7 and perinuclear halos."
   ],
   [
    "Eosinophilic solid and cystic RCC",
    "Often CK20-positive and KIT-negative; molecularly associated with TSC pathway alterations."
   ],
   [
    "SDH-deficient RCC",
    "Loss of SDHB is defining; often KIT-negative."
   ],
   [
    "Eosinophilic papillary RCC",
    "AMACR and CK7 profile plus papillary architecture favor papillary RCC."
   ]
  ],
  "pitfalls": [
   "Oncocytoma-like areas may occur; a limited core biopsy may not permit a definitive distinction."
  ]
 },
 {
  "id": "cdc",
  "organ": "rcc",
  "name": "Collecting duct carcinoma (CDC)",
  "group": "Collecting duct",
  "tag": "Diagnosis of exclusion; aggressive",
  "site": "Renal medulla.",
  "figs": [
   "cdc-gross",
   "utuc-ihc"
  ],
  "clinical": [
   "Rare, aggressive carcinoma, usually in adults.",
   "Often presents at an advanced stage with hematuria, flank pain, or a renal mass.",
   "Less than 1% of renal malignancies; age 13–87 years; M:F 2:1.",
   "Clinical distinction from upper tract urothelial carcinoma matters for treatment: nephroureterectomy with bladder cuff and cisplatin-based adjuvant therapy for urothelial carcinoma versus nephrectomy for RCC."
  ],
  "gross": [
   "Medullary-centered, gray-white, firm; irregular, poorly defined, multinodular contour extending into cortex and renal sinus.",
   "Hemorrhage and necrosis; satellite nodules common; mean size 7 cm."
  ],
  "criteria": [
   "Infiltrative high-grade carcinoma centered in the renal medulla.",
   "Irregular tubules, glands, or tubulopapillary structures in desmoplastic stroma.",
   "Exclude FH-deficient RCC, upper tract urothelial carcinoma, and metastasis.",
   "WHO5 requires exclusion of other RCC types, urothelial carcinoma with divergent differentiation, and metastasis from other organs."
  ],
  "histology": [
   "Angulated tubules and glands infiltrate a desmoplastic stroma.",
   "High-grade cytology and prominent nucleoli are common.",
   "Necrosis and sarcomatoid features may occur.",
   "Tubular and tubulopapillary growth with irregular infiltrating glands in a desmoplastic stroma; solid, trabecular, cord-like, microcystic, and infiltrative nodular papillary components may occur.",
   "Neutrophil-rich inflammatory reaction; dysplastic or atypical adjacent tubules may be present."
  ],
  "ihc": [
   "PAX8: typically positive.",
   "High- and low-molecular-weight cytokeratins (including 34βE12, CK7, CK19): commonly positive.",
   "SMARCB1/INI1: retained in conventional CDC.",
   "FH: retained; loss should prompt FH-deficient RCC.",
   "p63 and GATA3: useful in evaluating urothelial carcinoma."
  ],
  "molecular": [
   "No single defining molecular alteration is established.",
   "Molecular studies have identified FH and SMARCB1 alterations in tumors previously classified as CDC, emphasizing the need to exclude defined entities.",
   "Support comes from retained SMARCB1, FH, and SDHB expression and absence of copy-number changes characteristic of papillary RCC or MTSCC."
  ],
  "reporting": [
   "Highly aggressive; about two thirds of patients die within 2 years; limited response to chemotherapy and immunotherapy.",
   "About 40% have metastases at presentation; lymphovascular invasion and nodal disease are common at nephrectomy."
  ],
  "differential": [
   [
    "FH-deficient RCC",
    "FH loss and 2SC positivity support FH-deficient RCC; a substantial fraction of historical CDC diagnoses may be reclassified."
   ],
   [
    "Upper tract urothelial carcinoma",
    "GATA3/p63 positivity and associated urothelial in situ disease favor urothelial origin."
   ],
   [
    "Metastatic carcinoma",
    "PAX8 and clinical/radiologic correlation help establish renal origin."
   ],
   [
    "Mucinous tubular and spindle cell carcinoma",
    "Usually lower-grade, with mucinous stroma and spindle-cell areas."
   ]
  ],
  "pitfalls": [
   "Careful sampling of the renal pelvis and tumor is important.",
   "Use FH and 2SC when morphology or clinical context raises concern for FH-deficient RCC.",
   "Urothelial carcinoma of the renal pelvis can mimic CDC: p63 and GATA3 favor urothelial carcinoma, whereas PAX8 favors CDC. In one series, p63 and GATA3 were positive in 92% and 88% of upper tract urothelial carcinomas versus 11% and 6% of CDC, and PAX8 in 12% versus 100% (Figure 17 shows a urothelial mimic).",
   "High-grade tubular, infiltrative RCC with medullary involvement may be FH-deficient RCC or SMARCB1-deficient medullary carcinoma; exclude these by IHC before diagnosing CDC."
  ]
 },
 {
  "id": "mtscc",
  "organ": "rcc",
  "name": "Mucinous tubular and spindle cell carcinoma (MTSCC)",
  "group": "Other RCC",
  "tag": "Low-grade; female predominance",
  "site": "Usually renal cortex.",
  "figs": [],
  "clinical": [
   "Usually adults, with female predominance in many series.",
   "Often presents as a localized renal mass.",
   "Less than 1% of renal neoplasms; female predominance (about 3–4:1); median age sixth decade."
  ],
  "gross": [
   "Mostly well-circumscribed solid gray-white, tan, or yellow tumors."
  ],
  "criteria": [
   "Tightly packed elongated tubules and spindle-cell areas.",
   "Mucinous/myxoid stroma is a key feature.",
   "Foamy macrophages may be present."
  ],
  "histology": [
   "Tubules are lined by bland cuboidal cells.",
   "Spindle-cell fascicles merge with tubular areas.",
   "Mucinous stroma separates tumor structures.",
   "High-grade transformation may occur and alters the differential diagnosis.",
   "Tightly packed elongated anastomosing tubules lined by low-grade cuboidal cells merging with bland spindle cells in myxoid stroma containing basophilic mucin; ratios vary (spindle-dominant, epithelial-dominant, mucin-poor).",
   "Tufting, small papillae, and foamy macrophages may mimic papillary RCC."
  ],
  "ihc": [
   "PAX8: positive.",
   "CK7: commonly positive.",
   "AMACR: commonly positive.",
   "CD10: variable; interpret as part of a panel."
  ],
  "molecular": [
   "No single defining molecular alteration is established.",
   "Multiple chromosomal losses by copy-number analysis; VSTM2A RNA in situ hybridization is an emerging marker."
  ],
  "reporting": [
   "Usually indolent; high-grade transformation (high-grade nuclei, necrosis, increased mitoses, vascular invasion, infiltrative growth) is associated with metastasis and death.",
   "Rare classic-appearing tumors can also metastasize; staged with UICC/AJCC."
  ],
  "differential": [
   [
    "Papillary RCC",
    "Papillary RCC has true fibrovascular papillae and often foamy macrophages; MTSCC shows elongated tubules/spindled areas in mucinous stroma."
   ],
   [
    "Collecting duct carcinoma",
    "CDC is high-grade and infiltrative with desmoplasia."
   ],
   [
    "FH-deficient RCC",
    "Exclude in high-grade or atypical cases using FH and 2SC."
   ]
  ],
  "pitfalls": [
   "High-grade transformation may obscure the characteristic low-grade component."
  ]
 },
 {
  "id": "tcrcc",
  "organ": "rcc",
  "name": "Tubulocystic renal cell carcinoma",
  "group": "Other RCC",
  "tag": "Usually indolent",
  "site": "Renal cortex.",
  "figs": [],
  "clinical": [
   "Usually adults, with male predominance.",
   "Often presents as a small, well-circumscribed renal mass.",
   "Less than 1% of renal tumors; male predominance; median age about 58 years; left-sided predominance."
  ],
  "gross": [
   "Well circumscribed, spongy or bubble-wrap appearance; small white cysts with clear fluid; median 9 cm; no hemorrhage or necrosis."
  ],
  "criteria": [
   "Tubules and cysts of variable size with a hobnail lining.",
   "Eosinophilic cells with prominent nucleoli.",
   "Exclude FH-deficient RCC, which may show overlapping tubulocystic morphology."
  ],
  "histology": [
   "Tubules and cysts are separated by fibrous septa.",
   "Tumor cells have abundant eosinophilic cytoplasm and apical protrusions.",
   "Nucleoli are often prominent.",
   "High-grade areas may be present.",
   "Small to intermediate tubules admixed with larger cysts lined by one layer of flattened, cuboidal, or hobnail cells with large nucleoli and eosinophilic cytoplasm in a fibrotic stroma.",
   "Other tumors can show tubulocystic areas; low-grade FH-deficient tumors must be excluded by IHC."
  ],
  "ihc": [
   "PAX8: positive.",
   "AMACR: commonly positive.",
   "CK7: variable, often limited.",
   "CD10: commonly positive."
  ],
  "molecular": [],
  "reporting": [
   "Pure tubulocystic RCC is usually indolent with rare metastasis; staged using UICC criteria for CCRCC.",
   "Cases with prominent papillary, poorly differentiated, or sarcomatoid components are probably unrelated to true tubulocystic RCC. Histologic grading is not necessary (nucleoli are always large)."
  ],
  "differential": [
   [
    "FH-deficient RCC",
    "May show tubulocystic architecture but has heterogeneous patterns and high-grade cytology; assess FH and 2SC."
   ],
   [
    "Collecting duct carcinoma",
    "Typically infiltrative, medullary, and desmoplastic."
   ],
   [
    "MTSCC",
    "MTSCC has spindle-cell areas and mucinous stroma."
   ]
  ],
  "pitfalls": [
   "Tubulocystic architecture is not specific; actively exclude FH-deficient RCC."
  ]
 },
 {
  "id": "acdrcc",
  "organ": "rcc",
  "name": "Acquired cystic disease-associated RCC (ACD-RCC)",
  "group": "Other RCC",
  "tag": "End-stage kidney disease setting",
  "site": "Kidneys with end-stage renal disease and acquired cystic disease.",
  "figs": [],
  "clinical": [
   "Occurs in patients with long-standing end-stage renal disease, often on dialysis.",
   "Usually arises in a background of acquired renal cysts.",
   "May be multifocal or bilateral.",
   "Occurs only in acquired cystic disease, usually after long-term dialysis; strong male predominance; risk more than 100 times that of the general population."
  ],
  "gross": [
   "Arises in acquired cysts as an intracystic mass or separate nodule; brown to yellow-tan; may be multiple and bilateral."
  ],
  "criteria": [
   "Renal carcinoma arising in acquired cystic disease/end-stage renal disease.",
   "Tubular, papillary, tubulocystic, microcystic, or solid patterns.",
   "Eosinophilic cells with prominent nucleoli and characteristic cribriform/sieve-like spaces may be seen."
  ],
  "histology": [
   "Mixed tubular, papillary, microcystic, and solid patterns are common.",
   "Eosinophilic tumor cells may contain intracytoplasmic lumina.",
   "Cribriform spaces and calcium oxalate crystals may be present.",
   "Variable architecture (tubular, papillary, microcystic, solid) with eosinophilic cells, prominent nucleoli, and characteristic intracytoplasmic or intercytoplasmic lumina producing a sieve-like (cribriform) appearance; oxalate crystals are common."
  ],
  "ihc": [
   "PAX8: supports renal epithelial differentiation.",
   "AMACR: commonly positive.",
   "CK7: variable; often limited.",
   "CD10: may be positive.",
   "Use a panel because no single stain is defining."
  ],
  "molecular": [
   "No defining molecular alteration is established.",
   "No defining alteration; recurrent KMT2C or TSC2 mutations reported."
  ],
  "reporting": [
   "Most are indolent, but aggressive behavior with recurrence or distant metastasis is documented, including rhabdoid and sarcomatoid features."
  ],
  "differential": [
   [
    "Papillary RCC",
    "Clinical background of end-stage renal disease and characteristic crystals/cribriform spaces support ACD-RCC."
   ],
   [
    "Eosinophilic solid and cystic RCC",
    "ESC-RCC typically shows CK20 and cathepsin K expression and TSC pathway alterations."
   ],
   [
    "ChRCC",
    "KIT and CK7 pattern plus morphology help distinguish."
   ]
  ],
  "pitfalls": [
   "Do not assume every RCC in end-stage renal disease is ACD-RCC; other RCC subtypes also occur."
  ]
 },
 {
  "id": "escrcc",
  "organ": "rcc",
  "name": "Eosinophilic solid and cystic RCC (ESC-RCC)",
  "group": "Other RCC",
  "tag": "TSC-related; CK20 patchy",
  "site": "Renal cortex.",
  "figs": [],
  "clinical": [
   "Predominantly adults; female predominance is reported.",
   "Usually localized renal mass.",
   "Originally described in tuberous sclerosis; sporadic tumors predominantly occur in women."
  ],
  "gross": [
   "Well-circumscribed, tan, solid and cystic; most < 5 cm and pT1; multifocal in rare cases."
  ],
  "criteria": [
   "Solid and cystic architecture with eosinophilic cells.",
   "Characteristic cytoplasmic stippling and/or coarse granularity.",
   "CK20 and cathepsin K are commonly positive; CK7 and KIT are usually negative."
  ],
  "histology": [
   "Solid and cystic areas are present, often with papillary or tubular foci.",
   "Tumor cells have voluminous eosinophilic cytoplasm with coarse stippling.",
   "Binucleation and cytoplasmic vacuolization may occur.",
   "Psammoma bodies may be present.",
   "Solid and cystic growth; polygonal cells with voluminous eosinophilic cytoplasm and coarse basophilic stippling (aggregated rough endoplasmic reticulum); hobnail, often multinucleated cells line cysts; foamy histiocytes, lymphocytes, and psammoma bodies are common."
  ],
  "ihc": [
   "PAX8: typically positive.",
   "CK20: patchy, sometimes extensive; may be negative in a minority.",
   "Cathepsin K: usually patchy positive.",
   "CK7: usually negative or only focal.",
   "KIT (CD117): usually negative.",
   "Melan-A: occasional positivity."
  ],
  "molecular": [
   "TSC1/TSC2 mutations or biallelic losses occur in a subset.",
   "MTOR pathway alterations are relevant in the broader group of eosinophilic oncocytic tumors.",
   "TSC1 or TSC2 alterations are typical; demonstration may help."
  ],
  "reporting": [
   "Most are cured by resection; rare nodal or hematogenous metastases. One patient with liver metastases had a complete response to mTOR inhibitors."
  ],
  "differential": [
   [
    "TFE3-rearranged or TFEB-altered RCC",
    "May express cathepsin K and melanocytic markers; confirm TFE3/TFEB rearrangement when suspected."
   ],
   [
    "ChRCC",
    "Can show binucleation and solid growth; ChRCC is typically KIT-positive and CK20-negative."
   ],
   [
    "FH-deficient RCC",
    "Assess FH and 2SC in high-grade or unusual eosinophilic tumors."
   ]
  ],
  "pitfalls": [
   "The CK20/cathepsin K profile is supportive, not individually diagnostic."
  ]
 },
 {
  "id": "rccnos",
  "organ": "rcc",
  "name": "Renal cell carcinoma, not otherwise specified (RCC-NOS)",
  "group": "Other RCC",
  "tag": "Exclusion category",
  "site": "Any renal location.",
  "figs": [],
  "clinical": [
   "Adults; presentation depends on stage and tumor burden.",
   "Use only after exclusion of recognized morphologic and molecularly defined entities."
  ],
  "gross": [
   "Typically large, high-grade, with local spread; purely sarcomatoid tumors are included in this group."
  ],
  "criteria": [
   "Malignant renal epithelial neoplasm that cannot be classified into a defined RCC entity after adequate sampling and ancillary workup.",
   "Document unusual morphology and relevant negative/positive ancillary findings.",
   "No defined diagnostic criteria; the tumor must not meet criteria for any other renal epithelial neoplasm or metastasis."
  ],
  "histology": [
   "Morphology is variable and may include oncocytic, eosinophilic, clear-cell, papillary, or high-grade patterns.",
   "Some tumors harbor TSC2 or MTOR alterations but remain morphologically heterogeneous.",
   "Exclude invasive urothelial carcinoma and metastasis first; extensive sampling is needed to exclude a recognized subtype in sarcomatoid tumors.",
   "Fewer tumors now remain unclassified (SDH-deficient RCC, ESC-RCC, and the other oncocytic tumors category were carved out)."
  ],
  "ihc": [
   "No defining IHC profile.",
   "Use a differential-directed panel including PAX8, CK7, CAIX, KIT, AMACR, FH/2SC, SDHB, and melanocytic markers as indicated."
  ],
  "molecular": [
   "TSC2-inactivating mutations and MTOR-activating mutations are reported in subsets of oncocytic/eosinophilic RCC-NOS.",
   "Molecular findings should be interpreted with morphology and IHC; do not force a defined entity from a single alteration."
  ],
  "reporting": [
   "Often aggressive (high grade and stage); prognosis follows stage, grade, and sarcomatoid component, as for other RCC."
  ],
  "differential": [
   [
    "Defined molecular RCC",
    "Perform targeted IHC and molecular testing for TFE3, TFEB, ALK, FH, SDH, SMARCB1, and ELOC-associated tumors as indicated."
   ],
   [
    "Metastatic carcinoma",
    "Correlate with clinical history and site-specific markers."
   ],
   [
    "Renal mesenchymal tumor",
    "Establish epithelial differentiation with morphology and keratin/PAX8 panel."
   ]
  ],
  "pitfalls": [
   "RCC-NOS is a diagnosis of exclusion, not a default label for an unusual tumor."
  ]
 },
 {
  "id": "tfe3",
  "organ": "rcc",
  "name": "TFE3-rearranged RCC",
  "group": "Molecularly defined",
  "tag": "Xp11 translocation RCC",
  "site": "Kidney.",
  "figs": [
   "mit"
  ],
  "clinical": [
   "Often affects children, adolescents, and young adults, but occurs across a broad age range.",
   "May present at advanced stage.",
   "About 40% of pediatric RCC and 1.6–4% of adult RCC (more adult cases overall because RCC is much more common in adults)."
  ],
  "gross": [
   "No distinctive gross appearance; occasional heavy calcification may mimic renal lithiasis on imaging."
  ],
  "criteria": [
   "RCC with compatible morphology and strong nuclear TFE3 expression or demonstrated TFE3 rearrangement/fusion.",
   "Molecular confirmation is preferred when IHC is equivocal or morphology is atypical."
  ],
  "histology": [
   "Papillary, nested, alveolar, or mixed architecture.",
   "Cells may have clear or eosinophilic cytoplasm.",
   "Psammoma bodies and hyalinized stroma may occur.",
   "Typical pattern: papillary architecture of epithelioid clear cells with abundant psammoma bodies; may mimic CCRCC, papillary RCC, clear cell papillary renal cell tumor, MCNLMP, oncocytoma, and epithelioid AML.",
   "Keratin and EMA are often underexpressed, PAX8 is consistently positive, and some tumors express melanocytic markers."
  ],
  "ihc": [
   "PAX8: consistently positive.",
   "TFE3: strong nuclear staining is supportive but fixation-sensitive.",
   "Cathepsin K: positive in approximately 60%.",
   "Melan-A/HMB45: occasional expression.",
   "Cytokeratins and EMA may be weak or underexpressed."
  ],
  "molecular": [
   "TFE3 gene fusion/rearrangement is defining.",
   "TFE3 break-apart FISH is useful; RNA sequencing can detect cryptic inversions/fusions missed by conventional FISH.",
   "Strong TFE3 IHC alone is not sufficient in problematic cases.",
   "Common fusion partners: PRCC, ASPSCR1, SFPQ, NONO, and others; fusions involve TFE3 at Xp11.23."
  ],
  "reporting": [
   "Staged as adult RCC. Survival is similar to CCRCC and worse than papillary RCC; distant metastasis and older age independently predict death.",
   "Pediatric patients have fewer genomic events and a better prognosis."
  ],
  "differential": [
   [
    "TFEB-rearranged RCC",
    "Use TFEB IHC and break-apart FISH; morphology may overlap."
   ],
   [
    "ESC-RCC",
    "Can express cathepsin K and melanocytic markers; ESC-RCC often CK20-positive and lacks TFE3 rearrangement."
   ],
   [
    "Papillary RCC",
    "AMACR/CK7 profile and absence of TFE3 rearrangement favor papillary RCC."
   ]
  ],
  "pitfalls": [
   "Paracentric inversions involving Xp11 may yield false-negative conventional break-apart FISH.",
   "TFE3 IHC can be falsely positive or negative; confirm by break-apart FISH or RNA sequencing, especially for cryptic inversions.",
   "TFE3-rearranged PEComa occurs in young patients with epithelioid clear cell morphology and no muscle markers or TSC alteration."
  ]
 },
 {
  "id": "tfeb",
  "organ": "rcc",
  "name": "TFEB-altered RCC",
  "group": "Molecularly defined",
  "tag": "t(6;11) or TFEB amplification",
  "site": "Kidney.",
  "figs": [],
  "clinical": [
   "Occurs across a broad age range, including children and adults.",
   "Clinical behavior varies with the underlying alteration and tumor features.",
   "About 100 reported cases; TFEB-rearranged tumors occur in younger patients (median about 31 years), TFEB-amplified tumors in older patients (median 65 years).",
   "See Figure 18 for the TFE3/TFEB morphologic comparison."
  ],
  "gross": [
   "No distinctive gross appearance."
  ],
  "criteria": [
   "RCC with TFEB rearrangement or amplification.",
   "TFEB nuclear IHC may support the diagnosis; establish the alteration molecularly."
  ],
  "histology": [
   "TFEB-rearranged tumors may show a biphasic pattern of large epithelioid cells and smaller cells clustered around basement membrane material.",
   "Nests and papillary or solid patterns may occur.",
   "TFEB-amplified tumors may be high grade and morphologically variable.",
   "Biphasic pattern: nests of larger epithelioid cells and small cells clustered around basement membrane material (hyaline globules); entrapped native tubules at the periphery.",
   "Melan-A, HMB45, and cathepsin K are typically positive; keratins and EMA are low."
  ],
  "ihc": [
   "TFEB: nuclear expression is highly specific for TFEB-rearranged RCC in the appropriate setting.",
   "PAX8: supports renal epithelial origin.",
   "Cathepsin K and melanocytic markers may be expressed, but are less consistent in TFEB-amplified tumors."
  ],
  "molecular": [
   "TFEB rearrangement or amplification defines this group.",
   "TFEB break-apart FISH is preferred over IHC alone in FFPE tissue.",
   "Distinguish rearranged from amplified tumors where possible.",
   "t(6;11) fuses TFEB with MALAT1 (Alpha); other fusion partners are rare."
  ],
  "reporting": [
   "TFEB-rearranged RCC is more indolent than TFE3-rearranged RCC (fewer than 10% die of disease; most present at pT1–pT2) but may metastasize as late as 20–30 years; necrosis correlates with aggressive behavior.",
   "TFEB-amplified RCC is more aggressive and often presents at advanced stage."
  ],
  "differential": [
   [
    "TFE3-rearranged RCC",
    "Both are MiT family tumors; distinguish with specific molecular testing."
   ],
   [
    "Epithelioid angiomyolipoma",
    "Use PAX8 and melanocytic markers with morphology; PEComa typically lacks PAX8."
   ],
   [
    "CCRCC/oncocytic tumors",
    "Use morphology, CAIX/CK7/KIT and molecular testing."
   ]
  ],
  "pitfalls": [
   "TFEB amplification and rearrangement are not interchangeable; document the specific alteration."
  ]
 },
 {
  "id": "eloc",
  "organ": "rcc",
  "name": "ELOC-mutated RCC",
  "group": "Molecularly defined",
  "tag": "Formerly TCEB1",
  "site": "Kidney.",
  "figs": [],
  "clinical": [
   "Usually adults; clinical features are not distinctive.",
   "May overlap with hereditary tuberous sclerosis-associated renal tumors.",
   "About 20 reported cases; more than 90% in men; median age 60 years."
  ],
  "gross": [
   "Small (pT1), well-delineated tumors."
  ],
  "criteria": [
   "Compatible renal epithelial neoplasm with ELOC (formerly TCEB1) mutation.",
   "A definitive diagnosis requires molecular analysis; morphology and IHC alone are insufficient."
  ],
  "histology": [
   "Often clear-cell morphology with prominent fibromuscular stroma.",
   "May overlap with clear cell RCC and clear cell papillary renal cell tumor.",
   "Some tumors resemble renal angiomyoadenomatous tumor-like or TSC-associated papillary-type RCC.",
   "Nodular architecture with thick fibromuscular bands; branching infolding tubules and papillae lined by cells with voluminous clear cytoplasm and prominent cell borders.",
   "CK7 patchy to diffuse, CAIX membranous, CD10 positive; 34βE12 usually negative or focal."
  ],
  "ihc": [
   "CK7 may be positive, particularly in fibromuscular-septal areas.",
   "CAIX and other clear-cell markers may overlap with CCRCC.",
   "No IHC profile is specific enough to establish ELOC mutation."
  ],
  "molecular": [
   "ELOC (formerly TCEB1) mutation is defining.",
   "Complex molecular analysis is required for a clear diagnosis.",
   "TSC1, TSC2, and MTOR alterations may coexist in related morphologic groups."
  ],
  "reporting": [
   "Mostly indolent; two patients with disseminated disease had high nuclear grade."
  ],
  "differential": [
   [
    "CCRCC",
    "VHL/3p status and characteristic diffuse CAIX help; ELOC-mutated RCC requires molecular demonstration."
   ],
   [
    "Clear cell papillary renal cell tumor",
    "Typically diffuse CK7 and cup-shaped CAIX; ELOC-mutated RCC requires molecular confirmation."
   ],
   [
    "TSC-associated RCC",
    "Morphologic overlap is substantial; molecular findings define the entity."
   ]
  ],
  "pitfalls": [
   "Do not diagnose ELOC-mutated RCC from morphology or CK7 alone.",
   "Distinguish from CCRCC: ELOC-mutated tumors are CK7 positive and lack VHL inactivation."
  ]
 },
 {
  "id": "fhrcc",
  "organ": "rcc",
  "name": "Fumarate hydratase-deficient RCC (FH-deficient RCC)",
  "group": "Molecularly defined",
  "tag": "Hereditary or sporadic; aggressive",
  "site": "Renal cortex.",
  "figs": [
   "fh-nucleoli",
   "fh-tubulocystic",
   "fh-ihc"
  ],
  "clinical": [
   "Often affects adults at a relatively young age.",
   "May be associated with hereditary leiomyomatosis and RCC syndrome.",
   "Can present with aggressive disease, including metastasis from a small primary tumor.",
   "M:F 1.9:1; about 15% of patients with HLRCC syndrome develop RCC (median age 44 years). Sporadic FH-deficient RCC also occurs.",
   "Recognition should prompt genetic counseling for the patient's family."
  ],
  "gross": [
   "Typically solitary; solid or solid and cystic."
  ],
  "criteria": [
   "Renal carcinoma with compatible morphology and FH deficiency.",
   "Loss of FH staining with retained internal control is highly specific but not fully sensitive.",
   "Aberrant 2SC staining is highly sensitive but less specific."
  ],
  "histology": [
   "Architecture is heterogeneous: papillary, tubulocystic, cribriform, solid, and infiltrative patterns may coexist.",
   "High-grade nuclei with prominent inclusion-like nucleoli are characteristic but not universal.",
   "Perinucleolar halos may be seen.",
   "Multiple admixed patterns: papillary (most common), solid, tubulocystic, cribriform/sieve-like, and cystic; at least focal eosinophilic macronucleoli are common (inclusion-like, with perinucleolar halos).",
   "Includes tumors formerly called unclassified high-grade RCC, type 2 papillary RCC, tubulocystic carcinoma with dedifferentiated foci, or collecting duct carcinoma.",
   "A low-grade oncocytic pattern with retained SDHB has also been described."
  ],
  "ihc": [
   "FH: loss of tumor-cell staining with positive internal control supports deficiency.",
   "2SC: aberrant positive staining is sensitive for fumarate accumulation.",
   "PAX8: supports renal epithelial origin.",
   "Use both FH and 2SC when suspicion remains despite retained FH."
  ],
  "molecular": [
   "Biallelic FH inactivation is defining.",
   "Germline FH pathogenic alterations underlie hereditary leiomyomatosis and RCC syndrome; consider genetic counseling/testing.",
   "Biallelic FH inactivation may be germline or somatic; genetic testing and counseling are strongly recommended."
  ],
  "reporting": [
   "Often aggressive (in one series, 39% died of disease and 26% progressed after a mean follow-up of 27 months), but some tumors with nuclear atypia behave favorably; histologic grading is not appropriate.",
   "For FH mutation carriers, surveillance includes annual abdominal MRI, wide excision, and consideration of retroperitoneal lymph node dissection for new tumors."
  ],
  "differential": [
   [
    "Collecting duct carcinoma",
    "FH/2SC profile and broader heterogeneous architecture help identify FH-deficient RCC."
   ],
   [
    "Papillary RCC",
    "FH-deficient RCC often has high-grade cytology and mixed patterns."
   ],
   [
    "Tubulocystic RCC",
    "Exclude FH deficiency in tubulocystic tumors, especially with high-grade features."
   ]
  ],
  "pitfalls": [
   "Retained FH IHC does not completely exclude FH-deficient RCC.",
   "2SC is sensitive but less specific; interpret with morphology and FH."
  ]
 },
 {
  "id": "sdhrcc",
  "organ": "rcc",
  "name": "Succinate dehydrogenase-deficient RCC (SDH-deficient RCC)",
  "group": "Molecularly defined",
  "tag": "Hereditary risk; check SDHB",
  "site": "Kidney.",
  "figs": [
   "sdh-hist",
   "sdh-vacuoles",
   "sdh-kit"
  ],
  "clinical": [
   "Often affects adults; may occur in younger patients.",
   "Can be associated with germline SDHx alterations and hereditary paraganglioma-pheochromocytoma syndromes.",
   "Less than 0.2% of RCC; median age 35 years (range 14–76); M:F 1.8:1; personal or family history of paraganglioma, pheochromocytoma, GIST, or pituitary adenoma is a clue."
  ],
  "gross": [
   "Well circumscribed, tan-brown to red; mostly solid, cystic change not uncommon; multifocal or bilateral in up to 30% at long-term follow-up."
  ],
  "criteria": [
   "Renal epithelial neoplasm with loss of SDHB expression.",
   "Internal non-neoplastic cells must show granular mitochondrial SDHB staining as a positive control.",
   "Consider genetic counseling and germline testing."
  ],
  "histology": [
   "Often shows bland eosinophilic cells with flocculent or vacuolated cytoplasm.",
   "Inclusion-like cytoplasmic vacuoles may be present.",
   "High-grade, papillary, solid, cribriform, or desmoplastic patterns can occur, particularly in SDHA-associated tumors.",
   "Sheets or compact nests of bland cells with pale, bubbly eosinophilic cytoplasm (not the fine granularity of oncocytoma), indistinct borders, microcysts, entrapped tubules, and flocculent cytoplasmic inclusions or vacuoles.",
   "KIT is negative and keratin expression is often weak or focal."
  ],
  "ihc": [
   "SDHB: complete loss of granular cytoplasmic/mitochondrial staining is required.",
   "SDHA: also lost in SDHA-mutated tumors; retained in SDHB/C/D-associated tumors.",
   "KIT: usually negative in tumor cells.",
   "CK7: frequently negative.",
   "FH: retained."
  ],
  "molecular": [
   "Biallelic inactivation of SDHA, SDHB, SDHC, or SDHD.",
   "Germline testing is indicated; large deletions should be considered.",
   "SDHA alterations may be incidental because penetrance is low; correlate with IHC and phenotype.",
   "Germline testing is indicated (SDHB most common, then SDHC, SDHA, SDHD); large deletions are not uncommon."
  ],
  "reporting": [
   "Most are low-grade with a favorable course (metastasis in about 11% on long-term follow-up); with coagulative necrosis or sarcomatoid transformation the metastatic risk is as high as 70%.",
   "Late recurrences up to 30 years have been reported. For germline cases, surveillance for paraganglioma, SDH-deficient GIST, and pituitary adenoma is indicated."
  ],
  "differential": [
   [
    "ChRCC/oncocytoma",
    "SDHB loss is defining; morphology alone may overlap."
   ],
   [
    "ESC-RCC",
    "ESC-RCC often expresses CK20/cathepsin K and may show TSC pathway alterations."
   ],
   [
    "Other eosinophilic RCC",
    "Use SDHB IHC in unusual eosinophilic tumors, especially in young patients."
   ]
  ],
  "pitfalls": [
   "Weak diffuse cytoplasmic SDHB staining without granular mitochondrial pattern should be interpreted as loss when internal controls are strong."
  ]
 },
 {
  "id": "alkrcc",
  "organ": "rcc",
  "name": "ALK-rearranged RCC",
  "group": "Molecularly defined",
  "tag": "ALK inhibitor target",
  "site": "Often renal medulla.",
  "figs": [],
  "clinical": [
   "Rare; reported across a range of ages.",
   "Clinical associations vary by fusion partner and patient background.",
   "About 50 reported cases; children and adults; VCL::ALK tumors occur in young patients with sickle cell trait."
  ],
  "gross": [
   "Mostly small, organ-confined (pT1), solid to solid-cystic, tan-gray; 3–7 cm."
  ],
  "criteria": [
   "RCC with ALK protein expression and demonstrated ALK rearrangement.",
   "Positive ALK IHC is a screening result; molecular confirmation is required."
  ],
  "histology": [
   "Morphology is variable and may include mucinous, signet-ring, papillary, or solid patterns.",
   "Some cases show medullary involvement.",
   "VCL::ALK tumors: well circumscribed, polygonal cells with abundant eosinophilic, often vacuolated cytoplasm; sickle-shaped erythrocytes.",
   "Other fusion partners (TPM3, EML4, STRN, HOOK1): heterogeneous; papillary or cribriform architecture and mucinous stroma."
  ],
  "ihc": [
   "ALK: tumor-cell expression is a useful screening marker.",
   "PAX8: supports renal epithelial origin.",
   "SMARCB1/INI1: retained.",
   "HMB45 and Melan-A: negative.",
   "TFE3 may show nonspecific staining with some automated protocols."
  ],
  "molecular": [
   "ALK rearrangement is required for definitive classification.",
   "Fusion partners are variable; use RNA sequencing or an appropriate rearrangement assay."
  ],
  "reporting": [
   "Limited follow-up: three deaths from disease and ten alive with disease among reported cases; dramatic responses to ALK inhibitors in three patients with metastatic disease."
  ],
  "differential": [
   [
    "SMARCB1-deficient renal medullary carcinoma",
    "INI1 loss and sickle cell trait favor renal medullary carcinoma; ALK-rearranged RCC retains INI1."
   ],
   [
    "Metastatic ALK-positive carcinoma",
    "Establish renal epithelial origin with PAX8 and clinical correlation."
   ],
   [
    "Other molecular RCC",
    "Use targeted fusion testing."
   ]
  ],
  "pitfalls": [
   "Do not diagnose ALK-rearranged RCC on ALK IHC alone."
  ]
 },
 {
  "id": "rmc",
  "organ": "rcc",
  "name": "SMARCB1-deficient renal medullary carcinoma",
  "group": "Molecularly defined",
  "tag": "Sickle hemoglobinopathy; poor prognosis",
  "site": "Renal medulla.",
  "figs": [
   "rmc-patterns"
  ],
  "clinical": [
   "Typically affects adolescents and young adults.",
   "Strong association with sickle cell trait or other sickling hemoglobinopathies.",
   "Usually aggressive and advanced at presentation.",
   "Age from childhood to the seventh decade; male predominance (2:1); most reported cases in patients of African ancestry with sickle cell trait or other hemoglobinopathy.",
   "Nearly all patients are symptomatic (hematuria, flank pain)."
  ],
  "gross": [
   "Large (4–12 cm), poorly circumscribed, tan or gray-white, often necrotic; smaller tumors are centered in the medulla."
  ],
  "criteria": [
   "High-grade renal medullary carcinoma in the appropriate clinical setting.",
   "Loss of SMARCB1/INI1 expression in tumor cells with retained internal controls.",
   "PAX8 and broad-spectrum cytokeratin positivity support renal epithelial origin.",
   "WHO5 subtypes: SMARCB1-deficient medullary-like RCC, SMARCB1-deficient undifferentiated RCC NOS, and SMARCB1-deficient dedifferentiated RCC of other subtypes."
  ],
  "histology": [
   "High-grade infiltrative carcinoma with reticular, cribriform, tubular, or solid patterns.",
   "Prominent inflammation and desmoplastic stroma may be present.",
   "Rhabdoid or sarcomatoid features may occur.",
   "Infiltrating cords, nests, microcysts, sheets, and tubules (growth patterns include tubular, papillary, cribriform/adenoid cystic–like, reticular/yolk sac–like, and solid); myxoid desmoplastic stroma with chronic inflammation; rhabdoid cells possible.",
   "Sickle-shaped erythrocytes are frequent in vessels and non-tumoral parenchyma."
  ],
  "ihc": [
   "SMARCB1/INI1: complete loss in tumor cells.",
   "PAX8: typically diffuse positive.",
   "Broad-spectrum cytokeratin and EMA: typically positive.",
   "Vimentin: commonly positive.",
   "OCT3/4: strongly positive in approximately half of cases.",
   "GATA3: positivity favors urothelial carcinoma in the differential."
  ],
  "molecular": [
   "SMARCB1 inactivation/deficiency is the defining molecular-pathologic event.",
   "Loss of INI1 IHC is the key surrogate; secondary SMARCB1 loss in another RCC subtype should not be relabeled as renal medullary carcinoma.",
   "SMARCB1 inactivation (22q11.23) by translocation or deletion; hemoglobin electrophoresis or HPLC can reveal sickle trait."
  ],
  "reporting": [
   "Poor prognosis: more than 90% present with metastases (lymph nodes, lung, liver); median survival about 8 months; preoperative chemotherapy shows little benefit."
  ],
  "differential": [
   [
    "Collecting duct carcinoma",
    "Usually retains INI1; CDC is a diagnosis of exclusion."
   ],
   [
    "Upper tract urothelial carcinoma",
    "GATA3 and p63 positivity or associated in situ disease favor urothelial origin."
   ],
   [
    "FH-deficient RCC with secondary INI1 loss",
    "Classify by the primary FH-deficient entity when FH loss/2SC supports it."
   ],
   [
    "Metastatic germ cell tumor",
    "OCT3/4 may be positive; PAX8, keratins, clinical setting, and germ-cell markers help distinguish."
   ]
  ],
  "pitfalls": [
   "Clinical history of sickle cell trait/hemoglobinopathy is essential.",
   "OCT3/4 positivity can mimic germ cell tumor."
  ]
 },
 {
  "id": "ma",
  "organ": "other",
  "name": "Metanephric adenoma",
  "group": "Metanephric",
  "tag": "Benign; BRAF V600E",
  "site": "Kidney; usually unicentric.",
  "figs": [],
  "clinical": [
   "Benign epithelial neoplasm; broad age range, including children and adults; may be sizeable.",
   "About 50% are incidental; about 10% have polycythemia from erythropoietin production; female predominance (about 2:1); most in fifth or sixth decade."
  ],
  "gross": [
   "Unicentric, solid, tan to gray, mean 5–6 cm; may be soft or firm; cysts, hemorrhage, necrosis in larger tumors."
  ],
  "criteria": [
   "Highly cellular proliferation of small, uniform, embryonic-appearing cells in tightly packed acini/tubules.",
   "WT1 and CD57 expression support the diagnosis; BRAF V600E is frequent."
  ],
  "histology": [
   "Small uniform cells with scant cytoplasm and inconspicuous nucleoli.",
   "Acinar, tubular, glomeruloid, and papillary patterns may occur; psammoma bodies can be present.",
   "Small crowded acini of primitive blue cells with nuclei only slightly larger than lymphocytes, in a hyalinized edematous stroma; fingerprint-like branching tubules, abundant psammoma bodies, and no or rare mitoses."
  ],
  "ihc": [
   "WT1 diffuse nuclear+; CD57 cytoplasmic/membranous+.",
   "CK7 patchy or negative; EMA and AMACR typically negative.",
   "BRAF VE1 may be positive in many, but not all, cases."
  ],
  "molecular": [
   "BRAF V600E mutations are common and diagnostically supportive.",
   "BRAF p.V600E in about 90%; rare KANK1::NTRK3 fusion in BRAF-negative cases."
  ],
  "reporting": [
   "Benign; staging not relevant. May rarely coexist with nephroblastoma or papillary RCC."
  ],
  "differential": [
   [
    "Papillary RCC",
    "Papillary RCC is usually AMACR+/EMA+ and lacks the typical diffuse WT1/CD57 combination."
   ],
   [
    "Nephroblastoma",
    "Correlate with age, architecture, blastemal/epithelial/stromal components, and WT1 pattern."
   ]
  ],
  "pitfalls": [
   "BRAF VE1 negativity does not exclude metanephric adenoma."
  ]
 },
 {
  "id": "maf",
  "organ": "other",
  "name": "Metanephric adenofibroma",
  "group": "Metanephric",
  "tag": "Biphasic; child/young adult",
  "site": "Kidney; often solitary and partly cystic.",
  "figs": [],
  "clinical": [
   "Rare biphasic renal neoplasm; may present with hematuria.",
   "Fewer than 30 cases; age 13 months to 36 years (median about 7 years); polycythemia or hematuria."
  ],
  "gross": [
   "Solitary, tan, partly cystic with indistinct borders; mean 4 cm; often centered in the renal pelvis (hematuria)."
  ],
  "criteria": [
   "Biphasic lesion combining metanephric adenoma-like epithelium and metanephric stromal tumor-like stroma."
  ],
  "histology": [
   "Small uniform metanephric-type epithelial tubules/acini embedded in spindle-cell stroma.",
   "The stromal component resembles metanephric stromal tumor.",
   "Variable mixtures of metanephric adenoma-type epithelium and spindle cell stroma that entraps tubules and glomeruli with an irregular border; stroma often CD34 positive."
  ],
  "ihc": [
   "Epithelial component: WT1 and CD57 may label as in metanephric adenoma.",
   "Stromal component: CD34 commonly positive; interpret component by component."
  ],
  "molecular": [
   "BRAF p.V600E in all tested cases."
  ],
  "reporting": [
   "Benign when uncomplicated; composite tumors with nephroblastoma or papillary RCC components have mostly been cured by surgery (low stage)."
  ],
  "differential": [
   [
    "Metanephric adenoma",
    "Lacks the substantial characteristic stromal component."
   ],
   [
    "Metanephric stromal tumor",
    "Lacks the metanephric adenoma-like epithelial component."
   ]
  ],
  "pitfalls": [
   "Recognize both components; limited sampling may capture only one."
  ]
 },
 {
  "id": "mst",
  "organ": "other",
  "name": "Metanephric stromal tumor",
  "group": "Metanephric",
  "tag": "Infant stromal tumor",
  "site": "Typically renal medulla; may be lobulated and cystic.",
  "figs": [],
  "clinical": [
   "Benign stromal neoplasm; most often pediatric but may occur across age groups.",
   "Rare renin-mediated hypertension may occur due to juxtaglomerular cell hyperplasia.",
   "Mean age 24 months; about one tenth as common as congenital mesoblastic nephroma; occasional hypertension or hemorrhage from vasculopathy."
  ],
  "gross": [
   "Tan, lobulated fibrous medullary mass; mean 5 cm; about half are cystic and one sixth multifocal."
  ],
  "criteria": [
   "Spindle-cell stromal neoplasm with characteristic concentric onion-skin cuffs around entrapped tubules and vessels.",
   "Angiodysplasia of entrapped arterioles is a helpful feature."
  ],
  "histology": [
   "Moderately cellular spindle-to-stellate cells with thin hyperchromatic nuclei in myxoid background.",
   "Entrapped tubules and vessels surrounded by concentric rings/collarettes.",
   "Heterologous glial or cartilaginous differentiation may occur.",
   "Subtly infiltrative spindle to stellate cells forming onion-skin collarettes around entrapped tubules and vessels in a myxoid background; angiodysplasia of arterioles; juxtaglomerular hyperplasia in a quarter; heterologous glial or cartilaginous elements in about a fifth."
  ],
  "ihc": [
   "CD34 typically positive; cytokeratins and desmin generally negative.",
   "GFAP and S100 may label heterologous glial elements."
  ],
  "molecular": [
   "BRAF p.V600E in most cases; absent in CCSK, congenital mesoblastic nephroma, and ossifying renal tumor of infancy; no ETV6::NTRK3 fusion."
  ],
  "reporting": [
   "Benign; rare patients have hemorrhage from extrarenal angiodysplasia."
  ],
  "differential": [
   [
    "Congenital mesoblastic nephroma",
    "CMN is an infantile renal sinus fibroblastic neoplasm with distinct molecular subsets."
   ],
   [
    "Metanephric adenofibroma",
    "Contains metanephric adenoma-like epithelial component."
   ]
  ],
  "pitfalls": [
   "Vascular invasion is absent in the described entity; evaluate unusual vascular involvement carefully."
  ]
 },
 {
  "id": "mest",
  "organ": "other",
  "name": "Mixed epithelial and stromal tumor of the kidney",
  "group": "Mixed epithelial-stromal",
  "tag": "Middle-aged women",
  "site": "Usually renal parenchyma; often well-circumscribed and partly cystic.",
  "figs": [],
  "clinical": [
   "Typically adults, with a strong female predominance; may be associated with estrogen exposure.",
   "Female:male about 7:1; history of hormone therapy in men; cystic nephroma is often Bosniak III; up to 70% of MESTs have a solid enhancing component."
  ],
  "gross": [
   "Well-demarcated, usually unencapsulated; cystic nephroma is entirely cystic; MEST is solid-cystic or solid with firm white solid areas."
  ],
  "criteria": [
   "Biphasic neoplasm with epithelial cysts/tubules and ovarian-type spindle-cell stroma."
  ],
  "histology": [
   "Cystic spaces and tubules lined by cuboidal/columnar epithelium.",
   "Stroma ranges from cellular spindle-cell areas to hyalinized or smooth-muscle-rich zones; ovarian-type morphology may be conspicuous.",
   "Adult cystic nephroma is regarded as a subtype of the MEST family (entirely cystic); the stroma often resembles ovarian stroma (ER/PR positive, inhibin often positive), with calcification and ropy collagen.",
   "MEST: variable epithelial elements (cysts, tubules, urothelium-like) in a cellular spindle stroma; cathepsin K negative."
  ],
  "ihc": [
   "Epithelial component expresses keratins and PAX8.",
   "Stromal component may express ER, PR, SMA, and desmin."
  ],
  "molecular": [
   "Molecular testing rarely needed; absence of DICER1 mutation supports MEST over pediatric cystic nephroma; absence of SS18 rearrangement helps exclude synovial sarcoma."
  ],
  "reporting": [
   "Typical tumors are benign; rare malignant transformation (usually sarcomatous) is aggressive."
  ],
  "differential": [
   [
    "Cystic nephroma",
    "Cystic nephroma has less prominent ovarian-type stroma and lacks the characteristic mixed pattern."
   ],
   [
    "Adult cystic nephroma / mixed epithelial-stromal spectrum",
    "Consider the morphologic continuum described in the WHO classification."
   ]
  ],
  "pitfalls": [
   "Sample solid and cystic areas to assess both epithelial and stromal components."
  ]
 },
 {
  "id": "aml",
  "organ": "other",
  "name": "Classic angiomyolipoma / PEComa of the kidney",
  "group": "Mesenchymal",
  "tag": "Benign; TSC-associated",
  "site": "Usually renal cortex or medulla; may be multifocal or bilateral in tuberous sclerosis complex.",
  "figs": [],
  "clinical": [
   "Usually benign; sporadic tumors more often occur in women, while syndromic tumors may be multiple and bilateral.",
   "About 1% of resected renal tumors; fat usually allows imaging diagnosis, but muscle-predominant or cystic tumors can mimic RCC.",
   "Subtypes: oncocytic angiomyolipoma and angiomyolipoma with epithelial cysts."
  ],
  "gross": [
   "Solid, well demarcated, unencapsulated; yellow (fat-rich) to white or whorled (muscle-rich); occasionally cystic."
  ],
  "criteria": [
   "Variable admixture of mature adipose tissue, thick-walled vessels, and smooth-muscle cells (classic triphasic pattern).",
   "Melanocytic markers (HMB45, melan-A) are positive (cathepsin K is often positive); epithelial markers are negative."
  ],
  "histology": [
   "Mature adipose tissue, dysmorphic thick-walled vessels, and perivascular smooth-muscle cells in variable proportions.",
   "Spindle or epithelioid morphology; adipose-poor forms may mimic RCC.",
   "Triphasic mixture of mature adipose tissue, thick-walled vessels, and smooth muscle with radial (sunburst) arrangement around vessels; subcapsular lesions may be pure smooth muscle (capsuloma)."
  ],
  "ihc": [
   "HMB45, Melan-A, MITF, and cathepsin K commonly positive.",
   "SMA and calponin support smooth-muscle differentiation; epithelial markers and PAX8 are negative."
  ],
  "molecular": [
   "TSC1/TSC2 pathway alterations are associated with angiomyolipoma; mTOR pathway is relevant."
  ],
  "reporting": [
   "Benign; retroperitoneal hemorrhage and renal failure in tuberous sclerosis are the main complications. Venous invasion or regional node involvement represents multifocal growth, not malignancy."
  ],
  "differential": [
   [
    "RCC",
    "PAX8 and epithelial markers support RCC; melanocytic markers support PEComa."
   ],
   [
    "Liposarcoma",
    "Evaluate atypical stromal cells and MDM2 when morphology/site raises concern."
   ]
  ],
  "pitfalls": [
   "Fat-poor angiomyolipoma may be radiologically and histologically mistaken for RCC."
  ]
 },
 {
  "id": "eaml",
  "organ": "other",
  "name": "Epithelioid angiomyolipoma / epithelioid PEComa of the kidney",
  "group": "Mesenchymal",
  "tag": "Potentially malignant PEComa",
  "site": "Kidney; may arise in association with tuberous sclerosis complex.",
  "figs": [],
  "clinical": [
   "Potentially malignant PEComa; behavior relates to tumor size, necrosis, mitotic activity, atypia, and invasion.",
   "Mean age 50 years; no sex predilection; about 4.6% of resected angiomyolipomas; imaging resembles RCC."
  ],
  "gross": [
   "Large, infiltrative, heterogeneous, gray-tan to brown, with hemorrhage and necrosis; renal vein or caval extension may occur."
  ],
  "criteria": [
   "Predominantly epithelioid perivascular cells with melanocytic and smooth-muscle differentiation."
  ],
  "histology": [
   "Sheets and nests of epithelioid cells with abundant eosinophilic or clear cytoplasm, often around vessels.",
   "Marked atypia, mitoses, necrosis, and infiltrative growth should be documented.",
   "Carcinoma-like nests of large eosinophilic ganglion-like cells with prominent nucleoli, or diffuse epithelioid and plump spindle cells; WHO5 requires ≥ 80% epithelioid cells."
  ],
  "ihc": [
   "HMB45 and Melan-A commonly positive; cathepsin K often positive.",
   "SMA may be positive; PAX8 and epithelial markers are typically negative."
  ],
  "molecular": [
   "TSC1/TSC2 pathway alterations are common in PEComa family tumors.",
   "Rare TFE3 rearrangement (usually SFPQ); most TFE3-immunopositive EAMLs are not rearranged."
  ],
  "reporting": [
   "Can be malignant (reported rates 5–66%, depending on case selection). Features associated with adverse outcome include ≥ 70% atypical epithelioid cells, ≥ 1 mitosis/mm², atypical mitoses, and necrosis; tuberous sclerosis and concurrent angiomyolipoma are also relevant."
  ],
  "differential": [
   [
    "RCC with clear/eosinophilic cytoplasm",
    "PAX8/keratin positivity favors RCC; melanocytic markers favor PEComa."
   ],
   [
    "Melanoma",
    "Use morphology and broad melanocytic panel; renal PEComa shows myoid differentiation."
   ]
  ],
  "pitfalls": [
   "Do not assume benign behavior based solely on the presence of angiomyolipoma-like morphology."
  ]
 },
 {
  "id": "hemang",
  "organ": "other",
  "name": "Renal hemangioblastoma",
  "group": "Mesenchymal",
  "tag": "Rare; VHL-negative",
  "site": "Any renal location.",
  "figs": [],
  "clinical": [
   "Very rare; reported in adults, often incidentally; may cause hematuria or flank/back pain.",
   "Unlike CNS hemangioblastoma, renal cases are not associated with von Hippel–Lindau syndrome.",
   "Fewer than 15 cases; adults 29–71 years; sporadic and without VHL alteration."
  ],
  "gross": [
   "Encapsulated, red-brown, gray, or yellow, sometimes with hemorrhage."
  ],
  "criteria": [
   "Sheets of clear to slightly eosinophilic stromal cells associated with a network of arborizing thin-walled capillaries."
  ],
  "histology": [
   "Round-to-oval nuclei and clear/vacuolated cytoplasm; occasional eosinophilic globules.",
   "Low mitotic activity; diffuse atypia is not typical.",
   "Sheets of cells with clear to slightly eosinophilic, sometimes vacuolated cytoplasm and an arborizing capillary network; low mitotic activity."
  ],
  "ihc": [
   "PAX8, S100, α-inhibin, NSE, and vimentin may be positive.",
   "Keratin is usually negative; CAIX and partial CD10 may be positive."
  ],
  "molecular": [
   "No diagnostic molecular abnormality is established; VHL alterations are absent in the described tumors."
  ],
  "reporting": [
   "Mostly pT1 or pT2 without sinus, fat, or vein invasion; no reported recurrence or metastasis."
  ],
  "differential": [
   [
    "CCRCC",
    "CCRCC is usually keratin-positive and shows typical CAIX pattern; renal hemangioblastoma often expresses inhibin/S100."
   ],
   [
    "Metastatic CNS hemangioblastoma",
    "Correlate clinically; renal primary is not linked to VHL."
   ]
  ],
  "pitfalls": [
   "PAX8 positivity can misleadingly suggest RCC; interpret the full immunophenotype."
  ]
 },
 {
  "id": "jgct",
  "organ": "other",
  "name": "Juxtaglomerular cell tumor",
  "group": "Mesenchymal",
  "tag": "Renin-secreting tumor",
  "site": "Renal cortex, associated with juxtaglomerular apparatus.",
  "figs": [],
  "clinical": [
   "Rare renin-secreting tumor, often in adolescents or young adults; may cause hypertension and hypokalemia.",
   "Functioning and non-functioning forms are described.",
   "Severe hypertension, hyperaldosteronism, hypokalemia from renin secretion; young adults (second to fourth decade)."
  ],
  "gross": [
   "Small (mean 2.8 cm), cortical, well circumscribed, often encapsulated; yellow to gray-tan."
  ],
  "criteria": [
   "Well-circumscribed proliferation of bland polygonal or spindle cells with renin production in the appropriate clinical setting."
  ],
  "histology": [
   "Uniform cells in sheets, nests, or trabeculae with delicate vasculature; cytoplasmic granularity may be present.",
   "Monomorphic round to polygonal or spindle cells in sheets or lobules with a prominent vasculature; renin and CD34 positive; entrapped tubules and mast cells."
  ],
  "ihc": [
   "Renin, CD34, and vimentin may be positive; SMA may be variable."
  ],
  "molecular": [
   "No routine defining molecular alteration is established."
  ],
  "reporting": [
   "Mostly benign; large size, necrosis, and increased mitoses are atypical features that warrant follow-up; rare vascular invasion has been reported."
  ],
  "differential": [
   [
    "Glomus tumor",
    "Morphology and renin immunoreactivity support juxtaglomerular cell tumor."
   ],
   [
    "Other renal mesenchymal tumors",
    "Correlate with renin/hypertension and appropriate marker panel."
   ]
  ],
  "pitfalls": [
   "Clinical correlation with renin and blood pressure is important."
  ]
 },
 {
  "id": "rmict",
  "organ": "other",
  "name": "Renomedullary interstitial cell tumor",
  "group": "Mesenchymal",
  "tag": "Incidental medullary nodule",
  "site": "Renal medulla / papilla.",
  "figs": [],
  "clinical": [
   "Commonly incidental, small medullary lesion; usually clinically insignificant.",
   "Usually incidental in nephrectomy or autopsy specimens; rare symptomatic masses cause obstruction."
  ],
  "gross": [
   "Round to oval whitish medullary nodule, usually ≤ 6 mm."
  ],
  "criteria": [
   "Small, bland spindle-cell proliferation in renal medullary interstitium."
  ],
  "histology": [
   "Well-circumscribed or poorly defined hypocellular lesion of bland spindle cells in collagenous/myxoid stroma.",
   "Bland spindle to stellate cells in a collagenous or myxoid matrix with entrapped tubules; Congo red-negative rope-like collagen may be present."
  ],
  "ihc": [
   "Typically vimentin positive; other markers are not consistently diagnostic."
  ],
  "molecular": [
   "No diagnostic molecular alteration established."
  ],
  "reporting": [
   "Benign; no malignant behavior described."
  ],
  "differential": [
   [
    "Metanephric stromal tumor",
    "Metanephric stromal tumor has characteristic concentric cuffs around tubules/vessels and CD34 positivity."
   ],
   [
    "Leiomyoma",
    "Smooth-muscle morphology and marker profile support leiomyoma."
   ]
  ],
  "pitfalls": [
   "Usually a microscopic incidental lesion; avoid overcalling malignancy."
  ]
 },
 {
  "id": "gct",
  "organ": "other",
  "name": "Germ cell tumors of the kidney",
  "group": "Germ cell",
  "tag": "Mostly mature teratoma",
  "site": "Renal parenchyma; primary intrarenal location must be established.",
  "figs": [],
  "clinical": [
   "Usually prepubertal-type teratoma; yolk sac tumor or mixed teratoma–yolk sac tumor is exceptional.",
   "Fewer than 25 cases reported; ages 1 month to 65 years; may be congenital or arise in horseshoe kidneys."
  ],
  "gross": [
   "Teratomas are usually cystic and may contain hair, sebaceous material, cartilage, or bone; yolk sac tumors are solid, yellow, and hemorrhagic."
  ],
  "criteria": [
   "Germ cell tumor arising within renal parenchyma; exclude a metastatic or contiguous primary elsewhere.",
   "Renal epicenter, no other primary site, and a prepubertal-type germ cell pattern (usually teratoma); chromosome 12p abnormalities are absent."
  ],
  "histology": [
   "Teratoma shows mature or immature tissues from multiple germ layers.",
   "Yolk sac tumor shows reticular/microcystic, papillary, or other patterns with characteristic tumor cells."
  ],
  "ihc": [
   "Yolk sac tumor: SALL4, glypican-3, and AFP may support diagnosis; use morphology and serum markers as appropriate."
  ],
  "molecular": [
   "Chromosome 12p abnormalities are absent in renal germ cell tumors."
  ],
  "reporting": [
   "Mature teratoma is unlikely to recur after excision; behavior is less predictable when immature or yolk sac elements are present."
  ],
  "differential": [
   [
    "Nephroblastoma",
    "Age and primitive morphology overlap; germ cell differentiation markers and teratomatous elements help."
   ],
   [
    "Metastatic germ cell tumor",
    "Clinical and radiologic exclusion of gonadal/mediastinal primary is essential."
   ]
  ],
  "pitfalls": [
   "Do not assume a renal germ cell tumor is primary without excluding another primary site."
  ]
 },
 {
  "id": "pcn",
  "organ": "peds",
  "name": "Pediatric cystic nephroma",
  "group": "Pediatric non-Wilms",
  "tag": "Benign cystic",
  "site": "Kidney; multicystic lesion.",
  "figs": [],
  "clinical": [
   "Occurs in children; may present as an abdominal mass.",
   "Usually age < 24 months; slight male predominance."
  ],
  "gross": [
   "Median 9 cm and 500 g; well circumscribed, entirely cystic with thin septa and no solid nodules; often herniates into the renal pelvis."
  ],
  "criteria": [
   "Multiloculated cystic renal lesion with non-communicating cysts and septa, without a solid expansile nephroblastomatous component."
  ],
  "histology": [
   "Cysts are lined by flattened, cuboidal, or hobnail epithelium.",
   "Septal stroma may contain cellular areas; evaluate carefully for diagnostic solid components.",
   "Pseudocapsule, septa with cellular condensations and mature tubules; absence of blastemal elements. Presence of immature nephroblastic elements indicates cystic partially differentiated nephroblastoma. Adult cystic nephroma belongs to the MEST family."
  ],
  "ihc": [
   "Epithelial and stromal staining is variable; no single IHC marker is defining."
  ],
  "molecular": [
   "DICER1 alterations are relevant in the cystic nephroma spectrum; correlate with age and clinical context.",
   "DICER1 mutation is supportive but not required."
  ],
  "reporting": [
   "Excellent prognosis with complete resection (100% event-free and overall survival in reports); very rare progression to DICER1 sarcoma."
  ],
  "differential": [
   [
    "Cystic partially differentiated nephroblastoma",
    "Contains blastemal cells within septa or cyst lining."
   ],
   [
    "Multilocular cystic renal neoplasm of low malignant potential",
    "Clear-cell clusters in septa support the latter."
   ]
  ],
  "pitfalls": [
   "Extensively sample septa to exclude cystic partially differentiated nephroblastoma."
  ]
 },
 {
  "id": "orti",
  "organ": "peds",
  "name": "Ossifying renal tumor of infancy",
  "group": "Pediatric non-Wilms",
  "tag": "Infantile; benign",
  "site": "Renal pelvis; intracalyceal.",
  "figs": [],
  "clinical": [
   "Extremely rare; infants, predominantly boys; often gross hematuria and calcified pelvic mass.",
   "About 25 cases; M:F 7:1; age 6 days to 2.5 years; gross hematuria and a calcified mass."
  ],
  "gross": [
   "Well circumscribed, 1–6 cm, calcified; typically protrudes into the pelvis."
  ],
  "criteria": [
   "Combination of osteoid, osteoblast-like cells, and bland spindle cells."
  ],
  "histology": [
   "Osteoblast-like cells around osteoid with peripheral blastema-like spindle-cell component.",
   "Both cell populations are bland without malignant features.",
   "Osteoblast-like cells around osteoid plus a peripheral spindle cell component; EMA and vimentin positive; SATB2 and WT1 may be positive."
  ],
  "ihc": [
   "Osteoblast-like cells often EMA and vimentin positive; SATB2 and WT1 have been reported."
  ],
  "molecular": [
   "Clonal trisomy 4 has been reported in a small number of cases.",
   "Clonal trisomy 4 has been reported."
  ],
  "reporting": [
   "Benign; conservative surgery is sufficient and outcome is uniformly favorable."
  ],
  "differential": [
   [
    "Malignant bone-forming tumor",
    "Bland cytology and characteristic intracalyceal setting favor this benign entity."
   ],
   [
    "Congenital mesoblastic nephroma",
    "Different morphology and molecular profile."
   ]
  ],
  "pitfalls": [
   "Recognize the benign morphology despite bone formation."
  ]
 },
 {
  "id": "cmn",
  "organ": "peds",
  "name": "Congenital mesoblastic nephroma",
  "group": "Pediatric non-Wilms",
  "tag": "Infantile fibroblastic tumor",
  "site": "Renal sinus; unifocal and unilateral by definition.",
  "figs": [],
  "clinical": [
   "Usually presents in infancy; classic, cellular, and mixed subtypes are recognized.",
   "2% of pediatric renal tumors; the most common congenital renal neoplasm; 90% occur in the first year; abdominal mass in 75%, hypertension in 20%, hematuria in 10%; about 15% are diagnosed prenatally (polyhydramnios)."
  ],
  "gross": [
   "Classic CMN: firm, whorled. Cellular CMN: larger, softer, cystic, and hemorrhagic."
  ],
  "criteria": [
   "Infantile low-grade fibroblastic renal neoplasm with classic or cellular morphology."
  ],
  "histology": [
   "Classic type: intersecting fascicles of bland spindle cells resembling fibromatosis.",
   "Cellular type: more cellular, mitotically active spindle-cell neoplasm; may show hemangiopericytoma-like vessels.",
   "Classic: infantile fibromatosis-like fascicles dissecting and entrapping renal parenchyma. Cellular: infantile fibrosarcoma-like sheets with high mitotic rate and necrosis. Mixed forms also occur."
  ],
  "ihc": [
   "Vimentin commonly positive; SMA may be positive. IHC is not sufficient to subtype."
  ],
  "molecular": [
   "Cellular CMN is commonly associated with ETV6::NTRK3 fusion; alternative kinase fusions occur. Classic CMN may show EGFR internal tandem duplication.",
   "Cellular CMN: ETV6::NTRK3 fusion; classic CMN: EGFR internal tandem duplication."
  ],
  "reporting": [
   "Excellent prognosis after complete excision; recurrence in about 5% (mostly within 12 months). Risk factors: cellular type, age ≥ 3 months, stage III. All documented hematogenous metastases arose from cellular CMN; relapsed cases respond to chemotherapy."
  ],
  "differential": [
   [
    "Wilms tumor",
    "CMN is predominantly spindle-cell; Wilms tumor has blastemal/epithelial/stromal differentiation."
   ],
   [
    "Clear cell sarcoma of kidney",
    "CCSK has distinct morphology and BCOR-associated molecular alterations."
   ]
  ],
  "pitfalls": [
   "Molecular testing can support diagnosis and identify potential targeted therapy in cellular tumors."
  ]
 },
 {
  "id": "rtk",
  "organ": "peds",
  "name": "Rhabdoid tumor of the kidney",
  "group": "Pediatric non-Wilms",
  "tag": "SMARCB1-deficient; dismal prognosis",
  "site": "Kidney; often large and infiltrative.",
  "figs": [],
  "clinical": [
   "Highly aggressive malignant tumor of infancy and early childhood; consider synchronous/metachronous CNS rhabdoid tumor.",
   "2% of pediatric renal tumors; 80% diagnosed before 2 years; hypercalcemia (PTHrP production), fever, hematuria, or mass."
  ],
  "gross": [
   "Large, infiltrative, hemorrhagic, and necrotic; lobulated with curvilinear calcifications in about 70% on imaging."
  ],
  "criteria": [
   "Malignant renal neoplasm with rhabdoid cytology and loss of SMARCB1/INI1 expression."
  ],
  "histology": [
   "Large cells with eccentric nuclei, prominent nucleoli, and abundant eosinophilic cytoplasm with hyaline inclusions.",
   "Sheets, nests, or infiltrative growth; necrosis and brisk mitotic activity common.",
   "Sheets of non-cohesive cells with vesicular nuclei, prominent nucleoli, and eosinophilic cytoplasmic inclusions (not always present; biopsies may lack them)."
  ],
  "ihc": [
   "Complete loss of INI1/SMARCB1 in tumor cells with retained internal controls; keratin and vimentin often positive."
  ],
  "molecular": [
   "Biallelic SMARCB1 inactivation is characteristic; germline evaluation is important in young patients.",
   "Biallelic SMARCB1 (or SMARCA4) loss; refer for germline genetic evaluation."
  ],
  "reporting": [
   "Uniformly dismal; 5-year overall survival < 15–25%. Adverse factors: younger age and metastases at diagnosis. Staged with SIOP 2016 UMBRELLA or COG systems."
  ],
  "differential": [
   [
    "Renal medullary carcinoma",
    "Both may lose INI1; clinical context, sickle trait, age, and morphology distinguish."
   ],
   [
    "Wilms tumor with rhabdoid features",
    "INI1 status and molecular context are essential."
   ]
  ],
  "pitfalls": [
   "INI1 loss is not exclusive to renal medullary carcinoma."
  ]
 },
 {
  "id": "ccsk",
  "organ": "peds",
  "name": "Clear cell sarcoma of the kidney",
  "group": "Pediatric non-Wilms",
  "tag": "BCOR / cyclin D1",
  "site": "Kidney; usually unilateral renal mass in children.",
  "figs": [],
  "clinical": [
   "Typically affects young children; malignant tumor with potential for bone and other metastases.",
   "3–5% of pediatric malignant renal tumors; second to nephroblastoma; M:F 2:1; mean age 3 years."
  ],
  "gross": [
   "Solitary large medullary-centered tan-gray fleshy mass, sometimes mucoid or cystic."
  ],
  "criteria": [
   "Renal malignant neoplasm with characteristic delicate branching vasculature and cords/nests of uniform cells; confirm BCOR-associated alteration when needed."
  ],
  "histology": [
   "Classic pattern: uniform cells in cords, nests, or anastomosing trabeculae separated by delicate arborizing vasculature.",
   "Patterns include myxoid, sclerosing, cellular, epithelioid, and spindle-cell areas.",
   "Classic pattern: ovoid cells with clear nuclei in nests or trabeculae separated by arborizing fibrovascular septa; additional cellular, myxoid, sclerosing, epithelioid, spindle, palisading, and anaplastic patterns."
  ],
  "ihc": [
   "BCOR nuclear expression is commonly strong; cyclin D1 and SATB2 may be positive. PAX8 is generally negative."
  ],
  "molecular": [
   "Most cases harbor BCOR internal tandem duplication; a subset has YWHAE::NUTM2 fusion.",
   "BCOR exon 15 internal tandem duplication (most common), YWHAE::NUTM2, or BCOR::CCNB3 (mutually exclusive)."
  ],
  "reporting": [
   "5-year event-free survival 65–85% and overall 75–90% with multiagent chemotherapy and radiation; about 16% relapse, sometimes late; may metastasize to bone, orbit, and brain. Histologic pattern and mutation do not predict course."
  ],
  "differential": [
   [
    "Wilms tumor",
    "Lacks typical triphasic nephroblastoma pattern; molecular findings help."
   ],
   [
    "Rhabdoid tumor",
    "INI1 loss supports rhabdoid tumor; CCSK usually retains INI1."
   ]
  ],
  "pitfalls": [
   "Do not mistake the delicate vascular pattern for a vascular tumor."
  ]
 },
 {
  "id": "rests",
  "organ": "peds",
  "name": "Nephrogenic rests",
  "group": "Nephroblastic",
  "tag": "Precursor lesions",
  "site": "Renal parenchyma; may be perilobar or intralobar.",
  "figs": [],
  "clinical": [
   "Developmental precursor lesions associated with increased risk of nephroblastoma; may be multifocal or bilateral."
  ],
  "gross": [
   "Mostly microscopic; hyperplastic rests may form visible nodules."
  ],
  "criteria": [
   "Foci of persistent embryonal nephrogenic tissue, classified by location and morphology."
  ],
  "histology": [
   "Perilobar rests are typically peripheral and sharply demarcated; intralobar rests are embedded within parenchyma and may be fibrous or hyperplastic.",
   "Perilobar rests (PLNR): well-demarcated subcapsular blastema and epithelium; intralobar rests (ILNR): infiltrative, stroma-rich, deeper in the kidney. Subtypes include incipient/dormant, regressing/sclerosing, obsolescent, adenomatous, and hyperplastic rests."
  ],
  "ihc": [
   "WT1 may be positive; immunophenotype overlaps with nephroblastoma and is not independently diagnostic."
  ],
  "molecular": [
   "Molecular findings vary with associated predisposition syndromes; no single routine diagnostic alteration."
  ],
  "reporting": [
   "Presence (particularly perilobar rests in children < 1 year) signals an increased risk of contralateral nephroblastoma; diffuse hyperplastic perilobar nephroblastomatosis carries a high risk of multiple and anaplastic nephroblastomas."
  ],
  "differential": [
   [
    "Nephroblastoma",
    "Nephrogenic rests lack the expansile destructive growth and cytologic features of an established tumor."
   ]
  ],
  "pitfalls": [
   "Nephrogenic rests are precursor lesions, not nephroblastoma."
  ]
 },
 {
  "id": "cpdn",
  "organ": "peds",
  "name": "Cystic partially differentiated nephroblastoma",
  "group": "Nephroblastic",
  "tag": "Cystic Wilms-related",
  "site": "Kidney; multicystic renal mass, usually in young children.",
  "figs": [],
  "clinical": [
   "Pediatric cystic renal neoplasm; typically presents as an abdominal mass.",
   "More than 100 reported cases; male predominance; usually age < 2 years."
  ],
  "gross": [
   "Large (mean 10 cm), well circumscribed, entirely cystic with thin septa and no solid nodules."
  ],
  "criteria": [
   "Multicystic lesion with blastemal cells in septa or as focal aggregates; no expansile solid nephroblastoma component."
  ],
  "histology": [
   "Cysts lined by flattened or cuboidal epithelium.",
   "Septa contain blastemal cells, sometimes with epithelial or stromal differentiation.",
   "Septa contain undifferentiated and differentiated mesenchyme (often skeletal muscle), blastemal islands, and immature epithelial elements; no solid nodules."
  ],
  "ihc": [
   "WT1 may label blastemal/epithelial elements; interpret with morphology."
  ],
  "molecular": [
   "No specific molecular abnormalities have been reported."
  ],
  "reporting": [
   "Surgery is almost always curative; stage I disease needs no adjuvant chemotherapy; rare recurrences after incomplete resection or rupture."
  ],
  "differential": [
   [
    "Pediatric cystic nephroma",
    "Cystic nephroma lacks blastemal cells in septa."
   ],
   [
    "Nephroblastoma",
    "Solid expansile component favors nephroblastoma."
   ]
  ],
  "pitfalls": [
   "Extensive sampling of septa is mandatory."
  ]
 },
 {
  "id": "wilms",
  "organ": "peds",
  "name": "Nephroblastoma (Wilms tumor)",
  "group": "Nephroblastic",
  "tag": "Most common pediatric renal malignancy",
  "site": "Kidney; usually unilateral, occasionally bilateral.",
  "figs": [],
  "clinical": [
   "Predominantly children younger than 10 years; mean age approximately 3–4 years.",
   "Often presents as abdominal mass; hematuria, pain, hypertension, or anemia may occur.",
   "About 1 in 8000 children; mean age at diagnosis about 3 years; abdominal mass noticed by parents in most."
  ],
  "gross": [
   "Solitary, rounded, multinodular, sharply demarcated by a pseudocapsule; pale gray or tan and soft; necrosis after preoperative chemotherapy."
  ],
  "criteria": [
   "Embryonal renal malignancy with blastemal, epithelial, and stromal differentiation in variable proportions.",
   "Triphasic morphology is characteristic but biphasic and monophasic tumors occur."
  ],
  "histology": [
   "Blastema: sheets of small blue cells with scant cytoplasm.",
   "Epithelial differentiation: primitive tubules and glomeruloid structures.",
   "Stromal differentiation: spindle cells and possible heterologous elements.",
   "Anaplasia is an important adverse histologic feature.",
   "Triphasic (blastemal, epithelial, stromal) is most characteristic; biphasic and monophasic forms occur; heterologous elements possible.",
   "Anaplasia correlates with TP53 mutation."
  ],
  "ihc": [
   "WT1 commonly labels blastemal and epithelial components; cytokeratins label epithelial differentiation."
  ],
  "molecular": [
   "1p/16q loss of heterozygosity and 1q gain have prognostic relevance in risk stratification; molecular testing is protocol-dependent.",
   "No single diagnostic genetic marker; TP53 mutations are restricted to anaplastic areas."
  ],
  "reporting": [
   "Metastases typically involve regional nodes, lung, and liver within 2 years; staged by SIOP or COG systems (bilateral = stage V).",
   "Key adverse factors: high stage and anaplasia; extensive residual blastema after preoperative chemotherapy is high risk in SIOP protocols."
  ],
  "differential": [
   [
    "Nephrogenic rest",
    "Cannot be distinguished from nephroblastoma by cytology alone; architecture and growth pattern are key."
   ],
   [
    "Clear cell sarcoma of kidney",
    "Distinct vascular pattern and BCOR-associated alteration."
   ],
   [
    "Rhabdoid tumor",
    "Rhabdoid cytology and INI1 loss."
   ]
  ],
  "pitfalls": [
   "Treatment effect and sampling may alter component proportions; report anaplasia and treatment response where applicable."
  ]
 }
];
