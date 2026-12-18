export type OrganId = "germ" | "scst" | "adnexa" | "ref";

export type Entity = {
  id: string;
  organ: OrganId;
  name: string;
  group: string;
  tag: string;
  site: string;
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

export type Organ = { id: OrganId; n: number; label: string; sub: string; hasEntities: boolean };

export const groups = [
 "Germ cell precursor",
 "Mixed germ cell / sex cord-stromal",
 "GCNIS-derived germ cell tumor",
 "GCNIS-derived trophoblastic tumor",
 "Non–GCNIS-derived germ cell tumor",
 "Sex cord-stromal tumor",
 "Ovarian-type epithelial",
 "Rete testis / collecting ducts",
 "Paratesticular mesothelial",
 "Epididymal"
] as const;
export const organs: Organ[] = [
 {
  "id": "germ",
  "n": 1,
  "label": "Testis: Germ Cell Tumors",
  "sub": "GCNIS and precursors, GCNIS-derived tumors, trophoblastic tumors, and non–GCNIS-derived tumors",
  "hasEntities": true
 },
 {
  "id": "scst",
  "n": 2,
  "label": "Testis: Sex Cord-Stromal Tumors",
  "sub": "Leydig, Sertoli, granulosa, fibroma-thecoma, mixed, signet ring, myoid, and NOS tumors",
  "hasEntities": true
 },
 {
  "id": "adnexa",
  "n": 3,
  "label": "Testicular Adnexa Tumors",
  "sub": "Ovarian-type epithelial, rete testis, paratesticular mesothelial, and epididymal tumors",
  "hasEntities": true
 },
 {
  "id": "ref",
  "n": 4,
  "label": "Reference: Matrices, Staging & Reporting",
  "sub": "WHO5 changes, histology and IHC matrices, molecular findings, staging, management, and reporting",
  "hasEntities": false
 }
];
export const overview: string[] = [
 "Scope: WHO 5th edition tumors of the testis (germ cell and sex cord-stromal) and testicular adnexa (rete testis, paratestis, tunica vaginalis, and epididymis), followed by reference matrices, staging, and reporting panels.",
 "Classify germ cell tumors by pathogenesis (GCNIS-derived versus non–GCNIS-derived) and lineage; classify sex cord-stromal tumors by recognizable differentiation.",
 "Integrate age, GCNIS, chromosome 12p gain, serum AFP/hCG/LDH, morphology, and targeted IHC; avoid indiscriminate panels.",
 "Mixed seminoma plus nonseminomatous elements is managed as nonseminoma; report every component and its percentage.",
 "Sex cord-stromal tumors: metastasis is the only definitive criterion of malignancy; record size, necrosis, atypia, vascular invasion, infiltrative margins, and mitoses per mm².",
 "Adnexal tumors: establish the epicenter, lineage, and invasion; exclude metastasis and direct extension before calling a primary adnexal carcinoma.",
 "Open an entity card for clinical features, gross, diagnostic criteria, histology, IHC, molecular findings, prognosis and staging, differential diagnosis, and pitfalls."
];
export const glance: Record<OrganId, string[]> = {
 "germ": [
  "GCNIS is the precursor of most postpubertal tumors; 12p gain is present in invasive tumors but not in GCNIS.",
  "Seminoma: OCT3/4, SALL4, SOX17, KIT, D2-40 positive; CD30 negative. Any elevated AFP argues against pure seminoma.",
  "Embryonal carcinoma: CD30 and SOX2 positive; a high percentage and lymphovascular invasion predict stage I relapse.",
  "Spermatocytic tumor and prepubertal-type tumors are not GCNIS-derived; prepubertal-type teratoma is benign."
 ],
 "scst": [
  "Leydig tumors are about 75% of sex cord-stromal tumors; bilateral Leydig-like lesions need congenital adrenal hyperplasia excluded.",
  "Malignancy is proven only by metastasis; two or more risk features predict aggressive behavior.",
  "New WHO5 entities: signet ring stromal tumor and myoid gonadal stromal tumor; sertoliform cystadenoma is now a Sertoli cell tumor."
 ],
 "adnexa": [
  "Adenomatoid tumor is the commonest adnexal tumor (benign).",
  "Serous and mucinous tumors resemble ovarian counterparts; PAX8, ER, PR support Müllerian lineage.",
  "BAP1, MTAP, and CDKN2A help separate mesothelioma from papillary mesothelial tumor.",
  "Bilateral epididymal papillary cystadenoma suggests VHL syndrome."
 ],
 "ref": [
  "WHO5 changes, classification, histology and IHC matrices, molecular findings, staging, management, epidemiology, and reporting checklists."
 ]
};
export const rulesHeader = [
 "Finding",
 "Think of / do",
 "Why it matters"
];
export const rules: string[][] = [
 [
  "Uniform clear cells in lobules with lymphocytes; OCT3/4+, KIT+, CD30−",
  "Seminoma",
  "Elevated AFP means a nonseminomatous component until proven otherwise."
 ],
 [
  "Pleomorphic epithelial cells; CD30+, SOX2+",
  "Embryonal carcinoma",
  "Quantify the percentage; it predicts metastasis."
 ],
 [
  "Cytotrophoblast, syncytiotrophoblast, and hemorrhage",
  "Choriocarcinoma",
  "Early hematogenous spread; hCG > 50,000 IU/L is adverse."
 ],
 [
  "Teratoma in a postpubertal man",
  "Postpubertal-type teratoma (malignant potential)",
  "Sample for GCNIS and somatic-type malignancy."
 ],
 [
  "Older man, three cell sizes, no GCNIS",
  "Spermatocytic tumor",
  "Excellent prognosis unless sarcomatous transformation."
 ],
 [
  "Infant or child with a testicular mass and elevated AFP",
  "Prepubertal-type yolk sac tumor",
  "Not GCNIS-derived; excellent prognosis."
 ],
 [
  "Bilateral Leydig-like tumors in a child or young man",
  "Exclude congenital adrenal hyperplasia",
  "Medical therapy rather than orchiectomy."
 ],
 [
  "Sex cord-stromal tumor with two or more risk features",
  "Possible aggressive behavior",
  "Document and discuss RPLND."
 ],
 [
  "Bilateral epididymal papillary cystadenomas",
  "VHL syndrome",
  "Communicate with clinician and genetics."
 ],
 [
  "Cystic or papillary tumor resembling ovarian serous or mucinous tumor",
  "Ovarian-type adnexal tumor; look at stromal invasion",
  "Sample the interface extensively."
 ],
 [
  "Hydrocele with papillary tunica vaginalis nodules",
  "WDPMT versus mesothelioma",
  "Use BAP1, MTAP, and CDKN2A."
 ]
];
export const termsHead = [
 "Topic",
 "WHO 5th edition"
];
export const termsRows: string[][] = [
 [
  "Preneoplastic lesion",
  "Germ cell neoplasia in situ (GCNIS) replaces carcinoma in situ, intratubular germ cell neoplasia unclassified, and testicular intraepithelial neoplasia."
 ],
 [
  "Pathogenetic classification",
  "GCNIS-derived tumors (most postpubertal tumors) versus non–GCNIS-derived tumors (prepubertal-type teratoma and yolk sac tumor, spermatocytic tumor, prepubertal-type neuroendocrine tumor)."
 ],
 [
  "PNET",
  "Replaced by 'embryonic-type neuroectodermal tumor' (and 'embryonic-type neuroectoderm' in teratoma); it is more like CNS embryonal tumors than Ewing sarcoma."
 ],
 [
  "Carcinoid",
  "'Testicular neuroendocrine tumor'; most arise from prepubertal-type teratoma, so prepubertal-type NET is a non–GCNIS-derived entity. GCNIS-associated NET is still classified as teratoma with somatic-type malignancy."
 ],
 [
  "New sex cord-stromal entities",
  "Signet ring stromal tumor and myoid gonadal stromal tumor."
 ],
 [
  "Sertoliform cystadenoma",
  "Moved from adnexal tumors to Sertoli cell tumors (it occupies rete testis channels but is indistinguishable from Sertoli cell tumor)."
 ],
 [
  "Mixed versus undifferentiated SCST",
  "Split into 'mixed sex cord-stromal tumor' (recognizable Sertoli, Leydig, or granulosa components) and 'sex cord-stromal tumor, NOS'."
 ],
 [
  "Mitotic counts",
  "Expressed per mm², not per HPF, for sex cord-stromal tumors."
 ],
 [
  "Intratubular large cell hyalinizing Sertoli cell tumor",
  "Listed only in the genetic tumor syndromes chapter (Peutz-Jeghers syndrome); large cell calcifying Sertoli cell tumor appears in both."
 ],
 [
  "Paratesticular soft tissue tumors",
  "Handled in the mesenchymal tumors chapter, not in the adnexa chapter."
 ],
 [
  "Mixed germ cell / sex cord tumors",
  "Gonadoblastoma variants recognized; nongonadoblastoma mixed tumors are probably collision tumors and are not yet formally classified."
 ]
];
export const classPoints: string[] = [
 "More than 90% of testicular tumors are germ cell tumors; about 50% of germ cell tumors are seminomas, and most of the rest are pure nonseminomatous types or mixed germ cell tumors (NSGCT).",
 "GCNIS-derived: seminoma and most postpubertal NSGCT; invasive tumors show 12p gain (usually i(12p)), which GCNIS itself lacks.",
 "Non–GCNIS-derived: prepubertal-type teratoma, prepubertal-type yolk sac tumor, mixed prepubertal-type teratoma and yolk sac tumor, prepubertal-type neuroendocrine tumor, and spermatocytic tumor.",
 "Any seminoma mixed with a nonseminomatous component is classified and managed as NSGCT; report each component and its percentage.",
 "Postpubertal-type teratoma has malignant potential even when all sampled tissue is mature."
];
export const germHistology: string[][] = [
 [
  "GCNIS",
  "Single layer of atypical gonocyte-like cells in the spermatogonial niche; string-of-beads pattern."
 ],
 [
  "Gonadoblastoma",
  "Nests of germ cells admixed with sex cord cells, often with hyaline material and calcification."
 ],
 [
  "Seminoma",
  "Uniform clear cells in nests/lobules with fibrous septa and lymphocytes."
 ],
 [
  "Embryonal carcinoma",
  "Pleomorphic primitive epithelial cells; solid, glandular, papillary, or alveolar growth."
 ],
 [
  "Postpubertal yolk sac tumor",
  "Reticular/microcystic and variable patterns; Schiller-Duval bodies and hyaline globules may occur."
 ],
 [
  "Choriocarcinoma",
  "Biphasic cytotrophoblast and syncytiotrophoblast with hemorrhage and necrosis."
 ],
 [
  "Placental site trophoblastic tumor",
  "Intermediate trophoblast-like cells in infiltrative cords/sheets."
 ],
 [
  "Epithelioid trophoblastic tumor",
  "Nodular epithelioid trophoblastic cells with hyaline-like material."
 ],
 [
  "Cystic trophoblastic tumor",
  "Cystic spaces lined by trophoblastic cells."
 ],
 [
  "Postpubertal teratoma",
  "Mature and/or immature somatic tissues from multiple germ layers; search for somatic-type malignancy."
 ],
 [
  "Teratoma with somatic-type malignancy",
  "Teratoma with a distinct carcinoma, sarcoma, or embryonic-type neuroectodermal malignant component."
 ],
 [
  "Mixed germ cell tumor",
  "Two or more distinct germ cell tumor components; quantify each component."
 ],
 [
  "Regressed germ cell tumor",
  "Hyalinized scar, tubular atrophy, hemosiderin, calcification, and/or residual GCNIS."
 ],
 [
  "Spermatocytic tumor",
  "Three cell populations of different sizes; diffuse growth, usually without lymphocyte-rich septa."
 ],
 [
  "Prepubertal teratoma",
  "Mature and/or immature organoid tissues in a young child; no GCNIS."
 ],
 [
  "Prepubertal yolk sac tumor",
  "Yolk sac tumor patterns in a child; no GCNIS."
 ],
 [
  "Prepubertal-type testicular NET",
  "Organoid nests, trabeculae, or ribbons; often associated with prepubertal teratoma."
 ],
 [
  "Mixed prepubertal teratoma/YST",
  "Distinct teratoma and yolk sac tumor components in a prepubertal patient."
 ]
];
export const germIhc: string[][] = [
 [
  "GCNIS",
  "OCT3/4+, SALL4+, PLAP+, SOX17+, AP-2γ+, KIT+; variable intensity."
 ],
 [
  "Gonadoblastoma",
  "Germ cells: OCT3/4+/SALL4+; sex cord cells: inhibin+/calretinin+/SF1+."
 ],
 [
  "Seminoma",
  "OCT3/4+, SALL4+, SOX17+, PLAP+, KIT+, D2-40+; CD30−, SOX2−."
 ],
 [
  "Embryonal carcinoma",
  "OCT3/4+, SALL4+, SOX2+, CD30+, cytokeratin+; SOX17−, KIT usually−."
 ],
 [
  "Postpubertal yolk sac tumor",
  "SALL4+, glypican-3+, AFP often focal+, cytokeratin+; OCT3/4−."
 ],
 [
  "Choriocarcinoma",
  "β-hCG highlights syncytiotrophoblasts; cytokeratin and GATA3 may be positive."
 ],
 [
  "Placental site trophoblastic tumor",
  "Cytokeratin+, GATA3+, hPL may be+, β-hCG variable."
 ],
 [
  "Epithelioid trophoblastic tumor",
  "Cytokeratin+, GATA3+, p63 often+; β-hCG usually limited/focal."
 ],
 [
  "Cystic trophoblastic tumor",
  "Cytokeratin+; β-hCG highlights syncytiotrophoblastic differentiation."
 ],
 [
  "Teratoma / somatic-type malignancy",
  "No single profile; use lineage-directed markers for each differentiated or malignant component."
 ],
 [
  "Mixed germ cell tumor",
  "Component-directed: seminoma OCT3/4/SOX17; embryonal carcinoma OCT3/4/SOX2/CD30; YST glypican-3/AFP."
 ],
 [
  "Regressed germ cell tumor",
  "OCT3/4/PLAP may identify residual GCNIS; no IHC proves regression by itself."
 ],
 [
  "Spermatocytic tumor",
  "SALL4+, OCT2+; OCT3/4−, PLAP−, KIT−, SOX17−."
 ],
 [
  "Prepubertal teratoma",
  "Component-directed; no single defining IHC profile."
 ],
 [
  "Prepubertal yolk sac tumor",
  "SALL4+, glypican-3+, AFP variable/focal+; OCT3/4−."
 ],
 [
  "Prepubertal-type NET",
  "Synaptophysin+, chromogranin+, INSM1+; cytokeratin usually+."
 ],
 [
  "Mixed prepubertal teratoma/YST",
  "Yolk sac component: SALL4+, glypican-3+, AFP variable; teratoma component is lineage-directed."
 ]
];
export const scstHistology: string[][] = [
 [
  "Leydig cell tumor",
  "Sheets/nests of polygonal steroidogenic cells; eosinophilic or granular cytoplasm; Reinke crystals may occur."
 ],
 [
  "Sertoli cell tumor",
  "Tubules, cords, trabeculae, or nests of Sertoli-type cells; reticulin often surrounds cell groups."
 ],
 [
  "Large cell calcifying Sertoli cell tumor",
  "Large eosinophilic Sertoli cells with prominent intratumoral calcification; may be multifocal/bilateral."
 ],
 [
  "Adult granulosa cell tumor",
  "Microfollicular, trabecular, insular, or diffuse growth; grooved nuclei and Call-Exner bodies may occur."
 ],
 [
  "Juvenile granulosa cell tumor",
  "Irregular, variably sized macrofollicles; round nuclei without prominent grooves."
 ],
 [
  "Fibroma-thecoma group",
  "Bland spindle-cell fibroma or lipid-rich thecomatous cells; reticulin may surround individual cells."
 ],
 [
  "Mixed sex cord-stromal tumor",
  "Two or more recognizable Sertoli, Leydig, or granulosa cell components."
 ],
 [
  "Signet ring stromal tumor",
  "Signet-ring-like vacuolated cells in nests/trabeculae, loose edematous stroma, and fibrous capsule; mucin negative."
 ],
 [
  "Myoid gonadal stromal tumor",
  "Pure spindle-cell tumor in short fascicles; may surround residual seminiferous tubules."
 ],
 [
  "Sex cord-stromal tumor, NOS",
  "Undifferentiated epithelioid, ovoid, or spindle cells in nests, sheets, or fascicles; reticulin surrounds aggregates."
 ]
];
export const scstIhc: string[][] = [
 [
  "Leydig cell tumor",
  "SF1+, inhibin+, calretinin+, Melan-A+; steroidogenic enzymes may support differentiation."
 ],
 [
  "Sertoli cell tumor",
  "SF1+, inhibin+, calretinin+, WT1+; cytokeratin variable; germ cell markers usually−."
 ],
 [
  "Large cell calcifying Sertoli cell tumor",
  "SF1+, inhibin+, calretinin+; other markers variable."
 ],
 [
  "Adult granulosa cell tumor",
  "Inhibin+, calretinin+, SF1+, FOXL2+; cytokeratin variable."
 ],
 [
  "Juvenile granulosa cell tumor",
  "Inhibin+, calretinin+, SF1+; cytokeratin variable."
 ],
 [
  "Fibroma-thecoma group",
  "SF1 and inhibin may support sex cord-stromal differentiation; SMA/desmin variable."
 ],
 [
  "Mixed sex cord-stromal tumor",
  "Use SF1, inhibin, calretinin and component-directed markers; no single profile."
 ],
 [
  "Signet ring stromal tumor",
  "Vimentin+, nuclear β-catenin+, cyclin D1+, S100+, CD10+, synaptophysin+; inhibin−, calretinin−, cytokeratin−, EMA−."
 ],
 [
  "Myoid gonadal stromal tumor",
  "Actin+, S100+, FOXL2+, SF1+, vimentin+, desmin+; inhibin focal; SOX9−."
 ],
 [
  "Sex cord-stromal tumor, NOS",
  "SF1, desmin, vimentin, actin, S100, CD99, FOXL2, inhibin, and calretinin may be positive; keratins generally negative."
 ]
];
export const molHead = [
 "Tumor",
 "Molecular finding"
];
export const molRows: string[][] = [
 [
  "GCNIS-derived invasive germ cell tumors",
  "Gain of chromosome 12p, commonly i(12p); generally absent in GCNIS itself."
 ],
 [
  "Seminoma",
  "KIT, KRAS, NRAS, and PIK3CA mutations occur in subsets; no single mutation is diagnostic."
 ],
 [
  "Spermatocytic tumor",
  "FGFR3 and HRAS mutations reported; 12p gain is typically absent."
 ],
 [
  "Signet ring stromal tumor",
  "CTNNB1 mutations."
 ],
 [
  "Sertoli cell tumor",
  "CTNNB1 mutations and nuclear β-catenin."
 ],
 [
  "Large cell calcifying Sertoli cell tumor",
  "Consider germline PRKAR1A or STK11 testing when Carney complex or Peutz-Jeghers syndrome is suspected."
 ],
 [
  "Teratoma with somatic-type malignancy",
  "12p gain in the malignant component supports germ cell origin."
 ],
 [
  "Papillary cystadenoma of the epididymis",
  "VHL alteration in VHL-associated (often bilateral) cases."
 ],
 [
  "Mesothelioma of the tunica vaginalis",
  "BAP1 or MTAP loss and CDKN2A deletion support malignancy."
 ]
];
export const stagingPoints: string[] = [
 "AJCC 8th edition: seminoma pT1 is divided into pT1a and pT1b at 30 mm; invasion of hilar soft tissue or epididymis is pT2 (previously pT1); discontinuous spermatic cord involvement (usually lymphovascular) is pM1 (previously pT3).",
 "UICC has continued with the 7th edition criteria, citing largely retrospective evidence; ICCR uses the AJCC system; NCCN uses low-risk versus high-risk stage I seminoma without definitive size criteria.",
 "Document: tunica albuginea, rete testis (stromal invasion), epididymis, hilar soft tissue, spermatic cord, lymphovascular invasion, and margins.",
 "GCNIS, gonadoblastoma, and intratubular forms are pTis. Prepubertal-type teratoma is benign and not staged; children use the COG system (MaGIC risk stratification applies).",
 "There is no AJCC staging system for most adnexal tumors, including mesothelioma of the tunica vaginalis."
];
export const mgmtPoints: string[] = [
 "Clinical stage I: no metastasis; stage II: subdiaphragmatic nodal metastasis; stage III: supradiaphragmatic or systemic metastasis.",
 "Post-orchiectomy AFP, hCG, and LDH define the S category; pre-orchiectomy values are not used for staging but may prompt additional sampling when discordant with histology.",
 "Elevated AFP indicates a yolk sac component and elevated hCG a trophoblastic component; LDH has many false positives.",
 "Mixed seminomatous and nonseminomatous tumors are managed as nonseminoma.",
 "Stage I seminoma: surveillance, carboplatin (relapse risk reduced by about 60%; number needed to treat 15–20), or (less often now) radiotherapy.",
 "Stage I NSGCT: surveillance, RPLND, or one cycle of BEP, particularly with risk factors (embryonal carcinoma-predominant, lymphovascular invasion).",
 "Stage II/III: platinum-based chemotherapy by IGCCCG category (good, intermediate, poor); no pure seminoma is poor prognosis.",
 "Teratoma in the primary tumor predicts residual teratoma after chemotherapy; choriocarcinoma is associated with non-nodal metastasis.",
 "Right-sided tumors usually spread first to interaortocaval nodes; left-sided tumors to para-aortic and preaortic nodes."
];
export const scstPoints: string[] = [
 "Most are indolent; metastasis (usually retroperitoneal nodes) can occur even in bland tumors and is the only definitive criterion of malignancy.",
 "Risk features: size, necrosis, nuclear atypia, angiolymphatic invasion, infiltrative margins, and mitotic count (per mm²).",
 "Management is debated: orchiectomy alone without risk features; observation with at most one risk feature; early RPLND is favored by many with two or more risk features or clinical stage IIa disease.",
 "Bilateral (5–10%) Leydig-like tumors require biochemical evaluation for congenital adrenal hyperplasia (adrenogenital syndrome) before orchiectomy is considered.",
 "Consider Carney complex (PRKAR1A) or Peutz-Jeghers syndrome (STK11) when large cell calcifying Sertoli cell tumor is multifocal or bilateral."
];
export const epiPoints: string[] = [
 "About 75,000 new testicular cancer cases and 9,300 deaths worldwide in 2020; age-standardized incidence 1.8 per 100,000.",
 "Highest incidence in western Europe (9.3), northern Europe (7.5), and Australia/New Zealand (7.0) per 100,000; higher in White populations and Māori New Zealanders.",
 "Mostly men aged 15–45 years; median 37 years for seminoma and 30 years for NSGCT.",
 "Reported associations: Marfan syndrome, Down syndrome, dysplastic nevus syndrome, and higher socioeconomic groups.",
 "Sex cord-stromal tumors are ≤ 5% of testicular tumors; about 75% of these are Leydig cell tumors, and Sertoli cell tumors are next.",
 "Adnexal tumors: adenomatoid tumor is the most common (one third of all adnexal tumors); most adnexal tumors are indolent, but about 23% (mesothelioma and carcinomas) may be aggressive."
];
export const pathoPoints: string[] = [
 "GCNIS reflects transformed gonocytes (KITLG/KIT pathway activation; NANOG and OCT4 overexpression).",
 "Invasive tumors: 12p gain (isochromosome 12p in 87% of 131 TCGA tumors); low mutation burden (0.5/Mb); aneuploidy with whole-genome duplication.",
 "Seminomas: KIT, KRAS, NRAS, and PIK3CA mutations are more frequent; high KIT expression; low global DNA methylation.",
 "NSGCT: epigenetic silencing of BRCA1, MGMT, RASSF1, and RAD51C; embryonal carcinoma shows non-CpG methylation.",
 "microRNA: miR-371a-3p is high in seminoma, embryonal carcinoma, and mixed NSGCT (low in teratoma); miR-375 is high in teratoma and yolk sac tumor. Not yet in routine clinical use.",
 "Low TP53 mutation frequency; p53 pathway alterations are associated with cisplatin resistance.",
 "Primary-metastasis discordance of somatic mutations is high (68%)."
];
export const adnApproach: string[] = [
 "Establish the epicenter: rete testis/hilum, epididymis, tunica vaginalis, testis, or paratesticular soft tissue.",
 "Identify the lineage: Müllerian-type epithelial, intestinal-type mucinous, mesothelial, urothelial-type, or other.",
 "Assess architecture: cystic, papillary, tubular, cribriform, solid, or biphasic; evaluate the stromal interface.",
 "Determine behavior: destructive stromal invasion, desmoplasia, necrosis, mitoses, and lymphovascular invasion.",
 "Exclude secondary disease: prostate, lung, melanoma, large intestine, and kidney are the commonest primaries metastasizing to this region."
];
export const adnMeta: string[] = [
 "Features favoring metastasis to the rete testis or epididymis: bilaterality, lymphovascular invasion, and interstitial growth (between rather than arising from rete epithelium).",
 "Most metastases occur in advanced cancer, but an adnexal tumor may be the presenting sign of the primary.",
 "Primary adnexal carcinomas are rare; exclude metastasis and direct extension first.",
 "Sertoliform cystadenoma is now a Sertoli cell tumor, not a rete adenoma."
];
export const adnDistHead = [
 "Distinction",
 "Morphology",
 "Ancillary clues"
];
export const adnDist: string[][] = [
 [
  "Serous borderline tumor vs mesothelial proliferation",
  "Hierarchical papillae with stratified serous epithelium vs bland mesothelial papillae or reactive change.",
  "PAX8/ER/PR support serous lineage; calretinin/D2-40 support mesothelial lineage."
 ],
 [
  "Mucinous benign/borderline vs carcinoma",
  "No atypia in cystadenoma; atypical complex noninvasive epithelium in borderline tumor; destructive invasion in carcinoma.",
  "CK20, CDX2, and MUC2 support intestinal differentiation but do not distinguish primary from metastatic disease."
 ],
 [
  "Rete adenoma vs rete adenocarcinoma",
  "Bland noninfiltrative rete-centered proliferation vs atypical infiltrative carcinoma with desmoplasia and necrosis.",
  "Transition from normal rete epithelium helps; no specific rete marker."
 ],
 [
  "WD papillary mesothelial tumor vs mesothelioma",
  "Bland single-layer papillae without invasion vs invasive atypical mesothelial neoplasm.",
  "BAP1 retention and no CDKN2A deletion favor WDPMT; BAP1/MTAP loss or CDKN2A deletion favors mesothelioma."
 ],
 [
  "Epididymal papillary cystadenoma vs cystadenoma",
  "Clear cuboidal cells and papillary fibrovascular cores vs tall eosinophilic columnar lining.",
  "Bilateral papillary cystadenomas should prompt consideration of VHL syndrome; CAIX (cup-like), PAX8/CK7 positive."
 ]
];
export const adnAnc: string[] = [
 "Müllerian-type tumors: PAX8, ER, and PR support Müllerian differentiation; calretinin and D2-40 help assess mesothelial lineage.",
 "Mucinous tumors: CK20, CDX2, and MUC2 identify intestinal differentiation but cannot separate primary from metastasis; search for teratoma and background GCNIS (consider 12p testing).",
 "Mesothelial lesions: calretinin, WT1, and D2-40 support mesothelial lineage; BAP1, MTAP IHC and CDKN2A FISH help separate mesothelioma from benign or borderline proliferations.",
 "Epididymal papillary cystadenoma: CAIX (cup-like basolateral), PAX8, and CK7; bilateral lesions raise VHL syndrome."
];
export const germReport: string[] = [
 "Laterality, size, focality, tunica albuginea, rete testis, epididymis, hilar soft tissue, spermatic cord, and lymphovascular invasion.",
 "Sample heterogeneous, hemorrhagic, necrotic, cystic, and solid areas to find minor components and somatic-type malignancy.",
 "Report each germ cell tumor component and its percentage; identify any seminoma/nonseminoma mixture; note GCNIS in adjacent parenchyma.",
 "Correlate post-orchiectomy AFP, β-hCG, and LDH with histology; elevated AFP is incompatible with pure seminoma.",
 "Report pT category and, when applicable, pM1 for discontinuous cord involvement."
];
export const scstReport: string[] = [
 "Document size, necrosis, mitoses per mm², atypia, vascular invasion, and infiltrative margins.",
 "For bilateral Leydig-like lesions, recommend clinical and biochemical correlation (congenital adrenal hyperplasia)."
];
export const adnReport: string[] = [
 "Document the precise anatomic epicenter (rete testis/hilum, epididymis, tunica vaginalis, testicular parenchyma, or paratesticular soft tissue).",
 "Sample the entire lining of cystic lesions (papillary excrescences, mural nodules, thickened or solid areas).",
 "For suspected carcinoma, sample the tumor-stroma interface extensively; submit the interface with testis and rete to show origin and transition from native epithelium.",
 "For tunica vaginalis lesions, document papillary versus solid growth, invasion into testis or soft tissue, lymphovascular invasion, and sarcomatoid change.",
 "Communicate the possible VHL association for bilateral epididymal papillary cystadenomas.",
 "State tumor type, behavior, epicenter, invasion status, and relevant ancillary results."
];
export const entities: Entity[] = [
 {
  "id": "gcnis",
  "organ": "germ",
  "name": "Germ cell neoplasia in situ (GCNIS)",
  "group": "Germ cell precursor",
  "tag": "Preinvasive",
  "site": "Seminiferous tubules of the postpubertal testis",
  "clinical": [
   "Usually asymptomatic; may be detected during infertility workup or in the background testicular parenchyma adjacent to an invasive germ cell tumor.",
   "May be bilateral in a small minority of cases.",
   "Precursor of most testicular germ cell tumors (about 90% of GCNIS cases reportedly progress to an invasive germ cell tumor within 7 years; the interval may reach 15–20 years)."
  ],
  "gross": [
   "Not identifiable grossly."
  ],
  "criteria": [
   "Atypical gonocyte-like cells occupy the spermatogonial niche along the seminiferous tubular basement membrane.",
   "Cells show clear cytoplasm, enlarged angulated nuclei, coarse chromatin, and prominent nucleoli.",
   "A reliable diagnosis requires immunohistochemistry in the appropriate clinical setting."
  ],
  "histology": [
   "Neoplastic cells line the tubules in a characteristic single-layer, string-of-beads arrangement.",
   "Affected tubules may show multilayering, luminal floating cells, or pagetoid spread into adjacent tubules and rete testis."
  ],
  "ihc": [
   "OCT3/4, SALL4, PLAP, SOX17, AP-2γ, and KIT are useful positive markers; expression may be heterogeneous.",
   "OCT3/4 and SOX17 support GCNIS over normal or maturing germ cells."
  ],
  "molecular": [
   "GCNIS is typically hypomethylated and shares an embryonic germ-cell-like molecular profile.",
   "Gain of chromosome 12p is characteristic of invasive germ cell tumors and is generally absent in GCNIS."
  ],
  "reporting": [
   "Staged pTis by definition.",
   "Progression risk is high; correlate with clinical management (surveillance, treatment, or contralateral biopsy policy)."
  ],
  "differential": [
   [
    "Normal/delayed-maturation gonocytes",
    "Interpret age and developmental context; immature gonocytes may retain embryonic markers in prepubertal testes."
   ],
   [
    "Arrested spermatogonia",
    "Usually lack the full GCNIS immunophenotype and cytologic atypia."
   ],
   [
    "Intratubular seminoma",
    "Shows more extensive intratubular growth; correlate with adjacent invasive tumor and immunophenotype."
   ]
  ],
  "pitfalls": [
   "GCNIS can be patchy; a negative small biopsy does not exclude a focal lesion.",
   "Pagetoid rete testis involvement remains in situ and should not be mistaken for invasive tumor."
  ]
 },
 {
  "id": "itgcn",
  "organ": "germ",
  "name": "Intratubular germ cell neoplasia, specific forms",
  "group": "Germ cell precursor",
  "tag": "In situ; usually accompanies invasive tumor",
  "site": "Seminiferous tubules adjacent to invasive germ cell tumors",
  "clinical": [
   "Intratubular forms other than GCNIS: intratubular seminoma, embryonal carcinoma, trophoblast, yolk sac tumor, and teratoma.",
   "Usually adjacent to an invasive adult germ cell tumor; exceptionally seen alone.",
   "No specific clinical features."
  ],
  "gross": [
   "Not relevant; never seen in pure form."
  ],
  "criteria": [
   "Essential: intratubular germ cell elements with the appropriate histologic pattern.",
   "Desirable: IHC confirmation with the appropriate markers."
  ],
  "histology": [
   "Intratubular seminoma: GCNIS cells fill and expand tubules, displacing Sertoli cells; lymphocytes inside and around tubules; found in about 30% of seminomas and 15% of nonseminomatous tumors.",
   "Intratubular embryonal carcinoma: pleomorphic cells with central necrosis and calcification; about 15% of nonseminomatous tumors, mostly with small tumors.",
   "Intratubular trophoblast: syncytiotrophoblastic cells in tubules, mainly with seminoma (about 15% of germ cell tumors).",
   "Intratubular yolk sac tumor and teratoma are extremely rare."
  ],
  "ihc": [
   "Intratubular seminoma: OCT4, PLAP, and KIT positive like invasive seminoma.",
   "Intratubular embryonal carcinoma: CD30 positive; immature Sertoli cells can be falsely CD30+ and are OCT4+ but KIT negative."
  ],
  "molecular": [
   "Unknown whether it is an intermediate step between GCNIS and invasive tumor or only spread down preexisting tubules."
  ],
  "reporting": [
   "Staged pTis by definition, but almost always accompanies invasive disease, which determines prognosis."
  ],
  "differential": [
   [
    "GCNIS",
    "Single-layer atypical gonocytes along the basement membrane; no expansion or filling of the tubule."
   ],
   [
    "Immature Sertoli cells",
    "OCT4+ and sometimes CD30+, but KIT negative and lacking the atypical cytology."
   ]
  ],
  "pitfalls": [
   "Do not equate intratubular growth with an invasive tumor; search the adjacent parenchyma for invasion."
  ]
 },
 {
  "id": "gonadoblastoma",
  "organ": "germ",
  "name": "Gonadoblastoma",
  "group": "Mixed germ cell / sex cord-stromal",
  "tag": "Potential for malignant germ cell tumor development",
  "site": "Dysgenetic gonad, including testis; often associated with disorders/differences of sex development",
  "clinical": [
   "Usually occurs in individuals with a dysgenetic gonad and a disorder/difference of sex development.",
   "May present as a gonadal mass; bilateral or multifocal disease can occur.",
   "Almost always associated with a disorder of sex development (DSD); up to 60% of dysgenetic gonads develop gonadoblastoma, and a subset occurs with a normal karyotype.",
   "Associated conditions include 46,XY pure gonadal dysgenesis, mixed gonadal dysgenesis, ovotesticular DSD, Turner syndrome (Y-containing), and androgen insensitivity syndrome.",
   "Bilateral in 30–40% of cases."
  ],
  "gross": [
   "Soft to firm; brown, yellow, or gray; up to 80 mm.",
   "Multifocal calcification is common.",
   "Progression to an invasive germ cell tumor appears as soft gray nodules."
  ],
  "criteria": [
   "Characteristic nests containing germ cells admixed with sex cord-stromal cells.",
   "Calcification is common and may be extensive.",
   "Assess for an associated invasive germ cell tumor, particularly dysgerminoma/seminoma."
  ],
  "histology": [
   "Nests of large germ cells are surrounded by smaller sex cord cells resembling Sertoli or granulosa cells.",
   "Hyaline basement-membrane-like material and calcification may be conspicuous."
  ],
  "ihc": [
   "Germ cells express OCT3/4, SALL4, and other germ cell markers.",
   "Sex cord cells express inhibin, calretinin, and SF1."
  ],
  "molecular": [
   "Often associated with Y-chromosome material, including TSPY, in the setting of gonadal dysgenesis.",
   "Molecular findings depend on the underlying disorder/difference of sex development."
  ],
  "reporting": [
   "An in situ malignancy: staged pTis.",
   "Gonadectomy is recommended in all cases; bilateral gonadectomy cures the tumor and prevents contralateral gonadoblastoma.",
   "If an invasive germ cell tumor (usually dysgerminoma-like seminoma) has developed, stage and prognosis follow that tumor."
  ],
  "differential": [
   [
    "Seminoma/dysgerminoma",
    "Usually lacks the characteristic intimate admixture of germ cells and sex cord cells in nests."
   ],
   [
    "Mixed germ cell tumor",
    "Contains distinct germ cell tumor components rather than the characteristic gonadoblastoma nests."
   ],
   [
    "Large cell calcifying Sertoli cell tumor",
    "Lacks the neoplastic germ cell component and gonadoblastoma-type architecture."
   ]
  ],
  "pitfalls": [
   "Search carefully for an invasive germ cell tumor component; its presence changes classification and clinical implications."
  ]
 },
 {
  "id": "seminoma",
  "organ": "germ",
  "name": "Seminoma",
  "group": "GCNIS-derived germ cell tumor",
  "tag": "Malignant",
  "site": "Testis; typically young to middle-aged adults",
  "clinical": [
   "Most common invasive testicular germ cell tumor; median age is in the late 30s.",
   "Usually presents as a painless testicular mass; serum AFP should not be elevated by pure seminoma.",
   "About 50% of testicular germ cell tumors; median age at diagnosis 37 years (30 years for nonseminomatous tumors).",
   "About 30% of pure seminomas have β-hCG elevation from syncytiotrophoblastic cells, rarely above 500 IU/L."
  ],
  "gross": [
   "Usually solid, lobulated to multinodular, homogeneous, cream to tan or pale yellow-pink, bulging on section; mean size about 50 mm.",
   "Almost half replace the parenchyma without rupturing the tunica.",
   "Hemorrhage and necrosis are uncommon and should prompt sampling for a nonseminomatous component."
  ],
  "criteria": [
   "Uniform large germ cells with clear-to-pale cytoplasm and distinct cell borders.",
   "Nests, sheets, or lobules separated by fibrous septa containing lymphocytes.",
   "GCNIS is usually present in adjacent testicular parenchyma.",
   "Syncytiotrophoblastic cells may be present and can account for a modest serum β-hCG elevation."
  ],
  "histology": [
   "Classic architecture is lobulated with fibrous septa and lymphocytic infiltrates.",
   "Tumor cells have round nuclei, prominent nucleoli, and glycogen-rich clear cytoplasm.",
   "Granulomatous reaction and scattered syncytiotrophoblastic giant cells may occur."
  ],
  "ihc": [
   "OCT3/4, SALL4, SOX17, PLAP, KIT, and D2-40 are typically positive.",
   "CD30 and SOX2 are generally negative, helping distinguish seminoma from embryonal carcinoma.",
   "β-hCG highlights syncytiotrophoblastic cells when present."
  ],
  "molecular": [
   "Gain of chromosome 12p, commonly i(12p), supports invasive GCNIS-derived germ cell tumor.",
   "KIT, KRAS, NRAS, and other pathway mutations occur in subsets; no single mutation is required for diagnosis."
  ],
  "reporting": [
   "At diagnosis about 80% are clinical stage I; about 18–20% relapse on surveillance; 15-year disease-specific survival is > 99% for stage I.",
   "Relapse predictors: larger tumor size, stromal rete testis invasion, epididymal involvement, and possibly vascular invasion.",
   "AJCC 8th edition: pT1 is split into pT1a/pT1b at 30 mm for seminoma; hilar soft tissue or epididymal invasion is pT2.",
   "Metastatic seminoma: IGCCCG good or intermediate prognosis only (never poor); 5-year disease-specific survival about 95% in the good-prognosis group.",
   "About 4% of pure testicular seminomas relapse as nonseminoma."
  ],
  "differential": [
   [
    "Embryonal carcinoma",
    "More pleomorphic cells, epithelial/glandular or papillary architecture, brisk mitoses; CD30 and SOX2 positive."
   ],
   [
    "Spermatocytic tumor",
    "Older patients, three distinct cell sizes, lack of GCNIS, and absence of typical seminoma immunophenotype."
   ],
   [
    "Lymphoma",
    "Discohesive cells in older men; leukocyte markers positive and germ cell markers negative."
   ],
   [
    "Yolk sac tumor",
    "Reticular/microcystic or other characteristic patterns; AFP and glypican-3 positive, OCT3/4 negative."
   ]
  ],
  "pitfalls": [
   "Any elevated serum AFP argues against a diagnosis of pure seminoma and should prompt additional sampling/review for a nonseminomatous component.",
   "A small syncytiotrophoblastic component does not convert seminoma into choriocarcinoma."
  ]
 },
 {
  "id": "embryonal",
  "organ": "germ",
  "name": "Embryonal carcinoma",
  "group": "GCNIS-derived germ cell tumor",
  "tag": "Malignant",
  "site": "Testis; commonly part of a mixed germ cell tumor",
  "clinical": [
   "Typically affects younger adults than seminoma.",
   "Often associated with elevated AFP or β-hCG only when other components are present.",
   "Usually part of a mixed germ cell tumor; pure forms are uncommon."
  ],
  "gross": [
   "Variegated: solid white to tan, with cysts, hemorrhage, or necrosis.",
   "May be small (< 10 mm) yet metastasize; widespread sampling is advised."
  ],
  "criteria": [
   "Primitive malignant epithelial cells with marked nuclear atypia and brisk mitotic activity.",
   "Solid, glandular, papillary, or alveolar architecture; necrosis and hemorrhage may occur.",
   "GCNIS is usually present."
  ],
  "histology": [
   "Cells are crowded with overlapping nuclei, prominent nucleoli, and scant basophilic cytoplasm.",
   "Glandular and papillary patterns may show central necrosis; solid areas may mimic lymphoma or seminoma."
  ],
  "ihc": [
   "OCT3/4, SALL4, SOX2, CD30, and cytokeratins are typically positive.",
   "SOX17 is generally negative, distinguishing it from seminoma and yolk sac tumor.",
   "CD117 is usually negative."
  ],
  "molecular": [
   "Gain of chromosome 12p is characteristic of invasive GCNIS-derived tumors.",
   "Recurrent mutations are uncommon; molecular testing is not routinely needed."
  ],
  "reporting": [
   "Percentage of embryonal carcinoma and lymphovascular invasion predict higher stage and progression in stage I disease; > 50% is often used clinically (cutoffs of 50–100% have been studied).",
   "Nonseminomatous tumors > 60 mm are associated with metastasis at presentation.",
   "Staged with AJCC/UICC TNM plus serum marker (S) category."
  ],
  "differential": [
   [
    "Seminoma",
    "More uniform cells with clear cytoplasm and lymphocyte-rich septa; CD30/SOX2 negative and SOX17 positive."
   ],
   [
    "Yolk sac tumor",
    "Usually OCT3/4 negative, often glypican-3 and AFP positive; broader architectural patterns."
   ],
   [
    "Diffuse large B-cell lymphoma",
    "CD45 and B-cell markers positive; germ cell markers negative."
   ]
  ],
  "pitfalls": [
   "Mixed tumors may contain small embryonal carcinoma foci that are easily missed without generous sampling.",
   "Do not classify a tumor as seminoma if a convincing embryonal carcinoma component is present."
  ]
 },
 {
  "id": "yst-post",
  "organ": "germ",
  "name": "Yolk sac tumor, postpubertal type",
  "group": "GCNIS-derived germ cell tumor",
  "tag": "Malignant",
  "site": "Testis; commonly mixed with other germ cell components",
  "clinical": [
   "Usually occurs in young adult men.",
   "Serum AFP is commonly elevated and is useful for clinical correlation.",
   "Elevated serum AFP indicates a yolk sac component."
  ],
  "gross": [
   "Solid to partly cystic; gray-white to tan, often myxoid.",
   "Hemorrhage and necrosis, sometimes extensive, may be present."
  ],
  "criteria": [
   "Diverse patterns including reticular/microcystic, microcystic, glandular, papillary, solid, and hepatoid patterns.",
   "Schiller-Duval bodies, hyaline globules, or intracellular/extracellular basement-membrane-like material may be present.",
   "GCNIS is usually present in adjacent parenchyma."
  ],
  "histology": [
   "Reticular/microcystic architecture is common, with anastomosing spaces lined by primitive tumor cells.",
   "Schiller-Duval bodies are highly characteristic but not required.",
   "Hyaline globules may be PAS-positive and diastase-resistant."
  ],
  "ihc": [
   "SALL4, glypican-3, and AFP are commonly positive; AFP may be focal.",
   "Cytokeratins are usually positive.",
   "OCT3/4 and CD30 are negative."
  ],
  "molecular": [
   "Gain of chromosome 12p supports a GCNIS-derived tumor.",
   "No specific molecular alteration is required for diagnosis."
  ],
  "reporting": [
   "Prognosis is hard to separate because it usually coexists with other components.",
   "The primary tumor component is associated with less lymphovascular invasion, but metastatic yolk sac tumor is chemoresistant and carries a worse outcome than other metastatic nonseminomatous tumors.",
   "Staged with AJCC/UICC TNM plus S category."
  ],
  "differential": [
   [
    "Embryonal carcinoma",
    "OCT3/4, SOX2, and CD30 positive; yolk sac tumor is typically glypican-3 positive and OCT3/4 negative."
   ],
   [
    "Hepatoid carcinoma/metastasis",
    "Use clinical context and germ cell markers; AFP alone is not specific."
   ],
   [
    "Prepubertal-type yolk sac tumor",
    "Occurs in young children and is generally not associated with GCNIS or 12p gain."
   ]
  ],
  "pitfalls": [
   "AFP immunostaining can be focal; a negative result does not exclude yolk sac tumor.",
   "In mixed tumors, estimate and report each component after extensive sampling."
  ]
 },
 {
  "id": "choriocarcinoma",
  "organ": "germ",
  "name": "Choriocarcinoma",
  "group": "GCNIS-derived germ cell tumor",
  "tag": "Highly malignant",
  "site": "Testis; usually a component of a mixed germ cell tumor",
  "clinical": [
   "Usually occurs in young adults.",
   "Often presents with markedly elevated serum β-hCG and early hematogenous metastases.",
   "Often presents with metastatic symptoms (lung, brain, GI bleeding); testicular primary may be a small scar."
  ],
  "gross": [
   "Small, nodular, with extensive hemorrhage and necrosis; viable gray-tan tumor rims the hemorrhagic nodules.",
   "Cystic degeneration is common; the primary may be only a scar."
  ],
  "criteria": [
   "Biphasic trophoblastic proliferation composed of mononuclear cytotrophoblasts and multinucleated syncytiotrophoblasts.",
   "Prominent hemorrhage and necrosis are characteristic.",
   "Pure testicular choriocarcinoma is rare."
  ],
  "histology": [
   "Biphasic trophoblastic cells surround hemorrhagic areas.",
   "Syncytiotrophoblasts have abundant eosinophilic cytoplasm and multiple hyperchromatic nuclei."
  ],
  "ihc": [
   "β-hCG strongly highlights syncytiotrophoblasts.",
   "GATA3, inhibin, and cytokeratins may be positive in trophoblastic cells.",
   "SALL4 may be variable; interpret with morphology and other components."
  ],
  "molecular": [
   "Usually GCNIS-derived with chromosome 12p gain.",
   "No specific molecular assay is required."
  ],
  "reporting": [
   "The most aggressive germ cell tumor: early hematogenous spread to lung, liver, GI tract, brain, spleen, and adrenals.",
   "Serum hCG > 50,000 IU/L predicts unfavorable response.",
   "A few syncytiotrophoblastic cells in seminoma do not make a choriocarcinoma.",
   "Staged with AJCC/UICC TNM plus S category."
  ],
  "differential": [
   [
    "Seminoma with syncytiotrophoblastic cells",
    "Scattered syncytiotrophoblasts are present in a seminoma background without a biphasic trophoblastic tumor or extensive hemorrhagic pattern."
   ],
   [
    "Placental site trophoblastic tumor",
    "Monomorphic intermediate trophoblasts, usually without the classic biphasic cytotrophoblast/syncytiotrophoblast pattern."
   ],
   [
    "Metastatic trophoblastic neoplasm",
    "Correlate with clinical history and testicular GCNIS-associated components."
   ]
  ],
  "pitfalls": [
   "Extensive hemorrhage may obscure the viable tumor; thoroughly sample the peripheral viable areas.",
   "A few β-hCG-positive giant cells in seminoma are not sufficient for choriocarcinoma."
  ]
 },
 {
  "id": "pstt",
  "organ": "germ",
  "name": "Placental site trophoblastic tumor",
  "group": "GCNIS-derived trophoblastic tumor",
  "tag": "Malignant",
  "site": "Testis; exceptionally rare",
  "clinical": [
   "Extremely rare testicular trophoblastic neoplasm in men.",
   "Serum β-hCG may be elevated but is not uniformly markedly increased."
  ],
  "gross": [
   "No characteristic gross findings are known."
  ],
  "criteria": [
   "Proliferation of intermediate trophoblasts in cords, sheets, or infiltrative patterns.",
   "Cells have abundant eosinophilic cytoplasm and irregular nuclei.",
   "Distinguish from choriocarcinoma by the absence of a classic biphasic trophoblastic population."
  ],
  "histology": [
   "Mononuclear intermediate trophoblast-like cells infiltrate testicular tissue.",
   "Vascular wall involvement and necrosis may be seen."
  ],
  "ihc": [
   "Cytokeratins and GATA3 are typically positive.",
   "Human placental lactogen and inhibin may be positive; β-hCG is variable."
  ],
  "molecular": [
   "No defining molecular test is established for routine diagnosis."
  ],
  "reporting": [
   "Very limited data: of three followed testicular cases, two were alive at 3 and 8 years and one developed metastasis 1 month after orchiectomy.",
   "Staged by TNM."
  ],
  "differential": [
   [
    "Choriocarcinoma",
    "Biphasic cytotrophoblast and syncytiotrophoblast with prominent hemorrhage; strong β-hCG in syncytiotrophoblasts."
   ],
   [
    "Epithelioid trophoblastic tumor",
    "Nodular epithelioid growth with hyaline-like material and a different trophoblastic phenotype."
   ]
  ],
  "pitfalls": [
   "Given the extreme rarity, exclude metastatic trophoblastic neoplasia and other testicular germ cell tumor components."
  ]
 },
 {
  "id": "ett",
  "organ": "germ",
  "name": "Epithelioid trophoblastic tumor",
  "group": "GCNIS-derived trophoblastic tumor",
  "tag": "Malignant",
  "site": "Testis; exceptionally rare",
  "clinical": [
   "Very rare testicular tumor; clinical presentation is generally an intratesticular mass."
  ],
  "gross": [
   "No macroscopic features have been described."
  ],
  "criteria": [
   "Nodular or nested growth of epithelioid intermediate trophoblast-like cells.",
   "Hyaline-like material and geographic necrosis may be present.",
   "The diagnosis requires exclusion of other trophoblastic tumors and metastatic disease."
  ],
  "histology": [
   "Tumor cells have distinct borders, eosinophilic cytoplasm, and relatively uniform nuclei.",
   "Nests and cords may be surrounded by hyaline-like material."
  ],
  "ihc": [
   "Cytokeratins and GATA3 are typically positive.",
   "p63 is often positive; β-hCG is usually limited or focal compared with choriocarcinoma."
  ],
  "molecular": [
   "No routinely used defining molecular alteration is established."
  ],
  "reporting": [
   "Too few cases to define behavior; current evidence suggests it may be less aggressive than choriocarcinoma.",
   "Staged by TNM."
  ],
  "differential": [
   [
    "Placental site trophoblastic tumor",
    "More infiltrative intermediate trophoblasts with hPL expression; epithelioid trophoblastic tumor is more nodular and often p63 positive."
   ],
   [
    "Choriocarcinoma",
    "Biphasic trophoblastic cells and extensive hemorrhage with prominent β-hCG."
   ],
   [
    "Metastatic carcinoma",
    "Use clinical history and a broad epithelial/trophoblastic panel."
   ]
  ],
  "pitfalls": [
   "The testicular occurrence is exceptionally uncommon; do not diagnose without excluding metastasis."
  ]
 },
 {
  "id": "ctt",
  "organ": "germ",
  "name": "Cystic trophoblastic tumor",
  "group": "GCNIS-derived trophoblastic tumor",
  "tag": "Malignant trophoblastic component",
  "site": "Testis; usually encountered in mixed germ cell tumors",
  "clinical": [
   "Usually identified as a component of a testicular germ cell tumor."
  ],
  "gross": [
   "Usually a small component admixed with teratoma (less often other germ cell tumors); no distinctive gross features."
  ],
  "criteria": [
   "Cystic spaces lined by trophoblastic cells, often with cytotrophoblastic and syncytiotrophoblastic differentiation.",
   "Interpret in the context of associated germ cell tumor components."
  ],
  "histology": [
   "Cystic architecture is the defining pattern.",
   "Trophoblastic lining cells may show variable cytologic atypia and β-hCG expression."
  ],
  "ihc": [
   "β-hCG highlights syncytiotrophoblastic differentiation.",
   "Cytokeratins are generally expressed by trophoblastic cells."
  ],
  "molecular": [
   "No specific molecular test is required."
  ],
  "reporting": [
   "At metastatic sites the course resembles metastatic teratoma; no additional therapy is indicated for the cystic trophoblastic component.",
   "When mixed with other germ cell tumors, prognosis depends on the type and proportion of the other components.",
   "Staged by TNM."
  ],
  "differential": [
   [
    "Choriocarcinoma",
    "Shows a solid biphasic trophoblastic proliferation with hemorrhage rather than a predominantly cystic pattern."
   ],
   [
    "Yolk sac tumor",
    "May be microcystic but shows yolk sac tumor morphology and glypican-3/SALL4 profile."
   ]
  ],
  "pitfalls": [
   "Assess the complete tumor because cystic trophoblastic areas may coexist with other germ cell components."
  ]
 },
 {
  "id": "teratoma-post",
  "organ": "germ",
  "name": "Teratoma, postpubertal type",
  "group": "GCNIS-derived germ cell tumor",
  "tag": "Malignant potential in postpubertal setting",
  "site": "Testis; often mixed with other germ cell tumor components",
  "clinical": [
   "Occurs in postpubertal males, usually young adults.",
   "May present as a solid or cystic testicular mass; serum markers depend on associated components.",
   "About 20–46% of patients with pure postpubertal teratoma have metastases at presentation."
  ],
  "gross": [
   "Firm, nodular, heterogeneous solid and cystic cut surface.",
   "Cysts contain serous, mucoid, or keratinous material; cartilage, bone, or pigmented areas may be seen."
  ],
  "criteria": [
   "Mature and/or immature tissues derived from more than one germ layer, often with organoid differentiation.",
   "In postpubertal patients, teratoma is considered a malignant germ cell tumor even when composed entirely of mature tissues.",
   "GCNIS is usually present."
  ],
  "histology": [
   "Heterogeneous admixture of somatic tissues, including epithelial, mesenchymal, neural, and other differentiated elements.",
   "Immature neuroepithelium may be present; somatic-type malignancy must be actively sought."
  ],
  "ihc": [
   "IHC is lineage-directed to characterize specific components rather than to establish teratoma itself.",
   "SALL4 may highlight associated germ cell components but is not expected in most mature somatic tissues."
  ],
  "molecular": [
   "Chromosome 12p gain supports GCNIS-derived postpubertal teratoma.",
   "Somatic-type malignancies may acquire molecular alterations characteristic of the corresponding carcinoma or sarcoma."
  ],
  "reporting": [
   "Malignant potential even when all tissue is mature; cytologic atypia or immaturity does not by itself alter prognosis.",
   "Teratoma in the primary tumor correlates with residual teratoma in postchemotherapy RPLND specimens; mature teratoma in the primary correlates with the poorest long-term survival.",
   "Staged like other GCNIS-derived germ cell tumors."
  ],
  "differential": [
   [
    "Prepubertal-type teratoma",
    "Occurs in young children, lacks GCNIS, and generally lacks chromosome 12p gain; usually benign."
   ],
   [
    "Somatic-type malignancy",
    "A distinct expansile malignant component must be identified and classified separately."
   ],
   [
    "Mixed germ cell tumor",
    "Identify and quantify any accompanying seminoma, embryonal carcinoma, yolk sac tumor, or trophoblastic component."
   ]
  ],
  "pitfalls": [
   "Do not call a postpubertal testicular teratoma benign solely because all sampled tissues are mature.",
   "Extensive sampling is required to identify small malignant components."
  ]
 },
 {
  "id": "ttsm",
  "organ": "germ",
  "name": "Teratoma with somatic-type malignancy",
  "group": "GCNIS-derived germ cell tumor",
  "tag": "Malignant",
  "site": "Testis, usually arising in postpubertal teratoma",
  "clinical": [
   "Usually occurs in adults and may present in a primary testicular tumor or metastatic site.",
   "The somatic-type malignancy may become clinically dominant, particularly after chemotherapy.",
   "Somatic-type malignancies include sarcomas, carcinomas, and embryonic-type neuroectodermal tumor (formerly PNET)."
  ],
  "gross": [
   "No distinct features; sarcomas may appear as solid white-gray to tan, firm nodules but cannot be reliably separated from teratoma grossly."
  ],
  "criteria": [
   "Teratoma-associated component showing unequivocal carcinoma, sarcoma, embryonic-type neuroectodermal tumor, or another somatic malignancy.",
   "Classify the somatic malignancy according to its differentiation.",
   "Distinguish from ordinary immature teratoma and from a separate primary malignancy."
  ],
  "histology": [
   "A discrete malignant somatic component is present within or adjacent to teratoma.",
   "Common patterns include adenocarcinoma, sarcoma, and embryonic-type neuroectodermal tumor."
  ],
  "ihc": [
   "Use lineage-specific markers according to the somatic malignancy; no single IHC profile defines the entity.",
   "Germ cell markers may be absent in the somatic-type malignant component."
  ],
  "molecular": [
   "Chromosome 12p gain or i(12p) can support germ cell tumor origin, especially in a metastatic somatic-type malignancy.",
   "Additional alterations may reflect the specific somatic malignancy."
  ],
  "reporting": [
   "Prognosis is generally unaffected if the somatic component is minor and confined to the testis; metastasis or recurrence raises mortality.",
   "Histologic type is not an independent prognostic factor.",
   "Poor response to cisplatin-based chemotherapy; localized disease is treated by surgical resection.",
   "Staged with AJCC/UICC TNM plus S category."
  ],
  "differential": [
   [
    "Metastatic carcinoma or sarcoma to testis",
    "Look for an associated teratoma/germ cell tumor and chromosome 12p gain; correlate with clinical history."
   ],
   [
    "Immature teratoma",
    "Immature tissue alone is not equivalent to a somatic-type malignancy."
   ],
   [
    "Embryonal carcinoma",
    "Primitive germ cell phenotype with OCT3/4 and CD30, unlike a differentiated somatic malignancy."
   ]
  ],
  "pitfalls": [
   "Do not use the obsolete term PNET; use 'embryonic-type neuroectodermal tumor' for this somatic-type malignancy.",
   "A somatic-type malignancy may be the only component sampled in a metastasis."
  ]
 },
 {
  "id": "mixed",
  "organ": "germ",
  "name": "Mixed germ cell tumor",
  "group": "GCNIS-derived germ cell tumor",
  "tag": "Malignant",
  "site": "Testis; typically young adult men",
  "clinical": [
   "Commonly presents as a testicular mass in young adults.",
   "Serum AFP and β-hCG depend on the component types and proportions.",
   "Any seminoma mixed with a nonseminomatous component is managed as nonseminoma."
  ],
  "gross": [
   "Variegated: white-tan areas suggest seminoma; necrosis, hemorrhage, and cysts suggest nonseminomatous elements."
  ],
  "criteria": [
   "Two or more distinct germ cell tumor components are present.",
   "Identify and estimate the percentage of each component.",
   "Any seminoma mixed with a nonseminomatous component is managed and classified as a nonseminomatous germ cell tumor."
  ],
  "histology": [
   "Morphology varies according to the combination of components.",
   "Sampling should identify small embryonal carcinoma, yolk sac tumor, trophoblastic, and teratomatous foci."
  ],
  "ihc": [
   "Use component-directed panels; OCT3/4/SOX17 support seminoma, OCT3/4/SOX2/CD30 support embryonal carcinoma, and glypican-3/AFP support yolk sac tumor."
  ],
  "molecular": [
   "Chromosome 12p gain is typical of GCNIS-derived components.",
   "No single molecular alteration defines mixed germ cell tumor."
  ],
  "reporting": [
   "Embryonal carcinoma (presence and proportion), vascular invasion, and rete testis invasion predict metastasis in stage I disease; yolk sac tumor and teratoma components are associated with lower metastasis rates.",
   "Rete testis and hilar soft tissue invasion correlate with stage II or III disease at presentation.",
   "A teratoma component predicts teratoma in postchemotherapy specimens.",
   "Report each component and its percentage.",
   "Staged with AJCC/UICC TNM plus S category."
  ],
  "differential": [
   [
    "Seminoma",
    "A pure seminoma diagnosis requires exclusion of nonseminomatous components and correlation with serum AFP."
   ],
   [
    "Teratoma with somatic-type malignancy",
    "Requires a distinct somatic malignant component rather than multiple germ cell tumor lineages."
   ],
   [
    "Gonadoblastoma",
    "Contains germ cells and sex cord elements in a characteristic nested pattern, often in a dysgenetic gonad."
   ]
  ],
  "pitfalls": [
   "Report the percentage of each component; even a small nonseminomatous component changes classification and clinical management."
  ]
 },
 {
  "id": "regressed",
  "organ": "germ",
  "name": "Regressed (burned-out) germ cell tumor",
  "group": "GCNIS-derived germ cell tumor",
  "tag": "Evidence of a regressed malignant germ cell tumor",
  "site": "Testicular scar; may present with retroperitoneal or distant metastasis",
  "clinical": [
   "May present with metastatic germ cell tumor despite no obvious viable testicular primary.",
   "Often associated with a small scar or calcified focus in the testis."
  ],
  "gross": [
   "Completely regressed tumors may show no abnormality, or well-delineated nodular, linear, band-like, or stellate gray-white scars.",
   "Partially regressed tumors contain a viable component; sample the scar and surrounding parenchyma thoroughly."
  ],
  "criteria": [
   "Fibrous scar with tubular atrophy, hemosiderin, coarse calcification, and/or chronic inflammation.",
   "Residual GCNIS or viable germ cell tumor may be present at the periphery.",
   "Clinical and imaging correlation is essential."
  ],
  "histology": [
   "A hyalinized scar replaces testicular parenchyma.",
   "Germ cell neoplasia in situ may persist in adjacent seminiferous tubules."
  ],
  "ihc": [
   "IHC may identify residual GCNIS using OCT3/4, PLAP, and other germ cell markers.",
   "No IHC marker proves regression in the absence of residual tumor."
  ],
  "molecular": [
   "Chromosome 12p gain in a metastatic lesion can support germ cell tumor origin."
  ],
  "reporting": [
   "Completely regressed tumors usually present at high stage through metastases.",
   "Orchiectomy is needed to confirm the primary and prevent relapse; laterality is determined by imaging and clinical findings.",
   "Seminoma-type metastases carry a better prognosis than nonseminomatous ones.",
   "Staged with TNM (germ cell tumor system)."
  ],
  "differential": [
   [
    "Nonspecific testicular scar",
    "Requires correlation with metastatic germ cell tumor and characteristic regressive changes."
   ],
   [
    "Infarct",
    "Usually shows geographic coagulative necrosis and reparative change."
   ],
   [
    "Granulomatous orchitis",
    "Shows granulomatous inflammation rather than a typical regressed tumor scar."
   ]
  ],
  "pitfalls": [
   "A scar may be subtle; extensively sample suspicious fibrotic or calcified areas."
  ]
 },
 {
  "id": "spermatocytic",
  "organ": "germ",
  "name": "Spermatocytic tumor",
  "group": "Non–GCNIS-derived germ cell tumor",
  "tag": "Usually indolent; rare sarcomatous transformation",
  "site": "Testis; typically older men",
  "clinical": [
   "Usually occurs in men older than 50 years, unlike conventional GCNIS-derived germ cell tumors.",
   "Often presents as a slowly enlarging testicular mass.",
   "About 1% of testicular germ cell tumors; age 19–92 years, mean 52–59 years, median 72 years.",
   "Lacks GCNIS-associated features (cryptorchidism, ethnic predisposition); no ovarian counterpart."
  ],
  "gross": [
   "Average 50–60 mm (14–200 mm); solid, lobular to multinodular, soft to friable; gray-white to hemorrhagic, fleshy to myxoid.",
   "Paratesticular extension in < 5%; fleshy foci may indicate sarcomatous transformation."
  ],
  "criteria": [
   "Three characteristic cell populations: small, intermediate, and large cells.",
   "Absence of GCNIS and lack of typical 12p gain.",
   "Rare cases show sarcomatous transformation, which drives aggressive behavior."
  ],
  "histology": [
   "Diffuse sheets of cells with variable size and chromatin; intermediate cells predominate.",
   "Large cells may have filamentous or thread-like chromatin.",
   "Lymphocytes and fibrous septa typical of seminoma are generally absent."
  ],
  "ihc": [
   "SALL4 and OCT2 are commonly positive.",
   "OCT3/4, PLAP, KIT, and SOX17 are typically negative, distinguishing from seminoma/GCNIS.",
   "DMRT1 and MAGE-A4 may support germ cell differentiation."
  ],
  "molecular": [
   "No chromosome 12p gain; recurrent mutations involving FGFR3 and HRAS have been described.",
   "Sarcomatous transformation may acquire additional complex genomic alterations."
  ],
  "reporting": [
   "Excellent prognosis; orchiectomy is curative.",
   "Metastasis is very rare (vascular invasion was noted in 4 of 5 metastatic cases); sarcomatous transformation carries a high mortality."
  ],
  "differential": [
   [
    "Seminoma",
    "Younger age, uniform clear cells, lymphocyte-rich septa, OCT3/4 and KIT positivity."
   ],
   [
    "Lymphoma",
    "Older age overlaps; lymphoma is CD45 positive and lacks germ cell marker expression."
   ],
   [
    "Spermatocytic tumor with sarcoma",
    "Look for an abrupt or distinct high-grade sarcomatous component."
   ]
  ],
  "pitfalls": [
   "Do not misclassify as seminoma based on the word 'spermatocytic'; it is biologically and immunophenotypically distinct.",
   "Metastasis is exceptional in conventional spermatocytic tumor; search for sarcomatous transformation in aggressive cases."
  ]
 },
 {
  "id": "teratoma-pre",
  "organ": "germ",
  "name": "Teratoma, prepubertal type",
  "group": "Non–GCNIS-derived germ cell tumor",
  "tag": "Usually benign",
  "site": "Testis of infants and young children",
  "clinical": [
   "Typically occurs in infants and prepubertal boys.",
   "Usually presents as a painless testicular mass.",
   "Typically occurs before age 6 years (the oldest reported patient was 70)."
  ],
  "gross": [
   "Solid or cystic with keratinous or mucoid contents; calcification or bone may be present.",
   "Hair in a dermoid-type cyst is never seen in postpubertal-type testicular teratoma."
  ],
  "criteria": [
   "Mature and/or immature tissues derived from multiple germ layers.",
   "No associated GCNIS.",
   "Usually lacks chromosome 12p gain."
  ],
  "histology": [
   "Mature organoid tissues are common; immature elements may occur.",
   "A mixed teratoma and yolk sac tumor may occur in the prepubertal setting."
  ],
  "ihc": [
   "IHC is directed at specific tissue components; no single marker defines prepubertal teratoma."
  ],
  "molecular": [
   "Usually lacks chromosome 12p gain, supporting distinction from postpubertal-type teratoma."
  ],
  "reporting": [
   "No documented malignant behavior; surgical excision alone is sufficient, and testis-sparing surgery may be suitable for small tumors.",
   "No staging system is applied because the tumor is benign."
  ],
  "differential": [
   [
    "Postpubertal-type teratoma",
    "Occurs in adults, is GCNIS-derived, and has malignant potential regardless of mature morphology."
   ],
   [
    "Yolk sac tumor",
    "Shows primitive reticular/glandular patterns and AFP/glypican-3 expression."
   ],
   [
    "Mixed prepubertal teratoma and yolk sac tumor",
    "Identify and separately document both components."
   ]
  ],
  "pitfalls": [
   "Age and absence of GCNIS are critical; do not extrapolate the behavior of postpubertal teratoma to this entity."
  ]
 },
 {
  "id": "yst-pre",
  "organ": "germ",
  "name": "Yolk sac tumor, prepubertal type",
  "group": "Non–GCNIS-derived germ cell tumor",
  "tag": "Malignant",
  "site": "Testis of infants and young children",
  "clinical": [
   "Typically occurs in infants and young children.",
   "Often presents as a testicular mass with elevated serum AFP.",
   "More than 50% of prepubertal testicular tumors in registry data (likely overestimated because benign teratomas are underreported).",
   "Most occur in the first decade; peak in the first 3 years (mean age 16–20 months)."
  ],
  "gross": [
   "Solid gray to yellow with small cysts and a myxoid cut surface; necrosis and hemorrhage are rare."
  ],
  "criteria": [
   "Yolk sac tumor morphology in a prepubertal patient.",
   "No associated GCNIS.",
   "Usually lacks chromosome 12p gain."
  ],
  "histology": [
   "Reticular/microcystic, glandular, papillary, and other yolk sac patterns may occur.",
   "Schiller-Duval bodies and hyaline globules may be present."
  ],
  "ihc": [
   "SALL4, glypican-3, and AFP are commonly positive.",
   "OCT3/4 is negative."
  ],
  "molecular": [
   "Usually lacks chromosome 12p gain, distinguishing it from postpubertal-type yolk sac tumor."
  ],
  "reporting": [
   "Survival is close to 100%; fewer than 20% have metastases at diagnosis and response to platinum chemotherapy is excellent.",
   "Stage I with normalized AFP after surgery: no adjuvant chemotherapy (recurrence 15–20%).",
   "Children are staged with the Children's Oncology Group (COG) system; the MaGIC risk-stratification system also applies."
  ],
  "differential": [
   [
    "Postpubertal-type yolk sac tumor",
    "Occurs in adults and is generally GCNIS-associated with chromosome 12p gain."
   ],
   [
    "Embryonal carcinoma",
    "OCT3/4, SOX2, and CD30 positive; yolk sac tumor is OCT3/4 negative."
   ],
   [
    "Hepatoblastoma/metastatic tumor",
    "Use clinical context and a panel including germ cell markers."
   ]
  ],
  "pitfalls": [
   "Age, GCNIS status, and chromosome 12p status are important for classification."
  ]
 },
 {
  "id": "net-pre",
  "organ": "germ",
  "name": "Testicular neuroendocrine tumor, prepubertal type",
  "group": "Non–GCNIS-derived germ cell tumor",
  "tag": "Usually indolent; behavior depends on context",
  "site": "Testis; commonly associated with prepubertal-type teratoma",
  "clinical": [
   "Rare; may occur in children or adults as a component of prepubertal-type teratoma.",
   "Often discovered incidentally within a teratoma.",
   "Under 1% of testicular tumors; about 15 times more common in the ovary."
  ],
  "gross": [
   "Solid, circumscribed, yellow to tan, 50–110 mm; calcification or cysts if teratoma is present; extratesticular growth is uncommon."
  ],
  "criteria": [
   "Well-differentiated neuroendocrine tumor morphology.",
   "Most cases arise in association with prepubertal-type teratoma.",
   "Usually not associated with GCNIS."
  ],
  "histology": [
   "Organoid nests, trabeculae, or ribbons of uniform neuroendocrine cells.",
   "Salt-and-pepper chromatin and granular cytoplasm."
  ],
  "ihc": [
   "Synaptophysin, chromogranin, and INSM1 are typically positive.",
   "Cytokeratin is usually positive; assess associated teratomatous elements."
  ],
  "molecular": [
   "No defining molecular test is routinely required."
  ],
  "reporting": [
   "Most have a benign course; atypical NETs (larger, more mitoses) may metastasize.",
   "Better prognosis when associated with teratoma than pure NET; carcinoid syndrome cases have increased metastatic potential.",
   "Staging is not clinically relevant."
  ],
  "differential": [
   [
    "GCNIS-associated neuroendocrine tumor",
    "Consider teratoma with somatic-type malignancy and evidence of GCNIS-derived germ cell tumor."
   ],
   [
    "Metastatic neuroendocrine tumor",
    "Clinical history and imaging are essential; a teratoma association supports a primary testicular lesion."
   ],
   [
    "Leydig cell tumor",
    "Steroidogenic markers such as inhibin and SF1 support Leydig differentiation rather than neuroendocrine lineage."
   ]
  ],
  "pitfalls": [
   "Do not assume every testicular neuroendocrine tumor is a primary conventional NET; search for an associated teratoma."
  ]
 },
 {
  "id": "mixed-pre",
  "organ": "germ",
  "name": "Mixed teratoma and yolk sac tumor, prepubertal type",
  "group": "Non–GCNIS-derived germ cell tumor",
  "tag": "Malignant because of yolk sac tumor component",
  "site": "Testis of infants and young children",
  "clinical": [
   "Occurs in prepubertal boys.",
   "Presents as a testicular mass; serum AFP may be elevated.",
   "Rare; pure prepubertal-type yolk sac tumor is at least 10 times more frequent."
  ],
  "gross": [
   "Resembles prepubertal-type teratoma because yolk sac foci are usually small."
  ],
  "criteria": [
   "Distinct teratoma and yolk sac tumor components.",
   "No associated GCNIS.",
   "Classify and report both components."
  ],
  "histology": [
   "Teratomatous tissues are admixed with yolk sac tumor showing reticular, microcystic, or other patterns.",
   "The yolk sac tumor component may be focal and requires adequate sampling."
  ],
  "ihc": [
   "Yolk sac tumor component is typically SALL4 and glypican-3 positive, with variable AFP.",
   "IHC in teratoma is component-directed."
  ],
  "molecular": [
   "Usually lacks chromosome 12p gain, consistent with non–GCNIS-derived pathogenesis."
  ],
  "reporting": [
   "No metastasis plus AFP normalization after surgery: no adjuvant therapy, continue follow-up.",
   "Systemic disease is managed as yolk sac tumor.",
   "Staged as prepubertal-type yolk sac tumor."
  ],
  "differential": [
   [
    "Postpubertal mixed germ cell tumor",
    "Usually GCNIS-associated and often shows chromosome 12p gain."
   ],
   [
    "Pure prepubertal teratoma",
    "Lacks a yolk sac tumor component and has a different clinical risk profile."
   ]
  ],
  "pitfalls": [
   "Extensively sample to identify a small yolk sac tumor component."
  ]
 },
 {
  "id": "leydig",
  "organ": "scst",
  "name": "Leydig cell tumor",
  "group": "Sex cord-stromal tumor",
  "tag": "Usually indolent; malignant behavior is established by metastasis",
  "site": "Testis; intratesticular interstitial compartment",
  "clinical": [
   "Occurs across a wide age range, with peaks in children and adults.",
   "May present with a testicular mass, gynecomastia, precocious puberty, or hormonal symptoms.",
   "Bilateral lesions require evaluation for an underlying endocrine cause, including congenital adrenal hyperplasia.",
   "About 3% of adult and 4–9% of pediatric testicular tumors; two age peaks; mean age 41 years.",
   "Rarely associated with Klinefelter syndrome."
  ],
  "gross": [
   "Small (usually 5–50 mm), solid, well circumscribed, yellow to tan, soft.",
   "Hemorrhage, necrosis (about 25%), hyalinization, and calcification may occur."
  ],
  "criteria": [
   "Well-circumscribed tumor composed of polygonal cells with abundant eosinophilic or granular cytoplasm.",
   "Reinke crystals may be present but are not required.",
   "Assess size, necrosis, vascular invasion, infiltrative margins, mitotic activity, and nuclear atypia for risk stratification."
  ],
  "histology": [
   "Sheets, nests, or trabeculae of steroidogenic cells with round nuclei and prominent nucleoli.",
   "Lipofuscin pigment and Reinke crystals may be seen.",
   "Reticulin fibers typically surround individual tumor cells."
  ],
  "ihc": [
   "SF1, inhibin, calretinin, and Melan-A are commonly positive.",
   "Steroidogenic enzymes such as CYP11A1 may support Leydig differentiation.",
   "Cytokeratin is usually negative or only focal."
  ],
  "molecular": [
   "Recurrent molecular alterations are not required for routine diagnosis.",
   "Selected cases may show alterations in pathways associated with sex cord-stromal tumors; no single defining test is established."
  ],
  "reporting": [
   "Metastasis is the definitive criterion of malignancy.",
   "Risk features: larger size, increased mitoses (per mm², not HPF), necrosis, angiolymphatic invasion, infiltrative margins, nuclear atypia.",
   "Testis-sparing surgery for children and small nonpalpable lesions.",
   "Staging is not clinically relevant."
  ],
  "differential": [
   [
    "Sertoli cell tumor",
    "Tubular/cord-like architecture and Sertoli phenotype; typically lacks the classic steroidogenic cytoplasm and Reinke crystals."
   ],
   [
    "Metastatic adrenal cortical neoplasm",
    "Clinical history and adrenal markers; correlate with bilateral or multifocal disease."
   ],
   [
    "Adrenogenital syndrome-related nodules",
    "Often bilateral/multifocal and associated with congenital adrenal hyperplasia; biochemical evaluation is essential."
   ]
  ],
  "pitfalls": [
   "No single histologic feature reliably establishes malignancy; metastasis is the definitive criterion.",
   "Use mitotic counts per mm² rather than HPF counts when documenting risk features."
  ]
 },
 {
  "id": "sertoli",
  "organ": "scst",
  "name": "Sertoli cell tumor",
  "group": "Sex cord-stromal tumor",
  "tag": "Usually indolent; malignant behavior is established by metastasis",
  "site": "Testis; intratesticular",
  "clinical": [
   "Occurs in adults and less commonly in children.",
   "Usually presents as a painless testicular mass; some cases are associated with endocrine manifestations.",
   "Under 1% of testicular tumors; median age 39 years; one of the more common sex cord tumors at ≤ 12 years.",
   "WHO5 includes sertoliform cystadenoma of the rete testis here (previously an adnexal tumor)."
  ],
  "gross": [
   "Well circumscribed, firm, lobulated, tan-white, usually 5–40 mm; occasional cysts and hemorrhage."
  ],
  "criteria": [
   "Tubules, cords, trabeculae, or nests of Sertoli-type cells.",
   "Cells have pale to eosinophilic cytoplasm and oval nuclei.",
   "Evaluate necrosis, vascular invasion, infiltrative margins, atypia, mitotic activity, and tumor size."
  ],
  "histology": [
   "Tubular or cord-like structures are characteristic, with variable stromal hyalinization.",
   "Reticulin generally surrounds groups or nests of tumor cells rather than individual cells."
  ],
  "ihc": [
   "SF1, inhibin, calretinin, and nuclear WT1 are commonly positive.",
   "Cytokeratin may be positive, often in a variable pattern.",
   "Sertoli tumors are usually negative for germ cell markers such as OCT3/4."
  ],
  "molecular": [
   "Most cases do not require molecular confirmation.",
   "Selected subtypes have syndrome associations or characteristic molecular findings; interpret in subtype context."
  ],
  "reporting": [
   "Most are benign; about 5–12% metastasize.",
   "Malignant tumors are often large, with nuclear pleomorphism, vascular invasion, mitoses, and necrosis; Ki-67 > 20% was associated with poor prognosis; most metastatic cases have at least two such features.",
   "The sclerosing pattern appears to behave more favorably (one metastatic case reported).",
   "Staging is not clinically relevant."
  ],
  "differential": [
   [
    "Leydig cell tumor",
    "More diffuse steroidogenic cytoplasm, Reinke crystals, and Leydig immunophenotype."
   ],
   [
    "Granulosa cell tumor",
    "Grooved nuclei and Call-Exner bodies in adult type; juvenile type has distinct follicular architecture."
   ],
   [
    "Metastatic adenocarcinoma",
    "Epithelial markers and clinical correlation; Sertoli tumor typically expresses sex cord markers."
   ]
  ],
  "pitfalls": [
   "Sertoliform cystadenoma is classified within the Sertoli cell tumor spectrum when no convincing distinction is demonstrated.",
   "Do not equate bland cytology with zero metastatic risk."
  ]
 },
 {
  "id": "lccsct",
  "organ": "scst",
  "name": "Large cell calcifying Sertoli cell tumor",
  "group": "Sex cord-stromal tumor",
  "tag": "Variable; may be associated with Carney complex or other syndromes",
  "site": "Testis; often multifocal or bilateral in syndromic cases",
  "clinical": [
   "Occurs in children and young adults; may be associated with Carney complex or Peutz-Jeghers syndrome.",
   "May be multifocal, bilateral, or hormonally active.",
   "Teens to early twenties; about 40% are linked to Carney complex (> 75% of male patients with Carney complex), and occasional cases to Peutz-Jeghers syndrome."
  ],
  "gross": [
   "Well circumscribed, firm, tan-yellow with gritty calcifications; often multifocal and bilateral in Carney complex.",
   "Benign tumors are smaller than malignant ones (mean 14 mm vs 54 mm)."
  ],
  "criteria": [
   "Large Sertoli cells with abundant eosinophilic cytoplasm.",
   "Prominent intratumoral calcification, often extensive.",
   "Assess for multifocality, bilaterality, and syndromic context."
  ],
  "histology": [
   "Large polygonal cells form nests, cords, or tubules around calcified material.",
   "Calcification may be psammomatous or coarse."
  ],
  "ihc": [
   "Sex cord markers including SF1, inhibin, and calretinin are commonly positive.",
   "S100 and other markers may be variable."
  ],
  "molecular": [
   "Consider germline evaluation in the appropriate syndromic setting, including PRKAR1A-associated Carney complex and STK11-associated Peutz-Jeghers syndrome."
  ],
  "reporting": [
   "Malignancy criteria: size > 40 mm, extratesticular growth, necrosis, severe atypia, vascular invasion, and > 1 mitosis/mm²; two or more predict aggressive behavior.",
   "RPLND is used for metastatic disease; chemotherapy and radiation have no standard role.",
   "Staging is not clinically relevant."
  ],
  "differential": [
   [
    "Leydig cell tumor with calcification",
    "Leydig morphology and steroidogenic phenotype; calcification is not typically as defining."
   ],
   [
    "Sertoli cell tumor, NOS",
    "Lacks the characteristic large-cell and calcifying morphology."
   ],
   [
    "Metastatic or paratesticular calcifying lesion",
    "Correlate with site and sex cord immunophenotype."
   ]
  ],
  "pitfalls": [
   "Recognize syndromic associations and evaluate for bilateral/multifocal disease."
  ]
 },
 {
  "id": "agct",
  "organ": "scst",
  "name": "Adult granulosa cell tumor",
  "group": "Sex cord-stromal tumor",
  "tag": "Potentially malignant",
  "site": "Testis; adult men",
  "clinical": [
   "Rare testicular tumor, usually in middle-aged or older men.",
   "Presents as an intratesticular mass.",
   "Under 0.5% of sex cord-stromal tumors; no known epidemiologic associations."
  ],
  "gross": [
   "Well circumscribed, solid, lobulated, tan-white to yellow-tan, usually 30–50 mm; cysts may be present."
  ],
  "criteria": [
   "Microfollicular, trabecular, insular, or diffuse growth of granulosa cells.",
   "Grooved nuclei and Call-Exner bodies may be present.",
   "Assess size, necrosis, vascular invasion, infiltrative growth, mitotic activity, and atypia."
  ],
  "histology": [
   "Cells have scant to moderate cytoplasm and characteristic longitudinal nuclear grooves.",
   "Call-Exner bodies may be seen but are not required."
  ],
  "ihc": [
   "Inhibin, calretinin, SF1, and FOXL2 are commonly positive.",
   "Cytokeratin may be variable."
  ],
  "molecular": [
   "FOXL2 mutation status may be useful in selected cases, but ovarian-type FOXL2 mutation should not be assumed in every testicular tumor."
  ],
  "reporting": [
   "Rare malignant cases; size > 50 mm and vascular invasion are the most consistent adverse features.",
   "Staging is not clinically relevant."
  ],
  "differential": [
   [
    "Sertoli cell tumor",
    "Tubular/cord-like architecture and Sertoli morphology; granulosa tumor shows grooved nuclei and possible Call-Exner bodies."
   ],
   [
    "Leydig cell tumor",
    "Steroidogenic cytoplasm and Reinke crystals; different marker profile."
   ],
   [
    "Metastatic granulosa cell tumor",
    "Clinical history and comparison with any prior ovarian or other primary tumor."
   ]
  ],
  "pitfalls": [
   "Histologic features associated with aggressive behavior are imperfect predictors; metastasis remains definitive."
  ]
 },
 {
  "id": "jgct",
  "organ": "scst",
  "name": "Juvenile granulosa cell tumor",
  "group": "Sex cord-stromal tumor",
  "tag": "Usually benign",
  "site": "Testis of infants and young children",
  "clinical": [
   "Predominantly occurs in infants, often in the first year of life.",
   "May present as a testicular mass or hydrocele.",
   "Mostly in the first 6 months of life; 6–7% of prepubertal testicular tumors."
  ],
  "gross": [
   "Median size 20 mm (5–50 mm); often partly cystic with watery or mucoid fluid and tan-white or yellow solid areas."
  ],
  "criteria": [
   "Macrofollicular or irregular follicular structures filled with eosinophilic or basophilic material.",
   "Granulosa cells show round nuclei without the prominent grooves typical of adult granulosa cell tumor."
  ],
  "histology": [
   "Follicles vary markedly in size and shape and may be cystically dilated.",
   "Solid and trabecular areas may be present."
  ],
  "ihc": [
   "Inhibin, calretinin, and SF1 support sex cord differentiation.",
   "Cytokeratin may be variable."
  ],
  "molecular": [
   "No defining molecular test is routinely required."
  ],
  "reporting": [
   "Benign behavior, even after testis-sparing surgery."
  ],
  "differential": [
   [
    "Yolk sac tumor",
    "Reticular/microcystic architecture and glypican-3/SALL4 expression; juvenile granulosa tumor shows sex cord markers."
   ],
   [
    "Adult granulosa cell tumor",
    "Nuclear grooves and Call-Exner bodies are more characteristic of adult type."
   ],
   [
    "Sertoli cell tumor",
    "More uniform tubular architecture."
   ]
  ],
  "pitfalls": [
   "Age is a major diagnostic clue; avoid misclassifying as yolk sac tumor based on a cystic/follicular pattern alone."
  ]
 },
 {
  "id": "fibroma",
  "organ": "scst",
  "name": "Fibroma-thecoma group",
  "group": "Sex cord-stromal tumor",
  "tag": "Usually benign",
  "site": "Testis; rare",
  "clinical": [
   "Rare tumors occurring across a broad age range.",
   "Usually present as a well-circumscribed testicular mass.",
   "Rare; age 16–69 years."
  ],
  "gross": [
   "Well circumscribed tan-white or red, 5–76 mm; hemorrhage and cysts are rare."
  ],
  "criteria": [
   "Spindle-cell fibroma or lipid-rich thecomatous differentiation.",
   "Reticulin stain helps distinguish thecoma/fibroma patterns from other sex cord tumors."
  ],
  "histology": [
   "Fibroma shows bland spindle cells in collagenous stroma.",
   "Thecoma shows cells with pale or lipid-rich cytoplasm.",
   "Reticulin may surround individual cells in this family."
  ],
  "ihc": [
   "SF1 and inhibin may support sex cord-stromal differentiation.",
   "SMA and desmin may be variable depending on stromal differentiation."
  ],
  "molecular": [
   "No routine defining molecular test."
  ],
  "reporting": [
   "Benign.",
   "Staging is not clinically relevant."
  ],
  "differential": [
   [
    "Sex cord stromal tumor, NOS",
    "Reticulin surrounds groups of cells rather than individual tumor cells in many NOS tumors."
   ],
   [
    "Myoid gonadal stromal tumor",
    "Coexpression of actin and S100 with spindle morphology; SOX9 negativity and lack of hyaline plaques support myoid tumor."
   ],
   [
    "Leiomyoma",
    "Broad fascicles, cigar-shaped nuclei, and perinuclear vacuoles with smooth muscle marker expression."
   ]
  ],
  "pitfalls": [
   "Use reticulin architecture together with morphology and IHC; no single marker is specific."
  ]
 },
 {
  "id": "mixed-scst",
  "organ": "scst",
  "name": "Mixed sex cord-stromal tumor",
  "group": "Sex cord-stromal tumor",
  "tag": "Variable; malignant cases occur",
  "site": "Testis; any age",
  "clinical": [
   "Rare; may occur in children or adults.",
   "Presents as an intratesticular mass.",
   "Any age (one third in children); typically middle-aged or elderly men."
  ],
  "gross": [
   "White to yellow; may replace most or all of the testis, often near the rete testis."
  ],
  "criteria": [
   "Two or more recognizable sex cord-stromal components, such as Sertoli, Leydig, or granulosa cell elements.",
   "The components should be morphologically distinct and identifiable."
  ],
  "histology": [
   "Admixture of recognizable sex cord-stromal patterns.",
   "Reticulin and architecture may help identify individual components."
  ],
  "ihc": [
   "Use a panel including SF1, inhibin, calretinin, and lineage-directed markers.",
   "IHC supports sex cord-stromal differentiation but may not resolve every component."
  ],
  "molecular": [
   "No defining molecular test is routinely required."
  ],
  "reporting": [
   "Approximately 25–30% are malignant (retroperitoneal nodes and abdominal organs).",
   "Adverse features: invasive growth, vascular invasion, atypia, mitoses, increased cellularity, necrosis.",
   "WHO5 separates 'mixed SCST' (recognizable Sertoli, Leydig, or granulosa components) from 'SCST, NOS' (components not recognizable)."
  ],
  "differential": [
   [
    "Sex cord-stromal tumor, NOS",
    "NOS lacks recognizable specific differentiation; mixed tumor has two or more identifiable components."
   ],
   [
    "Gonadoblastoma",
    "Germ cells are admixed with sex cord elements in characteristic nests, often in a dysgenetic gonad."
   ],
   [
    "Mixed germ cell/sex cord tumor",
    "Identify a genuine germ cell component and assess for gonadoblastoma-like architecture."
   ]
  ],
  "pitfalls": [
   "Do not use NOS when distinct Sertoli, Leydig, or granulosa components are recognizable."
  ]
 },
 {
  "id": "signet",
  "organ": "scst",
  "name": "Signet ring stromal tumor",
  "group": "Sex cord-stromal tumor",
  "tag": "Reported cases have behaved benignly",
  "site": "Testis; adults",
  "clinical": [
   "Reported in adults, approximately 29–69 years.",
   "Usually an asymptomatic intratesticular mass.",
   "New WHO5 entity; age 29–69 years.",
   "May belong to the Sertoli cell tumor spectrum but is separated because metastatic signet ring carcinoma is a mimic."
  ],
  "gross": [
   "Small, well circumscribed, solid, white to gray, 10–28 mm."
  ],
  "criteria": [
   "Solid, well-circumscribed tumor composed predominantly of signet-ring-like cells.",
   "Cytoplasmic vacuoles are mucin-negative.",
   "Vimentin-positive and cytokeratin/EMA-negative profile supports the diagnosis."
  ],
  "histology": [
   "Thick fibrous capsule and thin septa divide the tumor into lobules.",
   "Tumor cells form nests and trabeculae in loose edematous stroma.",
   "Large cytoplasmic vacuoles displace eccentric nuclei; mucin is absent."
  ],
  "ihc": [
   "Vimentin, nuclear β-catenin, cyclin D1, S100, CD10, NSE, and synaptophysin are reported positive.",
   "Inhibin, calretinin, actin, desmin, and Melan-A are typically negative.",
   "Cytokeratins and EMA are negative, helping exclude metastatic signet-ring carcinoma."
  ],
  "molecular": [
   "CTNNB1 mutations have been identified."
  ],
  "reporting": [
   "All reported cases have behaved benignly."
  ],
  "differential": [
   [
    "Metastatic signet-ring cell carcinoma",
    "Usually cytokeratin/EMA positive and mucin-producing; correlate with gastrointestinal history and imaging."
   ],
   [
    "Sertoli cell tumor",
    "Usually expresses sex cord markers such as inhibin/SF1; signet-ring stromal tumor is typically inhibin negative."
   ],
   [
    "Solid pseudopapillary neoplasm metastasis",
    "Pancreatic primary history and epithelial/β-catenin profile; testicular stromal tumor is mucin-negative and keratin-negative."
   ]
  ],
  "pitfalls": [
   "Do not diagnose metastatic signet-ring carcinoma from vacuolated cells alone; demonstrate mucin and epithelial phenotype."
  ]
 },
 {
  "id": "myoid",
  "organ": "scst",
  "name": "Myoid gonadal stromal tumor",
  "group": "Sex cord-stromal tumor",
  "tag": "Benign in reported cases",
  "site": "Testis; mainly adults",
  "clinical": [
   "Usually occurs in adults, with a mean age around 40 years; rare pediatric cases are reported.",
   "Presents as a small intratesticular mass.",
   "New WHO5 entity; mainly adults (mean age about 40 years); one case in a 4-year-old."
  ],
  "gross": [
   "Unencapsulated, well circumscribed, yellow-tan, 10–35 mm."
  ],
  "criteria": [
   "Pure spindle-cell tumor lacking sex cord differentiation.",
   "Coexpression of actin and S100 supports the diagnosis.",
   "No or only mild atypia; lymphovascular invasion and necrosis are absent in reported cases."
  ],
  "histology": [
   "Short fascicles of fusiform cells with scant to moderate lightly eosinophilic cytoplasm.",
   "Residual seminiferous tubules may be surrounded, particularly at the periphery.",
   "Broad fascicles, cigar-shaped nuclei, and perinuclear vacuoles of leiomyoma are absent."
  ],
  "ihc": [
   "Actin, S100, FOXL2, SF1, vimentin, and desmin are reported positive.",
   "Inhibin may be focal.",
   "SOX9 is negative; fibroma-like hyaline collagen plaques are absent."
  ],
  "molecular": [
   "No diagnostic molecular alteration is established."
  ],
  "reporting": [
   "Small indolent tumors; orchiectomy is adequate; all reported cases are benign.",
   "Staging is not clinically relevant."
  ],
  "differential": [
   [
    "Leiomyoma",
    "Broad intersecting fascicles, cigar-shaped nuclei, and perinuclear vacuoles; usually lacks S100/FOXL2 coexpression."
   ],
   [
    "Fibroma",
    "Collagen bundles and hyaline plaques; SOX9 may be positive."
   ],
   [
    "Sertoli cell tumor",
    "Shows recognizable sex cord differentiation and a different architectural pattern."
   ]
  ],
  "pitfalls": [
   "The essential pattern is a pure spindle-cell neoplasm with both actin and S100 positivity."
  ]
 },
 {
  "id": "scst-nos",
  "organ": "scst",
  "name": "Sex cord-stromal tumor, NOS",
  "group": "Sex cord-stromal tumor",
  "tag": "Usually benign in children; malignant cases occur in adults",
  "site": "Testis; children and adults",
  "clinical": [
   "Approximately half occur in children; the remainder occur in men of any age.",
   "Usually presents as a painless intratesticular mass.",
   "About 50% occur in children; the rest in men of any age."
  ],
  "gross": [
   "Well circumscribed, solid, white to yellow."
  ],
  "criteria": [
   "Tumor with incomplete or undifferentiated sex cord-stromal elements.",
   "Specific Sertoli, Leydig, granulosa, or other defined tumors must be excluded.",
   "Assess invasive margins, vascular invasion, atypia, mitotic activity, necrosis, and size."
  ],
  "histology": [
   "Variable epithelioid, ovoid, or spindle cells in nests, compact sheets, or fascicles.",
   "Reticulin fibers typically surround aggregates of cells rather than individual cells.",
   "Marked pleomorphism is uncommon in clinically benign tumors."
  ],
  "ihc": [
   "SF1, desmin, vimentin, actin, S100, CD99, FOXL2, inhibin, and calretinin may be positive.",
   "Cytokeratins are generally negative in neoplastic cells, with rare focal staining.",
   "IHC supports lineage but does not reliably distinguish NOS from other sex cord-stromal tumors."
  ],
  "molecular": [
   "No routinely useful defining molecular test is established."
  ],
  "reporting": [
   "Almost always benign in children; malignant cases occur in adults."
  ],
  "differential": [
   [
    "Fibroma-thecoma group",
    "Reticulin may surround individual cells; correlate with collagenous or lipid-rich morphology."
   ],
   [
    "Sertoli/Leydig/granulosa cell tumor",
    "A specific line of differentiation should be recognizable morphologically and supported by IHC."
   ],
   [
    "Myoid gonadal stromal tumor",
    "Pure spindle-cell morphology with actin and S100 coexpression."
   ]
  ],
  "pitfalls": [
   "Do not use NOS until specific sex cord-stromal entities have been excluded.",
   "Metastasis is the definitive criterion of malignancy; histologic risk features are not perfectly predictive."
  ]
 },
 {
  "id": "serous-cyst",
  "organ": "adnexa",
  "name": "Serous Cystadenoma",
  "group": "Ovarian-type epithelial",
  "tag": "Benign",
  "site": "Testis or paratestis; cystic",
  "clinical": [
   "Adults, 35–73 years.",
   "Testis or paratestis.",
   "Usually cystic; may cause mass-effect symptoms or be incidental.",
   "Rare; age 35–73 years."
  ],
  "gross": [
   "Circumscribed cystic lesion, about 35 mm."
  ],
  "criteria": [
   "Cystic lesion lined by a single layer of bland cuboidal or ciliated columnar epithelium.",
   "No epithelial stratification, significant atypia, or mitotic activity.",
   "No stromal invasion."
  ],
  "histology": [
   "Cysts contain serous fluid.",
   "Lining cells have abundant pale cytoplasm and bland nuclei."
  ],
  "ihc": [
   "Positive: pancytokeratin, CK7, WT1, PAX8, ER, and PR.",
   "Negative: calretinin and OCT3/4.",
   "Ki-67 is low."
  ],
  "molecular": [
   "No diagnostically relevant molecular alteration is established."
  ],
  "reporting": [
   "Benign; excision is curative."
  ],
  "differential": [
   [
    "Reactive mesothelial hyperplasia",
    "Usually lacks the characteristic Müllerian-type ciliated epithelial lining; calretinin positivity and PAX8 negativity favor mesothelial differentiation."
   ]
  ],
  "pitfalls": [
   "Do not overcall focal epithelial crowding without stratification, atypia, or invasion."
  ]
 },
 {
  "id": "serous-bl",
  "organ": "adnexa",
  "name": "Serous Tumor of Borderline Malignancy",
  "group": "Ovarian-type epithelial",
  "tag": "Noninvasive; borderline",
  "site": "Paratesticular or intratesticular",
  "clinical": [
   "Reported age range: 14–68 years, including children.",
   "Testis or paratestis; may be intratesticular or paratesticular.",
   "Presents as a mass.",
   "Uncommon; wide age range (14–68 years), including children."
  ],
  "gross": [
   "Paratesticular mass or intratesticular solid mass or cyst with luminal excrescences."
  ],
  "criteria": [
   "Hierarchically branching papillae with fibrovascular cores.",
   "Papillae are lined by stratified serous epithelium with mild to moderate atypia.",
   "No destructive stromal invasion."
  ],
  "histology": [
   "Irregular papillary formations show hierarchical branching.",
   "Stratified ciliated columnar cells have eosinophilic cytoplasm, dense chromatin, and prominent nucleoli.",
   "Mitoses are rare; psammoma bodies are uncommon."
  ],
  "ihc": [
   "Positive: pancytokeratin, CK7, WT1, PAX8, ER, PR, CA125, CEA, and CK5/6.",
   "Negative: calretinin, CK20, OCT3/4, and TTF1.",
   "Ki-67 is low."
  ],
  "molecular": [
   "BRAF mutations are reported in approximately 50% of cases; testing is not required for routine diagnosis."
  ],
  "reporting": [
   "No metastasis reported; conservative treatment has been used in children.",
   "No AJCC staging system."
  ],
  "differential": [
   [
    "Reactive mesothelial hyperplasia",
    "Usually lacks the organized hierarchical papillary proliferation; correlate with mesothelial markers."
   ],
   [
    "Well-differentiated papillary mesothelial tumor",
    "Mesothelial phenotype (calretinin, WT1, D2-40) and absence of Müllerian markers such as PAX8/ER favor mesothelial lineage."
   ],
   [
    "Epithelioid mesothelioma",
    "Invasion, cytologic atypia, and BAP1 loss and/or CDKN2A homozygous deletion support malignancy."
   ]
  ],
  "pitfalls": [
   "The defining distinction from mesothelial proliferations is the Müllerian-type epithelial phenotype together with the papillary architecture."
  ]
 },
 {
  "id": "serous-ca",
  "organ": "adnexa",
  "name": "Serous Cystadenocarcinoma",
  "group": "Ovarian-type epithelial",
  "tag": "Malignant",
  "site": "Paratesticular or intratesticular",
  "clinical": [
   "Reported age range: 7–67 years.",
   "Testis or paratestis.",
   "Presents with testicular enlargement from a solid or cystic mass.",
   "Uncommon; age 7–67 years."
  ],
  "gross": [
   "Solid or cystic with excrescences; gray-white, yellow, or tan; 15–115 mm."
  ],
  "criteria": [
   "Serous-type epithelial neoplasm with unequivocal stromal invasion.",
   "Infiltrative papillary, tubular, or cribriform growth, often with desmoplasia.",
   "Exclude mesothelioma, rete testis carcinoma, epididymal carcinoma, and metastasis."
  ],
  "histology": [
   "Usually low-grade serous morphology; high-grade cases are uncommon.",
   "Papillary, tubular, or cribriform structures infiltrate desmoplastic stroma.",
   "Psammoma bodies may be present; an associated serous borderline component may be identified."
  ],
  "ihc": [
   "Positive: PAX8, pancytokeratin, CK7, CK8/18, EMA, WT1, ER, BerEP4, and CA125.",
   "Negative: calretinin, CK20, inhibin, PLAP, CD30, OCT4, and AFP."
  ],
  "molecular": [
   "No diagnostically relevant molecular alteration is established."
  ],
  "reporting": [
   "Most reported cases are low grade, but metastasis can occur and carries an unfavorable prognosis.",
   "No AJCC staging system."
  ],
  "differential": [
   [
    "Mesothelioma",
    "Mesothelial markers (calretinin, D2-40, WT1) support mesothelioma; PAX8 and ER support serous carcinoma."
   ],
   [
    "Adenocarcinoma of rete testis",
    "A hilar-centered tumor with transition from rete epithelium favors rete carcinoma; PAX8 may be positive in both."
   ],
   [
    "Adenocarcinoma of epididymis",
    "Establish an epididymal epicenter and exclude metastatic disease."
   ],
   [
    "Metastatic serous carcinoma",
    "Clinical history and imaging are essential; primary adnexal serous tumors are exceptionally rare."
   ]
  ],
  "pitfalls": [
   "Invasion, rather than cytologic atypia alone, separates carcinoma from a borderline serous tumor."
  ]
 },
 {
  "id": "muc-cyst",
  "organ": "adnexa",
  "name": "Mucinous Cystadenoma",
  "group": "Ovarian-type epithelial",
  "tag": "Benign",
  "site": "Testis, paratestis, and spermatic cord",
  "clinical": [
   "Reported age range: 11–78 years.",
   "Testis, paratestis, or spermatic cord.",
   "Usually painless testicular enlargement; occasionally pain, heaviness, or incidental detection.",
   "Extremely rare; age 11–78 years."
  ],
  "gross": [
   "Unilateral, unilocular or multilocular, well demarcated with a fibrotic wall; mucoid or watery contents; 10–90 mm."
  ],
  "criteria": [
   "Cystic tumor lined by a single layer of mucinous columnar epithelium.",
   "No significant atypia, architectural complexity, necrosis, or stromal invasion.",
   "No teratomatous elements or background germ cell neoplasia in situ (GCNIS); extensive sampling is important."
  ],
  "histology": [
   "Lining resembles intestinal, gastric, or cervical mucosa.",
   "Scattered goblet cells may be present.",
   "Mucin extravasation and mixed inflammation may occur; invasion is absent."
  ],
  "ihc": [
   "Columnar cells may express CK20 and CDX2; CK7 is variable.",
   "Goblet cells express MUC2.",
   "Scattered chromogranin-positive neuroendocrine cells may be present."
  ],
  "molecular": [
   "Absence of 12p gain can help exclude a postpubertal teratoma when the distinction is clinically relevant; it is not a defining alteration of cystadenoma."
  ],
  "reporting": [
   "Benign in the few reported cases.",
   "Staging is not clinically relevant."
  ],
  "differential": [
   [
    "Mucinous borderline tumor",
    "Shows epithelial stratification, cytologic atypia, and complex papillary architecture."
   ],
   [
    "Mucinous component of postpubertal teratoma",
    "Look for teratomatous elements or background GCNIS; 12p gain supports a postpubertal germ cell tumor."
   ],
   [
    "Metastatic gastrointestinal adenocarcinoma",
    "Clinical and radiologic correlation is required, especially when atypia or invasion is present."
   ]
  ],
  "pitfalls": [
   "Extensive sampling is needed before diagnosing a primary benign mucinous cystadenoma."
  ]
 },
 {
  "id": "muc-bl",
  "organ": "adnexa",
  "name": "Mucinous Borderline Tumor",
  "group": "Ovarian-type epithelial",
  "tag": "Noninvasive; borderline",
  "site": "Testis and paratestis",
  "clinical": [
   "Reported age range: 42–69 years.",
   "Testis or paratestis.",
   "Usually presents with painless or occasionally painful testicular swelling.",
   "Very rare; age 42–69 years."
  ],
  "gross": [
   "Unilateral cystic and solid mass, 13–145 mm; smooth external surface; fibrotic, hemorrhagic, and mucoid cut surface."
  ],
  "criteria": [
   "Noninvasive mucinous neoplasm with cytologic atypia and architectural complexity.",
   "Complex papillary projections and epithelial stratification are present.",
   "Any microinvasive focus is less than 5 mm in linear extent; exclude GCNIS and germ cell tumor."
  ],
  "histology": [
   "Usually cystic with papillary projections lined by gastrointestinal-type epithelium.",
   "Mild to moderate atypia is typical; severe atypia may qualify as intraepithelial carcinoma.",
   "Goblet cells, mucin extravasation, inflammation, dystrophic calcification, or metaplastic ossification may occur."
  ],
  "ihc": [
   "CK20 is commonly positive.",
   "CK7 and CDX2 are variable."
  ],
  "molecular": [
   "No specific molecular alteration is established; absence of 12p gain may help exclude a postpubertal teratoma."
  ],
  "reporting": [
   "Excellent prognosis, even with microinvasion or intraepithelial carcinoma; no malignant behavior in well-documented cases.",
   "No AJCC staging system."
  ],
  "differential": [
   [
    "Mucinous cystadenoma",
    "Lacks significant atypia, epithelial stratification, and complex architecture."
   ],
   [
    "Mucinous cystadenocarcinoma",
    "Shows destructive stromal invasion measuring at least 5 mm in linear extent."
   ],
   [
    "Metastatic gastrointestinal tumor",
    "May share the same intestinal immunophenotype; imaging and/or endoscopy may be necessary."
   ],
   [
    "Somatic malignancy in a germ cell tumor",
    "Look for GCNIS, teratomatous elements, or 12p gain."
   ]
  ],
  "pitfalls": [
   "Microinvasion is defined by each invasive focus measuring less than 5 mm in linear extent."
  ]
 },
 {
  "id": "muc-ca",
  "organ": "adnexa",
  "name": "Mucinous Cystadenocarcinoma",
  "group": "Ovarian-type epithelial",
  "tag": "Malignant",
  "site": "Testis and paratestis",
  "clinical": [
   "Reported age range: 42–81 years.",
   "Testis or paratestis.",
   "Presents with painful or painless testicular enlargement; ulceration or erectile dysfunction is occasional.",
   "Very rare; age 42–81 years."
  ],
  "gross": [
   "Usually unilateral solid or partly cystic mass with mucoid cut surface; hemorrhage and necrosis may occur; 10–90 mm."
  ],
  "criteria": [
   "Invasive mucinous carcinoma with cytologic atypia and architectural complexity.",
   "Back-to-back cribriform glands and papillary structures with destructive stromal invasion.",
   "Invasion measures at least 5 mm in linear extent; exclude metastasis and germ cell tumor-associated somatic malignancy."
  ],
  "histology": [
   "Cuboidal to columnar mucin-producing cells show mild to severe atypia.",
   "Back-to-back cribriform glands and papillary structures are characteristic.",
   "Goblet cells and mucin pools containing atypical cells may be present; benign or borderline areas may coexist."
  ],
  "ihc": [
   "Typically positive: CK20, CDX2, and MUC2; CK7 is variable."
  ],
  "molecular": [
   "12p gain testing can help identify a somatic carcinoma arising in a postpubertal teratoma; no defining molecular alteration is established for primary mucinous cystadenocarcinoma."
  ],
  "reporting": [
   "Can metastasize distantly; metastatic disease has a poor prognosis.",
   "No AJCC staging system."
  ],
  "differential": [
   [
    "Metastatic gastrointestinal adenocarcinoma",
    "Can be immunophenotypically indistinguishable; radiologic and endoscopic evaluation may be required."
   ],
   [
    "Mesothelioma with mucinous differentiation",
    "Calretinin, WT1, and CK5/6 support mesothelial differentiation."
   ],
   [
    "Somatic malignancy in a germ cell tumor",
    "Assess for GCNIS and teratomatous elements; 12p gain supports postpubertal germ cell tumor origin."
   ]
  ],
  "pitfalls": [
   "Do not diagnose a primary adnexal primary solely from intestinal morphology and CK20/CDX2 positivity; metastatic gastrointestinal carcinoma must be excluded."
  ]
 },
 {
  "id": "endometrioid",
  "organ": "adnexa",
  "name": "Endometrioid Tumors",
  "group": "Ovarian-type epithelial",
  "tag": "Spectrum: borderline to malignant; stromal tumors also described",
  "site": "Intratesticular or paratesticular (one case from the appendix testis)",
  "clinical": [
   "Reported mean age: 68 years (range: 59–82 years).",
   "Intratesticular or paratesticular; one reported case arose in the appendix testis.",
   "Usually scrotal swelling; endometriosis may be mass-like or incidental.",
   "Very rare: only four epithelial tumors reported (one borderline, three carcinomas), plus endometriosis and one endometrial stromal sarcoma."
  ],
  "gross": [
   "Solid and/or cystic, 30–90 mm; the stromal sarcoma was firm and multinodular (20 mm)."
  ],
  "criteria": [
   "Establish endometrioid epithelial or endometrial stromal differentiation.",
   "Borderline epithelial tumors show atypical proliferation; carcinomas show confluent/maze-like or complex papillary growth.",
   "Endometrial stromal sarcoma shows endometrial stromal-type cells in an infiltrative multinodular pattern.",
   "Exclude metastasis or direct extension from adjacent organs."
  ],
  "histology": [
   "Endometriosis-like lesions show endometrioid glands and stroma surrounded by smooth muscle bundles.",
   "Borderline tumors are typically cystic with papillary architecture.",
   "Carcinomas show glandular, papillary, cribriform, or solid growth with variable atypia; squamous differentiation may occur.",
   "Low-grade endometrial stromal sarcoma resembles proliferative-phase endometrial stroma and grows in an infiltrative multinodular pattern."
  ],
  "ihc": [
   "Epithelial tumors: CK7, PAX8, ER, and PR positive; CK20, CDX2, and GPC3 negative.",
   "Endometrial stromal sarcoma: CD10, IFITM1, vimentin, ER, and PR positive."
  ],
  "molecular": [
   "JAZF1::SUZ12 fusion was reported in one paratesticular low-grade endometrial stromal sarcoma; it is not an established routine test for the epithelial tumors."
  ],
  "reporting": [
   "No metastasis reported in the few cases.",
   "No AJCC staging system."
  ],
  "differential": [
   [
    "Metastatic upper gastrointestinal or colorectal carcinoma",
    "Often CK20/CDX2 positive; correlate clinically and radiologically."
   ],
   [
    "Endometrioid-type yolk sac tumor",
    "GPC3 and CDX2 positivity favors yolk sac tumor."
   ],
   [
    "Rete testis adenocarcinoma",
    "Usually centered in the testicular hilum; demonstrate or seek transition from rete epithelium."
   ],
   [
    "Other ovarian-type epithelial tumors",
    "Use morphology and the CK7/PAX8/ER/PR profile to classify the epithelial differentiation."
   ]
  ],
  "pitfalls": [
   "Keep epithelial endometrioid tumors separate from endometrial stromal sarcoma; their morphology and ancillary profiles differ."
  ]
 },
 {
  "id": "clearcell",
  "organ": "adnexa",
  "name": "Clear Cell Adenocarcinoma",
  "group": "Ovarian-type epithelial",
  "tag": "Malignant",
  "site": "Intratesticular or paratesticular",
  "clinical": [
   "Reported age range: 43–71 years (mean: 52 years).",
   "Intratesticular or paratesticular.",
   "Presents as a mass, sometimes with local or abdominal pain.",
   "Very rare; only three cases reported."
  ],
  "gross": [
   "Solid or cystic with a hemorrhagic cut surface."
  ],
  "criteria": [
   "Müllerian-type malignant epithelial tumor with clear and/or hobnail cells.",
   "Solid, tubulocystic, or complex papillary architecture.",
   "Exclude metastatic renal cell carcinoma and mesothelioma."
  ],
  "histology": [
   "Polygonal, columnar, or hobnail cells have clear cytoplasm.",
   "Growth may be solid, tubulocystic, or papillary.",
   "Nuclear atypia may be mild to moderate and mitotic activity may be low despite a high Ki-67 index."
  ],
  "ihc": [
   "Positive: CK7, EMA, PAX8, and AR.",
   "Negative: WT1, CA19-9, CK20, calretinin, D2-40, ER, and PR.",
   "Ki-67 may be high."
  ],
  "molecular": [
   "No diagnostically relevant molecular alteration is established."
  ],
  "reporting": [
   "Both aggressive and indolent courses have been reported, as well as response to radiotherapy.",
   "No AJCC staging system."
  ],
  "differential": [
   [
    "Mesothelioma",
    "Calretinin and D2-40 positivity support mesothelial lineage."
   ],
   [
    "Serous carcinoma",
    "Often shows more prominent cellular budding and more frequent psammoma bodies."
   ],
   [
    "Metastatic renal cell carcinoma",
    "Correlate with renal imaging and clinical history; use a renal cell marker panel as appropriate."
   ]
  ],
  "pitfalls": [
   "A low mitotic count does not exclude this carcinoma; the Ki-67 index may be high."
  ]
 },
 {
  "id": "brenner",
  "organ": "adnexa",
  "name": "Brenner Tumor",
  "group": "Ovarian-type epithelial",
  "tag": "Benign, borderline, or malignant",
  "site": "Intratesticular or paratesticular",
  "clinical": [
   "Reported mean age: 53 years.",
   "Intratesticular or paratesticular.",
   "Presents with scrotal swelling, sometimes with tenderness.",
   "Very rare: seven benign cases and one malignant case reported."
  ],
  "gross": [
   "Solid and fibromatous, 27–73 mm; a cystic example has been described."
  ],
  "criteria": [
   "Urothelial-type epithelial nests or papillary proliferation within fibromatous stroma.",
   "Classify by invasion: absent in benign and borderline tumors; present in malignant tumors.",
   "Malignant tumors are usually associated with a benign or borderline component."
  ],
  "histology": [
   "Benign: bland urothelial-type nests with elongated grooved nuclei in dense fibromatous stroma.",
   "Borderline: papillary atypical urothelial-type epithelium in cystic spaces or crowded nests without stromal invasion.",
   "Malignant: invasive nests of highly atypical urothelial-type cells with frequent mitoses."
  ],
  "ihc": [
   "Reported ovarian counterpart: CK7, GATA3, p63, and uroplakin positive.",
   "Reported ovarian counterpart: CK20, PAX8, WT1, ER, and PR negative."
  ],
  "molecular": [
   "No diagnostically relevant molecular alteration is established."
  ],
  "reporting": [
   "Benign tumors have a favorable course; the malignant case had nodal metastasis with survival > 2 years.",
   "No AJCC staging system."
  ],
  "differential": [
   [
    "Metastatic urothelial carcinoma",
    "Look for a primary urinary tract tumor and absence of a characteristic associated Brenner component."
   ],
   [
    "Other ovarian-type epithelial tumors",
    "Brenner tumor shows urothelial-type nests and dense fibromatous stroma rather than serous or mucinous epithelium."
   ]
  ],
  "pitfalls": [
   "Do not use cytologic atypia alone to classify a borderline or malignant Brenner tumor; invasion is decisive for malignancy."
  ]
 },
 {
  "id": "rete-adenoma",
  "organ": "adnexa",
  "name": "Adenoma of the Collecting Ducts and Rete Testis",
  "group": "Rete testis / collecting ducts",
  "tag": "Benign",
  "site": "Rete testis (mediastinum testis)",
  "clinical": [
   "Reported age range: 12–79 years.",
   "Centered in the rete testis at the testicular hilum.",
   "Usually a unilateral painless mass or incidental finding.",
   "Rare (< 15 well-described cases); age 12–79 years."
  ],
  "gross": [
   "Circumscribed cystic, mixed, or solid lesion in the hilar aspect of the testis; 10–55 mm."
  ],
  "criteria": [
   "Rete testis epicenter.",
   "Multicystic and/or solid lesion composed of dilated glands, papillae, and/or tubules in fibrous stroma.",
   "Bland nuclei, rare mitoses, and no destructive invasion."
  ],
  "histology": [
   "Usually cystadenomatous, with variably dilated cystic spaces lined by bland cuboidal to low columnar cells; cilia may be present.",
   "Transition to normal rete testis epithelium is a useful clue.",
   "Stratification, tufting, budding, and papillary structures may occur without significant atypia or invasion.",
   "Fibrous stroma may be prominent (cystadenofibroma pattern)."
  ],
  "ihc": [
   "No specific diagnostic immunophenotype is established in the described entity."
  ],
  "molecular": [
   "No diagnostically relevant molecular alteration is established."
  ],
  "reporting": [
   "All reported cases were benign."
  ],
  "differential": [
   [
    "Adenocarcinoma of rete testis",
    "Shows atypia, infiltrative growth, desmoplasia, and often necrosis."
   ],
   [
    "Sertoli cell tumor",
    "Sertoliform cystadenoma is now classified as a Sertoli cell tumor; assess sex cord stromal differentiation."
   ],
   [
    "Metastatic carcinoma",
    "A hilar epicenter and transition from normal rete epithelium support a primary rete lesion."
   ]
  ],
  "pitfalls": [
   "Sertoliform cystadenoma should be classified with Sertoli cell tumors rather than as a rete adenoma."
  ]
 },
 {
  "id": "rete-ca",
  "organ": "adnexa",
  "name": "Adenocarcinoma of the Collecting Ducts and Rete Testis",
  "group": "Rete testis / collecting ducts",
  "tag": "Malignant",
  "site": "Rete testis (testicular hilum)",
  "clinical": [
   "Usually adults; reported age range is broad.",
   "Centered in the testicular hilum/rete testis.",
   "Presents with a mass and/or pain, sometimes with hydrocele; local spread and nodal metastases are common.",
   "Exceedingly rare; mostly adults.",
   "Metastasis to the rete testis is more common than primary carcinoma (common primaries: prostate, lung, melanoma, colon, kidney)."
  ],
  "gross": [
   "Hilar solid and cystic mass, usually large (20–90 mm); extension to spermatic cord and overlying skin with satellite nodules is common."
  ],
  "criteria": [
   "Tumor centered in the testicular hilum and arising from rete epithelium.",
   "Malignant gland-forming neoplasm with infiltrative growth.",
   "Exclude other testicular/paratesticular primaries and metastasis."
  ],
  "histology": [
   "Papillary, solid, glandular, cribriform, or glomeruloid patterns may be present.",
   "Cuboidal to columnar cells show nuclear pseudostratification and cytologic atypia.",
   "Desmoplasia and necrosis are common.",
   "Transition from normal to neoplastic rete epithelium is helpful when identifiable."
  ],
  "ihc": [
   "Positive: CK7, AE1/AE3, EMA, vimentin, PAX8, and BerEP4.",
   "No specific lineage marker for rete epithelium is established."
  ],
  "molecular": [
   "No diagnostically relevant molecular alteration is established."
  ],
  "reporting": [
   "Poor prognosis: 5-year survival about 15%; diameter > 50 mm at presentation is adverse.",
   "No AJCC staging system."
  ],
  "differential": [
   [
    "Mesothelioma",
    "Use mesothelial markers and BAP1/CDKN2A assessment."
   ],
   [
    "Ovarian-type epithelial tumors",
    "PAX8 can overlap; correlate with morphology, site, and lineage markers such as WT1/ER or intestinal markers."
   ],
   [
    "Epididymal adenocarcinoma",
    "Establish the epicenter in the epididymis rather than the testicular hilum."
   ],
   [
    "Metastatic adenocarcinoma",
    "Clinical history and imaging are essential; bilateral disease, lymphovascular invasion, and interstitial growth raise concern for metastasis."
   ],
   [
    "Malignant Sertoli cell tumor",
    "Use sex cord stromal markers and morphology to exclude sex cord differentiation."
   ]
  ],
  "pitfalls": [
   "PAX8 positivity is not specific for rete origin; diagnosis requires a convincing hilar epicenter and exclusion of metastasis."
  ]
 },
 {
  "id": "adenomatoid",
  "organ": "adnexa",
  "name": "Adenomatoid Tumor",
  "group": "Paratesticular mesothelial",
  "tag": "Benign",
  "site": "Epididymis (mostly tail), spermatic cord, tunica albuginea or vaginalis",
  "clinical": [
   "Predominantly adults, especially in the fourth decade; any age can occur.",
   "Usually epididymis; also tunica vaginalis and other paratesticular sites.",
   "Usually a small, solitary, unilateral, well-circumscribed mass; often incidental.",
   "One third of all adnexal tumors and 60% of benign adnexal tumors; mainly the fourth decade."
  ],
  "gross": [
   "Solitary, unilateral, well-circumscribed round to oval mass, usually < 20 mm (rarely 50 mm); white to gray or tan.",
   "In the tunica it may be plaque-like and appear to infiltrate the parenchyma."
  ],
  "criteria": [
   "Paratesticular location, most often epididymal.",
   "Bland gland-like or vascular-like spaces lined by mesothelial cells.",
   "Mesothelial immunophenotype with retained BAP1."
  ],
  "histology": [
   "Rounded nodule composed of tubules and slit-like or microcystic spaces.",
   "Attenuated to columnar cells form thin bridging strands across lumina.",
   "Intracytoplasmic vacuoles and solid cords/clusters may occur.",
   "Fibrous, fibromuscular, or collagenous stroma; lymphoid aggregates are common.",
   "Infarction may produce regenerative atypia and mitotic activity."
  ],
  "ihc": [
   "Positive: pancytokeratin, CAM5.2, CK7, calretinin, WT1, HBME1, BAP1, L1CAM, and podoplanin.",
   "CK5/6 and h-caldesmon are variable.",
   "Negative: endothelial markers, CEA, BerEP4, inhibin, and CD15.",
   "BAP1 expression is retained."
  ],
  "molecular": [
   "TRAF7 missense mutations are characteristic; L1CAM immunoreactivity can highlight this pathway.",
   "No homozygous CDKN2A deletion is expected."
  ],
  "reporting": [
   "Benign; resection is curative."
  ],
  "differential": [
   [
    "Lymphangioma",
    "Endothelial markers (CD31, CD34, ERG) are positive in lymphangioma; adenomatoid tumor is keratin-positive and mesothelial-marker positive."
   ],
   [
    "Mesothelioma",
    "Adenomatoid tumor is circumscribed and bland; mesothelioma shows destructive invasion and may lose BAP1 or CDKN2A."
   ],
   [
    "Metastatic signet-ring cell carcinoma",
    "Usually lacks the full mesothelial marker profile and may express epithelial carcinoma markers such as CEA."
   ]
  ],
  "pitfalls": [
   "Do not mistake infarct-related regenerative atypia for malignancy; assess the overall circumscribed architecture and retained BAP1."
  ]
 },
 {
  "id": "wdpmt",
  "organ": "adnexa",
  "name": "Well-Differentiated Papillary Mesothelial Tumor",
  "group": "Paratesticular mesothelial",
  "tag": "Indolent; papillary noninvasive lesion",
  "site": "Tunica vaginalis (hydrocele sac)",
  "clinical": [
   "Reported age range: 18–70 years.",
   "Arises from tunica vaginalis, usually within a hydrocele sac.",
   "Often associated with hydrocele; rarely presents as a discrete scrotal mass.",
   "Very rare; age 18–70 years; some cases related to asbestos exposure."
  ],
  "gross": [
   "Solitary papillary nodules within a hydrocele sac, 3–30 mm; multifocality is rare."
  ],
  "criteria": [
   "Solitary papillary lesion arising from tunica vaginalis.",
   "Papillae are lined by a single layer of bland mesothelial cells.",
   "Absent or minimal stromal invasion; retained BAP1 and no CDKN2A homozygous deletion."
  ],
  "histology": [
   "Papillary structures have stromal cores and a single row of bland cuboidal cells.",
   "Nuclear pseudoinclusions are usually present.",
   "Mitoses are absent or exceptional.",
   "Complex architecture or increased mitotic activity argues against this diagnosis."
  ],
  "ihc": [
   "Positive: calretinin, WT1, HBME1, D2-40, pancytokeratin, CK7, and CAM5.2.",
   "BAP1 is retained; CDKN2A homozygous deletion is absent.",
   "BerEP4 may be focally positive; CEA and CD15 are negative."
  ],
  "molecular": [
   "BAP1 is retained; CDKN2A homozygous deletion and BRAF p.V600E mutation are not characteristic."
  ],
  "reporting": [
   "Indolent so far, but follow-up is limited, so WHO5 hesitates to call it benign.",
   "Local excision is curative; orchiectomy for larger tumors; close follow-up recommended."
  ],
  "differential": [
   [
    "Reactive mesothelial hyperplasia",
    "Usually lacks a discrete papillary neoplasm with fibrovascular cores."
   ],
   [
    "Epithelioid mesothelioma",
    "Destructive invasion, cytologic atypia, and BAP1 loss and/or CDKN2A deletion support mesothelioma."
   ],
   [
    "Serous borderline tumor",
    "PAX8/ER positivity and calretinin negativity favor Müllerian-type serous tumor."
   ]
  ],
  "pitfalls": [
   "Cytology alone cannot establish this diagnosis; architecture and invasion must be assessed in tissue."
  ]
 },
 {
  "id": "mesothelioma",
  "organ": "adnexa",
  "name": "Mesothelioma of the Tunica Vaginalis",
  "group": "Paratesticular mesothelial",
  "tag": "Malignant",
  "site": "Tunica vaginalis; may infiltrate testis and paratesticular soft tissue",
  "clinical": [
   "Usually sixth to seventh decade; occasional pediatric cases.",
   "Arises from tunica vaginalis and may extend into testis and paratesticular soft tissue.",
   "Often presents with hydrocele; may be a palpable mass or incidental finding.",
   "Under 1% of all mesotheliomas; sixth to seventh decade, rarely in children."
  ],
  "gross": [
   "Thickened tunica vaginalis with white, tan, or hemorrhagic nodules studding the surface and surrounding the testis; hydrocele with nodules.",
   "Usually invades the parenchyma, appendages, and soft tissue."
  ],
  "criteria": [
   "Tunica vaginalis-centered malignant mesothelial neoplasm.",
   "Predominantly papillary, tubular, or tubulopapillary growth with stromal invasion; sarcomatoid or biphasic patterns may occur.",
   "Positive mesothelial markers; BAP1 loss and/or CDKN2A homozygous deletion are supportive."
  ],
  "histology": [
   "Usually epithelioid with papillary, tubular, and/or tubulopapillary architecture; solid areas may occur.",
   "Desmoplasia, moderate to marked pleomorphism, and mitotic activity are present.",
   "Necrosis is common in high-grade tumors.",
   "Approximately one third show biphasic epithelioid and sarcomatoid morphology; purely sarcomatoid tumors are rare.",
   "Mesothelioma in situ may line the tunica vaginalis."
  ],
  "ihc": [
   "Positive: calretinin, podoplanin (D2-40), HBME1, WT1, thrombomodulin, pancytokeratin, and CK7.",
   "CK20 and CEA are negative; BerEP4 may be weak/focal.",
   "BAP1 loss and MTAP loss support malignancy; CDKN2A deletion can be assessed by FISH."
  ],
  "molecular": [
   "BAP1 alterations/loss and CDKN2A homozygous deletion are diagnostically useful; MTAP loss by IHC can serve as a surrogate for CDKN2A deletion.",
   "Germline BAP1 mutations have been reported."
  ],
  "reporting": [
   "Recurrences are typically local (scar) within the first 2 years; aggressive local treatment is suggested.",
   "Metastases involve retroperitoneal or inguinal nodes and distant sites (brain, lung, bone); responses to RPLND, chemotherapy, and radiation are disappointing.",
   "No AJCC or UICC staging system."
  ],
  "differential": [
   [
    "Reactive/atypical mesothelial hyperplasia",
    "Lacks destructive invasion and usually retains BAP1/MTAP without CDKN2A homozygous deletion."
   ],
   [
    "Well-differentiated papillary mesothelial tumor",
    "Bland single-layer papillae without destructive invasion; BAP1 retained."
   ],
   [
    "Ovarian-type epithelial tumor",
    "PAX8 and ER support Müllerian differentiation; mesothelioma expresses mesothelial markers."
   ],
   [
    "Metastatic carcinoma",
    "Use clinical history, imaging, and a lineage-directed IHC panel."
   ]
  ],
  "pitfalls": [
   "Demonstrate invasion whenever possible; cytologic atypia and mesothelial-marker positivity alone are insufficient to distinguish malignancy from benign/borderline mesothelial proliferations."
  ]
 },
 {
  "id": "epi-cyst",
  "organ": "adnexa",
  "name": "Cystadenoma of the Epididymis",
  "group": "Epididymal",
  "tag": "Benign",
  "site": "Epididymis (usually caput)",
  "clinical": [
   "Age distribution is not well established.",
   "Usually located in the head (caput) of the epididymis.",
   "May present with a scrotal mass, infertility, or pain; bilateral cases occur."
  ],
  "gross": [
   "Smooth cyst; unilocular or multilocular with clear fluid."
  ],
  "criteria": [
   "Epididymal-centered tubular and cystic lesion, sometimes with papillary areas.",
   "Single layer of bland tall columnar cells with eosinophilic cytoplasm.",
   "No mitoses, necrosis, pleomorphism, or other malignant features."
  ],
  "histology": [
   "Unilocular or multilocular cyst with a smooth surface and clear fluid.",
   "Tubules and cysts are lined by bland tall columnar epithelium.",
   "Papillary, microcystic, cribriform, or microglandular areas may occur without atypia."
  ],
  "ihc": [
   "No specific immunophenotype is established.",
   "PSA and PAP are negative, helping exclude prostatic carcinoma."
  ],
  "molecular": [
   "No diagnostically relevant molecular alteration is established."
  ],
  "reporting": [
   "Benign; excision is curative."
  ],
  "differential": [
   [
    "Papillary cystadenoma of the epididymis",
    "Shows cuboidal clear cells and papillary fronds; often associated with VHL."
   ],
   [
    "Metastatic prostatic carcinoma",
    "May mimic microglandular/cribriform areas but shows atypia/prominent nucleoli and PSA/PAP positivity."
   ],
   [
    "Epididymal adenocarcinoma",
    "Shows cytologic malignancy and infiltrative growth."
   ]
  ],
  "pitfalls": [
   "The distinction from papillary cystadenoma rests on tall eosinophilic columnar cells rather than bland cuboidal clear cells."
  ]
 },
 {
  "id": "epi-pap",
  "organ": "adnexa",
  "name": "Papillary Cystadenoma of the Epididymis",
  "group": "Epididymal",
  "tag": "Benign",
  "site": "Epididymis (head)",
  "clinical": [
   "Most often third decade; reported range: 12–81 years.",
   "Usually head of epididymis.",
   "Painless, slowly growing scrotal mass; may be found during VHL or infertility workup.",
   "Bilateral tumors are strongly associated with von Hippel–Lindau (VHL) syndrome.",
   "Sporadic or VHL-associated: 60% unilateral and 40% bilateral; about one third of bilateral cases are VHL-associated (20.3% of unilateral cases)."
  ],
  "gross": [
   "Circumscribed, firm, tan or gray-white with glistening cut surface; 5–80 mm."
  ],
  "criteria": [
   "Epididymal location.",
   "Papillary fronds with fibrovascular cores and bland clear epithelial cells.",
   "No significant atypia, mitoses, or necrosis.",
   "Consider VHL, particularly with bilateral lesions."
  ],
  "histology": [
   "Papillae and cysts are lined by cuboidal to columnar cells with clear or vacuolated cytoplasm.",
   "Nuclei are small and round; prominent cell borders and occasional cilia may be seen.",
   "Luminal spaces may contain homogeneous eosinophilic colloid-like material.",
   "Stroma is fibrous, sometimes with focal hyalinization."
  ],
  "ihc": [
   "Positive: cytokeratin, AE1/AE3, CK7, PAX8, and CAIX (cup-like basolateral pattern).",
   "Negative: CD10, calretinin, and WT1.",
   "PAS may highlight cytoplasmic glycogen."
  ],
  "molecular": [
   "VHL-associated cases may show 3p25–26 loss of heterozygosity and VHL gene mutations.",
   "Consider germline VHL evaluation in bilateral or syndromic cases."
  ],
  "reporting": [
   "Benign; excision is curative.",
   "Rare recurrence and two reported malignant transformations to cystadenocarcinoma."
  ],
  "differential": [
   [
    "Clear cell papillary renal cell tumor",
    "Papillary cystadenoma may resemble it; CK7 positivity with negative CD10, AMACR, and RCC marker supports epididymal papillary cystadenoma."
   ],
   [
    "Epididymal cystadenoma",
    "Tall eosinophilic columnar cells rather than cuboidal clear cells and papillary fibrovascular fronds."
   ],
   [
    "Metastatic clear cell renal cell carcinoma",
    "Assess clinical history and renal imaging; renal cell carcinoma marker profile differs."
   ]
  ],
  "pitfalls": [
   "Bilateral papillary cystadenomas should prompt evaluation for VHL syndrome."
  ]
 },
 {
  "id": "epi-ca",
  "organ": "adnexa",
  "name": "Adenocarcinoma of the Epididymis",
  "group": "Epididymal",
  "tag": "Malignant",
  "site": "Epididymis; may involve paratesticular tissue",
  "clinical": [
   "Reported age range: 24–82 years (mean: 55 years).",
   "Arises within the epididymis and may involve paratesticular tissues.",
   "Presents with scrotal mass, hydrocele, and/or pain.",
   "Only 2% of testicular appendage tumors; age 24–82 years (mean 55)."
  ],
  "gross": [
   "Gray-white and firm with necrosis and hemorrhage; cystic areas possible; 20–140 mm."
  ],
  "criteria": [
   "Epididymal epicenter.",
   "Malignant glandular neoplasm with infiltrative growth.",
   "Exclude rete testis carcinoma, ovarian-type tumors, mesothelioma, and metastatic adenocarcinoma."
  ],
  "histology": [
   "Tubular, papillary, tubulopapillary, papillary-cystic, or sheet-like undifferentiated patterns.",
   "Cuboidal to columnar cells have clear to amphophilic cytoplasm.",
   "Stromal invasion, necrosis, and psammoma bodies may be present.",
   "Clear cell or mucinous differentiation may occur."
  ],
  "ihc": [
   "Positive: EMA, CEA, PAX8, PAX2, and villin.",
   "Mucinous/clear cell variants may express CK20 and CK7.",
   "Negative: WT1, CDX2, AMACR, PSA, and RCC marker."
  ],
  "molecular": [
   "No diagnostically relevant molecular alteration is established."
  ],
  "reporting": [
   "Prognostic factors are uncertain.",
   "Radical orchiectomy with retroperitoneal lymphadenectomy has been suggested; distant metastases carry a poor outlook.",
   "No AJCC staging system."
  ],
  "differential": [
   [
    "Mesothelioma",
    "Use calretinin, WT1, D2-40, BAP1, and MTAP/CDKN2A assessment."
   ],
   [
    "Ovarian-type serous or mucinous cystadenocarcinoma",
    "Compare Müllerian or intestinal phenotype and establish the site of origin."
   ],
   [
    "Rete testis adenocarcinoma",
    "Centered in the testicular hilum rather than the epididymis."
   ],
   [
    "Metastatic adenocarcinoma",
    "Clinical history and imaging are essential; some metastatic tumors share the same immunophenotype."
   ]
  ],
  "pitfalls": [
   "PAX8/PAX2 positivity does not independently establish epididymal origin; the anatomic epicenter and exclusion of metastasis are essential."
  ]
 },
 {
  "id": "epi-scc",
  "organ": "adnexa",
  "name": "Squamous Cell Carcinoma of the Epididymis or Paratesticular Region",
  "group": "Epididymal",
  "tag": "Malignant",
  "site": "Epididymis or tunica vaginalis (chronic hydrocele)",
  "clinical": [
   "Reported age range: 27–85 years.",
   "Reported primary sites include epididymis and tunica vaginalis lining a chronic hydrocele.",
   "Presents as a hard scrotal mass, with or without hydrocele.",
   "Only four cases reported; age 27–85 years."
  ],
  "gross": [
   "Gray-white infiltrative mass with necrosis and hemorrhage; 45–110 mm."
  ],
  "criteria": [
   "Malignant squamous epithelial neoplasm with cytologic and architectural atypia.",
   "Establish an epididymal/paratesticular epicenter.",
   "Exclude direct extension from scrotal skin/adnexal carcinoma and metastasis."
  ],
  "histology": [
   "Pleomorphic squamous cells may occur singly or in groups.",
   "Keratinization, nuclear hyperchromasia, and eosinophilic to clear cytoplasm may be present.",
   "Mitoses, necrosis, and lymphovascular invasion may occur.",
   "Intercellular bridges may be inconspicuous or absent."
  ],
  "ihc": [
   "No specific immunophenotype is established in the described cases; use a squamous differentiation panel as appropriate."
  ],
  "molecular": [
   "No diagnostically relevant molecular alteration is established."
  ],
  "reporting": [
   "Aggressive: reported cases had ascites, nodal, or lung metastases and early death.",
   "No AJCC staging system."
  ],
  "differential": [
   [
    "Direct extension from scrotal skin or skin adnexal SCC",
    "Look for an epidermal/skin adnexal primary and a contiguous route of spread."
   ],
   [
    "Somatic-type malignancy in a teratoma",
    "Look for associated teratomatous elements and evidence of a germ cell tumor."
   ],
   [
    "Metastatic SCC",
    "Exclude a primary at another site by clinical and radiologic correlation."
   ]
  ],
  "pitfalls": [
   "Primary epididymal SCC is exceptionally rare; a thorough clinical search for another primary site is mandatory."
  ]
 },
 {
  "id": "epi-mnt",
  "organ": "adnexa",
  "name": "Melanotic Neuroectodermal Tumor of the Epididymis",
  "group": "Epididymal",
  "tag": "Intermediate; occasional metastasis",
  "site": "Epididymis and paratesticular tissue",
  "clinical": [
   "Usually infants in the first few months of life; reported up to 8 years.",
   "Epididymis or paratesticular tissue; occasional testicular, rete testis, or spermatic cord involvement.",
   "Firm, painless, rapidly growing scrotal mass, often with hydrocele.",
   "Childhood tumor, mostly in the first months of life (up to age 8 years)."
  ],
  "gross": [
   "Well-circumscribed firm mass, 10–50 mm; dark brown to black, cream, or gray-tan cut surface."
  ],
  "criteria": [
   "Pediatric tumor with two distinct cell populations in fibrous stroma.",
   "Large melanin-containing epithelioid cells and small hyperchromatic neuroblast-like cells.",
   "Atypical mitoses and necrosis are absent in typical cases.",
   "Catecholamine metabolites and urinary VMA/HVA may be elevated."
  ],
  "histology": [
   "Biphasic architecture: nests, cords, glands, or pseudoalveolar spaces in fibrocollagenous stroma.",
   "Large peripheral epithelioid cells have abundant eosinophilic cytoplasm and variable melanin pigment.",
   "Small central neuroblast-like cells have scant cytoplasm and hyperchromatic nuclei.",
   "Atypical mitoses and necrosis are absent in typical lesions."
  ],
  "ihc": [
   "Small cells: CD57, NSE, NB84, and synaptophysin positive; weak PAX5, S100, CD99, and calretinin may occur.",
   "Large cells: pancytokeratin, vimentin, NSE, HMB45, DBH, and EMA positive."
  ],
  "molecular": [
   "No molecular pathology data are established for genitourinary cases."
  ],
  "reporting": [
   "Borderline: about 14% show nodal metastasis (three patients alive at 28–48 months).",
   "Adverse features: predominance of neuroblast-like cells, high mitotic count and Ki-67, CD99 positivity, onset before 1 month."
  ],
  "differential": [
   [
    "Melanoma",
    "Usually lacks the characteristic biphasic epithelial/neuroblast-like pattern; correlate with melanocytic markers and morphology."
   ],
   [
    "Neuroblastoma",
    "Lacks the melanin-containing epithelioid cell population and epithelial component."
   ],
   [
    "Alveolar rhabdomyosarcoma",
    "Desmin and myogenin/MyoD1 support rhabdomyoblastic differentiation."
   ],
   [
    "Lymphoma",
    "Leukocyte markers establish hematolymphoid lineage."
   ],
   [
    "DSRCT / Ewing sarcoma",
    "Use morphology and lineage-directed immunohistochemistry/molecular testing to exclude these small round cell tumors."
   ]
  ],
  "pitfalls": [
   "The large melanin-containing cell population is essential; sparse large cells in cytology may lead to misclassification as a malignant small round cell tumor."
  ]
 }
];
