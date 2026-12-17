import React from "react";

type CommonEntity = {
  id: string;
  name: string;
  category: string;
  definition: string;
  morphology: string[];
  immuno: string;
  differential: string;
  clinical: string;
};

type RareEntity = {
  id: string;
  name: string;
  group: string;
  signature: string;
  morphology: string[];
  immuno: string[];
  molecular: string[];
  differential: string[];
  behavior: string;
  criteria: string[];
};

const commonEntities: CommonEntity[] = [
  {
    id: "nst",
    name: "Invasive Breast Carcinoma of No Special Type (IBC-NST)",
    category: "Common / default category",
    definition:
      "Invasive breast carcinoma that does not show sufficient defining features for classification as a recognized special histological type.",
    morphology: [
      "Highly variable architecture: tubules and glands, nests, cords, trabeculae, or solid sheets; infiltrative growth is typical.",
      "Desmoplastic stroma is common. Cytologic atypia, mitotic activity, and tubule formation vary with grade.",
      "An associated in situ component may be present; search for lymphovascular invasion and document the relationship to adjacent in situ disease.",
      "Recognized patterns within IBC-NST include medullary pattern (now understood as a TIL-rich end of the spectrum), neuroendocrine differentiation, osteoclast-like stromal giant cells, pleomorphic, choriocarcinomatous, melanotic, oncocytic, lipid-rich, glycogen-rich clear-cell, sebaceous, and lymphoepithelial-like patterns. Describe the pattern and do not overcall it as a separate special type unless current criteria are met.",
    ],
    immuno:
      "ER, PR, and HER2 are predictive biomarkers. Use morphology-directed stains when needed to distinguish invasion from in situ disease, identify a possible non-breast primary, or characterize a special type. A low-grade morphology with ER negativity or HER2 positivity is discordant and warrants verification.",
    differential:
      "DCIS involving sclerosing adenosis or a radial scar; microglandular adenosis; invasive lobular carcinoma; metastatic carcinoma; and spindle-cell or metaplastic lesions when morphology is unusual.",
    clinical:
      "Report histological type, Nottingham grade, invasive size, focality, lymphovascular invasion, associated DCIS, margins, nodal findings, and biomarker results as applicable.",
  },
  {
    id: "microinvasive",
    name: "Microinvasive Carcinoma",
    category: "Small-volume invasion",
    definition:
      "Invasive carcinoma with no invasive focus measuring more than 1 mm. The presence and measurement of invasion must be distinguished from extensive in situ disease.",
    morphology: [
      "One or more tiny foci of stromal invasion, often adjacent to high-grade DCIS or another in situ lesion.",
      "Careful examination is required because invasion may be subtle and may be obscured by inflammation, biopsy-site change, or a sclerosing background.",
      "Measure the largest invasive focus for pT classification; do not substitute the overall span of associated DCIS.",
    ],
    immuno:
      "Myoepithelial markers may help in selected equivocal foci, interpreted with H&E morphology and appropriate internal controls. Cytoplasmic myoepithelial markers can highlight stromal cells and vessels; a nuclear marker such as p63 can provide complementary evidence.",
    differential:
      "DCIS with retraction artifact, DCIS involving a sclerosing lesion, displaced epithelium after biopsy, and tangentially sectioned glands.",
    clinical:
      "Extensive sampling of the in situ lesion and suspicious interfaces is important. Use current staging and reporting protocols; the largest invasive focus determines the microinvasive size category.",
  },
  {
    id: "ilc",
    name: "Invasive Lobular Carcinoma (ILC)",
    category: "Special histological type",
    definition:
      "Invasive carcinoma characterized by discohesive cells, commonly infiltrating in single files or dispersed individually, usually associated with loss of E-cadherin pathway function.",
    morphology: [
      "Classic pattern: small, uniform cells infiltrating in single files, targetoid rings around ducts, or loose sheets.",
      "Intracytoplasmic lumina or signet-ring-like cells may occur. Other patterns include solid, alveolar, pleomorphic, tubulolobular, and mixed forms.",
      "The tumour can be subtle grossly and radiologically; the infiltrative span may exceed the apparent mass.",
      "Associated lobular carcinoma in situ may be present, but its presence is not required for diagnosis.",
    ],
    immuno:
      "Loss of membranous E-cadherin and p120 catenin redistribution to the cytoplasm support lobular differentiation. Aberrant or retained E-cadherin staining can occur; interpret a panel in conjunction with morphology. Most classic ILCs are ER-positive and HER2-negative.",
    differential:
      "Ductal/NST carcinoma with discohesive areas, histiocytes, lymphoma, metastatic signet-ring carcinoma, and benign cells in fat or around nerves.",
    clinical:
      "Consider the possibility of diffuse or multifocal growth when correlating with imaging and measuring extent. Grade and biomarkers are assessed using standard breast carcinoma protocols.",
  },
  {
    id: "tubular",
    name: "Tubular Carcinoma",
    category: "Special histological type",
    definition:
      "A well-differentiated invasive carcinoma composed predominantly of open, angulated tubules infiltrating desmoplastic stroma.",
    morphology: [
      "Well-formed tubules with open lumina and sharp angulations, lined by a single layer of low-grade epithelial cells.",
      "Tubules lack a surrounding myoepithelial layer and infiltrate fibrous stroma.",
      "Nuclear atypia and mitotic activity are usually low; a substantial conventional carcinoma component may preclude classification as pure tubular carcinoma.",
    ],
    immuno:
      "Usually strongly ER-positive and HER2-negative. Myoepithelial markers may help in difficult cases, but the diagnosis rests on the infiltrative architecture and cytology.",
    differential:
      "Sclerosing adenosis, radial scar/complex sclerosing lesion, microglandular adenosis, and tubular-pattern carcinoma of another type.",
    clinical:
      "Typically associated with a favorable prognosis when strict criteria for a pure special type are met. Evaluate the entire tumour to estimate the proportion of tubular morphology.",
  },
  {
    id: "cribriform",
    name: "Invasive Cribriform Carcinoma",
    category: "Special histological type",
    definition:
      "An invasive carcinoma with a predominant cribriform architecture formed by tumour nests containing multiple punched-out spaces.",
    morphology: [
      "Uniform low-grade cells form sieve-like nests with rounded, punched-out spaces.",
      "True invasion is indicated by infiltrative nests in stroma without a peripheral myoepithelial layer.",
      "Exclude an in situ cribriform component and mixed tumours that do not meet criteria for the special type.",
    ],
    immuno:
      "Typically ER-positive and HER2-negative. Myoepithelial stains can assist when invasion is uncertain.",
    differential:
      "Cribriform DCIS, adenoid cystic carcinoma, and other invasive carcinomas with focal cribriform architecture.",
    clinical:
      "Usually has a favorable outcome when pure or nearly pure and correctly classified. Record any associated in situ component separately.",
  },
  {
    id: "mucinous",
    name: "Mucinous Carcinoma",
    category: "Special histological type",
    definition:
      "An invasive carcinoma in which tumour cell clusters are present in abundant extracellular mucin.",
    morphology: [
      "Cohesive clusters, nests, or strips of tumour cells float in extracellular mucin pools.",
      "Cellularity and nuclear grade vary; classic mucinous carcinoma is usually low grade. Type A (hypocellular) tumours have relatively sparse epithelial cells suspended in abundant extracellular mucin. Type B (hypercellular) tumours contain larger epithelial clumps or sheets and more often show neuroendocrine differentiation.",
      "Mixed tumours contain a substantial non-mucinous invasive component; assess the proportion and describe mixed morphology.",
    ],
    immuno:
      "Usually ER-positive (often PR-positive) and HER2-negative. Type B/cellular areas may express neuroendocrine markers such as synaptophysin and chromogranin; INSM1 can support neuroendocrine differentiation but does not by itself establish a primary breast NET. Correlate with morphology; mucin production alone is not sufficient to classify a tumour as mucinous carcinoma.",
    differential:
      "Mucocele-like lesion with atypia, mucinous DCIS, metastatic mucinous carcinoma, and invasive carcinoma with focal mucin production.",
    clinical:
      "Pure mucinous carcinoma requires >90% mucinous component; mixed mucinous carcinoma has 10–90% mucinous component, while <10% should be noted as a component only. Type A and type B have no established prognostic difference; pure versus mixed status is more clinically relevant. Pure mucinous carcinoma generally has an excellent prognosis, although late distant metastases can occur.",
  },
  {
    id: "micropapillary",
    name: "Invasive Micropapillary Carcinoma",
    category: "Special histological type",
    definition:
      "An invasive carcinoma characterized by small tight clusters of tumour cells within clear stromal spaces, often showing reversed polarity.",
    morphology: [
      "Small nests or morula-like clusters are surrounded by empty-appearing lacunar spaces.",
      "Clusters lack true fibrovascular cores; the apical surface may face outward toward the stroma (inside-out polarity).",
      "Lymphovascular invasion and lymph node metastases are common associations; distinguish true vascular spaces from retraction artifact.",
    ],
    immuno:
      "Epithelial markers confirm carcinoma when needed. Endothelial markers can help evaluate suspected lymphovascular invasion, but must be interpreted with morphology and controls.",
    differential:
      "Retraction artifact in NST carcinoma, lymphovascular tumour emboli, papillary lesions, and metastatic carcinoma.",
    clinical:
      "Recognize and report the micropapillary component and lymphovascular invasion carefully because of the association with nodal involvement.",
  },
  {
    id: "apocrine",
    name: "Invasive Apocrine Carcinoma",
    category: "Special histological type / phenotype",
    definition:
      "An invasive carcinoma with prominent apocrine cytomorphology; classification requires the appropriate morphology and current diagnostic criteria.",
    morphology: [
      "Abundant granular eosinophilic cytoplasm, distinct cell borders, and enlarged nuclei with prominent nucleoli.",
      "Apocrine morphology can occur in carcinomas that are not a pure apocrine special type; evaluate the tumour as a whole.",
      "Most invasive apocrine carcinomas are high grade, although the phenotype and receptor profile are variable.",
    ],
    immuno:
      "Androgen receptor is often expressed, while ER and PR are frequently negative; HER2 may be positive or negative. AR testing is not a universal predictive standard, so interpret within the clinical context.",
    differential:
      "Apocrine metaplasia, apocrine DCIS, oncocytic lesions, and metastatic carcinomas with eosinophilic cytoplasm.",
    clinical:
      "Do not infer a treatment category from apocrine morphology alone. Report ER, PR, and HER2 according to validated protocols.",
  },
  {
    id: "metaplastic",
    name: "Metaplastic Carcinoma",
    category: "Special histological type",
    definition:
      "A heterogeneous group of breast carcinomas showing squamous and/or mesenchymal differentiation, including spindle-cell and matrix-producing forms.",
    morphology: [
      "Patterns include low-grade adenosquamous, fibromatosis-like, spindle-cell, squamous, and carcinomas with heterologous mesenchymal differentiation or matrix production.",
      "Tumours may be biphasic or monophasic and can show abrupt transitions between conventional carcinoma and metaplastic elements.",
      "Extensive sampling may be needed to identify a conventional invasive component or an in situ component.",
    ],
    immuno:
      "Broad-spectrum cytokeratins and/or p63/p40 can support epithelial differentiation in spindle or squamous areas, but expression may be focal or absent in some components. Use a differential-driven panel to exclude primary sarcoma, malignant phyllodes tumour, and metastasis.",
    differential:
      "Malignant phyllodes tumour, primary breast sarcoma, melanoma, lymphoma, and metastatic malignancy. No single stain should be interpreted in isolation.",
    clinical:
      "Many metaplastic carcinomas are triple-negative, but low-grade forms can behave differently from conventional high-grade TNBC. Classification should follow the dominant morphology and established criteria.",
  },
];

// Molecular notes are keyed to the common-entity IDs used by the profile cards.
const commonMolecular: Record<string, string> = {
  nst: "Molecularly heterogeneous. Most cases fall into luminal A-like, luminal B-like, HER2-positive, or basal-like groups by gene-expression profiling (PAM50); IHC ER/PR/HER2 and Ki-67 are imperfect surrogates. Common alterations vary by class: PIK3CA/GATA3 in many ER-positive tumours; TP53 and greater genomic instability in high-grade, HER2-enriched and basal-like groups. Use validated predictive biomarkers and clinically indicated germline/somatic testing rather than morphology alone.",
  microinvasive:
    "No unique molecular profile is defined for microinvasion. Molecular findings generally reflect the associated in-situ/invasive carcinoma (commonly DCIS-associated pathways); perform ER, PR and HER2 testing according to current protocols and clinical context.",
  ilc: "Most classic ILCs are luminal, commonly with CDH1 inactivation and loss of E-cadherin function; PIK3CA, FOXA1 and alterations in the PI3K pathway are also frequent. Genomic profiles often show 1q gain and 16q loss. ER-positive/HER2-negative phenotype is typical, although pleomorphic and other variants may show additional alterations and higher grade.",
  tubular:
    "Usually a low-grade luminal A-like carcinoma with a relatively simple genome, frequent 1q gain/16q loss and recurrent alterations involving PIK3CA, MAP3K1 or GATA3. HER2 amplification is uncommon. Molecular testing is not usually needed to establish the histological diagnosis.",
  cribriform:
    "Usually luminal A-like and ER-positive/HER2-negative, with low-grade, relatively quiet genomic profiles. Molecular alterations overlap with other low-grade ER-positive breast carcinomas, including PI3K-pathway and MAPK-pathway alterations; no single defining molecular alteration is established.",
  mucinous:
    "Pure mucinous carcinoma is usually luminal A-like, ER-positive/HER2-negative, with low genomic instability; reported alterations include GATA3, KMT2C and MAP3K1, with MUC2-related mucin biology. Type A is hypocellular with abundant extracellular mucin; Type B is more cellular, with larger epithelial clusters/sheets and more frequent neuroendocrine differentiation. Type B transcriptomic profiles may resemble neuroendocrine breast tumours. No established prognostic difference between Type A and Type B. Pure carcinoma requires >90% mucinous component; mixed tumours have 10–90%. High-grade or HER2-positive mucin-producing carcinoma is generally classified as IBC-NST with mucin production rather than classic mucinous carcinoma.",
  micropapillary:
    "Often ER-positive/HER2-negative but may occur across molecular classes. No defining recurrent fusion is established. Report ER, PR and HER2; correlate with the characteristic reverse-polarity micropapillary architecture and frequent lymphovascular invasion. Molecular subtype does not replace histological recognition.",
  apocrine:
    "Apocrine differentiation is commonly associated with androgen receptor expression and may occur in ER-negative/HER2-negative or HER2-positive settings. A subset of triple-negative apocrine carcinomas has a molecularly distinct luminal androgen receptor (LAR) phenotype, often with PIK3CA-pathway alterations. AR expression alone does not define a separate molecular class or establish treatment eligibility.",
  metaplastic:
    "Frequently triple-negative and genomically complex, with recurrent TP53 and PI3K-pathway alterations; alterations in Wnt/β-catenin and epithelial–mesenchymal transition pathways have been described. Molecular profiles vary across spindle-cell, squamous and matrix-producing forms. Low-grade fibromatosis-like and adenosquamous carcinomas should not be assumed to share the biology of high-grade metaplastic carcinoma.",
};

const rareEntities: RareEntity[] = [
  {
    id: "acinic",
    name: "Acinic Cell–Like Carcinoma",
    group: "Salivary gland–like carcinoma",
    signature:
      "Granular or clear cells, often with PAS-D-positive cytoplasmic granules; frequently associated with an MGA-like pattern.",
    morphology: [
      "Architecture ranges from microglandular (MGA-like) growth to solid nests, sometimes with central necrosis; the patterns may merge.",
      "At least a subset of tumour cells has abundant, variably eosinophilic and basophilic granular cytoplasm. Paneth-like cells may occur but are uncommon.",
      "Cells may have clear cytoplasm, centrally located atypical nuclei, and distinct nucleoli; atypia and mitotic activity are often more pronounced in solid areas.",
      "High-grade DCIS may be present. A high-grade invasive component or metaplastic carcinoma may coexist.",
    ],
    immuno: [
      "Often triple-negative, although rare ER- and/or PR-positive cases have been reported.",
      "Serous/acinar differentiation: lysozyme and α1-antichymotrypsin; S100, EMA, and low-molecular-weight keratins are commonly positive.",
      "PAS-D can highlight intracellular granules. CK5/6, GCDFP-15, and AR may be positive in subsets.",
      "NR4A3 immunohistochemistry is generally negative in breast acinic cell–like carcinoma; this helps distinguish it from salivary gland acinic cell carcinoma.",
    ],
    molecular: [
      "The molecular profile is closer to triple-negative breast carcinoma and the microglandular adenosis (MGA) family than to salivary gland acinic cell carcinoma.",
      "The NR4A3-associated t(4;9) rearrangement characteristic of many salivary gland acinic cell carcinomas has not been identified in breast acinic cell–like carcinoma.",
    ],
    differential: [
      "Microglandular adenosis and atypical MGA: basement membrane material surrounds MGA glands; EMA is commonly negative in MGA. The boundary can be difficult in limited samples.",
      "Secretory carcinoma: consider ETV6::NTRK3 testing when morphology overlaps; this fusion is not characteristic of acinic cell–like carcinoma.",
      "Conventional high-grade triple-negative carcinoma and mixed carcinoma; use cytology and acinar differentiation markers to support classification.",
    ],
    behavior:
      "Outcome data are limited. Pure acinic cell–like carcinoma often has a relatively favorable course, but nodal and distant metastases have been reported. A coexisting high-grade component is associated with more aggressive behavior.",
    criteria: [
      "MGA-like and/or solid architecture with granular cytoplasm.",
      "Eosinophilic and basophilic cytoplasmic granules, ideally highlighted by PAS-D.",
      "Supportive serous/acinar immunophenotype, interpreted with morphology.",
    ],
  },
  {
    id: "adcc",
    name: "Adenoid Cystic Carcinoma (AdCC)",
    group: "Salivary gland–like carcinoma",
    signature:
      "Dual epithelial–myoepithelial cell populations with true lumina and basement-membrane-rich pseudolumina; MYB pathway alterations are common.",
    morphology: [
      "Classic AdCC: tubular and cribriform areas with luminal epithelial cells and peripheral/basal myoepithelial cells.",
      "True lumina contain epithelial mucin; pseudolumina contain stromal matrix and basement membrane material, sometimes with fibroblasts and small vessels.",
      "Classic tumours usually have low mitotic activity, limited atypia, and no prominent necrosis; perineural invasion may occur.",
      "Solid-basaloid AdCC (SB-AdCC) shows solid nests or trabeculae of basaloid cells, increased atypia and mitoses, and sometimes necrosis. High-grade transformation is rare.",
    ],
    immuno: [
      "Luminal cells: CK7/CK8 and EMA; KIT (CD117) is often strong in the luminal component.",
      "Myoepithelial/basal cells: p63, CK5/6, CK14, calponin, smooth muscle myosin heavy chain, or CD10, depending on the case.",
      "Collagen IV and laminin highlight basement membrane material in pseudolumina.",
      "MYB is often diffusely positive in classic AdCC. Most cases are ER-negative, PR-negative, and HER2-negative.",
    ],
    molecular: [
      "Classic AdCC commonly harbors MYB::NFIB fusion; MYBL1 rearrangements or MYB amplification may occur in fusion-negative cases.",
      "MYB/MYBL1 rearrangements are less frequent in SB-AdCC; alterations involving chromatin modifiers or NOTCH signaling may be found.",
    ],
    differential: [
      "Tubular carcinoma and invasive cribriform carcinoma: usually strongly ER/PR-positive and lack the characteristic dual cell population and matrix-filled pseudolumina.",
      "Microglandular adenosis: lacks the characteristic dual epithelial–myoepithelial composition of AdCC.",
      "Collagenous spherulosis: benign intraductal process; correlate with the overall architecture and a generally less supportive KIT/MYB profile.",
      "SB-AdCC may mimic basaloid carcinoma or small cell neuroendocrine carcinoma; search for classic AdCC areas and use neuroendocrine markers when appropriate.",
    ],
    behavior:
      "Classic breast AdCC usually behaves favorably despite a triple-negative phenotype. SB-AdCC has a higher risk of nodal and distant metastasis. Prognosis in high-grade transformation is uncertain because reported cases are few.",
    criteria: [
      "Classic: invasive tubular/cribriform/solid tumour with dual cell populations and true lumina plus matrix-filled pseudolumina.",
      "SB-AdCC: basaloid solid nests/trabeculae, often with increased mitotic activity and atypia.",
      "Use immunohistochemistry and, when needed, molecular testing to confirm the diagnosis.",
    ],
  },
  {
    id: "secretory",
    name: "Secretory Carcinoma",
    group: "Salivary gland–like carcinoma",
    signature:
      "Microcystic/honeycomb, tubular, solid, or papillary growth with abundant intracellular and extracellular secretions; ETV6::NTRK3 is characteristic.",
    morphology: [
      "Polygonal cells have eosinophilic granular or vacuolated cytoplasm and round-to-oval nuclei.",
      "Architectural patterns include microcystic/honeycomb, tubular, solid, and papillary areas, often mixed within one tumour.",
      "Intracytoplasmic and extracellular eosinophilic or amphophilic secretions are a key clue; they are commonly PAS-, mucicarmine-, and Alcian blue-positive.",
      "Nuclear atypia and mitotic activity are usually mild to moderate and low, respectively; an in situ component may be present.",
    ],
    immuno: [
      "Often positive for S100, mammaglobin, SOX10, MUC4, TRPS1, and polyclonal CEA; CK5/6 and/or EGFR may be positive.",
      "Most cases are ER-negative, PR-negative, and HER2-negative, although weak ER/PR expression can occur.",
      "Pan-TRK immunohistochemistry can be a useful screening adjunct, but a negative result does not always exclude an NTRK fusion.",
    ],
    molecular: [
      "ETV6::NTRK3 fusion is the defining molecular alteration in most cases and can be confirmed by RNA-based sequencing or an appropriate FISH/RT-PCR assay.",
      "Rare NTRK1 fusions have been reported. Molecular confirmation may also identify eligibility for TRK-targeted therapy in recurrent or metastatic disease.",
    ],
    differential: [
      "Acinic cell–like carcinoma: look for prominent granular cytoplasm and serous differentiation; ETV6::NTRK3 supports secretory carcinoma.",
      "Mucoepidermoid carcinoma: identify basaloid/intermediate, epidermoid, and mucous cell populations; MAML2 rearrangement supports MEC.",
      "Mucinous cystadenocarcinoma and other mucin-producing lesions, especially in limited biopsies.",
    ],
    behavior:
      "Usually indolent, with generally favorable long-term outcomes, but late recurrence and rare aggressive cases occur. Nodal metastases are documented; distant metastases are uncommon.",
    criteria: [
      "Characteristic secretory morphology with intracellular and extracellular secretions.",
      "Supportive immunophenotype, commonly including S100 and mammaglobin.",
      "ETV6::NTRK3 fusion or another appropriate molecular finding is highly supportive.",
    ],
  },
  {
    id: "mec",
    name: "Mucoepidermoid Carcinoma (MEC)",
    group: "Salivary gland–like carcinoma",
    signature:
      "Mixture of mucous, intermediate/basaloid, and epidermoid cells in cystic and solid patterns; true keratinization is not a typical feature.",
    morphology: [
      "Low-grade tumours often have prominent cystic spaces lined by mucous cells admixed with eosinophilic cells.",
      "Solid nests show a spectrum from basaloid/intermediate cells to epidermoid and mucous cells.",
      "High-grade tumours are more solid and show greater cytologic atypia, increased mitotic activity, and sometimes necrosis.",
      "An intraductal component may be present. True keratinization and squamous pearls argue for another diagnosis.",
    ],
    immuno: [
      "CK14 and p63 highlight basaloid and epidermoid cells; CK7 highlights mucous cells, producing a zonal pattern.",
      "GATA3, TRPS1, and mammaglobin may be retained. S100, SOX10, and MUC4 are variably positive.",
      "Most reported cases are triple-negative; weak ER positivity and rare HER2 amplification have been reported.",
    ],
    molecular: [
      "Low- to intermediate-grade cases may harbor CRTC1::MAML2 or, less often, CRTC3::MAML2 fusion.",
      "MAML2 rearrangement supports MEC in the appropriate morphologic setting; it is not reported in high-grade breast MEC in the source material.",
    ],
    differential: [
      "Secretory carcinoma: overlapping secretions and bland cytology; secretory carcinoma is associated with ETV6::NTRK3 and lacks the characteristic MEC cell mixture.",
      "Metaplastic squamous cell carcinoma: true keratinization favors squamous differentiation rather than MEC.",
      "Usual ductal hyperplasia and benign cysts can be mimics in limited samples; evaluate the full architecture and cytology.",
      "Low-grade MEC can overlap with breast or cutaneous hidradenoma; clinicopathologic correlation may be needed.",
    ],
    behavior:
      "Grade is the key prognostic feature. Low- and intermediate-grade tumours generally behave indolently; high-grade MEC may metastasize and can be lethal.",
    criteria: [
      "A convincing mixture of mucous, intermediate/basaloid, and epidermoid tumour cells.",
      "Cystic and/or solid architecture with no true keratinization.",
      "Consider MAML2 rearrangement testing when morphology is supportive.",
    ],
  },
  {
    id: "mca",
    name: "Mucinous Cystadenocarcinoma",
    group: "Other rare invasive carcinoma",
    signature:
      "Large mucin-filled cystic spaces lined by atypical tall columnar cells with abundant intracytoplasmic mucin and no peripheral myoepithelial layer.",
    morphology: [
      "Well-circumscribed mass with solid and cystic components; cystic spaces may contain gelatinous material.",
      "Cysts are lined by tall columnar cells with basally located nuclei, stratification, tufting, and papillary formations.",
      "Abundant intracytoplasmic mucin and luminal mucin are present; atypia can vary within the same tumour.",
      "Adjacent DCIS may be present but is not required.",
    ],
    immuno: [
      "Most cases are ER-negative, PR-negative, and HER2-negative, although rare ER-positive or HER2-positive cases have been reported.",
      "Typically CK7-positive and CK20-negative/CDX2-negative; TRPS1 may support breast origin in the appropriate context.",
      "The cystic structures lack a peripheral myoepithelial layer.",
    ],
    molecular: [
      "Molecular data are limited and no clinically established defining molecular alteration is currently identified in the source material.",
    ],
    differential: [
      "Conventional mucinous carcinoma: usually strongly ER/PR-positive and does not show the same large cystic architecture lined by tall mucinous columnar cells.",
      "Encapsulated papillary carcinoma: usually ER/PR-positive and lacks the prominent intracytoplasmic mucin characteristic of mucinous cystadenocarcinoma.",
      "Metastatic pancreatobiliary, ovarian, or gastrointestinal mucinous cystadenocarcinoma must be excluded, particularly when adjacent DCIS is absent; use a focused panel and clinical correlation.",
    ],
    behavior:
      "Reported cases are few. Many patients have had favorable outcomes, but local recurrence, distant metastasis, and disease-related deaths have been documented. Follow-up data remain limited.",
    criteria: [
      "Invasive carcinoma with large mucin-filled cystic spaces.",
      "Atypical tall columnar lining cells with abundant intracytoplasmic mucin.",
      "Exclude a metastasis from another primary site when the clinical or morphologic context warrants it.",
    ],
  },
  {
    id: "tccrp",
    name: "Tall Cell Carcinoma with Reversed Polarity (TCCRP)",
    group: "Other rare invasive carcinoma",
    signature:
      "Tall columnar cells in solid/solid-papillary nests with nuclei at the apical pole; IDH2 p.Arg172 mutation is common.",
    morphology: [
      "Circumscribed nests, often in dense fibrous stroma, with delicate fibrovascular cores creating a solid-papillary pattern.",
      "Tall columnar cells have abundant eosinophilic cytoplasm and typically bland round-to-oval nuclei, sometimes with grooves or intranuclear inclusions.",
      "The defining feature is reversed polarity: nuclei are apical rather than basal.",
      "Foamy histiocytes may occur in fibrovascular cores; true papillae or colloid-like cystic material can be present. Mitoses are usually rare.",
      "Tumour nests generally lack a myoepithelial layer, supporting classification as invasive even without a conspicuous desmoplastic response.",
    ],
    immuno: [
      "Usually triple-negative, with rare weak or focal hormone receptor expression; almost all reported cases are HER2-negative.",
      "CK7 and CK5/6 or CK14 are commonly expressed; basal keratin staining may be mosaic-like.",
      "Calretinin may be positive. Chromogranin and synaptophysin are typically negative.",
      "IDH2 R172 immunohistochemistry may be useful. Breast markers can be variably positive; TTF-1 and thyroglobulin are expected to be negative.",
    ],
    molecular: [
      "IDH2 p.Arg172 hotspot mutations are common; PIK3CA mutations are also frequent.",
      "BRAF mutations and RET/PTC rearrangements characteristic of papillary thyroid carcinoma have not been identified in the cases described in the source material.",
    ],
    differential: [
      "Tall cell variant of papillary thyroid carcinoma: verify breast origin using clinical history, breast-lineage markers, TTF-1/thyroglobulin, and molecular findings.",
      "Solid papillary carcinoma and other papillary breast lesions: pay particular attention to the reversed nuclear polarity and absence of myoepithelial cells.",
      "Neuroendocrine neoplasm: chromogranin and synaptophysin are typically negative in TCCRP.",
    ],
    behavior:
      "Most reported cases have followed an indolent course with favorable outcomes; rare nodal or distant metastases have been described. Published experience remains limited.",
    criteria: [
      "Predominantly solid-papillary invasive growth composed of tall columnar cells.",
      "Unequivocal apical/reversed nuclear polarity.",
      "Supportive immunophenotype and, when needed, IDH2 mutation or IDH2 R172 immunohistochemistry.",
    ],
  },
  {
    id: "net",
    name: "Neuroendocrine Tumor (NET) of the Breast",
    group: "Neuroendocrine neoplasm",
    signature:
      "Well-differentiated malignant epithelial neoplasm with convincing neuroendocrine morphology and diffuse, uniform neuroendocrine marker expression.",
    morphology: [
      "Well-differentiated neuroendocrine architecture may include organoid nests, trabeculae, ribbons, or rosettes, depending on the case.",
      "Diagnosis requires correlation of morphology with diffuse, uniform expression of neuroendocrine markers and exclusion of mimics.",
      "Neuroendocrine differentiation can occur in other breast carcinoma types; do not classify a tumour as a primary breast NET solely because one neuroendocrine marker is positive.",
    ],
    immuno: [
      "Use a panel of neuroendocrine markers, typically including synaptophysin and chromogranin; interpret staining extent and intensity with morphology.",
      "Assess ER, PR, and HER2 as for other invasive breast carcinomas.",
      "Breast-lineage markers and a comparison with any prior or concurrent neuroendocrine tumour may be useful in determining the primary site.",
    ],
    molecular: [
      "The source material does not identify a single defining molecular alteration for primary breast NET.",
    ],
    differential: [
      "Metastatic NET to the breast must be excluded using clinical history, imaging, and comparison with a known primary when available.",
      "Solid papillary carcinoma can show neuroendocrine differentiation and should be distinguished by its architecture and overall features.",
      "IBC-NST with neuroendocrine differentiation should not automatically be classified as a primary breast NET.",
    ],
    behavior:
      "Primary breast NETs are extremely rare. Prognosis and management depend on tumour grade, stage, and confirmation that the breast is the primary site.",
    criteria: [
      "Well-differentiated neuroendocrine morphology.",
      "Diffuse and uniform expression of neuroendocrine markers.",
      "Reasonable exclusion of metastatic NET and breast carcinoma mimics.",
    ],
  },
  {
    id: "nec",
    name: "Neuroendocrine Carcinoma (NEC) of the Breast",
    group: "Neuroendocrine neoplasm",
    signature:
      "High-grade malignant epithelial neoplasm with neuroendocrine differentiation; small cell and large cell patterns may occur.",
    morphology: [
      "High-grade cytology, brisk mitotic activity, and necrosis may be present; small cell morphology includes scant cytoplasm, nuclear molding, and finely granular chromatin.",
      "Large cell neuroendocrine carcinoma shows larger cells with more abundant cytoplasm and prominent nucleoli, while retaining neuroendocrine architecture.",
      "The diagnosis requires convincing morphology and neuroendocrine marker expression; exclude a metastatic neuroendocrine carcinoma.",
    ],
    immuno: [
      "Synaptophysin and chromogranin are commonly used to support neuroendocrine differentiation; use a panel and interpret in context.",
      "Evaluate ER, PR, and HER2 and use breast-lineage markers as appropriate.",
      "Clinical and radiologic correlation is essential, particularly to exclude a pulmonary or gastrointestinal primary.",
    ],
    molecular: [
      "No single defining molecular alteration is established in the source material for breast NEC; testing should be guided by the differential diagnosis and clinical context.",
    ],
    differential: [
      "Metastatic small cell lung carcinoma or another extra-mammary NEC: correlate with imaging and history; immunophenotype alone may not establish the site.",
      "Solid-basaloid AdCC and other high-grade basaloid carcinomas: seek defining morphology and use neuroendocrine markers.",
      "IBC-NST with focal neuroendocrine differentiation: assess the dominant morphology and extent of neuroendocrine features.",
    ],
    behavior:
      "Breast small cell NEC is associated with a worse prognosis than other breast carcinomas with neuroendocrine differentiation. Localized disease is generally approached using breast cancer principles, while metastatic cases may be considered for regimens used in small cell lung cancer in multidisciplinary care.",
    criteria: [
      "High-grade neuroendocrine carcinoma morphology.",
      "Supportive neuroendocrine marker expression.",
      "Exclusion of metastatic neuroendocrine carcinoma from another primary site.",
    ],
  },
];

const gradeRows = [
  [
    "Tubule formation",
    "Score 1: >75% of tumour forms tubules; score 2: 10–75%; score 3: <10%.",
  ],
  [
    "Nuclear pleomorphism",
    "Score 1: small, relatively uniform nuclei; score 2: moderate variation; score 3: marked variation, enlarged vesicular nuclei and often prominent nucleoli.",
  ],
  [
    "Mitotic count",
    "Count definite mitoses in the hotspot. For a standardized tumour area of 2 mm²: score 1 ≤7, score 2 = 8–14, score 3 ≥15; verify the current validated local protocol and microscope field area.",
  ],
  [
    "Total score / grade",
    "Add the three component scores: 3–5 = grade 1; 6–7 = grade 2; 8–9 = grade 3. Report component scores as well as the grade.",
  ],
];

const glanceRows = [
  [
    "IBC-NST (historically invasive ductal carcinoma)",
    "Infiltrative glands/tubules, nests, cords, trabeculae or solid sheets; desmoplasia; grade-dependent",
    "ER/PR/HER2 define predictive profile; morphology-directed panel for differential",
    "Heterogeneous; frequent TP53/PIK3CA; ER-positive pathway often 1q gain/16q loss; ER-negative pathway often 13q loss/11q13 gain/17q12 amplification",
  ],
  [
    "Microinvasive carcinoma",
    "One or more stromal invasive foci, each ≤1 mm, often adjacent to extensive/high-grade DCIS",
    "Myoepithelial panel in equivocal foci; ER/PR/HER2 as indicated",
    "Usually follows associated in-situ/invasive biology; no separate defining molecular class",
  ],
  [
    "Invasive lobular carcinoma",
    "Discohesive single files, targetoid growth, individual cells; classic, solid, alveolar, pleomorphic, tubulolobular and mixed patterns",
    "E-cadherin loss; cytoplasmic p120; ER commonly positive",
    "CDH1 pathway alterations; commonly 1q gain/16q loss; PIK3CA and FOXA1 alterations in subsets",
  ],
  [
    "Tubular carcinoma",
    "Well-formed angulated open tubules infiltrating desmoplastic stroma; low-grade cells",
    "ER-positive, HER2-negative; no peripheral myoepithelial layer",
    "Luminal A-like; low-grade 1q gain/16q loss pattern may occur",
  ],
  [
    "Invasive cribriform carcinoma",
    "Uniform low-grade cells in infiltrative sieve-like nests with punched-out spaces",
    "Usually ER-positive/HER2-negative; myoepithelial markers help exclude in-situ lesion",
    "Luminal A-like; no single defining molecular alteration",
  ],
  [
    "Mucinous carcinoma – type A",
    "Hypocellular; sparse epithelial clusters floating in abundant extracellular mucin",
    "Usually ER+/PR+, HER2−; neuroendocrine markers variable/less prominent",
    "Luminal A; low genomic instability; GATA3, KMT2C, MAP3K1; MUC2 methylation",
  ],
  [
    "Mucinous carcinoma – type B",
    "Hypercellular; larger epithelial clumps/sheets in mucin; neuroendocrine differentiation more frequent",
    "ER+/PR+, HER2−; assess synaptophysin/chromogranin when morphology suggests neuroendocrine differentiation",
    "Luminal A overall; type B transcriptome resembles neuroendocrine breast tumours",
  ],
  [
    "Invasive micropapillary carcinoma",
    "Tight morula-like clusters in clear lacunar spaces; reversed polarity; no true fibrovascular cores",
    "EMA/MUC1 often highlights peripheral “inside-out” polarity; assess LVI",
    "Molecular profile overlaps NST; recurrent alterations are not uniquely defining",
  ],
  [
    "Invasive apocrine carcinoma",
    "Abundant granular eosinophilic cytoplasm, sharp borders, prominent nucleoli",
    "AR commonly positive; ER/PR often negative; HER2 variable",
    "Molecularly heterogeneous; apocrine/luminal-androgen receptor phenotype",
  ],
  [
    "Metaplastic carcinoma",
    "Squamous and/or mesenchymal differentiation; spindle, squamous, matrix-producing, adenosquamous and fibromatosis-like patterns",
    "Pan-cytokeratin, p63/p40 may be focal; differential-driven panel",
    "Often TNBC; TP53/PI3K-pathway alterations may occur; low-grade forms can have distinct quiet genomes",
  ],
  [
    "Acinic cell–like carcinoma",
    "MGA-like microglandular to solid pattern; granular/clear cells; PAS-D-positive zymogen granules",
    "Lysozyme, α1-antichymotrypsin, S100, EMA; NR4A3 usually negative",
    "TP53, PIK3CA and other TNBC/MGA-related alterations; lacks salivary-gland NR4A3 rearrangement",
  ],
  [
    "Adenoid cystic carcinoma",
    "Cribriform/tubular dual-cell pattern; true lumina plus matrix-filled pseudolumina; solid-basaloid variant",
    "Luminal CK7/EMA/KIT; basal/myoepithelial p63, CK5/6, CK14; MYB",
    "MYB::NFIB; MYBL1 rearrangement or MYB amplification in subsets; NOTCH/chromatin modifiers in solid-basaloid",
  ],
  [
    "Secretory carcinoma",
    "Microcystic/honeycomb, tubular, solid or papillary; abundant intra-/extracellular secretions",
    "S100, mammaglobin, SOX10, MUC4, TRPS1; pan-TRK screening adjunct",
    "ETV6::NTRK3; rare NTRK1 fusions",
  ],
  [
    "Mucoepidermoid carcinoma",
    "Mixture of mucous, intermediate/basaloid and epidermoid cells; cystic and solid patterns",
    "CK7 mucous cells; p63/CK14 basal/epidermoid cells; GATA3/TRPS1 variably",
    "CRTC1::MAML2 or CRTC3::MAML2 in low/intermediate-grade cases",
  ],
  [
    "Mucinous cystadenocarcinoma",
    "Large mucin-filled cystic spaces lined by atypical tall columnar mucinous cells; no peripheral myoepithelium",
    "Usually triple-negative; CK7+, CK20−/CDX2−; TRPS1 may support breast origin",
    "No established defining alteration; molecular data limited",
  ],
  [
    "Tall cell carcinoma with reversed polarity",
    "Tall columnar cells in solid-papillary nests; nuclei at apical pole (reversed polarity)",
    "CK7, CK5/6/CK14; calretinin may be positive; chromogranin/synaptophysin typically negative",
    "IDH2 p.Arg172 hotspot; PIK3CA frequent; IDH2 R172 IHC useful",
  ],
  [
    "Primary breast NET",
    "Well-differentiated organoid nests, trabeculae, tubules/acini/rosettes; salt-and-pepper chromatin; no/spotty necrosis",
    "Diffuse chromogranin and/or synaptophysin; INSM1 supportive; ER/PR often positive; low Ki-67",
    "No clinically relevant defining molecular alteration; exclude metastasis and solid papillary carcinoma",
  ],
  [
    "Small cell neuroendocrine carcinoma",
    "High-grade small cells, high N:C ratio, nuclear molding, brisk mitoses and necrosis",
    "Chromogranin/synaptophysin often positive; INSM1, CD56/PGP9.5/NSE may support; TTF1 can be positive",
    "TP53 and RB1 alterations common; exclude pulmonary/extramammary primary",
  ],
];

const molecularClasses = [
  [
    "Luminal A-like",
    "ER+, HER2−; strongly positive ER/PR; low proliferation; usually low grade",
    "PIK3CA, GATA3; 1q gain and 16q loss",
    "Common in tubular, classic mucinous, cribriform, classic ILC and low-grade NST",
  ],
  [
    "Luminal B-like",
    "ER+, HER2− (or HER2+ in some definitions); lower PR and higher proliferation/grade than luminal A-like",
    "More TP53; gains 8q/17q, losses 13q/16q; PIK3CA/GATA3 still occur",
    "Higher-risk luminal carcinomas; endocrine therapy resistance can emerge (e.g. ESR1)",
  ],
  [
    "HER2-enriched / HER2-positive clinical group",
    "ERBB2 overexpression/amplification; ER/PR may be positive or negative",
    "ERBB2 amplification; frequent TP53 and PIK3CA mutations; genomic gains/losses",
    "Usually NST; can be micropapillary, pleomorphic lobular or mucin-producing",
  ],
  [
    "Basal-like",
    "Often ER−/PR−/HER2−; basal markers CK5/6 and EGFR may support phenotype",
    "TP53 frequent; homologous-recombination deficiency/BRCA1/2 in a subset; no single universal TNBC driver",
    "Many high-grade NST and metaplastic carcinomas; some low-grade TNBC entities are biologically distinct",
  ],
  [
    "Low-grade triple-negative special group",
    "Triple-negative phenotype but low-grade morphology and often indolent behaviour",
    "Generally relatively quiet genomes; recurrent TP53 mutations uncommon in classic low-grade forms",
    "Classic AdCC, low-grade MEC, secretory, acinic cell–like, low-grade metaplastic, selected apocrine, TCCRP and mucinous cystadenocarcinoma",
  ],
  [
    "Integrative clusters (IntClust)",
    "Integrates DNA copy-number alterations with gene-expression profiles",
    "IntClust 5 relatively pure HER2; IntClust 1/2/3 luminal; IntClust 4/10 basal-like",
    "Research/biological framework; clinical application continues to evolve",
  ],
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
    >
      <h2 className="text-xl font-bold tracking-tight text-slate-900">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-sm leading-6 text-slate-700">
        {children}
      </div>
    </section>
  );
}

export default function BreastInvasiveCarcinomasPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
            PathologyGPS / Breast pathology
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
            Invasive Breast Carcinomas
          </h1>
          <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-600">
            Integrated reference for common invasive carcinomas, special
            histological types, rare salivary gland–like tumours and
            neuroendocrine neoplasms.
          </p>
        </div>
      </header>

      <nav
        aria-label="Major sections"
        className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-5 py-5 sm:grid-cols-2 md:px-8"
      >
        <a
          href="#common"
          className="rounded-xl bg-teal-700 px-5 py-4 text-center font-semibold text-white shadow-sm transition hover:bg-teal-800"
        >
          Common invasive carcinomas
        </a>
        <a
          href="#rare"
          className="rounded-xl bg-indigo-700 px-5 py-4 text-center font-semibold text-white shadow-sm transition hover:bg-indigo-800"
        >
          Rare invasive neoplasms
        </a>
      </nav>

      <div className="mx-auto max-w-7xl space-y-7 px-5 pb-12 md:px-8">
        <Section id="tumors-at-glance" title="Tumors at a glance">
          <p>
            Rapid comparison of defining morphology, useful immunohistochemistry
            and characteristic molecular findings. Molecular alterations are
            supportive and must be interpreted with morphology and clinical
            context.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="min-w-[1450px] w-full border-collapse text-left text-xs leading-5">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  {[
                    "Tumour/entity",
                    "Characteristic morphology",
                    "IHC",
                    "Molecular",
                  ].map((h) => (
                    <th key={h} className="border-b px-3 py-3 font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {glanceRows.map((r, i) => (
                  <tr key={r[0]} className={i % 2 ? "bg-slate-50" : "bg-white"}>
                    {r.map((c, j) => (
                      <td
                        key={j}
                        className={`border-b border-slate-200 px-3 py-3 align-top ${j === 0 ? "font-semibold text-slate-900" : "text-slate-700"}`}
                      >
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section
          id="molecular-classification"
          title="Molecular classification of breast carcinoma"
        >
          <p>
            Intrinsic molecular subtypes are defined by gene-expression
            profiling (e.g. PAM50). ER, PR, HER2 and Ki-67 provide an imperfect
            clinical surrogate and should not be equated directly with
            gene-expression classes.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="min-w-[1050px] w-full border-collapse text-left text-sm">
              <thead className="bg-slate-100">
                <tr>
                  {[
                    "Molecular class",
                    "Typical phenotype",
                    "Molecular features",
                    "Morphologic associations / notes",
                  ].map((h) => (
                    <th key={h} className="border-b px-3 py-3 font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {molecularClasses.map((r, i) => (
                  <tr key={r[0]} className={i % 2 ? "bg-slate-50" : ""}>
                    {r.map((c, j) => (
                      <td
                        key={j}
                        className="border-b border-slate-200 px-3 py-3 align-top"
                      >
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-4">
              <h3 className="font-bold">Important pathway distinction</h3>
              <p className="mt-2">
                The ER-positive pathway commonly shows 1q gain and 16q loss,
                with relatively simple genomes. The ER-negative pathway more
                often shows 13q loss, 11q13 gain and 17q12 amplification, higher
                genomic instability and frequent TP53 mutation. PIK3CA can occur
                in both.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <h3 className="font-bold">Clinical interpretation</h3>
              <p className="mt-2">
                TNBC is a receptor-defined clinical group, not a single
                molecular entity. Low-grade triple-negative special types (e.g.
                classic AdCC, secretory and acinic cell–like carcinoma) should
                not be assumed to share the biology of high-grade basal-like NST
                carcinoma.
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="font-bold">
              Tumor-infiltrating lymphocytes (TILs) in triple-negative disease
            </h3>
            <p className="mt-2">
              The TIL score measures the host immune response on a routine H&amp;E
              slide and is reported as the percentage of the stromal area
              occupied by mononuclear inflammatory cells (lymphocytes and plasma
              cells), following the International Immuno-Oncology Biomarker
              Working Group (TILs Working Group) recommendations. Score the
              stroma within the borders of the invasive tumor and average
              across the whole section rather than the hottest spot. Exclude
              tumor nests, necrosis, crush artifact, DCIS/LCIS and normal
              lobules, and do not count neutrophils or other polymorphs.
            </p>
            <p className="mt-2">
              In TNBC, higher stromal TIL levels are associated with a better
              prognosis and with a higher pathologic complete response rate after
              neoadjuvant chemotherapy. A TIL-rich tumor is therefore a clue that
              the tumor may respond to immune checkpoint inhibitors. Tumors with
              50–60% or more TILs are often called lymphocyte-predominant (this
              overlaps with the former medullary pattern), but there is no
              universally accepted cutoff, so report the number itself.
            </p>
            <p className="mt-2">
              The TIL score does not replace PD-L1 testing. Check current
              guidelines and institutional practice for how it is used with
              checkpoint-inhibitor therapy.
            </p>
          </div>
        </Section>

        <Section
          id="nst-patterns"
          title="IBC-NST: important morphologic patterns and subclasses"
        >
          <p>
            “Invasive ductal carcinoma” is a historically common term; the
            preferred default category when no special-type criteria are met is
            invasive breast carcinoma of no special type (IBC-NST). The
            following patterns should be described and distinguished from
            separately classified special histological types.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              [
                "Medullary pattern / TIL-rich NST",
                "Syncytial sheets of high-grade carcinoma with prominent lymphoplasmacytic infiltrate; now regarded as the TIL-rich end of IBC-NST rather than a separate medullary carcinoma.",
              ],
              [
                "Neuroendocrine differentiation",
                "May be seen in a subset of NST; routine neuroendocrine staining is not recommended without morphologic indication. Distinguish from primary breast NET/NEC, solid papillary carcinoma and cellular mucinous carcinoma.",
              ],
              [
                "Osteoclast-like stromal giant cells",
                "Carcinoma associated with vascular/inflammatory stroma containing osteoclast-like multinucleated giant cells, histiocytes and extravasated erythrocytes.",
              ],
              [
                "Pleomorphic pattern",
                "Bizarre/pleomorphic, sometimes multinucleated tumour giant cells comprise >50% of tumour cells in a high-grade carcinoma; metaplastic elements may coexist.",
              ],
              [
                "Choriocarcinomatous pattern",
                "Very rare trophoblastic-like differentiation; serum hCG may be elevated, but hCG-positive tumour cells can occur in NST without true choriocarcinomatous morphology.",
              ],
              [
                "Melanotic pattern",
                "Rare melanotic carcinoma-like pattern; exclude metastatic melanoma. Melanin pigmentation alone or focal melan-A staining does not establish melanocytic differentiation.",
              ],
              [
                "Oncocytic pattern",
                "Abundant bright eosinophilic granular cytoplasm related to mitochondria; distinguish from apocrine carcinoma using morphology and phenotype.",
              ],
              [
                "Clear cell patterns",
                "Lipid-rich pattern with cytoplasmic lipid and atypia; glycogen-rich clear-cell pattern requires PAS-positive, diastase-sensitive glycogen and clear-cell morphology.",
              ],
              [
                "Sebaceous pattern",
                "Abundant often vacuolated cytoplasm with sebaceous differentiation; a pure primary breast example is exceptionally rare.",
              ],
              [
                "Lymphoepithelial-like pattern",
                "Pleomorphic carcinoma cells with prominent intermixed lymphoid infiltrate; distinguish from medullary-pattern NST and lymphoma; breast cases are generally not EBV-associated.",
              ],
            ].map(([name, desc]) => (
              <div
                key={name}
                className="rounded-xl border border-slate-200 p-4"
              >
                <h3 className="font-semibold text-slate-900">{name}</h3>
                <p className="mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="common"
          title="Common invasive carcinomas: detailed profiles"
        >
          <div className="space-y-5">
            {commonEntities.map((e, i) => (
              <article
                id={`common-${e.id}`}
                key={e.id}
                className="scroll-mt-24 overflow-hidden rounded-xl border border-slate-200"
              >
                <div className="border-b bg-slate-50 px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                    {e.category} · Profile {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-950">
                    {e.name}
                  </h3>
                  <p className="mt-2 text-sm">{e.definition}</p>
                </div>
                <div className="grid gap-5 p-5 md:grid-cols-2">
                  <div>
                    <h4 className="font-bold">Histopathology / morphology</h4>
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6">
                      {e.morphology.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold">Immunohistochemistry</h4>
                      <p className="mt-2 text-sm leading-6">{e.immuno}</p>
                    </div>
                    <div>
                      <h4 className="font-bold">Molecular pathology</h4>
                      <p className="mt-2 text-sm leading-6">
                        {commonMolecular[e.id]}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-bold">Differential diagnosis</h4>
                      <p className="mt-2 text-sm leading-6">{e.differential}</p>
                    </div>
                    <div>
                      <h4 className="font-bold">Clinical / reporting notes</h4>
                      <p className="mt-2 text-sm leading-6">{e.clinical}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="grading" title="Nottingham histological grading">
          <p>
            Score tubule formation, nuclear pleomorphism and mitotic activity
            independently; the sum determines grade. Mitotic thresholds depend
            on the validated microscope field area and current local protocol.
          </p>
          <div className="overflow-x-auto rounded-xl border">
            <table className="min-w-[700px] w-full text-left text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-3 py-3">Component</th>
                  <th className="px-3 py-3">Scoring guidance</th>
                </tr>
              </thead>
              <tbody>
                {gradeRows.map((r, i) => (
                  <tr key={r[0]} className={i % 2 ? "bg-slate-50" : ""}>
                    <td className="border-t px-3 py-3 font-semibold">{r[0]}</td>
                    <td className="border-t px-3 py-3">{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section
          id="rare"
          title="Rare invasive neoplasms and salivary gland–like carcinomas"
        >
          <p>
            Many of these lesions are triple-negative but biologically distinct
            from conventional high-grade TNBC. Their defining morphology and
            molecular alterations can prevent misclassification and
            overtreatment.
          </p>
          <div className="space-y-5">
            {rareEntities.map((e, i) => (
              <article
                id={`rare-${e.id}`}
                key={e.id}
                className="scroll-mt-24 overflow-hidden rounded-xl border border-slate-200"
              >
                <div className="border-b bg-indigo-50/60 px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                    {e.group} · Profile {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-950">
                    {e.name}
                  </h3>
                  <p className="mt-2 text-sm">{e.signature}</p>
                </div>
                <div className="grid gap-5 p-5 md:grid-cols-2">
                  <div>
                    <h4 className="font-bold">Histopathology / morphology</h4>
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6">
                      {e.morphology.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <h4 className="mt-4 font-bold">Immunohistochemistry</h4>
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6">
                      {e.immuno.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold">Molecular pathology</h4>
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6">
                      {e.molecular.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <h4 className="mt-4 font-bold">Differential diagnosis</h4>
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6">
                      {e.differential.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
                      <h4 className="font-bold text-amber-950">
                        Behavior / prognosis
                      </h4>
                      <p className="mt-1 text-sm leading-6 text-amber-950/90">
                        {e.behavior}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border-t px-5 py-4">
                  <h4 className="font-bold">Essential diagnostic criteria</h4>
                  <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                    {e.criteria.map((x) => (
                      <li
                        key={x}
                        className="rounded-lg bg-slate-50 p-3 text-sm"
                      >
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="neuroendocrine"
          title="Neuroendocrine differentiation: practical distinction"
        >
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border p-4">
              <h3 className="font-bold">Neuroendocrine markers</h3>
              <p className="mt-2">
                Chromogranin A/B and synaptophysin are the conventional markers;
                INSM1 is a useful nuclear marker. CD56, PGP9.5 and NSE may be
                positive but are less specific; CD56 alone is not diagnostic.
                Interpret diffuse, convincing staining with the characteristic
                morphology.
              </p>
            </div>
            <div className="rounded-xl border p-4">
              <h3 className="font-bold">Primary breast NET</h3>
              <p className="mt-2">
                Well-differentiated organoid nests, trabeculae, tubules/acini or
                rosettes; salt-and-pepper chromatin; usually low mitotic
                activity and absent/spotty necrosis. ER/PR are commonly
                positive, HER2 negative, Ki-67 generally low. Exclude
                metastasis, solid papillary carcinoma and NST with
                neuroendocrine differentiation.
              </p>
            </div>
            <div className="rounded-xl border p-4">
              <h3 className="font-bold">Small cell NEC</h3>
              <p className="mt-2">
                High-grade small cells with scant cytoplasm, nuclear molding,
                brisk mitoses and necrosis. Chromogranin/synaptophysin are
                positive in many cases; INSM1, PGP9.5, CD56 and NSE may support.
                TP53/RB1 alterations are common. Exclude lung and other
                extra-mammary primaries.
              </p>
            </div>
          </div>
          <p>
            <strong>Important distinction:</strong> neuroendocrine marker
            expression in cellular/type B mucinous carcinoma or solid papillary
            carcinoma does not convert those entities into primary breast NET. A
            primary NET diagnosis requires appropriate morphology and exclusion
            of an extra-mammary primary.
          </p>
        </Section>

        <Section
          id="other-practical"
          title="Reporting, biomarker and sampling essentials"
        >
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Report histological type, Nottingham grade and component scores,
              invasive size, focality, lymphovascular invasion, associated
              in-situ component, margins, nodes and ER/PR/HER2 as applicable.
            </li>
            <li>
              Review imaging, specimen orientation, clips and calcifications;
              map and sample lesions to establish invasive size and focality.
            </li>
            <li>
              For extensive DCIS, extensively sample to identify occult
              invasion. After neoadjuvant therapy, correlate with the tumour bed
              and clip and document residual disease/treatment effect.
            </li>
            <li>
              Resolve morphology–biomarker discordance, especially low-grade
              morphology with ER negativity or HER2 positivity, by reviewing
              tumour type, grade, fixation, controls and assay validity.
            </li>
            <li>
              For neuroendocrine neoplasms and mucinous cystadenocarcinoma,
              exclude metastasis from an extra-mammary primary when appropriate.
            </li>
          </ul>
        </Section>
      </div>
    </main>
  );
}
