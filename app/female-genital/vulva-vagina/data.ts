export type GroupId = "squamous" | "glandular" | "vaginal" | "mesenchymal" | "other";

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
  extras: string[];
  lectureOnly: boolean;
};

export const groups: Group[] = [
  {
    "id": "squamous",
    "title": "Squamous lesions and carcinomas",
    "blurb": "HPV-associated and HPV-independent precursors and invasive SCC of the vulva and vagina; classify by p16 and p53 patterns."
  },
  {
    "id": "glandular",
    "title": "Glandular, mammary-type and adnexal tumors",
    "blurb": "Intestinal-type, Skene gland, Paget disease and mammary-type tumors, plus a lecture-only adnexal tumor."
  },
  {
    "id": "vaginal",
    "title": "Miscellaneous benign vaginal tumors",
    "blurb": "Müllerian papilloma, mixed tumor and fibroepithelial stromal polyp, with the sarcoma mimics."
  },
  {
    "id": "mesenchymal",
    "title": "Mesenchymal tumors (vulvar)",
    "blurb": "Fibroblastic, myofibroblastic and myxoid tumors of the vulva (WHO 6th ed. mesenchymal chapter); angiomyofibroblastoma and deep angiomyxoma include lecture images."
  },
  {
    "id": "other",
    "title": "Cutaneous-type tumor and other lesions from the lecture",
    "blurb": "Basal cell carcinoma (WHO) and lecture-only lesions that belong to other WHO chapters (non-neoplastic, Müllerian and sarcoma)."
  }
];

export const entities: Entity[] = [
  {
    "id": "lsil",
    "name": "Condyloma acuminatum and LSIL",
    "site": "Vulva + vagina",
    "group": "squamous",
    "clue": "Condyloma: exophytic, papillomatous, low-risk HPV 6/11. Flat LSIL: preserved maturation with koilocytosis; uncommon on the vulva, so use strict criteria.",
    "mimic": "HSIL, HPV-independent VIN, seborrheic keratosis",
    "setting": [
      "Vulva: any anogenital area; condylomata are most common on the labia minora and introitus. Lesions are often multicentric and multifocal.",
      "Vulva: condylomata present as painless papillae, bumps or warts, sometimes with pruritus, discharge or bleeding. Flat LSIL is clinically subtle and uncommonly diagnosed; most low-grade vulvar lesions are condyloma.",
      "Vulva: peak incidence before vaccination was ages 20–24 years (6.3 per 1000 person-years); incidence is declining with HPV vaccination. Median age of vulvar LSIL/HSIL is 45 years.",
      "Vulva: low-risk HPV (6, 11) in about 70% of LSIL; high-risk HPV in about 40%, sometimes as coinfection.",
      "Vagina: LSIL is a productive, transient HPV infection that tends to regress; it is associated with low-risk and high-risk types. It is usually asymptomatic and found at colposcopy for cervical disease (more than 80% have a concurrent or prior cervical SIL or SCC).",
      "Vagina: most common in the upper third and fornices; often multifocal. Visible on colposcopy after 3–5% acetic acid or Lugol iodine. Estimated incidence 0.6–1.5 per 100,000 person-years.",
      "Vagina: risk factors are smoking, immunosuppression, HIV and a history of cervical SIL.",
      "Vagina: two-tier LAST terminology. LSIL = VaIN 1 (and condyloma). The supplied WHO vaginal text refers to the cervical SIL section for detailed morphologic and p16 criteria and does not give vaginal-specific thresholds."
    ],
    "histology": [
      "Condyloma acuminatum: acanthotic squamous epithelium with prominent papillomatous, verrucous, lobulated, or filiform architecture. Koilocytosis is variable and is often most evident in the valleys between papillae.",
      "Koilocytes show rigid perinuclear halos, eccentric nuclei, enlarged hyperchromatic nuclei with irregular raisinoid contours, coarse chromatin, and sometimes binucleation.",
      "Flat vulvar LSIL is uncommon. Squamous maturation is preserved, with viral cytopathic changes in the middle and superficial epithelial layers; mitoses remain in the lower third.",
      "A subset of condylomata and, less often, flat LSIL may resemble seborrheic keratosis.",
      "Condyloma is commonly associated with low-risk HPV 6 or 11; LSIL may contain low-risk or high-risk HPV.",
      "WHO: the term LSIL is reserved for flat vulvar lesions identical to cervical LSIL (preserved maturation, viral cytopathic change in mid to superficial layers, mitoses in the lower third). Use strict criteria to avoid overdiagnosis.",
      "Genital seborrheic keratosis-like lesions: HPV is rarely detected in patients older than 50 years; in younger patients they are often low-risk HPV positive (mostly HPV 6).",
      "Vagina: LSIL may show koilocytotic change with maturation retained in much of the epithelium; correlate with p16 per LAST principles."
    ],
    "ihc": [
      "p16 is usually patchy/non-block in LSIL and condyloma; rare high-risk HPV-associated LSIL may show block staining.",
      "Ki-67 is increased mainly in the lower epithelium, but may extend into the upper third in LSIL.",
      "HPV DNA or RNA in situ hybridization or PCR can detect HPV when needed.",
      "Vagina: use block-type p16 to support HSIL in morphologically equivocal cases, per LAST; interpret p16 together with H&E morphology. Molecular HPV testing is not clinically relevant for routine diagnosis."
    ],
    "differential": [
      "HSIL: basal atypia, loss of maturation, suprabasal mitoses, and block-type p16.",
      "HPV-independent VIN: evaluate p16 and p53 patterns; morphology alone is not sufficiently reliable for classification.",
      "Seborrheic keratosis-like lesion: interpret in the context of age, morphology, and HPV testing when relevant."
    ],
    "criteria": [
      "WHO essential: cytopathic effect of HPV (koilocytosis with irregular hyperchromatic nuclei, perinuclear halos, binucleation in mid to upper layers); retained maturation and basal organization; mitoses in the lower third.",
      "WHO essential, condyloma: papillary architecture, acanthosis, hyperkeratosis and parakeratosis."
    ],
    "prognosis": [
      "Vulvar condylomata are not precancerous; they are indolent but recur often (repeated infection, virus persisting in dermis or hair follicles, immunosuppression). Natural history of flat vulvar LSIL is poorly known.",
      "Vagina: LSIL has a much lower progression risk than HSIL; recurrence is more frequent in immunocompromised patients."
    ],
    "pitfalls": [
      "Do not diagnose flat vulvar LSIL from koilocyte-like change alone. The source emphasizes strict criteria because flat LSIL is uncommon at this site."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "hsil",
    "name": "HSIL (vulvar HSIL; VaIN 2/3)",
    "site": "Vulva + vagina",
    "group": "squamous",
    "clue": "Loss of maturation with basal-third atypia and beyond; block-type p16 and wild-type p53 (basal-sparing is specific for HPV-associated lesions).",
    "mimic": "HPV-independent VIN (p53abn HSIL-like), invasive SCC, Paget disease",
    "setting": [
      "Vulva: white, erythematous or pigmented macules, papules or verrucous plaques, sometimes confluent; pruritus, irritation and pain are common. Multifocal and multicentric disease (cervix, vagina, anus) is frequent, especially in immunocompromised patients.",
      "Vulva: HSIL is much more often diagnosed than HPV-independent precursors; global incidence has risen but should fall with vaccination.",
      "Vulva: HPV16 in more than 70%. Smoking and immunosuppression increase risk. E6/E7 oncoproteins inhibit p53 and RB1, giving p16 overexpression.",
      "Vagina: HSIL = VaIN 2/3, almost always high-risk HPV (HPV16 most prevalent; also 33, 52, 18). Mean age about 50 years; most upper third and fornices; often multifocal.",
      "Vagina: usually asymptomatic; more than 80% have concurrent or prior cervical SIL or SCC. Smoking, immunosuppression and HIV are risk factors."
    ],
    "histology": [
      "Loss of squamous maturation with atypia beginning in at least the basal third and extending variably toward the surface.",
      "Atypia includes disorganization, nuclear enlargement and hyperchromasia, increased nuclear-to-cytoplasmic ratio, and mitotic activity.",
      "HSIL-2 retains some maturation; atypical basaloid cells and mitoses extend into the lower two thirds. HSIL-3 shows subtotal or full-thickness loss of maturation.",
      "Warty/condylomatous HSIL may show florid exophytic growth, papillomatosis, partial superficial maturation, koilocytosis, and multinucleation.",
      "Extension into skin appendages is common and may mimic invasion. Stromal melanophages are frequent; dermal amyloid or mucinous areas may occur.",
      "Vagina: HSIL shows greater atypia and impaired maturation, with atypical cells involving a substantial portion to the full thickness, depending on grade. Do not diagnose invasion unless atypical squamous cells breach the basement membrane and infiltrate stroma.",
      "Vulva: superimposed hyperkeratosis and parakeratosis (lichen simplex chronicus) can occur. HSIL may coexist with beta-HPV lesions with epidermodysplasia verruciformis-like morphology (blue-gray cytoplasm, coarse keratohyalin granules)."
    ],
    "ihc": [
      "p16: continuous, strong nuclear and cytoplasmic block-type staining, typically involving at least the basal third.",
      "p53: wild-type pattern. This may be heterogeneous or show basal-sparing suprabasal staining; the basal-sparing pattern is highly specific for HPV-associated lesions.",
      "Ki-67 shows increased proliferation extending above the basal compartment.",
      "Validated HPV DNA/RNA testing can be used when required.",
      "Immunohistochemistry confirms HSIL, excludes HPV-independent VIN and helps separate it from LSIL (non-block p16 supports LSIL or condyloma). HPV DNA/mRNA by ISH or PCR is available."
    ],
    "differential": [
      "HPV-I VIN, p53abn: often keratinizing with basal atypia and aberrant p53; an HSIL-like/basaloid pattern can overlap.",
      "HPV-I VIN, p53wt: may be verruciform and acanthotic but has non-block p16 and wild-type p53.",
      "Invasion: irregular detached nests, loss of polarity, eosinophilic cytoplasm, and desmoplastic stroma support stromal invasion."
    ],
    "criteria": [
      "WHO essential: loss of maturation involving at least the basal third (often full thickness); loss of organization, pleomorphism, hyperchromasia, high N:C ratio; increased mitoses, including in the upper layers. If available: block p16 and wild-type p53.",
      "Vagina: essential and desirable criteria follow the cervical SIL section (not reproduced in the vaginal chapter)."
    ],
    "prognosis": [
      "Vulva: HSIL can progress to SCC if untreated, but the risk is lower than for HPV-independent precursors: 11% absolute cancer risk, 8% cumulative incidence at 10 years, median 6 years to cancer. Spontaneous regression is rare. Recurrence risk factors: age over 50, positive margins, large size, immunosuppression.",
      "Vagina: estimated progression of HSIL to invasion is 2–6% (lower than the cervix; highest for VaIN 3). Recurrence is more frequent in immunocompromised patients."
    ],
    "pitfalls": [
      "Appendageal extension by HSIL is common and should not be mistaken for stromal invasion. Assess the epithelial-stromal interface."
    ],
    "extras": [
      "HPV-positive (usual-type) VIN: younger age, multifocal, associated with CIN and sexually transmitted infections, smoking and immunodeficiency.",
      "Basaloid, poorly differentiated epithelium with diffuse cellular atypia, immaturity and nuclear crowding; often recurs; p16 positive."
    ],
    "lectureOnly": false
  },
  {
    "id": "hpvi-vin",
    "name": "HPV-independent VIN (HPV-I VIN)",
    "site": "Vulva",
    "group": "squamous",
    "clue": "Keratinizing basal atypia with premature maturation (p53abn, formerly dVIN) or verruciform acanthosis without atypia (p53wt, vaVIN); p16 non-block.",
    "mimic": "HSIL, lichen sclerosus or lichen planus with reactive atypia, invasive SCC",
    "setting": [
      "WHO terminology: acceptable, HPV-independent VIN. Not recommended: differentiated VIN (dVIN), simplex VIN, squamous cell hyperplasia, vulvar acanthosis with altered differentiation (VAAD), differentiated exophytic vulvar intraepithelial lesion (DEVIL), verruciform lichen simplex chronicus.",
      "Subtypes: p53 aberrant (p53abn) and p53 wild type (p53wt). Sites: labia majora and minora, clitoris, perineum.",
      "Long history of symptomatic lichen sclerosus in most (less often in p53wt/verruciform lesions). Pruritus, irritation, pain, dysuria; may be asymptomatic or present with a concurrent carcinoma.",
      "Mostly postmenopausal women with long-standing or poorly controlled dermatosis; also younger patients. Incidence rose from 0.09 to 0.69 per 100,000 woman-years (1991–2010 vs 2011–2019).",
      "Vagina: no HPV-independent precursor of HPV-independent vaginal SCC is recognized (a category of HPV-independent CIN was added to the cervix, parallel to the vulva).",
      "Pathogenesis: persistent epithelial destruction and regeneration with dermal sclerosis. p53abn: early TP53 mutation; TERT promoter, NOTCH1, HRAS, CCND1 amplification. p53wt verruciform: TERT promoter, PIK3CA, NOTCH1–3, HRAS, CDKN2A.",
      "Gross: localized pink-red erosion, macule or plaque distinct from surrounding lichen sclerosus; the verrucous variant is an elevated plaque or wart-like growth."
    ],
    "histology": [
      "p53-aberrant/differentiated pattern: keratinizing epithelium with retained but abnormal maturation, conspicuous basal pleomorphism, basal cell disarray, and premature maturation with abortive keratin pearls or dyskeratosis.",
      "Additional findings may include irregular elongated/anastomosing rete ridges, hyperkeratosis, confluent parakeratosis, prominent desmosomes, and acantholysis.",
      "An uncommon HSIL-like/basaloid p53abn pattern shows loss of maturation, expanded basal cells, nuclear disorganization, pleomorphism, hyperchromasia, and basal/suprabasal mitoses.",
      "p53-wildtype VIN most often shows verruciform acanthotic growth, marked acanthosis (often more than 10 cell layers), elongated rete ridges, parakeratosis, hypogranulosis, and superficial cytoplasmic pallor, with minimal cytologic atypia.",
      "Clinical correlation with chronic inflammatory dermatosis, especially lichen sclerosus, is important.",
      "WHO: HPV-I VIN is morphologically heterogeneous and misclassification on morphology alone is high; p16 and p53 immunohistochemistry are recommended at least at initial diagnosis.",
      "p53abn differentiated pattern: features with the highest reproducibility are basal pleomorphism visible at 4–10x, basal cell disarray, and premature maturation with abortive keratin pearls and dyskeratosis. Extension into skin appendages is rare (unlike HSIL).",
      "Uncommon p53wt lesions outside the verrucous spectrum (severe atypia with wild-type p53) need further study.",
      "Lesions suspicious but not definite for VIN: report descriptively with an explanatory note; the term “vulvar aberrant maturation” has been proposed, with close follow-up and repeat sampling as clinically indicated."
    ],
    "ihc": [
      "p16: negative or heterogeneous/mosaic non-block staining.",
      "p53-aberrant patterns include basal or diffuse strong overexpression, complete null staining, or aberrant cytoplasmic staining.",
      "p53 wild-type pattern shows variable-intensity nuclear staining in basal and suprabasal cells. Basal-sparing wild-type p53 instead supports HPV-associated disease.",
      "Basal-only p53 overexpression can occur in inflammatory dermatoses and should not automatically be called mutation-type.",
      "TP53 sequencing may help when p53 staining is indeterminate.",
      "IHC for p53 and p16 are reliable surrogates of TP53 status and high-risk HPV; TP53 sequencing or HPV molecular testing can be used when staining is indeterminate."
    ],
    "differential": [
      "HSIL: usually block p16-positive with wild-type p53; basal-sparing p53 can be a useful clue to HPV association.",
      "Reactive/inflammatory atypia: correlate with dermatosis and avoid overinterpreting basal-only p53 overexpression.",
      "Vulvar aberrant maturation: suspicious but insufficiently specific lesions may be described descriptively rather than classified definitively as VIN."
    ],
    "criteria": [
      "WHO essential, p53abn: severe basal or full-thickness atypia; non-block p16 and mutation-type p53.",
      "WHO essential, p53wt: verruciform morphology without atypia; non-block p16 and wild-type p53."
    ],
    "prognosis": [
      "More aggressive than HPV-associated lesions. Absolute cancer risk 67% (p53abn) and 31% (p53wt); 10-year cumulative incidence 67% and 28%; median time to cancer 1.5 and 5.1 years. p53abn carries 4.35 times the cancer risk of p53wt.",
      "HSIL-like/basaloid p53abn VIN has a high cancer risk and short interval to cancer; underrecognition may lead to undertreatment as HPV-associated disease.",
      "p53wt VIN: local recurrence in up to 44%; subsequent cancer in 37% (median 42 months), often the verrucous variant."
    ],
    "pitfalls": [
      "Morphology alone is unreliable. The source recommends p16 and p53 at initial diagnosis to establish HPV status and classify HPV-I VIN."
    ],
    "extras": [
      "Differentiated VIN (dVIN): older women (7th–8th decade); higher risk of progression to SCC.",
      "Epithelial thickening, prominent parakeratosis, anastomosing rete ridges and prominent basal cytologic atypia.",
      "Lichen sclerosus is the usual setting (see the lichen sclerosus card)."
    ],
    "lectureOnly": false
  },
  {
    "id": "scc-hpva",
    "name": "SCC, HPV-associated",
    "site": "Vulva + vagina",
    "group": "squamous",
    "clue": "Invasive squamous carcinoma with block-type p16 (wild-type p53); basaloid, warty or mixed; usually arises from HSIL.",
    "mimic": "HPV-independent SCC, HSIL with appendageal extension, basaloid BCC",
    "setting": [
      "Vulva: external genitalia (labia, vestibule, clitoris, introitus, perineum, urethral meatus). Asymptomatic mass or ulcer; pruritus, burning, pain or bleeding in advanced disease.",
      "Vulva: HPV-associated tumors are about 25% of vulvar cancers globally (up to 95% in some countries); peak in the seventh decade. Vulvar cancer is under 1% of female cancers (about 474,000 cases in 2022). HIV, immunosuppression and smoking increase risk.",
      "Vulva: HPV16 in more than 70%; rare low-risk HPV 6/11 cases. E6/E7 degrade p53 and RB1, giving block p16 and wild-type p53; TP53 mutations are rare. Frequently exophytic and multifocal.",
      "Vagina: upper third, usually posterior wall. Bleeding, discharge, postcoital bleeding, urinary symptoms, pelvic pain, foreign-body sensation. Ulcerated plaques, polypoid masses or strictures.",
      "Vagina: SCC is by far the most common vaginal cancer; most affected patients are in their 7th–9th decades; 78% are HPV-linked (HPV16 about 60%). Risk factors: prior HPV-related anogenital cancer, smoking, immunosuppression, HIV. PIK3CA activating mutations are the most common genomic event.",
      "Vagina: exclude a concurrent cervical or vulvar SCC; a cervical or vulvar SCC within the previous 5 years usually excludes a primary vaginal SCC."
    ],
    "histology": [
      "Infiltrating islands or nests of malignant squamous cells, sometimes with extensive complex exophytic expansile growth.",
      "Basaloid tumors contain cohesive nests of immature basal-type cells resembling HSIL. Warty/condylomatous tumors show conspicuous superficial atypia and koilocyte-like changes; mixed patterns occur.",
      "Approximately one third may be keratinizing; morphology overlaps substantially with HPV-independent SCC and cannot reliably establish HPV status.",
      "Invasion is supported by irregular nests, nests disconnected from the surface, loss of polarity, eosinophilic cytoplasm in invading cells, and desmoplasia.",
      "WHO: moderately to poorly differentiated; about one third are keratinizing. Adjacent HSIL is often present. Histology of vaginal tumors is essentially that of cervical HPV-associated SCC.",
      "Grading is not recommended (ICCR) for vulvar or vaginal SCC; grade does not correlate with behavior.",
      "Vulva: invasion can be difficult in superficial tumors and biopsies; irregular nests, nests disconnected from the surface, loss of polarity, eosinophilic cytoplasm and desmoplasia favor invasion."
    ],
    "ihc": [
      "p16: strong, diffuse, continuous block-type nuclear and cytoplasmic staining.",
      "p53: usually wild-type pattern.",
      "Confirm HPV with validated p16 surrogate testing and/or HPV molecular testing when appropriate.",
      "Vagina: confirm HPV with high-risk HPV ISH or PCR when p16 is equivocal; p53 is typically wild type.",
      "Vagina IHC and HPV testing: p16 block-type (surrogate for transforming HPV); p53 usually wild type (supportive, not diagnostic alone); high-risk HPV ISH/PCR desirable if p16 is equivocal or discordant."
    ],
    "differential": [
      "HPV-I SCC: often keratinizing, but H&E overlap is substantial; use p16 and p53 rather than morphology alone.",
      "HSIL: no stromal invasion; appendageal extension can mimic invasion.",
      "Basaloid BCC: diffuse BerEP4 and BCL2 support BCC; p16 is usually not block-type.",
      "Vagina: cervical or vulvar SCC involving the vagina. Use history, imaging, examination, tumor epicenter and prior pathology.",
      "Vagina: adenosquamous carcinoma. Look for a bona fide malignant glandular component (not entrapped benign glands); not detailed in the vaginal chapter."
    ],
    "criteria": [
      "WHO essential, vulva: invasive carcinoma with squamous differentiation; block-type p16 and/or positive HPV testing.",
      "WHO essential, vagina: no prior (within 5 years) or concomitant cervical/vulvar SCC; invasive squamous carcinoma; block-type p16 (occasional exceptions). Desirable: positive HPV testing when p16 is negative, non-block or equivocal.",
      "Staging: FIGO and TNM."
    ],
    "prognosis": [
      "Vulva: 5-year survival 80–90% in early stage. Stage and nodal status are most important; depth of invasion predicts nodal disease. Better progression-free survival and greater radiosensitivity than HPV-independent SCC. Recurrence: non-radical resection or margins under 3 mm, size, depth, lymphovascular and perineural invasion.",
      "Vagina: prognosis depends on age, stage and size; 5-year overall survival about 50% for all stages (5-year relapse-free 68%, cancer-specific 76% in one study). High-risk HPV, especially HPV16, is an independent favorable factor. Vaccination could reduce HPV-related vaginal carcinoma by about 60%."
    ],
    "pitfalls": [
      "Do not assign HPV association from basaloid, warty, or keratinizing morphology alone. Block p16 is a key surrogate.",
      "Vagina: do not call a primary vaginal SCC before excluding a cervical or vulvar primary in the previous 5 years."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "scc-hpvi",
    "name": "SCC, HPV-independent (p53abn or p53wt)",
    "site": "Vulva + vagina",
    "group": "squamous",
    "clue": "Keratinizing, infiltrative SCC with non-block p16; p53 pattern separates the common p53abn subtype from p53wt; often on lichen sclerosus (vulva).",
    "mimic": "HPV-associated SCC (p16-negative variant), verrucous carcinoma, reactive atypia",
    "setting": [
      "Vulva: often with lichen sclerosus or lichen planus; asymptomatic mass or ulcer, sometimes pruritus, bleeding or pain; multiple primaries and high FIGO stage are common at presentation.",
      "Vulva: proportion of HPV-independent SCC ranges from under 5% (parts of sub-Saharan Africa) to over 80% (Europe); overall about two thirds. Peak in the eighth decade; risk factors are age and long-standing inflammatory dermatoses.",
      "Vulva: p53abn is about 80% of HPV-independent SCC (TP53 mutation). Both types show TERT and CDKN2A mutations, EGFR amplification and PD-L1 expression; p53wt is enriched for PIK3CA and HRAS. Precursors: HPV-I VIN p53abn (dVIN) for p53abn; vaVIN for p53wt.",
      "Vagina: 20–30% of vaginal SCC; mostly postmenopausal, median age 73 years; upper third, posterior wall. TP53 mutations in some cases. No established precursor is recognized.",
      "Vagina: exclude concurrent or prior (within 5 years) cervical/vulvar SCC."
    ],
    "histology": [
      "Typically keratinizing and infiltrative, with small tumor nests and frequent keratin pearls.",
      "Single-cell budding or a spray-like pattern at the invasive front, often with marked desmoplasia, is associated with aggressive behavior.",
      "Other patterns include non-keratinizing, basaloid, warty, acantholytic/pseudoglandular, and spindle-cell/pseudosarcomatous areas.",
      "Verrucous carcinoma shows broad bulbous pushing invasion, minimal atypia, and abundant eosinophilic cytoplasm; p53 is usually wild type with scattered positive cells.",
      "Adjacent precursor lesions may include dVIN in p53abn tumors or vaVIN in p53wt tumors; lichen sclerosus or lichen planus may coexist.",
      "Depth of invasion (vulva): conventional method measures from the most superficial adjacent dermal papilla; the alternative method (FIGO 2021) measures from the basement membrane of the deepest adjacent non-tumor rete ridge. The alternative method downstages some tumors from IB to IA, avoiding lymphadenectomy in 19%.",
      "Invasion clues: irregular angulated nests, abrupt keratinization, loss of polarity, eosinophilic cytoplasm, desmoplastic or inflammatory stroma; button-hole invasion may occur.",
      "Vagina: keratinizing pattern is more frequent than in HPV-associated SCC, but morphology cannot establish HPV independence; grading is not recommended."
    ],
    "ihc": [
      "p16: usually negative or non-block; p16 is the first-line surrogate to assess HPV association.",
      "p53: use a vulvar-specific pattern-based interpretation. Wild-type patterns include variable scattered basal cells and/or mid-epithelial staining with basal sparing.",
      "Mutation-type patterns include basal overexpression, diffuse overexpression, null/complete absence, and cytoplasmic staining.",
      "If p16/p53 are indeterminate, consider high-risk HPV molecular testing and/or TP53 sequencing.",
      "p16 caveats: p16 overexpression can occur without HPV (particularly with TP53 mutation), so HPV molecular testing may be needed; rare HPV-associated tumors are p16 negative (suspect when p53 shows basal-sparing/mid-epithelial staining).",
      "p53 has six vulvar patterns: two wild type (mid-epithelial with basal sparing; scattered basal cells with variable intensity) and four mutation-type (basal overexpression, diffuse overexpression, null, cytoplasmic).",
      "Vagina: p16 negative/non-block and mutation-type p53 are common; HPV absence by PCR or ISH (low- and high-risk types); TP53 mutations in a subset (not required)."
    ],
    "differential": [
      "HPV-associated SCC: block p16 and usually wild-type p53; basal-sparing p53 may support HPV association even if p16 is negative.",
      "Verrucous carcinoma: broad pushing fronts, minimal atypia, and wild-type p53 pattern.",
      "Reactive/inflammatory dermatosis: avoid interpreting isolated basal p53 overexpression as mutation-type without appropriate context."
    ],
    "criteria": [
      "WHO essential, vulva: invasive squamous carcinoma; p16 negativity and/or negative HPV testing; p53 IHC (or TP53 sequencing) for p53abn vs p53wt subtype.",
      "WHO essential, vagina: invasive squamous carcinoma; no prior (within 5 years) or concomitant cervical/vulvar SCC; negative/non-block p16 and/or negative HPV testing."
    ],
    "prognosis": [
      "Vulva: stage and nodal status are strongest. p53abn has shorter overall and recurrence-free survival and more locoregional recurrence than HPV-associated SCC; p53wt is intermediate. Margin: a pathologic margin of 8 mm was suggested but is debated. HSIL-like precursors, and TP53 mutation with CCND1 gain, may carry adverse outcomes; treating residual dermatoses may reduce recurrence.",
      "Vagina: worse overall and progression-free survival than HPV-associated SCC independent of stage and age (limited data); no survival difference between p53-mutated and wild type."
    ],
    "pitfalls": [
      "A p16-negative tumor is not automatically HPV-independent in every circumstance. Rare HPV-associated tumors may be p16-negative; correlate with p53 pattern and molecular HPV testing when needed."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "scc-undet",
    "name": "SCC, HPV status undetermined",
    "site": "Vulva + vagina",
    "group": "squamous",
    "clue": "Invasive SCC when p16 and/or HPV testing is unavailable, inconclusive or uninterpretable; most are probably HPV-associated.",
    "mimic": "HPV-associated or HPV-independent SCC",
    "setting": [
      "Use when ancillary testing is not feasible or results are inconclusive; report the morphologic diagnosis and state that HPV status is undetermined.",
      "Treatment does not currently differ by HPV status, but the type should be documented whenever possible. With p16 (± p53), about 97% of vulvar SCC can be stratified.",
      "Vagina: most such tumors are still likely HPV-associated, at a lower rate than cervical SCC."
    ],
    "histology": [
      "Do not infer HPV independence from keratinization or any morphologic pattern."
    ],
    "ihc": [],
    "differential": [],
    "criteria": [
      "WHO definition: invasive squamous carcinoma in which p16 or HPV testing is unavailable or uninterpretable, so subclassification cannot be done."
    ],
    "prognosis": [],
    "pitfalls": [
      "Do not overcall HPV independence when p16 is non-block and HPV testing is unavailable or inconclusive; use this category."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "intestinal",
    "name": "Adenocarcinoma, intestinal type",
    "site": "Vagina (vulvar counterpart)",
    "group": "glandular",
    "clue": "Rare primary adenocarcinoma with intestinal morphology and CDX2/CK20/SATB2/CEA expression; a GI primary must be excluded first.",
    "mimic": "Colorectal adenocarcinoma involving the vagina, HPV-associated cervical adenocarcinoma with intestinal differentiation",
    "setting": [
      "Vaginal primaries usually arise in the lower third, especially the posterior wall near the vulvar junction. The vulvar counterpart is in the vestibule near the vagina. Vulvar intestinal-type adenocarcinomas are now covered in the vaginal chapter.",
      "Polypoid and/or ulcerated mass or abnormal bleeding; reported ages 31–86 years. Etiology unknown; the few cases tested were HPV negative.",
      "Some arise with an intestinal-type tubulovillous or villous adenoma or benign intestinal epithelium (adenoma–carcinoma sequence).",
      "Molecular: TP53 (71.4%) and KRAS (42.9%) variants. RNA sequencing clusters vaginal and vulvar tumors together, close to colorectal adenocarcinoma and apart from HPV-associated intestinal-type and gastric-type cervical adenocarcinomas. PD-L1 (CD274) amplification reported in two vulvar cases."
    ],
    "histology": [
      "Variable tubular/glandular, tubulovillous and solid architecture.",
      "Columnar cells with intracytoplasmic mucin, often with goblet cells.",
      "Signet-ring cells, extracellular mucin and dirty necrosis may occur; occasional tumors contain prominent neuroendocrine cells.",
      "An associated intestinal-type adenoma or benign-appearing intestinal-type epithelium may be present.",
      "Cytology: crowded glandular fragments of moderate to large cells with vesicular pleomorphic nuclei, prominent nucleoli with perinucleolar clearing (Pap), columnar orientation, and mucin vacuoles/goblet cells."
    ],
    "ihc": [
      "CDX2: positive (intestinal differentiation).",
      "CK20: positive (intestinal phenotype).",
      "SATB2: positive; supports lower GI/intestinal differentiation but is not proof of colorectal origin.",
      "CEA: positive.",
      "CK7: variable; do not use alone to determine origin.",
      "ER/PR: negative (against conventional Müllerian adenocarcinoma).",
      "PAX8/SOX17: negative.",
      "p53: wild type or mutation type; neither excludes the diagnosis."
    ],
    "differential": [
      "Most important: colorectal adenocarcinoma involving the vagina. Overlap is substantial and no single marker proves a vaginal primary. Establish the epicenter and exclude a GI primary clinically and radiologically; an adjacent vaginal intestinal-type adenoma or metaplastic epithelium supports but does not prove local origin.",
      "Metastatic appendiceal or other GI adenocarcinoma.",
      "HPV-associated cervical adenocarcinoma with intestinal differentiation: evaluate with HPV/p16 and cervical site correlation."
    ],
    "criteria": [
      "WHO essential: adenocarcinoma with intestinal morphology and immunophenotype; exclusion of direct spread or metastasis from a colorectal primary. Staging: FIGO and TNM."
    ],
    "prognosis": [
      "Most are stage I at diagnosis. Few long-term data: late recurrences and deaths have been reported, so long-term follow-up is needed."
    ],
    "pitfalls": [
      "Intestinal markers confirm phenotype, not site of origin. Exclude a GI primary."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "villous",
    "name": "Villous and tubulovillous adenoma",
    "site": "Vagina",
    "group": "glandular",
    "clue": "Exceptionally rare polypoid intestinal-type adenoma (lower posterior wall) without stromal invasion; a premalignant lesion.",
    "mimic": "Intestinal-type adenocarcinoma, colorectal adenoma or carcinoma, intestinal metaplasia",
    "setting": [
      "Acceptable terms: intestinal-type adenoma; adenomatous polyp. Mostly lower posterior vaginal wall; rare in the vulvar vestibule. Mass or abnormal bleeding; ages 19–80 years; polypoid, 9–30 mm.",
      "Speculated origins: intestinal metaplasia of vaginal surface epithelium or adenosis, cloacal remnants, or extension through a rectovaginal fistula.",
      "A frameshift APC mutation was reported in one adenoma; KRAS and TP53 mutations in associated adenocarcinomas."
    ],
    "histology": [
      "Villiform and/or tubular architecture lined by intestinal-type columnar epithelium with scattered goblet cells.",
      "Nuclei elongated, hyperchromatic and pseudostratified; atypia mild to severe.",
      "No stromal invasion. Severe atypia and/or complex architecture: adenoma with high-grade dysplasia, using colorectal criteria."
    ],
    "ihc": [
      "CK20: usually positive; supports intestinal differentiation.",
      "CDX2: usually positive.",
      "CK7: variable; not sufficiently discriminatory alone.",
      "ER: usually negative (intestinal rather than Müllerian differentiation)."
    ],
    "differential": [
      "Key: intestinal-type adenocarcinoma; the decisive distinction is absence versus presence of destructive stromal invasion.",
      "Secondary involvement by colorectal adenoma/carcinoma and benign intestinal metaplasia; correlate with lesion epicenter and history."
    ],
    "criteria": [
      "WHO essential: tubulovillous/villous architecture; intestinal epithelium with pseudostratification and hyperchromasia; no invasion. Desirable: goblet cells; CK20 and/or CDX2 positivity. Benign; not staged."
    ],
    "prognosis": [
      "Outcome may be uneventful but recurrence occurs; one patient developed intestinal-type adenocarcinoma 2 years after adenoma with high-grade dysplasia. Metachronous vulvar tubulovillous adenoma has been reported. Sample completely when high-grade dysplasia or an invasive focus is suspected."
    ],
    "pitfalls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "skene",
    "name": "Adenocarcinoma of Skene gland origin",
    "site": "Vagina (anterior) / periurethral",
    "group": "glandular",
    "clue": "Prostatic-type adenocarcinoma in the periurethral/anterior vaginal region expressing PSA, PAP, NKX3.1 and P501S.",
    "mimic": "Primary urethral adenocarcinoma, metastatic prostatic adenocarcinoma, other periurethral gland tumors",
    "setting": [
      "Acceptable terms: Skene gland adenocarcinoma, periurethral gland adenocarcinoma. Arises from the Skene (periurethral) glands, the female equivalent of the prostate.",
      "Sites: periurethral/paraurethral, distal urethra, anterior vaginal wall, bladder neck. Ages 46–88 years (median 71). Mass; less often hematuria or incontinence; serum PSA may be elevated.",
      "Polypoid nodule or flat tumor, 0.3–3.5 cm. A PTEN frameshift with loss of heterozygosity was found in one case."
    ],
    "histology": [
      "Resembles prostatic acinar adenocarcinoma: well to poorly formed glands lined by cuboidal or columnar cells with pale or eosinophilic cytoplasm, round nuclei, prominent nucleoli.",
      "Cribriform growth is common; individual glands, solid areas or single-file growth may occur. Goblet cells are rare.",
      "Residual benign Skene glands or a focus resembling high-grade PIN may be present."
    ],
    "ihc": [
      "PSA, PAP/PSAP, NKX3.1, P501S (prostein): generally positive.",
      "AMACR: positive in some cases; not required.",
      "CK7: generally negative; CK20: positive in some cases.",
      "AR: may be positive."
    ],
    "differential": [
      "Primary urethral adenocarcinoma; metastatic prostatic adenocarcinoma (in a patient with relevant history); other periurethral gland tumors.",
      "Diagnosis needs an appropriate anatomic epicenter and a concordant prostatic immunophenotype; no single marker is sufficient."
    ],
    "criteria": [
      "WHO essential: adenocarcinoma resembling prostatic adenocarcinoma; positivity for prostatic markers. Staging: FIGO and TNM."
    ],
    "prognosis": [
      "Limited experience. Inguinal or pelvic nodal metastases are documented, but the few patients with follow-up had no recurrence or disease-related death after treatment."
    ],
    "pitfalls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "paget",
    "name": "Paget disease of the vulva",
    "site": "Vulva",
    "group": "glandular",
    "clue": "Large pale cells with mucin in the epidermis; CK7+, GATA3+; CK20/CDX2/uroplakin-3 negative (diffuse positivity suggests secondary Paget).",
    "mimic": "HSIL, HPV-independent VIN, melanoma, secondary Paget disease (urothelial or colorectal)",
    "setting": [
      "Acceptable terms: extramammary Paget disease; primary vulvar Paget disease. Primary intraepithelial adenocarcinoma of vulvar skin, with or without invasive adenocarcinoma.",
      "Labium minus or majus; may extend to extravulvar skin or vaginal (rarely cervical) mucosa. Pruritic, erythematous, eczematous lesion mimicking a dermatosis or VIN 3; slightly raised, red, poorly defined margins.",
      "Uncommon; typically White women older than 60 years. Thought to originate from a pluripotent stem cell of the epidermis or skin adnexa.",
      "PI3K/AKT pathway mutations correlate with CDH1 hypermethylation; chromosome Xcent-q21 and 19 amplification and 10q24-qter loss were reported."
    ],
    "histology": [
      "Large round Paget cells with abundant pale cytoplasm, enlarged nuclei, and often prominent nucleoli are present within the epidermis.",
      "Cells are commonly concentrated in basal epidermal layers, with single cells or small groups extending upward. Skin adnexal epithelium is frequently involved.",
      "Intracytoplasmic mucin is demonstrable in most cases by PAS or mucicarmine.",
      "Superficial dermal inflammation and neovascularization are common and correlate with the eczematous clinical appearance.",
      "Invasive disease may show individual cells, small groups, or glandular structures in the dermis.",
      "A mimic: beta-HPV-related epidermodysplasia verruciformis-like lesion has larger cells with blue cytoplasm, usually in immunocompromised patients, and is CK7 negative."
    ],
    "ihc": [
      "CK7 is consistently positive and helps distinguish Paget cells from HSIL, HPV-I VIN, and melanoma.",
      "EMA, CAM5.2, CEA, and GATA3 are typically diffusely positive.",
      "Melanoma markers are negative. p16 may be diffusely expressed despite the absence of HPV.",
      "Usually negative for uroplakin-3, CDX2, and CK20; diffuse expression should raise secondary involvement by urothelial carcinoma or rectal adenocarcinoma.",
      "ER, PR, AR, and HER2 may be expressed; HER2 is positive in a subset. Breast biomarkers are recommended where available for invasive Paget disease, but are not routinely indicated for completely in situ disease.",
      "Most Paget cells express ER and PR; HER2 is positive in up to one third (reported amplification frequency varies); AR may be expressed. HER2-positive tumors may benefit from targeted therapy.",
      "CK7 may help identify small foci of dermal invasion."
    ],
    "differential": [
      "HSIL: p16 block-positive; CK7 is not the characteristic Paget profile.",
      "HPV-independent VIN: squamous morphology and p16/p53 pattern differ; Paget cells are CK7-positive glandular cells.",
      "Melanoma: use melanocytic markers; Paget cells are negative.",
      "Secondary Paget disease: diffuse CK20, CDX2, or uroplakin-3 should prompt evaluation for colorectal or urothelial primary."
    ],
    "criteria": [
      "WHO essential: large epithelial cells with abundant cytoplasm concentrated in the lower epidermis and extending upward as single cells or small groups. Desirable: CK7 expression; negative melanoma markers. Invasive disease is staged like other vulvar carcinomas."
    ],
    "prognosis": [
      "Local recurrence is very common (35–60%) because Paget cells extend beyond what is clinically visible. Disease-related mortality is under 5% unless invasion is present; depth of invasion and inguinal nodal metastasis raise mortality. Rare isolated cells in the superficial dermis do not worsen prognosis."
    ],
    "pitfalls": [
      "Distinguish primary vulvar Paget disease from secondary epidermal spread of urothelial or colorectal carcinoma. CK7 alone is not enough; use a panel and clinical correlation."
    ],
    "extras": [
      "Lecture IHC: mucicarmine+, CK7+, CEA+, HER2/Neu+, EMA+, GCDFP-15+ (similar to mammary Paget disease).",
      "If CA19-9 or CK20 is positive, rule out an underlying GI, GU or gynecologic adenocarcinoma (very rare).",
      "Can recur; clear margins can be difficult to obtain. Differential: pagetoid melanoma, squamous cell carcinoma in situ."
    ],
    "lectureOnly": false
  },
  {
    "id": "mammary-ca",
    "name": "Adenocarcinoma of mammary gland type",
    "site": "Vulva",
    "group": "glandular",
    "clue": "Dermally centered carcinoma identical to breast carcinoma (usually NST); extensive epidermal involvement favors invasive Paget disease.",
    "mimic": "Invasive Paget disease, metastatic breast carcinoma, other vulvar adenocarcinomas",
    "setting": [
      "Acceptable term: adenocarcinoma of anogenital mammary-like glands. Most common on the labia majora; solitary mass, mean size 3.2 cm.",
      "Rare; multiparous postmenopausal women (median age 62 years). Synchronous vulvar and breast carcinomas raise the question of a predisposition syndrome, but none is confirmed.",
      "Thought to arise from anogenital mammary-like glands; some may arise from Paget disease. Molecular subtypes match breast (luminal A/B, HER2-enriched, basal-like); PI3K/AKT mutations; secretory carcinoma has ETV6::NTRK3."
    ],
    "histology": [
      "Usually morphologically identical to invasive breast carcinoma of no special type; in situ component and adjacent anogenital mammary-like glands are only uncommonly identified.",
      "Rare patterns include lobular, tubulolobular, mixed ductal/lobular, secretory, mucinous, and adenoid cystic-like carcinomas.",
      "The lesion must be dermally centered, with absent or only focal overlying epidermal involvement. Extensive epidermal involvement instead favors invasive Paget disease.",
      "An associated in situ component or proximity to anogenital mammary-like glands is supportive but not required."
    ],
    "ihc": [
      "Use breast carcinoma biomarkers: ER, PR, HER2/ERBB2, and other markers guided by morphology and differential diagnosis.",
      "Reported profiles align with analogous breast carcinomas, including ER, PR, HER2, EGFR, and CK5 expression.",
      "Secretory carcinoma is associated with ETV6::NTRK3 fusion.",
      "Breast cancer biomarkers are recommended for mammary-type adenocarcinoma and invasive Paget disease where available (not routinely for completely in situ Paget disease)."
    ],
    "differential": [
      "Invasive Paget disease: extensive epidermal involvement favors Paget disease; mammary-type adenocarcinoma is dermally centered.",
      "Metastatic breast carcinoma: clinical/radiologic exclusion of a breast primary is essential.",
      "Other primary vulvar adenocarcinomas: use morphology, site, and a directed IHC panel."
    ],
    "criteria": [
      "WHO essential: dermally centered invasive adenocarcinoma with no or only focal epidermal involvement; histology and biomarkers identical to invasive breast carcinoma. Staging: FIGO and TNM."
    ],
    "prognosis": [
      "Locally aggressive and often metastasizes to regional lymph nodes; distant metastases are relatively uncommon."
    ],
    "pitfalls": [
      "Do not classify a dermally centered mammary-type carcinoma as invasive Paget disease solely because focal epidermal involvement is present."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "mixed-vulva",
    "name": "Mixed tumor of the vulva (pleomorphic adenoma)",
    "site": "Vulva",
    "group": "glandular",
    "clue": "Benign sweat gland-type tumor: circumscribed, epithelial, myoepithelial and chondromyxoid stromal components; PLAG1+ in the apocrine pattern.",
    "mimic": "Other vulvar adnexal tumors, myoepithelial-rich lesions",
    "setting": [
      "Acceptable terms: pleomorphic adenoma; mixed tumor of the vulva. Rare at this site. Solitary (rarely multiple), well-circumscribed, slow-growing nodules, usually 5–30 mm (up to 120 mm).",
      "Most common in middle-aged men (median 53.5 years) overall; range 10–96 years. Etiology unknown.",
      "PLAG1 and HMGA2 fusions occur in apocrine-mixed tumors (PLAG1 promoter swapping with CTNNB1, LIFR, CHCHD7). The eccrine pattern lacks PLAG1 rearrangement and may show SOX10 internal tandem duplications.",
      "Gross: well-defined round to ovoid mass under 30 mm, white glistening solid or solid-cystic cut surface."
    ],
    "histology": [
      "Well-circumscribed neoplasm with a mixture of epithelial, myoepithelial, and stromal components.",
      "Apocrine-mixed tumors show branching tubular structures, often with decapitation secretion, embedded in chondromyxoid, cartilaginous, or osseous stroma.",
      "Follicular or sebaceous differentiation may occur. Prominent myoepithelial differentiation can produce hyaline cell-rich areas.",
      "Eccrine-mixed tumors lack decapitation secretion and follicular/sebaceous differentiation; they show simple monolayered tubules, small nests, strands, cords, or single cells in myxohyaline/cartilaginous stroma.",
      "Eccrine pattern: unusual findings include cribriform areas, clear cell change, hyaline cells, pseudorosette-like structures, osseous metaplasia and physaliphorous-like cells.",
      "Cytology resembles the corresponding salivary gland tumors (fibrillary chondromyxoid material with epithelial and myoepithelial cells)."
    ],
    "ihc": [
      "A broad panel can demonstrate multiple populations: SOX10, p63, S100, calponin, SMA, EMA, KIT, CEA, and cytokeratins.",
      "PLAG1 is overexpressed in most apocrine-pattern tumors; rare cases show HMGA2 expression.",
      "TRPS1 immunoreactivity has also been reported.",
      "The source notes SOX10 internal tandem duplications in the eccrine pattern; PLAG1 rearrangement is generally associated with apocrine-pattern tumors."
    ],
    "differential": [
      "Other vulvar adnexal tumors: this chapter's classification does not comprehensively cover adnexal tumors outside the listed entities.",
      "Myoepithelial-rich lesions: use the combination of ductal, myoepithelial, and characteristic chondromyxoid stromal components."
    ],
    "criteria": [
      "WHO essential: well circumscribed; admixture of epithelial, myoepithelial and stromal elements. Not staged."
    ],
    "prognosis": [
      "Benign and slow growing, may reach several centimeters over years; recurs if incompletely excised. Rare adenocarcinoma arising in a vulvar mixed tumor has been reported."
    ],
    "pitfalls": [
      "The vulvar location is rare. Diagnose from the combined epithelial–myoepithelial–stromal pattern rather than a single positive marker."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "fibroadenoma",
    "name": "Fibroadenoma of anogenital mammary-like glands",
    "site": "Vulva",
    "group": "glandular",
    "clue": "Circumscribed biphasic lesion: bland glands and uniform hypocellular stroma; pericanalicular or intracanalicular pattern.",
    "mimic": "Phyllodes tumor, mammary-type adenocarcinoma",
    "setting": [
      "Interlabial sulcus most common; also perineum and perianal region. Solitary firm subcutaneous nodule, not fixed; may enlarge in pregnancy.",
      "Very uncommon (under 100 cases); reproductive age, ages 20–69 years (mean 39). Mostly under 40 mm.",
      "Arises from anogenital mammary-like glands; AKT1 and MET mutations in one study; one case with PTEN hamartoma tumor syndrome/Cowden syndrome."
    ],
    "histology": [
      "Well-circumscribed biphasic lesion composed of bland glandular epithelium and relatively uniform hypocellular spindle/stellate stroma without atypia.",
      "Stromal mitotic activity is rare or absent. Variants include columnar cell, oxyphilic, cystic, lactational, usual ductal hyperplasia, pseudoangiomatous stromal hyperplasia, and multinucleate stromal giant-cell changes.",
      "Pericanalicular pattern: round or oval glandular lumina remain open. Intracanalicular pattern: abundant stroma compresses ducts into slit-like spaces."
    ],
    "ihc": [
      "A three-layer glandular pattern has been described: luminal cells positive for CK14/CK5/6; an intermediate luminal layer positive for ER/PR and focally AR but negative for CK14/CK5/6; and an outer myoepithelial layer positive for CK14/CK5/6 but negative for ER/PR/AR.",
      "GATA3 labels all three glandular layers.",
      "Stromal cells, including PASH-like areas, may express ER/PR, vimentin, and CD34; actin staining is variable."
    ],
    "differential": [
      "Phyllodes tumor: leaf-like stromal fronds, stromal hypercellularity, periglandular cuffing, and increased mitoses favor phyllodes tumor.",
      "Mammary-type adenocarcinoma: invasive epithelial growth and cytologic malignancy exclude fibroadenoma."
    ],
    "criteria": [
      "WHO essential: well-circumscribed biphasic histology with epithelial and stromal elements. Not staged."
    ],
    "prognosis": [
      "Benign, usually uneventful follow-up; rare recurrence, especially if incompletely excised."
    ],
    "pitfalls": [
      "Do not confuse the slit-like intracanalicular pattern of fibroadenoma with phyllodes tumor; assess stromal cellularity, leaf-like architecture, and periglandular condensation."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "phyllodes",
    "name": "Phyllodes tumor",
    "site": "Vulva",
    "group": "glandular",
    "clue": "Leaf-like stromal fronds, stromal hypercellularity and periglandular cuffing; graded as in the breast.",
    "mimic": "Fibroadenoma, mammary-type adenocarcinoma",
    "setting": [
      "Labium majus most common; mass that may grow rapidly. Average age 39 years (range 17–69); average size 33 mm.",
      "Thought to arise from anogenital mammary-like glands; proliferative lesions occur with germline PTEN mutation (Cowden syndrome). One genomic study of two low-grade tumors found ABL1 and TP53 mutations in one."
    ],
    "histology": [
      "Biphasic lesion with bland mammary-type glandular epithelium and prominent leaf-like stromal fronds projecting into glandular lumina.",
      "Regional variability in stromal cellularity is typical, with band-like hypercellular areas and increased mitotic activity around epithelial structures (periglandular cuffing).",
      "Classify as benign, borderline, or malignant using criteria analogous to those applied in the breast; the stromal component is the neoplastic component."
    ],
    "ihc": [
      "The source does not specify a diagnostic IHC panel for vulvar phyllodes tumor.",
      "The epithelial component is mammary-like; IHC is not presented as the primary discriminator in this source."
    ],
    "differential": [
      "Fibroadenoma: more uniform hypocellular stroma, without prominent leaf-like fronds or periglandular stromal hypercellularity.",
      "Primary mammary-type adenocarcinoma: malignant epithelial rather than stromal proliferation."
    ],
    "criteria": [
      "WHO essential: biphasic histology; mammary-like epithelium with prominent leaf-like architecture; hypercellular stroma. Malignant tumors may be staged as sarcomas (UICC TNM 9th ed.), since the stroma is neoplastic."
    ],
    "prognosis": [
      "About 20% recur locally, including some histologically benign tumors; no distant metastases reported. Criteria for malignant behavior are not well established for the vulva."
    ],
    "pitfalls": [
      "The source notes limited case numbers and that criteria predicting malignant behavior are not well established specifically for vulvar phyllodes tumors."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "hidradenoma",
    "name": "Hidradenoma papilliferum (papillary hidradenoma)",
    "site": "Vulva / perianal",
    "group": "glandular",
    "clue": "Small sharply circumscribed nodule of the labia majora or interlabial folds with complex papillary glands and a myoepithelial layer.",
    "mimic": "Papillary lesions of mammary-like glands, adenocarcinoma",
    "setting": [
      "(lecture) Labia majora or interlabial folds; origin from ectopic (anogenital mammary-like) tissue.",
      "(lecture) Benign, small, sharply circumscribed nodule covered by normal skin."
    ],
    "histology": [
      "(lecture) Complex papillary glandular pattern with a myoepithelial layer."
    ],
    "ihc": [
      "(lecture) Myoepithelial layer: p63, calponin, SMA.",
      "(lecture) Inner layer: pan-cytokeratin, CK7, ER/PR, GCDFP-15."
    ],
    "differential": [
      "Adnexal tumors other than mammary-type lesions are covered in the WHO Skin tumours volume, not in the vulvar chapter."
    ],
    "criteria": [],
    "prognosis": [],
    "pitfalls": [],
    "extras": [],
    "lectureOnly": true
  },
  {
    "id": "mullerian-papilloma",
    "name": "Müllerian papilloma",
    "site": "Vagina (or cervix)",
    "group": "vaginal",
    "clue": "Benign papillary Müllerian tumor of prepubertal girls with slender fibrovascular cores, bland epithelium (hobnail possible) and sparse mitoses.",
    "mimic": "Clear cell carcinoma, other papillary Müllerian lesions",
    "setting": [
      "Acceptable term: Müllerian papilloma of infancy. Vaginal and cervical sites with similar frequency; vaginal lesions most often in the upper vagina.",
      "Mostly prepubertal girls (ages 2–24 years); vaginal bleeding or discharge. Extremely rare; arises from Müllerian epithelium.",
      "Mucosal cases are friable polypoid lesions under 50 mm; intramural cases are solid-cystic mural masses."
    ],
    "histology": [
      "Exophytic mucosal or, less often, intramural lesion.",
      "Slender fibrovascular cores lined by bland cuboidal or columnar epithelium; hobnail morphology may be present.",
      "Nuclei uniform with fine chromatin; atypia absent or minimal; mitoses absent or sparse; squamous metaplasia may occur."
    ],
    "ihc": [
      "WHO does not define a specific diagnostic IHC panel or molecular signature; diagnosis is primarily morphologic.",
      "If clear cell carcinoma is considered, use an appropriate panel (for example, Napsin A and HNF1β); no vaginal-specific profile is given."
    ],
    "differential": [
      "Clear cell carcinoma, particularly when hobnail cells are conspicuous.",
      "Significant nuclear atypia, mitotic activity, complex destructive growth and infiltrative invasion argue against Müllerian papilloma."
    ],
    "criteria": [
      "WHO essential: papillary architecture; cuboidal or columnar epithelium without cytologic atypia. Benign; not staged."
    ],
    "prognosis": [
      "Favorable, but recurrence (including multiple recurrences) occurs; clear cell carcinoma after multiple recurrences was reported in one vaginal case. Follow clinically and assess recurrent lesions completely."
    ],
    "pitfalls": [],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "mixed-vagina",
    "name": "Mixed tumor of the vagina",
    "site": "Vagina",
    "group": "vaginal",
    "clue": "Benign, well-circumscribed mass of the posterior distal wall near the hymen: bland spindle cells and glandular/squamous epithelium.",
    "mimic": "Aggressive angiomyxoma, angiomyofibroblastoma, cellular angiofibroma, leiomyoma, carcinosarcoma",
    "setting": [
      "Not recommended term: spindle cell epithelioma. Posterior, distal wall near the hymen; asymptomatic or mass-related symptoms; mean age 40 years.",
      "Solid, soft, rubbery, mostly well circumscribed; 15–50 mm. Etiology and pathogenesis unknown."
    ],
    "histology": [
      "Cellular spindle-cell component often predominates (fascicles, cords, nests or reticular arrays) and is sharply demarcated from epithelium.",
      "Epithelial elements: mucinous glands, mature squamous epithelium, or both.",
      "Eosinophilic hyaline material or globules in myxomatous or collagenous stroma.",
      "Nuclear atypia minimal; mitoses usually low."
    ],
    "ihc": [
      "Coexpression of epithelial and mesenchymal markers: AE1/AE3, CK7, EMA, CD10, SMA, desmin, h-caldesmon, WT1, calretinin, BCL2, CD34.",
      "S100 and SOX10 are typically negative; the spindle cells strongly express epithelial markers."
    ],
    "differential": [
      "Aggressive angiomyxoma, angiomyofibroblastoma, cellular angiofibroma, leiomyoma, and malignant mixed Müllerian tumor/carcinosarcoma. WHO gives no definitive comparative IHC algorithm; use morphology, circumscription, vascular pattern, atypia, mitoses and site."
    ],
    "criteria": [
      "WHO essential: well-circumscribed tumor with morphologically benign epithelial (glandular and/or squamous) and spindle-cell components. Benign; not staged."
    ],
    "prognosis": [
      "Benign; local recurrence if incompletely excised."
    ],
    "pitfalls": [
      "Epithelial marker expression by the spindle component does not by itself indicate carcinoma or carcinosarcoma. Rely on the circumscribed, benign biphasic morphology with minimal atypia and low mitoses."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "fsp",
    "name": "Fibroepithelial stromal polyp",
    "site": "Vagina (vulva, cervix)",
    "group": "vaginal",
    "clue": "Benign polyp with hypocellular stroma abutting squamous epithelium; multinucleated stromal cells; desmin+, ER/PR+; pregnancy can cause pseudosarcomatous atypia.",
    "mimic": "Embryonal rhabdomyosarcoma (botryoid), leiomyosarcoma, aggressive angiomyxoma, angiomyofibroblastoma",
    "setting": [
      "Not recommended terms: fibroepithelial polyp; pseudosarcoma botryoides; mesodermal stromal polyp; vaginal polyp. Most common in the vagina, less often vulva, rarely cervix.",
      "Bleeding, discomfort or prolapsing mass; about half are incidental. Usually solitary (multiple in pregnancy). Reproductive-aged women, but any age; about 15% in pregnancy. Pregnancy and occasional tamoxifen suggest hormonal influence.",
      "Arises from hormone-responsive subepithelial stromal cells; RB1 inactivation proposed (data conflicting). Usually under 50 mm; soft to rubbery, grayish pink."
    ],
    "histology": [
      "Polypoid or pedunculated lesion lined by squamous epithelium.",
      "Hypocellular, poorly circumscribed subepithelial stroma directly abuts the surface epithelium, which may be thickened or ulcerated.",
      "Spindled to stellate stromal cells with delicate cytoplasmic processes in collagenous to edematous stroma.",
      "Multinucleated stromal cells are characteristic, subepithelial or perivascular, with rosette-like nuclei and abundant eosinophilic to amphophilic cytoplasm.",
      "Dilated capillaries and medium-sized arterioles (can be hyalinized); larger central vessels in some. Mitoses rare or absent.",
      "In pregnancy: hypercellularity, nuclear pleomorphism and mitoses (including atypical forms) can mimic sarcoma."
    ],
    "ihc": [
      "Desmin: consistently positive. ER/PR: consistently positive.",
      "CD34: sometimes positive; SMA: rarely positive.",
      "Myogenin/MYOD1: occasional nuclear positivity (coexpression of both not reported).",
      "HMGA2: nuclear positivity in a subset, especially large lesions. RB1 loss reported in some cases."
    ],
    "differential": [
      "Embryonal rhabdomyosarcoma (especially botryoid), leiomyoma/leiomyosarcoma, angiomyofibroblastoma, aggressive angiomyxoma and other lower genital tract stromal tumors. WHO gives no full marker matrix; interpret myogenin/MYOD1 carefully."
    ],
    "criteria": [
      "WHO essential: polypoid lesion with fibrovascular stromal core directly abutting overlying squamous epithelium. Benign; not staged."
    ],
    "prognosis": [
      "Benign but may recur locally, particularly with continued hormonal stimulation. Complete local excision is the treatment of choice for primary and recurrent lesions; postpartum regression can occur. The link between incomplete excision and recurrence is uncertain."
    ],
    "pitfalls": [
      "Do not equate atypia or mitoses alone with malignancy, especially in pregnancy; weigh architecture, multinucleated stromal cells, clinical setting and IHC."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "prepubertal-fibroma",
    "name": "Prepubertal fibroma (CALME)",
    "site": "Vulva",
    "group": "mesenchymal",
    "clue": "Painless unilateral labium majus enlargement in a prepubertal girl; hypocellular, patternless, infiltrative bland spindle cells; CD34+, ER/PR+.",
    "mimic": "Myofibroblastoma, cellular angiofibroma, deep (aggressive) angiomyxoma",
    "setting": [
      "Acceptable term: childhood asymmetrical labium majus enlargement (CALME). Poorly defined submucosal or subcutaneous diffuse enlargement; the labia majora is the most common site.",
      "Slow-growing, painless, usually unilateral swelling (rarely bilateral), enlarging over months to 3 years; 20–80 mm. Rare examples regress spontaneously.",
      "Uncommon; most patients are 3–13 years old. Rarely, identical lesions occur in adults, including after menopause.",
      "Etiology unknown; no predisposing genetic or environmental factor. Normal karyotypes in 6 cases. Proposed asymmetric physiologic enlargement from hormonal change in prepuberty (analogous to asymmetric breast swelling)."
    ],
    "histology": [
      "Typically presents as unilateral, painless enlargement of the labium majus rather than a discrete mass; the lesion is poorly defined and diffusely infiltrates pre-existing vulvar connective tissue in the submucosa and dermis.",
      "The proliferation is hypocellular and patternless, composed of bland spindle or occasional stellate fibroblastic cells in variably collagenous, edematous, or focally myxoid stroma.",
      "Collagen ranges from thick bundles to delicate wispy fibers. Cells have ovoid nuclei, fine chromatin, inconspicuous nucleoli, and poorly defined amphophilic cytoplasm.",
      "Nuclear atypia, pleomorphism, and necrosis are absent; mitotic activity is sparse or absent. Adnexal structures may be encircled by the infiltrative proliferation.",
      "Grossly, there is no discrete mass or discernible border; the cut surface is pinkish-gray to tan. hemorrhage and necrosis are absent."
    ],
    "ihc": [
      "CD34 is typically multifocal to strongly and diffusely positive.",
      "S100, SMA, and desmin are consistently negative in the described cases.",
      "ER and PR are commonly positive, although staining may be weak or patchy.",
      "No clinically relevant diagnostic molecular test is specified. No known predisposing genetic or environmental risk factor is established."
    ],
    "differential": [
      "Myofibroblastoma: generally a circumscribed mass with short intersecting fascicles and conspicuous hyalinized collagen; desmin and CD34 are commonly coexpressed, with frequent RB1 loss.",
      "Cellular angiofibroma: usually circumscribed and more cellular, with numerous thick-walled vessels.",
      "Deep (aggressive) angiomyxoma: deep, poorly circumscribed myxoid neoplasm with a characteristic infiltrative pattern and more prominent vascular component."
    ],
    "criteria": [
      "WHO essential: hypocellular, patternless, diffusely infiltrative growth of bland spindle cells; collagenous, edematous or occasionally myxoid stroma. Desirable: CD34 positivity."
    ],
    "prognosis": [
      "Clinically benign, but at least 30% have local recurrence, particularly after incomplete excision. Rare spontaneous regression."
    ],
    "pitfalls": [
      "The diffuse infiltrative edge should not be equated with malignancy. The defining combination is a hypocellular, patternless proliferation of cytologically bland fibroblasts in a prepubertal patient with asymmetric labial enlargement. Local recurrence is reported, particularly after incomplete excision."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "myofibroblastoma",
    "name": "Myofibroblastoma",
    "site": "Vulva / vagina / perineum",
    "group": "mesenchymal",
    "clue": "Circumscribed tumor of short intersecting fascicles of bland spindle cells with broad hyalinized collagen bands and fat; desmin+/CD34+, RB1 loss.",
    "mimic": "Cellular angiofibroma, spindle cell / pleomorphic lipoma, angiomyofibroblastoma",
    "setting": [
      "Acceptable terms: mammary-type myofibroblastoma; superficial myofibroblastoma (now included within this entity in WHO 6th ed.).",
      "About 45% of cases arise in the inguinal/groin region, including vulva, vagina and perineum. Slow-growing, painless mass; occasionally painful or incidental.",
      "Rare (fewer than 60 reported cases); fifth to sixth decade (range 4–96 years; median 54).",
      "Loss of 13q14 including RB1; related to the 13q/RB1 family (spindle cell / pleomorphic lipoma, cellular angiofibroma).",
      "Size from under 10 to 220 mm (median 66 mm); well circumscribed, mobile, rubbery to gelatinous, often whorled or nodular with fatty areas."
    ],
    "histology": [
      "Usually an unencapsulated but well-circumscribed tumor composed of bland spindle cells arranged in variably sized, generally short and haphazardly intersecting fascicles.",
      "Broad bands of hyalinized collagen are characteristic; ropey collagen may occur. The spindle cells have short, stubby nuclei with finely dispersed chromatin, small or inconspicuous nucleoli, and eosinophilic to amphophilic cytoplasm with indistinct borders.",
      "Cellularity varies widely, from highly cellular lesions to sparsely cellular, extensively hyalinized examples. The cellular variant may show a higher spindle-cell-to-collagen ratio, infiltrative margins, and storiform or herringbone areas.",
      "Mature adipocytes are common and may be a minor or predominant component. Other patterns include schwannoma-like palisading and focal epithelioid, deciduoid, or round-cell morphology.",
      "Scattered atypical mononuclear or multinucleated cells may represent degenerative-type atypia. Small hyalinized vessels and perivascular lymphocytes are frequent; mast cells may be present."
    ],
    "ihc": [
      "Diffuse coexpression of desmin and CD34 occurs in approximately 90% of cases, although either marker may occasionally be negative.",
      "SMA is expressed in about one third of cases.",
      "Nuclear RB1 expression is lost in approximately 90% of cases. RB1 loss is supportive in the appropriate morphologic setting, not independently diagnostic.",
      "Loss of 13q14, including RB1, is characteristic of the related tumor family. RB1 loss can be assessed by FISH or next-generation sequencing in selected diagnostically difficult cases.",
      "Superficial myofibroblastoma is included within the myofibroblastoma spectrum because of overlapping clinicopathological, immunohistochemical, and molecular features."
    ],
    "differential": [
      "Cellular angiofibroma: has numerous small-to-medium thick-walled vessels and typically lacks the diffuse desmin expression characteristic of many myofibroblastomas.",
      "Spindle cell / pleomorphic lipoma: shares RB1-pathway biology and may contain ropey collagen and adipocytes; correlate with the overall architecture and site.",
      "Angiomyofibroblastoma: has alternating cellularity and conspicuous vessels with perivascular clustering of tumor cells."
    ],
    "criteria": [
      "WHO essential: circumscribed tumor; haphazardly intersecting short fascicles of bland spindle cells; bands of hyalinized collagen; variable adipocytic component. Desirable: CD34 and desmin expression; RB1 loss in selected cases."
    ],
    "prognosis": [
      "Benign; local recurrence is rare even if margins are positive."
    ],
    "pitfalls": [
      "Degenerative atypia, occasional infiltrative margins, or a cellular/storiform pattern do not by themselves establish malignancy. The overall circumscribed architecture, bland cytology, hyalinized collagen, and supportive desmin/CD34/RB1 profile are important."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "cellular-angiofibroma",
    "name": "Cellular angiofibroma",
    "site": "Vulva (inguinoscrotal in men)",
    "group": "mesenchymal",
    "clue": "Circumscribed, cellular, bland spindle-cell nodule with numerous small to medium thick-walled vessels; RB1 loss; often mistaken for a Bartholin cyst.",
    "mimic": "Angiomyofibroblastoma, myofibroblastoma, deep (aggressive) angiomyxoma",
    "setting": [
      "Not recommended term: angiomyofibroblastoma-like tumor (in male patients).",
      "Superficial soft tissues of the vulvovaginal region (inguinoscrotal or paratesticular in men). Slow-growing, painless mass; the most frequent preoperative diagnosis is Bartholin gland cyst.",
      "Rare, in adults; women and men roughly equally affected, peak in the fifth decade for women and the seventh decade for men.",
      "Partial or complete loss of chromosome 13 (RB1) and/or 16, shared with spindle cell / pleomorphic lipoma, myofibroblastoma and vulvovaginal fibroepithelial stromal polyp.",
      "Size 6–250 mm (median 28 mm in women, 70 mm in men); round, oval or lobulated, soft to rubbery, grayish-pink to yellowish-brown. Hemorrhage or necrosis is exceptional."
    ],
    "histology": [
      "Usually a well-circumscribed superficial soft-tissue nodule, composed of moderately to highly cellular, uniform short spindle cells in edematous to fibrous stroma.",
      "Numerous small-to-medium-sized thick-walled vessels are a defining feature. Vascular lumina may be rounded, irregularly ectatic, or branching.",
      "Spindle cells are randomly distributed, occasionally in fascicles or with nuclear palisading. They have short oval-to-fusiform nuclei, inconspicuous nucleoli, and scant pale eosinophilic cytoplasm.",
      "Stroma contains wispy collagen, sometimes with short, delicate, densely eosinophilic collagen bundles; edema, hyalinization, or myxoid change may be present. Mast cells and perivascular lymphoid aggregates are common; adipocytes occur in nearly half of cases.",
      "Mitoses are generally sparse but may be more frequent. Degenerative nuclear enlargement/hyperchromasia, intravascular thrombi, and cystic change may occur.",
      "Rare cases show sarcomatous transformation, sometimes as an abrupt sarcomatous nodule with lipoblast-like, pleomorphic, or hyperchromatic spindle cells."
    ],
    "ihc": [
      "CD34 is positive in approximately 30–60% of tumors.",
      "SMA and desmin are variably expressed, each in approximately 10–20% of cases.",
      "ER and PR are expressed in many cases.",
      "RB1 loss is frequent and can support the diagnosis in a suitable morphologic context.",
      "Partial or complete losses of chromosome 13 (including RB1) and/or chromosome 16 have been described, supporting a pathogenetic relationship with myofibroblastoma, spindle cell / pleomorphic lipoma, and vulvovaginal fibroepithelial stromal polyp.",
      "Detection of RB1 loss may be helpful in diagnostically challenging cases."
    ],
    "differential": [
      "Angiomyofibroblastoma: often shows alternating hypo- and hypercellular areas, thin-walled vessels, and tumor cells clustered around vessels; desmin is usually positive.",
      "Myofibroblastoma: more characteristically shows short intersecting fascicles and broad hyalinized collagen bands, with frequent diffuse desmin/CD34 coexpression.",
      "Deep (aggressive) angiomyxoma: is typically much more hypocellular and myxoid, with infiltrative entrapment of adjacent tissues."
    ],
    "criteria": [
      "WHO essential: bland spindle cells, short bundles of delicate collagen fibers, and numerous small to medium thick-walled vessels, with or without adipose tissue. Desirable: loss of RB1 in selected settings."
    ],
    "prognosis": [
      "Local recurrence is very infrequent. Rare cases with atypia or sarcomatous transformation have recurred but did not metastasize."
    ],
    "pitfalls": [
      "Do not overcall malignancy solely because of increased mitoses or focal degenerative atypia. Sarcomatous transformation is rare; evaluate for a discrete morphologically sarcomatous component. Reported transformed cases have recurred but have not shown metastasis in the cited experience."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "amf",
    "name": "Angiomyofibroblastoma",
    "site": "Vulva (vagina 10–15%)",
    "group": "mesenchymal",
    "clue": "Small, well-circumscribed superficial mass with alternating hypo- and hypercellular zones and bland cells clustered around thin-walled vessels; desmin+, ER/PR+.",
    "mimic": "Deep (aggressive) angiomyxoma, cellular angiofibroma, myofibroblastoma, fibroepithelial stromal polyp",
    "setting": [
      "Pelviperineal subcutaneous tissue; most arise in the vulva and about 10–15% in the vagina. Rarely in men.",
      "Painless, slowly growing subcutaneous mass often misinterpreted as a cyst; occasionally pedunculated; usually smaller than 50 mm.",
      "Rare benign soft tissue tumor of young to middle-aged women of reproductive age. Thought to derive from subepithelial mesenchyme of the lower genital tract.",
      "Well demarcated, usually unencapsulated (thin pseudocapsule possible); tan-white solid cut surface."
    ],
    "histology": [
      "Usually a well-demarcated, unencapsulated superficial tumor, most often vulvar and generally smaller than 5 cm.",
      "Alternating hypocellular and hypercellular areas are characteristic, with prominent small-to-medium-sized thin-walled vessels; thick-walled, often hyalinized vessels may also be present.",
      "The stroma ranges from myxedematous to fibrous, including fine fibrils or sclerotic plaques. Bland spindle, ovoid, and epithelioid cells occur singly or in small nests and cords and tend to cluster around vessels.",
      "Binucleated and multinucleated cells may be present. Mitoses are rare or absent. Mast cells and lymphocytes may be sparse; mature adipocytes can be focal or, rarely, nearly diffuse (lipomatous angiomyofibroblastoma)."
    ],
    "ihc": [
      "Most cases show desmin positivity. Desmin may be reduced or absent in postmenopausal patients.",
      "SMA and pan-muscle actin are variably expressed.",
      "Tumor cells are consistently positive for ER and PR; CD34 is occasionally positive.",
      "Most angiomyofibroblastomas harbor recurrent MTG1::CYP2E1 fusion transcripts. Detection of this fusion can support the diagnosis."
    ],
    "differential": [
      "Cellular angiofibroma: has more uniformly distributed spindle cells and numerous thick-walled vessels; CD34 is more often positive, while desmin is less consistently expressed.",
      "Deep (aggressive) angiomyxoma: is poorly circumscribed, deeply situated, paucicellular, and infiltrative, with entrapment of muscle, nerve, and fat.",
      "Myofibroblastoma: shows short intersecting fascicles and prominent hyalinized collagen bands, often with CD34/desmin coexpression and RB1 loss."
    ],
    "criteria": [
      "WHO essential: well-circumscribed tumor; prominent small to medium-sized blood vessels with clustered, cytologically bland spindled to ovoid/epithelioid tumor cells; infrequent to absent mitotic figures. Diagnostic molecular test: MTG1::CYP2E1 fusion can support the diagnosis."
    ],
    "prognosis": [
      "No recurrence potential; one case with sarcomatous transformation recurred locally 2 years after excision."
    ],
    "pitfalls": [
      "Perivascular clustering of bland tumor cells in alternating cellularity is a key architectural clue. Do not confuse the usually small, circumscribed angiomyofibroblastoma with deep (aggressive) angiomyxoma, in which infiltrative growth is the defining concern."
    ],
    "extras": [
      "(lecture) Benign, does not recur; grossly well circumscribed and smaller than deep angiomyxoma.",
      "(lecture) Alternating hypercellular and hypocellular zones; spindle and plump stromal cells with eosinophilic cytoplasm aggregate around small thin-walled vessels.",
      "(lecture) Minimal stromal mucin, red blood cell extravasation, atypia or mitoses; mast cells common.",
      "(lecture) IHC: vimentin+, desmin+, actin+, S100 variable, ER/PR+, SMA−. Where this differs from WHO (SMA and pan-muscle actin variably expressed), follow WHO."
    ],
    "lectureOnly": false
  },
  {
    "id": "cutaneous-myxoma",
    "name": "Cutaneous myxoma (superficial angiomyxoma)",
    "site": "Vulva",
    "group": "mesenchymal",
    "clue": "Superficial multinodular myxoid lobules with sparse bland stellate cells, arborizing vessels and stromal neutrophils; multifocal lesions suggest Carney complex.",
    "mimic": "Deep (aggressive) angiomyxoma, angiomyofibroblastoma, other superficial myxoid lesions",
    "setting": [
      "Preferred term: cutaneous myxoma (superficial angiomyxoma), because not all tumors have prominent vessels. Arises in dermis and/or superficial subcutis of the vulva.",
      "Slow-growing, asymptomatic, often exophytic; most are under 30 mm; usually polypoid with a gelatinous lobulated cut surface.",
      "Uncommon; sporadic or associated with Carney complex. Large series: mean age 55 years (range 7–91).",
      "Multifocal lesions may reflect Carney complex (autosomal dominant; PRKAR1A at 17q24 or, less commonly, 2p16): skin pigmentation abnormalities, endocrine tumors, myxomas, psammomatous melanotic schwannomas and testicular large cell calcifying Sertoli cell tumors."
    ],
    "histology": [
      "A superficial dermal or subcutaneous lesion, usually polypoid or exophytic, composed of multinodular, relatively circumscribed lobules of myxoid stroma.",
      "Lobules contain sparse bland spindle-shaped and stellate cells with delicate cytoplasmic processes and thin-walled, sometimes arborizing vessels. Not every tumor has prominent vascularity, which is why cutaneous myxoma is the preferred term.",
      "Tumor cells have ovoid-to-round nuclei and may show nuclear inclusions; cytological atypia and mitotic activity are usually absent.",
      "A neutrophilic stromal infiltrate is often present. Entrapment of epithelial structures, especially hair follicles, may occur; follicular induction is less common."
    ],
    "ihc": [
      "The source does not specify a characteristic diagnostic immunohistochemical profile for this entity. Morphology and superficial anatomic limitation are central.",
      "Multifocal cutaneous myxomas may be associated with Carney complex, an autosomal dominant syndrome commonly related to PRKAR1A (17q24) alterations.",
      "PRKAR1A mutations can be detected in cases associated with Carney complex."
    ],
    "differential": [
      "Deep (aggressive) angiomyxoma: arises in deep soft tissue, is poorly marginated and infiltrative, and entraps muscle, nerve, and adipose tissue; it commonly expresses desmin and nuclear HMGA2.",
      "Angiomyofibroblastoma: has a more cellular perivascular pattern, alternating cellularity, and usually desmin/ER/PR expression.",
      "Other superficial myxoid lesions: assess depth, circumscription, lobular architecture, vascular pattern, and stromal inflammatory cells."
    ],
    "criteria": [
      "WHO essential: involvement limited to skin or subcutis; non-infiltrative growth; lobules of myxoid stroma with cytologically bland spindled to stellate cells; arborizing vasculature; stromal neutrophils."
    ],
    "prognosis": [
      "Originally reported recurrence 30%, but the true rate is probably much below 10%."
    ],
    "pitfalls": [
      "The lesion should be confined to dermis and/or superficial subcutis and show non-infiltrative lobular growth. If multiple cutaneous myxomas are present, consider Carney complex rather than treating the lesions as unrelated sporadic nodules."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "angiomyxoma",
    "name": "Deep (aggressive) angiomyxoma",
    "site": "Vulva / vagina / perineum / pelvis",
    "group": "mesenchymal",
    "clue": "Deep, poorly marginated, paucicellular myxoid tumor with bland cells and mixed-caliber vessels that entraps muscle, nerve and fat; HMGA2+, desmin+; recurrence-prone.",
    "mimic": "Angiomyofibroblastoma, cutaneous myxoma, cellular angiofibroma, myxoid sarcomas, fibroepithelial stromal polyp",
    "setting": [
      "Deep soft tissue of the vulvovaginal region, perineum and pelvis. Large painless mass or poorly defined swelling; rarely pedunculated; may grow rapidly in pregnancy. Often clinically mistaken for a Bartholin cyst or hernia; usually larger and deeper than clinically appreciated.",
      "Rare (about 350 cases reported); mostly reproductive-age women (range 18–63; peak 31–35 years), but also men (M:F about 1:6.6).",
      "HMGA2 (12q14.3) rearrangements in about one third (partners include YAP1 and C12orf42).",
      "Unencapsulated, vaguely circumscribed, 15–200 mm; glistening gelatinous to fibrogelatinous cut surface; congestion, hemorrhage or fibrosis may occur."
    ],
    "histology": [
      "A deep, poorly or vaguely circumscribed, unencapsulated tumor composed of uniformly paucicellular bland oval, spindle, and stellate cells in abundant loose myxomatous stroma with delicate collagen fibrils.",
      "Nuclear atypia and mitotic activity are typically absent. Despite bland cytology, infiltrative growth is frequent, with entrapment of skeletal muscle, nerve, and adipose tissue.",
      "The vascular component includes capillary-like vessels and medium-sized vessels, some with thick muscular walls or hyalinization.",
      "Perivascular cuffs of delicate fibrillary collagen and small bundles of smooth muscle, sometimes arranged around vessels, are common. Recurrent lesions may show more fibro-sclerotic stroma and conspicuous vascularity with perivascular hyalinization.",
      "Grossly, the tumor is often larger than appreciated clinically, with a glistening gelatinous to fibrogelatinous cut surface; hemorrhage, vascular congestion, or fibrosis may occur."
    ],
    "ihc": [
      "Desmin is often positive.",
      "SMA, ER, PR, and CD34 are variably positive.",
      "Nuclear HMGA2 immunoreactivity is present in most cases and is a useful supportive marker; it should be interpreted with the characteristic deep infiltrative morphology.",
      "HMGA2 locus rearrangements at 12q14.3 have been identified in approximately one third of tumors. Rearrangements may have diverse partners; molecular testing is not described as routinely required for diagnosis."
    ],
    "differential": [
      "Angiomyofibroblastoma: usually small, superficial, circumscribed, and alternating in cellularity, with perivascular clustering of tumor cells.",
      "Cutaneous myxoma: superficial dermal/subcutaneous, lobulated and non-infiltrative, often with stromal neutrophils.",
      "Cellular angiofibroma: more cellular, circumscribed, and characterized by numerous thick-walled vessels.",
      "Myofibroblastoma: typically circumscribed, with short fascicles and broad hyalinized collagen bands."
    ],
    "criteria": [
      "WHO essential: poorly marginated; uniformly paucicellular proliferation of bland spindle, oval or stellate cells in myxedematous stroma; capillary-like and medium/large-sized vessels. Desirable: perivascular hyalinization; delicate fibrillary collagen and smooth muscle bundles, often perivascular."
    ],
    "prognosis": [
      "Local recurrence in up to 30–40%, sometimes decades later, usually after incomplete excision. Wide local excision (10 mm margins) is recommended; GnRH agonist therapy has been used for unresectable tumors."
    ],
    "pitfalls": [
      "The tumor is cytologically bland but not biologically innocuous: local recurrence may occur in 30–40% of cases, sometimes decades after excision, particularly after incomplete removal. Its deep infiltrative extent can exceed the clinical impression."
    ],
    "extras": [
      "(lecture) Reproductive age, 20–30 years (WHO: peak 31–35 years); large, gelatinous, ill-defined border. Indolent but recurs (about 30%; WHO: up to 30–40%).",
      "(lecture) Hypocellular myxomatous stroma with many thin- and thick-walled vessels; spindled and stellate cells and mast cells; extravasated red blood cells; no mitoses, atypia or bizarre stromal cells.",
      "(lecture) IHC: desmin+, ER/PR+, SMA variable, MSA+, HMGA2+. Where lecture and WHO differ, follow WHO."
    ],
    "lectureOnly": false
  },
  {
    "id": "bcc",
    "name": "Basal cell carcinoma (BCC)",
    "site": "Vulva",
    "group": "other",
    "clue": "Basaloid nests with peripheral palisading and retraction; diffuse BerEP4/BCL2, p16 patchy; no desmoplasia.",
    "mimic": "Basaloid SCC (including perianal), other basaloid adnexal neoplasms",
    "setting": [
      "Not recommended terms: basal cell epithelioma; basalioma; trichoblastic carcinoma. Labium majus most frequent; vulvar lump and/or pruritus; papule or nodule, may be ulcerated or pigmented.",
      "Under 5% of vulvar malignancies and under 1% of all BCCs; ages 44–99 years. At sun-protected sites BCC has recurrent PTCH1 and hedgehog pathway alterations without UV signatures."
    ],
    "histology": [
      "Nests of basaloid tumor cells with hyperchromatic nuclei and scant cytoplasm; peripheral palisading is characteristic at the tumor-stromal interface.",
      "Stromal changes include fibromyxoid alteration, retraction clefts, calcification, keloidal-type collagen, and amyloid deposition. Desmoplasia is not a feature in the source description.",
      "Melanocytes may colonize tumor nests, with melanin pigment. Keratinizing BCC shows central mature keratinization; nodulocystic BCC shows cystic degeneration."
    ],
    "ihc": [
      "Strong p40/p63, CK5/6, BCL2, BerEP4, and CD10.",
      "Typically negative for EMA, CEA, and CK20.",
      "p16 is usually patchy rather than block-type.",
      "Neuroendocrine markers may be positive and should not be overinterpreted.",
      "Diffuse BerEP4 and lack of block p16 help separate BCC from basaloid SCC, especially in the perianal region."
    ],
    "differential": [
      "Basaloid SCC: diffuse BerEP4 and lack of block p16 support BCC over basaloid SCC.",
      "Other basaloid adnexal neoplasms: correlate with architecture and site; these are not comprehensively covered in this source."
    ],
    "criteria": [
      "WHO essential: nests of basaloid cells with hyperchromatic nuclei, minimal cytoplasm and peripheral palisading. No specific staging."
    ],
    "prognosis": [
      "Simple wide excision is curative in most cases. Risk factors for recurrence: size over 20 mm, thickness over 3 mm, close margins. Distant spread has not been described."
    ],
    "pitfalls": [
      "BerEP4 positivity is useful but should be interpreted with the classic palisading/retraction morphology and the p16 pattern."
    ],
    "extras": [],
    "lectureOnly": false
  },
  {
    "id": "lichen-sclerosus",
    "name": "Lichen sclerosus (lichen sclerosus et atrophicus)",
    "site": "Vulva",
    "group": "other",
    "clue": "Pruritic white patches with a subepithelial homogenized zone and a lymphocytic band; not premalignant but a setting for HPV-independent VIN.",
    "mimic": "Other vulvar dermatoses, HPV-independent VIN",
    "setting": [
      "(lecture) About 30% of non-neoplastic vulvar lesions; 90% multiple; etiology unknown; HLA-DQ7 association.",
      "(lecture) Children or elderly White women; pruritic, irregular white patches."
    ],
    "histology": [
      "(lecture) Subepithelial homogenized (sclerotic) zone; overlying epithelium often atrophic.",
      "(lecture) Band of lymphocytes beneath the homogenized zone."
    ],
    "ihc": [],
    "differential": [
      "WHO links long-standing lichen sclerosus to HPV-independent VIN and SCC; see those cards. Basal-only p53 overexpression can occur in inflammatory dermatoses and must not be overcalled."
    ],
    "criteria": [],
    "prognosis": [
      "(lecture) Not premalignant; a predisposing factor, associated with dVIN (HPV-independent VIN, p53abn)."
    ],
    "pitfalls": [],
    "extras": [],
    "lectureOnly": true
  },
  {
    "id": "clear-cell",
    "name": "Clear cell carcinoma of the vagina (mesonephroid carcinoma)",
    "site": "Vagina",
    "group": "other",
    "clue": "Upper vagina or cervix in young women (mean age 17 in the lecture), two thirds with prenatal DES exposure; clear glycogen-rich cells and hobnail cells.",
    "mimic": "Müllerian papilloma, yolk sac tumor, microglandular hyperplasia",
    "setting": [
      "(lecture) Upper vagina or cervix; mean age 17 years; two thirds with prenatal DES exposure. Good prognosis but 25% recur.",
      "(lecture) Gross: polypoid and nodular, flat or ulcerated, superficial invasion; anterior wall, upper third.",
      "WHO: addressed in the cervical (Müllerian glandular) chapters, not expanded in the vaginal chapter."
    ],
    "histology": [
      "(lecture) Tubules, cysts, solid and papillary areas.",
      "(lecture) Abundant clear cytoplasm, glycogen positive, mucin negative.",
      "(lecture) Hyaline globules; hobnail cells; rare mitoses."
    ],
    "ihc": [
      "(lecture) CK7+, ER variable, vimentin+, CD15+, BCL2+, CA125+; CK20−, PR−."
    ],
    "differential": [
      "Müllerian papilloma when hobnail cells are conspicuous: atypia, mitoses and destructive invasion favor carcinoma."
    ],
    "criteria": [],
    "prognosis": [],
    "pitfalls": [],
    "extras": [],
    "lectureOnly": true
  },
  {
    "id": "rms",
    "name": "Botryoid (embryonal) rhabdomyosarcoma",
    "site": "Vagina",
    "group": "other",
    "clue": "Most common malignant vaginal tumor of children (under 5 years): grape-like polyps with a cambium layer; desmin+, myogenin+, MYOD1+.",
    "mimic": "Fibroepithelial stromal polyp, mixed tumor",
    "setting": [
      "(lecture) Mostly under 5 years, anterior vaginal wall; 10-year survival 91%; grossly grape-like clusters.",
      "WHO covers sarcomas in separate chapters."
    ],
    "histology": [
      "(lecture) Myxoid stroma with undifferentiated small round or spindle cells.",
      "(lecture) Spindle cells with oval nuclei and cytoplasm protruding from one end; some resemble tennis rackets with bright eosinophilic granular cytoplasm.",
      "(lecture) Cambium layer: tumor cells crowded beneath intact vaginal epithelium and around blood vessels."
    ],
    "ihc": [
      "(lecture) Desmin+, actin+, myogenin+, MYOD1+."
    ],
    "differential": [
      "Fibroepithelial stromal polyp can express myogenin or MYOD1 in occasional nuclei, but lacks a cambium layer and high cellularity."
    ],
    "criteria": [],
    "prognosis": [],
    "pitfalls": [],
    "extras": [],
    "lectureOnly": true
  }
];

export const entityFigures: Record<string, Figure[]> = {
  "lichen-sclerosus": [
    {
      "file": "lichen-sclerosus-1.jpg",
      "alt": "Lichen sclerosus histology",
      "caption": "Lichen sclerosus: thin, atrophic epithelium over a pale homogenized (sclerotic) upper dermis with a band-like lymphocytic infiltrate beneath it.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 4; original image source not stated on the slide"
    }
  ],
  "hidradenoma": [
    {
      "file": "hidradenoma-1.jpg",
      "alt": "Hidradenoma papilliferum, four panels",
      "caption": "Hidradenoma papilliferum: circumscribed nodule (upper left) with complex papillary glands at progressively higher power.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 6; original image source not stated on the slide"
    }
  ],
  "hsil": [
    {
      "file": "hsil-1.jpg",
      "alt": "HPV-associated VIN (HSIL), four panels",
      "caption": "HPV-associated (usual-type) VIN/HSIL: thickened, warty to basaloid epithelium with diffuse atypia, immaturity and nuclear crowding (low power above, higher power below).",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 8; original image source not stated on the slide"
    }
  ],
  "hpvi-vin": [
    {
      "file": "hpvi-vin-1.jpg",
      "alt": "VIN simplex / differentiated VIN",
      "caption": "Differentiated VIN (VIN simplex; now HPV-independent VIN, p53abn): thickened epithelium with elongated, anastomosing rete ridges under surface parakeratosis. The slide labels this image “VIN simplex” within the “VIN, HPV−” section.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 11; original image source not stated on the slide"
    },
    {
      "file": "hpvi-vin-2.jpg",
      "alt": "Keratinizing epithelium with basal atypia",
      "caption": "Keratinizing squamous epithelium with basal atypia and parakeratosis. Grouped with HPV-independent VIN by slide order (the slide is untitled).",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 10; original image source not stated on the slide"
    },
    {
      "file": "hpvi-vin-3.jpg",
      "alt": "Elongated rete ridges",
      "caption": "Acanthotic epithelium with elongated, anastomosing rete ridges. Grouped with HPV-independent VIN by slide order (the slide is untitled).",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 10; original image source not stated on the slide"
    }
  ],
  "paget": [
    {
      "file": "paget-1.jpg",
      "alt": "Paget disease of the vulva, four panels",
      "caption": "Paget disease: large pale, vacuolated cells scattered through the epidermis, shown at increasing magnification.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 13; original image source not stated on the slide"
    },
    {
      "file": "paget-2.jpg",
      "alt": "Paget disease immunostains",
      "caption": "Paget disease immunostains (panels labeled on the slide): mucicarmine, CEA, CK7 and GCDFP15 highlight the intraepidermal Paget cells.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 14; original image source not stated on the slide"
    }
  ],
  "angiomyxoma": [
    {
      "file": "angiomyxoma-1.jpg",
      "alt": "Deep angiomyxoma, low power",
      "caption": "Deep (aggressive) angiomyxoma, low power: ill-defined hypocellular myxoid lesion beneath the epidermis.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 16; the slide carries the credit “webpathology.com”"
    },
    {
      "file": "angiomyxoma-2.jpg",
      "alt": "Deep angiomyxoma, high power",
      "caption": "Deep angiomyxoma, high power: bland spindled and stellate cells in myxoid stroma around a thin-walled vessel.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 16; the slide carries the credit “webpathology.com”"
    },
    {
      "file": "angiomyxoma-3.jpg",
      "alt": "Deep angiomyxoma vessels",
      "caption": "Deep angiomyxoma: sparse cells in myxoid stroma with scattered thick- and thin-walled vessels.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 17; original image source not stated on the slide"
    },
    {
      "file": "angiomyxoma-4.jpg",
      "alt": "Deep angiomyxoma vessels, medium power",
      "caption": "Deep angiomyxoma: variably sized vessels with extravasated red blood cells in a hypocellular myxoid background.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 17; original image source not stated on the slide"
    }
  ],
  "amf": [
    {
      "file": "amf-1.jpg",
      "alt": "Angiomyofibroblastoma",
      "caption": "Angiomyofibroblastoma: cellular and paucicellular zones with stromal cells clustered around small vessels.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 19; original image source not stated on the slide"
    },
    {
      "file": "amf-2.jpg",
      "alt": "Angiomyofibroblastoma, medium power",
      "caption": "Angiomyofibroblastoma: spindle and plump stromal cells around thin-walled vessels in a loose stroma.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 19; original image source not stated on the slide"
    },
    {
      "file": "amf-3.jpg",
      "alt": "Angiomyofibroblastoma, cellular area",
      "caption": "Angiomyofibroblastoma: hypercellular zone with perivascular aggregation of stromal cells.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 19; original image source not stated on the slide"
    }
  ],
  "clear-cell": [
    {
      "file": "clear-cell-1.jpg",
      "alt": "Clear cell carcinoma, clear cells",
      "caption": "Clear cell carcinoma of the vagina (19-year-old): solid area of cells with abundant clear cytoplasm.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 22; original image source not stated on the slide"
    },
    {
      "file": "clear-cell-2.jpg",
      "alt": "Clear cell carcinoma, tubulocystic",
      "caption": "Clear cell carcinoma of the vagina: tubules, cysts and papillary structures with hobnail cells.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 22; original image source not stated on the slide"
    }
  ],
  "rms": [
    {
      "file": "rms-1.jpg",
      "alt": "Botryoid rhabdomyosarcoma, polypoid",
      "caption": "Botryoid rhabdomyosarcoma (4-year-old): polypoid fragments with a densely cellular subepithelial zone (arrowheads from the slide).",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 24; original image source not stated on the slide"
    },
    {
      "file": "rms-2.jpg",
      "alt": "Botryoid rhabdomyosarcoma, cambium layer",
      "caption": "Botryoid rhabdomyosarcoma: cambium layer of crowded small tumor cells beneath intact vaginal epithelium.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 24; the slide labels the image “Modern Pathology”"
    },
    {
      "file": "rms-3.jpg",
      "alt": "Botryoid rhabdomyosarcoma, polypoid, 5-year-old",
      "caption": "Botryoid rhabdomyosarcoma (5-year-old; lecture review question): polypoid lesion with a densely cellular subepithelial layer.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 109; original image source not stated on the slide"
    },
    {
      "file": "rms-4.jpg",
      "alt": "Botryoid rhabdomyosarcoma, cambium layer, 5-year-old",
      "caption": "Botryoid rhabdomyosarcoma: cambium layer of small round and spindle tumor cells beneath the epithelium.",
      "credit": "Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (lecture, updated 12/06/2016), slide 109; original image source not stated on the slide"
    }
  ]
};

export const glanceRules: string[] = [
  "Classify every squamous lesion by HPV status. Block-type p16 with wild-type p53: HPV-associated. Non-block p16 with mutation-type p53: HPV-independent, p53abn. Non-block p16 with wild-type p53: HPV-independent, p53wt (vulva: prognosis between the two).",
  "Basal-sparing wild-type p53 (suprabasal staining, basal cells spared) is specific for HPV-associated lesions. Basal-only p53 overexpression also occurs in inflammatory dermatoses; do not call it mutation-type without context.",
  "Morphology alone cannot reliably classify HPV-associated versus HPV-independent lesions or SCC. If p16/HPV testing is unavailable, report “SCC, HPV status undetermined.”",
  "Vulva: HPV-independent VIN arises in lichen sclerosus and other dermatoses (p53abn: differentiated pattern; p53wt: verruciform acanthotic). Vagina: no HPV-independent precursor of vaginal SCC is recognized.",
  "Appendageal extension by HSIL is common and is not stromal invasion; look for irregular nests, loss of polarity, eosinophilic cytoplasm and desmoplasia.",
  "A primary vaginal tumor is a diagnosis of exclusion: exclude a cervical or vulvar SCC (within 5 years) for SCC, and a cervical, endometrial, colorectal, urinary or other primary for glandular tumors.",
  "Intestinal markers (CDX2, CK20, SATB2, CEA) show phenotype, not site of origin. Prostatic markers (PSA, PAP, NKX3.1, P501S) plus a periurethral epicenter suggest Skene gland adenocarcinoma.",
  "Vulvar Paget disease is CK7+ and GATA3+; diffuse CK20, CDX2 or uroplakin-3 suggests secondary Paget disease. A dermally centered carcinoma with no or focal epidermal involvement is mammary-type adenocarcinoma, not invasive Paget disease.",
  "Vulvar mesenchymal lesions: first decide superficial and circumscribed versus deep and infiltrative. Deep (aggressive) angiomyxoma is defined by infiltrative growth despite bland cytology and recurs in up to 30–40%.",
  "Vessels and collagen are the key clues: thick-walled vessels (cellular angiofibroma), thin-walled vessels with perivascular cell clustering (angiomyofibroblastoma), broad hyalinized collagen bands (myofibroblastoma), delicate collagen in a hypocellular patternless lesion (prepubertal fibroma).",
  "RB1 loss supports myofibroblastoma and cellular angiofibroma but is not specific; HMGA2 (nuclear) supports deep angiomyxoma; MTG1::CYP2E1 supports angiomyofibroblastoma. Use panels in context, never a single marker."
];

export const coreCards: [string, string, string][] = [
  [
    "Core classification",
    "HPV-associated vs. HPV-independent",
    "Use p16 and p53 patterns; morphology alone cannot reliably classify every precursor or invasive SCC."
  ],
  [
    "IHC priority",
    "Interpret staining patterns",
    "Block vs. non-block p16 and wild-type vs. mutation-type p53 are more useful than a simple positive/negative label."
  ],
  [
    "Critical safeguard",
    "Prove stromal invasion",
    "Separate appendageal extension by HSIL from true invasion; seek irregular nests, loss of polarity, and desmoplasia."
  ]
];

export const principles: string[] = [
  "Mesenchymal tumors: WHO 6th edition consolidates mesenchymal tumors of the female genital tract into one chapter organized by tissue type. This page covers the six fibroblastic, myofibroblastic and myxoid vulvar entities; leiomyoma, sarcomas and other mesenchymal tumors are in their own chapters.",
  "Primary vaginal malignancies are rare. SCC is the most common primary vaginal cancer; most are HPV-associated, but HPV-independent SCC also occurs.",
  "Primary vaginal adenocarcinomas are uncommon; most adenocarcinomas involving the vagina represent direct extension or metastasis from another site.",
  "Before diagnosing primary vaginal SCC, exclude a concurrent cervical or vulvar SCC and review the history of either malignancy. A cervical or vulvar SCC within the preceding 5 years is generally considered to exclude a new primary vaginal SCC.",
  "For glandular tumors, exclude a cervical, endometrial, colorectal, urinary tract, or other primary as appropriate to the morphology and location.",
  "HPV-associated squamous lesions may be multifocal across the cervix, vagina, vulva, perineum, and anal/perianal region.",
  "The WHO source recognizes HPV-independent CIN as a category (parallel to the vulva) but does not establish a corresponding HPV-independent precursor for HPV-independent vaginal SCC.",
  "Vulva: tumors of adnexal origin other than mammary-type tumors and Bartholin lesions are in the WHO Skin tumours volume; mesenchymal and melanocytic tumors are in separate chapters; condyloma and seborrheic keratosis-like lesions are covered with SIL; Bartholin cysts and other benign non-neoplastic lesions are not covered.",
  "Vagina: clear cell carcinoma, gastric-type adenocarcinoma, endometrioid carcinoma, mesonephric adenocarcinoma, carcinosarcoma, adenosquamous carcinoma, adenosarcoma, sarcomas and germ cell tumors are addressed in other WHO chapters and are not expanded here (a lecture card for vaginal clear cell carcinoma is included)."
];

export const lastTable: [string, string, string][] = [
  [
    "LSIL",
    "VaIN 1; condyloma (when applicable)",
    "Usually productive, transient HPV infection; commonly regresses."
  ],
  [
    "HSIL",
    "VaIN 2 and VaIN 3",
    "Transforming infection, almost always associated with high-risk HPV."
  ]
];

/** p16 / p53 interpretation guide (marker pattern, practical interpretation) */
export const ihcRules: [string, string][] = [
  [
    "p16 block-type",
    "Supports HPV-associated SIL/SCC when staining is strong, continuous, nuclear and cytoplasmic."
  ],
  [
    "p16 patchy/non-block",
    "Typical of LSIL/condyloma and HPV-independent VIN/SCC; interpret with p53 and morphology."
  ],
  [
    "p53 wild type",
    "Heterogeneous basal/suprabasal staining; basal-sparing suprabasal staining is particularly supportive of HPV-associated lesions."
  ],
  [
    "p53 mutation-type",
    "Basal or diffuse overexpression, null pattern, or cytoplasmic staining; supports HPV-I p53abn subtype."
  ],
  [
    "CK7 / GATA3 / CEA",
    "Support Paget disease in the appropriate intraepidermal large-cell morphology."
  ],
  [
    "BerEP4 / BCL2",
    "Strong expression supports BCC in the setting of basaloid nests and peripheral palisading."
  ],
  [
    "ER / PR / HER2",
    "Use breast-type biomarker assessment for mammary gland-type adenocarcinoma and, when invasive, Paget disease."
  ]
];

/** Squamous neoplasia side-by-side (entity, histology, IHC pattern, classification) */
export const comparisonRows: [string, string, string, string][] = [
  [
    "HSIL",
    "Basal-to-full-thickness atypia; loss of maturation",
    "Block p16; wild-type p53 (may be basal-sparing)",
    "HPV-associated"
  ],
  [
    "HPV-I VIN, p53abn",
    "Basal pleomorphism/disarray; premature maturation; often keratinizing",
    "Non-block p16; mutation-type p53",
    "HPV-independent precursor"
  ],
  [
    "HPV-I VIN, p53wt",
    "Verruciform acanthosis; altered maturation; minimal atypia",
    "Non-block p16; wild-type p53",
    "HPV-independent precursor"
  ],
  [
    "HPV-A SCC",
    "Invasive basaloid/warty or mixed pattern; invasion",
    "Block p16; usually wild-type p53",
    "HPV-associated invasive SCC"
  ],
  [
    "HPV-I SCC",
    "Usually keratinizing, infiltrative; keratin pearls",
    "Non-block p16; p53 pattern classifies subtype",
    "HPV-independent invasive SCC"
  ],
  [
    "LSIL / condyloma",
    "Preserved maturation; koilocytosis; papillomatous (condyloma)",
    "Non-block (patchy) p16; Ki-67 in lower epithelium (may reach upper third)",
    "HPV-associated, low grade (vulva: low-risk HPV 6/11 mostly)"
  ],
  [
    "SCC, HPV status undetermined",
    "Invasive SCC; morphology cannot assign HPV status",
    "p16/HPV testing unavailable or uninterpretable",
    "Acceptable designation; most are probably HPV-associated"
  ]
];

export const quickIhc: [string, string, string][] = [
  [
    "HPV-associated vs HPV-independent SCC",
    "p16, p53; high-risk HPV ISH/PCR if needed",
    "Block p16 supports HPV association; non-block/negative p16 with negative HPV testing supports HPV independence. p53 mutation-type is common but not universal in HPV-independent SCC."
  ],
  [
    "Intestinal differentiation",
    "CDX2, CK20, SATB2, CEA; CK7, PAX8, ER/PR as context",
    "Confirms phenotype, not site of origin. Exclude GI primary."
  ],
  [
    "Skene gland / prostatic-type adenocarcinoma",
    "PSA, PAP, NKX3.1, P501S; consider AR and AMACR",
    "A concordant prostatic marker panel plus periurethral epicenter is supportive."
  ],
  [
    "Müllerian papilloma vs clear cell carcinoma",
    "Morphology first; consider Napsin A and HNF1β in the differential",
    "Source does not define a specific vaginal papilloma IHC panel. Assess atypia, mitoses, and invasion."
  ],
  [
    "Fibroepithelial stromal polyp",
    "Desmin, ER, PR; optional CD34, SMA, HMGA2, RB1 as indicated",
    "Characteristic stromal phenotype; no single marker substitutes for morphology."
  ],
  [
    "Mixed tumor (vagina) / mixed tumor (vulva)",
    "Broad epithelial and mesenchymal panel guided by morphology (vulva: SOX10, p63, S100, calponin, SMA, EMA, PLAG1)",
    "Coexpression may occur in spindle cells; benign biphasic morphology is central."
  ],
  [
    "Paget disease vs HSIL, HPV-I VIN, melanoma",
    "CK7, GATA3, CEA, EMA, melanoma markers; CK20, CDX2, uroplakin-3 for secondary disease",
    "CK7+ glandular cells support Paget disease; diffuse CK20/CDX2/uroplakin-3 suggests secondary involvement."
  ],
  [
    "Basaloid BCC vs basaloid SCC",
    "BerEP4, BCL2, p16",
    "Diffuse BerEP4/BCL2 with non-block p16 supports BCC."
  ]
];

export const workflow: [string, string][] = [
  [
    "Confirm the anatomic epicenter.",
    "Determine whether the lesion is truly vulvar, vaginal, cervical, vestibular, urethral/periurethral, or represents direct extension from an adjacent organ. Review prior cervical/vulvar neoplasia, especially within 5 years."
  ],
  [
    "Classify the dominant morphology.",
    "Separate squamous intraepithelial lesion, invasive squamous carcinoma, gland-forming intestinal-type lesion, prostatic-type periurethral adenocarcinoma, intraepidermal Paget disease, mammary-type tumors, papillary Müllerian lesion, mixed epithelial-spindle lesion, stromal polyp, and cutaneous-type BCC."
  ],
  [
    "For squamous lesions, establish invasion and HPV status.",
    "Assess the basement membrane and stromal interface. Use p16 and p53 (and HPV testing when needed) to classify HPV-associated, HPV-independent p53abn or p53wt. Use HPV-status-undetermined when testing is unavailable or inconclusive."
  ],
  [
    "For intestinal-type glands, exclude a GI primary.",
    "CDX2, CK20, SATB2, and CEA support intestinal differentiation but cannot distinguish a local primary from colorectal metastasis. Correlate with imaging, endoscopy, history, tumor epicenter, and any adjacent intestinal-type adenoma."
  ],
  [
    "For anterior vaginal/periurethral tumors, consider Skene gland origin.",
    "Prostatic-type morphology plus PSA, PAP, NKX3.1, and P501S expression supports this rare diagnosis."
  ],
  [
    "For eczematous vulvar epidermal lesions, consider Paget disease.",
    "Large pale mucin-containing cells with CK7 and GATA3; exclude melanoma and secondary Paget disease with CK20, CDX2 and uroplakin-3."
  ],
  [
    "For papillary lesions, assess cytologic grade and invasion.",
    "Bland Müllerian papilloma has slender fibrovascular cores and minimal atypia; significant atypia, mitoses, or destructive invasion requires exclusion of carcinoma, including clear cell carcinoma."
  ],
  [
    "For spindle-cell or polypoid lesions, evaluate architecture and cytology.",
    "Recognize the characteristic multinucleated stromal cells of fibroepithelial stromal polyp and the biphasic epithelial/spindle composition of mixed tumor. Be cautious about pregnancy-related atypia and mitotic activity, and keep botryoid rhabdomyosarcoma in children in mind."
  ],
  [
    "Sample adequately.",
    "Extensively sample heterogeneous, ulcerated, recurrent, or high-grade lesions to exclude focal invasion or a malignant component. Document margins and the relationship to adjacent structures where relevant."
  ]
];

export const checklist: string[] = [
  "Specify the exact entity and, for SCC, HPV association (and p53 subtype for vulvar HPV-independent tumors) when established.",
  "State the basis for primary vaginal origin and document exclusion of a cervical/vulvar or distant primary when clinically relevant.",
  "For SIL, use two-tier LSIL/HSIL terminology and identify invasion if present.",
  "For adenocarcinoma, describe the differentiation pattern and summarize the IHC profile without implying that intestinal markers establish a vaginal primary.",
  "For vulvar HPV-independent VIN, state the p53 pattern; use descriptive language (“vulvar aberrant maturation”) for suspicious but non-definite lesions.",
  "For unusual benign lesions, document atypia, mitotic activity, necrosis, invasion, and completeness of sampling as appropriate.",
  "Correlate with clinical, radiologic, and endoscopic findings for tumors with a plausible secondary source."
];

export const pearls: string[] = [
  "p16 and p53 together classify squamous lesions; one stain is not enough, and neither replaces morphology.",
  "Basal-sparing wild-type p53 points to an HPV-associated lesion even when p16 is unexpectedly negative.",
  "HPV-independent VIN with p53abn carries a high short-term cancer risk (67% absolute risk, median 1.5 years); HSIL-like p53abn lesions can be undertreated if misread as HPV-associated.",
  "Verruciform acanthotic (p53wt) VIN has little atypia; clinical correlation and a high index of suspicion are needed.",
  "Do not grade vulvar or vaginal SCC (ICCR); grade does not correlate with behavior.",
  "A cervical or vulvar SCC in the previous 5 years usually excludes a primary vaginal SCC.",
  "Vulvar Paget disease: CK7+; diffuse CK20/CDX2/uroplakin-3 means look for a urothelial or colorectal primary.",
  "Fibroepithelial stromal polyp in pregnancy can look sarcomatous; look for multinucleated stromal cells, desmin and ER/PR before diagnosing sarcoma.",
  "Deep angiomyxoma looks bland but is not innocuous: it infiltrates beyond what is clinically apparent and recurs, sometimes decades later; wide excision is recommended.",
  "Angiomyofibroblastoma is small, circumscribed and does not recur; do not confuse it with deep angiomyxoma.",
  "Increased mitoses or degenerative atypia in cellular angiofibroma or myofibroblastoma do not by themselves indicate malignancy; look for a discrete sarcomatous component.",
  "Multiple cutaneous myxomas: consider Carney complex (PRKAR1A).",
  "Prepubertal fibroma: diffuse infiltration with bland cytology in a girl with asymmetric labial enlargement; recurrence is common after incomplete excision."
];

export const mesComparison: string[][] = [
  [
    "Prepubertal fibroma",
    "Diffuse, hypocellular, patternless bland spindle cells; collagenous/edematous stroma",
    "CD34 usually positive; ER/PR commonly positive; SMA/desmin/S100 negative",
    "Poorly defined enlargement; local recurrence especially after incomplete excision"
  ],
  [
    "Myofibroblastoma",
    "Short intersecting fascicles, broad hyalinized collagen bands; variable fat",
    "Desmin + CD34 often diffuse; RB1 loss frequent",
    "Usually circumscribed; recurrence rare"
  ],
  [
    "Cellular angiofibroma",
    "Cellular bland spindle cells; numerous thick-walled vessels",
    "CD34 variable; ER/PR often positive; RB1 loss frequent",
    "Usually circumscribed; rare sarcomatous transformation"
  ],
  [
    "Angiomyofibroblastoma",
    "Alternating cellularity; thin-walled vessels; perivascular clustering",
    "Desmin, ER, PR usually positive; MTG1::CYP2E1 fusion in most",
    "Superficial and well-circumscribed; benign"
  ],
  [
    "Cutaneous myxoma",
    "Superficial lobules of myxoid stroma, bland stellate cells, thin-walled vessels, neutrophils",
    "No defining IHC profile specified",
    "Non-infiltrative; consider Carney complex if multifocal"
  ],
  [
    "Deep (aggressive) angiomyxoma",
    "Deep, paucicellular myxoid tumor; infiltrates and entraps adjacent tissue",
    "Desmin often +; HMGA2 nuclear + in most; ER/PR/SMA/CD34 variable",
    "Locally infiltrative; recurrence up to 30–40%"
  ]
];

export const mesPractical: string[][] = [
  [
    "Circumscription and depth",
    "First establish whether the lesion is superficial/circumscribed or deep/infiltrative. Deep angiomyxoma is defined by infiltrative growth despite bland cytology."
  ],
  [
    "Vascular pattern",
    "Numerous thick-walled vessels favor cellular angiofibroma; prominent thin-walled vessels with perivascular tumor-cell clustering favor angiomyofibroblastoma."
  ],
  [
    "Collagen pattern",
    "Broad hyalinized collagen bands with short fascicles support myofibroblastoma; delicate collagen in a hypocellular, patternless proliferation supports prepubertal fibroma."
  ],
  [
    "RB1 family",
    "RB1 loss can be seen in myofibroblastoma and cellular angiofibroma and is not specific in isolation."
  ],
  [
    "Myxoid lesions",
    "Superficial lobulated myxoma with neutrophils is distinct from deep infiltrative angiomyxoma with tissue entrapment and frequent desmin/HMGA2 expression."
  ]
];

export const sources = "WHO Classification of Tumours, Female Genital Tumours (chapters “Tumours of the vulva”, “Tumours of the vagina” and the mesenchymal tumours chapter), working text provided by the page owner. Lecture material and images: Zenggang Pan, MD, PhD (University of Colorado Denver), “GYN Pathology” (updated 12/06/2016); each figure carries its own source line, and lecture-only content is marked “(lecture).”";
