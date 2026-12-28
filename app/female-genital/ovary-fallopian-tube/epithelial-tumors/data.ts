export type GroupId = "serous" | "mucinous" | "endometrioid" | "clearcell" | "mixed" | "special";

export type Group = { id: GroupId; title: string; blurb: string };

export type Figure = { file: string; alt: string; caption: string; credit: string };

export type Entity = {
  id: string;
  name: string;
  site: string;
  group: GroupId;
  clue: string;
  mimic: string;
  setting: string[];
  histology: string[];
  ihc: string[];
  differential: string[];
  criteria: string[];
  prognosis: string[];
  pitfalls: string[];
  pearls: string[];
  extras: string[];
  lectureOnly: boolean;
};

export const groups: Group[] = [
  {
    "id": "serous",
    "title": "Serous (ovary and tube)",
    "blurb": "Benign serous tumors, SBT, LGSC, STIC and HGSC; HGSC and its precursor are assigned to the tube when STIC/HGSC is present."
  },
  {
    "id": "mucinous",
    "title": "Mucinous",
    "blurb": "Gastrointestinal-type mucinous tumors; always exclude metastasis."
  },
  {
    "id": "endometrioid",
    "title": "Endometrioid",
    "blurb": "Usually arises in endometriosis; ovary and tube."
  },
  {
    "id": "clearcell",
    "title": "Clear cell",
    "blurb": "Endometriosis-associated; the only histotype with lecture images."
  },
  {
    "id": "mixed",
    "title": "Seromucinous and Brenner",
    "blurb": "Müllerian-mix and urothelial-type tumors."
  },
  {
    "id": "special",
    "title": "Rare and special tumors",
    "blurb": "Mesonephric-like, undifferentiated, carcinosarcoma, mixed carcinoma and adenomatoid tumor."
  }
];

export const entities: Entity[] = [
  {
    "id": "serous-cystadenoma",
    "name": "Serous cystadenoma / adenofibroma / cystadenofibroma",
    "group": "serous",
    "site": "Ovary",
    "clue": "Benign cysts or glands lined by one layer of tubal-type epithelium, with or without fibrous stroma.",
    "mimic": "Serous borderline tumor (SBT)",
    "setting": [
      "Among the most common benign ovarian tumors; usually age 40–60. Mass symptoms or incidental.",
      "Most arise from polyclonal expansion of epithelial inclusions; no BRAF/KRAS mutation. Cysts under 1 cm are cortical inclusion cysts.",
      "Gross: cystadenoma = smooth, septated, watery fluid; cystadenofibroma = cyst plus solid part; adenofibroma = solid with small cysts."
    ],
    "histology": [
      "Simple, non-stratified cuboidal or columnar epithelium resembling tubal secretory or ciliated cells; flattened lining may occur.",
      "Cystadenoma is predominantly cystic. Adenofibroma contains small glands/cysts in prominent fibromatous stroma. Cystadenofibroma combines cysts with broad-based papillary projections and fibromatous stroma.",
      "No significant epithelial stratification, tufting, hierarchical branching, or destructive invasion. A cyst should be greater than 1 cm to be designated a cystadenoma rather than a cortical inclusion cyst.",
      "A minor focus of borderline-type proliferation involving less than 10% of total tumor volume (or less than 0.5 cm³) may be designated focal epithelial proliferation; surface involvement or micropapillary architecture should prompt consideration of SBT."
    ],
    "ihc": [
      "Tubal-type epithelium typically expresses PAX8 and CK7; WT1 and ER are usually supportive of serous differentiation, but the supplied source does not define an obligatory IHC panel for benign serous tumors."
    ],
    "differential": [
      "SBT: more than 10% proliferation, ovarian surface involvement or micropapillary growth favors SBT (see the SBT card)."
    ],
    "criteria": [
      "WHO essential: benign serous epithelium with or without fibromatous stroma; for cystadenoma the cysts should be over 1 cm. Benign, not staged."
    ],
    "prognosis": [
      "Benign; may recur after incomplete excision. Focal intracystic proliferation is also considered benign (limited data)."
    ],
    "pitfalls": [],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "tube-serous-benign",
    "name": "Serous adenofibroma and serous papilloma (tube)",
    "group": "serous",
    "site": "Fallopian tube",
    "clue": "Small benign tubal tumors: fibromatous stroma with bland tubal epithelium (adenofibroma) or delicate papillae (papilloma).",
    "mimic": "STIC, exophytic HGSC",
    "setting": [
      "Usually asymptomatic and found incidentally. Adenofibromas are mainly in the fimbria; papillomas may obstruct the tube and are loosely attached to the mucosa.",
      "Reproductive age (24–45 years). Adenofibroma is found in about 2–30% of salpingectomies; papilloma is exceedingly rare.",
      "Most adenofibromas are under 10 mm and many are microscopic; papillomas are friable intraluminal tissue under 30 mm. BRAF V600E found in one papilloma."
    ],
    "histology": [
      "Admixed epithelial and mesenchymal components; may be cystic.",
      "Dense fibromatous stroma may be nodular or papillary.",
      "Papillae or cystic spaces are lined by bland tubal-type epithelium containing secretory and ciliated cells.",
      "No significant epithelial atypia or destructive stromal invasion.",
      "Delicate, branching fibrovascular stalks.",
      "Papillae lined by bland cuboidal to columnar epithelial cells.",
      "No significant cytologic atypia or destructive invasion.",
      "May appear as friable intraluminal tissue."
    ],
    "ihc": [
      "The supplied WHO text does not specify a required IHC panel.",
      "Morphology is generally sufficient when the epithelial lining is bland and the stroma is fibromatous.",
      "The WHO source does not identify a diagnostic IHC panel.",
      "Use morphology and careful assessment for atypia and invasion."
    ],
    "differential": [
      "Serous papilloma: delicate branching fibrovascular papillae predominate, without the prominent fibromatous stromal component.",
      "STIC: malignant cytology and aberrant p53; Ki-67 is increased in the atypical focus.",
      "HGSC: destructive stromal invasion and high-grade malignant morphology.",
      "Serous adenofibroma: has a more conspicuous fibromatous stromal component; distinction is not clinically significant.",
      "STIC: malignant cytology with aberrant p53; Ki-67 is generally increased in the atypical focus.",
      "Exophytic STIC versus expansile-type HGSC without invasion: outcome-based criteria are not established in the source."
    ],
    "criteria": [
      "WHO essential. Adenofibroma: benign biphasic tumor of bland tubal-type epithelium and fibromatous stroma. Papilloma: benign delicate papillary proliferation attached to tubal mucosa."
    ],
    "prognosis": [
      "Benign. The distinction between the two has no clinical significance."
    ],
    "pearls": [
      "The distinction from serous papilloma may show interobserver variation and has no clinical significance in the source.",
      "Most lesions are small; many are microscopic."
    ],
    "pitfalls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "sbt",
    "name": "Serous borderline tumor (SBT), including micropapillary/cribriform",
    "group": "serous",
    "site": "Ovary (rarely tube, peritoneum)",
    "clue": "Hierarchically branching papillae, stratified low-grade epithelium, no destructive invasion. Micropapillary subtype needs 5 mm or more of pure pattern.",
    "mimic": "Low-grade serous carcinoma (LGSC), serous cystadenoma with focal proliferation",
    "setting": [
      "About 50% of ovarian borderline tumors; age 16–97 (median 50); pelvic mass. Usually over 50 mm; one third bilateral (more in micropapillary).",
      "RAS/MAPK alterations in 60–80% (KRAS codon 12 or BRAF V600E, usually mutually exclusive).",
      "Not recommended terms: non-invasive LGSC, atypical proliferative serous tumor, serous tumor of low malignant potential, SBT with microinvasion.",
      "Implants (extraovarian disease): non-invasive implants are epithelial or desmoplastic type. Invasive implants are extraovarian LGSC and should be called LGSC.",
      "Lymph node involvement by SBT is staged N1 but is not metastatic carcinoma; nodular intraparenchymal aggregates resembling LGSC are LGSC.",
      "Cytology cannot reliably separate SBT from LGSC."
    ],
    "histology": [
      "Usual SBT: hierarchical branching papillae with variable stromal cores, stratified epithelium, tufting, and cell detachment; epithelial cell types may include ciliated, non-ciliated, eosinophilic, hobnail, or mesothelial-like cells. Nuclear heterogeneity is typical, but cytology remains low grade.",
      "A 10% threshold is commonly used for the minimum epithelial proliferation required to distinguish an early SBT from cystadenoma/adenofibroma with focal proliferation.",
      "Micropapillary/cribriform SBT: elongated micropapillae at least five times longer than wide, usually without stromal cores, arising directly from larger papillae (Medusa-head pattern), and/or punched-out cribriform spaces. At least 5 mm of pure micropapillary/cribriform growth is required for this subtype.",
      "Micropapillary cells are more monotonous, with high N:C ratios and small uniform nuclei; high-grade nuclear features and frequent mitoses should not be present.",
      "Stromal microinvasion (individual cells/small clusters or simple papillae, usually less than 5 mm) is not equivalent to destructive LGSC invasion and is not associated with adverse prognosis in the source framework.",
      "Non-invasive implants involve peritoneal surfaces or submesothelial invaginations. Epithelial implants show branching papillae or detached clusters in smoothly contoured epithelial/mesothelial-lined spaces; desmoplastic implants show cells/clusters in reactive granulation tissue-like or desmoplastic stroma attached to the surface.",
      "Stromal foci under 5 mm of eosinophilic single cells or simple papillae are biologically inert; the term “microinvasion” is no longer recommended. Foci with LGSC appearance under 5 mm: sample more, and report as focal LGSC if larger foci are excluded."
    ],
    "ihc": [
      "The supplied source does not define a required IHC profile for SBT. Use morphology and adequate sampling as the primary criteria; molecular alterations in the RAS/MAPK pathway (KRAS or BRAF, usually mutually exclusive) are common but not required for diagnosis."
    ],
    "criteria": [
      "WHO essential: serous epithelial proliferation; hierarchical branching papillae or micropapillary/cribriform pattern; low-grade cytology. Staged by TNM/FIGO."
    ],
    "prognosis": [
      "Stage I: survival similar to the general population; advanced stage has decreased survival. 4–7% later develop carcinoma (usually low grade).",
      "Risk factors: micropapillary/cribriform subtype, advanced stage, bilateral, surface involvement, residual disease. Invasive implants (extraovarian LGSC) are the most important adverse factor.",
      "Lymph node involvement is not adverse (except nodular aggregates). BRAF V600E with eosinophilic cells lowers the risk of later carcinoma."
    ],
    "pitfalls": [
      "An extraovarian implant with destructive infiltrative growth is LGSC, not an invasive implant.",
      "A nodular intraparenchymal lymph-node aggregate resembling LGSC should be classified as LGSC; isolated subcapsular papillary/glandular SBT-like involvement is not equivalent to metastatic carcinoma."
    ],
    "pearls": [
      "KRAS/BRAF pathway alterations are common in SBT and LGSC; TP53 mutation and complex copy-number changes characterize nearly all HGSC.",
      "The most important prognostic distinction in SBT is non-invasive implant versus destructive invasive extraovarian LGSC."
    ],
    "differential": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "lgsc",
    "name": "Low-grade serous carcinoma (LGSC)",
    "group": "serous",
    "site": "Ovary (tube, peritoneum, node)",
    "clue": "Invasive serous carcinoma with mild to moderate atypia (under 3-fold nuclear size variation) and low mitoses; wild-type p53.",
    "mimic": "SBT, HGSC, mesothelial lesions",
    "setting": [
      "2–5% of ovarian epithelial carcinomas (5–10% of serous). Mean age 45–57, about a decade younger than HGSC.",
      "Often bilateral and papillary; solid and cystic, may be gritty (calcified). May arise de novo, with SBT, or as recurrence of SBT.",
      "MAPK pathway mutations (KRAS, NRAS, BRAF) in about 50%."
    ],
    "histology": [
      "LGSC: invasive serous tumor with low-grade nuclear atypia (less than threefold variation in nuclear size) and low mitotic activity, typically no more than 5 mitoses/mm² (approximately 12 mitoses per 10 HPF using the specified field area). Patterns include small nests, glands, papillae/micropapillae, solid sheets, and inverted macropapillae. Psammoma bodies are common; necrosis is rare. Search carefully for stromal invasion in micropapillary SBT-like areas.",
      "LGSC may arise de novo, with SBT, or as recurrence/progression of SBT. Destructive extraovarian implants are extraovarian LGSC.",
      "A small subset of serous carcinomas is morphologically ambiguous between LGSC and HGSC; integrate nuclear grade, mitotic activity, p53, and clinical/pathologic context."
    ],
    "ihc": [
      "LGSC: typically diffuse CK7, PAX8, ER, and WT1; PR and p16 are variable or patchy; p53 shows a wild-type pattern."
    ],
    "differential": [
      "SBT: LGSC requires destructive stromal invasion; invasion is a tissue diagnosis, not a cytologic one.",
      "HGSC: more than 3-fold nuclear size variation or high mitotic activity points to HGSC (see the HGSC card)."
    ],
    "criteria": [
      "WHO essential: invasive serous tumor; low-grade nuclear atypia (under 3-fold size variation); low mitotic activity. Desirable: wild-type p53; IHC to exclude mesothelial differentiation at extraovarian sites."
    ],
    "prognosis": [
      "More indolent than HGSC. Excellent when confined to the ovary, but stage III–IV does poorly (median PFS 28 and OS 102 months for stage II–IV).",
      "MAPK-altered tumors have better survival; MEK inhibitors are used for recurrence. Loss of p16 or low PR is associated with worse survival. A synchronous high-grade carcinoma progresses rapidly."
    ],
    "pitfalls": [
      "SBT and LGSC cannot be reliably separated by cytology alone; invasion is a tissue diagnosis.",
      "A high mitotic count or greater than threefold nuclear size variation in a presumed LGSC should trigger evaluation for HGSC.",
      "The micropapillary/cribriform pattern alone does not establish invasion."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "stic",
    "name": "Serous tubal intraepithelial carcinoma (STIC)",
    "group": "serous",
    "site": "Fallopian tube (fimbria)",
    "clue": "Microscopic, severely atypical tubal epithelium with aberrant p53 and no stromal invasion; precursor of tubal/ovarian/peritoneal HGSC.",
    "mimic": "p53 signature, STIL, invasive HGSC, secondary involvement",
    "setting": [
      "Incidental microscopic finding (0.1–8 mm, mean 1.7 mm). Found in 0.7–10% of risk-reducing salpingectomies (BRCA1/2) and under 0.01–1.1% of sporadic cases; present in up to 61% of ovarian HGSC.",
      "Not recommended terms: carcinoma in situ; fallopian tube intraepithelial neoplasia; high-grade tubal intraepithelial lesions.",
      "Sequence: secretory cell outgrowth, p53 signature, STIL, STIC, then HGSC. Nearly all STICs have a TP53 mutation.",
      "Use SEE-FIM sampling in risk-reducing salpingectomies. Not staged."
    ],
    "histology": [
      "Usually microscopic and not grossly visible; reported size 0.1–8 mm.",
      "Variable combination of epithelial stratification/mucosal thickening, loss of polarity, loss of cilia, nuclear enlargement, increased N:C ratio, hyperchromasia, pleomorphism, irregular nuclear membranes, prominent nucleoli, nuclear molding, mitoses, and apoptotic bodies.",
      "Cellular detachment/exfoliation and an irregular mucosal surface may occur.",
      "Some lesions are attenuated or flat and subtle at low magnification; rare pagetoid growth may intermingle with residual ciliated cells.",
      "The defining distinction from invasive HGSC is absence of stromal invasion."
    ],
    "ihc": [
      "p53: aberrant/mutation-type expression is essential in the WHO criteria. Patterns include diffuse strong overexpression or complete absence (null pattern), interpreted with internal controls.",
      "Ki-67: >10% in the atypical focus supports STIC and improves reproducibility; score only the atypical epithelium.",
      "The source cites STIC Consortium consensus that p53 IHC is mandatory; Ki-67 is useful but not mandatory.",
      "In pagetoid lesions, do not score admixed non-atypical ciliated cells."
    ],
    "differential": [
      "p53 signature: aberrant p53 in morphologically bland epithelium with low proliferation (typically Ki-67 <10%); no established clinical significance and not reportable.",
      "STIL: atypia that does not meet reproducible criteria for STIC, such as non-aberrant p53 or low Ki-67; an intermediate descriptive category.",
      "Invasive HGSC: stromal invasion in the tubal wall in the usual occult-tumor setting.",
      "Secondary involvement by endometrial serous carcinoma, endometrioid carcinoma, endocervical adenocarcinoma, or non-gynecologic malignancy must be considered in context."
    ],
    "criteria": [
      "WHO essential: severely atypical epithelium with aberrant p53 immunohistochemical expression."
    ],
    "prognosis": [
      "Long-term data are limited. In BRCA carriers after risk-reducing surgery, later peritoneal carcinoma risk is 11% at 5 years and 28% at 10 years."
    ],
    "pearls": [
      "Perform p53/Ki-67 only in morphologically atypical foci; do not use them as screening stains on entirely unremarkable mucosa.",
      "For Ki-67 near 10%, compare the atypical focus with background epithelium.",
      "A p53 signature alone is not STIC."
    ],
    "extras": [
      "(lecture) The most common site of occult tubal cancer is the fimbrial end; associated with BRCA1/2 mutation."
    ],
    "pitfalls": [],
    "lectureOnly": false
  },
  {
    "id": "hgsc",
    "name": "High-grade serous carcinoma (HGSC), ovary and fallopian tube",
    "group": "serous",
    "site": "Ovary / tube / peritoneum",
    "clue": "Marked atypia (over 3-fold size variation) and/or high mitoses; mutation-type p53, WT1+. Tubal STIC/HGSC assigns tubal origin.",
    "mimic": "Endometrioid carcinoma, LGSC, mesothelioma, metastasis, uterine serous carcinoma",
    "setting": [
      "Ovary: about 70% of ovarian carcinomas; age 50–70; over 80% present at stage III–IV; CA125 over 35 in more than 90%. About 20% have germline BRCA1/2; nearly all have TP53 mutation.",
      "Tube: incidence 0.63 per 100,000; mostly age 70–74. Rising because current criteria assign more cases to the tube. Risk-reducing salpingectomy is effective in hereditary risk.",
      "Grossly: ovary bilateral, large, exophytic, necrotic; tube may be a mass, or invisible (occult) with large ovarian/peritoneal disease.",
      "Most HGSC arise from STIC in the tubal fimbria; some from high-grade transformation of a low-grade serous tumor."
    ],
    "histology": [
      "HGSC: high-grade serous tumor with marked nuclear atypia (greater than threefold nuclear size variation) and/or high mitotic activity, typically greater than 5 mitoses/mm² (approximately more than 12 per 10 HPF using the specified field area). Solid, papillary, labyrinthine/slit-like, glandular, and cribriform patterns occur; atypical mitoses, necrosis, and multinucleated cells are common.",
      "HGSC is commonly bilateral, large, exophytic, and advanced stage. Exclude a tubal primary, including STIC, before assigning an ovarian primary site.",
      "Morphology is the same as ovarian HGSC: high-grade serous carcinoma with marked nuclear atypia and complex architecture.",
      "In occult early disease, tumor is often localized to fimbria and distinguished from STIC by invasion into submucosal/tubal wall stroma.",
      "Grossly evident disease may replace the tube or be confined to its lumen; microscopic tubal disease may coexist with much larger ovarian/peritoneal tumor.",
      "Rarely, malignant tubal epithelium has an exophytic papillary pattern without invasion; criteria separating this from exophytic STIC are not established."
    ],
    "ihc": [
      "HGSC: WT1 is nuclear-positive in about 90%; p53 shows a mutation-type pattern in about 95% (diffuse strong overexpression in at least 80%, null with intact internal control, or rarely cytoplasmic pattern). CK7, CA125, and PAX8 are typically positive; ER is frequent; p16 is often block-positive. CK20, CEA, HNF1β, and napsin A are typically negative.",
      "p53 is a surrogate for TP53 status, but a minority of HGSCs show discordance between IHC and mutation testing.",
      "The source states that histology and IHC are identical to ovarian HGSC.",
      "Typical supportive profile in practice: aberrant p53, often diffuse WT1, PAX8 and epithelial marker expression; interpret as a profile, not a site-of-origin test.",
      "The supplied excerpt does not provide a complete required panel; no single stain establishes tubal origin."
    ],
    "differential": [
      "Endometrioid carcinoma: Usually forms confluent back-to-back glands with smooth luminal contours; squamous/morular differentiation is common. PAX8 and ER/PR are often positive, but WT1 is usually negative. Endometriosis and a coexisting endometrioid precursor support this lineage.",
      "Mesothelial proliferation / mesothelioma: May mimic papillary serous tumor on peritoneal surfaces. Use a panel including epithelial/Müllerian markers (PAX8, claudin-4) and mesothelial markers (calretinin, D2-40, WT1); WT1 alone is not discriminatory.",
      "Metastatic serous carcinoma: Correlate with distribution and history. A tubal STIC or fimbrial mucosal involvement supports tubo-ovarian HGSC; primary peritoneal disease may be morphologically identical and requires clinicopathologic assignment.",
      "STIC: intraepithelial mucosal lesion without stromal invasion; occult invasive HGSC invades tubal wall stroma.",
      "Ovarian/primary peritoneal HGSC: if tube is involved by STIC and/or HGSC in multiorgan extrauterine disease, consensus assigns tubal origin regardless of relative tumor size.",
      "Uterine serous carcinoma: may secondarily involve tube and simulate STIC/tubal HGSC; compare morphology, distribution, clinical findings, and selected molecular profiles.",
      "Metastatic non-gynecologic carcinoma: exclude with history, morphology, and site-directed IHC."
    ],
    "criteria": [
      "WHO essential (ovary): high-grade serous tumor with marked atypia and/or high mitotic activity; exclude tubal carcinoma including STIC to call the primary ovarian. Desirable: WT1; mutation-type p53.",
      "WHO essential (tube): high-grade carcinoma with serous differentiation growing in the tube; occult cases need stromal invasion to separate from STIC."
    ],
    "prognosis": [
      "Over 95% have extraovarian disease at presentation (ovary). Median 5-year survival 15–55%; stage, residual disease, platinum sensitivity and HRD status matter most. Tube stage I: 5-year survival over 80%.",
      "About 65% respond to chemotherapy but most recur; 10–15% have long-term survival. Test BRCA1/2 and HRD for PARP inhibitors. CCNE1 amplification and lack of CD8+ TILs are adverse. Omental chemotherapy response score (CRS1–3) correlates with survival."
    ],
    "pitfalls": [
      "A minority of HGSC show discordance between p53 IHC and TP53 mutation. A small subset of serous carcinomas is ambiguous between low and high grade.",
      "Uterine serous carcinoma can secondarily involve the tube and mimic STIC or tubal HGSC; compare morphology, distribution and, if needed, molecular profiles."
    ],
    "pearls": [
      "SEE-FIM is advised in risk-reducing salpingectomies and cases of extrauterine HGSC.",
      "Tubal STIC and/or HGSC establishes tubal origin by consensus in multiorgan extrauterine HGSC, regardless of relative tumor size.",
      "Molecular comparison may help clarify clonal relationships in selected synchronous tubal, uterine serous, or disseminated HGSC cases.",
      "KRAS/BRAF pathway alterations are common in SBT and LGSC; TP53 mutation and complex copy-number changes characterize nearly all HGSC."
    ],
    "extras": [
      "(lecture) Ovarian papillary serous carcinoma: 60–80% of ovarian carcinomas, bilateral 30–50%. CK7+, CK20−, Vim focal, WT1+, CEA−, EMA+, p53+ (strong diffuse or completely negative), p16+, PAX8+. WT1 is negative in ovarian mucinous carcinoma and uterine serous carcinoma."
    ],
    "lectureOnly": false
  },
  {
    "id": "mucinous-cystadenoma",
    "name": "Mucinous cystadenoma / adenofibroma",
    "group": "mucinous",
    "site": "Ovary",
    "clue": "Multilocular cysts lined by bland single-layer mucinous epithelium; no complexity or atypia.",
    "mimic": "Mucinous borderline tumor, metastasis",
    "setting": [
      "About 80% of primary ovarian mucinous tumors; median age 50. Usually unilateral (95%), mean 100 mm; adenofibromas are smaller and solid.",
      "Pain or mass; rarely hormonal effects from stromal luteinization. May be associated with teratoma or Brenner tumor. KRAS mutation and CDKN2A loss are common."
    ],
    "histology": [
      "Multiple cysts and glands lined by simple, non-stratified mucinous epithelium resembling Müllerian, gastric foveolar, or intestinal epithelium. Intestinal-type areas may contain goblet cells, neuroendocrine cells, or Paneth cells.",
      "Nuclei are small, basally located, and cytologically bland; mitoses are absent or minimal. Rare simple papillae may occur, but there is no architectural complexity or cytologic atypia.",
      "Adenofibroma has small glands/cysts embedded in prominent fibromatous stroma. Focal extravasated mucin or mucin granulomas may follow cyst rupture.",
      "Usually unilateral (about 95%) and multilocular with smooth outer surface; bilateral or relatively small tumors raise concern for metastasis.",
      "Rarely contains mural nodules, or is associated with clear cell carcinoma, large cell neuroendocrine carcinoma, endometrioid carcinoma or sex cord stromal tumor."
    ],
    "ihc": [
      "The supplied source does not specify a mandatory benign mucinous IHC profile. Interpret intestinal and Müllerian differentiation in context; IHC becomes particularly important when excluding a metastatic gastrointestinal primary."
    ],
    "criteria": [
      "WHO essential: cysts and glands lined by benign mucinous epithelium; no architectural complexity or cytologic atypia. Benign, not staged."
    ],
    "prognosis": [
      "Benign; recurrence after cystectomy or rupture with spillage."
    ],
    "differential": [],
    "pitfalls": [],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "mucinous-borderline",
    "name": "Mucinous borderline tumor",
    "group": "mucinous",
    "site": "Ovary",
    "clue": "Mucinous proliferation with stratification or papillary complexity but no confluent or destructive invasion.",
    "mimic": "Mucinous carcinoma (expansile invasion)",
    "setting": [
      "The supplied WHO text does not include this chapter; criteria below are carried over from the earlier ovary page."
    ],
    "histology": [
      "Mucinous epithelial proliferation with stratification, tufting, or papillary complexity beyond a benign cystadenoma, but without confluent/expansile or infiltrative/destructive invasion.",
      "Extensively sample large multilocular tumors, especially solid areas, mural nodules, and areas of complex glandular crowding, to exclude invasion.",
      "The supplied source emphasizes the diagnostic overlap between crowded intraepithelial proliferation in mucinous borderline tumor and confluent/expansile invasion; the distinction can be difficult and has interobserver variability."
    ],
    "ihc": [
      "The source does not provide a dedicated required IHC panel for mucinous borderline tumor. In difficult cases, a mutation-type p53 pattern involving a large proportion of tumor tissue (>30%) favors mucinous carcinoma over borderline tumor with complex epithelial proliferation."
    ],
    "pitfalls": [
      "A mutation-type p53 pattern in more than 30% of tumor favors mucinous carcinoma over borderline tumor with complex proliferation.",
      "Sample large multilocular tumors extensively, especially solid areas and mural nodules."
    ],
    "differential": [],
    "criteria": [],
    "prognosis": [],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "mucinous-carcinoma",
    "name": "Mucinous carcinoma",
    "group": "mucinous",
    "site": "Ovary",
    "clue": "Gastrointestinal-type mucinous carcinoma with expansile or infiltrative invasion of at least 5 mm; usually large, unilateral, stage I.",
    "mimic": "Metastatic colorectal/appendiceal or pancreatobiliary carcinoma, endometrioid carcinoma with mucinous change",
    "setting": [
      "3–4% of ovarian carcinomas in North America; more common in Asia, South America, Africa. Median age 53. Advanced stage is uncommon (10–15%).",
      "Median size 180 mm; bilateral only 0–4%. Of unilateral tumors 130 mm or larger, 98% are primary; bilateral and/or under 130 mm: suspect metastasis.",
      "Arises from mucinous borderline tumor, teratoma or Brenner tumor. CDKN2A loss 76%, KRAS 64%, TP53 64%, ERBB2 amplification 15–26%.",
      "Grading: use the growth-pattern system based on the proportion of infiltrative/destructive invasion (10% cut-off), not Silverberg/FIGO."
    ],
    "histology": [
      "Invasive mucinous neoplasm composed of gastrointestinal-type epithelium. Two invasive patterns are recognized, each requiring at least 5 mm linear extent.",
      "Confluent/expansile invasion: marked glandular crowding with little or no intervening stroma, producing a labyrinthine appearance; papillary and cribriform areas may occur.",
      "Infiltrative/destructive invasion: irregular glands, nests, and single malignant cells infiltrating stroma, often with desmoplasia. Estimate the proportion of this component among all carcinomatous areas.",
      "A minute infiltrative focus in a tumor with expansile invasion should not automatically reclassify the whole tumor as infiltrative/destructive type. The proportion of infiltrative invasion is prognostically important; a 10% threshold separates low from high proportion in the recommended growth-pattern grading approach.",
      "Usually large, unilateral, and predominantly ovarian. Bilaterality and/or size below 13 cm should raise suspicion for metastasis; advanced-stage disease is uncommon in primary ovarian mucinous carcinoma."
    ],
    "ihc": [
      "Typically diffuse CK7; CK20, CEA, and CDX2 are variable; CA19-9 is often diffuse.",
      "CA125, WT1, napsin A, vimentin, ER, and PR are usually negative. PAX8 is usually focal/weak in a subset. p16 is usually negative or non-block; p53 may be wild-type or mutation-type.",
      "Diffuse strong SATB2 is present in fewer than 10% of primary ovarian mucinous carcinomas; in the absence of teratoma, it should raise concern for lower gastrointestinal/appendiceal metastasis.",
      "A CK7/SATB2 panel is useful for primary ovarian versus colorectal/appendiceal origin; PAX8 and CDX2 are secondary markers. Upper GI and pancreatobiliary metastases may overlap immunophenotypically."
    ],
    "differential": [
      "Metastatic colorectal / appendiceal adenocarcinoma: Often bilateral and/or smaller; infiltrative glands, single cells, or signet-ring cells may be present. Diffuse SATB2 and CDX2 with absent or limited CK7 support lower GI origin; primary ovarian mucinous carcinoma is usually diffusely CK7-positive and SATB2 is rarely diffuse.",
      "Metastatic upper GI / pancreatobiliary carcinoma: May be CK7-positive and overlap with primary ovarian mucinous carcinoma. Bilaterality, surface/hilar involvement, multinodular growth, signet-ring cells, and clinical/radiologic evidence of a GI primary are important clues.",
      "Endometrioid carcinoma with mucinous differentiation: Look for conventional endometrioid glands, squamous morules, endometriosis, and ER/PR expression; diffuse CK20/CDX2 or intestinal morphology alone does not establish a primary mucinous carcinoma."
    ],
    "criteria": [
      "WHO essential: mucinous tumor with cytologic atypia and confluent/expansile and/or infiltrative/destructive invasion."
    ],
    "prognosis": [
      "Stage I: 5-year survival 91% (stage II 76%, III/IV 17%); advanced stage does worse than HGSC. Expansile invasion does better than infiltrative.",
      "Recurrences come within 3 years and respond poorly to chemotherapy. Over 10% infiltrative component is unfavorable; stage I with infiltrative invasion is advised adjuvant chemotherapy."
    ],
    "pitfalls": [
      "Do not equate mucin extravasation or mucin granulomas with stromal invasion.",
      "Infiltrative invasion, especially with bilateral ovarian involvement, should trigger a search for an extraovarian primary.",
      "A mutation-type p53 pattern in >30% of tumor tissue favors mucinous carcinoma in borderline-versus-expansile invasion dilemmas."
    ],
    "pearls": [
      "Primary ovarian mucinous carcinoma is usually unilateral, large, and stage I; a bilateral small tumor should be treated as metastatic until proven otherwise.",
      "The source defines invasive growth by at least 5 mm linear extent for either expansile or infiltrative pattern."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "endometrioid-adenofibroma",
    "name": "Endometrioid adenofibroma",
    "group": "endometrioid",
    "site": "Ovary",
    "clue": "Widely spaced bland endometrioid glands in fibromatous stroma, often with endometriosis.",
    "mimic": "Endometrioid borderline tumor",
    "setting": [
      "Uncommon; postmenopausal women. Solid, firm and white, sometimes small cysts; may form a nodule in an endometriotic cyst."
    ],
    "histology": [
      "Widely spaced, cytologically bland endometrioid glands in a fibromatous stroma.",
      "Often associated with endometriosis or an endometriotic cyst. Morular, squamous, and mucinous differentiation may occur; dystrophic stromal calcifications may be present.",
      "No glandular crowding, cytologic atypia, confluent growth, or destructive stromal invasion."
    ],
    "ihc": [
      "The source does not specify a mandatory IHC profile for benign endometrioid adenofibroma. In practice, glands generally show Müllerian/endometrioid differentiation; correlate with endometriosis and morphology."
    ],
    "criteria": [
      "WHO essential: widely spaced benign endometrioid glands with fibromatous stroma. Desirable: endometriosis. Benign, not staged."
    ],
    "prognosis": [
      "Benign."
    ],
    "differential": [],
    "pitfalls": [],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "endometrioid-borderline",
    "name": "Endometrioid borderline tumor",
    "group": "endometrioid",
    "site": "Ovary",
    "clue": "Crowded endometrioid glands or simple papillae with mild to moderate atypia; no confluent or destructive invasion.",
    "mimic": "Endometrioid carcinoma",
    "setting": [
      "Rare; mean age 46–55. Usually unilateral (3–10% bilateral), mean 9 cm. Not recommended: atypical proliferative or low malignant potential endometrioid tumor.",
      "Coexisting endometrial hyperplasia or carcinoma in 8–39%. CTNNB1 mutations in most cases tested."
    ],
    "histology": [
      "Crowded endometrioid glands or simple papillae with low-grade cytologic atypia, but without confluent/expansile growth or infiltrative/destructive stromal invasion.",
      "Two patterns: intracystic proliferation protruding into an endometriotic cyst (glandular or simple papillary architecture with pseudostratified columnar cells), and the more common adenofibromatous pattern (crowded, irregular glands in fibromatous stroma with lobular architecture).",
      "Mild-to-moderate atypia and usually low mitotic activity. Morular/squamous metaplasia is common; mucinous metaplasia may occur. Confluent morular metaplasia alone does not establish carcinoma.",
      "Extensive sampling is recommended to exclude endometrioid carcinoma; these tumors are very rarely encountered without associated endometriosis or another endometrioid lesion."
    ],
    "ihc": [
      "PAX8, CK7, ER, and PR positive; WT1 variable. Morules typically show nuclear β-catenin."
    ],
    "criteria": [
      "WHO essential: low-grade endometrioid neoplasm with crowded glands or simple papillae and no confluent/expansile growth or infiltrative/destructive invasion."
    ],
    "prognosis": [
      "Excellent; recurrence is rare. Sample the endometrium if treating conservatively."
    ],
    "pitfalls": [
      "Coexisting endometrial hyperplasia or carcinoma is common; evaluate the endometrium.",
      "Do not mistake confluent morular metaplasia for confluent glandular invasion."
    ],
    "differential": [],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "endometrioid-carcinoma",
    "name": "Endometrioid carcinoma, ovary and fallopian tube",
    "group": "endometrioid",
    "site": "Ovary / tube",
    "clue": "Back-to-back or cribriform smooth glands, often with squamous morules; PAX8+, ER/PR+, WT1−, usually with endometriosis.",
    "mimic": "HGSC, clear cell carcinoma, sex cord-stromal tumor, mucinous carcinoma",
    "setting": [
      "Ovary: about 10% of ovarian carcinomas; mean age 55. 85–90% arise in endometriosis. Up to 25% have concurrent endometrial hyperplasia/carcinoma. Lynch syndrome is a risk.",
      "Molecular groups as in the endometrium: dMMR 7–19%, POLE 3–11%, p53abn 11–24%, NSMP 58–66%. CTNNB1 mutation about 53%.",
      "Tumors once called seromucinous carcinoma are now mostly endometrioid carcinoma with mucinous differentiation.",
      "Tube: rare, the second most common tubal carcinoma; largest series 26 cases (mean age 57). Endometriosis in 23%. Usually distal two thirds; fimbrial mass or tubal dilatation, 4–60 mm. Grading has not been studied in the tube."
    ],
    "histology": [
      "Confluent back-to-back or cribriform glandular proliferation is the most common pattern; less commonly destructive glands/nests with desmoplastic stroma occur.",
      "Neoplastic glands have smooth luminal borders and round-to-oval nuclei with open chromatin and low-to-moderate atypia. Solid growth is usually a minor component but may predominate in a subset.",
      "Morular or squamous differentiation occurs in about half; mucinous, secretory, clear-cell-like, sex-cord-like, spindle-cell, oxyphilic, ciliated, and corded/hyalinized patterns may occur.",
      "Grade using the FIGO grading system for endometrial endometrioid carcinoma. Grade 3 is a diagnosis of exclusion after excluding HGSC and metastasis.",
      "Most are unilateral and large, frequently associated with endometriosis/endometriotic cyst. Concurrent endometrial hyperplasia or carcinoma may be present.",
      "Morphology resembles endometrioid carcinoma of endometrium or ovary, including closely packed endometrioid glands meeting carcinoma criteria.",
      "May be associated with endometriosis, sometimes as an endometrioid polyp.",
      "Rare examples show prominent spindle-cell morphology, squamous-like differentiation, or osseous metaplasia.",
      "The source states that grading criteria and prognostic role for FIGO/Silverberg grading in primary tubal endometrioid carcinoma have not been studied."
    ],
    "ihc": [
      "PAX8 and ER/PR are positive in most cases (approximately 81–85%). WT1 and napsin A are usually negative, although exceptions occur.",
      "CDX2 and SATB2 may be expressed in subsets, particularly with intestinal/mucinous differentiation. Nuclear β-catenin may be present with CTNNB1 alterations.",
      "MMR IHC should be performed where possible for Lynch syndrome screening. p53, MMR, and POLE testing can classify molecular subgroups; mutation-type p53 suggests a copy-number-high subgroup.",
      "Usually WT1-negative.",
      "Usually p53 wild-type.",
      "The source does not specify a complete required panel. ER/PR and PAX8 may be used as supportive Müllerian/endometrioid markers in practice; assess MMR as clinically appropriate. These do not establish tubal origin."
    ],
    "differential": [
      "High-grade serous carcinoma: Usually marked pleomorphism, brisk mitoses, atypical mitoses, and mutation-type p53; WT1 is commonly diffuse. Endometrioid carcinoma more often has smooth back-to-back glands, squamous morules, and ER/PR positivity.",
      "Clear cell carcinoma: Hobnail cells, tubulocystic/papillary/solid patterns, hyalinized stroma, and napsin A/HNF1β positivity with ER/PR/WT1 negativity favor clear cell carcinoma.",
      "Sex cord-stromal tumor: Sertoli-like tubules, cords, or trabeculae may mimic endometrioid carcinoma. Demonstrate epithelial/Müllerian differentiation (PAX8, keratins, ER/PR) and use inhibin, calretinin, SF1, and other sex cord markers as needed.",
      "Secondary endometrial endometrioid carcinoma: exclude direct extension or metastasis from synchronous/prior endometrial primary.",
      "Ovarian endometrioid carcinoma: evaluate distribution and relationship to ovary; a tubal mural-centered lesion supports but does not alone prove tubal origin.",
      "HGSC: usually high-grade serous morphology, aberrant p53, and often diffuse WT1; tubal endometrioid carcinoma is usually WT1-negative and p53 wild-type.",
      "Endometriosis-associated atypia: establish unequivocal carcinoma architecture and/or invasion rather than relying on atypia alone."
    ],
    "criteria": [
      "WHO essential (ovary): confluent or destructive stromal invasion; low to moderately atypical endometrioid glands with variable solid growth. Desirable: squamous, secretory or mucinous differentiation; associated endometriosis, adenofibroma or borderline tumor.",
      "WHO essential (tube): tubal mural proliferation of closely packed endometrioid glands meeting endometrial/ovarian criteria. Desirable: no diffuse strong WT1; usually wild-type p53."
    ],
    "prognosis": [
      "Ovary: stage is most important (SEER 5-year survival over 95% for IA/IB, 89% IC/II, 51% III/IV). POLE-mutated and dMMR tumors do very well; mutation-type p53 does poorly; CTNNB1-mutated ovarian tumors do well.",
      "Do MMR IHC in all cases (Lynch screening). Synchronous endometrial and ovarian tumors are usually clonal; if both are low grade, confined, under 50% myoinvasion and no LVI, manage as independent primaries (FIGO 2023 stage IA3 for the endometrial primary).",
      "Tube: prognosis follows stage; most are low stage and favorable."
    ],
    "pitfalls": [
      "High-grade endometrioid carcinoma can overlap with HGSC; HGSC is more common and typically shows WT1 and mutation-type p53.",
      "Sex-cord-like endometrioid carcinoma may mimic sex cord-stromal tumors; use PAX8, ER/PR, and appropriate sex cord markers in a panel.",
      "Synchronous low-grade endometrial and ovarian endometrioid carcinomas may be clonally related yet behave indolently; apply current FIGO criteria and clinicopathologic correlation."
    ],
    "pearls": [
      "Endometriosis is a common precursor/background association but is not by itself diagnostic.",
      "MMR IHC is important not only diagnostically but also for Lynch syndrome screening."
    ],
    "extras": [
      "(lecture) Ovarian endometrioid carcinoma: CK+, EMA+, Vim+, CEA−. Ovarian mucinous carcinoma: CK7+, CK20+/− (50%), CEA+, EMA+."
    ],
    "lectureOnly": false
  },
  {
    "id": "ccbt",
    "name": "Clear cell adenofibroma / clear cell borderline tumor (CCBT)",
    "group": "clearcell",
    "site": "Ovary",
    "clue": "Adenofibromatous clear cell glands in fibrous stroma; no papillae, no invasion; usually part of a clear cell carcinoma.",
    "mimic": "Clear cell carcinoma",
    "setting": [
      "Rare (under 1% of borderline tumors); mostly postmenopausal. Acceptable term: clear cell cystadenofibroma.",
      "Almost always associated with clear cell carcinoma (same PIK3CA/ARID1A changes). Solid fibromatous with cysts, 35–260 mm (mean 60 mm), unilateral."
    ],
    "histology": [
      "Adenofibromatous tumor with variably sized glands in fibromatous stroma; low cuboidal cells have clear or eosinophilic cytoplasm.",
      "In the bland form, nuclei are small without chromatin abnormalities or nucleoli and mitoses are typically absent.",
      "No papillary architecture, densely aggregated glands, tubulocystic/solid carcinoma-like architecture, or stromal invasion.",
      "Adenofibromatous clear cell tumor with variable nuclear atypia but no papillary architecture and no stromal invasion.",
      "Glands are embedded in fibromatous stroma; cells are low cuboidal with clear or eosinophilic cytoplasm. Enlarged nuclei and occasional nucleoli are permitted; minimal nuclear stratification may occur.",
      "Densely aggregated glands, papillary or tubulocystic architecture, and a stromal response to invasion are absent by definition.",
      "Extensive sampling is required to exclude an associated clear cell carcinoma; CCBT is often a component rather than the sole element of a tumor."
    ],
    "ihc": [
      "The source does not provide a required IHC profile for clear cell adenofibroma. ER/PR may be negative or weakly positive in clear cell borderline tumors.",
      "ER and PR may be negative or weakly positive. The source does not define a required borderline-specific panel."
    ],
    "criteria": [
      "WHO essential: adenofibromatous clear cell tumor without stromal invasion or papillary architecture. Extensive sampling is required."
    ],
    "prognosis": [
      "No recurrences reported."
    ],
    "differential": [],
    "pitfalls": [],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "ccc",
    "name": "Clear cell carcinoma (CCC)",
    "group": "clearcell",
    "site": "Ovary",
    "clue": "Tubulocystic, papillary and solid patterns with clear, eosinophilic and hobnail cells; PAX8+, napsin A+, HNF1β+, WT1−, ER−.",
    "mimic": "Endometrioid carcinoma with clear change, yolk sac tumor, metastatic renal cell carcinoma",
    "setting": [
      "10–12% of ovarian carcinomas in North America (25–30% in Japan); mean age 56. Endometriosis in 55–74%. Lynch syndrome is a predisposition; BRCA1/2 is not.",
      "Associated with paraneoplastic hypercalcemia and venous thromboembolism. Usually unilateral, mean 130 mm.",
      "ARID1A loss-of-function in about 50%; PIK3CA common; TP53, KRAS, ERBB2, dMMR and POLE are uncommon."
    ],
    "histology": [
      "Characteristic admixture of tubulocystic, papillary, and solid architecture. Tubulocystic areas show tubules/cysts, sometimes with dense eosinophilic luminal secretions, lined by hobnail, cuboidal, or attenuated cells.",
      "Papillary pattern: simple, non-branching papillae with round stromal cores; some hierarchical branching is permitted. Cells are cuboidal and/or hobnail, usually single-layered with minimal stratification.",
      "Solid pattern: sheets of polyhedral cells separated by delicate septa. Cytoplasm is clear (glycogen-rich, PAS-positive and diastase-sensitive) or eosinophilic; targetoid cells may occur.",
      "Nuclei are enlarged and monomorphic, with rounded-to-angulated contours, hyperchromasia, and prominent nucleoli. Pleomorphism may be focal; mitotic activity is variable and often low. Stromal hyalinization and myxoid stroma are frequent.",
      "Usually unilateral and associated with endometriosis; grading is not applicable.",
      "Cytology: abundant pale vacuolated cytoplasm and hyaline extracellular globules (“raspberry bodies”)."
    ],
    "ihc": [
      "Typically PAX8, napsin A, HNF1β, and AMACR positive.",
      "Typically WT1, ER, and PR negative. ARID1A loss occurs in about half and often correlates with ARID1A mutation; PIK3CA alterations are common.",
      "p53 mutation is less common than in HGSC; use the full morphologic/IHC profile rather than a single stain."
    ],
    "differential": [
      "Endometrioid carcinoma with clear-cell/secretory change: Often has conventional endometrioid glands, squamous morules, and ER/PR expression. CCC is typically ER/PR-negative and napsin A/HNF1β-positive, with hobnail cells and tubulocystic architecture.",
      "Metastatic renal cell carcinoma: Can show clear cells and delicate vasculature. Correlate with renal history/imaging and use PAX8 with renal markers (e.g., CAIX, CD10, RCC marker); ovarian CCC typically expresses napsin A/HNF1β and has Müllerian morphology.",
      "Yolk sac tumor: Reticular/microcystic and glandular patterns can overlap. Yolk sac tumor typically expresses SALL4, AFP, and glypican-3, whereas CCC expresses PAX8 and napsin A/HNF1β."
    ],
    "criteria": [
      "WHO essential: tubulocystic, papillary and solid patterns with flat or cuboidal cells (clear, eosinophilic, hobnail) that have uniform but malignant nuclei. Grading not applicable."
    ],
    "prognosis": [
      "Stage is most important. Cause-specific 5-year survival 87% (IA/IB), 70% (IC/II), 24% (III/IV); stage I with rigorous review 92%. TP53 mutation is adverse. PD-L1 CPS over 1 in about 50%; FOLR1 positive in 0–8%."
    ],
    "pitfalls": [
      "Clear/eosinophilic cytoplasm alone is not enough: require the characteristic architecture and cytology.",
      "Endometrioid carcinoma with clear-cell change often retains ER/PR and may show squamous morules; napsin A/ HNF1β support CCC."
    ],
    "pearls": [
      "Endometriosis is present in a substantial proportion of CCCs.",
      "ARID1A loss is supportive in context but is not specific to CCC."
    ],
    "extras": [
      "(lecture) Multiple patterns (papillary, tubulocystic, solid); cells with abundant pale vacuolated cytoplasm; hyaline cytoplasmic inclusions, hyalinized papillary cores, pleomorphic macronucleoli; NapsinA+, HNF-1β+, WT1−, ER often −. DDX: metastatic RCC, serous carcinoma with clear cell change.",
      "(lecture) Yolk sac tumor vs. CCC: YST age under 30, serum AFP elevated, Schiller-Duval bodies, hyaline bodies present, other germ cell elements common, AFP+/SALL4+, CD15−/EMA−/CK7−. CCC age over 40, normal AFP, hyalinized papillae, hyaline bodies uncommon, no germ cell elements, AFP−/SALL4−, CD15+/EMA+/CK7+ (WHO adds napsin A and HNF1β)."
    ],
    "lectureOnly": false
  },
  {
    "id": "seromucinous-benign",
    "name": "Seromucinous cystadenoma / adenofibroma",
    "group": "mixed",
    "site": "Ovary",
    "clue": "Bland Müllerian mix of endocervical-type mucinous, ciliated and endometrioid cells; often with endometriosis.",
    "mimic": "Endometrioid or mucinous benign tumors",
    "setting": [
      "Relatively rare; age 26–85 (mean 55.7). Bilateral in up to 40%, left-sided predominance. Endometriosis in 27–36%. Size 7–300 mm (mean 90 mm).",
      "Not recommended term: Müllerian-type mucinous cystadenoma/adenofibroma. Some may be endometrioid neoplasms with serous/mucinous metaplasia."
    ],
    "histology": [
      "Cysts or glands lined by bland Müllerian-type epithelium: endocervical-type mucinous, ciliated/serous, and/or endometrioid cells in varying proportions.",
      "Predominantly single-layered lining; occasional mild stratification and broad papillae with no or minimal hierarchical branching may occur.",
      "Adenofibroma has widely spaced bland glands in prominent hypocellular fibromatous stroma. If epithelial stratification or hierarchical branching exceeds 10% of the lining, a borderline designation is appropriate.",
      "Endometriosis is common; bilateral involvement may occur.",
      "A minority show foci of gastrointestinal-type (goblet or foveolar) epithelium."
    ],
    "ihc": [
      "PAX8, ER, PR, and CK7 are generally positive; WT1 and CK20 are generally negative."
    ],
    "criteria": [
      "WHO essential: glands in fibromatous stroma or cysts lined by a mixture of bland Müllerian-type epithelia. Benign, not staged."
    ],
    "prognosis": [
      "Benign."
    ],
    "differential": [],
    "pitfalls": [],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "smbt",
    "name": "Seromucinous borderline tumor (SMBT)",
    "group": "mixed",
    "site": "Ovary",
    "clue": "Hierarchically branching papillae with neutrophils and a Müllerian cell mix; no gastrointestinal-type cells; no invasion.",
    "mimic": "Serous borderline tumor, endometrioid or mucinous borderline tumor",
    "setting": [
      "Uncommon; mean age 34–39. Bilateral in up to 40%. Endometriosis in 31–71%; many arise from endometriotic cysts.",
      "KRAS 69–100%, PIK3CA about 61%, ARID1A mutation 14%; ARID1A loss in one third. MMR proficient. Not recommended: endocervical-type or Müllerian mucinous borderline tumor.",
      "Mean size 70–100 mm; unilocular or paucilocular cyst with friable papillae."
    ],
    "histology": [
      "Architecturally complex papillary neoplasm with hierarchical branching papillae and variably edematous or fibrous stromal cores.",
      "Low-grade stratified and often tufted epithelium showing an admixture of Müllerian cell types: endocervical-type mucinous, ciliated/serous, endometrioid, hobnail, clear, squamous, and eosinophilic cells.",
      "Conspicuous neutrophils may infiltrate edematous papillary cores and epithelium. No confluent/expansile or destructive invasion.",
      "Endometriosis and an associated benign serous or mucinous cystadenoma are common. Bilaterality can occur.",
      "Microscopic foci of invasion have been described. Malignant transformation is usually endometrioid; rarely clear cell carcinoma."
    ],
    "ihc": [
      "PAX8, ER, PR, and CK7 generally positive; WT1 and CK20 negative; p53 wild-type pattern. KRAS and PIK3CA mutations are frequent; ARID1A loss occurs in a subset."
    ],
    "differential": [
      "Endometrioid borderline tumor / carcinoma with mucinous or serous metaplasia: Endometrioid glands, morular/squamous metaplasia, and endometriosis may overlap. The distinction may require architectural review and a panel; the source notes clinicopathologic and molecular overlap.",
      "Serous borderline tumor: SBT is composed of tubal-type serous epithelium and typically expresses WT1; SMBT shows a Müllerian epithelial admixture, often with endocervical-type mucinous and endometrioid components, and is generally WT1-negative.",
      "Mucinous borderline tumor: Gastrointestinal-type goblet-cell/foveolar differentiation supports mucinous borderline tumor; SMBT is defined by Müllerian-type admixture and lacks gastrointestinal-type differentiation."
    ],
    "criteria": [
      "WHO essential: hierarchically branching papillae with edematous/fibrous cores lined by proliferating Müllerian cell types; no confluent or destructive invasion. Desirable: endometriosis."
    ],
    "prognosis": [
      "Excellent (mostly stage I). Local recurrence if treated by cystectomy alone; aggressive behavior not reported in well-documented cases."
    ],
    "pitfalls": [
      "The previously recognized malignant counterpart, seromucinous carcinoma, is not a distinct entity in the WHO fifth/sixth edition framework; reclassify malignant cases according to morphology and molecular findings, most often as endometrioid carcinoma."
    ],
    "pearls": [
      "Do not diagnose seromucinous carcinoma as a separate histotype under the supplied WHO framework.",
      "SMBT commonly arises in or alongside endometriosis."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "brenner-benign",
    "name": "Benign Brenner tumor",
    "group": "mixed",
    "site": "Ovary",
    "clue": "Bland urothelial-type nests with grooved nuclei in dense fibrous stroma.",
    "mimic": "Borderline or malignant Brenner tumor",
    "setting": [
      "The supplied WHO text does not include this chapter; criteria below are carried over from the earlier ovary page."
    ],
    "histology": [
      "Well-circumscribed nests of bland urothelial/transitional-type epithelium embedded in dense fibrous stroma.",
      "Nests may show central lumina or microcysts; nuclei are uniform with longitudinal grooves. No significant atypia, brisk mitoses, complex papillary proliferation, or stromal invasion."
    ],
    "ihc": [
      "Typically p63 and GATA3 positive; ER, PR, and WT1 negative. p53 shows a wild-type pattern; p16 may be lost in a subset."
    ],
    "differential": [],
    "criteria": [],
    "prognosis": [],
    "pitfalls": [],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "brenner-borderline",
    "name": "Borderline Brenner tumor",
    "group": "mixed",
    "site": "Ovary",
    "clue": "Complex papillary urothelial-type growth like a low-grade papillary urothelial neoplasm; no stromal invasion.",
    "mimic": "Malignant Brenner tumor, HGSC with transitional pattern",
    "setting": [
      "Very uncommon (under 0.5–2.8% of epithelial ovarian tumors); usually over 50 years; unilateral, confined to the ovary. Median size 120 mm, cystic with papillary masses.",
      "Presumed to arise from benign Brenner tumor. Homozygous CDKN2A deletion (p16 loss); KRAS/PIK3CA possible; no TP53 mutation. Not recommended: atypical proliferative Brenner tumor."
    ],
    "histology": [
      "Complex papillary growth resembling a low-grade papillary urothelial neoplasm, but without stromal invasion.",
      "Cells are usually uniform with elongated nuclei, fine chromatin, and visible nucleoli; moderate-to-severe atypia may occasionally occur. Mucinous or squamous metaplasia is common.",
      "Benign Brenner tumor areas are nearly always present. Crowded, tortuous nests and increased mitoses may occur, but invasion must be absent.",
      "Typically unilateral and confined to the ovary; often a large cystic tumor with papillary masses projecting into the lumen."
    ],
    "ihc": [
      "Usually p63 and GATA3 positive; ER, PR, and WT1 negative. p53 wild-type; p16 loss may occur."
    ],
    "criteria": [
      "WHO essential: papillary growth resembling low-grade urothelial neoplasm, without stromal invasion. Desirable: a benign Brenner component."
    ],
    "prognosis": [
      "Usually benign; local recurrence is rare."
    ],
    "differential": [],
    "pitfalls": [],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "brenner-malignant",
    "name": "Malignant Brenner tumor",
    "group": "mixed",
    "site": "Ovary",
    "clue": "Invasive urothelial-like carcinoma arising with a benign or borderline Brenner component.",
    "mimic": "HGSC or endometrioid carcinoma with transitional pattern, metastatic urothelial carcinoma",
    "setting": [
      "Under 5% of Brenner tumors; age over 50 (median 56–60); abdominal mass or pain; usually unilateral. Median size 100 mm.",
      "Alterations: CDKN2A deletion, FGFR3, PIK3CA, TP53, MDM2 and CCND1; no TERT promoter mutation (unlike bladder cancer)."
    ],
    "histology": [
      "Invasive carcinoma resembling urothelial carcinoma, with irregularly shaped masses of atypical urothelial-type cells and often focal squamous differentiation.",
      "Cystic areas may be lined by multilayered atypical epithelium with hyperchromatic pleomorphic nuclei, prominent nucleoli, dense eosinophilic cytoplasm, and brisk mitotic activity.",
      "Desmoplastic stromal reaction helps identify unequivocal invasion in a densely fibromatous background.",
      "A benign or borderline Brenner component is essential. If absent, consider HGSC or endometrioid carcinoma with transitional-cell-like differentiation, primary urothelial carcinoma, or squamous carcinoma."
    ],
    "ihc": [
      "WT1 negative; ER/PR negative or weak. p53 is usually wild-type but variable; p16 may be lost with CDKN2A deletion. GATA3 data are limited and may be positive or negative; p63 may be positive."
    ],
    "differential": [
      "HGSC with transitional-cell-like morphology: Usually has mutation-type p53 and WT1 expression and lacks a convincing benign/borderline Brenner component. Extensive sampling and a broad panel are required.",
      "Endometrioid carcinoma with squamous differentiation: Look for conventional endometrioid glands, squamous morules, ER/PR expression, and endometriosis; a true Brenner tumor shows urothelial nests in fibrous stroma and GATA3/p63 expression.",
      "Metastatic urothelial carcinoma: Requires clinical history and exclusion of a urinary tract primary. A benign/borderline Brenner component supports primary ovarian malignant Brenner tumor; GATA3/p63 alone cannot establish ovarian origin."
    ],
    "criteria": [
      "WHO essential: invasive carcinoma with urothelial differentiation; a benign or borderline Brenner component in the background."
    ],
    "prognosis": [
      "Half are confined to the ovary. Stage I: recurrence 24%, 5-year disease-specific survival 94.5%. Extraovarian spread: recurrence 64%, 5-year survival 51.3%."
    ],
    "pearls": [
      "A benign or borderline Brenner component is a required diagnostic anchor for malignant Brenner tumor.",
      "Invasion may be subtle in dense fibrous stroma; look for irregular infiltrative nests and desmoplasia."
    ],
    "pitfalls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "mesonephric-like",
    "name": "Mesonephric-like carcinoma",
    "group": "special",
    "site": "Ovary",
    "clue": "Tubular, glandular and papillary patterns with colloid-like luminal material and angulated nuclei; GATA3+/TTF1+, ER/PR reduced, WT1−.",
    "mimic": "Endometrioid carcinoma, clear cell carcinoma, cervical mesonephric carcinoma",
    "setting": [
      "Very rare; mostly postmenopausal; pelvic pain or bloating. About one third present at stage III–IV. Unilateral, 4–32 cm, solid or solid-cystic.",
      "Probably Müllerian carcinoma with mesonephric transdifferentiation; no mesonephric remnants are needed. KRAS mutations, 1p loss and 1q gain are common."
    ],
    "histology": [
      "Usually unilateral, solid or mixed solid-cystic ovarian mass. Histology shows a mixture of tubular, glandular/pseudoendometrioid, ductal (slit-like or angulated glands), papillary, and solid patterns.",
      "Eosinophilic colloid-like luminal material may be present. Nuclei are often angulated with open/vesicular chromatin; nuclear overlap and grooves are frequent.",
      "No squamous or mucinous elements. Other Müllerian components (e.g., endometrioid carcinoma) may coexist; if distinct, classify as mixed carcinoma.",
      "Essential diagnosis is prototypical mesonephric carcinoma morphology; GATA3 or TTF1 expression and reduced/absent ER/PR are desirable."
    ],
    "ihc": [
      "Most cases express GATA3 and/or TTF1; CD10 may show luminal staining; PAX8 may be positive. WT1 is negative. ER/PR are significantly reduced or absent; p53 is typically wild-type and MMR proficient."
    ],
    "differential": [
      "Endometrioid carcinoma with tubular/sex-cord-like pattern: Usually expresses ER/PR and may show squamous/morular differentiation; mesonephric-like carcinoma is typically ER/PR-negative, WT1-negative, and GATA3/TTF1-positive with angulated nuclei and colloid-like luminal material.",
      "Clear cell carcinoma: CCC has hobnail cells, characteristic tubulocystic/papillary/solid architecture, and napsin A/HNF1β positivity; mesonephric-like carcinoma more often has angulated nuclei, luminal colloid, GATA3/TTF1, and reduced ER/PR.",
      "Metastatic mesonephric carcinoma from cervix: Review clinical history and cervical pathology; ovarian mesonephric-like carcinoma is defined by ovarian presentation without mesonephric remnants and requires exclusion of a cervical primary."
    ],
    "criteria": [
      "WHO essential: histologic features prototypical for mesonephric carcinoma. Desirable: GATA3 or TTF1 expression; absent or reduced ER/PR. KRAS codon 12/13 mutation can help."
    ],
    "prognosis": [
      "Behaves like other high-grade ovarian histotypes; 42–55% recur, mostly at distant sites."
    ],
    "pitfalls": [
      "KRAS codon 12 (most common) or codon 13 mutation may help in challenging cases.",
      "The lack of mesonephric remnants is part of the definition; do not require a remnant."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "undifferentiated",
    "name": "Undifferentiated / dedifferentiated carcinoma",
    "group": "special",
    "site": "Ovary",
    "clue": "Sheets of discohesive monotonous cells with necrosis, focal keratin only, SWI/SNF loss; dedifferentiated has a low-grade endometrioid component.",
    "mimic": "Small cell carcinoma of hypercalcemic type, HGSC, lymphoma, melanoma, sarcoma",
    "setting": [
      "About 0.5% of ovarian carcinomas; median age 52; 70% have extraovarian disease. Large solid masses (55–450 mm, mean 180 mm) with necrosis.",
      "SWI/SNF loss (SMARCA4, or ARID1A/ARID1B, sometimes SMARCB1). dMMR in about one third. Not staged separately (TNM/FIGO)."
    ],
    "histology": [
      "Undifferentiated carcinoma: sheet-like growth of monotonous, discohesive, round cells with minimal cytoplasm, often with geographic necrosis, brisk mitotic activity, and prominent tumor-infiltrating lymphocytes. Rhabdoid features and focal spindle cells may occur.",
      "Dedifferentiated carcinoma: biphasic tumor with a differentiated component (usually FIGO grade 1 or 2 endometrioid carcinoma) and an undifferentiated component; the interface may be abrupt.",
      "Large, often advanced-stage solid masses with extensive necrosis are typical. Exclude small cell carcinoma of hypercalcemic type and other mimics."
    ],
    "ihc": [
      "Undifferentiated component often shows only focal EMA, pancytokeratin, and CK18; PAX8 is focal or absent. ER, PR, and E-cadherin are usually negative.",
      "Loss of SMARCA4 (BRG1), concurrent ARID1A/ARID1B loss, and sometimes SMARCB1 (INI1) loss occur. dMMR is frequent in a subset.",
      "ARID1A loss alone is not evidence of dedifferentiation because it is common in endometrioid and clear cell carcinomas. p53 is usually wild-type unless the differentiated component is HGSC."
    ],
    "differential": [
      "Small cell carcinoma of the ovary, hypercalcemic type: Often occurs in young patients and may show small blue cells, follicle-like spaces, and rhabdoid cells; SMARCA4/BRG1 loss is characteristic. Distinguish with age, morphology, calcium status, and molecular/IHC profile.",
      "High-grade serous carcinoma: Usually retains epithelial cohesion and shows mutation-type p53, WT1, and PAX8 more consistently. Undifferentiated carcinoma is discohesive with only focal epithelial markers and often loss of SWI/SNF proteins.",
      "Lymphoma / melanoma / sarcoma: The undifferentiated morphology may mimic non-epithelial malignancies. Use broad lineage exclusion (CD45, SOX10/S100, desmin, myogenin, etc.) alongside epithelial markers."
    ],
    "criteria": [
      "WHO essential: undifferentiated = malignant epithelial tumor of monotonous discohesive cells after excluding mimics; dedifferentiated = biphasic with a differentiated (usually low-grade endometrioid) and an undifferentiated component. Desirable: loss of epithelial markers, PAX8, ER, PR."
    ],
    "prognosis": [
      "Highly aggressive; median survival 9 months in one series and 3 months with extraovarian spread."
    ],
    "pitfalls": [
      "CD138 can be expressed and should not be used alone to diagnose plasmacytoid differentiation.",
      "MMR proficiency may help distinguish from small cell carcinoma of hypercalcemic type, which is typically MMR proficient; correlate with SMARCA4 and clinical context."
    ],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "carcinosarcoma",
    "name": "Carcinosarcoma",
    "group": "special",
    "site": "Ovary",
    "clue": "High-grade carcinoma (usually HGSC) intermingled with sarcoma (homologous or heterologous).",
    "mimic": "Dedifferentiated carcinoma, collision tumor, carcinoma with reactive stroma",
    "setting": [
      "About 2% of ovarian malignancies; postmenopausal women over 60; often advanced stage. Mean size 140 mm, solid with hemorrhage and necrosis.",
      "Not recommended term: malignant mixed Müllerian tumor. Epithelial origin; concordant TP53 changes in both components; likely tubal origin when the carcinoma is HGSC."
    ],
    "histology": [
      "Distinct but usually intermingled high-grade carcinomatous and sarcomatous components; either may predominate.",
      "Carcinomatous component is most often HGSC, but endometrioid and other carcinoma types occur.",
      "Sarcomatous component is homologous when nonspecific stromal sarcoma is present; heterologous when rhabdomyosarcoma (most common), chondrosarcoma, osteosarcoma, or rarely liposarcoma/angiosarcoma is identified.",
      "Usually a large predominantly solid mass with hemorrhage and necrosis; often advanced stage."
    ],
    "ihc": [
      "IHC should demonstrate epithelial differentiation in the carcinoma component and characterize the sarcomatous component with morphology-directed markers. Concordant TP53 abnormalities in both components support a common clonal origin; no single required panel is specified in the supplied source."
    ],
    "differential": [
      "Dedifferentiated carcinoma: Dedifferentiated carcinoma has an undifferentiated epithelial component, often with focal keratin/EMA, and usually a low-grade endometrioid differentiated component. Carcinosarcoma has a true sarcomatous component, sometimes with heterologous differentiation.",
      "Collision carcinoma and sarcoma: A collision tumor is spatially distinct and may lack shared molecular alterations. Carcinosarcoma typically has intimately admixed components and concordant molecular abnormalities.",
      "Carcinoma with reactive/desmoplastic stroma: Reactive stroma lacks a morphologically malignant mesenchymal population and does not show heterologous sarcomatous differentiation."
    ],
    "criteria": [
      "WHO essential: a biphasic pattern with high-grade carcinomatous and sarcomatous elements."
    ],
    "prognosis": [
      "Highly aggressive: median survival under 24 months, 5-year survival 15–30%. Optimal debulking is the main prognostic factor; extraovarian sarcoma is adverse; HGSC component may carry BRCA1/2 mutation."
    ],
    "pitfalls": [],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "mixed",
    "name": "Mixed carcinoma",
    "group": "special",
    "site": "Ovary",
    "clue": "Two or more clearly different carcinoma histotypes in one tumor; report each type and its percentage.",
    "mimic": "Single histotype with morphologic mimicry, collision tumor",
    "setting": [
      "Rare (under 1% of ovarian carcinomas); most are associated with endometriosis and share a clonal origin. Most common: endometrioid + clear cell, then endometrioid + LGSC. Many are dMMR."
    ],
    "histology": [
      "At least two clearly recognizable histological types must be present on H&E. Any confidently demonstrable proportion of a second histotype is sufficient; report the types and percentage of each component.",
      "Confirm distinct components with IHC when available. The most common combination is endometrioid and clear cell carcinoma; napsin A highlights clear cell differentiation and PR supports endometrioid differentiation.",
      "Distinguish from a single histotype with ambiguous/heterogeneous morphology and from independent collision tumors, which are usually spatially distinct and do not share molecular alterations.",
      "Dedifferentiated carcinoma and carcinosarcoma are classified separately rather than as mixed carcinoma."
    ],
    "ihc": [
      "Use component-directed panels. Examples: napsin A-positive clear cell component versus PR-positive endometrioid component. MMR deficiency may be present, especially in mixed endometrioid/clear cell carcinoma."
    ],
    "differential": [
      "Single histotype with morphologic mimicry: A single carcinoma may show clear, mucinous, sex-cord-like, or transitional-like areas without representing a second true histotype. Require distinct, reproducible morphologic and preferably immunophenotypic components.",
      "Collision tumors: Two spatially separate neoplasms without shared molecular alterations favor collision tumors rather than a mixed carcinoma.",
      "Carcinosarcoma / dedifferentiated carcinoma: Carcinosarcoma contains malignant sarcoma; dedifferentiated carcinoma has a differentiated plus undifferentiated epithelial component. Both are separate diagnostic categories."
    ],
    "criteria": [
      "WHO essential: two or more histotypes with distinct, unequivocal morphology. Desirable: distinct immunoprofiles."
    ],
    "prognosis": [
      "Limited data; depends on the components present and stage."
    ],
    "pitfalls": [],
    "pearls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "adenomatoid",
    "name": "Adenomatoid tumor",
    "group": "special",
    "site": "Fallopian tube (also uterus, epididymis, adrenal)",
    "lectureOnly": true,
    "clue": "Benign mesothelial tumor of gland-like channels in the tube wall; calretinin+, WT1+, HBME-1+.",
    "mimic": "Metastatic carcinoma (signet-ring or gland-forming)",
    "setting": [
      "(lecture) Genital tract (epididymis in men; uterus and fallopian tube in women) and adrenal gland. Benign mesothelial tumor.",
      "WHO mentions adenomatoid tumor and leiomyoma as benign tumors in or next to the tube; the supplied WHO text gives no detailed criteria."
    ],
    "histology": [
      "(lecture) Flattened or cuboidal epithelioid cells in irregular, dilated vascular-like tubular channels, gland-like spaces or strands/cords.",
      "(lecture) Frequent lymphoid aggregates; may contain abundant smooth muscle fibers."
    ],
    "ihc": [
      "(lecture) Calretinin+, WT1+, CK5/6+, HBME-1+, thrombomodulin+, cytokeratin+."
    ],
    "differential": [],
    "criteria": [],
    "prognosis": [],
    "pitfalls": [],
    "pearls": [],
    "extras": []
  }
];

export const entityFigures: Record<string, Figure[]> = {
  "ccc": [
    {
      "file": "ccc-1.jpg",
      "alt": "Clear cell carcinoma, solid pattern",
      "caption": "Clear cell carcinoma: solid nests of polygonal cells with abundant clear to pale vacuolated cytoplasm.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 60; original image source not stated on the slide"
    },
    {
      "file": "ccc-2.jpg",
      "alt": "Clear cell carcinoma, papillary pattern",
      "caption": "Clear cell carcinoma: papillary pattern with hyalinized fibrovascular cores covered by crowded cells.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 60; original image source not stated on the slide"
    },
    {
      "file": "ccc-3.jpg",
      "alt": "Clear cell carcinoma, hobnail cells",
      "caption": "Clear cell carcinoma, high power: hobnail cells with pleomorphic nuclei and large nucleoli; arrows on the slide point to mitoses.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 60; original image source not stated on the slide"
    }
  ]
};

export const glanceRules: string[] = [
  "Step 1: name the histotype (serous, mucinous, endometrioid, clear cell, seromucinous, Brenner or rare). Step 2: decide benign, borderline or malignant by invasion. Step 3: confirm with a small IHC panel and exclude a metastasis.",
  "Borderline tumors are non-invasive proliferations, not “low-grade cancers.” Cancer needs destructive stromal invasion (mucinous: confluent/expansile or infiltrative invasion of at least 5 mm).",
  "Serous: SBT has hierarchical papillae; LGSC = invasion with low-grade nuclei, wild-type p53; HGSC = marked atypia and/or many mitoses, mutation-type p53, WT1+.",
  "Tube: STIC = severe atypia + aberrant p53 + no invasion. p53 signature (bland, Ki-67 under 10%) is not reportable. Use SEE-FIM sampling, and p53/Ki-67 only on atypical foci.",
  "If the tube has STIC and/or HGSC in multiorgan extrauterine HGSC, assign the primary to the tube regardless of tumor size.",
  "Mucinous: a bilateral or small (under 13 cm) tumor, or infiltrative invasion, is metastatic until proven otherwise. CK7 plus SATB2 separates ovarian from colorectal/appendiceal origin.",
  "Endometrioid and clear cell: look for endometriosis. Napsin A + HNF1β favor clear cell; ER/PR + squamous morules favor endometrioid. Do MMR IHC on endometrioid carcinoma (Lynch).",
  "Seromucinous carcinoma is no longer a separate entity; reclassify it (most often as endometrioid carcinoma). Malignant Brenner tumor needs a benign or borderline Brenner component."
];

export const coreCards: [string, string, string][] = [
  [
    "Step 1",
    "Name the histotype",
    "Serous · mucinous · endometrioid · clear cell · seromucinous · Brenner · rare types."
  ],
  [
    "Step 2",
    "Look for invasion",
    "Benign = simple lining. Borderline = complex but non-invasive. Malignant = destructive stromal invasion or high-grade cytology."
  ],
  [
    "Step 3",
    "Confirm and exclude",
    "Use a small IHC panel; exclude metastasis (mucinous), a tubal primary (serous), and a uterine primary (endometrioid)."
  ]
];

export const principles: string[] = [
  "Ovarian and tubal epithelial tumors are classified by histotype, then by benign, borderline or malignant category. Not every histotype has all three tiers.",
  "Fallopian tube: the main malignancy is HGSC, followed by rare endometrioid carcinoma. STIC is the precursor of tubal HGSC and often coexists with ovarian/peritoneal HGSC.",
  "Many ovarian/peritoneal HGSCs are thought to arise from tubal STIC/HGSC shed onto the ovary; others from benign tubal epithelium trapped in ovarian inclusion glands that acquire a TP53 mutation.",
  "Secondary tubal involvement by endometrial endometrioid or serous carcinoma, endocervical adenocarcinoma, or non-gynecologic cancer can mimic STIC or tubal HGSC.",
  "The WHO 6th edition removed these non-neoplastic tubal entities: paratubal cysts, tubal hyperplasia, mucinous metaplasia, endosalpingiosis, tubo-ovarian abscess, salpingitis isthmica nodosa, metaplastic papillary lesion, placental site nodule.",
  "Seromucinous carcinoma is not retained as an entity; reclassify by morphology and molecular findings (most often endometrioid carcinoma, less often LGSC or mucinous carcinoma).",
  "For SBT, “microinvasion” is no longer recommended; describe small stromal foci instead. An extraovarian implant with destructive infiltrative growth is LGSC, not an “invasive implant.”",
  "Mucinous carcinoma: establish ovarian origin first. Bilateral or small tumors and infiltrative invasion should prompt a search for a gastrointestinal or pancreatobiliary primary.",
  "Where a tier is not recognized, it is simply not defined (for example, no benign or borderline category for mesonephric-like carcinoma)."
];

/** Benign / borderline / malignant by histotype */
export const tierTable: string[][] = [
  [
    "Serous",
    "Cystadenoma / adenofibroma: simple tubal-type lining",
    "SBT: hierarchical papillae, non-invasive",
    "LGSC (invasive, low-grade nuclei); HGSC (high-grade nuclei, p53 mutation-type)"
  ],
  [
    "Mucinous",
    "Simple mucinous lining",
    "Complex proliferation, no invasion",
    "Expansile or infiltrative invasion ≥ 5 mm; exclude metastasis"
  ],
  [
    "Endometrioid",
    "Adenofibroma: bland spaced glands",
    "Crowded glands, no confluent invasion",
    "Back-to-back glands or destructive invasion"
  ],
  [
    "Clear cell",
    "Clear cell adenofibroma",
    "CCBT: adenofibroma-like, no papillae or invasion",
    "Tubulocystic + papillary + solid with malignant nuclei"
  ],
  [
    "Seromucinous",
    "Bland Müllerian mix",
    "SMBT: hierarchical papillae, neutrophils",
    "No separate carcinoma category"
  ],
  [
    "Brenner",
    "Bland urothelial nests in fibrous stroma",
    "Papillary urothelial-like growth, no invasion",
    "Invasive urothelial-like carcinoma plus Brenner component"
  ],
  [
    "Others",
    "—",
    "—",
    "Mesonephric-like, undifferentiated/dedifferentiated, carcinosarcoma, mixed carcinoma (malignant only)"
  ]
];

/** Key IHC by histotype */
export const ihcGuide: string[][] = [
  [
    "LGSC",
    "CK7+, PAX8+, ER+, WT1+; PR and p16 variable; p53 wild type"
  ],
  [
    "HGSC",
    "WT1+ (~90%); p53 mutation-type (~95%); p16 block-type (≥ 50%); PAX8+, CK7+, CA125+; napsin A, HNF1β, CK20, CEA negative"
  ],
  [
    "Mucinous carcinoma",
    "CK7 diffuse; CK20, CEA, CDX2 variable; SATB2 rarely diffuse (< 10%); PAX8 focal/weak; WT1, ER, PR, napsin A negative"
  ],
  [
    "Endometrioid carcinoma",
    "PAX8+, ER+/PR+ (~81–85%); WT1 and napsin A usually negative; nuclear β-catenin in morules; do MMR IHC"
  ],
  [
    "Clear cell carcinoma",
    "PAX8+, napsin A+, HNF1β+, AMACR+; WT1−, ER−, PR−; ARID1A loss in ~50%"
  ],
  [
    "Brenner (benign/borderline)",
    "p63+, GATA3+; ER, PR, WT1 negative; p53 wild type; p16 may be lost"
  ],
  [
    "Seromucinous",
    "PAX8+, ER+, PR+, CK7+; WT1−, CK20−; p53 wild type"
  ],
  [
    "Mesonephric-like",
    "GATA3+ and/or TTF1+; CD10 luminal; ER/PR reduced or absent; WT1−; p53 wild type; KRAS mutation"
  ],
  [
    "Undifferentiated",
    "Only focal keratin/EMA; PAX8 focal or negative; ER/PR/E-cadherin negative; SMARCA4 or ARID1A/B loss; dMMR common"
  ]
];

/** STIC vs p53 signature vs STIL (lesion, p53, Ki-67, interpretation) */
export const sticTable: string[][] = [
  [
    "STIC",
    "Aberrant / mutation-type",
    "Usually >10% in atypical focus",
    "Severe atypia; mucosal; no invasion"
  ],
  [
    "p53 signature",
    "Aberrant",
    "Low, typically <10%",
    "Bland epithelium; not reportable"
  ],
  [
    "STIL",
    "May be non-aberrant/equivocal",
    "Often below STIC threshold",
    "Atypia insufficient for definitive STIC"
  ],
  [
    "Tubal HGSC",
    "Usually aberrant",
    "High",
    "Invasive high-grade serous carcinoma"
  ],
  [
    "Tubal endometrioid carcinoma",
    "Usually wild-type",
    "Not specified",
    "Usually WT1-negative"
  ]
];

export const seefim: string[] = [
  "Label right and left tubes separately.",
  "Amputate the fimbria and section it longitudinally to see as much mucosa as possible.",
  "Section the rest of the tube transversely at short intervals and submit it according to your validated protocol.",
  "Examine the fimbria thoroughly in risk-reducing specimens even if the gross is normal; STIC is microscopic.",
  "In extrauterine HGSC, examine the tubes extensively to find STIC or occult invasive tubal HGSC.",
  "For an atypical focus, cut deeper levels and do p53 and Ki-67 on the atypical epithelium only."
];

export const siteRule: string[] = [
  "If the tube has STIC and/or HGSC in multiorgan extrauterine HGSC, assign the primary to the fallopian tube, regardless of the relative tumor size in tube, ovary or peritoneum.",
  "Consider mimics: secondary involvement by endometrial serous or endometrioid carcinoma, primary endocervical adenocarcinoma, non-gynecologic cancer. Molecular comparison can clarify clonal relationships in difficult cases."
];

export const workflow: string[][] = [
  [
    "Gross.",
    "Record laterality, size, surface involvement, capsule, cystic versus solid parts, papillae, mural nodules, necrosis. Bilateral or small mucinous tumors raise concern for metastasis."
  ],
  [
    "Sample well.",
    "Sample large mucinous tumors, solid areas, mural nodules, papillary areas, thick walls, the surface, and every interface between benign and suspicious areas. Clear cell adenofibroma/borderline tumor needs extensive sampling. Tubes: SEE-FIM."
  ],
  [
    "Histotype.",
    "Pattern and cell type first: serous, mucinous, endometrioid, clear cell, seromucinous, Brenner, or a rare type."
  ],
  [
    "Invasion.",
    "Serous: non-invasive implant versus destructive LGSC. Mucinous: expansile or infiltrative pattern, each ≥ 5 mm. Endometrioid: crowded glands versus confluent or destructive growth. Tube: STIC versus invasive HGSC."
  ],
  [
    "IHC by differential.",
    "PAX8/WT1/ER/p53 for serous; CK7/SATB2/CDX2 for mucinous; PAX8/ER/PR/β-catenin/MMR for endometrioid; napsin A/HNF1β for clear cell; GATA3/TTF1/CD10 for mesonephric-like; p63/GATA3 for Brenner. Use panels, not single stains."
  ],
  [
    "Exclude another primary.",
    "Mucinous: appendix and GI tract. HGSC: fallopian tubes (STIC/invasive tubal carcinoma). Endometrioid: endometrium; apply current criteria for synchronous tumors."
  ]
];

export const checklist: string[] = [
  "State the histotype, tier (benign/borderline/malignant) and, where applicable, grade.",
  "Describe invasion: pattern and extent (mucinous), implants (SBT), surface or capsule involvement, laterality.",
  "For mixed carcinoma, list each component and its percentage.",
  "STIC: location (fimbria), p53 result, and Ki-67 when informative. Invasive tubal HGSC: tubal wall invasion and relation to ovary and peritoneum.",
  "Multiorgan HGSC: state why the tube was assigned as primary when STIC/HGSC is present.",
  "Endometrioid carcinoma: relation to endometriosis, evaluation of the endometrium, MMR/p53/POLE status.",
  "Record SEE-FIM processing and any sampling limits. Do not use “microinvasion” for SBT stromal foci."
];

export const pearls: string[] = [
  "Borderline ≠ cancer: no destructive stromal invasion.",
  "The most important prognostic step in SBT is separating non-invasive implants from destructive invasive implants (LGSC).",
  "Mucinous tumors: bilateral or small = metastasis until proven otherwise; mucin extravasation is not invasion.",
  "HGSC: mutation-type p53 plus WT1. If the tube has STIC/HGSC, call it tubal.",
  "p53 signature alone is not STIC; do p53/Ki-67 only on atypical foci.",
  "Clear cell cytoplasm alone is not enough; require the architecture and napsin A/HNF1β.",
  "MMR IHC is useful for diagnosis and Lynch screening in endometrioid and clear cell carcinoma.",
  "A benign or borderline Brenner component anchors malignant Brenner tumor; otherwise think HGSC or endometrioid carcinoma."
];

export const sources = "WHO Classification of Tumours, Female Genital Tumours (chapters on epithelial tumours of the ovary and of the fallopian tube), working text provided by the page owner. Lecture material and images: Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (updated 12/06/2016); each figure carries its own source line, and lecture-only content is marked “(lecture).” Where the supplied WHO text did not cover a tier (mucinous borderline tumor, benign Brenner tumor), the criteria come from the previous page and are marked in the card.";
