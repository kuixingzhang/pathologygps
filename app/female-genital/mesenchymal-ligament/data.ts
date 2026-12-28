export type GroupId = "smooth" | "stromal" | "mixed" | "skeletal" | "misc" | "ligament";

export type Group = { id: GroupId; title: string; blurb: string };

export type Figure = { file: string; alt: string; caption: string; credit: string };

export type Entity = {
  id: string;
  name: string;
  site: string;
  group: GroupId;
  clue: string;
  setting: string[];
  histology: string[];
  ihc: string[];
  differential: string[];
  criteria: string[];
  prognosis: string[];
  molecular: string[];
  pitfalls: string[];
  pearls: string[];
  extras: string[];
  lectureOnly: boolean;
};

export type GuideTable = { title: string; note: string; headers: string[]; rows: string[][]; min: string };

export const groups: Group[] = [
  {
    "id": "smooth",
    "title": "Smooth muscle",
    "blurb": "Leiomyoma and its patterns, STUMP, leiomyosarcoma, IVL, metastasizing leiomyoma, LPD."
  },
  {
    "id": "stromal",
    "title": "Endometrial stromal",
    "blurb": "ESN, LGESS, HGESS; the interface and molecular subset are decisive."
  },
  {
    "id": "mixed",
    "title": "Mixed epithelial and mesenchymal",
    "blurb": "Endometrial polyp, adenomyoma, adenosarcoma."
  },
  {
    "id": "skeletal",
    "title": "Skeletal muscle",
    "blurb": "Genital rhabdomyoma and rhabdomyosarcoma."
  },
  {
    "id": "misc",
    "title": "Miscellaneous",
    "blurb": "Ovarian myxoma, UTROSCT, PEComa, undifferentiated uterine sarcoma NCF."
  },
  {
    "id": "ligament",
    "title": "Broad and uterine ligaments",
    "blurb": "Papillary cystadenoma, Wolffian tumor, STK11 adnexal tumor."
  }
];

export const entities: Entity[] = [
  {
    "id": "leiomyoma",
    "name": "Leiomyoma (including morphologic patterns)",
    "group": "smooth",
    "site": "Uterus (also ovary, tube, ligament, vulva, vagina)",
    "clue": "Benign smooth muscle tumor. Cellular, mitotically active, hydropic, ischemic, bizarre-nuclei, lipoleiomyoma, epithelioid, myxoid, dissecting and diffuse leiomyomatosis are patterns, not separate entities.",
    "histology": [
      "Usual pattern: well-demarcated, intersecting fascicles of spindle cells with indistinct borders, eosinophilic fibrillary cytoplasm, cigar-shaped nuclei, small nucleoli, and rare mitoses.",
      "No tumor cell necrosis. Ischemic/infarct-type necrosis may occur: a band of granulation tissue, with or without hemorrhage or fibrosis, separates viable from nonviable tumor; nonviable cells and vessels appear devitalized/mummified.",
      "Cellular pattern: increased cellularity compared with myometrium; diffuse central or fascicular peripheral growth, often thick-walled vessels and cleft-like spaces; scant cytoplasm, no atypia, rare mitoses; border may merge with myometrium.",
      "Mitotically active pattern: increased mitoses (up to 8.4/mm² in the source) without cytologic atypia or tumor cell necrosis; associated with reproductive age, secretory endometrium, pregnancy, progestogens, or tamoxifen.",
      "Hydropic pattern: zonal watery edema separates cells into delicate cords/nests, sometimes perinodular around thick-walled vessels.",
      "Ischemic/apoplectic pattern: stellate hemorrhagic zones with a hypercellular rim and reactive degenerative cells; away from these zones, smooth muscle cells lack atypia.",
      "Bizarre nuclei pattern: focal, multifocal, or diffuse bizarre mono-/multinucleated cells, smudged chromatin, pseudoinclusions, or prominent nucleoli; mitotic count typically <2.1/mm²; karyorrhectic nuclei can mimic atypical mitoses.",
      "Epithelioid pattern: round/polygonal cells with eosinophilic granular or clear cytoplasm in sheets, cords, trabeculae, or nests; no tumor cell necrosis and usually <0.8 mitoses/mm² for benign epithelioid leiomyoma.",
      "Myxoid pattern: well-circumscribed, hypocellular tumor with widely separated bland cells in Alcian blue–positive myxoid matrix; no atypia, mitotic activity, or tumor cell necrosis. Diagnosis is one of exclusion.",
      "Other patterns: lipoleiomyoma contains mature adipocytes; dissecting leiomyoma has bland smooth muscle nodules dissecting myometrium, often with hydropic change; diffuse leiomyomatosis consists of innumerable poorly circumscribed bland nodules diffusely involving myometrium."
    ],
    "ihc": [
      "Smooth muscle differentiation: desmin, h-caldesmon, SMA, MSA, calponin, transgelin, and SMMHC.",
      "ER, PR, and nuclear WT1 are commonly positive. CD10 may be positive, particularly in cellular leiomyoma; it is not by itself evidence of endometrial stromal differentiation.",
      "FH-deficient pattern: 2SC positive; FH may be completely lost, but retained FH does not exclude missense mutation. 2SC is more sensitive in the supplied source.",
      "p16 and abnormal p53 are uncommon in usual leiomyoma but may occur in leiomyoma with bizarre nuclei or FH-deficient tumors. Increased p16 may occur in hypercellular areas of apoplectic leiomyoma.",
      "ALK should be negative; ALK positivity should prompt consideration of inflammatory myofibroblastic tumor."
    ],
    "differential": [
      "Leiomyosarcoma: assess the combination of tumor cell necrosis, moderate-to-marked atypia, and mitotic activity using subtype-specific thresholds; benign leiomyoma has no tumor cell necrosis.",
      "STUMP: one or more worrisome features exceed the benign range but do not meet criteria for leiomyosarcoma; diagnosis of exclusion.",
      "Endometrial stromal tumor: delicate arteriolar vasculature and stromal-type cells; CD10/IFITM1 and hormone receptor profile may support ESS, while h-caldesmon/desmin support smooth muscle differentiation. Some overlap exists.",
      "PEComa: clear-to-eosinophilic epithelioid/spindle cells with melanocytic marker expression (HMB45/PNL2, often cathepsin K) in addition to smooth muscle markers.",
      "Inflammatory myofibroblastic tumor: consider especially in myxoid lesions; ALK testing is useful."
    ],
    "molecular": [
      "Common leiomyoma alterations include MED12 mutation, HMGA2 aberration, RAD51B alteration, or biallelic FH loss; these are generally mutually exclusive patterns.",
      "FH-deficient morphology may include staghorn vessels, alveolar edema, scattered bizarre nuclei, chain-like ovoid nuclei, rhabdoid inclusions, and prominent eosinophilic nucleoli with perinucleolar halos. Correlate with possible HLRCC syndrome; morphology/IHC cannot distinguish germline from somatic FH alteration."
    ],
    "pitfalls": [
      "Do not call tumor cell necrosis based on infarct-type/ischemic necrosis. Do not use mitotic count alone to diagnose leiomyosarcoma without considering atypia, necrosis, and subtype."
    ],
    "setting": [
      "Most common mesenchymal tumor of the female genital tract (about 60%). Uterine tumors are intramural, submucosal or subserosal; extrauterine sites are ovary, tube, broad ligament, vulva and vagina.",
      "WHO 6th edition groups all smooth muscle tumors by lineage, not by organ. Bizarre-nuclei, epithelioid and myxoid tumors are now patterns of leiomyoma (same behavior, treatment and molecular profile).",
      "Uterine: often asymptomatic; one third have menorrhagia or pelvic pain; most prevalent in African American women, fifth decade. Lower tract: slow-growing painless mass, often mistaken for a cyst. Ovary (under 1% of ovarian tumors): may mimic Meigs syndrome. Broad ligament: massive ovarian edema (pseudo-Meigs).",
      "Gross: circumscribed, unencapsulated, whorled white cut surface. Hydropic = white-gray and watery; myxoid = gelatinous and sticky; pregnancy = beefy red degeneration; progestogens = hemorrhagic (apoplectic) foci. Vulvovaginal tumors often show myxohyaline change.",
      "Pathogenesis: MED12 mutation, HMGA2 aberration, RAD51B alteration or biallelic FH loss (mutually exclusive). Bizarre-nuclei tumors can also have TP53/RB1 changes.",
      "FH-deficient leiomyoma is a pattern (1–1.5% of uterine smooth muscle tumors; staghorn vessels, alveolar edema, perinucleolar halos). It may signal hereditary leiomyomatosis and renal cell carcinoma (HLRCC); IHC cannot separate germline from somatic. Risk factors: family history, obesity, hypertension; oral contraceptives lower the risk.",
      "Lower genital tract and ligament leiomyomas follow the uterine criteria."
    ],
    "criteria": [
      "Benign smooth muscle neoplasm: no tumor cell necrosis; no significant atypia (except in recognized patterns such as bizarre nuclei and FH deficiency); low mitotic activity (mitotically active pattern up to 8.4/mm²)."
    ],
    "prognosis": [
      "Usual leiomyoma and its patterns are benign. Bizarre-nuclei leiomyoma may recur after myomectomy, with rare progression to leiomyosarcoma. Lower tract tumors rarely recur after incomplete excision.",
      "Refer women with FH-deficient leiomyoma for genetic counseling to exclude HLRCC. Not staged."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "stump",
    "name": "Smooth muscle tumor of uncertain malignant potential (STUMP)",
    "group": "smooth",
    "site": "Uterus (cervix, vagina, vulva, ligament, tube, ovary)",
    "clue": "A smooth muscle neoplasm exceeding the criteria for leiomyoma but insufficient for leiomyosarcoma. It is a diagnosis of exclusion.",
    "histology": [
      "The category is heterogeneous. A tumor may qualify when one key leiomyosarcoma feature is present—diffuse moderate/severe atypia, tumor cell necrosis, or elevated mitotic activity—but the complete criteria for leiomyosarcoma are not met.",
      "Spindle-cell examples may show focal/multifocal/diffuse atypia with 2–4 mitoses/mm² and no tumor cell necrosis.",
      "A bland-appearing smooth muscle tumor with unequivocal tumor cell necrosis, or necrosis of uncertain type, may be classified as STUMP after excluding treatment- or pregnancy-related ischemic change.",
      "A tumor without atypia or tumor cell necrosis but with ≥8.4 mitoses/mm² (≥20 mitoses/10 HPF using the source field diameter) falls into the STUMP framework.",
      "Atypical mitoses, vascular intrusion, and irregular/infiltrative margins may be present but are not independent recurrence predictors in the cited data.",
      "Epithelioid and myxoid STUMP are exceedingly rare; exclude inflammatory myofibroblastic tumor, PEComa, and other mimics."
    ],
    "ihc": [
      "No defining immunophenotype or validated diagnostic IHC algorithm.",
      "p16, p53, Ki-67, PR, ATRX, and DAXX have been explored for risk stratification, but protocols and cutoffs are not standardized.",
      "Abnormal p53 and/or diffuse p16 and loss of ATRX/DAXX may identify higher-risk subsets in published studies; these findings should not independently establish STUMP or dictate management."
    ],
    "differential": [
      "Leiomyoma with a recognized pattern: exclude bizarre nuclei, FH deficiency, mitotically active, ischemic/apoplectic, cellular, epithelioid, and myxoid patterns before using STUMP.",
      "Leiomyosarcoma: apply the specific criteria for spindle, epithelioid, or myxoid subtype; if criteria are met, do not downgrade to STUMP.",
      "Treatment-related necrosis: correlate with pregnancy, progestins, GnRH agonists, tranexamic acid, or uterine artery embolization.",
      "PEComa and inflammatory myofibroblastic tumor: especially important in epithelioid or myxoid tumors."
    ],
    "molecular": [],
    "pitfalls": [
      "The source recommends a mitotic threshold of ≥8.4/mm² (≥20/10 HPF) for the high-mitotic-count subset, replacing the older 6.31/mm² threshold. The criteria support, rather than replace, integrated judgment."
    ],
    "setting": [
      "Rare; reproductive-age or postmenopausal, mean age about 43 (a decade younger than leiomyosarcoma). Symptoms resemble leiomyoma. Subtypes: spindle, epithelioid, myxoid.",
      "Not recommended terms: atypical smooth muscle neoplasm; atypical leiomyoma.",
      "Genomically heterogeneous, from simple to complex (like LMS, but fewer gains). MED12 changes in up to 10%; HMGA2 in 17.8%; FH changes in a subset. No established diagnostic molecular test."
    ],
    "criteria": [
      "WHO essential: smooth muscle tumor whose features meet neither the leiomyoma nor the leiomyosarcoma criteria."
    ],
    "prognosis": [
      "Recurrence averages 14% (0–50%), mean time to recurrence about 47 months, longer than LMS. Epithelioid and myxoid subtypes recur more.",
      "Atypical mitoses, vascular intrusion and irregular margins are not independent risk factors. Abnormal p53 and/or diffuse p16: 54–56% recurrence versus 7% (wild-type p53 and/or focal or negative p16). ATRX/DAXX loss predicts adverse outcome; these tests are not yet standardized. Not usually staged."
    ],
    "extras": [],
    "pearls": [],
    "lectureOnly": false
  },
  {
    "id": "lms",
    "name": "Leiomyosarcoma (spindle cell / conventional)",
    "group": "smooth",
    "site": "Uterus (vagina, vulva, ligaments, ovary)",
    "clue": "Malignant smooth muscle neoplasm. For conventional spindle-cell uterine LMS, at least two of three criteria are required.",
    "histology": [
      "Long intersecting and/or compact, disorganized cellular fascicles of spindle cells with eosinophilic fibrillary cytoplasm.",
      "Moderate-to-marked nuclear atypia is common; multinucleated tumor cells or osteoclast-like giant cells may occur. Some tumors are deceptively bland at low power.",
      "Mitotic activity is usually high; atypical mitoses are common. Tumor cell necrosis, infiltrative growth, and vascular invasion are common.",
      "Diagnostic threshold: at least two of (1) tumor cell necrosis, (2) moderate-to-marked nuclear atypia, and (3) ≥4 mitoses/mm² (≥10 mitoses/10 HPF using the source field diameter).",
      "Tumor cell necrosis shows an abrupt transition from viable to necrotic tumor without intervening hyalinization or granulation tissue."
    ],
    "ihc": [
      "Desmin, h-caldesmon, and SMA are usually positive, but may be weak or patchy in poorly differentiated, myxoid, or epithelioid areas.",
      "CD10, EMA, and broad-spectrum cytokeratins may be positive; EMA/keratin expression is frequent in epithelioid tumors.",
      "ER and PR are frequently positive. Abnormal p53, RB1, ATRX, and PTEN pathways are common molecularly; selected alterations may be reflected by IHC.",
      "Diffuse nuclear NR4A3 supports an NR4A3-rearranged subset. Diffuse nuclear PLAG1 may correlate with PLAG1 fusion but is not fully specific."
    ],
    "differential": [
      "STUMP: fails to meet at least two conventional LMS criteria; sample extensively and distinguish tumor cell necrosis from ischemic/infarct-type necrosis.",
      "Mitotically active leiomyoma: increased mitoses without atypia or tumor cell necrosis.",
      "Cellular leiomyoma: increased cellularity but bland cytology and rare mitoses.",
      "Endometrial stromal sarcoma: delicate arteriolar network, characteristic permeative pattern, and stromal IHC/molecular profile.",
      "Dedifferentiated LMS: pleomorphic component may lose smooth muscle markers; consider when a conventional smooth muscle tumor is associated with a high-grade pleomorphic component."
    ],
    "molecular": [],
    "pitfalls": [
      "A low-power bland appearance does not exclude LMS. Search for the most atypical and mitotically active areas and sample the tumor–myometrium interface."
    ],
    "setting": [
      "Most common sarcoma of uterus, vulva, vagina and uteropelvic ligaments in adults; 50–60% of uterine sarcomas, 1–2% of uterine malignancies. Median age: perimenopause.",
      "Uterine corpus most common (1% cervix). Extrauterine: vagina, vulva (labia majora), uteropelvic ligaments, ovary. Presents with bleeding, pelvic mass, pain; vulvar tumors as a mass.",
      "Mostly arises de novo; rarely from leiomyoma, bizarre-nuclei leiomyoma or STUMP. Complex genomics (TP53, RB1, ATRX, PTEN, also chromothripsis); frequent homologous recombination deficiency.",
      "Average size 100 mm (uterus), 60 mm (vulvovaginal), 150 mm (ligament/ovary). Soft, fleshy, with necrosis or hemorrhage. Considered intrinsically high-grade; low-grade LMS has no reproducible criteria.",
      "Mitoses are counted in the hotspot. Tumor cell necrosis shows an abrupt transition to viable tumor, without granulation tissue. Dedifferentiated LMS: a pleomorphic component with few smooth muscle marker–positive cells, sometimes with heterologous elements."
    ],
    "criteria": [
      "WHO essential: at least two of (1) tumor cell necrosis, (2) moderate to marked nuclear atypia, (3) ≥ 4 mitoses/mm² (≥ 10/10 HPF of 0.55 mm)."
    ],
    "prognosis": [
      "Poor. Uterine 5-year survival: stage I 48–77%, II 60%, III 45%, IV 29%. No grading or risk system is widely adopted; RAD51B fusions and PDGFRB mutations may be worse.",
      "PARP inhibition has efficacy with somatic BRCA2 deletion. Staged by FIGO/TNM (vulva, vagina and ovary by the corresponding AJCC/UICC TNM)."
    ],
    "extras": [
      "(lecture) Differential for necrosis in a smooth muscle tumor: degeneration and infarct (see Figure 3 for tumor cell necrosis)."
    ],
    "pearls": [],
    "lectureOnly": false
  },
  {
    "id": "lms-epithelioid",
    "name": "Epithelioid leiomyosarcoma",
    "group": "smooth",
    "site": "Uterus",
    "clue": "LMS with ≥50% epithelioid cytomorphology; requires at least two of three subtype-specific malignant criteria.",
    "histology": [
      "At least 50% round/polygonal, often discohesive cells with eosinophilic cytoplasm in nested, corded, nodular, or diffuse arrangements; spindle areas may blend with epithelioid areas.",
      "Rhabdoid or signet-ring-like cells, cytoplasmic clearing, pseudoglandular spaces, and stromal hyalinization may occur.",
      "At least two of: (1) tumor cell necrosis, (2) moderate-to-marked nuclear atypia, and (3) ≥1.7 mitoses/mm² (≥4 mitoses/10 HPF using the source field diameter)."
    ],
    "ihc": [
      "Desmin, h-caldesmon, and SMA may be weak or patchy; smooth muscle differentiation should be assessed with a panel.",
      "EMA and broad-spectrum cytokeratins may be positive and can create an epithelial mimic.",
      "ER/PR may be positive. NR4A3 or PLAG1 rearrangement testing may be useful in selected morphologically uniform epithelioid/myxoid tumors."
    ],
    "differential": [
      "Benign epithelioid leiomyoma: usually <0.8 mitoses/mm², no tumor cell necrosis, and no significant atypia.",
      "PEComa: HMB45/PNL2 and cathepsin K support melanocytic differentiation; TFE3-rearranged tumors may lack smooth muscle markers.",
      "UTROSCT: polyphenotypic sex cord-like architecture and markers.",
      "Carcinoma: keratin/EMA positivity can overlap; correlate with smooth muscle markers and morphology."
    ],
    "molecular": [
      "Molecular confirmation of NR4A3 or PLAG1 fusion helps in epithelioid/myxoid tumors with cytologic uniformity. Diffuse nuclear NR4A3 supports an NR4A3 fusion."
    ],
    "pitfalls": [],
    "setting": [
      "Defined by ≥ 50% epithelioid cells (round or polygonal, often dyscohesive, eosinophilic cytoplasm; nested, corded or diffuse). Rhabdoid or signet-ring cells, clearing, pseudoglands and hyalinization may occur; spindle areas blend in.",
      "A subset has NR4A3 fusions (partners PGR, CARMN, ACTB, SLCO5A1) or PLAG1 fusions; these show uniform nuclei, myxoid/hemorrhagic stroma and macrocysts."
    ],
    "criteria": [
      "WHO essential: ≥ 50% epithelioid cytomorphology and at least two of (1) tumor cell necrosis, (2) moderate to marked atypia, (3) ≥ 1.7 mitoses/mm² (≥ 4/10 HPF)."
    ],
    "prognosis": [
      "As for conventional LMS (poor, stage-dependent)."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "lms-myxoid",
    "name": "Myxoid leiomyosarcoma",
    "group": "smooth",
    "site": "Uterus",
    "clue": "Malignant smooth muscle tumor with prominent myxoid stroma; diagnosis requires at least two of four criteria.",
    "histology": [
      "Myxoid matrix is prominent; two studies cited in the source suggest ≥50% of tumor volume.",
      "Spindle and/or epithelioid tumor cells with scant-to-moderate eosinophilic cytoplasm, arranged singly, in bundles/thin fascicles, or broader intersecting fascicles.",
      "Bulbous nested, tongue-like, or irregular destructive myometrial infiltration is common, but some tumors are circumscribed.",
      "At least two of: (1) tumor cell necrosis, (2) at least focal moderate nuclear atypia, (3) ≥0.8 mitoses/mm² (≥2 mitoses/10 HPF), and (4) infiltrative growth."
    ],
    "ihc": [
      "Desmin, h-caldesmon, and SMA may be weak or patchy in myxoid areas.",
      "NR4A3 or PLAG1 rearrangement testing can be helpful in epithelioid and/or myxoid tumors with cytologic uniformity.",
      "Diffuse nuclear PLAG1 can occur in PLAG1-rearranged sarcoma but may also occur in a subset without detectable rearrangement."
    ],
    "differential": [
      "Myxoid leiomyoma: circumscribed, hypocellular, bland cells, no mitoses, no atypia, and no tumor cell necrosis.",
      "STUMP: falls below the required two malignant criteria.",
      "Endometrial stromal sarcoma: evaluate delicate arterioles, tongue-like permeation, lymphovascular invasion, CD10/IFITM1/ER/PR, and defining fusions.",
      "Inflammatory myofibroblastic tumor and other myxoid sarcomas: exclude with appropriate morphology, IHC, and molecular work-up."
    ],
    "molecular": [
      "NR4A3 or PLAG1 rearrangement testing can be helpful in myxoid tumors with cytologic uniformity."
    ],
    "pitfalls": [],
    "setting": [
      "Myxoid stroma is usually taken as ≥ 50% of the tumor. Gross: gelatinous, mucoid, friable. Mitoses 0–13/mm² (mean 5.5).",
      "PLAG1-rearranged uterine sarcoma is often indistinguishable from myxoid LMS; some mimic myxoid liposarcoma, osteosarcoma or pleomorphic sarcoma."
    ],
    "criteria": [
      "WHO essential: at least two of (1) tumor cell necrosis, (2) at least focal moderate atypia, (3) ≥ 0.8 mitoses/mm² (≥ 2/10 HPF), (4) infiltrative growth."
    ],
    "prognosis": [
      "As for conventional LMS (poor, stage-dependent)."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "ivl",
    "name": "Intravenous leiomyomatosis (IVL)",
    "group": "smooth",
    "site": "Uterus / pelvic veins",
    "clue": "Benign smooth muscle proliferation growing intravascularly, outside or beyond the confines of a leiomyoma; may extend into pelvic veins, IVC, heart, or pulmonary vessels.",
    "histology": [
      "Intravascular plugs or worm-like cords of benign smooth muscle cells resembling leiomyoma, sometimes free-floating within vascular lumina.",
      "Hydropic change, hyalinization, and thick-walled vessels are frequent.",
      "Uncommon patterns include adipocytes (intravenous lipoleiomyomatosis), vascular-rich forms, or benign endometrial glands/stroma (intravenous adenomyomatosis)."
    ],
    "ihc": [
      "Desmin and h-caldesmon are generally positive; ER and PR are usually positive.",
      "CD10 is negative to variably positive."
    ],
    "differential": [
      "Leiomyosarcoma with vascular invasion: look for malignant cytology, tumor cell necrosis, and mitotic activity; IVL is cytologically benign.",
      "Endometrial stromal sarcoma with vascular invasion: small stromal cells and characteristic arteriolar pattern; CD10/IFITM1 and fusion profile support ESS.",
      "Other intravascular spindle-cell lesions: correlate with morphology and smooth muscle lineage markers."
    ],
    "molecular": [],
    "pitfalls": [
      "The intravascular location does not itself mean malignancy. The defining feature is benign smooth muscle growing within vessels."
    ],
    "setting": [
      "Rare (under 5% of uterine smooth muscle tumors); mostly premenopausal (mean age 46). Acceptable terms: intravenous leiomyoma; intravascular leiomyomatosis.",
      "May extend to adnexal and pelvic veins, inferior vena cava, heart (intracardiac) and pulmonary vessels; extrauterine spread pelvic 30–40%, extrapelvic up to about 60% (leg edema, chest pain, dyspnea, syncope, embolism). MRI/CT venography and echocardiography help.",
      "Common clonal origin with leiomyoma (HMGA2 rearrangement); intermediate genomic profile (1p, 10q, 22q loss, 12q gain). Gross: coiled worm-like white plugs in vessels; sample peripheral myometrium and adjacent vessels."
    ],
    "criteria": [
      "WHO essential: intravascular growth of benign smooth muscle cells in the absence of, or outside, a leiomyoma. Desirable: desmin, h-caldesmon, ER, PR."
    ],
    "prognosis": [
      "Recurrence 18–25% (median 16–33 months). Risks: incomplete resection, extrapelvic extension, size > 15 cm, age ≤ 45. Hysterectomy is better than myomectomy. Hormonal therapy has uncertain benefit. Complete excision is the main strategy. Not staged."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "metastasizing-leiomyoma",
    "name": "Metastasizing leiomyoma",
    "group": "smooth",
    "site": "Lung and other extrauterine sites",
    "clue": "Extrauterine, well-demarcated proliferation of benign-appearing gynecologic smooth muscle, most often involving lung.",
    "histology": [
      "Well-demarcated intersecting fascicles of bland spindle cells with moderate eosinophilic cytoplasm and blunt-ended nuclei.",
      "Minimal-to-absent mitoses; no significant atypia or tumor cell necrosis.",
      "Pulmonary lesions may show a peribronchiolar pattern with peripheral entrapment of alveolar spaces."
    ],
    "ihc": [
      "ER and PR are positive; smooth muscle markers support lineage."
    ],
    "differential": [
      "Metastatic leiomyosarcoma: history of LMS or STUMP, atypia, mitoses, and/or necrosis argue against metastasizing leiomyoma.",
      "Primary pulmonary smooth muscle neoplasm: correlate with gynecologic history and compare with prior uterine tumor.",
      "Other spindle-cell pulmonary lesions: use morphology and a lineage-directed panel."
    ],
    "molecular": [],
    "pitfalls": [
      "The source essential criteria include absence of a history of gynecologic or non-gynecologic LMS or STUMP. Compare the extrauterine lesion with the prior uterine tumor whenever possible."
    ],
    "setting": [
      "Rare (about 100 cases); reproductive age. Not recommended term: benign metastasizing leiomyoma.",
      "Lung is most common; also nodes, bone, retroperitoneum, skin, heart, brain. Often incidental on imaging, or dyspnea and cough; may follow hysterectomy or myomectomy by months to decades. Nodules 2–45 mm (mean 18 mm).",
      "Clonally derived from uterine leiomyoma in at least a subset (shared MED12 mutation, RAB2A::PLAG1); comparing uterine and lung profiles can help."
    ],
    "criteria": [
      "WHO essential: smooth muscle tumor without atypia or necrosis and with minimal to absent mitoses in lung, lymph nodes or other extrauterine site; no history of gynecologic or non-gynecologic LMS or STUMP. Desirable: prior uterine-type leiomyoma."
    ],
    "prognosis": [
      "Usually indolent; extensive disease can cause respiratory failure. Hormone-sensitive (progestin, aromatase inhibitors, GnRH agonists). Not usually staged."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "lpd",
    "name": "Leiomyomatosis peritonealis disseminata (LPD)",
    "group": "smooth",
    "site": "Pelvic and abdominal peritoneum",
    "clue": "Multiple benign smooth muscle nodules studding pelvic/abdominal peritoneal surfaces.",
    "histology": [
      "Multiple, often miliary, well-circumscribed superficial peritoneal or omental nodules.",
      "Nodules resemble typical or cellular leiomyoma, with fascicles of bland smooth muscle, absent-to-mild atypia, and low mitotic activity.",
      "No destructive invasion is expected; endometriosis or endosalpingiosis may coexist."
    ],
    "ihc": [
      "Smooth muscle markers confirm differentiation."
    ],
    "differential": [
      "Peritoneal dissemination of leiomyosarcoma: atypia, mitotic activity, tumor cell necrosis, and destructive invasion argue against LPD.",
      "Implantation after morcellation: correlate with surgical history and distribution.",
      "Other peritoneal spindle-cell proliferations: confirm smooth muscle lineage and exclude mimics."
    ],
    "molecular": [
      "MED12 mutation may be identified. Complex genomic changes should prompt consideration of other malignancy."
    ],
    "pitfalls": [],
    "setting": [
      "Rare, reproductive age; over 70% are pregnant or on oral contraceptives. Often incidental at cesarean section or tubal ligation. Acceptable term: disseminated peritoneal leiomyomatosis.",
      "Miliary firm white nodules under 10 mm on peritoneum and omentum, without invasion. Nodules share MED12 mutation or LOH (uniclonal; related to uterine leiomyoma). Endometriosis or endosalpingiosis in 10%.",
      "Distinguish from implants after morcellation."
    ],
    "criteria": [
      "WHO essential: multiple or miliary nodules of benign smooth muscle superficially involving peritoneal surfaces. Desirable: smooth muscle marker positivity."
    ],
    "prognosis": [
      "Clinically benign; may recur in a later pregnancy if incompletely excised. Responds to GnRH agonists or aromatase inhibitors. Not staged."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "esn",
    "name": "Endometrial stromal nodule (ESN)",
    "group": "stromal",
    "site": "Uterus",
    "clue": "Benign, well-circumscribed endometrial stromal neoplasm; distinction from LGESS requires examination of the entire tumor–myometrium interface.",
    "histology": [
      "Well-circumscribed nodule composed of densely cellular, uniform small cells resembling proliferative endometrial stroma, with scant cytoplasm and round-to-oval nuclei.",
      "Arterioles may be hyalinized and surrounded by whorled tumor cells; scattered large vessels may occur at the periphery.",
      "Up to three finger-like projections extending <3 mm from the tumor border have been permitted in the source criteria.",
      "Mitotic activity is usually low but an increased count alone does not exclude ESN.",
      "Other patterns may include smooth muscle, fibromyxoid, sex cord-like, endometrioid glandular, epithelioid, or rhabdoid differentiation."
    ],
    "ihc": [
      "The immunophenotype mirrors LGESS; CD10, ER, and PR are desirable supportive markers.",
      "Molecular fusion (e.g., JAZF1::SUZ12 or PHF1-related) does not distinguish ESN from ESS."
    ],
    "differential": [
      "LGESS: permeative myometrial invasion and/or lymphovascular invasion; irregularity exceeding the limited ESN border allowance.",
      "Cellular leiomyoma: smooth muscle fascicles and h-caldesmon/desmin support smooth muscle differentiation.",
      "UTROSCT: sex cord-like patterns without a conventional endometrial stromal tumor component."
    ],
    "molecular": [
      "Rare cases with JAZF1::BCORL1 or YWHAE::NUTM2 are described; diagnose ESN with such alterations with caution."
    ],
    "pitfalls": [
      "ESN cannot be reliably separated from LGESS on curettage or a limited biopsy because the tumor–myometrium interface is required."
    ],
    "setting": [
      "Rare (0.3 per 100,000 person-years); perimenopausal, mean age 53. Acceptable term: benign endometrial stromal tumor. Submucosal, intramural or rarely subserosal.",
      "Solid, yellow to tan, mean 70 mm; may be polypoid or cystic. About 70% of classic cases have JAZF1::SUZ12."
    ],
    "criteria": [
      "WHO essential: well-demarcated nodule; cells like proliferative-phase stroma; no more than 3 mm of myometrial invasion; no lymphovascular invasion. Desirable: CD10, ER, PR."
    ],
    "prognosis": [
      "Excellent if the myometrial interface is well sampled. Tumors with limited infiltration can recur or metastasize and are diagnosed as LGESS. Not staged."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "lgess",
    "name": "Low-grade endometrial stromal sarcoma (LGESS)",
    "group": "stromal",
    "site": "Uterus (extrauterine in endometriosis)",
    "clue": "Infiltrative neoplasm of endometrial stromal-type cells, typically with low-grade cytology and a delicate arteriolar network.",
    "histology": [
      "Irregular, densely cellular islands of small uniform spindle cells with scant cytoplasm, oval/fusiform nuclei, inconspicuous nucleoli, and minimal atypia.",
      "Delicate arteriolar network; tumor cells may form perivascular whorls. Vessels may be hyalinized or curvilinear.",
      "Uterine tumors show tongue-like myometrial permeation and/or lymphovascular invasion. Extrauterine tumors may be multinodular and associated with endometriosis.",
      "Even a predominantly circumscribed tumor with >3 finger-like projections exceeding 3 mm is classified as LGESS/limited infiltration in the source framework.",
      "Mitotic activity is usually low (<2.1/mm²) but can occasionally be brisk. Variant differentiation includes smooth muscle, fibromyxoid, sex cord-like, epithelioid, skeletal muscle, and fatty patterns."
    ],
    "ihc": [
      "Typically strong/diffuse CD10, IFITM1, WT1, ER, and PR; cyclin D1 absent or limited (<50% of tumor nuclei).",
      "Broad-spectrum keratin may be positive. Desmin/SMA/h-caldesmon may highlight smooth muscle-differentiated areas.",
      "Sex cord-like areas may express inhibin and calretinin. TSC2-mutant epithelioid areas may express HMB45, Melan-A, or cathepsin K."
    ],
    "differential": [
      "ESN: sharply circumscribed with only limited permitted finger-like projections; no lymphovascular invasion and no extensive myometrial permeation.",
      "HGESS: monomorphic high-grade round/spindle cells, brisk mitoses, often necrosis/LVI, and cyclin D1/BCOR-associated molecular profile.",
      "Cellular leiomyoma: smooth muscle phenotype; CD10 can be positive in cellular leiomyoma, so no single marker is definitive.",
      "UTROSCT: sex cord architecture with polyphenotypic immunoprofile but without a component of conventional endometrial stromal tumor."
    ],
    "molecular": [
      "JAZF1::SUZ12 is the most common fusion; other JAZF1/PHF1-related fusions occur. Molecular confirmation is useful in unusual morphology but does not separate ESN from LGESS.",
      "ESR1 mutation testing is recommended in LGESS with high-grade transformation or altered hormone receptor status. TSC2 alterations may underlie epithelioid/sex cord-like morphology."
    ],
    "pitfalls": [
      "A low mitotic count does not make a tumor benign. The key distinction from ESN is the infiltrative interface and/or lymphovascular invasion."
    ],
    "setting": [
      "Second most common uterine sarcoma; median age 52 (range 17–96). Risks: prolonged estrogen or tamoxifen, pelvic radiation. Presents with bleeding, pelvic pain, uterine mass, or lung/adnexal/nodal metastasis.",
      "Extrauterine tumors (adnexa, peritoneum, bowel wall, vagina, retroperitoneum) usually arise in endometriosis; they are accepted as extrauterine LGESS after excluding a uterine primary. Not recommended term: endometrial stromal tumor with limited infiltration.",
      "JAZF1::SUZ12 in 55–66%; other PHF1 and polycomb fusions are rare. ESR1 and TSC2 mutations can occur. Gross: tongue-like myometrial infiltration and intravascular plugs."
    ],
    "criteria": [
      "WHO essential: diffuse infiltrative growth of small uniform cells resembling proliferative-type stroma; uterine tumors need permeative myometrial infiltration and/or lymphovascular invasion; extrauterine tumors need exclusion of a uterine primary. Desirable: CD10, ER, PR; fusions in challenging cases; endometriosis for extrauterine tumors."
    ],
    "prognosis": [
      "Indolent with a protracted course. Stage I uterine: 5-year PFS 89.5%, disease-specific survival 92.0%. Lymphadenectomy without adenopathy gives no benefit.",
      "High-grade transformation or altered ER may reflect ESR1 hotspot mutation (endocrine resistance; test). TSC2-mutant tumors respond to hormone suppression and mTOR inhibition. Staged as uterine sarcoma (ovarian tumors by ovarian TNM/FIGO)."
    ],
    "extras": [
      "(lecture) Formerly called endolymphatic stromal myosis. Features favoring endometrial stromal tumor over cellular/epithelioid leiomyoma: multinodular “bag of worms” growth; spiral-type vessels with hyalinized walls; absent large thick-walled vessels and cleft-like spaces; CD10+ with caldesmon− and desmin− (CD10 alone is not specific, see above).",
      "(lecture) IHC: Vim+, CD10+, ER/PR+, inhibin+ (sex cord-like foci), CD99+."
    ],
    "pearls": [],
    "lectureOnly": false
  },
  {
    "id": "hgess",
    "name": "High-grade endometrial stromal sarcoma (HGESS)",
    "group": "stromal",
    "site": "Uterus",
    "clue": "High-grade endometrial stromal neoplasm defined by characteristic molecular subsets, including YWHAE-, BCOR-, and BCORL1-altered tumors.",
    "histology": [
      "Expansile, permeative, or infiltrative growth; more than one invasion pattern may coexist.",
      "Round-cell, spindle-cell, or mixed morphology with monomorphic mild-to-moderate atypia and readily identifiable mitoses (>4.21/mm² in the source); lymphovascular invasion and necrosis are usually present.",
      "A low-grade component may coexist and can predominate, so extensive sampling is essential.",
      "YWHAE::NUTM2 tumors: round cells with eosinophilic cytoplasm, irregular high-grade nuclei, vesicular chromatin, and high mitotic activity; may coexist with fibromyxoid or conventional LGESS.",
      "ZC3H7B::BCOR / variant BCOR::BCORL1 tumors: haphazard fascicular spindle cells in fibrous-to-fibromyxoid stroma, mild-to-moderate atypia, and at least focal high mitotic activity.",
      "BCOR ITD tumors: round/spindle or haphazard spindle-cell growth; may contain a bland low-grade component."
    ],
    "ihc": [
      "YWHAE::NUTM2 high-grade component: diffuse strong nuclear cyclin D1 and BCOR; may express KIT, CD56, and CD99; DOG1 negative.",
      "ZC3H7B::BCOR: strong diffuse cyclin D1 and CD10; ER/PR variable; BCOR positive in only about half of cases; desmin negative, focal SMA/caldesmon may occur.",
      "BCOR ITD: diffuse strong nuclear cyclin D1 and/or BCOR; CD10 variable; usually ER/PR negative; may express desmin but is usually SMA/caldesmon negative.",
      "Fusion/ITD-defined HGESS is consistently TP53 wild type in the supplied source; a TP53 mutation/high copy-number complexity should prompt reconsideration."
    ],
    "differential": [
      "LGESS with high-grade transformation: a low-grade component and a characteristic LGESS fusion may be present; ESR1 hotspot mutation may accompany transformation.",
      "Undifferentiated uterine sarcoma, NCF: diagnosis of exclusion; lacks defining HGESS fusion/ITD and may show pleomorphic morphology and mutant-pattern p53.",
      "Undifferentiated endometrial carcinoma: exclude with epithelial markers and appropriate morphology.",
      "SMARCA4-deficient uterine sarcoma: exclude with SMARCA4/BRG1 assessment in the appropriate setting."
    ],
    "molecular": [
      "Defining alterations include YWHAE::NUTM2A/B, ZC3H7B::BCOR, variant BCOR/BCORL1 fusions, and BCOR internal tandem duplication; less common KDM2B fusions are emerging.",
      "Molecular confirmation is particularly important when morphology or IHC is equivocal."
    ],
    "pitfalls": [
      "Diffuse cyclin D1 or BCOR is a surrogate, not a substitute for molecular confirmation when the diagnosis is uncertain. Pan-TRK staining can occur without an NTRK rearrangement in BCOR/YWHAE-altered tumors."
    ],
    "setting": [
      "Rare: about 0.2% of uterine malignancies, 1–2 per million women per year; age 17–79, mostly perimenopausal. Bleeding, pelvic pain, uterine mass.",
      "Defined by YWHAE::NUTM2A/B, ZC3H7B::BCOR or other BCOR/BCORL1 fusions, or BCOR internal tandem duplication (also emerging KDM2B fusions). TP53 wild type. Bulky tan-yellow fleshy mass with hemorrhage and necrosis."
    ],
    "criteria": [
      "WHO essential: monomorphic high-grade round and/or spindle cells with brisk mitoses (at least focal). Desirable: diffuse cyclin D1 and/or BCOR; molecular confirmation of YWHAE fusion, BCOR/BCORL1 fusion or BCOR ITD."
    ],
    "prognosis": [
      "More aggressive than LGESS, especially YWHAE::NUTM2A/B with CDKN2A loss. Anthracycline-based therapy may help recurrent YWHAE::NUTM2A/B sarcoma. Experience is limited for discordant tumors (molecularly high-grade with low-grade histology, and the reverse). Staged as uterine sarcoma."
    ],
    "pearls": [
      "If no fusion or ITD is found after appropriate testing, reconsider the diagnosis, especially with TP53 mutation or high copy-number alteration.",
      "LGESS with high-grade transformation (de novo or in recurrence; CD10, ER, PR lost) is currently classified as LGESS with high-grade transformation."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "polyp",
    "name": "Endometrial polyp",
    "group": "mixed",
    "site": "Uterus",
    "clue": "Benign polypoid endometrial lesion with altered/fibrotic stroma, thick-walled vessels, and disorganized glands.",
    "histology": [
      "Polypoid architecture with altered, often fibrotic stroma, scattered thick-walled vessels, and embedded disorganized glands.",
      "Glands may be proliferative, atrophic, or secretory; endocervical-type mucinous and ciliated/tubal metaplasia are common.",
      "Torsion may cause hemorrhagic infarction, epithelial metaplasia, and reactive atypia.",
      "Unlike adenosarcoma, there is no atypical mitotically active periglandular stromal cuff and typically no leaf-like projections into cystically dilated glands.",
      "Polyps with unusual stromal features overlap with low-grade adenosarcoma but do not meet full criteria; the source describes these as benign if completely excised."
    ],
    "ihc": [
      "No specific IHC profile is required in the supplied source; use targeted stains when evaluating a stromal or epithelial mimic."
    ],
    "differential": [
      "Adenosarcoma: leaf-like architecture and periglandular cuffing by hypercellular neoplastic stroma, often with mitotic activity.",
      "Adenomyomatous polyp: prominent smooth muscle component; do not label an ordinary polyp with only minor smooth muscle as adenomyoma.",
      "Atypical hyperplasia/carcinoma: inspect glands carefully, particularly in postmenopausal or tamoxifen-associated polyps."
    ],
    "molecular": [],
    "pitfalls": [],
    "setting": [
      "Found in up to 51% of women; mostly perimenopausal or postmenopausal; common with tamoxifen. Bleeding or infertility, or asymptomatic; recurrence up to 13%.",
      "Stroma is clonal (HMGA1/HMGA2 rearrangements). Tamoxifen polyps are large and often multiple with staghorn glands and a bland stromal cuff. Prominent smooth muscle makes it an adenomyomatous polyp.",
      "The category “adenofibroma” was removed (5th edition): such tumors are low-grade adenosarcoma or polyps with atypical architecture. Concurrent atypical hyperplasia or carcinoma (including serous carcinoma) can occur."
    ],
    "criteria": [
      "WHO essential: polypoid configuration with irregular (branched or cystically dilated) glands in fibromyomatous and/or endometrial-type stroma with thick-walled vessels."
    ],
    "prognosis": [
      "Benign. Polyps with unusual stromal features are benign if completely excised."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "adenomyoma",
    "name": "Adenomyoma",
    "group": "mixed",
    "site": "Uterus (cervix, ligament, ovary)",
    "clue": "A mass of endometrioid-type glands, endometrioid-type stroma, and smooth muscle; cervical endocervical-type adenomyoma is a distinct glandular pattern.",
    "histology": [
      "Corpus, broad ligament, or ovarian adenomyoma: nodules/polyps of predominantly bland endometrioid-type glands/cysts surrounded by endometrioid-type stroma and smooth muscle, with smooth muscle usually predominant.",
      "Tubal, mucinous, or squamous metaplasia may occur. Endometrioid stroma may be inconspicuous in parts of the lesion.",
      "Smooth muscle is usually bland, without increased cellularity; occasional bizarre nuclei may occur without mitotic activity.",
      "Cervical endocervical-type adenomyoma: predominantly or exclusively endocervical-type mucinous glands with intracellular mucin and basal nuclei, surrounded by bland smooth muscle; endometrial stroma is absent."
    ],
    "ihc": [
      "Endometrioid-type stromal component: CD10 positive; SATB2 may be positive.",
      "Smooth muscle component: desmin, SMA, and h-caldesmon positive."
    ],
    "differential": [
      "Endometrial polyp with smooth muscle: a minor smooth muscle component is insufficient for adenomyoma.",
      "Adenosarcoma: neoplastic hypercellular periglandular stroma, leaf-like architecture, and mitotic activity.",
      "Atypical glandular lesion/carcinoma: evaluate glandular cytology and architecture independently."
    ],
    "molecular": [],
    "pitfalls": [],
    "setting": [
      "Acceptable terms: endometrioid-type adenomyoma; polypoid adenomyoma; endocervical-type adenomyoma. Mostly corpus; occasionally cervix, broad ligament, ovary. Wide age range; bleeding is typical.",
      "Some are a localized form of adenomyosis (present in 30.8%); no MED12 exon 2 mutation. Size 3–170 mm; intramural, white whorled, small cysts."
    ],
    "criteria": [
      "WHO essential: mass of endometrioid-type glands, endometrioid-type stroma and smooth muscle; or, less commonly, endocervical-type glands and smooth muscle."
    ],
    "prognosis": [
      "Benign; uneventful after excision. Do not call a polyp with minor smooth muscle an adenomyoma."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "adenosarcoma",
    "name": "Müllerian adenosarcoma",
    "group": "mixed",
    "site": "Uterus (vagina, ovary, tube, ligament)",
    "clue": "Biphasic neoplasm with benign or mildly atypical epithelial glands and malignant mesenchymal stroma.",
    "histology": [
      "Broad leaf-like (phyllodes-like) architecture and/or dilated glands lined by benign endometrial or ciliated epithelium, each surrounded by a distinct cuff of neoplastic stroma hypercellular relative to adjacent stroma.",
      "Stromal atypia and mitoses are variable and may be subtle; extensive sampling is important.",
      "Sarcomatous overgrowth is defined as pure sarcoma without epithelium occupying ≥25% of tumor volume. Sex cord differentiation does not count as sarcomatous overgrowth.",
      "Heterologous rhabdomyosarcomatous differentiation may occur.",
      "High-grade sarcoma may show marked pleomorphism, brisk mitoses (often >4.21/mm² in the source), and necrosis; it may occur with or without sarcomatous overgrowth."
    ],
    "ihc": [
      "CD10, ER, and PR are often positive in the stromal component, but may be lost in sarcomatous overgrowth.",
      "Myogenin and MYOD1 help confirm heterologous rhabdomyosarcomatous differentiation.",
      "High-grade areas may show mutation-type p53."
    ],
    "differential": [
      "Endometrial polyp with unusual stromal features: lacks the full combination of leaf-like architecture and atypical mitotically active periglandular stromal cuffing.",
      "Adenofibroma: the historical category is no longer retained; prior cases should be reconsidered as benign polyp with atypical architecture or low-grade adenosarcoma.",
      "Carcinosarcoma: both epithelial and mesenchymal components are malignant; in adenosarcoma the epithelial component is benign or only mildly atypical.",
      "Adenomyoma: bland smooth muscle predominates; no neoplastic periglandular stromal cuff."
    ],
    "molecular": [
      "Molecular testing is not diagnostic; alterations are found in small percentages of tumors (see setting)."
    ],
    "pitfalls": [
      "Sarcomatous overgrowth is a quantitative definition (≥25% pure sarcoma). Do not count sex cord differentiation as sarcomatous overgrowth."
    ],
    "setting": [
      "5.5–9.0% of uterine sarcomas, about 1% of female genital tract neoplasms; mostly postmenopausal; recurrent polyps are common. Acceptable term: Müllerian adenosarcoma. Subtype: with sarcomatous overgrowth.",
      "Extrauterine tumors probably arise from endometriosis; some are linked to tamoxifen. No recurrent fusion; MYBL1 gain and 8q13 amplification (usually with overgrowth); DICER1 RNase IIIb, PI3K/PTEN, NCOA2/3 fusion, BAP1 loss; high-grade tumors show TP53, high copy number and ATRX loss.",
      "Gross: polypoid mass filling the cavity (mean 50–60 mm), may prolapse through the cervix. Ovarian tumors are large; tubal ones intraluminal."
    ],
    "criteria": [
      "WHO essential: broad leaf-like (phyllodes-like) growth and/or dilated glands lined by benign endometrial or ciliated epithelium, surrounded by a cuff of hypercellular neoplastic stroma. Desirable: stromal mitotic activity."
    ],
    "prognosis": [
      "Generally favorable compared with other gynecologic sarcomas. Adverse: sarcomatous overgrowth, deep myometrial invasion, extrauterine involvement, high-grade atypia, aberrant p53. Ovarian adenosarcomas are more aggressive.",
      "Staged by UICC TNM/FIGO; pT1 is based on myometrial invasion, not size."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "rhabdomyoma",
    "name": "Genital rhabdomyoma",
    "group": "skeletal",
    "site": "Vagina (cervix, vulva)",
    "clue": "Benign mature skeletal muscle neoplasm, typically subepithelial in the lower genital tract.",
    "histology": [
      "Well-circumscribed subepithelial proliferation of polygonal, spindle, and/or elongated mature rhabdomyoblasts in fibrous stroma.",
      "Some cells show cross-striations. A cambium layer and mitotic activity are absent; scattered atypical cells may occur."
    ],
    "ihc": [
      "Desmin positive; myogenin and MYOD1 support skeletal muscle differentiation."
    ],
    "differential": [
      "Embryonal rhabdomyosarcoma: primitive cells, subepithelial cambium layer, frequent mitoses/apoptosis, and immature rhabdomyoblasts.",
      "Atypical smooth muscle tumor: use myogenin/MYOD1 to establish skeletal muscle differentiation."
    ],
    "molecular": [],
    "pitfalls": [],
    "setting": [
      "Least common extracardiac rhabdomyoma; fewer than 30 vaginal and 3 cervical cases. Age range 30–65. Often asymptomatic; dyspareunia, bleeding or urinary compression when symptomatic. Acceptable term: genital rhabdomyoma.",
      "Solitary polypoid or nodular lesion under 20 mm. Unlike fetal rhabdomyoma, not linked to basal cell nevus syndrome."
    ],
    "criteria": [
      "WHO essential: well-circumscribed subepithelial proliferation of mature rhabdomyoblasts without atypia or mitotic activity; no cambium layer."
    ],
    "prognosis": [
      "Benign; cured by total excision."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "rms",
    "name": "Rhabdomyosarcoma (ERMS, ARMS, PRMS)",
    "group": "skeletal",
    "site": "Vagina, cervix, corpus, vulva",
    "clue": "Malignant skeletal muscle neoplasm; classify by morphology as embryonal, alveolar, or pleomorphic when it arises as a primary rhabdomyosarcoma.",
    "histology": [
      "Embryonal RMS (ERMS): often polypoid and partly covered by squamous or glandular epithelium; primitive dark ovoid-to-spindled cells in edematous or collagenous stroma. A subepithelial cambium layer or peritheliomatous condensation around glands may be present. Strap cells, rounded rhabdomyoblasts, and rare spider cells may occur; overt rhabdomyoblasts can be inconspicuous. Mitoses and apoptosis are frequent.",
      "ERMS may show focal anaplasia; fetal-type cartilage occurs in about 40% in the supplied source and is mostly associated with DICER1 alterations.",
      "Alveolar RMS (ARMS): small round blue cells in loose cohesive nests/alveoli separated by collagenous septa; central cells lose cohesion while peripheral cells adhere to septa. A solid pattern may lack fibrous septa.",
      "Pleomorphic RMS (PRMS): admixture of round, polygonal, bizarre, and spindle cells with marked atypia, with or without giant cells.",
      "When rhabdomyoblastic differentiation occurs within another neoplasm (e.g., adenosarcoma or carcinosarcoma), do not classify the entire tumor as a primary RMS subtype."
    ],
    "ihc": [
      "Myogenin and MYOD1 are specific nuclear markers; often diffuse in ARMS and PRMS, but may be focal in ERMS.",
      "Desmin, myoglobin, myosin, and MSA may be positive; SMA is negative in the source description."
    ],
    "differential": [
      "Benign genital rhabdomyoma: mature cells, no cambium layer, no mitotic activity.",
      "Adenosarcoma with rhabdomyoblastic differentiation: identify the biphasic phyllodes-like architecture and benign epithelial component.",
      "Carcinosarcoma with heterologous rhabdomyosarcoma: identify malignant epithelial and mesenchymal components.",
      "Other small round-cell tumors: establish skeletal muscle differentiation with nuclear myogenin/MYOD1 and use molecular testing as appropriate."
    ],
    "molecular": [
      "DICER1 mutation analysis is recommended when available in uterine and tubo-ovarian ERMS.",
      "PAX3::FOXO1 and PAX7::FOXO1 account for most fusion-positive ARMS; fusion testing may be helpful in selected cases."
    ],
    "pitfalls": [],
    "setting": [
      "ERMS: more than 75% of lower tract RMS; vagina in children, cervix and corpus in adolescents and adults; rarely tube/ovary. ARMS: least common, mostly vulva. PRMS: corpus, postmenopausal, with bleeding.",
      "Not recommended terms: sarcoma botryoides; mixed embryonal and alveolar rhabdomyosarcoma. Cervical/vaginal ERMS often presents as a grape-like polyp.",
      "Uterine and tubo-ovarian ERMS mostly carry DICER1 alterations (DICER1 syndrome; fetal-type cartilage in about 40%). Non-DICER1 ERMS: RAS pathway mutations. ARMS: PAX3::FOXO1 (70–90%) or PAX7::FOXO1 (10–30%). PRMS: TP53 and RB1.",
      "Anaplasia occurs in about 15% of ERMS. Diagnose only after excluding adenosarcoma or carcinosarcoma; RMS arising within another neoplasm is not subtyped."
    ],
    "criteria": [
      "WHO essential. ERMS: primitive cells with subepithelial condensation (cambium layer), with or without rhabdomyoblasts; desmin with variable myogenin/MYOD1. ARMS: classic alveolar or solid pattern; desmin and nuclear myogenin/MYOD1. PRMS: epithelioid and spindle rhabdomyoblasts with marked pleomorphism; variable desmin, myogenin, MYOD1. Desirable: molecular confirmation in selected cases."
    ],
    "prognosis": [
      "Overall 5-year survival about 70%, better in young ERMS patients; DICER1-associated ERMS has an improved outlook (refer for germline testing and counseling). ARMS without fusion behaves like ERMS. Female genital tract is a favorable site in the IRSG system."
    ],
    "extras": [
      "(lecture) Botryoid (embryonal) RMS of the vagina: most common malignant vaginal tumor in children, mostly under 5 years, anterior vaginal wall; grape-like clusters; myxoid stroma with undifferentiated small round or spindle cells, tennis-racket cells with eosinophilic cytoplasm, cambium layer; desmin+, actin+, myogenin+, MyoD1+; 10-year survival 91%."
    ],
    "pearls": [],
    "lectureOnly": false
  },
  {
    "id": "myxoma",
    "name": "Ovarian myxoma",
    "group": "misc",
    "site": "Ovary",
    "clue": "Benign intraparenchymal ovarian myxoid neoplasm with bland spindle/stellate cells and abundant capillary-type vessels.",
    "histology": [
      "Typically well-circumscribed but unencapsulated intraparenchymal lesion; abundant myxoid matrix displaces follicles and their derivatives.",
      "Spindle-to-stellate cells with long tapering processes and bland oval, sometimes indented nuclei; occasional pseudoinclusions; absent-to-minimal mitoses.",
      "Small capillary-type vessels, sometimes plexiform; small cysts/pseudocysts and hemorrhage with or without fibrin may occur."
    ],
    "ihc": [
      "Alcian blue highlights abundant hyaluronic-acid-rich matrix.",
      "Tumor cells typically express vimentin and SMA; negative for inhibin, desmin, S100, cytokeratins, and EMA."
    ],
    "differential": [
      "Sex cord-stromal tumor: inhibin and other sex cord markers support this lineage; ovarian myxoma is typically inhibin negative.",
      "Myxoid smooth muscle tumor: desmin/h-caldesmon and smooth muscle morphology support smooth muscle differentiation.",
      "Nerve sheath myxoma: S100 positivity would argue against ovarian myxoma."
    ],
    "molecular": [],
    "pitfalls": [],
    "setting": [
      "Rare; reproductive age. Typically under 100 mm, mucoid/gelatinous. Pathogenesis uncertain (possible relation to fibroma/thecoma). Not staged."
    ],
    "criteria": [
      "WHO essential: paucicellular tumor with extensive myxoid matrix; bland oval to spindle cells; abundant capillaries with or without a plexiform pattern."
    ],
    "prognosis": [
      "Benign."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "utrosct",
    "name": "Uterine tumor resembling ovarian sex cord tumor (UTROSCT)",
    "group": "misc",
    "site": "Uterus",
    "clue": "Uterine tumor with sex cord-like patterns and no conventional endometrial stromal tumor component; most behave indolently but recurrence is possible.",
    "histology": [
      "Usually well-circumscribed, but an irregular edge with entrapment of surrounding smooth muscle may occur.",
      "Sheets, cords, nests, insulae, trabeculae, or tubules; occasionally retiform. The proportion of sex cord-like morphology varies.",
      "Cells have scant-to-abundant pale/foamy or eosinophilic cytoplasm, sometimes rhabdoid; nuclei are usually ovoid with minimal atypia and low mitotic activity.",
      "A subset shows atypia, brisk mitoses, necrosis, and vascular invasion—features associated with malignant behavior."
    ],
    "ihc": [
      "Polyphenotypic profile: variable inhibin, calretinin, WT1, CD56, CD99, SF1, FOXL2, Melan-A, epithelial markers, ER/PR, smooth muscle markers, and CD10.",
      "GREB1 or ESR1 rearrangements may be detected; absence of recurrent LGESS rearrangements supports distinction in the appropriate context."
    ],
    "differential": [
      "LGESS with sex cord-like differentiation: look for a conventional endometrial stromal component and characteristic LGESS molecular alterations.",
      "Ovarian sex cord-stromal tumor involving uterus: correlate with ovarian primary and clinical/radiologic findings.",
      "Epithelioid smooth muscle tumor: smooth muscle morphology and marker profile may predominate."
    ],
    "molecular": [],
    "pitfalls": [
      "No single sex cord marker is specific. The essential criterion is sex cord pattern without a component of endometrial stromal tumor."
    ],
    "setting": [
      "Under 1% of uterine mesenchymal tumors; mean age 48 (12–86); bleeding, pain or incidental. Corpus more than cervix; mean 60 mm.",
      "ESR1 or GREB1 rearrangements (partners NCOA1/2/3 and others); no JAZF1::SUZ12, FOXL2 or DICER1 alterations. ESR1-rearranged tumors occur in younger women."
    ],
    "criteria": [
      "WHO essential: sex cord patterns without a component of endometrial stromal tumor. Desirable: sex cord markers; GREB1 or ESR1 fusion and absence of LGESS rearrangements."
    ],
    "prognosis": [
      "Usually benign but low malignant potential: recurrence 6–23%. Malignant behavior is linked to more than three of: moderate atypia, necrosis, infiltrative borders, size over 50 mm, over 1.27 mitoses/mm². GREB1-fused tumors are larger and recur sooner; extensive rhabdoid morphology is also adverse. Staged as uterine sarcoma."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "pecoma",
    "name": "Perivascular epithelioid cell tumor (PEComa)",
    "group": "misc",
    "site": "Uterus (cervix, vagina, vulva, ovary, ligament)",
    "clue": "Myomelanocytic neoplasm composed of epithelioid and/or spindle cells, often arranged around delicate vessels.",
    "histology": [
      "Often circumscribed but may show permeative tongue-like or infiltrative growth.",
      "Epithelioid and/or spindle cells with clear-to-eosinophilic granular cytoplasm; nests, sheets, cords, or fascicles.",
      "Delicate thin-walled vessels and radial/perivascular arrangement are characteristic clues; multinucleated, lipid-rich, rhabdoid, or melanin-containing cells and stromal hyalinization may occur.",
      "Atypia, mitoses, and necrosis may be present. Sclerosing PEComa has extensive stromal hyalinization.",
      "Rare patterns include LAM-like morphology, PEComa/leiomyosarcoma biphasic tumors, and PEComa/LGESS hybrid morphology."
    ],
    "ihc": [
      "Conventional PEComa: melanocytic markers HMB45 and PNL2 are most sensitive; Melan-A may be focal or negative; cathepsin K often strong/diffuse but not specific.",
      "Smooth muscle markers (desmin, h-caldesmon, SMA) are variably expressed.",
      "TFE3-rearranged PEComa: uniform epithelioid cells with clear/eosinophilic cytoplasm; diffuse TFE3, HMB45, and cathepsin K; Melan-A and smooth muscle markers often rare/absent."
    ],
    "differential": [
      "Epithelioid leiomyoma/LMS: smooth muscle markers without melanocytic marker profile; PEComa usually has myomelanocytic differentiation.",
      "TSC2-mutant LGESS: may show epithelioid areas expressing HMB45, Melan-A, or cathepsin K; look for conventional LGESS component and stromal markers/fusions.",
      "Clear cell carcinoma: epithelial markers and organ-specific context; PEComa usually lacks keratin expression.",
      "TFE3-rearranged tumors of other lineages: confirm with morphology, marker panel, and molecular testing."
    ],
    "molecular": [
      "TSC1/TSC2 inactivating alterations support PEComa but their absence does not exclude it.",
      "TFE3 rearrangement testing is useful when TFE3 IHC is equivocal or the phenotype is unusual."
    ],
    "pitfalls": [],
    "setting": [
      "Uncommon; median age 56 (27–86). Pelvic mass, bleeding or pain, or incidental. About 10% occur with tuberous sclerosis. Median 55 mm.",
      "TSC1/TSC2 inactivation (mTOR activation); TFE3-translocation subtype is mutually exclusive with these. PEComatosis = multiple microscopic PEComas."
    ],
    "criteria": [
      "WHO essential: epithelioid or spindle cells with clear to granular eosinophilic cytoplasm and myomelanocytic differentiation (in the TFE3 subtype, diffuse TFE3 expression and/or TFE3 rearrangement if smooth muscle markers are negative)."
    ],
    "prognosis": [
      "Most gynecologic PEComas are benign; several clinicopathologic algorithms exist. Malignant tumors often have TP53, RB1, ATRX, BRCA2, CDKN2A or RAD51B alterations; mTOR inhibitors can be considered, including for TFE3 tumors. Malignant PEComa is staged as uterine sarcoma."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "uus",
    "name": "Undifferentiated uterine sarcoma, not classified further (NCF)",
    "group": "misc",
    "site": "Uterus",
    "clue": "High-grade malignant mesenchymal tumor with no identifiable line of differentiation after extensive sampling, IHC, and appropriate molecular exclusion.",
    "histology": [
      "Destructive myometrial invasion.",
      "More often sheets of variably pleomorphic epithelioid and/or spindle cells with brisk mitotic activity; necrosis and lymphovascular invasion are common.",
      "Uniform monomorphic tumors should trigger a careful search for HGESS, SMARCA4-deficient uterine sarcoma, or undifferentiated endometrial carcinoma.",
      "The entity is heterogeneous and is a diagnosis of exclusion; adequate sampling is essential to exclude a recognizable differentiated component."
    ],
    "ihc": [
      "May show focal nonspecific SMA; should be negative for desmin and caldesmon in the source description.",
      "Some cases show ER/PR or variable nonspecific CD10.",
      "Many pleomorphic tumors show mutant-pattern p53, unlike molecularly defined fusion-driven HGESS, which is consistently TP53 wild type in the source."
    ],
    "differential": [
      "HGESS: exclude YWHAE, BCOR/BCORL1 fusions or BCOR ITD; use cyclin D1/BCOR as surrogates and molecular confirmation.",
      "SMARCA4-deficient uterine sarcoma: assess BRG1/SMARCA4.",
      "Undifferentiated endometrial carcinoma: exclude epithelial differentiation with morphology and IHC.",
      "Other fusion-driven sarcomas: exclude JAZF1, PHF1, YWHAE, BCOR, ALK, RET, ROS1, NTRK, TFE3, COL1A1, KAT6A/B::KANSL1, and related alterations as appropriate."
    ],
    "molecular": [
      "No pathognomonic molecular alteration. Molecular work-up is primarily exclusionary and should target alterations defining other recognized or provisional entities."
    ],
    "pitfalls": [
      "Do not use this label as a shortcut for an unclassified high-grade uterine tumor. Exclude better-defined sarcomas and carcinoma first."
    ],
    "setting": [
      "Postmenopausal; median age 63 (14–85); bleeding, pelvic pain. Large fleshy intracavitary or intramural mass with hemorrhage and necrosis. Heterogeneous genomics (variable copy-number alterations).",
      "In the 6th edition this is listed under miscellaneous mesenchymal tumors, not with endometrial stromal tumors. Molecularly defined sarcomas are shrinking this category; it may be phased out."
    ],
    "criteria": [
      "WHO essential: undifferentiated mesenchymal cells; exclusion of other tumor types by extensive sampling and IHC with no clear line of differentiation. Desirable: molecular analyses to exclude fusion-driven sarcomas, particularly with monomorphic nuclei."
    ],
    "prognosis": [
      "Poor: 5-year overall survival 15–30%. FIGO stage is important; ER/PR expression and lower mitotic counts predict better survival. Staged as uterine sarcoma."
    ],
    "pearls": [
      "Uniform nuclei usually mean HGESS, SMARCA4-deficient uterine sarcoma or undifferentiated carcinoma. YWHAE, JAZF1 and NTRK rearrangements can underlie rare pleomorphic sarcomas that do not belong here."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "papillary-cystadenoma",
    "name": "Papillary cystadenoma",
    "group": "ligament",
    "site": "Uterine ligaments (rarely tube, ovary)",
    "clue": "Cystic-lobulated mass with complex tubulopapillary growth of bland, non-ciliated cuboidal cells; consider von Hippel–Lindau (VHL) syndrome.",
    "histology": [
      "Cystic, lobulated lesion with a thick fibrotic capsule and internal fibrous bands, creating a solid-cystic appearance.",
      "Tubulocystic to papillary growth, with broad-based and delicate branching papillae; focal solid areas may occur.",
      "Lining cells are cuboidal to low columnar, non-ciliated, with clear to eosinophilic cytoplasm. Nuclei are uniform with inconspicuous nucleoli.",
      "Stromal hyalinization and prominent subepithelial blood vessels are common.",
      "Cytologic atypia, mitotic activity, and necrosis are typically absent."
    ],
    "ihc": [
      "Frequently positive: AE1/AE3, EMA, CK7, PAX8, and PAX2.",
      "WT1, CD10, and calretinin are variably positive.",
      "ER and PR are negative.",
      "The profile supports epithelial differentiation and a proposed mesonephric association; no single marker is independently diagnostic."
    ],
    "differential": [
      "Wolffian tumor: Usually shows mixed hollow and solid tubules, sieve-like cysts, and diffuse growth. It is usually negative for EMA, claudin-4, PAX8, GATA3, and TTF1.",
      "Müllerian serous or other epithelial neoplasm: Assess epithelial atypia, papillary complexity, and destructive invasion. Bland non-ciliated lining cells and the fibrotic cystic-lobulated architecture favor papillary cystadenoma.",
      "Secondary / metastatic papillary lesion: Correlate with clinical history, distribution, and the complete immunophenotype; no single ancillary marker panel is established for this differential; interpretation should be guided by morphology and clinical context."
    ],
    "molecular": [
      "VHL mutation or allelic loss has been reported; demonstration of a VHL alteration may support the diagnosis in a challenging case.",
      "The strong association with VHL syndrome is clinically important; this tumor may be the sentinel manifestation."
    ],
    "pitfalls": [
      "Do not dismiss this as an incidental benign cystic neoplasm without considering the VHL association.",
      "Mesonephric origin is proposed from location and immunophenotype, not definitively established."
    ],
    "setting": [
      "Extremely rare; adults; abdominal pain or incidental. Most patients have von Hippel–Lindau (VHL) syndrome; the tumor may be its sentinel lesion. Probable mesonephric origin; VHL allelic loss reported.",
      "Size under 10 to 80 mm; thick fibrotic capsule crossed by fibrous bands (cystic-solid, lobulated)."
    ],
    "criteria": [
      "WHO essential: cystic/lobulated mass; complex tubulopapillary growth of non-ciliated cuboidal cells. Desirable: von Hippel–Lindau syndrome."
    ],
    "prognosis": [
      "The vast majority are benign; rare exceptions have been reported. Not staged."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "wolffian",
    "name": "Wolffian tumor (female adnexal tumor of probable Wolffian origin)",
    "group": "ligament",
    "site": "Broad ligament (ovary, tube, other)",
    "clue": "Broad-ligament tumor with hollow-to-solid tubules, sieve-like cysts, and diffuse growth; cytology is usually bland and IHC is variable.",
    "histology": [
      "Usually well-circumscribed and solid or solid-cystic; hemorrhage, necrosis, or focal calcification may be present.",
      "Admixture of hollow to solid tubules, sieve-like cysts, and diffuse growth; proportions vary.",
      "Hyalinized stromal bands may be prominent and nodular or delicate and interspersed.",
      "Cells are cuboidal to ovoid, occasionally spindled, with scant cytoplasm, small nuclei, and inconspicuous to small nucleoli.",
      "PAS-positive eosinophilic luminal secretions may be present. Atypia and mitotic activity are usually minimal."
    ],
    "ihc": [
      "Variable expression of sex cord-stromal, epithelial, and mesothelial markers, hormone receptors, and CD10.",
      "Usually negative for EMA, claudin-4, PAX8, GATA3, and TTF1.",
      "Despite the presumed Wolffian origin, these tumors do not reliably show the GATA3 / TTF1 phenotype of mesonephric carcinoma."
    ],
    "differential": [
      "STK11 adnexal tumor: Important overlap in morphology and IHC. STK11 adnexal tumor is supported by complete cytoplasmic STK11 loss and/or an STK11 genomic alteration; it is often aggressive and may be associated with Peutz–Jeghers syndrome.",
      "Mesonephric / mesonephric-like carcinoma: KRAS / NRAS alterations may support these mimics in the appropriate setting. Wolffian tumors are usually GATA3- and TTF1-negative and lack recurring genomic alterations.",
      "Sex cord-stromal tumor: Wolffian tumors may express sex cord markers, so a single positive marker is not diagnostic. FOXL2 or DICER1 alterations may help evaluate mimics.",
      "Endometrioid carcinoma: Correlate with Müllerian morphology and phenotype; PTEN, PIK3CA, or ARID1A alterations may support endometrioid lineage.",
      "Peritoneal mesothelioma: Assess morphology and a broader mesothelial panel; BAP1, CDKN2A, or NF2 alterations may help in selected cases."
    ],
    "molecular": [
      "Wolffian tumors lack recurring genomic alterations.",
      "In challenging cases, molecular testing may help exclude mimics: KRAS / NRAS (mesonephric carcinoma), STK11 (STK11 adnexal tumor), FOXL2 / DICER1 (sex cord-stromal tumor), PTEN / PIK3CA / ARID1A (endometrioid carcinoma), and BAP1 / CDKN2A / NF2 (mesothelioma)."
    ],
    "pitfalls": [
      "Do not diagnose mesonephric carcinoma solely from presumed Wolffian origin or tubular morphology.",
      "GATA3 / TTF1 negativity alone does not establish Wolffian tumor; integrate site, architecture, full IHC, and molecular findings.",
      "Actively exclude STK11 adnexal tumor because behavior and hereditary implications differ."
    ],
    "setting": [
      "Rare (under 200 reported cases); age 19–83 (mean 45); pain or bleeding, or incidental. Mostly broad ligament; rare in ovary, tube or non-adnexal sites. Well-circumscribed, solid or solid-cystic, 8–300 mm (mean 60–100 mm).",
      "Wolffian origin is presumed (arises along the regressing Wolffian system) but unproven: these tumors do not share the molecular signature of mesonephric carcinoma and lack GATA3. No recurrent genomic alterations."
    ],
    "criteria": [
      "WHO essential: typically broad ligament origin; tubular, sieve-like and/or solid growth.",
      "Bland cytology and the characteristic admixture of architectural patterns provide additional support."
    ],
    "prognosis": [
      "Usually benign. Rare recurrences, some after incomplete excision or iatrogenic dissemination. Many tumors once called malignant were probably mimics. Not staged."
    ],
    "extras": [
      "(lecture) Mesonephric remnants (ovary, broad ligament, cervix, vagina) are small cysts or tubules of bland cuboidal to low columnar nonciliated cells with clear or eosinophilic cytoplasm and dense PAS-positive luminal secretion; do not confuse them with a tumor."
    ],
    "pearls": [],
    "lectureOnly": false
  },
  {
    "id": "stk11",
    "name": "STK11 adnexal tumor",
    "group": "ligament",
    "site": "Paratubal / para-ovarian soft tissue",
    "clue": "Morphologically diverse paratubal / para-ovarian tumor with interanastomosing cords and trabeculae, myxoid-type stroma, and STK11 loss; distinguish from usually indolent Wolffian tumor.",
    "histology": [
      "Usually solid or solid-cystic, often with hemorrhage and necrosis.",
      "Most common pattern: interanastomosing cords and trabeculae. Other patterns include cribriform, tubular, cystic, acinar, papillary, nested, and solid.",
      "Stroma is often myxoid, but may be edematous, hyalinized, or loosely collagenous.",
      "Cells are columnar to cuboidal with relatively uniform atypia, round to ovoid nuclei, vesicular chromatin, prominent nucleoli, and eosinophilic to clear cytoplasm.",
      "Overt pleomorphism is absent. Spindled cells may occur but are rarely dominant; signet ring-like cells or whorling may occur.",
      "Mitoses are variable; necrosis is uncommon in the source description."
    ],
    "ihc": [
      "Complete loss of cytoplasmic STK11 staining is a key finding.",
      "Other markers are nonspecific: keratins, sex cord and mesothelial markers, hormone receptors, CD10, and desmin may be variably expressed.",
      "PAX8, EMA, GATA3, and SF1 may show limited expression.",
      "Claudin-4, FOXL2, and TTF1 are negative; p53 is wild-type."
    ],
    "differential": [
      "Wolffian tumor: The most consequential differential. Morphology and IHC overlap; STK11 loss and/or genomic alteration supports STK11 adnexal tumor. Wolffian tumors lack recurring genomic alterations and are usually benign.",
      "Sex cord-stromal tumor: Sex cord markers may be variable or limited. FOXL2 is negative in the source profile; consider FOXL2 / DICER1 alterations when evaluating mimics.",
      "Mesonephric / mesonephric-like carcinoma: GATA3 and TTF1 are usually negative in STK11 adnexal tumor; KRAS / NRAS alterations may support mesonephric carcinoma in the proper setting.",
      "Endometrioid carcinoma: Assess for convincing Müllerian epithelial differentiation and alterations such as PTEN, PIK3CA, or ARID1A; STK11 alteration supports this entity."
    ],
    "molecular": [
      "Defined by STK11 loss-of-function alterations, including point mutations, insertions / deletions, structural rearrangements, and deletions.",
      "Testing should cover the entire STK11 coding region and assess copy-number alterations.",
      "Approximately 30% are associated with Peutz–Jeghers syndrome."
    ],
    "pitfalls": [
      "Do not classify as Wolffian tumor based on tubular, trabecular, or sieve-like architecture alone.",
      "Interpret STK11 loss with appropriate internal controls; use molecular testing when needed.",
      "Recognition has implications for Peutz–Jeghers syndrome evaluation and clinical management because many tumors behave aggressively."
    ],
    "setting": [
      "Rare; age 16–74 (median 40); pelvic mass (10–15% incidental). About 30% occur with Peutz–Jeghers syndrome. Histogenesis unknown; defined by STK11 loss-of-function alterations.",
      "Solid or solid-cystic, 40–225 mm (median 110 mm), hemorrhage and necrosis. Rare in ovary, tube, uterine serosa, peritoneum."
    ],
    "criteria": [
      "WHO essential: multiple histologic patterns including interanastomosing cords and trabeculae; myxoid, edematous or hyalinized stroma; STK11 IHC loss and/or genomic alteration if not Peutz–Jeghers related.",
      "Essential support: STK11 IHC loss and/or an STK11 genomic alteration, particularly in patients without known Peutz–Jeghers syndrome."
    ],
    "prognosis": [
      "Aggressive: metastases at diagnosis in 50–60%, recurrence in about 80%, disease-related death in about 50% (limited follow-up). No prognostic features or staging system established."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  }
];

export const entityFigures: Record<string, Figure[]> = {
  "lms": [
    {
      "file": "lms-necrosis.jpg",
      "alt": "Leiomyosarcoma with tumor necrosis",
      "caption": "Leiomyosarcoma: pleomorphic hyperchromatic spindle cells next to an area of tumor cell necrosis (label on the original slide: “Tumour necrosis”). Differential: degeneration and infarct-type necrosis.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 51; original image source not stated on the slide"
    }
  ],
  "lgess": [
    {
      "file": "ess-gross.jpg",
      "alt": "Endometrial stromal sarcoma, gross",
      "caption": "Endometrial stromal sarcoma, gross: multinodular tumor in the myometrium (“bags of worms” growth). Scale bar 1 cm.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 47; original image source not stated on the slide"
    },
    {
      "file": "ess-micro.jpg",
      "alt": "Endometrial stromal sarcoma, low power",
      "caption": "Endometrial stromal sarcoma, low power: nodular tumor aggregates within the myometrium.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 47; original image source not stated on the slide"
    }
  ]
};

export const glanceRules: string[] = [
  "Three steps: (1) name the lineage (smooth muscle, endometrial stromal, mixed, skeletal muscle, other); (2) apply the subtype-specific threshold or check the myometrial interface; (3) confirm with IHC, and use molecular testing for defined entities.",
  "Smooth muscle malignancy needs two criteria, and the mitotic threshold depends on subtype: spindle LMS ≥ 4/mm² (10/10 HPF), epithelioid LMS ≥ 1.7/mm² (4/10 HPF), myxoid LMS ≥ 0.8/mm² (2/10 HPF).",
  "Separate tumor cell necrosis (abrupt transition, no granulation tissue) from infarct-type or treatment-related necrosis before calling a smooth muscle tumor atypical or malignant.",
  "STUMP is a diagnosis of exclusion, not “atypical leiomyoma.” The high-mitosis threshold is now ≥ 8.4/mm² (≥ 20/10 HPF), replacing 6.31/mm² (15/10 HPF).",
  "Bizarre-nuclei, epithelioid, myxoid and other forms are patterns of leiomyoma. FH-deficient leiomyoma (2SC+) should trigger consideration of HLRCC and genetic counseling.",
  "ESN versus LGESS depends on the tumor–myometrium interface (more than 3 projections or over 3 mm, permeation or lymphovascular invasion = LGESS); curettage cannot decide. HGESS is defined by YWHAE, BCOR/BCORL1 or BCOR ITD.",
  "Undifferentiated uterine sarcoma NCF is a last-resort diagnosis after extensive sampling, IHC and molecular exclusion. Adenosarcoma has benign epithelium; sarcomatous overgrowth means pure sarcoma in ≥ 25%.",
  "Ligament region: papillary cystadenoma points to VHL syndrome. Wolffian tumor is usually benign; STK11 adnexal tumor is often aggressive and may signal Peutz–Jeghers syndrome. Separate them by STK11 IHC/molecular testing."
];

export const coreCards: [string, string, string][] = [
  [
    "Step 1",
    "Name the lineage",
    "Smooth muscle · endometrial stromal · epithelial-mesenchymal · skeletal muscle · other · ligament tumors."
  ],
  [
    "Step 2",
    "Apply the thresholds",
    "Two-of-three (or four) criteria for LMS; the interface and invasion for ESN/LGESS; ≥ 25% pure sarcoma for overgrowth."
  ],
  [
    "Step 3",
    "Confirm and exclude",
    "Lineage-directed IHC; fusion, FH, TSC, DICER1 or STK11 testing when the entity is molecularly defined."
  ]
];

export const principles: string[] = [
  "WHO 6th edition consolidates all female genital tract mesenchymal tumors into one chapter, grouped by mesenchymal origin, with site-specific features under each entity. Smooth muscle tumors (about 60%) are no longer classified by organ.",
  "Mesenchymal tumors of the uterus account for 3–7% of uterine malignancies. LMS and undifferentiated sarcoma have a poor prognosis; 5-year survival ranges from over 80% (LGESS) to under 30% (advanced LMS).",
  "Staging: uterine sarcomas by FIGO or TNM (adenosarcoma staged differently). Management (ESGO/EURACAN/GCIG 2024): referral centers, multidisciplinary boards, en bloc excision without morcellation.",
  "Changes in this edition: leiomyoma subtypes became patterns; revised thresholds for epithelioid LMS, myxoid LMS and STUMP; low-grade LMS remains controversial; undifferentiated sarcoma NCF moved to miscellaneous tumors; “adenofibroma” removed (see polyp and adenosarcoma).",
  "Also new: SMARC-deficient neoplasms split into SMARC-deficient uterine sarcomas and SMARCB1-deficient vulvar neoplasms; NTRK-rearranged spindle cell sarcomas recognized as a distinct category; superficial myofibroblastoma merged into myofibroblastoma; ESR1 testing for LGESS with transformation; TSC2 testing for epithelioid tumors with uniform nuclei.",
  "Not covered here: lipomatous tumors, synovial sarcoma, low-grade fibromyxoid sarcoma, provisional fusion sarcomas (KAT6A/B::KANSL1, COL1A1::PDGFB) and SMARCB1-deficient vulvar neoplasms (the supplied WHO text gives no entity-level descriptions).",
  "Broad and uterine ligament tumors are mostly mesenchymal or mixed tumors resembling their uterine counterparts (leiomyoma and adenomyoma most common benign; LMS most common sarcoma, assessed with the uterine criteria). The three epithelioid/adnexal entities in the last group are specific to this region.",
  "Wolffian origin is presumed but unproven: Wolffian tumors do not share the molecular signature of mesonephric carcinomas and lack GATA3."
];

export const guideTables: GuideTable[] = [
  {
    "title": "Smooth muscle malignancy: criteria are subtype-specific",
    "note": "Mitotic counts use a 0.55 mm field (0.24 mm²); calibrate to your microscope and report the counting method. Counts are taken in the hotspot.",
    "headers": [
      "Tumor type",
      "Diagnostic rule",
      "Criteria"
    ],
    "rows": [
      [
        "Conventional spindle-cell LMS",
        "At least 2 of 3",
        "Tumor cell necrosis; moderate-to-marked atypia; ≥4 mitoses/mm² (≥10/10 HPF)"
      ],
      [
        "Epithelioid LMS",
        "At least 2 of 3",
        "Tumor cell necrosis; moderate-to-marked atypia; ≥1.7 mitoses/mm² (≥4/10 HPF)"
      ],
      [
        "Myxoid LMS",
        "At least 2 of 4",
        "Tumor cell necrosis; at least focal moderate atypia; ≥0.8 mitoses/mm² (≥2/10 HPF); infiltrative growth"
      ],
      [
        "STUMP high-mitotic subset",
        "Threshold-based category",
        "No atypia or tumor cell necrosis but ≥8.4 mitoses/mm² (≥20/10 HPF)"
      ]
    ],
    "min": "min-w-[760px]"
  },
  {
    "title": "Endometrial stromal tumors: the interface is decisive",
    "note": "A TP53 mutation or high copy-number alteration argues against fusion-defined HGESS.",
    "headers": [
      "Feature",
      "ESN",
      "LGESS",
      "HGESS"
    ],
    "rows": [
      [
        "Interface",
        "Well-circumscribed; up to 3 finger-like projections <3 mm permitted",
        "Permeative/tongue-like myometrial invasion and/or lymphovascular invasion",
        "Infiltrative or expansile; often necrosis/LVI"
      ],
      [
        "Cells",
        "Small uniform stromal cells",
        "Small uniform spindle cells, minimal atypia",
        "Monomorphic high-grade round and/or spindle cells"
      ],
      [
        "Vessels",
        "Arterioles, sometimes hyalinized, with perivascular whorling",
        "Delicate arteriolar network; hyalinized/curvilinear vessels",
        "Variable; depends on molecular subset"
      ],
      [
        "Mitotic activity",
        "Usually low; increased count alone does not exclude",
        "Usually low, occasionally brisk",
        "Usually brisk, at least focally"
      ],
      [
        "IHC pattern",
        "Mirrors LGESS; CD10/ER/PR supportive",
        "CD10, IFITM1, WT1, ER, PR diffuse; cyclin D1 limited",
        "Cyclin D1 and/or BCOR often diffuse/strong in defined subsets"
      ],
      [
        "Molecular",
        "Fusion may be shared with LGESS; cannot distinguish by fusion alone",
        "JAZF1::SUZ12 and related JAZF1/PHF1 fusions",
        "YWHAE::NUTM2, BCOR/BCORL1 fusions, or BCOR ITD"
      ]
    ],
    "min": "min-w-[900px]"
  },
  {
    "title": "Broad ligament region: epithelioid and adnexal tumors",
    "note": "Wolffian versus STK11 adnexal tumor is the key distinction: overlapping morphology and IHC, very different behavior and hereditary risk.",
    "headers": [
      "Entity",
      "Architecture",
      "IHC pattern / clue",
      "Clinical significance"
    ],
    "rows": [
      [
        "Papillary cystadenoma",
        "Tubulocystic / papillary",
        "PAX8+, PAX2+, CK7+; ER / PR−",
        "VHL association; usually benign"
      ],
      [
        "Wolffian tumor",
        "Hollow / solid tubules; sieve-like cysts; diffuse",
        "Variable; usually EMA−, claudin-4−, PAX8−, GATA3−, TTF1−",
        "Usually benign; exclude mimics"
      ],
      [
        "STK11 adnexal tumor",
        "Interanastomosing cords / trabeculae; diverse patterns",
        "STK11 cytoplasmic loss; claudin-4−, FOXL2−, TTF1−",
        "Often aggressive; PJS association"
      ]
    ],
    "min": "min-w-[760px]"
  }
];

export const workflow: string[][] = [
  [
    "Dominant morphology.",
    "Fascicular spindle, stromal-type small cells, myxoid, epithelioid, sex cord-like, myomelanocytic or rhabdomyoblastic."
  ],
  [
    "Interface.",
    "Circumscribed, limited irregularity, tongue-like permeation, destructive invasion or vascular growth."
  ],
  [
    "Cytology and mitoses.",
    "Atypia grade, hotspot mitotic density per mm², atypical mitoses."
  ],
  [
    "Necrosis.",
    "Tumor cell necrosis versus ischemic, infarct-type or treatment-related change."
  ],
  [
    "IHC and molecular testing.",
    "Lineage-directed panel, then targeted molecular studies where the entity is molecularly defined."
  ],
  [
    "Ligament mass.",
    "Confirm the site (broad ligament, paratubal/para-ovarian, uterine serosa, ovary); classify architecture (tubulocystic-papillary, mixed tubular/sieve-like/diffuse, or cords/trabeculae); resolve the key differential with STK11 and VHL assessment."
  ]
];

export const approachBlocks: [string, string[]][] = [
  [
    "Sampling is part of the diagnosis",
    [
      "Sample the tumor–myometrium interface to separate ESN from LGESS and to assess destructive invasion.",
      "Sample heterogeneous smooth muscle tumors extensively: soft, hemorrhagic, necrotic, myxoid and most atypical areas.",
      "Look for a low-grade component in suspected HGESS and for a differentiated component before diagnosing undifferentiated sarcoma.",
      "For suspected IVL, examine peripheral myometrium, adjacent vessels and lower uterine segment soft tissue."
    ]
  ],
  [
    "Lineage-directed IHC: starting panels",
    [
      "Smooth muscle: desmin, h-caldesmon, SMA, calponin; add ER/PR and selected p53, p16, FH and 2SC according to morphology.",
      "Endometrial stromal: CD10, IFITM1, ER, PR, WT1; add cyclin D1 and BCOR for suspected HGESS.",
      "PEComa: HMB45, PNL2, Melan-A, cathepsin K plus smooth muscle markers; TFE3 for the TFE3 subset.",
      "Rhabdomyoblastic: desmin with nuclear myogenin and MYOD1.",
      "UTROSCT: a broad panel of sex cord markers, epithelial markers, ER/PR, smooth muscle markers and CD10; interpret the polyphenotypic pattern.",
      "Ligament tumors: STK11 (complete cytoplasmic loss), PAX8, EMA, claudin-4, GATA3, TTF1, FOXL2."
    ]
  ],
  [
    "Molecular testing: when it changes the diagnosis",
    [
      "FH-deficient leiomyoma: 2SC/FH IHC prompts consideration of HLRCC; IHC cannot establish germline status.",
      "HGESS: confirm YWHAE, BCOR/BCORL1 fusion or BCOR ITD; cyclin D1/BCOR are supportive surrogates.",
      "LGESS: JAZF1/PHF1-related fusions support the diagnosis but do not separate ESN from LGESS; ESR1 testing in transformed or ER-altered tumors; TSC2 testing for epithelioid/sex cord-like nodules.",
      "Epithelioid/myxoid smooth muscle tumors: consider NR4A3 and PLAG1 rearrangements in cytologically uniform cases.",
      "PEComa: TSC1/TSC2 supports; TFE3 rearrangement resolves selected cases.",
      "ERMS: DICER1; ARMS: PAX3/PAX7::FOXO1 in selected cases.",
      "Papillary cystadenoma: VHL; STK11 adnexal tumor: full STK11 coding region and copy number."
    ]
  ]
];

export const checklist: string[] = [
  "State the entity, and for leiomyoma the pattern (including FH deficiency if present).",
  "For smooth muscle tumors: tumor cell necrosis (and how it was distinguished from infarct-type), atypia, mitoses per mm² with counting method, margin, vascular invasion.",
  "For stromal tumors: interface with the myometrium, lymphovascular invasion, mitotic activity, low-grade component, IHC and fusion/ITD result.",
  "Adenosarcoma: stromal grade, depth of myometrial invasion, sarcomatous overgrowth (≥ 25% pure sarcoma).",
  "State stage using the appropriate system (FIGO/TNM sarcoma, adenosarcoma, or ovarian).",
  "Ligament tumors: site, STK11 result, VHL or Peutz–Jeghers history when known."
];

export const pearls: string[] = [
  "Tumor cell necrosis is not infarct necrosis; do not call malignancy from mitoses alone.",
  "Apply different mitotic thresholds to spindle, epithelioid and myxoid LMS.",
  "STUMP is a diagnosis of exclusion, not a synonym for atypical leiomyoma.",
  "ESN versus LGESS requires the interface; curettage cannot settle it.",
  "LGESS can have low mitotic activity and still be malignant: invasion is decisive.",
  "HGESS is molecularly defined; exclude fusion/ITD tumors before undifferentiated sarcoma NCF.",
  "Adenosarcoma has benign or mildly atypical epithelium and malignant stroma; carcinosarcoma has two malignant components.",
  "Nuclear myogenin/MYOD1 shows rhabdomyoblastic differentiation, but first ask whether it is a component of another tumor.",
  "Ligament region: do not diagnose mesonephric carcinoma from tubular architecture alone, and do not call a Wolffian tumor without excluding STK11 adnexal tumor.",
  "A broad ligament papillary cystadenoma may be the first sign of VHL syndrome."
];

export const sources = "WHO Classification of Tumours, Female Genital Tumours: introduction and chapters on mesenchymal tumors, and on tumors of the broad ligament and other uterine ligaments (working text provided by the page owner). Lecture images (3) and the points marked “(lecture)”: Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (updated 12/06/2016); each figure carries its own source line. Lecture criteria that differ from the WHO text (Bell criteria, “atypical leiomyoma”, older ESS mitotic cut-offs) were not used.";
