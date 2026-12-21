export type Entity = {
  id: string;
  section: string;
  chip?: string;
  name: string;
  group: string;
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
export type Block =
  | { t: "bullets"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][]; min?: number }
  | { t: "figs"; ids: string[] }
  | { t: "text"; text: string }
  | { t: "note"; text: string; lead?: string | null };
export type PanelDef = { id?: string; link?: string; half?: boolean; title: string; blocks: Block[] };
export type SectionDef = { id: string; n: number; label: string; sub: string; panels: PanelDef[] };
const newEntities: Entity[] = [
 {
  "id": "nl-anatomy",
  "section": "normal",
  "chip": "Normal liver",
  "name": "Normal liver: architecture and zones",
  "group": "Normal / pattern",
  "site": "Lobule, acinus, portal tract",
  "clinical": [
   "Adult liver weighs about 1400 to 1600 g in four lobes (right, left, caudate, quadrate); eight surgical segments.",
   "Dual blood supply: portal vein (about 60% of flow) and hepatic artery (about 40%); outflow through hepatic veins to the inferior vena cava.",
   "Portal tracts contain a portal vein branch, hepatic artery branch, and bile duct, bounded by the limiting plate."
  ],
  "criteria": [
   "Hepatocytes form plates one to two cells thick separated by sinusoids lined by endothelium, Kupffer cells, and stellate cells.",
   "Bile flows from canaliculi to canals of Hering to bile ducts.",
   "Acinar zones: zone 1 (periportal), zone 2 (midzonal), zone 3 (perivenular)."
  ],
  "histology": [
   "Central vein (terminal hepatic venule) lacks a portal tract; the lobule is a hexagon with portal tracts at the corners.",
   "Glutamine synthetase marks the one to three layers of hepatocytes around the central vein."
  ],
  "ihc": [
   "CK8 and CK18 mark hepatocytes; CK7 and CK19 mark cholangiocytes.",
   "CD34 is negative in normal sinusoids and positive in capillarized sinusoids (cirrhosis, HCC)."
  ],
  "differential": [
   [
    "Cirrhotic or regenerative architecture",
    "Nodules with fibrous septa lacking normal portal-central relationships."
   ]
  ],
  "supplement": [
   "Lecture note: fibrolamellar carcinoma expresses CK7 despite hepatocellular lineage; scirrhous HCC may express CK7 and CK19 (Pan/Huang)."
  ],
  "pitfalls": [
   "Needle biopsy has too few portal tracts to judge zonation; count at least 11 complete portal tracts for grading and staging."
  ],
  "significance": [],
  "tag": "Reference",
  "genetics": []
 },
 {
  "id": "nl-injury",
  "section": "normal",
  "chip": "Patterns of injury",
  "name": "Patterns of hepatocellular injury",
  "group": "Normal / pattern",
  "site": "Portal, interface, lobular",
  "clinical": [
   "Portal hepatitis: inflammation within the portal tract; interface hepatitis: inflammation at the limiting plate with hepatocyte damage.",
   "Lobular hepatitis: spotty necrosis and disarray; confluent or bridging necrosis indicates severe injury."
  ],
  "criteria": [
   "Steatosis: macrovesicular (single large droplet, nucleus pushed aside) versus microvesicular (fine droplets; Reye syndrome, fatty liver of pregnancy, drugs).",
   "Ballooned hepatocytes and Mallory-Denk bodies indicate steatohepatitis.",
   "Acidophil (Councilman) bodies are apoptotic hepatocytes.",
   "Cholestasis: bile plugs in canaliculi or hepatocytes, ductular reaction, and feathery degeneration."
  ],
  "histology": [
   "Necrosis patterns: spotty, zonal (zone 1, 2, or 3), confluent, bridging, and submassive or massive.",
   "Inclusions and pigments: ground glass, globules, lipofuscin, bile, iron, copper, and Dubin-Johnson pigment."
  ],
  "ihc": [
   "Trichrome for fibrosis; reticulin for collapse; PAS-D for globules; Prussian blue, rhodanine, orcein for deposits."
  ],
  "differential": [
   [
    "Hepatitic vs cholestatic vs steatotic",
    "Choose the dominant pattern first; then look at zonation and portal findings."
   ]
  ],
  "pitfalls": [
   "Mild interface hepatitis can occur in healthy livers adjacent to a larger vessel.",
   "Councilman body is a historic term for an apoptotic hepatocyte; report as acidophil or apoptotic body."
  ],
  "significance": [],
  "supplement": [],
  "tag": "Lesion vocabulary",
  "genetics": []
 },
 {
  "id": "nl-grading",
  "section": "normal",
  "chip": "Grading and staging",
  "name": "Grading, staging, and serum markers",
  "group": "Normal / pattern",
  "site": "Needle biopsy",
  "clinical": [
   "Grade reflects necroinflammatory activity; stage reflects fibrosis and architectural change.",
   "Serum AST/ALT, ALP/GGT, bilirubin, albumin, PT, and ammonia complement histology."
  ],
  "criteria": [
   "Scheuer, Batts-Ludwig, METAVIR, and Ishak systems all separate grade from stage.",
   "Batts-Ludwig stage 4 and METAVIR F4 indicate cirrhosis."
  ],
  "histology": [
   "Trichrome shows portal and periportal fibrosis, bridging septa, and nodule formation; reticulin shows collapse versus regeneration."
  ],
  "ihc": [
   "Trichrome and reticulin stains."
  ],
  "differential": [
   [
    "Chronic hepatitis vs cirrhosis",
    "Fibrous septa completely surrounding nodules define cirrhosis."
   ]
  ],
  "supplement": [
   "Lecture diagrams show the Scheuer grading scheme, METAVIR stages, and Batts-Ludwig activity and scarring panels."
  ],
  "pitfalls": [
   "Subcapsular biopsies overestimate fibrosis; biopsy of at least 2 cm length with 11 or more portal tracts is preferred."
  ],
  "significance": [],
  "tag": "Reporting framework",
  "genetics": []
 },
 {
  "id": "vir-hav",
  "section": "viral",
  "chip": "HAV",
  "name": "Hepatitis A virus",
  "group": "Viral",
  "site": "Liver",
  "clinical": [
   "Fecal-oral transmission; acute self-limited illness; no chronic infection.",
   "Fulminant disease is rare."
  ],
  "criteria": [
   "Acute lobular hepatitis with lobular disarray; plasma cell-rich portal inflammation; cholestasis."
  ],
  "histology": [
   "Zone 1 emphasis; apoptotic bodies; portal inflammation with plasma cells."
  ],
  "ihc": [
   "IgM anti-HAV in serum; no routine IHC."
  ],
  "differential": [
   [
    "Other acute hepatitis",
    "Serology."
   ],
   [
    "Drug injury",
    "History."
   ]
  ],
  "pitfalls": [
   "Biopsy is rarely needed; plasma cells can suggest AIH."
  ],
  "significance": [],
  "supplement": [],
  "tag": "Self-limited",
  "genetics": []
 },
 {
  "id": "vir-hbv",
  "section": "viral",
  "chip": "HBV",
  "name": "Hepatitis B virus",
  "group": "Viral",
  "site": "Liver",
  "clinical": [
   "Blood, sexual, and perinatal transmission; chronicity depends on age (infants most).",
   "Chronic HBV predisposes to cirrhosis and HCC."
  ],
  "criteria": [
   "Ground-glass hepatocytes (HBsAg) and sanded nuclei (HBcAg); interface hepatitis in chronic disease.",
   "Report grade and stage with a standard system."
  ],
  "histology": [
   "Ground-glass hepatocytes: pale, finely granular to homogeneous cytoplasm; orcein stains HBsAg.",
   "Sanded nuclei: homogeneous glassy nuclei; core antigen positive."
  ],
  "ihc": [
   "HBsAg and HBcAg immunostains; orcein/Victoria blue for HBsAg.",
   "Serology: HBsAg, anti-HBc IgM, HBeAg, HBV DNA."
  ],
  "differential": [
   [
    "Drug-induced ground glass",
    "HBsAg negative."
   ],
   [
    "Lafora or fibrinogen storage",
    "Special stains and clinical context."
   ],
   [
    "AIH",
    "Plasma cell-rich interface hepatitis with positive autoantibodies."
   ]
  ],
  "supplement": [
   "Lecture images: ground-glass cytoplasm (HBsAg), sanded nuclei (HBcAg), HBV core and surface antigen immunostains (Pan/Huang; Cardona)."
  ],
  "pitfalls": [
   "Ground-glass change from drugs mimics HBsAg."
  ],
  "significance": [],
  "tag": "Acute or chronic",
  "genetics": [
   "Co-infection with HDV increases activity; HDV antigen IHC."
  ]
 },
 {
  "id": "vir-hcv",
  "section": "viral",
  "chip": "HCV",
  "name": "Hepatitis C virus",
  "group": "Viral",
  "site": "Liver",
  "clinical": [
   "Blood-borne; about 75% become chronic; steatosis, cirrhosis, and HCC risk.",
   "Extrahepatic: cryoglobulinemia, glomerulonephritis."
  ],
  "criteria": [
   "Chronic HCV triad: steatosis, dense lymphoid aggregates or follicles in portal tracts, and bile duct damage."
  ],
  "histology": [
   "Portal lymphoid aggregates; mild interface hepatitis; lobular activity with acidophil bodies; macrovesicular steatosis."
  ],
  "ihc": [
   "Anti-HCV and HCV RNA; no reliable routine IHC."
  ],
  "differential": [
   [
    "Chronic hepatitis B",
    "Ground glass, sanded nuclei, serology."
   ],
   [
    "AIH",
    "More interface activity and plasma cells."
   ],
   [
    "MASH",
    "Metabolic features; ballooning."
   ]
  ],
  "supplement": [
   "Lecture slide emphasizes the triad (steatosis, lymphoid aggregates, bile duct damage) (Pan/Huang)."
  ],
  "pitfalls": [
   "Lymphoid aggregates occur in other conditions; look for the triad and serology."
  ],
  "significance": [],
  "tag": "Often chronic",
  "genetics": []
 },
 {
  "id": "vir-other",
  "section": "viral",
  "chip": "HDV, HEV, CMV, HSV, others",
  "name": "Other viral hepatitides: HDV, HEV, CMV, HSV, EBV, adenovirus, yellow fever",
  "group": "Viral",
  "site": "Liver",
  "clinical": [
   "HDV requires HBV; HEV is fecal-oral and can be severe in pregnancy.",
   "CMV, HSV, EBV, and adenovirus hepatitis occur in immunosuppressed patients and neonates."
  ],
  "criteria": [
   "CMV: nuclear or cytoplasmic inclusions in hepatocytes or endothelium, with microabscesses.",
   "HSV: geographic hemorrhagic necrosis with ground-glass nuclei and chromatin margination and molding at the periphery.",
   "Yellow fever: midzonal necrosis with Councilman bodies."
  ],
  "histology": [
   "EBV: sinusoidal lymphocytes in a string-of-beads pattern, mild portal inflammation.",
   "Adenovirus: smudged nuclei and necrosis."
  ],
  "ihc": [
   "Viral immunostains and in situ hybridization (CMV, HSV, EBER)."
  ],
  "differential": [
   [
    "Ischemic necrosis",
    "No viral inclusions; zone 3 distribution."
   ],
   [
    "Drug injury",
    "History."
   ]
  ],
  "supplement": [
   "Lecture images: CMV hepatitis with inclusions and immunostain inset; herpes hepatitis with geographic hemorrhagic necrosis (Pan/Huang)."
  ],
  "pitfalls": [
   "HSV hepatitis can be fatal and treatable; recognize it on frozen sections and in autopsy tissue."
  ],
  "significance": [],
  "tag": "Opportunistic or systemic",
  "genetics": []
 },
 {
  "id": "inf-other",
  "section": "viral",
  "chip": "Q fever",
  "name": "Q fever and other granulomatous infections",
  "group": "Infectious (non-viral)",
  "site": "Liver",
  "clinical": [
   "Coxiella burnetii (rickettsial); fever and hepatitis; animal exposure."
  ],
  "criteria": [
   "Fibrin-ring (doughnut) granuloma with three layers: central fat vacuole, middle layer of histiocytes and lymphocytes, peripheral fibrin ring."
  ],
  "histology": [
   "Doughnut granulomas also occur in CMV, EBV, Hodgkin lymphoma, allopurinol injury, and lupus."
  ],
  "ihc": [
   "Serology (phase I/II antibody); PCR."
  ],
  "differential": [
   [
    "Other granulomas",
    "Tuberculosis, sarcoidosis, PBC, fungi, drugs, schistosomiasis."
   ]
  ],
  "pitfalls": [
   "The fibrin-ring granuloma is suggestive, not specific."
  ],
  "significance": [],
  "supplement": [],
  "tag": "Granulomatous hepatitis",
  "genetics": []
 },
 {
  "id": "inf-parasite",
  "section": "viral",
  "chip": "Echinococcus, Clonorchis",
  "name": "Parasitic infection: Echinococcus, Clonorchis, schistosomiasis",
  "group": "Infectious (non-viral)",
  "site": "Liver and bile ducts",
  "clinical": [
   "Echinococcus granulosus: hydatid cyst, usually in the right lobe; sheep-farming exposure.",
   "Clonorchis sinensis and Opisthorchis viverrini: liver flukes in East Asia; biliary fibrosis, recurrent suppurative cholangitis, and cholangiocarcinoma.",
   "Schistosomiasis: egg-induced granulomas and periportal (pipestem) fibrosis."
  ],
  "criteria": [
   "Hydatid cyst: laminated membrane, germinal layer, brood capsules, and protoscolices with hooklets; do not aspirate a suspected cyst.",
   "Clonorchis: small operculated eggs (about 27 to 35 microns long) with shoulders and a small abopercular knob."
  ],
  "histology": [
   "Echinococcus: eosinophilic laminated membrane (PAS positive) lined by germinal epithelium; protoscolices.",
   "Clonorchis: adult worms in dilated bile ducts with ductal hyperplasia and periductal fibrosis."
  ],
  "ihc": [
   "PAS and acid-fast stains help identify hooklets; serology for Echinococcus and schistosomiasis."
  ],
  "differential": [
   [
    "Simple cyst",
    "No laminated membrane."
   ],
   [
    "Abscess or neoplasm",
    "Imaging and serology."
   ]
  ],
  "supplement": [
   "Lecture images: Echinococcus life cycle and hooklets, gross hydatid cysts, Clonorchis adult and egg (Pan/Huang; Cardona)."
  ],
  "pitfalls": [
   "Aspirating a hydatid cyst risks anaphylaxis and dissemination."
  ],
  "significance": [],
  "tag": "Cystic or biliary parasite",
  "genetics": []
 },
 {
  "id": "met-alcohol",
  "section": "metabolic",
  "chip": "Alcoholic liver disease",
  "name": "Alcohol-related liver disease",
  "group": "Metabolic / storage",
  "site": "Zone 3 predominant",
  "clinical": [
   "Steatosis, alcoholic hepatitis, and cirrhosis; AST:ALT usually at least 2:1.",
   "Alcoholic hepatitis: jaundice, fever, and leukocytosis; severe cases have high mortality."
  ],
  "criteria": [
   "Alcoholic hepatitis = steatohepatitis (steatosis, ballooning, Mallory-Denk bodies) plus neutrophilic infiltrate.",
   "Zone 3 pericellular (chicken-wire) fibrosis; sclerosing hyaline necrosis and venous occlusion in severe disease."
  ],
  "histology": [
   "Mallory-Denk bodies: ropy eosinophilic aggregates of CK8/18, ubiquitin, and p62; satellitosis by neutrophils."
  ],
  "ihc": [
   "Trichrome for pericellular fibrosis; IHC for CK8/18, p62, and ubiquitin highlights Mallory bodies."
  ],
  "differential": [
   [
    "MASH",
    "History; usually less neutrophilic."
   ],
   [
    "Drug injury",
    "Medication history."
   ],
   [
    "Viral hepatitis",
    "Serology."
   ]
  ],
  "supplement": [
   "Lecture slide: alcohol-related hepatitis = steatohepatitis plus neutrophils; Mallory bodies (CK8/18, p62, ubiquitin, HSP); zone 3 pericellular fibrosis (Pan/Huang)."
  ],
  "pitfalls": [
   "Absence of fat does not exclude alcohol in cirrhosis."
  ],
  "significance": [],
  "tag": "Spectrum from steatosis to cirrhosis",
  "genetics": []
 },
 {
  "id": "met-masld",
  "section": "metabolic",
  "chip": "MASLD / MASH",
  "name": "MASLD and MASH (formerly NAFLD and NASH)",
  "group": "Metabolic / storage",
  "site": "Zone 3 predominant (adults)",
  "clinical": [
   "Associated with obesity, diabetes, and metabolic syndrome; common cause of cirrhosis and HCC.",
   "Terminology updated: metabolic dysfunction-associated steatotic liver disease (MASLD) and steatohepatitis (MASH)."
  ],
  "criteria": [
   "MASH: steatosis with ballooning and lobular inflammation in a metabolic setting.",
   "Fibrosis begins as perisinusoidal zone 3 fibrosis; stage separately.",
   "NAFLD Activity Score of 5 or more correlates with steatohepatitis."
  ],
  "histology": [
   "Macrovesicular steatosis; ballooned hepatocytes; lobular inflammation; Mallory-Denk bodies may occur; glycogenated nuclei."
  ],
  "ihc": [
   "Trichrome highlights perisinusoidal fibrosis."
  ],
  "differential": [
   [
    "Alcohol-related",
    "History; more neutrophils."
   ],
   [
    "Drug injury",
    "Methotrexate, amiodarone, tamoxifen."
   ],
   [
    "HCV",
    "Lymphoid aggregates; serology."
   ]
  ],
  "supplement": [
   "Lecture images: macrovesicular steatosis and steatohepatitis with ballooning, and trichrome stains of perisinusoidal fibrosis to bridging fibrosis (Lu; Cardona)."
  ],
  "pitfalls": [
   "Pediatric MASLD has a zone 1 pattern."
  ],
  "significance": [],
  "tag": "Metabolic fatty liver disease",
  "genetics": []
 },
 {
  "id": "met-drug",
  "section": "metabolic",
  "chip": "Drug injury",
  "name": "Drug-induced liver injury",
  "group": "Toxic / drug",
  "site": "Liver",
  "clinical": [
   "Patterns: hepatocellular, cholestatic, mixed, steatotic, vascular, granulomatous.",
   "History and timeline are essential; acetaminophen causes dose-related zone 3 necrosis."
  ],
  "criteria": [
   "Acetaminophen: zone 3 coagulative necrosis with minimal inflammation and a rim of viable periportal hepatocytes.",
   "Methotrexate: steatosis, anisonucleosis, and periportal fibrosis."
  ],
  "histology": [
   "Eosinophils suggest hypersensitivity; granulomas suggest allopurinol and others."
  ],
  "ihc": [],
  "differential": [
   [
    "Viral hepatitis",
    "Serology."
   ],
   [
    "AIH",
    "Autoantibodies; response to withdrawal."
   ]
  ],
  "supplement": [
   "Lecture slide: acetaminophen (zone 3 coagulative necrosis) versus methotrexate (steatohepatitis) (Cardona)."
  ],
  "pitfalls": [
   "Many drugs mimic AIH, PBC, and viral hepatitis; always review the medication list."
  ],
  "significance": [],
  "tag": "Variable pattern",
  "genetics": []
 },
 {
  "id": "met-hh",
  "section": "metabolic",
  "chip": "Hemochromatosis",
  "name": "Hereditary hemochromatosis",
  "group": "Metabolic / storage",
  "site": "Periportal hepatocytes",
  "clinical": [
   "About 85% due to HFE C282Y or H63D mutations; C282Y homozygotes have the highest overload; H63D the lowest; compound heterozygotes are intermediate.",
   "HCC risk about 15% (lecture); iron stain may be lost within the tumor."
  ],
  "criteria": [
   "Periportal hepatocellular iron (Prussian blue) with a gradient to zone 3; Kupffer cell iron is late.",
   "Fibrosis to cirrhosis in advanced disease."
  ],
  "histology": [
   "Coarse brown refractile pigment in hepatocytes; cirrhotic liver is dark brown on gross examination."
  ],
  "ihc": [
   "Prussian blue; quantitative hepatic iron index."
  ],
  "differential": [
   [
    "Secondary iron overload",
    "Kupffer cell (reticuloendothelial) iron primary suggests transfusion; hepatocyte and Kupffer cell iron suggests excessive oral iron."
   ]
  ],
  "supplement": [
   "Lecture: iron homeostasis via hepcidin (Cardona); gross cirrhotic liver (Pan/Huang)."
  ],
  "pitfalls": [
   "Do not rely on H&E pigment alone; use Prussian blue."
  ],
  "significance": [],
  "tag": "HFE-related iron overload",
  "genetics": [
   "HFE C282Y and H63D; non-HFE forms are rare."
  ]
 },
 {
  "id": "met-wilson",
  "section": "metabolic",
  "chip": "Wilson disease",
  "name": "Wilson disease",
  "group": "Metabolic / storage",
  "site": "Liver and brain",
  "clinical": [
   "Autosomal recessive; chromosome 13; impaired ceruloplasmin incorporation and biliary copper excretion; low serum ceruloplasmin and copper, increased urine copper.",
   "Treatment: penicillamine."
  ],
  "criteria": [
   "Early: steatosis, Mallory hyaline, glycogenated nuclei (mimics steatohepatitis).",
   "Intermediate: chronic hepatitis, fibrosis, or cirrhosis (mimics viral or autoimmune hepatitis, with fewer plasma cells)."
  ],
  "histology": [
   "Electron microscopy: abnormal mitochondria and fish-mouth canaliculi."
  ],
  "ihc": [
   "Rhodanine or rubeanic acid for copper (periportal); orcein or aldehyde fuchsin for copper-associated protein (more sensitive)."
  ],
  "differential": [
   [
    "Chronic hepatitis B and C",
    "Serology."
   ],
   [
    "AIH",
    "Autoantibodies."
   ],
   [
    "Steatohepatitis",
    "Clinical context."
   ]
  ],
  "supplement": [
   "Lecture images: EM, glycogenated nuclei, Kayser-Fleischer ring, rhodanine stain (Pan/Huang; Cardona)."
  ],
  "pitfalls": [
   "Copper stains can be negative in early disease or with sampling variation; quantitative copper is more reliable."
  ],
  "significance": [],
  "tag": "ATP7B copper overload",
  "genetics": [
   "ATP7B mutations."
  ]
 },
 {
  "id": "met-a1at",
  "section": "metabolic",
  "chip": "A1AT deficiency",
  "name": "Alpha-1-antitrypsin deficiency",
  "group": "Metabolic / storage",
  "site": "Periportal hepatocytes",
  "clinical": [
   "Autosomal recessive; chromosome 14; PiZZ is most common and has the worst prognosis.",
   "Pulmonary emphysema, cirrhosis, and HCC."
  ],
  "criteria": [
   "Periportal round PAS-diastase-resistant eosinophilic globules, about 1 to 10 microns.",
   "Diagnosis by phenotype (isoelectric focusing is the gold standard) or genotype."
  ],
  "histology": [
   "Globules are bright eosinophilic on H&E; periportal distribution."
  ],
  "ihc": [
   "PAS-D and A1AT immunostain."
  ],
  "differential": [
   [
    "Other globules",
    "Fibrinogen storage (diastase-sensitive); hyaline globules in other disease."
   ]
  ],
  "supplement": [
   "Lecture images: PAS-D globules and A1AT immunostain (Pan/Huang; Cardona)."
  ],
  "pitfalls": [
   "Globules may be absent in infants; look for neonatal cholestasis."
  ],
  "significance": [],
  "tag": "Misfolding protein; hepatocellular accumulation",
  "genetics": [
   "SERPINA1 PiZ allele."
  ]
 },
 {
  "id": "met-hyperbili",
  "section": "metabolic",
  "chip": "Gilbert, Dubin-Johnson",
  "name": "Hereditary hyperbilirubinemias",
  "group": "Metabolic / storage",
  "site": "Liver",
  "clinical": [
   "Gilbert and Crigler-Najjar: unconjugated hyperbilirubinemia; Dubin-Johnson and Rotor: conjugated hyperbilirubinemia.",
   "Dubin-Johnson is autosomal recessive and is the only one with a visible liver pathology: black liver."
  ],
  "criteria": [
   "Dubin-Johnson: coarse dark-brown pigment in centrilobular hepatocytes; liver is grossly black.",
   "Gilbert, Crigler-Najjar, and Rotor: normal liver histology."
  ],
  "histology": [
   "Pigment is melanin-like (epinephrine metabolite)."
  ],
  "ihc": [],
  "differential": [
   [
    "Lipofuscin",
    "Finer granules."
   ],
   [
    "Hemosiderin",
    "Prussian blue positive."
   ]
  ],
  "supplement": [
   "Lecture images: gross black liver and coarse pigment granules (Pan/Huang; Cardona)."
  ],
  "pitfalls": [
   "Normal liver histology does not exclude Gilbert or Rotor."
  ],
  "significance": [],
  "tag": "Benign familial hyperbilirubinemia",
  "genetics": [
   "ABCC2 in Dubin-Johnson; UGT1A1 in Gilbert and Crigler-Najjar."
  ]
 },
 {
  "id": "ai-aih",
  "section": "immune",
  "chip": "Autoimmune hepatitis",
  "name": "Autoimmune hepatitis (AIH)",
  "group": "Autoimmune",
  "site": "Interface and lobule",
  "clinical": [
   "Women more than men; raised IgG and autoantibodies; response to immunosuppression.",
   "Types 1 (ANA, ASMA), 2 (anti-LKM1), and 3 (anti-SLA) are described."
  ],
  "criteria": [
   "Interface hepatitis with abundant plasma cells and sometimes eosinophils; rosetting of hepatocytes; emperipolesis.",
   "Severe cases: bridging necrosis, multiacinar collapse, or cirrhosis."
  ],
  "histology": [
   "Lymphoplasmacytic portal and interface infiltrate; lobular hepatitis."
  ],
  "ihc": [
   "CD138 or MUM1 highlights plasma cells; an IgG4 stain helps exclude IgG4-related disease."
  ],
  "differential": [
   [
    "Chronic hepatitis B and C",
    "Serology; ground glass or triad."
   ],
   [
    "Drug-induced AIH-like injury",
    "Medication history."
   ],
   [
    "PBC overlap",
    "AMA and duct injury."
   ]
  ],
  "supplement": [
   "Lecture slide: severe hepatitis, bridging necrosis, multiacinar collapse or cirrhosis, plasma cells, and eosinophils (Pan/Huang)."
  ],
  "pitfalls": [
   "Plasma cells are not specific for AIH."
  ],
  "significance": [],
  "tag": "Immune-mediated hepatitis",
  "genetics": []
 },
 {
  "id": "ai-pbc",
  "section": "immune",
  "chip": "PBC",
  "name": "Primary biliary cholangitis (PBC; formerly primary biliary cirrhosis)",
  "group": "Biliary",
  "site": "Small intrahepatic bile ducts",
  "clinical": [
   "Middle-aged women; AMA positive in about 90%; raised ALP and IgM; pruritus and fatigue."
  ],
  "criteria": [
   "Florid duct lesion: lymphocytic or granulomatous destruction of an interlobular bile duct with ductular reaction."
  ],
  "histology": [
   "Stages: I portal, II periportal, III septal fibrosis, IV cirrhosis; copper deposition in periportal hepatocytes in cholestasis."
  ],
  "ihc": [
   "CK7 marks ductular reaction and bile duct loss; copper stain in later stages."
  ],
  "differential": [
   [
    "PSC",
    "Large ducts, beading, onion-skin fibrosis."
   ],
   [
    "AIH",
    "Interface hepatitis with plasma cells."
   ],
   [
    "Sarcoidosis",
    "Non-necrotizing granulomas without duct loss."
   ]
  ],
  "supplement": [
   "Lecture table: PBC versus PSC (age, sex, ducts, associations, AMA, cholangiogram, biopsy, cancer risk) (Pan/Huang)."
  ],
  "pitfalls": [
   "The florid duct lesion is patchy; its absence does not exclude PBC."
  ],
  "significance": [],
  "tag": "Autoimmune small duct cholangitis",
  "genetics": [
   "Anti-mitochondrial antibody (PDH-E2)."
  ]
 },
 {
  "id": "ai-psc",
  "section": "immune",
  "chip": "PSC",
  "name": "Primary sclerosing cholangitis (PSC)",
  "group": "Biliary",
  "site": "Intra- and extrahepatic bile ducts",
  "clinical": [
   "Men more than women; ulcerative colitis in about 75%; pANCA often positive.",
   "Risk of cholangiocarcinoma."
  ],
  "criteria": [
   "Concentric periductal (onion-skin) fibrosis with eventual fibrous obliteration of the duct; cholangiogram shows beading and strictures."
  ],
  "histology": [
   "Early: portal edema and neutrophils; late: loss of ducts, fibrous scar, and biliary cirrhosis."
  ],
  "ihc": [
   "CK7 for ductular reaction; trichrome for periductal fibrosis."
  ],
  "differential": [
   [
    "PBC",
    "Small ducts, AMA, florid duct lesion."
   ],
   [
    "IgG4 cholangitis",
    "Dense IgG4-positive plasma cells; steroid-responsive."
   ],
   [
    "Secondary sclerosing cholangitis",
    "Ischemia, infection, surgery."
   ]
  ],
  "supplement": [
   "Lecture images: concentric periductal fibrosis on H&E and special stains (Pan/Huang; Cardona; Lu)."
  ],
  "pitfalls": [
   "Needle biopsy may not sample large ducts; histology can be non-specific."
  ],
  "significance": [],
  "tag": "Fibro-obliterative large duct disease",
  "genetics": []
 },
 {
  "id": "bil-obstruct",
  "section": "immune",
  "chip": "Obstruction, cholangitis",
  "name": "Large duct obstruction and ascending cholangitis",
  "group": "Biliary",
  "site": "Portal tracts",
  "clinical": [
   "Gallstones, stricture, or tumor; fever, jaundice, and pain (Charcot triad) in ascending cholangitis."
  ],
  "criteria": [
   "Portal edema, ductular reaction with neutrophils, bile plugs, and bile infarcts (feathery degeneration) in early or acute obstruction."
  ],
  "histology": [
   "Neutrophils in duct lumen and wall in ascending cholangitis; chronic obstruction leads to periportal fibrosis and biliary cirrhosis."
  ],
  "ihc": [],
  "differential": [
   [
    "PBC and PSC",
    "Duct destruction versus obstruction; imaging."
   ],
   [
    "Drug cholestasis",
    "Medication history."
   ]
  ],
  "supplement": [
   "Lecture images: ascending cholangitis with duct neutrophils; cholestatic injury with multinucleated hepatocytes and portal expansion (Cardona; Lu)."
  ],
  "pitfalls": [
   "Ductular reaction is non-specific; correlate with imaging."
  ],
  "significance": [],
  "tag": "Mechanical biliary disease",
  "genetics": []
 },
 {
  "id": "tx-pres",
  "section": "transplant",
  "chip": "Preservation injury",
  "name": "Preservation-reperfusion injury",
  "group": "Transplant",
  "site": "Zone 3",
  "clinical": [
   "Occurs in the first days to weeks after transplantation; elevated transaminases and cholestasis."
  ],
  "criteria": [
   "Perivenular ballooning with cholestasis; hepatocyte rounding and necrosis with neutrophils; confluent centrilobular necrosis in severe injury."
  ],
  "histology": [
   "Steatosis and neutrophilic infiltrate; fibrosis is absent."
  ],
  "ihc": [],
  "differential": [
   [
    "Acute rejection",
    "Portal inflammatory triad."
   ],
   [
    "Vascular thrombosis",
    "Zonal infarcts."
   ]
  ],
  "supplement": [
   "Lecture slide: (A) perivenular ballooning and cholestasis; (B) hepatocyte rounding and necrosis with neutrophils; (C) confluent centrilobular necrosis (Pan/Huang)."
  ],
  "pitfalls": [
   "Mixed injuries are common; correlate with timing."
  ],
  "significance": [],
  "tag": "Early graft injury",
  "genetics": []
 },
 {
  "id": "tx-rej",
  "section": "transplant",
  "chip": "Rejection",
  "name": "Liver allograft rejection",
  "group": "Transplant",
  "site": "Portal tracts, ducts, vessels",
  "clinical": [
   "Acute cellular rejection occurs typically in the first weeks; chronic rejection later with ductopenia."
  ],
  "criteria": [
   "Acute cellular rejection requires the triad: mixed portal infiltrate with activated lymphocytes and eosinophils, bile duct inflammation or damage, and venous endotheliitis.",
   "Chronic rejection: ductopenia (bile ducts lost in more than half of portal tracts), obliterative arteriopathy, and perivenular fibrosis."
  ],
  "histology": [
   "Portal expansion by activated lymphocytes, eosinophils, and neutrophils; ductulitis; endotheliitis."
  ],
  "ihc": [
   "CK7 highlights bile duct loss."
  ],
  "differential": [
   [
    "Recurrent hepatitis",
    "Serology and interface hepatitis."
   ],
   [
    "CMV hepatitis",
    "Viral inclusions."
   ],
   [
    "Biliary obstruction",
    "Ductular reaction with neutrophils."
   ]
  ],
  "supplement": [
   "Lecture images: portal tract with mixed infiltrate, ductulitis, portal venulitis, and arterial branch inflammation (Pan/Huang)."
  ],
  "pitfalls": [
   "Mild portal inflammation without duct or vein injury is not rejection."
  ],
  "significance": [],
  "tag": "Acute cellular or chronic",
  "genetics": []
 },
 {
  "id": "tx-gvhd",
  "section": "transplant",
  "chip": "GVHD",
  "name": "Hepatic graft-versus-host disease",
  "group": "Transplant",
  "site": "Bile ducts",
  "clinical": [
   "After allogeneic stem cell transplantation; liver involvement shows cholestasis."
  ],
  "criteria": [
   "Acute: bile duct damage with irregular profile, epithelial atypia, and cytoplasmic vacuolation; intraepithelial lymphocytes; cell necrosis; cholestasis.",
   "Chronic: dense portal inflammation and ductopenia."
  ],
  "histology": [
   "Endotheliitis may be present; lobular hepatitis is mild."
  ],
  "ihc": [],
  "differential": [
   [
    "Drug cholestasis",
    "Medication history."
   ],
   [
    "Veno-occlusive disease",
    "Zone 3 sinusoidal obstruction."
   ],
   [
    "Viral hepatitis",
    "Serology."
   ]
  ],
  "supplement": [
   "Lecture slide: acute GVHD (bile duct damage, intraepithelial lymphocytes, cholestasis) and chronic GVHD (dense portal inflammation, ductopenia) (Pan/Huang)."
  ],
  "pitfalls": [
   "Combined drug, infection, and GVHD can coexist; clinicopathologic correlation is key."
  ],
  "significance": [],
  "tag": "Acute or chronic",
  "genetics": []
 }
];
const FIGS: Record<string, string[]> = {
 "nl-anatomy": [
  "n-gross",
  "n-blood",
  "n-portal",
  "n-acinus",
  "n-lobule",
  "n-cardlob",
  "n-lineage"
 ],
 "nl-injury": [
  "n-portalint",
  "n-patterns",
  "n-steat",
  "n-balloon",
  "n-chol",
  "n-acute"
 ],
 "nl-grading": [
  "n-grade",
  "n-batts",
  "n-trichr"
 ],
 "vir-hav": [
  "n-hav"
 ],
 "vir-hbv": [
  "n-hbv",
  "n-hbv2"
 ],
 "vir-hcv": [
  "n-hcv",
  "n-hcv2",
  "n-chr"
 ],
 "vir-other": [
  "n-cmv",
  "n-hsv"
 ],
 "inf-other": [
  "n-qfever"
 ],
 "inf-parasite": [
  "n-echino",
  "n-clon",
  "n-gross-eh"
 ],
 "ai-aih": [
  "n-aih",
  "n-aih2",
  "n-aihlu"
 ],
 "ai-pbc": [
  "n-pbc",
  "n-pbc2",
  "n-pbclu"
 ],
 "ai-psc": [
  "n-pbcpsc",
  "n-psc",
  "n-psclu"
 ],
 "bil-obstruct": [
  "n-obs",
  "n-cholpr"
 ],
 "met-alcohol": [
  "n-alc"
 ],
 "met-masld": [
  "n-steatlu",
  "n-nash",
  "n-nash2"
 ],
 "met-drug": [
  "n-drug"
 ],
 "met-hh": [
  "n-hh",
  "n-hh2",
  "n-iron"
 ],
 "met-wilson": [
  "n-wilson",
  "n-wilson2"
 ],
 "met-a1at": [
  "n-a1at",
  "n-a1at2"
 ],
 "met-hyperbili": [
  "n-dj",
  "n-dj2"
 ],
 "tx-pres": [
  "n-pres"
 ],
 "tx-rej": [
  "n-acr"
 ]
};
const ORDER: string[] = [
 "nl-anatomy",
 "nl-injury",
 "nl-grading",
 "vir-hav",
 "vir-hbv",
 "vir-hcv",
 "vir-other",
 "inf-other",
 "inf-parasite",
 "met-alcohol",
 "met-masld",
 "met-drug",
 "met-hh",
 "met-wilson",
 "met-a1at",
 "met-hyperbili",
 "ai-aih",
 "ai-pbc",
 "ai-psc",
 "bil-obstruct",
 "tx-pres",
 "tx-rej",
 "tx-gvhd"
];
export const entities: Entity[] = newEntities
  .map((e) => ({ ...e, figs: FIGS[e.id] }))
  .sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
export const groups: string[] = Array.from(new Set(entities.map((e) => e.group)));
export const glance: Record<string, string[]> = {
 "normal": [
  "Hepatocyte plates are one to two cells thick; blood flows from the portal tract (zone 1) to the central vein (zone 3), bile flows the opposite way.",
  "Zone 3 is the most vulnerable to ischemia, acetaminophen, and alcohol; zone 1 is affected first by many viral and toxic injuries.",
  "Portal hepatitis stays inside an intact limiting plate; interface hepatitis spills into the lobule and defines chronic hepatitis activity.",
  "Grade (inflammatory activity) and stage (fibrosis) are reported separately: Scheuer, Batts-Ludwig, METAVIR, or Ishak.",
  "Pattern first: hepatitic, cholestatic, steatotic, storage, vascular, or granulomatous."
 ],
 "viral": [
  "HBV: ground-glass hepatocytes (HBsAg) and sanded nuclei (HBcAg).",
  "HCV triad: steatosis, dense portal lymphoid aggregates, and bile duct damage.",
  "HAV and HEV are fecal-oral and do not progress to chronic hepatitis (except HEV in immunosuppressed patients); HDV needs HBV.",
  "CMV and HSV show viral inclusions; HSV gives geographic hemorrhagic necrosis.",
  "Q fever: fibrin-ring (doughnut) granuloma with a central fat vacuole.",
  "Echinococcus: hydatid cyst with laminated membrane; do not aspirate. Clonorchis: fluke eggs with an operculum, causing biliary fibrosis and cholangiocarcinoma."
 ],
 "metabolic": [
  "Alcoholic hepatitis = steatohepatitis plus neutrophils, with Mallory-Denk bodies and zone 3 pericellular fibrosis.",
  "MASLD/MASH (formerly NAFLD/NASH): steatosis, ballooning, and lobular inflammation in a metabolic setting; stage fibrosis separately.",
  "Hemochromatosis: HFE C282Y or H63D; periportal hepatocellular iron; check the iron stain.",
  "Wilson disease: ATP7B; copper by rhodanine, orcein for copper-associated protein; mimics chronic hepatitis with fewer plasma cells.",
  "A1AT deficiency: periportal PAS-diastase-resistant globules; PiZZ has the worst prognosis.",
  "Dubin-Johnson: conjugated hyperbilirubinemia with a black liver and pigment granules."
 ],
 "immune": [
  "AIH: interface hepatitis with abundant plasma cells; often already severe at presentation.",
  "PBC: florid duct lesion in small intrahepatic ducts; AMA positive; mostly middle-aged women.",
  "PSC: concentric periductal (onion-skin) fibrosis and large-duct beading; UC association; cholangiocarcinoma risk.",
  "Large duct obstruction and ascending cholangitis show portal edema, ductular reaction, and neutrophils in ducts."
 ],
 "transplant": [
  "Preservation-reperfusion injury: perivenular ballooning with cholestasis, hepatocyte necrosis, and neutrophils in the first weeks.",
  "Acute cellular rejection requires the triad: mixed portal infiltrate, bile duct damage, and venous endotheliitis.",
  "Chronic rejection: bile duct loss (ductopenia) and obliterative arteriopathy.",
  "GVHD: bile duct damage in acute disease; ductopenia with portal inflammation in chronic disease."
 ]
};
export const meta = {
 "imgBase": "/images/liver-non-neoplastic/",
 "breadcrumb": "PathologyGPS / GI & Liver / Liver Non-Neoplastic",
 "title": "Liver Non-Neoplastic: Hepatitis, Metabolic, Biliary, and Transplant Patterns",
 "subtitle": "Normal liver, patterns of injury, viral and parasitic infection, alcohol and metabolic liver disease, storage disease, autoimmune and biliary disease, and transplant pathology in outline form, with an image atlas.",
 "related": {
  "href": "/liver-tumors",
  "label": "Liver tumors (WHO 6th edition)"
 },
 "ihcLabel": "Special stains and ancillary tests",
 "geneticsLabel": "Genetics and serology",
 "searchPlaceholder": "e.g. ground glass, Mallory, hemochromatosis, rhodanine, PBC, rejection...",
 "defaultOpen": [
  "nl-injury",
  "vir-hbv",
  "met-masld"
 ],
 "footer": "Based on lectures by Z. Pan, MD, PhD (Yale) and J. Huang (NYU), \"Liver Pathology\" (2018); D. Cardona, MD (Duke), \"Fundamental Liver Pathology, Part 1\" (2011); Y. Lu, \"Basics of Liver Pathology\" (2018). Each figure lists its source; the original image source is not stated on most slides. Nomenclature is updated to current usage: metabolic dysfunction-associated steatotic liver disease (MASLD) and steatohepatitis (MASH) replace NAFLD and NASH, and primary biliary cholangitis replaces primary biliary cirrhosis; these updates are not from the lectures. Confirm with current guidelines, institutional protocols, and clinical correlation. Liver tumors are on the companion page."
} as {imgBase:string;breadcrumb:string;title:string;subtitle:string;related?:{href:string;label:string};ihcLabel:string;geneticsLabel:string;searchPlaceholder:string;defaultOpen:string[];footer:string};
export const sections: SectionDef[] = [
 {
  "id": "normal",
  "n": 1,
  "label": "Normal Liver and Injury Patterns",
  "sub": "Architecture, zones, patterns of injury, grading and staging",
  "panels": [
   {
    "id": "p-zones",
    "link": "Zones and vulnerability",
    "half": true,
    "title": "Acinar zones and typical vulnerability",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Zone",
       "Location",
       "Typical injury or feature"
      ],
      "rows": [
       [
        "Zone 1",
        "Periportal; richest in oxygen",
        "Interface hepatitis; early iron deposition; periportal necrosis in eclampsia; A1AT globules; bile duct injury"
       ],
       [
        "Zone 2",
        "Midzonal",
        "Midzonal necrosis in yellow fever; intermediate"
       ],
       [
        "Zone 3",
        "Perivenular; lowest oxygen; glutamine synthetase positive",
        "Ischemia, congestion, acetaminophen, alcohol and MASH injury; bridging necrosis between central veins"
       ]
      ],
      "min": 420
     }
    ]
   },
   {
    "id": "p-patterns",
    "link": "Patterns of injury",
    "half": true,
    "title": "Patterns of liver injury",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Pattern",
       "Key findings",
       "Examples"
      ],
      "rows": [
       [
        "Hepatitic",
        "Lobular and portal inflammation, hepatocyte injury",
        "Viral hepatitis, AIH, drug injury"
       ],
       [
        "Cholestatic",
        "Bile plugs, ductular reaction, duct injury",
        "PBC, PSC, obstruction, drugs"
       ],
       [
        "Steatotic",
        "Macro- or microvesicular fat",
        "Alcohol, MASLD, drugs, Reye syndrome"
       ],
       [
        "Storage / deposition",
        "Pigment, iron, copper, globules",
        "Hemochromatosis, Wilson, A1AT, Dubin-Johnson"
       ],
       [
        "Granulomatous",
        "Epithelioid granulomas, fibrin-ring granulomas",
        "PBC, sarcoidosis, TB, Q fever"
       ]
      ],
      "min": 460
     }
    ]
   },
   {
    "id": "p-scoring",
    "link": "Grading and staging systems",
    "title": "Grading and staging of chronic hepatitis",
    "blocks": [
     {
      "t": "table",
      "head": [
       "System",
       "Grade (activity)",
       "Stage (fibrosis)"
      ],
      "rows": [
       [
        "Scheuer",
        "0 to 4 for portal-periportal activity and 0 to 4 for lobular activity",
        "0 to 4"
       ],
       [
        "Batts-Ludwig",
        "Grades 1 to 4 (minimal to severe)",
        "Stages 1 to 4 (portal fibrosis to cirrhosis)"
       ],
       [
        "METAVIR",
        "A0 to A3",
        "F0 to F4 (F4 cirrhosis)"
       ],
       [
        "Ishak (modified HAI)",
        "0 to 18",
        "0 to 6 (6 = cirrhosis)"
       ]
      ],
      "min": 520
     },
     {
      "t": "note",
      "text": "Grade and stage are separate parameters: report both, and add the etiology when known.",
      "lead": "Practical point:"
     }
    ]
   },
   {
    "id": "p-serum",
    "link": "Serum markers",
    "title": "Liver tests and what they suggest",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Test",
       "Pattern",
       "Comment"
      ],
      "rows": [
       [
        "AST and ALT",
        "Hepatocellular injury",
        "Alcohol: AST:ALT usually at least 2:1; viral hepatitis: ALT more than AST"
       ],
       [
        "ALP and GGT",
        "Cholestasis or bile duct injury",
        "GGT confirms a hepatic source of ALP"
       ],
       [
        "Bilirubin",
        "Conjugated vs unconjugated",
        "Conjugated hyperbilirubinemia: Dubin-Johnson, Rotor, cholestasis; unconjugated: Gilbert, Crigler-Najjar, hemolysis"
       ],
       [
        "Albumin and PT/INR",
        "Synthetic function",
        "Low albumin and prolonged PT indicate chronic or severe liver failure"
       ],
       [
        "Ammonia",
        "Hepatic encephalopathy",
        "Elevated in severe hepatic dysfunction"
       ]
      ],
      "min": 620
     }
    ]
   }
  ]
 },
 {
  "id": "viral",
  "n": 2,
  "label": "Viral and Infectious",
  "sub": "Hepatitis A to E, other viruses, Q fever, parasites",
  "panels": [
   {
    "id": "p-hepatitis-cmp",
    "link": "Hepatitis A to E",
    "title": "Viral hepatitis: comparison",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Virus",
       "Transmission",
       "Chronicity",
       "Histologic clues"
      ],
      "rows": [
       [
        "HAV",
        "Fecal-oral",
        "None",
        "Acute lobular hepatitis, cholestasis, zone 1 predominant, plasma cells in portal tracts"
       ],
       [
        "HBV",
        "Blood, sexual, perinatal",
        "Adults about 5 to 10%; infants most",
        "Ground-glass hepatocytes (HBsAg); sanded nuclei (HBcAg)"
       ],
       [
        "HCV",
        "Blood",
        "About 75%",
        "Steatosis, lymphoid aggregates, bile duct damage"
       ],
       [
        "HDV",
        "Requires HBV (co- or superinfection)",
        "Chronic with superinfection",
        "Severe activity; delta antigen IHC"
       ],
       [
        "HEV",
        "Fecal-oral",
        "Chronic in immunosuppressed (genotype 3)",
        "Acute hepatitis; severe in pregnancy"
       ]
      ],
      "min": 760
     }
    ]
   },
   {
    "id": "p-hbv-patterns",
    "link": "HBV serology",
    "half": true,
    "title": "HBV: ground glass versus sanded nuclei",
    "blocks": [
     {
      "t": "bullets",
      "items": [
       "Ground-glass hepatocytes: HBsAg accumulation in the endoplasmic reticulum; chronic phase; confirm with HBsAg stain or orcein.",
       "Sanded nuclei: HBcAg-filled nuclei with homogeneous glassy appearance; correlates with active replication.",
       "Core antigen in the cytoplasm suggests higher activity; surface antigen alone suggests low replication.",
       "Ground-glass change from drugs or storage (Lafora, fibrinogen) is HBsAg negative."
      ]
     }
    ]
   },
   {
    "id": "p-hcv-notes",
    "link": "HCV notes",
    "half": true,
    "title": "HCV: practical points",
    "blocks": [
     {
      "t": "bullets",
      "items": [
       "Triad: steatosis (especially genotype 3), portal lymphoid aggregates or follicles, and bile duct damage.",
       "Fibrosis stage drives management; grade and stage with a standard system.",
       "Persistent infection is common (about 75%); extrahepatic manifestations include cryoglobulinemia."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "metabolic",
  "n": 3,
  "label": "Metabolic, Toxic, and Storage",
  "sub": "Alcohol, MASLD/MASH, drugs, iron, copper, A1AT, hyperbilirubinemia",
  "panels": [
   {
    "id": "p-storage",
    "link": "Iron, copper, A1AT compared",
    "title": "Hemochromatosis, Wilson disease, and A1AT deficiency compared",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Feature",
       "Hemochromatosis",
       "Wilson disease",
       "A1AT deficiency"
      ],
      "rows": [
       [
        "Gene / inheritance",
        "HFE C282Y or H63D; AR",
        "ATP7B; AR",
        "SERPINA1 (PiZZ worst); codominant"
       ],
       [
        "Special stain",
        "Prussian blue (iron)",
        "Rhodanine or rubeanic acid (copper); orcein or aldehyde fuchsin for copper-associated protein",
        "PAS with diastase (globules); A1AT IHC"
       ],
       [
        "Pattern",
        "Periportal hepatocellular iron; Kupffer cell iron suggests transfusion",
        "Steatosis, glycogenated nuclei, Mallory hyaline; chronic hepatitis or cirrhosis",
        "Periportal round eosinophilic globules (1 to 10 microns)"
       ],
       [
        "Complications",
        "Cirrhosis; HCC in about 15% (lecture)",
        "Liver failure, neuropsychiatric disease; Kayser-Fleischer rings",
        "Emphysema, cirrhosis, HCC"
       ],
       [
        "Diagnosis",
        "Iron studies, HFE genotype",
        "Ceruloplasmin, urine copper, hepatic copper",
        "Serum A1AT level and phenotype (isoelectric focusing)"
       ]
      ],
      "min": 900
     }
    ]
   },
   {
    "id": "p-masld",
    "link": "MASLD scoring",
    "half": true,
    "title": "MASLD/MASH: terminology and scoring",
    "blocks": [
     {
      "t": "bullets",
      "items": [
       "Terminology: metabolic dysfunction-associated steatotic liver disease (MASLD) and steatohepatitis (MASH) replace NAFLD and NASH; alcohol-related disease is separate (MetALD describes overlap).",
       "NAFLD Activity Score: steatosis 0 to 3, lobular inflammation 0 to 3, ballooning 0 to 2; a score of 5 or more correlates with steatohepatitis and 2 or less does not.",
       "Fibrosis stage 0 to 4 is scored separately (zone 3 perisinusoidal fibrosis first)."
      ]
     }
    ]
   },
   {
    "id": "p-alc-masld",
    "link": "Alcohol vs MASH",
    "half": true,
    "title": "Alcohol-related versus MASH: practical distinction",
    "blocks": [
     {
      "t": "bullets",
      "items": [
       "Histology overlaps; clinical history decides. Alcohol: heavier neutrophilic infiltrate, more prominent Mallory-Denk bodies, sclerosing hyaline necrosis, AST:ALT at least 2:1.",
       "MASH: metabolic syndrome, diabetes, obesity; milder inflammation; glycogenated nuclei and portal changes are common.",
       "Cirrhosis can burn out steatosis, so absence of fat does not exclude either etiology."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "immune",
  "n": 4,
  "label": "Autoimmune and Biliary",
  "sub": "AIH, PBC, PSC, obstruction",
  "panels": [
   {
    "id": "p-pbc-psc",
    "link": "PBC vs PSC",
    "title": "Primary biliary cholangitis versus primary sclerosing cholangitis",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Feature",
       "PBC",
       "PSC"
      ],
      "rows": [
       [
        "Age and sex",
        "Middle-aged women (about 90%)",
        "Young to middle-aged men (about 65%)"
       ],
       [
        "Ducts affected",
        "Small intrahepatic bile ducts",
        "Large bile ducts (intra- and extrahepatic), beading on cholangiogram"
       ],
       [
        "Serology",
        "AMA positive (about 90%, PDH-E2); IgM elevated",
        "pANCA often positive; AMA negative"
       ],
       [
        "Associations",
        "Other autoimmune diseases",
        "Ulcerative colitis (about 75%)"
       ],
       [
        "Biopsy",
        "Florid duct lesion (lymphocytic or granulomatous duct destruction) with ductular reaction",
        "Concentric periductal (onion-skin) fibrosis; fibro-obliterative duct lesion"
       ],
       [
        "Complication",
        "Cirrhosis",
        "Cirrhosis; increased risk of cholangiocarcinoma"
       ]
      ],
      "min": 620
     }
    ]
   },
   {
    "id": "p-aih-serology",
    "link": "AIH types",
    "half": true,
    "title": "Autoimmune hepatitis: types and serology",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Type",
       "Antibodies",
       "Comment"
      ],
      "rows": [
       [
        "1",
        "ANA, anti-smooth muscle",
        "Most common; adults and children"
       ],
       [
        "2",
        "Anti-LKM1, anti-LC1",
        "Children and young adults; often aggressive"
       ],
       [
        "3",
        "Anti-SLA/LP",
        "Often grouped with type 1"
       ]
      ],
      "min": 420
     },
     {
      "t": "text",
      "text": "All types: raised IgG, interface hepatitis with plasma cells, response to immunosuppression. Exclude drug-induced AIH-like injury."
     }
    ]
   }
  ]
 },
 {
  "id": "transplant",
  "n": 5,
  "label": "Transplant and GVHD",
  "sub": "Preservation injury, rejection, graft-versus-host disease",
  "panels": [
   {
    "id": "p-rejection",
    "link": "Rejection types",
    "title": "Liver allograft rejection",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Type",
       "Timing",
       "Histology"
      ],
      "rows": [
       [
        "Hyperacute",
        "Hours to days; preformed antibodies",
        "Hemorrhagic necrosis, vascular thrombosis"
       ],
       [
        "Acute cellular",
        "Days to weeks (often 1 to 3 weeks)",
        "Triad: mixed portal infiltrate with activated lymphocytes and eosinophils; bile duct damage; venous endotheliitis"
       ],
       [
        "Chronic",
        "Months to years",
        "Ductopenia (loss of more than half of portal tracts' ducts); obliterative arteriopathy with foam cells; perivenular fibrosis"
       ]
      ],
      "min": 620
     }
    ]
   }
  ]
 }
];
export const figures: Fig[] = [
 {
  "id": "n-gross",
  "file": "n-gross.jpg",
  "caption": "Normal liver, gross: adult weight 1400 to 1600 g; right, left, caudate, and quadrate lobes.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 3; original image source not stated on the slide."
 },
 {
  "id": "n-blood",
  "file": "n-blood.jpg",
  "caption": "Dual blood supply: portal vein and hepatic artery enter at the hilum with the common bile duct; blood leaves through the hepatic veins to the inferior vena cava. Surgical segments: 1 caudate, 2 to 4 left, 5 to 8 right.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 4; original image source not stated on the slide."
 },
 {
  "id": "n-portal",
  "file": "n-portal.jpg",
  "caption": "Portal tract on H&E (outlined on the lecture slide) with the surrounding periportal hepatocytes.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 5; original image source not stated on the slide."
 },
 {
  "id": "n-acinus",
  "file": "n-acinus.jpg",
  "caption": "Lobule and acinus: blood flows from portal tract to central vein; bile flows the opposite way. Acinar zone 1 is periportal (oxygen-rich), zone 3 perivenular (oxygen-poor).",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 6; original image source not stated on the slide."
 },
 {
  "id": "n-lobule",
  "file": "n-lobule.jpg",
  "caption": "Lobular anatomy diagrams: periportal (zone 1), midzonal, and centrilobular (zone 3) hepatocytes; glutamine synthetase marks the 1 to 3 hepatocytes around the central vein.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slides 5, 4; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-cardlob",
  "file": "n-cardlob.jpg",
  "caption": "Lobular architecture: hepatocyte plates 1 to 2 cells thick, sinusoids with Kupffer and stellate cells, bile canaliculi draining to the canals of Hering and bile ducts.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 8; original image source not stated on the slide."
 },
 {
  "id": "n-lineage",
  "file": "n-lineage.jpg",
  "caption": "Hepatocyte and cholangiocyte lineages: CK8 and CK18 mark hepatocytes; CK7 and CK19 mark cholangiocytes (exceptions: fibrolamellar carcinoma CK7 positive; scirrhous HCC CK7/CK19 positive).",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 3; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-portalint",
  "file": "n-portalint.jpg",
  "caption": "Portal hepatitis (inflammation confined by an intact limiting plate) versus interface hepatitis (inflammation spilling into the lobule with an irregular, eroded plate).",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 9; original image source not stated on the slide."
 },
 {
  "id": "n-patterns",
  "file": "n-patterns.jpg",
  "caption": "Hepatitis patterns: active hepatitis B, spotty necrosis and cholestasis, portal inflammation, lobular inflammation, and interface hepatitis.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 12; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-steat",
  "file": "n-steat.jpg",
  "caption": "Macrovesicular steatosis (large droplets, nucleus pushed aside) versus microvesicular steatosis (fine droplets; Reye syndrome, fatty liver of pregnancy).",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 10; original image source not stated on the slide."
 },
 {
  "id": "n-balloon",
  "file": "n-balloon.jpg",
  "caption": "Ballooned hepatocytes with Mallory-Denk bodies (steatohepatitis) versus an acidophil (Councilman) body, the term used in liver for an apoptotic hepatocyte.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 11; original image source not stated on the slide."
 },
 {
  "id": "n-chol",
  "file": "n-chol.jpg",
  "caption": "Hepatocellular (intracellular) cholestasis versus canalicular bile plugs.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 12; original image source not stated on the slide."
 },
 {
  "id": "n-acute",
  "file": "n-acute.jpg",
  "caption": "Acute hepatitis (lecture section): lobular disarray with inflammation and injured hepatocytes; the last panel is a special stain of the same specimen type.",
  "credit": "Lu Y, \"Basics of Liver Pathology\" (2018 lecture), slides 15, 16, 17, 18; the slide has no caption or image source."
 },
 {
  "id": "n-grade",
  "file": "n-grade.jpg",
  "caption": "Grading of chronic hepatitis (Scheuer: portal-periportal activity and lobular activity) and METAVIR fibrosis stages (F0 to F4).",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slides 9, 10; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-batts",
  "file": "n-batts.jpg",
  "caption": "Batts-Ludwig diagrams of necroinflammatory activity (grades 1 to 4) and of progression of scarring (stages 1 to 4).",
  "credit": "Lu Y, \"Basics of Liver Pathology\" (2018 lecture), slides 27, 28; the slide has no caption or image source."
 },
 {
  "id": "n-trichr",
  "file": "n-trichr.jpg",
  "caption": "Chronic hepatitis with advanced fibrosis: trichrome of a needle biopsy with nodules and fibrous septa (left) and portal-periportal inflammation on H&E (right).",
  "credit": "Lu Y, \"Basics of Liver Pathology\" (2018 lecture), slides 26, 20; the slide has no caption or image source."
 },
 {
  "id": "n-hav",
  "file": "n-hav.jpg",
  "caption": "Hepatitis A: acute lobular hepatitis with lobular disarray and inflammation; inset shows an injured hepatocyte. No progression to chronic hepatitis.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 20; original image source not stated on the slide."
 },
 {
  "id": "n-hbv",
  "file": "n-hbv.jpg",
  "caption": "Hepatitis B: ground-glass hepatocytes (arrows) with HBV core antigen and surface antigen immunostains.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 21; original image source not stated on the slide."
 },
 {
  "id": "n-hbv2",
  "file": "n-hbv2.jpg",
  "caption": "Chronic hepatitis B: ground-glass cytoplasm (HBsAg) and sanded nuclei (HBcAg).",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slides 13, 15; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-hcv",
  "file": "n-hcv.jpg",
  "caption": "Hepatitis C: portal lymphoid infiltrate (PT) with interface activity; inset shows a lobular acidophil body.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 22; original image source not stated on the slide."
 },
 {
  "id": "n-hcv2",
  "file": "n-hcv2.jpg",
  "caption": "Chronic hepatitis C triad: steatosis (1), dense portal lymphoid aggregates or follicles (2), and bile duct damage (3).",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 17; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-chr",
  "file": "n-chr.jpg",
  "caption": "Chronic viral hepatitis (lecture section): portal and periportal inflammation with a lymphoid aggregate.",
  "credit": "Lu Y, \"Basics of Liver Pathology\" (2018 lecture), slides 21, 25; the slide has no caption or image source."
 },
 {
  "id": "n-cmv",
  "file": "n-cmv.jpg",
  "caption": "CMV hepatitis: viral inclusions in hepatocytes and an immunostain inset.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 19; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-hsv",
  "file": "n-hsv.jpg",
  "caption": "Herpes simplex hepatitis: geographic hemorrhagic necrosis with ground-glass nuclei and chromatin margination and molding at the necrosis periphery.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 21; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-qfever",
  "file": "n-qfever.jpg",
  "caption": "Q fever (Coxiella burnetii): fibrin-ring (doughnut) granulomas with a central fat vacuole, a middle layer of histiocytes and lymphocytes, and a peripheral fibrin ring.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 22; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-echino",
  "file": "n-echino.jpg",
  "caption": "Echinococcus: life cycle, hydatid cyst with laminated membrane, and hooklets (PAS and acid-fast stains help identify hooklets).",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 23; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-clon",
  "file": "n-clon.jpg",
  "caption": "Clonorchis sinensis and Opisthorchis viverrini: adult fluke and ovoid egg with a prominent operculum with shoulders and an abopercular knob.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 26; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-gross-eh",
  "file": "n-gross-eh.jpg",
  "caption": "Echinococcal cysts, gross: cut liver with cysts containing laminated membrane and cyst contents.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 24; original image source not stated on the slide."
 },
 {
  "id": "n-aih",
  "file": "n-aih.jpg",
  "caption": "Autoimmune hepatitis: interface and lobular hepatitis with bridging necrosis and abundant plasma cells and eosinophils.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 29; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-aih2",
  "file": "n-aih2.jpg",
  "caption": "Autoimmune hepatitis: portal plus interface hepatitis with blurred limiting plate; high power shows a sea of plasma cells.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 27; original image source not stated on the slide."
 },
 {
  "id": "n-aihlu",
  "file": "n-aihlu.jpg",
  "caption": "Autoimmune hepatitis (lecture section): portal and interface inflammation and a dense lymphoplasmacytic-type infiltrate.",
  "credit": "Lu Y, \"Basics of Liver Pathology\" (2018 lecture), slides 55, 56, 59; the slide has no caption or image source."
 },
 {
  "id": "n-pbc",
  "file": "n-pbc.jpg",
  "caption": "Primary biliary cholangitis: florid duct lesion and granuloma; PSC shown for contrast with concentric periductal fibrosis (\"onion skin\").",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 33; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-pbc2",
  "file": "n-pbc2.jpg",
  "caption": "Primary biliary cholangitis: portal inflammation with lymphocytic destruction of a bile duct epithelium (high power at right).",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 53; original image source not stated on the slide."
 },
 {
  "id": "n-pbclu",
  "file": "n-pbclu.jpg",
  "caption": "Biliary tract disease (lecture section): granulomatous portal inflammation and duct injury.",
  "credit": "Lu Y, \"Basics of Liver Pathology\" (2018 lecture), slides 41, 42, 43; the slide has no caption or image source."
 },
 {
  "id": "n-pbcpsc",
  "file": "n-pbcpsc.jpg",
  "caption": "PBC versus PSC comparison with representative histology.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 32; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-psc",
  "file": "n-psc.jpg",
  "caption": "Primary sclerosing cholangitis: concentric periductal fibrosis (onion skin) on H&E and special stains, progressing to a fibrous scar.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 56; original image source not stated on the slide."
 },
 {
  "id": "n-psclu",
  "file": "n-psclu.jpg",
  "caption": "Periductal fibrosis and portal changes (lecture biliary section; the last panel is a special stain).",
  "credit": "Lu Y, \"Basics of Liver Pathology\" (2018 lecture), slides 45, 46, 47; the slide has no caption or image source."
 },
 {
  "id": "n-obs",
  "file": "n-obs.jpg",
  "caption": "Large duct obstruction with ascending cholangitis: neutrophils in the bile duct lumen and wall.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 58; original image source not stated on the slide."
 },
 {
  "id": "n-cholpr",
  "file": "n-cholpr.jpg",
  "caption": "Cholestatic liver injury (lecture section): multinucleated hepatocytes with bile pigment, and portal expansion with ductular reaction.",
  "credit": "Lu Y, \"Basics of Liver Pathology\" (2018 lecture), slides 48, 49, 50; the slide has no caption or image source."
 },
 {
  "id": "n-alc",
  "file": "n-alc.jpg",
  "caption": "Alcohol-related steatohepatitis: steatosis, ballooning, Mallory-Denk bodies, neutrophils, and zone 3 pericellular (chicken-wire) fibrosis on trichrome.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 31; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-steatlu",
  "file": "n-steatlu.jpg",
  "caption": "Macrovesicular steatosis (left) and steatohepatitis with ballooned hepatocytes (right).",
  "credit": "Lu Y, \"Basics of Liver Pathology\" (2018 lecture), slides 30, 34; the slide has no caption or image source."
 },
 {
  "id": "n-nash",
  "file": "n-nash.jpg",
  "caption": "Steatohepatitis: ballooning and fibrosis; trichrome shows the perisinusoidal (pericellular) fibrosis pattern starting in zone 3.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 33; original image source not stated on the slide."
 },
 {
  "id": "n-nash2",
  "file": "n-nash2.jpg",
  "caption": "Steatohepatitis (lecture section): ballooned hepatocytes, and trichrome stains showing pericellular fibrosis progressing to bridging fibrosis.",
  "credit": "Lu Y, \"Basics of Liver Pathology\" (2018 lecture), slides 31, 32, 36, 37; the slide has no caption or image source."
 },
 {
  "id": "n-drug",
  "file": "n-drug.jpg",
  "caption": "Drug injury: acetaminophen (zone 3 coagulative necrosis with residual portal tract) versus methotrexate (steatohepatitis with anisonucleosis).",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 35; original image source not stated on the slide."
 },
 {
  "id": "n-hh",
  "file": "n-hh.jpg",
  "caption": "Hereditary hemochromatosis: gross cirrhotic liver with dark-brown pigment and hepatocellular iron on H&E.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 34; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-hh2",
  "file": "n-hh2.jpg",
  "caption": "Hereditary hemochromatosis: coarse brown hepatocellular pigment on H&E and diffuse blue iron deposits on Prussian blue.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 41; original image source not stated on the slide."
 },
 {
  "id": "n-iron",
  "file": "n-iron.jpg",
  "caption": "Iron homeostasis: the HFE/transferrin receptor complex promotes hepcidin secretion; hepcidin inhibits duodenal iron absorption and promotes macrophage iron storage.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 36; original image source not stated on the slide."
 },
 {
  "id": "n-wilson",
  "file": "n-wilson.jpg",
  "caption": "Wilson disease: EM (abnormal mitochondria, fish-mouth canaliculi), steatosis and glycogenated nuclei on H&E, and a Kayser-Fleischer ring.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 36; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-wilson2",
  "file": "n-wilson2.jpg",
  "caption": "Wilson disease: rhodanine stain highlights copper granules in hepatocytes.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 47; original image source not stated on the slide."
 },
 {
  "id": "n-a1at",
  "file": "n-a1at.jpg",
  "caption": "Alpha-1-antitrypsin deficiency: periportal round PAS-diastase-positive globules in hepatocytes.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 38; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-a1at2",
  "file": "n-a1at2.jpg",
  "caption": "Alpha-1-antitrypsin deficiency: eosinophilic cytoplasmic globules on H&E, PAS-diastase, and A1AT immunostain.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 45; original image source not stated on the slide."
 },
 {
  "id": "n-dj",
  "file": "n-dj.jpg",
  "caption": "Dubin-Johnson syndrome: black liver on gross examination and coarse dark pigment granules in centrilobular hepatocytes.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 41; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-dj2",
  "file": "n-dj2.jpg",
  "caption": "Dubin-Johnson syndrome: coarse brown pigment in hepatocytes, and core biopsies compared with normal.",
  "credit": "Diana Cardona, MD, \"Fundamental Liver Pathology, Part 1\" (June 15, 2011), slide 60; original image source not stated on the slide."
 },
 {
  "id": "n-pres",
  "file": "n-pres.jpg",
  "caption": "Preservation-reperfusion injury: perivenular ballooning with cholestasis, neutrophil-rich hepatocyte necrosis, and confluent centrilobular necrosis.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 72; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "n-acr",
  "file": "n-acr.jpg",
  "caption": "Acute cellular rejection: mixed portal infiltrate with activated lymphocytes and eosinophils, ductulitis, and portal venulitis/endotheliitis.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slides 74, 75; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 }
];
