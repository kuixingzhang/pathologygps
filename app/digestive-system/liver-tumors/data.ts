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

type Item = {
  name: string;
  group: string;
  behavior: string;
  clinical: string[];
  criteria: string[];
  histology: string[];
  ihc: string[];
  molecular: string[];
  differential: [string, string][];
  pitfalls: string[];
};

const baseItems: Item[] = [
  {
    name: "Focal nodular hyperplasia (FNH)",
    group: "Benign",
    behavior: "Non-neoplastic; no malignant potential",
    clinical: [
      "Usually solitary and incidental; may occur at any hepatic site.",
      "Predominantly affects middle-aged women (female-to-male ratio approximately 9:1).",
      "Large lesions may cause abdominal pain or compression; hemorrhage is not an established risk.",
    ],
    criteria: [
      "Unencapsulated, nodular hepatocellular lesion.",
      "Fibrous septa and/or central stellate scar with dystrophic vessels.",
      "No cytoarchitectural features of malignancy.",
      "A map-like (geographic) glutamine synthetase (GS) staining pattern is desirable.",
    ],
    histology: [
      "Benign hepatocytes form nodules, usually in plates one to two cells thick.",
      "Central scar and radiating fibrous septa contain large dystrophic vessels and numerous small arteries.",
      "Arteries are not accompanied by portal veins or bile ducts.",
      "Ductular reaction is common at the interface of fibrous septa and hepatocellular nodules.",
      "Cholestatic changes, steatosis, or large-cell change may be present.",
    ],
    ihc: [
      "GS shows broad, anastomosing, map-like areas of staining.",
      "CK7 and CK19 highlight the ductular reaction.",
      "CD34 may show patchy to diffuse sinusoidal staining.",
      "SAA and CRP are generally not diffusely expressed; focal or periseptal staining can occur.",
    ],
    molecular: [
      "FNH is polyclonal and lacks the pathogenic driver mutations characteristic of HCA.",
      "WNT pathway activation is focal and occurs without CTNNB1 or AXIN1 mutation.",
    ],
    differential: [
      [
        "Inflammatory HCA",
        "Usually lacks map-like GS staining and shows diffuse SAA and/or CRP; sinusoidal dilatation and isolated arteries favor HCA.",
      ],
      [
        "β-catenin–activated HCA",
        "Usually shows diffuse or mutation-pattern GS staining; CTNNB1 mutation supports HCA.",
      ],
      [
        "Well-differentiated HCC",
        "Cytologic/architectural atypia and reticulin disruption favor HCC; diffuse GS and GPC3 support HCC.",
      ],
    ],
    pitfalls: [
      "A limited biopsy may not show the full map-like GS pattern.",
      "Do not label a CTNNB1-mutated nodule with diffuse GS as FNH-like; classify it as β-catenin–activated HCA or an atypical hepatocellular neoplasm as appropriate.",
    ],
  },
  {
    name: "Hepatocellular adenoma (HCA)",
    group: "Benign",
    behavior:
      "Benign; subtype-dependent hemorrhage and malignant transformation risk",
    clinical: [
      "About 85% occur in women of childbearing age; oral contraceptive exposure is a major risk factor.",
      "Associated factors include obesity/metabolic syndrome, anabolic steroids, glycogen storage disease, and other inherited disorders.",
      "Usually incidental; may present with abdominal pain, palpable mass, or hemorrhage.",
      "Hemorrhage occurs in approximately 20–25%; malignant transformation is uncommon (approximately 4–8%) and occurs mainly in men.",
      "Multiple lesions (>10) are termed hepatocellular adenomatosis.",
    ],
    criteria: [
      "Benign hepatocellular neoplasm arising in a non-cirrhotic liver in the usual setting.",
      "Hepatocytes are arranged in plates one to two cells thick, often with unpaired arteries.",
      "Subtype assignment requires integration of morphology, subtype-defining IHC, and molecular findings when indicated.",
      "Assess for atypia, reticulin loss, β-catenin activation, and other features associated with malignant transformation.",
    ],
    histology: [
      "HCA is generally composed of bland hepatocytes in plates one to two cells thick, with occasional pseudoglands.",
      "HNF1A-inactivated HCA: diffuse steatosis, clear or ballooned hepatocytes, and lobulated contours are typical.",
      "Inflammatory HCA: sinusoidal dilatation/congestion, inflammation, thick arteries, and variable ductular reaction; steatosis may occur.",
      "β-catenin–activated HCA: no specific H&E pattern; pseudoglands, irregular nuclei, pigment, or abnormal vessels may occur.",
      "β-catenin–activated inflammatory HCA combines inflammatory morphology with β-catenin pathway activation.",
      "Sonic hedgehog HCA: bland, often small hepatocytes with clear or retracted eosinophilic cytoplasm; hemorrhagic foci and blood-filled or empty cavities are frequent.",
      "Unclassified HCA lacks defining morphologic, immunophenotypic, or molecular features of the recognized subtypes.",
    ],
    ihc: [
      "HNF1A-inactivated HCA: complete loss of L-FABP in lesional hepatocytes.",
      "Inflammatory HCA: diffuse SAA and CRP expression.",
      "β-catenin–activated HCA: GS pattern reflects the strength and type of pathway activation; nuclear β-catenin may be focal or absent.",
      "Strong β-catenin activation (usually non-Ser45 exon 3 mutation): diffuse homogeneous GS.",
      "Moderate activation (e.g., exon 3 Ser45): diffuse heterogeneous, starry-sky GS; peripheral accentuation may occur.",
      "Weak activation (often exon 7/8 mutation): weak, patchy GS; a strong peripheral rim may occur.",
      "β-catenin–activated inflammatory HCA expresses inflammatory markers and shows a β-catenin activation pattern.",
      "Sonic hedgehog HCA: PTGDS is specific but insensitive; ASS1 is more sensitive but not entirely specific.",
    ],
    molecular: [
      "H-HCA: biallelic HNF1A inactivation; accounts for approximately 30–35% of HCA.",
      "IHCA: activating alterations in the IL6/JAK/STAT3 pathway; approximately 35–40%.",
      "β-HCA: CTNNB1 mutation/deletion activates WNT/β-catenin signaling; approximately 10%.",
      "β-IHCA: combined inflammatory-pathway and CTNNB1 alterations; approximately 10–15%.",
      "shHCA: INHBE deletions generating INHBE::GLI1 fusions; approximately 5–10%.",
      "CTNNB1 exon 3 non-Ser45 mutations carry increased malignant transformation risk; exon 7/8 mutations have low or absent risk in the cited classification.",
      "TERT promoter mutations and HCC-like copy-number alterations support progression/malignant transformation in an appropriate β-catenin–activated lesion.",
      "Unclassified HCA represents fewer than 5% after exclusion of all recognized subtypes.",
    ],
    differential: [
      [
        "FNH",
        "Map-like GS and ductular reaction/fibrous septa favor FNH; diffuse SAA/CRP and absent map-like GS favor IHCA.",
      ],
      [
        "HCC",
        "Thick plates, frequent pseudoglands, small-cell change, mitoses, and reticulin loss/fragmentation favor HCC; GPC3 may support HCC.",
      ],
      [
        "Well-differentiated HCC in β-HCA",
        "If morphology/IHC is equivocal, assess CTNNB1, TERT promoter, and copy-number alterations.",
      ],
      [
        "Epithelioid angiomyolipoma / small vessel neoplasm",
        "Consider a non-epithelial lesion and use lineage-directed markers rather than assuming hepatocellular differentiation.",
      ],
    ],
    pitfalls: [
      "GS is a surrogate for CTNNB1 mutation class, not a perfect substitute for sequencing when the pattern is equivocal or risk assessment changes management.",
      "Nuclear β-catenin can be focal or absent despite pathway activation.",
      "Different HCA subtypes can coexist in one liver; multiple nodules may not share the same subtype.",
      "SAA/CRP and L-FABP subtyping stains do not distinguish HCA from HCC by themselves.",
    ],
  },
  {
    name: "Hepatocellular carcinoma (HCC)",
    group: "Malignant",
    behavior: "Malignant; vascular invasion and metastasis may occur",
    clinical: [
      "Usually arises in a background of chronic liver disease or cirrhosis; chronic viral hepatitis, alcohol-related liver disease, and metabolic dysfunction–associated steatotic liver disease are important settings.",
      "Most common primary liver malignancy (approximately 75–85% of primary liver cancers).",
      "Symptoms include right upper quadrant pain, weight loss, jaundice, hepatomegaly, and worsening ascites; symptomatic disease is often advanced.",
      "No preferential intrahepatic location.",
    ],
    criteria: [
      "Primary malignant epithelial neoplasm with hepatocytic differentiation.",
      "Establish malignancy by architecture and cytology, including thickened plates, pseudoglands, stromal invasion, and/or reticulin framework disruption.",
      "Integrate background liver, imaging, and appropriate hepatocellular and malignancy-associated markers.",
      "Sample heterogeneous areas and assess vascular invasion, satellites, and grade.",
    ],
    histology: [
      "Architectural patterns include trabecular, pseudoglandular, and solid growth.",
      "Thickened trabeculae, often more than two cells thick, and pseudogland formation are common.",
      "Cytologic atypia, small-cell change, increased nuclear-to-cytoplasmic ratio, and mitotic activity support malignancy.",
      "Reticulin loss or fragmentation and stromal invasion are important diagnostic features.",
      "Recognized patterns include macrotrabecular-massive, steatohepatitic, scirrhous, clear cell, fibrolamellar, lymphocyte-rich, and sarcomatoid forms.",
    ],
    ihc: [
      "Arginase-1, HepPar-1, and canalicular polyclonal CEA/CD10 support hepatocellular differentiation.",
      "Glypican-3 supports HCC but has limited sensitivity.",
      "GS may be diffuse in β-catenin–activated HCC.",
      "CK19 expression occurs in a subset and may be associated with a more aggressive phenotype.",
    ],
    molecular: [
      "TERT promoter and CTNNB1 mutations are recurrent alterations.",
      "Other recurrent pathway alterations include TP53 and changes in chromatin-remodeling and oxidative-stress pathways.",
      "Copy-number changes may include gains of 1q, 7q, and 8q and losses of 6p and 17q.",
    ],
    differential: [
      [
        "HCA",
        "HCA usually retains a benign reticulin framework and lacks significant atypia, mitoses, and stromal invasion.",
      ],
      [
        "FNH",
        "Map-like GS, ductular reaction, fibrous septa, and absence of malignant cytology favor FNH.",
      ],
      [
        "Metastatic carcinoma / iCCA",
        "Use morphology, clinical/radiologic correlation, and lineage-directed IHC; hepatocellular markers support HCC.",
      ],
    ],
    pitfalls: [
      "Focal reticulin loss can occur in HCA near hemorrhage or steatosis; interpret with the overall architecture.",
      "CD34 sinusoidal capillarization is not specific for HCC.",
      "GPC3 negativity does not exclude HCC.",
    ],
  },
  {
    name: "Hepatoblastoma (HBL)",
    group: "Malignant",
    behavior: "Malignant pediatric liver tumor",
    clinical: [
      "Predominantly affects infants and young children, usually before 3 years of age.",
      "Often presents as an enlarging abdominal mass or distension; serum AFP is commonly elevated.",
      "Usually arises in an otherwise non-cirrhotic liver.",
    ],
    criteria: [
      "Primary malignant embryonal liver tumor in the appropriate pediatric setting.",
      "Recognize epithelial and/or mixed epithelial-mesenchymal patterns.",
      "Correlate morphology with AFP and the characteristic WNT/β-catenin pathway context.",
    ],
    histology: [
      "Epithelial patterns include fetal, embryonal, and small-cell undifferentiated components.",
      "Fetal areas resemble developing hepatocytes and may be well differentiated or mitotically active.",
      "Embryonal areas show smaller, more basophilic cells in acinar, trabecular, or rosette-like patterns.",
      "Mixed tumors contain mesenchymal elements, including osteoid, cartilage, or fibrous tissue.",
      "Post-treatment specimens may show extensive necrosis, fibrosis, and cystic degeneration.",
    ],
    ihc: [
      "Hepatocellular markers support epithelial differentiation.",
      "Nuclear β-catenin may be present in tumor cells.",
      "IHC should be interpreted with morphology; no single stain is independently diagnostic.",
    ],
    molecular: [
      "CTNNB1 mutations and WNT/β-catenin pathway activation occur in up to approximately 90% of cases.",
      "NFE2L2 mutations (approximately 2–5%) and TERT promoter mutations have been associated with poor prognosis in reported studies.",
    ],
    differential: [
      [
        "HCC in a child",
        "HCC generally shows greater genomic complexity and malignant hepatocellular features; molecular context can help in difficult cases.",
      ],
      [
        "Metastatic neuroblastoma",
        "Clinical history and neuroendocrine/neural markers distinguish neuroblastoma from hepatocellular differentiation.",
      ],
      [
        "Pediatric HCN, NOS",
        "Consider when morphology and molecular findings do not meet criteria for HBL or HCC.",
      ],
    ],
    pitfalls: [
      "Small-cell undifferentiated areas require careful exclusion of other pediatric small round cell tumors.",
      "Treatment effect can markedly alter morphology; review pretreatment material when available.",
    ],
  },
  {
    name: "Bile duct adenoma (BDA)",
    group: "Benign",
    behavior:
      "Benign; malignant transformation not established for classic lesions",
    clinical: [
      "Usually a solitary, incidental, subcapsular nodule (approximately 90%).",
      "Occurs predominantly in adults without a specific sex predilection.",
      "Often discovered during surgery, autopsy, or examination of a resection specimen.",
    ],
    criteria: [
      "Small, nodular proliferation of benign small bile ducts.",
      "Frequent inclusion of portal tracts.",
      "No infiltrative or pushing growth margin.",
    ],
    histology: [
      "Disordered collection of uniform small tubules in fibrous stroma.",
      "Tubules have absent or narrow lumina and are lined by bland cuboidal cells.",
      "Chronic inflammation and collagenization vary in degree.",
      "Portal tracts are typically entrapped within the nodule.",
      "Oncocytic and clear-cell patterns have been described.",
    ],
    ihc: [
      "Biliary epithelium expresses CK7 and CK19.",
      "Ki-67 is low (average approximately 2%; reported not to exceed 10%).",
      "Strong p53 staining is not expected; EZH2 favors carcinoma, whereas p16 expression favors BDA in the cited differential.",
    ],
    molecular: [
      "BRAF p.Val600Glu has been detected in a subset (8 of 15 cases in one cited series); molecular testing is not routinely clinically relevant.",
    ],
    differential: [
      [
        "Small duct iCCA",
        "Invasive growth, larger size, atypia, and higher proliferation favor carcinoma.",
      ],
      [
        "Reactive ductular proliferation",
        "Usually lacks a discrete, circumscribed nodular configuration.",
      ],
      [
        "Von Meyenburg complex / biliary adenofibroma",
        "Look for multiple microhamartomatous cystic ducts or the solid-microcystic architecture and stromal scaffold of adenofibroma.",
      ],
    ],
    pitfalls: [
      "BDA can mimic metastatic adenocarcinoma at frozen section; avoid overcalling a small bland subcapsular nodule.",
      "Albumin in situ hybridization and CRP can be positive and do not independently establish malignancy.",
    ],
  },
  {
    name: "Biliary adenofibroma (BAF)",
    group: "Benign",
    behavior:
      "Benign epithelial neoplasm; rare malignant transformation has been described",
    clinical: [
      "Very rare; fewer than 35 cases had been reported in the cited literature.",
      "May present with abdominal pain or be discovered incidentally.",
      "No preferential location within the liver.",
    ],
    criteria: [
      "Solid-microcystic intrahepatic epithelial neoplasm.",
      "Variably dilated tubular structures lined by non-mucin-secreting biliary epithelium.",
      "Fibrotic stromal scaffolding supports the epithelial component.",
    ],
    histology: [
      "Tubules and variably dilated cystic spaces are lined by bland biliary epithelium.",
      "The intervening stroma forms a conspicuous fibrotic scaffold.",
      "Assess carefully for cytologic atypia, complex architecture, and invasive growth when considering malignant transformation.",
    ],
    ihc: [
      "Epithelial cells show biliary differentiation, typically including CK7 and CK19.",
      "Use IHC to characterize the epithelial component and exclude mimics; no single defining marker is specified in the supplied excerpt.",
    ],
    molecular: [],
    differential: [
      [
        "Bile duct adenoma",
        "BDA is a small, solid nodular proliferation of tightly packed ducts and typically lacks the microcystic architecture and prominent stromal scaffold.",
      ],
      [
        "Von Meyenburg complex",
        "Usually consists of multiple small, bile-containing ductal microhamartomas.",
      ],
      [
        "Mucinous cystic neoplasm",
        "MCN has mucinous epithelium and ovarian-type stroma; BAF is lined by non-mucin-secreting biliary epithelium.",
      ],
    ],
    pitfalls: [
      "The supplied source does not identify a clinically useful molecular test; do not add nonvalidated molecular claims.",
    ],
  },
  {
    name: "Mucinous cystic neoplasm of the liver (MCN)",
    group: "Benign / potentially malignant",
    behavior: "Usually non-invasive; invasive carcinoma occurs in a minority",
    clinical: [
      "Occurs overwhelmingly in women, typically in middle age.",
      "Usually a solitary, large, multilocular cystic mass, most often in the left hepatic lobe.",
      "May cause abdominal pain, fullness, or be found incidentally.",
    ],
    criteria: [
      "Cyst-forming hepatic neoplasm lined by mucin-producing epithelium.",
      "Ovarian-type subepithelial stroma is required for diagnosis.",
      "Assess for dysplasia and associated invasive carcinoma.",
    ],
    histology: [
      "Multiloculated cystic spaces are lined by mucinous columnar or cuboidal epithelium.",
      "Subepithelial ovarian-type stroma is the defining feature and may be inconspicuous in limited samples.",
      "Epithelial dysplasia ranges from low grade to high grade.",
      "Invasive carcinoma, when present, is usually associated with high-grade dysplasia.",
    ],
    ihc: [
      "Ovarian-type stroma commonly expresses ER, PR, and inhibin; stromal markers support the diagnosis.",
      "Epithelial cells express biliary markers such as CK7 and CK19.",
    ],
    molecular: [],
    differential: [
      [
        "Intraductal papillary neoplasm of the bile duct",
        "IPNB communicates with bile ducts and shows intraductal papillary growth; MCN has ovarian-type stroma and usually does not communicate with ducts.",
      ],
      [
        "Simple hepatic cyst",
        "Lacks mucinous neoplastic epithelium and ovarian-type stroma.",
      ],
      [
        "Biliary adenofibroma",
        "BAF has bland non-mucinous biliary epithelium and a fibrotic scaffold, not ovarian-type stroma.",
      ],
    ],
    pitfalls: [
      "Ovarian-type stroma may be focal; extensive sampling is important.",
      "Do not use the obsolete terms biliary cystadenoma or cystadenocarcinoma.",
    ],
  },
  {
    name: "Small duct intrahepatic cholangiocarcinoma (SD-iCCA)",
    group: "Malignant",
    behavior: "Malignant biliary carcinoma",
    clinical: [
      "Usually a peripheral, mass-forming tumor; often diagnosed at a relatively large size.",
      "Approximately half of patients have underlying chronic liver disease or cirrhosis.",
      "Mean age for iCCA overall is approximately 55–75 years; iCCA is more frequent in men.",
      "May be detected during surveillance or resection for suspected HCC.",
    ],
    criteria: [
      "Malignant epithelial neoplasm with biliary differentiation.",
      "Typically composed of small tubules with narrow lumina and no significant mucin production.",
      "Demonstrate infiltrative growth or other unequivocal evidence of malignancy.",
    ],
    histology: [
      "Anastomosing small tubular glands are typical; trabecular, cord-like, solid, or other patterns may coexist.",
      "Tubular lumina are small or slit-like and generally lack significant mucin.",
      "Tumor cells are cuboidal to low columnar with variable nuclear atypia.",
      "Desmoplastic stroma is common; replacement growth can mimic HCC.",
      "Subtypes include cholangiolocellular, ductal plate malformation-like, lymphoepithelioma-like, and solid-tubulocystic patterns.",
    ],
    ihc: [
      "CK7 and CK19 commonly support biliary differentiation.",
      "Albumin RNA in situ hybridization supports a primary hepatic origin in the appropriate context but is not specific for malignancy.",
      "CRP may be expressed and does not by itself distinguish SD-iCCA from benign lesions.",
    ],
    molecular: [
      "IDH1/2 mutations and FGFR2 fusions are characteristic actionable alterations in subsets of small duct iCCA.",
      "BAP1 and other chromatin-remodeling gene alterations occur in subsets.",
      "Molecular profiling can identify therapeutic targets; no molecular test is required for diagnosis.",
    ],
    differential: [
      [
        "HCC",
        "HCC shows hepatocellular differentiation; SD-iCCA shows small glands and biliary phenotype, although replacement growth can mimic trabecular HCC.",
      ],
      [
        "Bile duct adenoma",
        "BDA is small, circumscribed, bland, and noninfiltrative with low proliferation.",
      ],
      [
        "Metastatic adenocarcinoma",
        "Correlate with clinical history and imaging; albumin ISH may support primary hepatic origin but is not definitive alone.",
      ],
    ],
    pitfalls: [
      "Albumin ISH and CRP positivity do not prove carcinoma.",
      "Some SD-iCCAs show trabecular or replacement growth and can mimic HCC.",
    ],
  },
  {
    name: "Large duct intrahepatic cholangiocarcinoma (LD-iCCA)",
    group: "Malignant",
    behavior: "Malignant biliary carcinoma",
    clinical: [
      "Often arises in association with large-duct cholangiopathies, including primary sclerosing cholangitis, hepatolithiasis, and liver-fluke infection.",
      "May present with abdominal pain, weight loss, jaundice, or biliary obstruction.",
      "Upstream bile duct dilatation and periductal growth are more characteristic than in SD-iCCA.",
    ],
    criteria: [
      "Malignant epithelial neoplasm with large-duct biliary differentiation.",
      "Mucin-producing glands and/or large-duct morphology are typical.",
      "Periductal infiltrative growth and desmoplasia support the diagnosis.",
    ],
    histology: [
      "Glandular and papillary structures are lined by mucin-producing columnar cells.",
      "Periductal infiltrative growth, desmoplastic stroma, and perineural/vascular invasion may be present.",
      "Large duct tumors may show biliary intraepithelial neoplasia or intraductal papillary precursor lesions.",
      "Tumor cells often show more abundant mucin than SD-iCCA.",
    ],
    ihc: [
      "CK7 and CK19 support biliary differentiation.",
      "Mucin markers may be expressed; interpret in conjunction with morphology.",
    ],
    molecular: [
      "KRAS and TP53 alterations are frequent in large duct iCCA.",
      "SMAD4 and other alterations may occur; IDH1/2 mutations and FGFR2 fusions are less characteristic than in SD-iCCA.",
    ],
    differential: [
      [
        "SD-iCCA",
        "SD-iCCA typically has small non-mucinous tubules, a peripheral mass-forming pattern, and more frequent IDH1/2 mutations or FGFR2 fusions.",
      ],
      [
        "Metastatic pancreaticobiliary adenocarcinoma",
        "Clinical history, imaging, and anatomic relationship to major ducts are essential.",
      ],
      [
        "Biliary intraepithelial neoplasia / IPNB",
        "Precursor lesions lack destructive stromal invasion.",
      ],
    ],
    pitfalls: [
      "Do not infer large duct type from location alone; integrate growth pattern, mucin production, and clinical context.",
    ],
  },
  {
    name: "Combined hepatocellular-cholangiocarcinoma (cHCC-CCA)",
    group: "Malignant",
    behavior: "Malignant primary liver carcinoma",
    clinical: [
      "Rare; accounts for fewer than 1% of primary liver carcinomas.",
      "Clinical setting and imaging overlap with HCC and SD-iCCA.",
      "Often arises in a background of chronic liver disease; age and sex distribution resemble HCC.",
    ],
    criteria: [
      "Unequivocal hepatocellular and cholangiocytic differentiation must both be present in the same primary liver carcinoma.",
      "Each component must meet the established morphologic criteria for HCC or CCA.",
      "IHC may confirm the respective morphologies but cannot establish the diagnosis without supportive H&E findings.",
      "Estimate the proportion of each component and grade each separately when possible.",
    ],
    histology: [
      "HCC and CCA components may be juxtaposed, intermingled, or show a transition zone.",
      "Hepatocellular areas show characteristic HCC architecture and cytology.",
      "Cholangiocytic areas show glandular differentiation, often with desmoplastic stroma.",
      "Stem-cell-like areas may occur but are not required for diagnosis.",
    ],
    ihc: [
      "Use hepatocellular markers (e.g., arginase-1, HepPar-1) to support hepatocytic areas.",
      "Use biliary markers (e.g., CK7, CK19) to support cholangiocytic areas.",
      "IHC alone, without the corresponding morphologic components, is insufficient.",
    ],
    molecular: [
      "Molecular studies support a shared clonal origin of the two components.",
      "The profile is often closer to HCC, with TERT promoter and CTNNB1 alterations more common than typical iCCA alterations such as KRAS and IDH1.",
    ],
    differential: [
      [
        "HCC with aberrant CK19 expression",
        "Biliary-marker expression alone does not establish a CCA component; unequivocal glandular morphology is required.",
      ],
      [
        "iCCA with hepatocellular marker expression",
        "Hepatocellular-marker positivity alone does not establish HCC differentiation; require unequivocal HCC morphology.",
      ],
      [
        "Collision tumor",
        "Careful sampling and assessment of transition/intermingling help distinguish a combined carcinoma from two independent tumors.",
      ],
    ],
    pitfalls: [
      "Do not diagnose cHCC-CCA solely from immunophenotypic co-expression.",
      "There is no minimum percentage cutoff for either component; report their estimated proportions.",
    ],
  },
];

const hcaRows = [
  [
    "HNF1A-inactivated HCA (H-HCA)",
    "Diffuse macro-/microsteatosis; clear or ballooned hepatocytes; lobulated contour; occasional pseudoglands.",
    "Complete loss of L-FABP in lesional hepatocytes.",
    "Biallelic HNF1A inactivation; approximately 30–35% of HCA.",
  ],
  [
    "Inflammatory HCA (IHCA)",
    "Sinusoidal dilatation/congestion, inflammation, thick arteries, variable ductular reaction; steatosis may occur.",
    "Diffuse SAA and CRP expression.",
    "Activating alterations in IL6/JAK/STAT3 pathway; approximately 35–40%.",
  ],
  [
    "β-catenin–activated HCA (β-HCA)",
    "No specific H&E pattern; pseudoglands, irregular nuclei, pigment, or abnormal vessels may occur.",
    "GS pattern depends on mutation strength; nuclear β-catenin may be focal or absent.",
    "CTNNB1 mutation/deletion; approximately 10%. Non-Ser45 exon 3 mutations carry increased malignant transformation risk; exon 7/8 mutations have low/absent risk.",
  ],
  [
    "β-catenin–activated inflammatory HCA (β-IHCA)",
    "Inflammatory HCA morphology combined with β-catenin pathway activation.",
    "SAA/CRP positive; GS shows a β-catenin activation pattern.",
    "Combined inflammatory-pathway and CTNNB1 alterations; approximately 10–15%.",
  ],
  [
    "Sonic hedgehog HCA (shHCA)",
    "Bland small hepatocytes with clear or retracted eosinophilic cytoplasm; hemorrhagic foci and blood-filled/empty cavities are frequent.",
    "PTGDS is specific but insensitive; ASS1 is more sensitive but not entirely specific; L-FABP may be reduced.",
    "INHBE deletion generating INHBE::GLI1 fusion; approximately 5–10%; associated with increased hemorrhage risk.",
  ],
  [
    "Unclassified HCA",
    "No defining morphologic pattern after exclusion of recognized subtypes.",
    "No defining subtype-specific profile.",
    "No defining molecular alteration; fewer than 5%.",
  ],
];

const IDMAP: Record<string, { id: string; section: string; chip: string }> = {
 "Focal nodular hyperplasia (FNH)": {
  "id": "fnh",
  "section": "hep-benign",
  "chip": "FNH"
 },
 "Hepatocellular adenoma (HCA)": {
  "id": "hca",
  "section": "hep-benign",
  "chip": "Hepatocellular adenoma"
 },
 "Hepatocellular carcinoma (HCC)": {
  "id": "hcc",
  "section": "hep-malig",
  "chip": "HCC"
 },
 "Hepatoblastoma (HBL)": {
  "id": "hbl",
  "section": "peds",
  "chip": "Hepatoblastoma"
 },
 "Bile duct adenoma (BDA)": {
  "id": "bda",
  "section": "biliary",
  "chip": "Bile duct adenoma"
 },
 "Biliary adenofibroma (BAF)": {
  "id": "baf",
  "section": "biliary",
  "chip": "Biliary adenofibroma"
 },
 "Mucinous cystic neoplasm of the liver (MCN)": {
  "id": "mcn",
  "section": "biliary",
  "chip": "MCN"
 },
 "Small duct intrahepatic cholangiocarcinoma (SD-iCCA)": {
  "id": "sdicca",
  "section": "biliary",
  "chip": "SD-iCCA"
 },
 "Large duct intrahepatic cholangiocarcinoma (LD-iCCA)": {
  "id": "ldicca",
  "section": "biliary",
  "chip": "LD-iCCA"
 },
 "Combined hepatocellular-cholangiocarcinoma (cHCC-CCA)": {
  "id": "chcc",
  "section": "mixed",
  "chip": "cHCC-CCA"
 }
};
const SUPP: Record<string, string[]> = {
 "Focal nodular hyperplasia (FNH)": [
  "FNH can mimic inflammatory HCA (sinusoidal dilatation, abortive portal tracts) and inflammatory HCA can mimic FNH (ductular proliferation, inflammation, thick vessels) (Chandan lecture).",
  "GS shows a map-like (geographic) pattern in FNH and SAA and CRP are negative; inflammatory HCA shows diffuse SAA and CRP (Chandan lecture).",
  "CK7 highlights the ductular reaction along the fibrous septa; trichrome highlights septal fibrosis; gross specimen shows a central stellate scar (Pan/Huang lecture)."
 ],
 "Hepatocellular adenoma (HCA)": [
  "Lecture summary (Pan/Huang): solitary and well circumscribed with no central scar; young women with oral contraceptives or steroids; can rupture with peritoneal hemorrhage; cords one to two cells thick; naked arteries and veins without portal triads; preserved reticulin; CD34 capillarization absent or focal; clear (glycogen) change; mitoses rare.",
  "No capsule and unpaired arteries are features of adenoma (Chandan lecture).",
  "Subtype immunostains are not diagnostic of adenoma: L-FABP loss and CRP/SAA staining also occur in HCC (Liu et al., Am J Surg Pathol 2016, cited in the Chandan lecture).",
  "Lecture management algorithm (Chandan): intervene for lesions larger than 5 cm, symptomatic or enlarging lesions, before planned pregnancy, and complicated lesions; small asymptomatic lesions are observed with oral contraceptive discontinuation.",
  "GS pattern and CTNNB1 on a lecture slide: diffuse homogeneous = exon 3; diffuse heterogeneous = S45; patchy = exon 7/8 (consistent with the table above)."
 ],
 "Hepatocellular carcinoma (HCC)": [
  "Lecture lists more than 12 growth patterns, including trabecular, macrotrabecular, pseudoglandular, and compact (solid) patterns, in well to poorly differentiated tumors (Pan/Huang).",
  "Reticulin is decreased or absent in HCC (but can also be reduced in fatty liver and next to necrosis); CD34 and laminin show sinusoid-like capillarization in HCC while normal sinusoids are negative (Pan/Huang; Chandan).",
  "Arginase-1 can be negative in some well-differentiated HCC (lecture example on needle biopsy) and is also positive in hepatoid adenocarcinoma (adrenal example).",
  "Hep Par 1 can stain some adenocarcinomas (Kakar et al., AJCP 2012, cited by Chandan); glypican-3 stains lipochrome pigment.",
  "Case example (Chandan): a poorly differentiated HCC that mimicked metastatic carcinoma; CDX2 and CK20 were positive, but arginase-1, Hep Par 1, glypican-3, and polyclonal CEA were also positive."
 ],
 "Hepatoblastoma (HBL)": [
  "Lecture images (Pan/Huang) show the epithelial component, extramedullary hematopoiesis, and stroma; mixed tumors can show osteoid and calcification."
 ],
 "Bile duct adenoma (BDA)": [
  "Lecture summary (Pan/Huang): solitary, under 1 cm, subcapsular; regular medium-sized bile ducts with small or no lumens; hyaline fibrous stroma; lymphocytes at the edge; no intraluminal bile or mucin."
 ],
 "Mucinous cystic neoplasm of the liver (MCN)": [
  "The lecture slide uses the older term biliary cystadenoma; WHO uses MCN. Lecture features: women (about 95%), cyst fluid with elevated CA19-9 and CEA, and ovarian-type stroma (ER, PR, and inhibin positive) as in pancreatic MCN."
 ]
};
const newEntities: Entity[] = [
 {
  "id": "dysplastic",
  "section": "hep-malig",
  "chip": "Dysplastic focus / nodule",
  "name": "Dysplastic focus and dysplastic nodule",
  "group": "Benign / potentially malignant",
  "site": "Cirrhotic or chronically diseased liver",
  "clinical": [
   "Occur in chronic liver disease, especially cirrhosis; usually small and found incidentally on imaging or in explants.",
   "Dysplastic focus is a microscopic lesion; dysplastic nodule is a grossly visible nodule that stands out from the background.",
   "Risk of progression to HCC is higher for high-grade than for low-grade dysplastic nodules."
  ],
  "criteria": [
   "Low-grade dysplastic nodule: mildly increased cell density without atypia; portal tracts preserved.",
   "High-grade dysplastic nodule: cell density more than twice normal, small cell change, irregular trabeculae, unpaired arteries; portal tracts still present; no stromal invasion.",
   "Stromal invasion or a nodule-in-nodule pattern with distinct cytology indicates HCC, not dysplasia."
  ],
  "histology": [
   "Small cell change: reduced cytoplasm, increased nuclear-cytoplasmic ratio, nuclear hyperchromasia.",
   "Large cell change is not itself premalignant in the current framework.",
   "Reticulin is preserved or mildly decreased; CD34 may be patchy."
  ],
  "ihc": [
   "HSP70, GPC3, and GS: at least two of three positive supports early HCC over high-grade dysplastic nodule (about 100% specificity, 72% sensitivity).",
   "Diffuse CD34 and reticulin loss favor HCC."
  ],
  "significance": [
   "Report high-grade dysplasia in biopsies of cirrhotic nodules and recommend close follow-up or resection per clinical team."
  ],
  "differential": [
   [
    "Early HCC",
    "Indistinct nodular margins, stromal invasion, diffuse CD34, reticulin loss, GPC3/HSP70/GS positivity."
   ],
   [
    "Regenerative nodule",
    "No atypia, normal cell density, no unpaired arteries."
   ],
   [
    "Hepatocellular adenoma",
    "Noncirrhotic setting; subtype markers; portal tracts absent."
   ]
  ],
  "pitfalls": [
   "Needle biopsy sampling may miss a focus of HCC inside a dysplastic nodule.",
   "Do not rely on a single immunostain; use morphology plus a panel."
  ],
  "tag": "Premalignant lesions in chronic liver disease",
  "genetics": [
   "TERT promoter mutations appear in high-grade dysplastic nodules and early HCC."
  ],
  "supplement": []
 },
 {
  "id": "ehcc",
  "section": "hep-malig",
  "chip": "Early vs small progressed HCC",
  "name": "Early HCC versus small progressed HCC",
  "group": "Malignant",
  "site": "Cirrhotic liver; small nodules (typically up to 2 cm)",
  "clinical": [
   "Early HCC is a small, vaguely nodular, well-differentiated tumor that is often found on surveillance imaging.",
   "Small progressed HCC has distinct margins and a capsule and behaves like established HCC."
  ],
  "criteria": [
   "Early HCC: vaguely nodular with indistinct margins; no capsule; well differentiated; fatty change in about 40%; few portal tracts; subtle stromal invasion; no vascular invasion.",
   "Small progressed HCC: distinct margins with capsule; no portal tracts; moderately differentiated; microvascular invasion in about 25%; more unpaired arteries and diffuse CD34.",
   "A nodule-in-nodule pattern always indicates HCC."
  ],
  "histology": [
   "Early HCC: thin trabeculae, increased cell density, pseudogland formation; entrapped portal tracts at the periphery.",
   "Progressed HCC: trabecular to solid growth with loss of reticulin and a pushing front."
  ],
  "ihc": [
   "HSP70, GPC3, and GS: two or more positive gives about 100% specificity and 72% sensitivity for HCC.",
   "Diffuse sinusoidal CD34 and reticulin loss support HCC."
  ],
  "significance": [
   "Stromal invasion is the most reliable diagnostic criterion for early HCC.",
   "Report grade, size, and presence of microvascular invasion for small progressed HCC."
  ],
  "differential": [
   [
    "High-grade dysplastic nodule",
    "No stromal invasion; portal tracts retained; no diffuse CD34."
   ],
   [
    "Hepatocellular adenoma",
    "Noncirrhotic liver; subtype markers; no portal tracts."
   ],
   [
    "Regenerative nodule",
    "No atypia."
   ]
  ],
  "pitfalls": [
   "Entrapped portal tracts at the periphery can look like invasion or can be mistaken for dysplasia; assess for true stromal invasion into portal tracts or fibrous septa.",
   "Biopsy sampling may under-represent a small progressed HCC."
  ],
  "tag": "Precursor stage versus established HCC",
  "genetics": [
   "TERT promoter mutation is common even at the early stage."
  ],
  "supplement": []
 },
 {
  "id": "hccsub",
  "section": "hep-malig",
  "chip": "HCC subtypes and patterns",
  "name": "HCC morphologic subtypes and patterns",
  "group": "Malignant",
  "site": "Liver",
  "clinical": [
   "Most HCCs are conventional (not otherwise specified); subtypes account for about one third of cases.",
   "Subtype recognition matters for prognosis and for ancillary-test interpretation."
  ],
  "criteria": [
   "WHO subtypes: clear cell, chromophobe, fibrolamellar, lymphocyte-rich, macrotrabecular-massive, neutrophil-rich, sarcomatoid, scirrhous, and steatohepatitic.",
   "Subtype requires a specified proportion of the tumor with the defining pattern; report it with the remaining background grade."
  ],
  "histology": [
   "Macrotrabecular-massive: trabeculae of more than six cells thick, usually in at least half the tumor; high grade, vascular invasion, and poor prognosis.",
   "Steatohepatitic: steatosis, ballooning, Mallory-Denk bodies, inflammation, and pericellular fibrosis in the tumor; associated with metabolic risk.",
   "Scirrhous: dense fibrous stroma with atrophic trabeculae; can express CK7 and CK19 and be Hep Par 1 negative.",
   "Clear cell: glycogen-rich clear cytoplasm; chromophobe: voluminous pale-staining cytoplasm with pleomorphic nuclei.",
   "Lymphocyte-rich: lymphocytes outnumber tumor cells; neutrophil-rich: neutrophil infiltrate with G-CSF production.",
   "Sarcomatoid: spindle or pleomorphic cells with epithelial-mesenchymal transition; poor prognosis.",
   "CTNNB1-mutant pattern (about 60% of CTNNB1-mutant HCC): well differentiated, thin trabeculae, pseudoglands, and bile; GS diffusely positive.",
   "Vessels encapsulating tumor clusters (VETC): CD34-highlighted vascular rings around clusters; associated with metastasis."
  ],
  "ihc": [
   "CK19 positivity in more than 5% of tumor area in resections (more than 1% in biopsies) indicates a poorer prognosis.",
   "Scirrhous HCC may be CK7/CK19 positive and Hep Par 1 negative; use arginase-1 and GPC3 as well."
  ],
  "significance": [
   "Report the subtype and the proportion of the defining pattern.",
   "Report CK19 status when it will affect prognostic assessment."
  ],
  "differential": [
   [
    "Cholangiocarcinoma",
    "Mucin, desmoplasia, glandular differentiation; arginase-1 negative."
   ],
   [
    "Metastatic carcinoma",
    "Use arginase-1, Hep Par 1, GPC3, and clinical history."
   ],
   [
    "Fibrolamellar carcinoma",
    "Young patient, noncirrhotic liver, lamellar fibrosis, pale bodies, DNAJB1::PRKACA."
   ]
  ],
  "pitfalls": [
   "Steatohepatitic HCC can be mistaken for benign steatohepatitis in a biopsy; look for tumor architecture.",
   "Scirrhous HCC can be mistaken for cholangiocarcinoma; arginase-1 and GPC3 help."
  ],
  "tag": "Subtypes with distinct morphology, molecular profile, or prognosis",
  "genetics": [
   "TERT promoter (about 60%), CTNNB1 (about 30%), and TP53 (about 30%) are the most common alterations; macrotrabecular-massive is enriched for TP53 and FGF19 amplification."
  ],
  "supplement": []
 },
 {
  "id": "flc",
  "section": "hep-malig",
  "chip": "Fibrolamellar carcinoma",
  "name": "Fibrolamellar carcinoma",
  "group": "Malignant",
  "site": "Noncirrhotic liver; adolescents and young adults",
  "clinical": [
   "Occurs in adolescents and young adults without cirrhosis or chronic liver disease.",
   "Usually presents as a large solitary mass, often with a central scar; AFP is typically normal."
  ],
  "criteria": [
   "Large polygonal oncocytic cells with prominent nucleoli in sheets or trabeculae separated by lamellar collagen bands.",
   "Pale bodies and hyaline (eosinophilic) globules are common; CD68 and CK7 co-expression supports the diagnosis.",
   "DNAJB1::PRKACA fusion is present in nearly all cases and is diagnostic."
  ],
  "histology": [
   "Abundant eosinophilic granular (oncocytic) cytoplasm, vesicular nuclei with prominent nucleoli.",
   "Pale bodies (intracytoplasmic pale inclusions) and hyaline globules; lamellar fibrosis; calcification in the central scar."
  ],
  "ihc": [
   "CK7 and CD68 co-expression; EpCAM and CD68 are helpful; Hep Par 1 is positive.",
   "Arginase-1 is variable; AFP is usually negative."
  ],
  "significance": [
   "Lymph node metastases are more frequent than in conventional HCC; stage carefully."
  ],
  "differential": [
   [
    "Conventional HCC",
    "Older age, cirrhosis, elevated AFP, no lamellar fibrosis or pale bodies."
   ],
   [
    "Focal nodular hyperplasia",
    "Benign; no cytologic atypia; map-like GS."
   ],
   [
    "Oncocytic tumors and metastases",
    "Clinical history; hepatocellular markers; fusion testing."
   ]
  ],
  "supplement": [
   "Lecture comparison (Pan/Huang): FLC versus conventional HCC: median age 23 versus 61; cirrhosis 4% versus 80%; AFP not elevated versus elevated.",
   "Lecture images show the gross specimen, cytology with oncocytic cells, prominent nucleoli, and pale bodies."
  ],
  "pitfalls": [
   "Pale bodies are not specific and can occur in conventional HCC.",
   "Do not diagnose FLC in an older patient with cirrhosis without fusion confirmation."
  ],
  "tag": "Distinct HCC subtype in young patients; DNAJB1::PRKACA",
  "genetics": [
   "DNAJB1::PRKACA fusion (chromosome 19 deletion)."
  ]
 },
 {
  "id": "vmc",
  "section": "biliary",
  "chip": "Von Meyenburg complex",
  "name": "Von Meyenburg complex (bile duct microhamartoma)",
  "group": "Benign",
  "site": "Near portal tracts, often multiple",
  "clinical": [
   "Multiple small lesions close to portal tracts, scattered throughout the liver; usually incidental.",
   "Associated with Caroli disease, polycystic liver disease, and congenital hepatic fibrosis."
  ],
  "criteria": [
   "Cluster of dilated, irregular bile ducts embedded in dense collagen near a portal tract."
  ],
  "histology": [
   "Most ducts are dilated and irregular; intraluminal bile or mucin may be present; dense collagenous stroma."
  ],
  "ihc": [],
  "significance": [
   "Can be mistaken for metastasis at frozen section; recognition avoids over-treatment."
  ],
  "differential": [
   [
    "Bile duct adenoma",
    "Solitary, subcapsular, usually under 1 cm, regular ducts with little or no lumen and no bile."
   ],
   [
    "Metastatic adenocarcinoma / cholangiocarcinoma",
    "Infiltrative, cytologic atypia, desmoplasia."
   ]
  ],
  "supplement": [
   "Content is from the Pan/Huang lecture and is not a WHO tumor entity."
  ],
  "pitfalls": [
   "Multiple lesions with ductal plate features favor VMC over bile duct adenoma."
  ],
  "tag": "Ductal plate malformation; lecture-sourced entity",
  "genetics": []
 },
 {
  "id": "iccell",
  "section": "mixed",
  "chip": "Intermediate cell carcinoma",
  "name": "Intermediate cell carcinoma",
  "group": "Malignant",
  "site": "Liver",
  "clinical": [
   "Rare; behaves like cHCC-CCA, with prognosis between HCC and cholangiocarcinoma."
  ],
  "criteria": [
   "Small uniform cells with scant cytoplasm in cords, trabeculae, or anastomosing strands, intermediate between hepatocytes and cholangiocytes.",
   "Expresses both hepatocellular and biliary markers on a background of this distinctive morphology."
  ],
  "histology": [
   "Monotonous small cells with oval nuclei, little cytoplasm, and a fibrotic stroma."
  ],
  "ihc": [
   "CK7 and CK19 positive; variable Hep Par 1 and arginase-1."
  ],
  "significance": [
   "Report as a subtype of the cHCC-CCA group."
  ],
  "differential": [
   [
    "Poorly differentiated HCC",
    "Larger cells, abundant cytoplasm."
   ],
   [
    "Cholangiocarcinoma",
    "Glandular architecture and mucin."
   ]
  ],
  "pitfalls": [
   "Marker co-expression alone is not sufficient."
  ],
  "tag": "Rare combined-type carcinoma",
  "genetics": [],
  "supplement": []
 },
 {
  "id": "uplc",
  "section": "mixed",
  "chip": "Undifferentiated carcinoma",
  "name": "Undifferentiated primary liver carcinoma",
  "group": "Malignant",
  "site": "Liver",
  "clinical": [
   "Rare; generally aggressive, with poor outcomes."
  ],
  "criteria": [
   "Carcinoma without morphologic or immunophenotypic evidence of hepatocellular or cholangiocellular differentiation; secondary tumors must be excluded."
  ],
  "histology": [
   "Sheets of pleomorphic cells; variants include carcinosarcoma and undifferentiated carcinoma with osteoclast-like giant cells."
  ],
  "ihc": [
   "Cytokeratin-positive; negative or minimal expression of hepatocellular and biliary lineage markers."
  ],
  "significance": [
   "A diagnosis of exclusion after metastasis, sarcoma, and lymphoma are ruled out."
  ],
  "differential": [
   [
    "Metastatic undifferentiated carcinoma",
    "Clinical history and imaging."
   ],
   [
    "Sarcomatoid HCC",
    "Residual conventional HCC component."
   ]
  ],
  "pitfalls": [
   "Extensive sampling is needed to exclude a differentiated component."
  ],
  "tag": "Carcinoma without hepatocellular or biliary differentiation",
  "genetics": [],
  "supplement": []
 },
 {
  "id": "mimics",
  "section": "mixed",
  "chip": "Non-epithelial mimics",
  "name": "Non-epithelial mimics: EHE, angiosarcoma, epithelioid angiomyolipoma",
  "group": "Malignant",
  "site": "Liver",
  "clinical": [
   "Epithelioid hemangioendothelioma (EHE): multifocal liver lesions in adults, often indolent.",
   "Angiosarcoma: older men; associated with vinyl chloride, thorotrast, and arsenic exposure; aggressive.",
   "Epithelioid angiomyolipoma: perivascular epithelioid cell tumor, sometimes with tuberous sclerosis."
  ],
  "criteria": [
   "EHE: epithelioid and dendritic cells in a myxohyaline stroma with intracytoplasmic lumina; CD31, ERG, CD34 positive; CAMTA1 nuclear staining.",
   "Angiosarcoma: anastomosing atypical vascular channels; CD31 and ERG positive.",
   "Epithelioid angiomyolipoma: epithelioid cells with fat and thick vessels; HMB45 and Melan-A positive."
  ],
  "histology": [
   "See the stains table for a quick comparison."
  ],
  "ihc": [
   "Vascular markers (CD31, ERG), CAMTA1, HMB45, and Melan-A distinguish these entities from carcinoma."
  ],
  "significance": [
   "Include a vascular and melanocytic panel in any liver mass with epithelioid morphology and negative hepatocellular markers."
  ],
  "differential": [
   [
    "Hepatocellular carcinoma",
    "Arginase-1 and Hep Par 1 positive."
   ],
   [
    "Metastatic carcinoma",
    "Keratin positive; site-specific markers."
   ]
  ],
  "supplement": [
   "Content is from the Pan/Huang lecture and is not a WHO epithelial tumor entity."
  ],
  "pitfalls": [
   "EHE can be keratin negative; do not stop at a negative keratin panel."
  ],
  "tag": "Lecture-sourced overview",
  "genetics": [
   "EHE: WWTR1::CAMTA1 fusion (YAP1::TFE3 in a minority)."
  ]
 }
];
const FIGS: Record<string, string[]> = {
 "fnh": [
  "t-fnh",
  "t-fnh2",
  "t-fnhmimic",
  "t-fnhgs"
 ],
 "hca": [
  "t-hca",
  "t-hcasub",
  "t-hcanocap",
  "t-hhca",
  "t-bhca",
  "t-ihca",
  "t-ihca2",
  "t-hcaclass",
  "t-hcagsb",
  "t-hcamgt"
 ],
 "hcc": [
  "t-hcc",
  "t-hccpat",
  "t-hccret",
  "t-hcccd34",
  "t-hccstain",
  "t-hccgpc",
  "t-arg",
  "t-hep",
  "t-gpc",
  "t-pcea",
  "t-ki",
  "t-haw",
  "t-hcastain",
  "t-case",
  "t-lu"
 ],
 "flc": [
  "t-flc"
 ],
 "hbl": [
  "t-hbl"
 ],
 "mcn": [
  "t-mcn"
 ],
 "sdicca": [
  "t-icca"
 ]
};
const fromBase: Entity[] = baseItems.map((it) => {
  const m = IDMAP[it.name];
  return {
    id: m.id,
    section: m.section,
    chip: m.chip,
    name: it.name,
    group: it.group,
    tag: it.behavior,
    site: "",
    supplement: SUPP[it.name],
    clinical: it.clinical,
    criteria: it.criteria,
    histology: it.histology,
    ihc: it.ihc,
    genetics: it.molecular,
    significance: [],
    differential: it.differential,
    pitfalls: it.pitfalls,
  };
});
const ORDER: string[] = [
 "fnh",
 "hca",
 "dysplastic",
 "ehcc",
 "hcc",
 "hccsub",
 "flc",
 "hbl",
 "bda",
 "vmc",
 "baf",
 "mcn",
 "sdicca",
 "ldicca",
 "chcc",
 "iccell",
 "uplc",
 "mimics"
];
export const entities: Entity[] = [...fromBase, ...newEntities]
  .map((e) => ({ ...e, figs: FIGS[e.id] }))
  .sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
export const groups: string[] = Array.from(new Set(entities.map((e) => e.group)));
export const glance: Record<string, string[]> = {
 "hep-benign": [
  "FNH is non-neoplastic: map-like glutamine synthetase (GS) staining plus central scar and ductular reaction; SAA and CRP are negative.",
  "HCA is subtyped by IHC and molecular features: L-FABP loss (H-HCA), SAA/CRP (inflammatory), GS and beta-catenin (b-HCA), PTGDS/ASS1 (sonic hedgehog).",
  "Beta-catenin activation (especially non-Ser45 exon 3) and large size or male sex raise malignant transformation risk; confirm CTNNB1 when GS is equivocal.",
  "Inflammatory HCA and FNH can mimic each other; use SAA, CRP, and the GS pattern together."
 ],
 "hep-malig": [
  "Progression in chronic liver disease: dysplastic focus, low-grade and high-grade dysplastic nodule, early HCC, small progressed HCC. A nodule-in-nodule pattern always indicates HCC.",
  "Reticulin loss, diffuse CD34 capillarization, and two of three of HSP70, GPC3, and GS support early HCC over a high-grade dysplastic nodule.",
  "HCC subtypes with practical meaning: macrotrabecular-massive (poor prognosis), steatohepatitic, scirrhous, fibrolamellar, and CTNNB1-mutant pattern.",
  "Use a small panel (arginase-1, Hep Par 1, GPC3, polyclonal CEA or CD10 canalicular); arginase-1 is the most sensitive across differentiation.",
  "Report both the worst and the predominant grade (three-tier system)."
 ],
 "peds": [
  "Hepatoblastoma is the most common pediatric liver malignancy; usually under 3 years of age with high AFP.",
  "Epithelial types (fetal, embryonal, small cell undifferentiated, macrotrabecular, cholangioblastic) or mixed epithelial-mesenchymal.",
  "CTNNB1 mutation with nuclear beta-catenin and GS is typical."
 ],
 "biliary": [
  "Bile duct adenoma is a small subcapsular nodule that can mimic metastasis on frozen section.",
  "Von Meyenburg complexes are multiple dilated irregular ducts near portal tracts, often with bile or mucin.",
  "MCN has ovarian-type stroma and occurs almost exclusively in women; the older term biliary cystadenoma is obsolete.",
  "SD-iCCA (cholangiolar-type; IDH1/2, FGFR2) differs from LD-iCCA (mucinous; KRAS, TP53, SMAD4) in precursor lesions, morphology, and survival."
 ],
 "mixed": [
  "cHCC-CCA needs unequivocal hepatocytic and biliary differentiation on morphology; co-expression of markers alone is not enough.",
  "Intermediate cell carcinoma and undifferentiated primary liver carcinoma are diagnoses of exclusion within this group.",
  "Always exclude metastasis and non-epithelial mimics (epithelioid hemangioendothelioma, angiosarcoma, epithelioid angiomyolipoma) with a vascular and melanocytic panel."
 ]
};
export const meta = {
 "imgBase": "/images/liver-tumors/",
 "breadcrumb": "PathologyGPS / GI & Liver / Liver Tumors",
 "title": "Liver Tumors",
 "subtitle": "Hepatocellular, biliary, pediatric, and mixed liver tumors in outline form, following the WHO classification (6th edition). Lecture material is added as clearly labeled supplements and image credits.",
 "related": {
  "href": "/liver-non-neoplastic",
  "label": "Liver non-neoplastic (hepatitis, steatohepatitis, metabolic, biliary, transplant)"
 },
 "ihcLabel": "Immunohistochemistry",
 "geneticsLabel": "Molecular pathology",
 "searchPlaceholder": "e.g. CTNNB1, glutamine synthetase, L-FABP, CK19, arginase...",
 "defaultOpen": [
  "hca"
 ],
 "footer": "Tumor definitions, criteria, and grading follow the supplied WHO liver tumor text (6th edition). Supplements and images come from lectures by Z. Pan, MD, PhD (Yale) and J. Huang (NYU), \"Liver Pathology\" (2018); V. S. Chandan, MD (Mayo Clinic), \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\" (2018); Y. Lu, \"Basics of Liver Pathology\" (2018). Each figure lists its source. Where a lecture differs from WHO (HCA subtype percentages, the term biliary cystadenoma, pediatric staging), WHO is used and the lecture content is omitted. Von Meyenburg complex and the non-epithelial mimics are included from lecture material and are not WHO epithelial tumor entities. Molecular findings are included where they support classification, differential diagnosis, risk assessment, or targeted treatment. IHC and molecular results must be interpreted with morphology and clinical and radiologic correlation. Non-neoplastic liver disease is on the companion page."
} as {imgBase:string;breadcrumb:string;title:string;subtitle:string;related?:{href:string;label:string};ihcLabel:string;geneticsLabel:string;searchPlaceholder:string;defaultOpen:string[];footer:string};
export const sections: SectionDef[] = [
 {
  "id": "hep-benign",
  "n": 1,
  "label": "Benign Hepatocellular",
  "sub": "Focal nodular hyperplasia and hepatocellular adenoma",
  "panels": [
   {
    "id": "p-hca-table",
    "link": "HCA subtype table",
    "title": "Hepatocellular adenoma: integrated subtype classification",
    "blocks": [
     {
      "t": "text",
      "text": "The table integrates the WHO-described morphology, defining immunophenotype, and molecular basis. Percentages are approximate proportions among HCAs; they are not diagnostic criteria."
     },
     {
      "t": "table",
      "head": [
       "HCA subtype",
       "Histology",
       "Defining / useful IHC",
       "Molecular basis and clinical relevance"
      ],
      "rows": hcaRows,
      "min": 1050
     },
     {
      "t": "note",
      "text": "GS is a useful surrogate for the strength/pattern of β-catenin pathway activation, but nuclear β-catenin may be focal or absent. If the GS pattern is equivocal—especially on biopsy—and risk assessment will affect management, perform molecular analysis of CTNNB1.",
      "lead": "Interpretive point:"
     }
    ]
   },
   {
    "id": "p-gs",
    "link": "GS pattern interpretation",
    "title": "HCA: practical interpretation of the GS pattern",
    "blocks": [
     {
      "t": "table",
      "head": [
       "GS pattern",
       "Likely molecular context",
       "Interpretation"
      ],
      "rows": [
       [
        "Diffuse homogeneous",
        "Strong β-catenin activation, commonly non-Ser45 exon 3 CTNNB1 mutation or large deletion",
        "Higher-risk β-HCA pattern; correlate with molecular testing and morphology."
       ],
       [
        "Diffuse heterogeneous / starry-sky",
        "Moderate activation, e.g., CTNNB1 exon 3 Ser45",
        "β-catenin activation; assess exact mutation because risk differs by mutation class."
       ],
       [
        "Weak patchy",
        "Often CTNNB1 exon 7/8",
        "Usually weak pathway activation with low/absent malignant transformation risk in the cited classification."
       ],
       [
        "Strong peripheral rim",
        "May occur with exon 3 Ser45 or exon 7/8 mutations",
        "Can mimic FNH map-like GS; evaluate the overall pattern and CD34 distribution, and consider sequencing."
       ],
       [
        "Map-like geographic",
        "FNH-associated focal WNT activation without CTNNB1 mutation",
        "Supports FNH when the morphology is concordant."
       ]
      ],
      "min": 760
     }
    ]
   },
   {
    "id": "p-hca-risk",
    "link": "HCA risk checklist",
    "title": "Hepatocellular adenoma: risk-oriented checklist",
    "blocks": [
     {
      "t": "bullets",
      "items": [
       "Record sex, tumor size, multiplicity, oral contraceptive/anabolic steroid exposure, pregnancy, obesity/metabolic syndrome, and relevant inherited disease.",
       "Carefully assess lesions ≥50 mm, hemorrhage, atypia, reticulin abnormalities, and any β-catenin activation.",
       "Male sex, androgen-associated HCA, β-catenin activation (particularly exon 3), and borderline features increase concern for malignant transformation.",
       "When lesions are multiple, subtype each nodule when possible; different subtypes may coexist in the same liver.",
       "If GS is equivocal and subtype assignment will affect management, confirm CTNNB1 status molecularly.",
       "Sample heterogeneous and hemorrhagic areas; a limited core may not represent the entire lesion."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "hep-malig",
  "n": 2,
  "label": "Malignant Hepatocellular",
  "sub": "Dysplastic nodules, early HCC, HCC and subtypes, fibrolamellar carcinoma",
  "panels": [
   {
    "id": "p-progression",
    "link": "Dysplasia to HCC",
    "half": true,
    "title": "Progression from dysplastic nodule to HCC",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Lesion",
       "Key features",
       "Practical points"
      ],
      "rows": [
       [
        "Low-grade dysplastic nodule",
        "Mildly increased cell density; no cytologic or architectural atypia; portal tracts present.",
        "Reticulin preserved; usually no capillarization."
       ],
       [
        "High-grade dysplastic nodule",
        "Cell density above twice normal; small cell change; irregular trabeculae; unpaired arteries; portal tracts still present; no stromal invasion.",
        "Reticulin may be focally decreased; patchy CD34."
       ],
       [
        "Early HCC",
        "Vaguely nodular with indistinct margins; no capsule; well differentiated; fatty change in about 40%; few portal tracts; subtle stromal invasion.",
        "No vascular invasion. Diffuse CD34 and reticulin loss favor HCC."
       ],
       [
        "Small progressed HCC",
        "Distinct margins with capsule; no portal tracts; moderately differentiated; microvascular invasion in about 25%.",
        "More unpaired arteries and diffuse CD34."
       ]
      ],
      "min": 520
     },
     {
      "t": "note",
      "text": "A nodule-in-nodule pattern always indicates HCC. HSP70, GPC3, and GS with at least two of three positive gives about 100% specificity and 72% sensitivity for early HCC.",
      "lead": "Practical point:"
     }
    ]
   },
   {
    "id": "p-grade",
    "link": "HCC grading",
    "half": true,
    "title": "HCC grading (three-tier)",
    "blocks": [
     {
      "t": "bullets",
      "items": [
       "Well, moderately, and poorly differentiated; grade is assigned from architecture and cytology.",
       "Report both the worst grade and the predominant grade.",
       "Grade is a prognostic factor but is heterogeneous; sample adequately.",
       "Some subtypes carry their own prognostic meaning independent of grade (macrotrabecular-massive, sarcomatoid, scirrhous)."
      ]
     }
    ]
   },
   {
    "id": "p-ha-wdhcc",
    "link": "Adenoma vs well-differentiated HCC",
    "title": "Hepatocellular adenoma versus well-differentiated HCC",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Feature",
       "Hepatocellular adenoma",
       "Well-differentiated HCC"
      ],
      "rows": [
       [
        "Cord thickness",
        "One to two cells",
        "Often thicker (three or more cells), trabecular"
       ],
       [
        "Reticulin",
        "Preserved (can be reduced next to necrosis or in steatosis)",
        "Reduced or absent"
       ],
       [
        "Mitoses",
        "Rare",
        "May be seen"
       ],
       [
        "Ki-67",
        "Low",
        "Higher than adenoma; do not count inflammatory cells"
       ],
       [
        "CD34",
        "Absent or focal",
        "Diffuse sinusoidal capillarization"
       ],
       [
        "Capsule and vessels",
        "No capsule; unpaired arteries",
        "Capsule may be present; unpaired arteries also occur"
       ],
       [
        "Subtype stains",
        "L-FABP loss, CRP/SAA, GS support subtype but do not prove adenoma",
        "L-FABP loss and CRP/SAA staining can occur in HCC"
       ]
      ],
      "min": 620
     },
     {
      "t": "note",
      "text": "No single feature separates adenoma from well-differentiated HCC. Integrate reticulin, CD34, GPC3, clinical setting (cirrhosis, age, sex, steroid use), and imaging. TERT promoter mutation supports HCC when needed.",
      "lead": "Practical point:"
     }
    ]
   },
   {
    "id": "p-stain-sens",
    "link": "Marker sensitivity table",
    "half": true,
    "title": "HCC immunostain sensitivity by differentiation",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Marker",
       "Well",
       "Moderate",
       "Poor"
      ],
      "rows": [
       [
        "Hep Par 1",
        "90–100%",
        "90–100%",
        "60%"
       ],
       [
        "Polyclonal CEA (canalicular)",
        "80–90%",
        "80–90%",
        "50–60%"
       ],
       [
        "Glypican-3",
        "50–60%",
        "80–90%",
        "80–90%"
       ],
       [
        "Arginase-1",
        "90–100%",
        "90–100%",
        "95–100%"
       ]
      ],
      "min": 420
     },
     {
      "t": "text",
      "text": "Source: Chandan lecture, slide 34 (Mayo Clinic)."
     }
    ]
   },
   {
    "id": "p-markers",
    "link": "Marker approach",
    "half": true,
    "title": "Practical marker approach for HCC",
    "blocks": [
     {
      "t": "bullets",
      "items": [
       "Use at least two or three markers; no single stain is definitive.",
       "Arginase-1 is the most sensitive and holds up in poorly differentiated tumors.",
       "Hep Par 1 is granular and cytoplasmic but can stain some adenocarcinomas.",
       "Glypican-3 helps in poorly differentiated HCC and is rare in benign liver; it stains lipochrome pigment.",
       "Polyclonal CEA or CD10 in a canalicular pattern supports hepatocellular origin.",
       "CD34 diffuse sinusoidal staining and loss of reticulin support HCC over benign liver.",
       "For a poorly differentiated tumor in the liver, add cholangiocarcinoma and metastatic markers and clinical history."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "peds",
  "n": 3,
  "label": "Hepatoblastoma",
  "sub": "Pediatric embryonal tumor",
  "panels": [
   {
    "id": "p-hbl-sub",
    "link": "HBL subtypes",
    "title": "Hepatoblastoma: histologic subtypes",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Group",
       "Pattern",
       "Comment"
      ],
      "rows": [
       [
        "Epithelial: fetal",
        "Cords of small cells with light and dark (glycogen and lipid) areas; low mitotic activity in the well-differentiated form",
        "Pure fetal histology with low mitotic activity has a favorable prognosis"
       ],
       [
        "Epithelial: embryonal",
        "Crowded angulated cells with high nuclear-cytoplasmic ratio; acini, tubules, or sheets",
        "Higher mitotic rate than fetal"
       ],
       [
        "Epithelial: small cell undifferentiated",
        "Sheets of small blue cells; INI1 retained",
        "Distinguish from rhabdoid tumor (INI1 lost)"
       ],
       [
        "Epithelial: macrotrabecular",
        "Trabeculae of 5 to 10 or more cells",
        "Resembles HCC; age and AFP help"
       ],
       [
        "Epithelial: cholangioblastic",
        "Biliary-type ducts around epithelial cells",
        "Mixed epithelial pattern"
       ],
       [
        "Mixed epithelial and mesenchymal",
        "Epithelial areas plus osteoid, cartilage, or primitive mesenchyme",
        "Calcification and osteoid are common in the stroma"
       ]
      ],
      "min": 640
     }
    ]
   }
  ]
 },
 {
  "id": "biliary",
  "n": 4,
  "label": "Biliary Tumors and Lesions",
  "sub": "Bile duct adenoma, von Meyenburg complex, cystic and invasive biliary tumors",
  "panels": [
   {
    "id": "p-icca-cmp",
    "link": "SD-iCCA vs LD-iCCA",
    "title": "Small duct versus large duct intrahepatic cholangiocarcinoma",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Feature",
       "SD-iCCA",
       "LD-iCCA"
      ],
      "rows": [
       [
        "Setting",
        "Chronic liver disease (viral hepatitis, cirrhosis) common",
        "Biliary disease (PSC, liver fluke, hepatolithiasis, biliary papillomatosis)"
       ],
       [
        "Morphology",
        "Cholangiolar or ductular pattern; small glands, anastomosing",
        "Large mucin-producing glands, papillary or tubular; intraductal precursors"
       ],
       [
        "Mucin",
        "Little or none",
        "Prominent mucin"
       ],
       [
        "EMA",
        "Apical (luminal)",
        "Cytoplasmic"
       ],
       [
        "CRP and albumin ISH",
        "Positive in more than 90%",
        "Positive in fewer than 10%"
       ],
       [
        "Molecular",
        "IDH1/2 about 20%; FGFR2 fusion 5 to 30%",
        "TP53 30%; KRAS 30%; SMAD4 20%; MDM2 15%; ERBB2 15%"
       ],
       [
        "5-year survival",
        "About 60%",
        "About 20%"
       ]
      ],
      "min": 620
     }
    ]
   }
  ]
 },
 {
  "id": "mixed",
  "n": 5,
  "label": "Mixed and Undifferentiated",
  "sub": "cHCC-CCA, intermediate cell carcinoma, undifferentiated carcinoma, non-epithelial tumors",
  "panels": [
   {
    "id": "p-ancillary",
    "link": "Molecular and ancillary tests",
    "title": "High-yield molecular and ancillary tests",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Clinical / diagnostic question",
       "Test",
       "Use"
      ],
      "rows": [
       [
        "H-HCA",
        "L-FABP IHC; HNF1A testing if needed",
        "Loss of L-FABP supports HNF1A-inactivated HCA."
       ],
       [
        "IHCA",
        "SAA and CRP IHC",
        "Diffuse expression supports inflammatory pathway activation."
       ],
       [
        "β-HCA / β-IHCA",
        "GS IHC; CTNNB1 sequencing when equivocal",
        "Classifies pathway activation and refines malignant transformation risk."
       ],
       [
        "shHCA",
        "PTGDS and ASS1 IHC; INHBE::GLI1 testing",
        "Supports sonic hedgehog subtype; PTGDS specific but insensitive."
       ],
       [
        "HCC vs HCA",
        "Reticulin, GPC3, hepatocellular markers; TERT promoter / copy-number analysis in selected cases",
        "Integrate morphology and ancillary findings; no single stain is definitive."
       ],
       [
        "iCCA",
        "Comprehensive molecular profiling",
        "May identify actionable IDH1/2 mutations or FGFR2 fusions, particularly in SD-iCCA."
       ],
       [
        "Fibrolamellar carcinoma",
        "CD68 with CK7; DNAJB1::PRKACA testing",
        "CD68 and CK7 co-expression supports FLC; the fusion confirms it."
       ],
       [
        "Epithelioid hemangioendothelioma",
        "CD31, ERG, CAMTA1",
        "Vascular markers plus CAMTA1 nuclear staining; WWTR1::CAMTA1 fusion."
       ]
      ],
      "min": 720
     }
    ]
   },
   {
    "id": "p-mimics-stains",
    "link": "Vascular and melanocytic stains",
    "title": "Stains that separate common mimics",
    "blocks": [
     {
      "t": "table",
      "head": [
       "Tumor",
       "Useful stains"
      ],
      "rows": [
       [
        "Epithelioid hemangioendothelioma",
        "CD31, ERG, CD34 positive; CAMTA1 nuclear staining"
       ],
       [
        "Angiosarcoma",
        "CD31 and ERG positive; high-grade vascular spaces"
       ],
       [
        "Epithelioid angiomyolipoma",
        "HMB45 and Melan-A positive; smooth muscle actin variable"
       ],
       [
        "Hepatocellular carcinoma",
        "Arginase-1, Hep Par 1, GPC3; canalicular pCEA/CD10"
       ],
       [
        "Metastatic carcinoma",
        "Site-specific markers; consider CDX2, CK20, TTF-1, and others by morphology"
       ]
      ],
      "min": 520
     }
    ]
   }
  ]
 }
];
export const figures: Fig[] = [
 {
  "id": "t-fnh",
  "file": "t-fnh.jpg",
  "caption": "FNH: gross lobulated mass with central scar; CK7 highlights ductular reaction; glutamine synthetase shows a geographic (map-like) pattern.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 51; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "t-fnh2",
  "file": "t-fnh2.jpg",
  "caption": "FNH: gross central scar, fibrous septa with ductular reaction and dystrophic arteries, and trichrome highlighting septal fibrosis.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 52; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "t-fnhmimic",
  "file": "t-fnhmimic.jpg",
  "caption": "FNH can mimic inflammatory HCA (sinusoidal dilatation, abortive portal tracts) and inflammatory HCA can mimic FNH (ductular proliferation, inflammation, thick vessels).",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 86, 87; original image source not stated on the slide."
 },
 {
  "id": "t-fnhgs",
  "file": "t-fnhgs.jpg",
  "caption": "Inflammatory HCA (top; diffuse SAA and CRP) versus FNH (bottom; map-like glutamine synthetase, SAA and CRP negative).",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 88, 89; original image source not stated on the slide."
 },
 {
  "id": "t-hca",
  "file": "t-hca.jpg",
  "caption": "Hepatic adenoma: solitary, well circumscribed, no central scar; cords one to two cells thick, preserved reticulin, naked arteries/veins, no portal triads.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 48; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "t-hcasub",
  "file": "t-hcasub.jpg",
  "caption": "Subtype features: gross and histology of HCA subtypes (telangiectatic/inflammatory, pseudoglandular and cholestatic, SAA, nuclear and cytoplasmic beta-catenin, glutamine synthetase) and the lecture summary table.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slides 50, 49; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "t-hcanocap",
  "file": "t-hcanocap.jpg",
  "caption": "HCA lacks a capsule (adenoma versus normal liver) and contains unpaired arteries.",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 58, 59; original image source not stated on the slide."
 },
 {
  "id": "t-hhca",
  "file": "t-hhca.jpg",
  "caption": "HNF1A-inactivated HCA (type 1 in the lecture): adenoma versus normal liver, steatosis, and loss of L-FABP in the adenoma.",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 63, 64, 65; original image source not stated on the slide."
 },
 {
  "id": "t-bhca",
  "file": "t-bhca.jpg",
  "caption": "Beta-catenin-activated HCA (type 2 in the lecture): H&E, beta-catenin staining, and diffuse glutamine synthetase versus normal liver.",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 67, 68, 69; original image source not stated on the slide."
 },
 {
  "id": "t-ihca",
  "file": "t-ihca.jpg",
  "caption": "Inflammatory HCA: gross, sinusoidal dilatation and inflammation, abortive portal tracts, and CK7-positive ductular reaction.",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 71, 73, 74, 75; original image source not stated on the slide."
 },
 {
  "id": "t-ihca2",
  "file": "t-ihca2.jpg",
  "caption": "Inflammatory HCA: SAA and CRP positivity (adenoma versus non-lesional liver) and L-FABP retained with CRP positive in an adenoma with fat.",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 77, 78, 99; original image source not stated on the slide."
 },
 {
  "id": "t-hcaclass",
  "file": "t-hcaclass.jpg",
  "caption": "Molecular classification of HCA including the sonic hedgehog subtype (INHBE::GLI1 fusion); the published classification shown is Nault et al., Gastroenterology 2017.",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 94, 93; original image source not stated on the slide."
 },
 {
  "id": "t-hcagsb",
  "file": "t-hcagsb.jpg",
  "caption": "Inflammatory HCA with beta-catenin activation: nuclear beta-catenin and glutamine synthetase; GS pattern versus CTNNB1 mutation (diffuse homogeneous: exon 3; diffuse heterogeneous: S45; patchy: exon 7/8).",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 101, 104, 105; original image source not stated on the slide."
 },
 {
  "id": "t-hcamgt",
  "file": "t-hcamgt.jpg",
  "caption": "Management algorithm for HCA (size, symptoms, enlargement, pregnancy planning, complications) and gross HCA.",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 113, 116; original image source not stated on the slide."
 },
 {
  "id": "t-hcc",
  "file": "t-hcc.jpg",
  "caption": "HCC: patterns (trabecular, macrotrabecular, pseudoglandular, compact/solid, fibrolamellar, well or poorly differentiated), gross specimen, and histology.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 57; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "t-hccpat",
  "file": "t-hccpat.jpg",
  "caption": "HCC growth patterns: trabecular, solid, pseudoglandular, macrotrabecular.",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slide 5; original image source not stated on the slide."
 },
 {
  "id": "t-hccret",
  "file": "t-hccret.jpg",
  "caption": "Reticulin: intact in benign liver, lost in HCC; false-positive loss in fatty liver and adjacent to necrosis (adenoma).",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 6, 7, 8, 9; original image source not stated on the slide."
 },
 {
  "id": "t-hcccd34",
  "file": "t-hcccd34.jpg",
  "caption": "CD34 and laminin show sinusoid-like capillarization in HCC (not normal liver); reticulin is decreased in HCC.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slides 46, 59; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "t-hccstain",
  "file": "t-hccstain.jpg",
  "caption": "HCC: CD10 canalicular pattern, polyclonal CEA canalicular pattern, and diffuse granular HepPar-1.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 58; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "t-hccgpc",
  "file": "t-hccgpc.jpg",
  "caption": "HCC: H&E, glypican-3, CD34, and AFP.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 60; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "t-arg",
  "file": "t-arg.jpg",
  "caption": "Arginase-1: strong positivity in HCC; negative well-differentiated HCC (bottom left); positive in hepatoid adenocarcinoma of the adrenal (bottom right).",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 10, 12, 14; original image source not stated on the slide."
 },
 {
  "id": "t-hep",
  "file": "t-hep.jpg",
  "caption": "Hep Par 1: diffuse granular positivity in HCC (left) and staining in adenocarcinoma (right; Kakar et al., AJCP 2012).",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 17, 19; original image source not stated on the slide."
 },
 {
  "id": "t-gpc",
  "file": "t-gpc.jpg",
  "caption": "Glypican-3 in HCC, and a pitfall: glypican-3 also stains lipochrome pigment.",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 20, 24; original image source not stated on the slide."
 },
 {
  "id": "t-pcea",
  "file": "t-pcea.jpg",
  "caption": "Polyclonal CEA: canalicular pattern in HCC versus cytoplasmic/luminal pattern in adenocarcinoma.",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 26, 27; original image source not stated on the slide."
 },
 {
  "id": "t-ki",
  "file": "t-ki.jpg",
  "caption": "Ki-67: low in benign liver/adenoma and higher in HCC; Ki-67 also stains inflammatory cells, which must not be counted.",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 30, 32; original image source not stated on the slide."
 },
 {
  "id": "t-haw",
  "file": "t-haw.jpg",
  "caption": "Hepatic adenoma versus well-differentiated HCC: H&E, mitoses, reticulin, and Ki-67.",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 38, 39, 40, 41; original image source not stated on the slide."
 },
 {
  "id": "t-hcastain",
  "file": "t-hcastain.jpg",
  "caption": "HCA subtyping stains are not diagnostic of adenoma: LFABP loss and CRP/SAA staining occur in HCC (Liu et al., AJSP 2016).",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 83, 84; original image source not stated on the slide."
 },
 {
  "id": "t-case",
  "file": "t-case.jpg",
  "caption": "Case example: a poorly differentiated HCC mimicking metastatic carcinoma. CDX2 and CK20 are positive, but arginase-1, HepPar, glypican-3, and polyclonal CEA are also positive.",
  "credit": "Vishal S. Chandan, MD, Mayo Clinic, \"Primary Hepatocellular Neoplasms: Practical Diagnostic Approach and Role of Immunostains\", slides 47, 48, 51, 50; original image source not stated on the slide."
 },
 {
  "id": "t-lu",
  "file": "t-lu.jpg",
  "caption": "HCC histology (Lu lecture): pseudoglandular growth, high-power cytology, an immunostain with a network-like sinusoidal pattern, and an immunostain with a canalicular-type pattern; antibodies are not labeled on the slides.",
  "credit": "Lu Y, \"Basics of Liver Pathology\" (2018 lecture), slides 63, 64, 66, 65; the slide has no caption or image source."
 },
 {
  "id": "t-flc",
  "file": "t-flc.jpg",
  "caption": "Fibrolamellar carcinoma: gross specimen, cytology (oncocytic cells, large nuclei, pale bodies), and comparison with conventional HCC (age 23 versus 61, cirrhosis 4% versus 80%, AFP no versus yes).",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slides 54, 56; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "t-hbl",
  "file": "t-hbl.jpg",
  "caption": "Hepatoblastoma: epithelial component, extramedullary hematopoiesis, stroma, and fetal epithelium with calcification.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slides 67, 69; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "t-mcn",
  "file": "t-mcn.jpg",
  "caption": "Mucinous cystic neoplasm (the lecture slide uses the older term biliary cystadenoma): multilocular cyst with ovarian-type stroma; elevated cyst fluid CA19-9 and CEA.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slides 79, 80; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 },
 {
  "id": "t-icca",
  "file": "t-icca.jpg",
  "caption": "Cholangiocarcinoma: gross mass and gland-forming adenocarcinoma in desmoplastic stroma.",
  "credit": "Zenggang Pan, MD, PhD (Yale University) and Jialing Huang (NYU), \"Liver Pathology\" (slides updated 12/19/2018), slide 63; the lecture lists its references (Osler notes, ASCP notes, enjoypath.com, Biopsy Interpretation: Liver) but does not state the source of each image."
 }
];
