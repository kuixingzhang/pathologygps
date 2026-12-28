export type PatternId = "follicular" | "sinus" | "interfollicular" | "diffuse" | "tumorlike";

export type Pattern = { id: PatternId; title: string; blurb: string };

export type Entity = {
  id: string;
  name: string;
  pattern: PatternId;
  /** one-line diagnostic clue, shown in the overview table and under the title */
  clue: string;
  /** what it is most often confused with */
  mimic: string;
  causes: string[];
  histology: string[];
  ihc: string[];
  /** optional sub-group label (tumor-like lesions) */
  group?: string;
};

export const patterns: Pattern[] = [
  {
    id: "follicular",
    title: "Follicular and nodular patterns",
    blurb: "Follicles or nodules dominate the architecture.",
  },
  {
    id: "sinus",
    title: "Predominantly sinus pattern",
    blurb: "Sinuses are distended or replaced.",
  },
  {
    id: "interfollicular",
    title: "Interfollicular or mixed patterns",
    blurb: "Paracortex and interfollicular zones, often with granulomas or necrosis.",
  },
  {
    id: "diffuse",
    title: "Diffuse pattern",
    blurb: "Diffuse paracortical proliferation; the hardest to separate from lymphoma.",
  },
  {
    id: "tumorlike",
    title: "Tumor-like lesions (WHO 5th ed.)",
    blurb:
      "Non-neoplastic lymphoid lesions that can mimic lymphoma, grouped as in the WHO classification of hematolymphoid tumors (5th ed.): B-cell-predominant reactive proliferations, IgG4-related disease, Castleman disease, and T-cell-predominant lesions. Kikuchi lymphadenitis is in the interfollicular pattern above; its WHO outline is included on that card.",
  },
];

export const entities: Entity[] = [
  /* ---------------------------------------------------------------- follicular */
  {
    id: "follicular-hyperplasia",
    name: "Follicular hyperplasia",
    pattern: "follicular",
    clue: "More and larger follicles; polarized germinal centers with tingible-body macrophages; BCL2-negative germinal center B cells.",
    mimic: "Follicular lymphoma",
    causes: [
      "Most common reactive pattern.",
      "Triggering antigens are usually unknown.",
      "Underlies many specific entities below (e.g., RA, syphilis, toxoplasmosis, CMV).",
    ],
    histology: [
      "Increased number, and often size and shape, of secondary follicles.",
      "Germinal centers polarized: dark zone (centroblasts) and light zone (centrocytes).",
      "Tingible-body macrophages give a “starry sky.”",
      "Mantle zone well defined; plasma cells may lie within follicles.",
      "Irregular, geographic follicles and occasional follicular lysis can occur.",
      "Interfollicular zone: small lymphocytes, plasma cells, high endothelial venules.",
      "Monocytoid B cells may accompany it (see Toxoplasma, CMV, cat-scratch).",
    ],
    ihc: [
      "Germinal center B cells: CD20+, BCL6+, CD10+, BCL2−.",
      "T cells are BCL2+, so read BCL2 together with B- and T-cell markers.",
      "Germinal center T cells: CD4+, CD57+, PD-1+. FDCs (CD21) sit in the light zone.",
      "Ki-67 very high; almost all dark-zone cells positive.",
      "Molecular: low-level t(14;18) can be found by PCR; not a significant problem with assays of 1 in 10⁴ sensitivity or less.",
      "Prominent monocytoid B cells: light-chain restriction in paraffin sections or Ig PCR separates lymphoma.",
    ],
  },
  {
    id: "ra-lymphadenopathy",
    name: "Rheumatoid arthritis–associated lymphadenopathy",
    pattern: "follicular",
    clue: "Florid follicular hyperplasia with plasma cells inside and between follicles; neutrophils in sinuses.",
    mimic: "Syphilis, HIV, follicular lymphoma",
    causes: [
      "Rheumatoid arthritis, juvenile RA and Sjögren syndrome.",
      "Usually biopsied only when lymphoma is suspected clinically.",
    ],
    histology: [
      "Follicular hyperplasia with interfollicular and intrafollicular plasmacytosis.",
      "Neutrophils within sinuses.",
      "Follicles smaller and more evenly spaced than in nonspecific hyperplasia; centrocyte-rich, few mitoses.",
      "Capsule may be thickened (without plasma cell infiltration); reaction may extend into perinodal tissue.",
    ],
    ihc: [
      "CD4+ T cells in interfollicular areas; CD8+ T cells within germinal centers.",
      "Increased polytypic CD5+ B cells.",
      "Sjögren: monocytoid B-cell hyperplasia is more frequent; exclude marginal zone lymphoma (light chains, Ig PCR).",
      "Plasma cells within germinal centers should raise suspicion of an autoimmune cause; correlate with history and serology.",
    ],
  },
  {
    id: "luetic-lymphadenitis",
    name: "Luetic (syphilitic) lymphadenitis",
    pattern: "follicular",
    clue: "Follicular hyperplasia with plasmacytosis, thick fibrotic capsule and endarteritis.",
    mimic: "RA lymphadenopathy, HIV, follicular lymphoma",
    causes: [
      "Treponema pallidum; primary or secondary syphilis.",
      "Localized or generalized nodes; biopsy is done mainly when lymphoma is suspected.",
    ],
    histology: [
      "Follicular hyperplasia with interfollicular plasmacytosis (as in RA).",
      "Capsule and trabeculae thickened by fibrosis with plasma cells and lymphocytes.",
      "Endarteritis or venulitis.",
      "Sarcoid-type granulomas in the paracortex; rarely suppurative or necrotizing.",
    ],
    ihc: [
      "Warthin–Starry or Steiner stain: spirochetes in vessel walls and around epithelioid histiocytes (can be hard to find).",
      "Immunohistochemistry can detect the organism.",
      "Serology should be positive. HIV infection can show similar changes.",
    ],
  },
  {
    id: "hiv-lymphadenitis",
    name: "HIV lymphadenitis",
    pattern: "follicular",
    clue: "Florid follicular hyperplasia with follicle lysis, monocytoid B cells and plasma cells early; follicular atrophy and vascular proliferation late.",
    mimic: "Follicular lymphoma, Castleman disease, Kaposi sarcoma",
    causes: [
      "Lymphadenopathy is common in HIV infection and may be the presenting sign.",
      "Three stages: follicular hyperplasia, follicular involution, lymphocyte depletion.",
      "Early disease: follicular hyperplasia, follicular lysis, monocytoid B cells.",
      "Late disease: follicular atrophy, vascular proliferation, plasma cell proliferation in the medullary cords."
    ],
    histology: [
      "Florid follicular hyperplasia; follicles coalesce and show lysis.",
      "Interfollicular plasma cells, monocytoid B cells and immunoblasts.",
      "Warthin–Finkeldey giant cells may be present.",
      "Late stage: depleted, atrophic follicles; numerous small mature vessels with no slit-like lumens."
    ],
    ihc: [
      "Germinal centers behave as in ordinary follicular hyperplasia (BCL2−, CD10+, BCL6+).",
      "Late vascular proliferation: endothelial cells lack atypia and mitoses; HHV8 negative.",
      "Exclude Kaposi sarcoma (HHV8/LANA+) and bacillary angiomatosis (Warthin–Starry+) when vessels are prominent.",
      "Look for opportunistic infection (mycobacteria, fungi, Toxoplasma) with special stains."
    ],
  },
  {
    id: "hyaline-vascular-castleman",
    name: "Hyaline vascular Castleman disease (HVCD)",
    pattern: "follicular",
    clue: "Regressed germinal centers, onion-skin mantles, “lollipop” follicles and interfollicular vessels.",
    mimic: "Mantle cell lymphoma, follicular lymphoma, AITL, HIV lymphadenopathy",
    causes: [
      "Also called angiofollicular lymphoid hyperplasia or giant lymph node hyperplasia.",
      "Often young adults, any age; usually a localized mass (mediastinum, neck).",
      "Usually asymptomatic and HIV-negative.",
      "Plasma cell variant (~10% of localized cases) may have systemic symptoms that resolve after resection.",
      "Localized disease: surgery. Multicentric disease: systemic therapy.",
    ],
    histology: [
      "Many small, regressed germinal centers within expanded mantle zones.",
      "Mantle lymphocytes form concentric rings: “onion skin.”",
      "Vessels penetrate the germinal center at a right angle: “lollipop” follicle.",
      "More than one germinal center in a single mantle.",
      "Interfollicular high endothelial venules; perivascular sclerosis.",
      "Plasmacytoid dendritic cell clusters; FDCs may be enlarged and atypical.",
      "Plasma cell variant: sheets of interfollicular plasma cells, hyalinized vessels.",
    ],
    ihc: [
      "CD21: expanded, concentric FDC meshworks.",
      "Plasmacytoid dendritic cells: CD123+, CD68+, CD43+.",
      "HHV-8 negative.",
      "Plasma cells polytypic; in multicentric plasma cell disease monotypic (usually λ) cells may occur.",
      "Mimics: mantle cell lymphoma is cyclin D1+ and CD5+; AITL shows CD10+/PD-1+ T cells outside germinal centers and EBER+ immunoblasts.",
    ],
  },
  {
    id: "ptgc",
    name: "Progressive transformation of germinal centers (PTGC)",
    pattern: "follicular",
    clue: "Large nodules (≥ 2× a hyperplastic follicle) of small mantle-type B cells among ordinary reactive follicles.",
    mimic: "Nodular lymphocyte-predominant Hodgkin lymphoma (NLPHL)",
    causes: [
      "Usually one enlarged, asymptomatic node (cervical or axillary) in a young adult, mostly male; also children.",
      "Background of follicular hyperplasia.",
      "Excision is often curative but it can recur.",
      "May precede, coexist with or follow NLPHL; the risk of NLPHL appears low. Florid or recurrent cases need follow-up.",
    ],
    histology: [
      "Macronodules at least twice the size of hyperplastic follicles.",
      "Small lymphocytes with scattered germinal center cells, singly or in small clusters.",
      "Typical reactive follicles are always present between nodules.",
      "Sharply defined borders; epithelioid histiocytes may surround the nodules.",
    ],
    ihc: [
      "Nodules are mostly IgM+/IgD+ mantle zone B cells.",
      "CD21/CD23: smooth concentric FDC meshworks outline the follicles.",
      "NLPHL has CD20+ LP (“popcorn”) cells rosetted by PD-1+ T cells, ragged “moth-eaten” nodules and epithelioid histiocytes inside nodules. PTGC lacks these.",
      "Submit the entire node when PTGC is florid, to exclude NLPHL.",
    ],
  },
  {
    id: "mantle-zone-hyperplasia",
    name: "Mantle zone hyperplasia",
    pattern: "follicular",
    clue: "Expanded mantle zones around small or atrophic germinal centers; no interfollicular vascularity.",
    mimic: "HVCD, mantle cell lymphoma, marginal zone lymphoma",
    causes: [
      "Rarely causes lymph node enlargement.",
      "Mantle zones expand around hyperplastic or atrophic germinal centers.",
    ],
    histology: [
      "Expanded mantle zones; may involve the whole node or only selected cortical follicles.",
      "Interfollicular vascularity of Castleman disease is lacking.",
      "In mantle cell lymphoma adjacent mantle zones may fuse.",
    ],
    ihc: [
      "CD20/CD79a highlight the mantle zone B cells.",
      "CD5, CD43, cyclin D1 and Ig light chains help exclude mantle cell and marginal zone lymphoma.",
      "Rarely, gene rearrangement analysis is needed.",
    ],
  },

  /* --------------------------------------------------------------------- sinus */
  {
    id: "sinus-histiocytosis",
    name: "Sinus histiocytosis",
    pattern: "sinus",
    clue: "Sinuses expanded by bland histiocytes with abundant cytoplasm, no nucleoli, no mitoses.",
    mimic: "Sinus-seeking malignancy (melanoma, mesothelioma, ALCL), metastatic adenocarcinoma",
    causes: [
      "Common, nonspecific, benign reaction.",
      "Nodes draining a tumor; also after recent surgery (e.g., breast cancer).",
      "Prognostic meaning in cancer nodes is debated (some series suggest better survival).",
    ],
    histology: [
      "Sinuses distended by histiocytes; cytology is bland.",
      "Ample cytoplasm, nuclei without nucleoli, no mitoses.",
      "Occasionally signet-ring-like and mimics metastatic adenocarcinoma.",
      "Malignant sinus involvement shows cytologically atypical cells.",
    ],
    ihc: [
      "CD68 marks histiocytes in difficult cases.",
      "Use markers for the suspected tumor (melanoma, carcinoma, mesothelioma, ALCL) as needed.",
      "Massive sinus histiocytosis (Rosai–Dorfman): large histiocytes with nucleoli and emperipolesis, strongly S-100+. Ordinary SH and HPS are S-100− or weak.",
    ],
  },
  {
    id: "rosai-dorfman",
    name: "Rosai–Dorfman disease (sinus histiocytosis with massive lymphadenopathy)",
    pattern: "sinus",
    clue: "Dilated sinuses packed with large pale histiocytes showing emperipolesis; thick fibrotic capsule; S100+, CD1a−.",
    mimic: "Reactive sinus histiocytosis, Langerhans cell histiocytosis, hemophagocytic syndrome, metastatic carcinoma or melanoma",
    causes: [
      "Mostly young patients, slight male predominance; more frequent in people of African descent.",
      "Painless, massive bilateral cervical lymphadenopathy (about 90% have cervical nodes); fever, leukocytosis, polyclonal gammopathy.",
      "Extranodal disease in 25–40% (bone, soft tissue, skin, nasal cavity).",
      "Usually self-limited; some patients have a protracted course; deaths (5–10%) relate to organ involvement or immune abnormalities.",
      "Rare associations: ALPS, H syndrome, coexisting LCH."
    ],
    histology: [
      "Early: marked sinus expansion with preserved architecture. Capsule often thick and fibrotic.",
      "Sinuses contain lymphocytes, many plasma cells and large histiocytes.",
      "Histiocytes: large; round nuclei with vesicular chromatin and one to several nucleoli; abundant pale or pink, sometimes foamy, cytoplasm.",
      "Emperipolesis: intact lymphocytes, plasma cells or neutrophils inside cytoplasmic vacuoles.",
      "Extranodal lesions look the same."
    ],
    ihc: [
      "S100+, CD68+, CD163+; CD1a usually negative (may be focal), langerin negative.",
      "CD21, CD23 and CD35 negative.",
      "CD30 usually negative, but focal positivity can occur.",
      "Many IgG4+ plasma cells may be present.",
      "Polyclonal; no clonal Ig or TCR rearrangement.",
      "DDX reactive sinus histiocytosis: smaller histiocytes, rare emperipolesis, S100−. DDX LCH: smaller cells, grooves, eosinophils, CD1a+/langerin+."
    ],
  },
  {
    id: "histiocytic-specific-cause",
    name: "Histiocytic expansion with a specific cause",
    pattern: "sinus",
    clue: "Foamy or vacuolated histiocytes with identifiable foreign or stored material.",
    mimic: "Whipple disease, Mycobacterium avium-intracellulare infection",
    causes: [
      "Lymphangiogram contrast (lipid vacuoles, lipogranulomas).",
      "Deteriorating joint or silicone prostheses, breast implants.",
      "Storage diseases: Gaucher and Niemann–Pick.",
    ],
    histology: [
      "Large vacuoles and foamy histiocytes in sinuses (lymphangiogram).",
      "Foreign material in sinuses and paracortex with granulomas and giant cells.",
      "Silicone: vacuolated histiocytes, cystic spaces, yellow refractile, nonbirefringent material.",
      "Gaucher: “tissue paper” cytoplasm.",
    ],
    ihc: [
      "No specific immunostains; history is essential.",
      "Polarized light can reveal some materials (e.g., polyethylene); metal fragments may be seen.",
      "Storage disease: cytology of the storage cells as at other sites.",
    ],
  },
  {
    id: "whipple-disease",
    name: "Whipple disease",
    pattern: "sinus",
    clue: "Pale, finely vacuolated sinus histiocytes with PAS-positive, diastase-resistant sickle-form particles.",
    mimic: "Lymphangiogram effect, M. avium-intracellulare, sarcoidosis",
    causes: [
      "Tropheryma whipplei infection.",
      "Mostly middle-aged men: weight loss, diarrhea, abdominal pain, arthralgia.",
      "Abdominal lymphadenopathy usual; peripheral or mediastinal nodes in about 50%.",
      "A lymph node may be the first tissue biopsied.",
    ],
    histology: [
      "Sinuses contain large, pale, finely vacuolated histiocytes.",
      "Large cystic vacuoles.",
      "Some cases show nonnecrotizing sarcoid-like granulomas.",
    ],
    ihc: [
      "PAS+, diastase-resistant sickle-form particles in histiocytes; may be only focal.",
      "Electron microscopy shows bacilli.",
      "PCR on fixed tissue confirms T. whipplei.",
      "M. avium-intracellulare: organisms are PAS+ and acid-fast+. Leprosy: acid-fast+, PAS−.",
    ],
  },
  {
    id: "vascular-transformation",
    name: "Vascular transformation of sinuses",
    pattern: "sinus",
    clue: "Sinuses replaced by thin-walled vascular channels; the capsule is not infiltrated.",
    mimic: "Kaposi sarcoma, bacillary angiomatosis, hemangioma",
    causes: [
      "Uncommon; all ages; usually an incidental finding.",
      "Thought to result from lymphatic or vascular obstruction.",
      "Also called stasis lymphadenopathy or nodal angiomatosis.",
    ],
    histology: [
      "Subcapsular and other sinuses expanded by thin-walled vessels lined by flat endothelium.",
      "Slit-like, arborizing spaces; some areas solid with plump endothelium.",
      "Plexiform variant; spindle cell nodules; sclerosis.",
      "Kaposi sarcoma, by contrast, infiltrates the capsule and forms long spindle cell fascicles.",
    ],
    ihc: [
      "No specific immunostain.",
      "Exclude Kaposi sarcoma (HHV-8 positive) and bacillary angiomatosis (bacilli by silver stain, IHC or PCR) when the picture is atypical.",
    ],
  },
  {
    id: "hemophagocytic-syndrome",
    name: "Hemophagocytic syndrome (HPS)",
    pattern: "sinus",
    clue: "Sinuses filled with bland histiocytes that have phagocytosed red cells and other blood cells.",
    mimic: "Rosai–Dorfman disease, sinus histiocytosis, lymphoma-associated HPS",
    causes: [
      "Systemic proliferation of benign histiocytes; fever, anemia, hepatosplenomegaly, abnormal liver tests, coagulopathy.",
      "Infection-associated: herpesviruses (CMV, EBV), also bacteria, mycobacteria, rickettsia, fungi; often immunocompromised.",
      "Malignancy-associated: T/NK-cell lymphomas, especially subcutaneous panniculitis-like T-cell lymphoma.",
      "Familial: rare, autosomal recessive, infants under 2 years; ~40% have perforin deficiency.",
    ],
    histology: [
      "Early: immunoblastic proliferation with partial effacement.",
      "Later: lymphocyte depletion; sinuses filled with bland, phagocytic histiocytes.",
      "Ingested red cells; other hematopoietic cells may also be phagocytosed.",
      "Familial HPS: lymphoid-depleted node with cytophagocytosis.",
      "Look for lymphoma in malignancy-associated cases.",
    ],
    ihc: [
      "Histiocytes CD68+; S-100 negative or weak.",
      "Rosai–Dorfman: strongly S-100+, emperipolesis.",
      "Familial HPS: mutations in perforin, MUNC13-4 (UNC13D) or syntaxin 11.",
      "Search for the triggering virus and for lymphoma.",
    ],
  },

  /* ------------------------------------------------------- interfollicular/mixed */
  {
    id: "paracortical-dermatopathic",
    name: "Paracortical hyperplasia and dermatopathic lymphadenitis",
    pattern: "interfollicular",
    clue: "T-zone expansion; pale nodules of Langerhans cells with melanin-laden macrophages.",
    mimic: "Mycosis fungoides in a node, viral lymphadenitis, T-cell lymphoma",
    causes: [
      "Paracortical hyperplasia: viral infection, reaction to a nearby malignancy, or autoimmune disease.",
      "Dermatopathic lymphadenitis: nodes draining chronic skin irritation or dermatitis; it can occur without dermatitis.",
    ],
    histology: [
      "Paracortex expanded by small lymphocytes, immunoblasts, prominent high endothelial venules and interdigitating dendritic cells.",
      "Dermatopathic: pale paracortical nodules of Langerhans cells and histiocytes, many containing melanin (less often iron).",
      "Mottled appearance at low power; sinuses can be involved.",
    ],
    ihc: [
      "Langerhans cells: S-100+, CD1a+.",
      "Mycosis fungoides ranges from clusters of atypical cells to diffuse involvement.",
      "T-cell receptor gene rearrangement can help in histologically equivocal cases.",
    ],
  },
  {
    id: "nonnecrotizing-granuloma",
    name: "Non-necrotizing granulomas (including sarcoidosis)",
    pattern: "interfollicular",
    clue: "Discrete, well-formed epithelioid granulomas without necrosis; sarcoidosis is a diagnosis of exclusion.",
    mimic: "Mycobacterial or fungal infection, tumor-associated granulomas",
    causes: [
      "Nonspecific reaction to malignancy (Hodgkin lymphoma incl. NLPHL, non-Hodgkin lymphoma, carcinoma); the node may not contain tumor.",
      "Lennert (T-cell) lymphoma has small clusters of histiocytes.",
      "Sarcoidosis: unknown cause; lung and mediastinal nodes most often.",
    ],
    histology: [
      "Discrete epithelioid granulomas with or without giant cells; few lymphocytes at the rim.",
      "First in the paracortex; later confluent and may replace the node.",
      "Fibrous bands may surround granulomas.",
      "Schaumann, asteroid and Hamazaki–Wesenberg bodies are not specific; Hamazaki–Wesenberg bodies (PAS+, acid-fast+) can be mistaken for organisms.",
    ],
    ihc: [
      "Granulomas contain predominantly CD4+ T cells.",
      "Cultures and special stains (acid-fast, fungal) must exclude infection first.",
    ],
  },
  {
    id: "necrotizing-granuloma",
    name: "Necrotizing granulomas: tuberculosis and fungal infection",
    pattern: "interfollicular",
    clue: "Caseating granulomas with epithelioid histiocytes and Langhans giant cells.",
    mimic: "Each other; sarcoidosis; cat-scratch disease",
    causes: [
      "Mycobacterium tuberculosis: cervical nodes most often.",
      "Atypical mycobacteria: M. scrofulaceum (children), M. marinum (swimming pool granuloma).",
      "Fungi: usually part of pulmonary or disseminated disease; Histoplasma most common in immunocompetent patients.",
      "Brucellosis can look similar.",
    ],
    histology: [
      "Multiple well-formed granulomas with epithelioid histiocytes and multinucleated Langhans giant cells.",
      "Caseous necrosis may be present.",
      "Immunocompromised patients: poorly formed granulomas, possibly with neutrophils.",
      "Fungal granulomas can be indistinguishable from mycobacterial; older lesions fibrose or calcify.",
    ],
    ihc: [
      "Acid-fast stain: organisms are often scarce.",
      "Culture is the definitive test; PCR can identify the species.",
      "GMS or PAS stains for fungi; organisms are often absent in older lesions.",
    ],
  },
  {
    id: "cat-scratch-disease",
    name: "Cat-scratch disease",
    pattern: "interfollicular",
    clue: "Stellate suppurative granulomas with monocytoid B-cell reaction and follicular hyperplasia.",
    mimic: "Lymphogranuloma venereum, tularemia, Yersinia, listeriosis, glanders, melioidosis",
    causes: [
      "Bartonella henselae.",
      "Exposure to cats, especially kittens; common in children.",
      "Axillary or cervical lymphadenopathy with mild fever for 1–2 weeks.",
      "Usually resolves on its own in several months.",
    ],
    histology: [
      "Follicular hyperplasia and monocytoid B-cell proliferation.",
      "Early: small necrotic foci with neutrophils inside monocytoid B-cell clusters.",
      "Later: suppurative (stellate) granulomas, central neutrophils with palisading histiocytes.",
      "Old lesions can resemble caseation.",
    ],
    ihc: [
      "Warthin–Starry: bacilli in granulomas and vessel walls (often scanty).",
      "PCR on fixed tissue has detected the organism; culture rarely succeeds.",
      "Serology (acute and convalescent) helps confirm.",
    ],
  },
  {
    id: "kimura-disease",
    name: "Kimura disease",
    pattern: "interfollicular",
    clue: "Florid follicular hyperplasia with IgE in the FDC network, eosinophilic abscesses and follicle lysis.",
    mimic: "Angiolymphoid hyperplasia with eosinophilia",
    causes: [
      "Chronic inflammatory condition of unknown cause.",
      "Young to middle-aged patients, most often Asian men.",
      "Head and neck mass (subcutis, soft tissue, salivary gland) with one or more nodes.",
      "Peripheral eosinophilia and high serum IgE; self-limited but may recur over years.",
    ],
    histology: [
      "Florid follicular hyperplasia, sometimes with proteinaceous precipitate in germinal centers.",
      "Vascularized germinal centers; prominent high endothelial venules.",
      "Interfollicular lymphocytes, plasma cells, eosinophils and mast cells.",
      "Follicle lysis, eosinophilic abscesses, polykaryocytes; variable fibrosis.",
    ],
    ihc: [
      "The precipitate is IgE in a follicular dendritic network pattern.",
      "Angiolymphoid hyperplasia with eosinophilia is a vascular neoplasm with plump “histiocytoid” endothelial cells; these are not seen in Kimura disease.",
      "No specific molecular test.",
    ],
  },
  {
    id: "toxoplasmic-lymphadenitis",
    name: "Toxoplasmic lymphadenitis",
    pattern: "interfollicular",
    clue: "Triad: florid follicular hyperplasia, clusters of epithelioid histiocytes, and monocytoid B cells in sinuses.",
    mimic: "Leishmaniasis, cat-scratch disease, infectious mononucleosis, CMV",
    causes: [
      "Toxoplasma gondii; cats are the reservoir.",
      "30–40% of US adults have been exposed.",
      "Immunocompetent: usually solitary cervical lymphadenopathy, malaise, sore throat, fever.",
      "Self-limited; infection in pregnancy can harm the fetus; severe in immunodeficiency.",
    ],
    histology: [
      "Prominent follicular hyperplasia with ragged, “moth-eaten” germinal center margins and many tingible-body macrophages.",
      "Small clusters of epithelioid histiocytes in the paracortex, encroaching on and entering germinal centers.",
      "Sinuses dilated by monocytoid B cells.",
      "No granulomas or giant cells; cysts are rarely seen.",
    ],
    ihc: [
      "Serology is the main way to confirm the diagnosis.",
      "PCR detected the organism in 83% in one study.",
      "Leishmania: kinetoplasts and basal bodies by electron microscopy.",
    ],
  },
  {
    id: "sle-lymphadenitis",
    name: "Systemic lupus erythematosus (SLE) lymphadenitis",
    pattern: "interfollicular",
    clue: "Coagulative necrosis with hematoxylin bodies, abundant plasma cells and few neutrophils.",
    mimic: "Kikuchi lymphadenitis, non-Hodgkin lymphoma",
    causes: [
      "SLE; lymphadenopathy in up to 60% of patients, mostly cervical and mesenteric.",
      "SLE carries an increased risk of lymphoma.",
    ],
    histology: [
      "Nonspecific follicular hyperplasia, with or without interfollicular expansion.",
      "Immunoblasts; abundant plasma cells in germinal centers and medullary cords.",
      "Coagulative necrosis with ghosts of lymphoid cells, karyorrhectic debris and histiocytes.",
      "Hematoxylin bodies (extracellular amorphous hematoxylophilic material) in necrosis and sinuses.",
    ],
    ihc: [
      "Hematoxylin bodies are likely nuclei that have reacted with antinuclear antibodies.",
      "Lupus serology (ANA) should be checked; most Kikuchi patients lack ANA.",
      "Extensive necrosis, hematoxylin bodies and plasma cells or neutrophils favor SLE over Kikuchi.",
    ],
  },
  {
    id: "kikuchi-lymphadenitis",
    name: "Kikuchi lymphadenitis (histiocytic necrotizing)",
    pattern: "interfollicular",
    clue: "Paracortical necrosis with karyorrhexis, crescentic histiocytes and immunoblasts; no neutrophils and no hematoxylin bodies.",
    mimic: "SLE lymphadenitis, large cell lymphoma",
    causes: [
      "Also called Kikuchi–Fujimoto disease; worldwide distribution.",
      "Mostly young adults of Asian descent, especially women.",
      "Cervical lymphadenopathy, sometimes with fever and leukopenia.",
      "Usually resolves on its own within months.",
    ],
    histology: [
      "Proliferative type (early): many immunoblasts, histiocytes with crescentic nuclei, plasmacytoid dendritic cell aggregates.",
      "Necrotizing type (most common): patchy paracortical necrosis with abundant karyorrhectic debris and no neutrophils.",
      "Xanthomatous type (least common): foamy histiocytes; likely the healing phase.",
      "Mottled background from immunoblasts; proliferation of high endothelial venules.",
      "Plasma cells and neutrophils are scant or absent.",
    ],
    ihc: [
      "Mostly T cells, CD8+ outnumbering CD4+.",
      "Histiocytes CD68+; plasmacytoid dendritic cells CD68+, CD4+, CD43+, CD123+.",
      "B cells are rare; no clonal B- or T-cell receptor gene rearrangement.",
      "Test for SLE serology whenever Kikuchi is diagnosed.",
    ],
  },
  {
    id: "kawasaki-disease",
    name: "Kawasaki disease",
    pattern: "interfollicular",
    clue: "Nongranulomatous necrosis with fibrin thrombi in small nodal vessels; diagnosis is clinical.",
    mimic: "SLE lymphadenitis, Kikuchi lymphadenitis",
    causes: [
      "Acute childhood systemic vasculitis (mucocutaneous lymph node syndrome) of unknown cause.",
      "Peak age 3–4 years; male:female 1.5:1.",
      "Diagnosis rests on 5 of 6 features: fever, bilateral conjunctivitis, oral mucositis, extremity changes, rash, cervical lymphadenopathy.",
      "Coronary artery aneurysm is the main risk; sudden death in about 1%.",
    ],
    histology: [
      "Nongranulomatous foci of necrosis, with or without neutrophils.",
      "Vasculitis and thrombi in small vessels.",
      "Background of lymphocytes, plasma cells and immunoblasts; architecture often effaced.",
    ],
    ihc: [
      "No specific immunostain or molecular test.",
      "Fibrin thrombi in nodal vessels with the right clinical history strongly favor Kawasaki disease.",
    ],
  },
  {
    id: "inflammatory-pseudotumor",
    name: "Inflammatory pseudotumor of lymph node",
    pattern: "interfollicular",
    clue: "Fibroinflammatory expansion of capsule, trabeculae and hilum with bland spindle myofibroblasts and plasma cells.",
    mimic: "Kaposi sarcoma, follicular dendritic cell tumor, hypocellular ALCL",
    causes: [
      "Idiopathic reactive condition; young adults (median age 33).",
      "Constitutional symptoms, high ESR, hypergammaglobulinemia, anemia.",
      "One or several nodes and sometimes the spleen.",
      "May resolve by itself; excision or anti-inflammatory therapy.",
    ],
    histology: [
      "Capsule, trabeculae and hilum infiltrated by small vessels, histiocytes, myofibroblasts, plasma cells, eosinophils and neutrophils.",
      "Bland spindle cells in ill-defined fascicles or a storiform pattern.",
      "Extension into perinodal soft tissue; fibrinoid vascular necrosis can occur.",
      "Late lesions: fibrosis with a few inflammatory cells; follicles uncommon.",
    ],
    ihc: [
      "Spindle cells: vimentin+, actin+.",
      "Histiocytes CD68+; lymphoid cells mostly T cells.",
      "FDC markers (CD21, CD35) help exclude FDC tumor.",
      "CD30 and ALK in atypical cells exclude anaplastic large cell lymphoma.",
    ],
  },
  {
    id: "bacillary-angiomatosis",
    name: "Bacillary angiomatosis",
    pattern: "interfollicular",
    clue: "Nodules of small vessels with plump endothelium, granular eosinophilic material and neutrophils.",
    mimic: "Kaposi sarcoma, vascular transformation of sinuses",
    causes: [
      "Bartonella henselae or, less often, Bartonella quintana.",
      "Immunocompromised patients, especially with HIV.",
      "Skin lesions, lymphadenopathy, sometimes hepatosplenomegaly.",
    ],
    histology: [
      "Single or confluent nodules of small blood vessels lined by plump endothelial cells.",
      "Interstitial granular eosinophilic material (clumped bacteria).",
      "Neutrophils with leukocytoclasis.",
    ],
    ihc: [
      "Warthin–Starry: tangles of bacilli in the eosinophilic material.",
      "IHC and PCR can detect the organisms.",
      "Kaposi sarcoma: HHV-8 positive, spindle cell fascicles and hyaline globules; lymph node capsule often involved.",
    ],
  },

  /* ------------------------------------------------------------------- diffuse */
  {
    id: "infectious-mononucleosis",
    name: "Infectious mononucleosis",
    pattern: "diffuse",
    clue: "Paracortical immunoblasts (some Reed–Sternberg-like), CD30+/CD15−, EBER-positive; architecture preserved.",
    mimic: "Classic Hodgkin lymphoma, large cell lymphoma",
    causes: [
      "Epstein–Barr virus.",
      "Adolescents and young adults: pharyngitis, cervical lymphadenopathy, splenomegaly.",
      "Atypical circulating lymphocytes; positive heterophile antibody.",
      "Nodes are biopsied mainly to exclude lymphoma; tonsils may be removed for airway obstruction.",
    ],
    histology: [
      "Early: follicular hyperplasia with monocytoid B-cell aggregates and epithelioid histiocytes (can resemble toxoplasmosis).",
      "Later: paracortical expansion by a polymorphous infiltrate; mottled from immunoblasts among small lymphocytes.",
      "Immunoblasts may be binucleate and Reed–Sternberg-like; solid areas can look like large cell lymphoma.",
      "Benign clues: prominent high endothelial venules, patent sinuses, plasma cells, single-cell necrosis.",
    ],
    ihc: [
      "T and B immunoblasts, B cells usually predominating; immunoblasts CD30+, CD15−.",
      "CD8+ T cells outnumber CD4+ T cells.",
      "EBER in situ hybridization: many positive paracortical immunoblasts, not in germinal centers.",
      "LMP-1 may be expressed (colocalizing with p53).",
      "Classic Reed–Sternberg cells (CD15+) suggest Hodgkin lymphoma; be conservative and test for EBV.",
    ],
  },
  {
    id: "cmv-lymphadenitis",
    name: "Cytomegalovirus lymphadenitis",
    pattern: "diffuse",
    clue: "Follicular or paracortical hyperplasia with monocytoid B cells and sparse cytomegalic cells with viral inclusions.",
    mimic: "Toxoplasma, infectious mononucleosis, Hodgkin lymphoma",
    causes: [
      "Cytomegalovirus.",
      "May cause a mononucleosis-like illness with a negative heterophile test.",
      "Immunocompetent or immunocompromised patients.",
    ],
    histology: [
      "Follicular or paracortical hyperplasia with scattered immunoblasts that may resemble Reed–Sternberg cells.",
      "Prominent monocytoid B-cell reaction in sinuses.",
      "Epithelioid histiocytes may be clustered.",
      "Intranuclear and intracytoplasmic inclusions in histiocytes or endothelium; often sparse, so search carefully.",
    ],
    ihc: [
      "Anti-CMV immunostain labels infected cells, even without obvious inclusions.",
      "Infected histiocytes may show cytoplasmic (not membranous) CD15; immunoblasts may express CD30, creating a Hodgkin mimic.",
      "Absence of classic Reed–Sternberg cells and the typical background favors CMV.",
    ],
  },
  {
    id: "hsv-lymphadenitis",
    name: "Herpes simplex lymphadenitis",
    pattern: "diffuse",
    clue: "Necrosis with neutrophils and large cells with ground-glass nuclei and chromatin margination.",
    mimic: "Other viral lymphadenitis, marginal zone lymphoma",
    causes: [
      "Herpes simplex virus type 1 or 2.",
      "Usually localized to inguinal nodes; may be disseminated, mainly in immunocompromised hosts.",
    ],
    histology: [
      "Follicular hyperplasia with paracortical immunoblasts, like other viral infections.",
      "Prominent monocytoid B cells can mimic marginal zone lymphoma.",
      "Foci of necrosis with neutrophils; histiocytes surround necrosis; no granulomas.",
      "Large cells with chromatin margination, “ground-glass” nuclei and prominent inclusions.",
    ],
    ihc: [
      "Confirmed by immunostaining, serology or in situ hybridization.",
    ],
  },
  {
    id: "dilantin-lymphadenopathy",
    name: "Anticonvulsant (phenytoin/Dilantin)-associated lymphadenopathy",
    pattern: "diffuse",
    clue: "Polymorphous paracortical infiltrate with eosinophils, high endothelial venules and Reed–Sternberg-like cells; resolves after the drug stops.",
    mimic: "Hodgkin lymphoma, non-Hodgkin lymphoma, viral lymphadenitis",
    causes: [
      "Anticonvulsants: phenytoin most often, carbamazepine less often.",
      "Usually prolonged use (median 2 years), sometimes under 6 months.",
      "Fever, rash, weight loss, fatigue, organomegaly, eosinophilia; localized or generalized nodes.",
      "Resolves within weeks of stopping the drug; clinical history is essential.",
    ],
    histology: [
      "Paracortical expansion by immunoblasts, plasma cells, histiocytes and eosinophils.",
      "High endothelial venules; Reed–Sternberg-like cells may be present.",
      "Variable follicular hyperplasia; some germinal centers regressed.",
    ],
    ihc: [
      "Immunoarchitecture is intact; many immunoblasts are B cells.",
      "No CD15+/CD30+ Reed–Sternberg cells that are negative for B- and T-cell antigens, which helps exclude Hodgkin lymphoma.",
      "Gene rearrangement studies can assess clonality, but rare cases are monoclonal.",
      "The bone marrow may also be involved.",
    ],
  },
  {
    id: "mac-lymphadenitis",
    name: "Mycobacterium avium complex (MAC) lymphadenitis",
    pattern: "diffuse",
    clue: "Nodal architecture effaced by sheets of foamy histiocytes packed with acid-fast bacilli; few or no granulomas, no necrosis.",
    mimic: "Whipple disease, Gaucher disease, tuberculosis, histiocytic neoplasms",
    causes: [
      "Mainly HIV-positive patients; usually disseminated.",
      "MAC causes more than 95% of disseminated mycobacterial disease in AIDS; most cases have CD4 below 50/µL.",
      "Fever, night sweats, weight loss, fatigue, diarrhea, abdominal pain and lymphadenopathy."
    ],
    histology: [
      "Architecture effaced by sheets of histiocytes with abundant foamy cytoplasm and small nuclei.",
      "No pleomorphism, mitoses or necrosis; reactive lymphocytes are decreased.",
      "Usually no granulomas, necrosis, calcification or fibrosis; occasional acute suppurative inflammation.",
      "Rare spindle cell variant (mycobacterial spindle cell pseudotumor) with fascicles or storiform pattern."
    ],
    ihc: [
      "Touch imprints: negative images of mycobacteria in the cytoplasm and background.",
      "AFB stain: abundant acid-fast bacilli within histiocytes. Whipple disease organisms are PAS+ but not acid-fast.",
      "DDX tuberculosis: large granulomas with central caseation, epithelioid cells, Langhans giant cells; few AFB in the necrosis."
    ],
  },
  /* ------------------------------------------------- tumor-like lesions (WHO 5th ed.) */
  {
    "id": "reactive-b-cell-rich",
    "name": "Reactive B-Cell-Rich Lymphoid Proliferations Mimicking Lymphoma",
    "pattern": "tumorlike",
    "group": "Reactive Lymphoid Proliferations",
    "clue": "Consider this category when an atypical or architecturally distorted lymphoid proliferation is polymorphous, clinically reactive, and lacks convincing evidence of a clonal lymphoma.",
    "mimic": "Follicular lymphoma, NLPHL, classic Hodgkin lymphoma, large B-cell lymphoma, B-lymphoblastic lymphoma",
    "causes": [
      "Variable age; nodal or extranodal disease.",
      "Patients may have lymphadenopathy, tonsillar or salivary-gland enlargement, mucosal ulceration, or symptoms related to infection, autoimmunity, drugs, or immunodeficiency."
    ],
    "histology": [
      "Florid follicular hyperplasia: follicles are variably sized and widely spaced, with polarized germinal centers and tingible-body macrophages.",
      "Progressive transformation of germinal centers: large, sharply circumscribed nodules show mantle-zone B cells progressively infiltrating and dismantling germinal centers.",
      "Female genital-tract lymphoma-like lesion: superficial polymorphous infiltrate, often with epithelial erosion, polytypic plasma cells, and neutrophils; a mass and sclerosis are typically absent.",
      "Infectious mononucleosis: paracortical expansion with a polymorphous mixture of small lymphocytes, plasma cells, and numerous immunoblasts; architecture is often incompletely effaced.",
      "Hematogone hyperplasia: small precursor B cells involve paracortex and/or medulla, particularly in children."
    ],
    "ihc": [
      "Florid follicular hyperplasia: germinal-center B cells are BCL2 negative with a high Ki-67 index and preserved polarization.",
      "Progressive transformation: CD20-positive mantle-zone B cells express IgD and BCL2; germinal-center cells are admixed; lymphocyte-predominant cells and PD1-positive rosettes are absent.",
      "Genital-tract lymphoma-like lesions: large cells are predominantly B cells; plasma cells are polytypic.",
      "Infectious mononucleosis: immunoblasts are usually MUM1 positive, CD10 negative, and BCL6 negative; light chains are polytypic. HRS-like cells usually retain CD45 and lack CD15.",
      "Infectious mononucleosis typically has a CD8-predominant T-cell background; classic Hodgkin lymphoma more often has an increased CD4:CD8 ratio.",
      "Hematogones show an orderly spectrum of B-cell maturation by flow cytometry rather than a uniform aberrant blast population."
    ]
  },
  {
    "id": "igg4-related-disease",
    "name": "IgG4-Related Disease",
    "pattern": "tumorlike",
    "group": "IgG4-Related Disease",
    "clue": "Think of IgG4-RD in an adult with tumefactive, often multiorgan disease and a lymphoplasmacytic infiltrate accompanied by storiform fibrosis; isolated IgG4-rich lymphadenopathy is not sufficient.",
    "mimic": "Idiopathic MCD, Rosai–Dorfman disease, lymphoma or plasma cell neoplasm, ANCA-associated vasculitis",
    "causes": [
      "Usually adults in the fifth or sixth decade, with male predominance.",
      "Pancreas, biliary tract, salivary glands, orbit, retroperitoneum, aorta, and lymph nodes are common sites; mass effect or organ-specific dysfunction is typical."
    ],
    "histology": [
      "Extranodal lesions show a lymphoplasmacytic and eosinophil-rich infiltrate with storiform fibrosis; the inflammatory component may predominate early and fibrosis later.",
      "Obliterative phlebitis is a characteristic supportive feature; an elastic stain can highlight obliterated veins.",
      "Reactive lymphoid follicles are common, particularly in head and neck lesions.",
      "Nodal patterns include Castleman-like changes, follicular hyperplasia, interfollicular expansion, progressive transformation of germinal centers, and inflammatory pseudotumor-like fibrosis.",
      "Nodal inflammatory pseudotumor-like fibrosis with IgG4-positive plasma cells and eosinophils in fibrotic/interfollicular areas is more specific than isolated intrafollicular IgG4-positive cells.",
      "Necrosis, abscesses, neutrophilic infiltrates, granulomas, and necrotizing vasculitis are atypical and should prompt another diagnosis."
    ],
    "ihc": [
      "IgG4-positive plasma cells are increased, with an IgG4:IgG ratio greater than 40% in the appropriate morphologic and clinical setting.",
      "Plasma cells should be polytypic for kappa and lambda.",
      "Nodal germinal centers may show BCL2-negative germinal-center B cells; interfollicular plasma cells are polytypic.",
      "No single immunostain establishes IgG4-RD; correlate with fibrosis, phlebitis, organ distribution, and laboratory findings."
    ]
  },
  {
    "id": "unicentric-castleman",
    "name": "Unicentric Castleman Disease",
    "pattern": "tumorlike",
    "group": "Castleman Disease",
    "clue": "Consider UCD when imaging shows a solitary enlarged lymph node or one nodal station, especially a hypervascular mediastinal, cervical, abdominal, or retroperitoneal mass.",
    "mimic": "Follicular, mantle cell and marginal zone lymphomas; follicular hyperplasia",
    "causes": [
      "Any age, typically the fourth decade, with slight female predominance.",
      "Usually an incidental solitary nodal mass; symptoms may reflect compression.",
      "Mixed/plasmacytic cases can produce inflammatory symptoms."
    ],
    "histology": [
      "Hyaline-vascular: numerous follicles with regressed, lymphocyte-depleted germinal centers and radially penetrating hyalinized vessels (lollipop follicles).",
      "Mantle zones form concentric onion-skin rings; twinning of germinal centers within a single mantle zone may occur.",
      "Interfollicular zones contain prominent high endothelial venules, plasmacytoid dendritic-cell clusters, and fibrosis; sinuses are compressed or obliterated.",
      "Mixed/plasmacytic: architecture is often better preserved, with expanded interfollicular zones containing groups or sheets of mature plasma cells.",
      "The mixed/plasmacytic subtype may have less conspicuous hyaline-vascular follicles than the classic subtype."
    ],
    "ihc": [
      "Follicular dendritic-cell networks are expanded and highlight with CD21, CD23, and CD35; CD106/VCAM1 is often positive.",
      "Residual germinal-center B cells express CD10 and BCL6 and are BCL2 negative; mantle-zone B cells express IgD and BCL2, sometimes dim CD5.",
      "Interfollicular plasma cells are usually polytypic.",
      "Interfollicular plasmacytoid dendritic cells may express CD123, TCL1, and CD68.",
      "KSHV/HHV8 LANA is negative; EBER is negative or highlights only rare bystander lymphocytes."
    ]
  },
  {
    "id": "idiopathic-mcd",
    "name": "Idiopathic Multicentric Castleman Disease",
    "pattern": "tumorlike",
    "group": "Castleman Disease",
    "clue": "Think of iMCD in a patient with lymphadenopathy in at least two nodal stations plus systemic inflammation, cytopenias, hypoalbuminemia, edema, or organ dysfunction after exclusion of HHV8 and other mimics.",
    "mimic": "KSHV/HHV8-MCD, UCD, POEMS-associated MCD, IgG4-related lymphadenopathy, lymphoma",
    "causes": [
      "Any age, median around 50 years, with similar frequency in men and women.",
      "Multistation cervical, mediastinal, axillary, and abdominal lymphadenopathy; fever, fatigue, edema/anasarca, effusions, hepatosplenomegaly, renal dysfunction, and laboratory inflammation are common."
    ],
    "histology": [
      "Nodal architecture is variably distorted, with regressed or hyperplastic follicles and prominent interfollicular expansion.",
      "Regressed germinal centers may be penetrated by hyalinized vessels and surrounded by expanded mantle zones.",
      "Interfollicular regions show increased vascularity, mature plasma cells, immunoblasts, and variable fibrosis.",
      "Plasmacytic areas may contain sheets or aggregates of mature plasma cells; TAFRO cases may show marrow reticulin fibrosis and megakaryocytic hyperplasia."
    ],
    "ihc": [
      "CD20-positive B cells and CD3-positive T cells retain recognizable compartmental distribution, although regressed germinal centers are B-cell depleted.",
      "Interfollicular plasma cells are usually polytypic.",
      "LANA is negative; this is essential to exclude KSHV/HHV8-associated MCD.",
      "Phospho-S6 and phospho-4EBP1 may be increased in interfollicular cells, supporting mTOR-pathway activation but are not required for diagnosis.",
      "No convincing aberrant T-cell phenotype or clonal B-/T-cell population should be identified."
    ]
  },
  {
    "id": "hhv8-mcd",
    "name": "KSHV/HHV8-Associated Multicentric Castleman Disease",
    "pattern": "tumorlike",
    "group": "Castleman Disease",
    "clue": "Consider HHV8-MCD in a patient—often with HIV or another immunodeficiency—with episodic fever, generalized lymphadenopathy, inflammatory laboratory abnormalities, and plasmablasts in mantle zones.",
    "mimic": "Idiopathic MCD, plasmablastic lymphoma, classic Hodgkin lymphoma, HIV lymphadenopathy",
    "causes": [
      "Usually adults; most patients are HIV-positive, with male predominance.",
      "HIV-negative patients tend to be older.",
      "Generalized lymphadenopathy, fever, fatigue, weight loss, hepatosplenomegaly, edema, effusions, anemia, and hypoalbuminemia are typical; Kaposi sarcoma may coexist."
    ],
    "histology": [
      "Nodal and splenic morphology resembles iMCD, usually plasmacytic or mixed pattern.",
      "Plasmablasts are medium to large cells with one or two nucleoli and moderate amphophilic cytoplasm.",
      "Plasmablasts are concentrated in mantle zones but may occur within or around follicles; they may be scattered or form aggregates.",
      "Kaposi sarcoma foci may be present in the same specimen."
    ],
    "ihc": [
      "LANA shows nuclear positivity in infected plasmablasts and is the key diagnostic stain.",
      "Plasmablasts express MUM1/IRF4 and BLIMP1 and often show cytoplasmic IgM-lambda restriction.",
      "CD20 and other B-cell markers are dim or negative; CD138 is typically negative; T-cell markers are negative.",
      "vIL-6 is expressed in a subset; EBV is generally negative in HHV8-infected plasmablasts.",
      "Background interfollicular plasma cells are usually polytypic and HHV8 negative."
    ]
  },
  {
    "id": "alps",
    "name": "Autoimmune Lymphoproliferative Syndrome",
    "pattern": "tumorlike",
    "group": "Immune Dysregulation-Associated Proliferations",
    "clue": "Consider ALPS in a child or young adult with chronic noninfectious lymphadenopathy, splenomegaly, autoimmune cytopenias, and expanded peripheral-blood αβ double-negative T cells.",
    "mimic": "T-cell lymphoma, Castleman disease, IgG4-related disease, Rosai–Dorfman disease",
    "causes": [
      "Usually recognized in early childhood in germline FAS disease; somatic FAS disease can present across a broad age range.",
      "Persistent lymphadenopathy, hepatosplenomegaly, autoimmune cytopenias, and increased lymphoma risk are characteristic."
    ],
    "histology": [
      "Lymph nodes show reactive follicular hyperplasia with prominent pale paracortical expansion.",
      "Expanded paracortical areas contain double-negative T cells and polytypic plasma cells.",
      "Progressive transformation of germinal centers, Castleman-like changes, or marked plasmacytosis may obscure the underlying pattern.",
      "Rosai-Dorfman-like histiocytic changes may coexist; similar reactive infiltrates can involve spleen and bone marrow."
    ],
    "ihc": [
      "DNT cells are CD45RA positive and CD45RO negative.",
      "DNT cells express cytotoxic markers including perforin, TIA1, and CD57.",
      "The proliferating population should be correlated with flow cytometry demonstrating αβ TCR-positive CD4−/CD8− T cells.",
      "Immunohistochemistry alone cannot establish ALPS; peripheral blood flow cytometry and clinical/genetic criteria are central."
    ]
  },
  {
    "id": "it-lbp",
    "name": "Indolent T-Lymphoblastic Proliferation",
    "pattern": "tumorlike",
    "group": "Immature T-Cell Proliferations",
    "clue": "Consider iT-LBP when TdT-positive T-cell clusters are found in an otherwise indolent lymph node or around another tumor, especially Castleman disease, without marrow disease or destructive atypia.",
    "mimic": "T-lymphoblastic leukemia/lymphoma, ectopic thymic tissue",
    "causes": [
      "Usually adults in the fourth or fifth decade, with possible slight male predominance; children can be affected.",
      "Often an incidental nodal or extranodal finding in an otherwise indolent clinical course, sometimes associated with Castleman disease or carcinoma."
    ],
    "histology": [
      "Overall nodal architecture is preserved, with clusters or confluent sheets in interfollicular and paracortical regions.",
      "Cells are small to medium sized, with open immature chromatin, inconspicuous nucleoli, and no significant atypia.",
      "Mitoses may be frequent; scattered histiocytes are common.",
      "In Castleman disease, lymphoblasts are usually interfollicular; in association with carcinoma, they may be interspersed among malignant epithelial cells."
    ],
    "ihc": [
      "Cells express TdT and CD3; most are CD4/CD8 double positive, although double-negative cases occur.",
      "CD2, CD5, and CD7 are usually present but may show decreased intensity.",
      "CD1a, CD10, and CD99 are variable; CD34 is frequently negative.",
      "LMO2 is negative in iT-LBP and is often positive in T-lymphoblastic leukemia/lymphoma.",
      "B-cell markers and cytokeratin are negative; cytokeratin helps exclude ectopic thymic epithelial cells.",
      "Ki-67 may be high (approximately 40–90%) and does not by itself establish malignancy."
    ]
  },
];

export const pearls = [
  "Know normal lymph node structure and function; it is the basis of accurate diagnosis.",
  "Immunostains highlight architectural and cytologic components that H&E alone may not show.",
  "Use immunostains as a panel chosen from the H&E appearance.",
  "Judge atypical cells by “the company they keep”; Reed–Sternberg-like cells occur in reactive conditions, especially infectious mononucleosis.",
  "Limited clonal B- or T-cell populations can appear by PCR in reactive hyperplasia; interpret them with the clinical and histologic findings.",
  "Reactive germinal centers are BCL2−, CD10+, BCL6+ with high Ki-67 and polarization; strong BCL2, monotony and loss of polarity favor follicular lymphoma.",
  "Reactive mantle cells are CD5−/cyclin D1−; check cyclin D1 when mantles are thickened or atypical.",
  "Thick lymph node capsule: think syphilis, Rosai–Dorfman disease and nodular sclerosis Hodgkin lymphoma.",
  "Necrosis with no neutrophils suggests Kikuchi lymphadenitis; suppurative granulomas suggest cat scratch disease, LGV or Yersinia; sheets of foamy histiocytes in HIV suggest MAC.",
  "Never diagnose large B-cell lymphoma in the tonsil of a young adult without considering infectious mononucleosis.",
  "Architectural distortion, a high Ki-67 index, immunoblasts or limited antigen loss do not by themselves establish lymphoma; confirm that the atypical cells are neoplastic and that the clinical distribution fits.",
  "IgG4-related lymphadenopathy can be diagnosed only in the setting of IgG4-RD (IgG4+ plasma cells > 400/mm² and IgG4:IgG ratio > 40%, polytypic); isolated IgG4+ plasma cells in a node are not enough.",
  "Castleman disease is several unrelated diseases: LANA separates KSHV/HHV8-MCD from idiopathic MCD; UCD requires one nodal station; iMCD requires clinical and laboratory criteria and exclusion of mimics.",
  "ALPS needs peripheral blood αβ double-negative T cells (> 1.5% of lymphocytes or > 2.5% of CD3+ cells) and a FAS-pathway defect; node DNT cells and a restricted TCRVβ repertoire do not by themselves mean lymphoma.",
  "Kikuchi lymphadenitis can lose CD2, CD5 or CD7 and rarely shows oligoclonal TR rearrangement; do not diagnose T-cell lymphoma without a destructive atypical population.",
  "TdT+ T cells that are bland, CD4/CD8 double positive, LMO2-negative and polyclonal for TR, in an indolent setting (often with Castleman disease), are an indolent T-lymphoblastic proliferation, not T-lymphoblastic lymphoma."
];

export type Figure = { file: string; alt: string; caption: string; credit: string };

export type NormalSection = {
  id: string;
  title: string;
  glance: string;
  points: string[];
  figures: Figure[];
};

/** Normal lymph node (Pan lecture, Yale). */
export const normalNode: NormalSection[] = [
  {
    "id": "normal-architecture",
    "title": "Architecture, capsule and sinuses",
    "glance": "Three compartments: B-cell cortex (follicles), T-cell paracortex, medulla (cords and sinuses); thin capsule.",
    "points": [
      "Three-dimensional, dynamic organ; usually under 1 cm, ovoid or bean-shaped, encapsulated; about 450 nodes in the body.",
      "Cortex: lymphoid follicles (mostly B cells). Paracortex (T zone): moth-eaten look at low power, mixed cells, mostly T cells. Medulla: cords and sinuses.",
      "Sinuses: subcapsular, cortical and medullary.",
      "Capsule is normally thin and fibrous. Capsular, extracapsular and subcapsular spaces may contain benign inclusions: nodal nevi (no atypia), benign glandular inclusions (axillary nodes), endometriosis or endosalpingiosis (mesenteric nodes); also metastases.",
      "A markedly thickened capsule is a diagnostic clue: syphilitic lymphadenitis, Rosai–Dorfman disease, nodular sclerosis classic Hodgkin lymphoma."
    ],
    "figures": [
      {
        "file": "nm-architecture.jpg",
        "alt": "Labeled low-power view of a normal lymph node",
        "caption": "Normal lymph node: capsule, cortex (follicles, B cells), paracortex (T cells) and medulla (cords and sinuses).",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 4. Image from the lecturer’s own collection per the lecture disclosure."
      },
      {
        "file": "nm-zones.jpg",
        "alt": "Secondary follicle and paracortex",
        "caption": "Secondary follicle (mantle zone outside, germinal center inside) and paracortex (T zone) with its moth-eaten look at low power.",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 4. Image from the lecturer’s own collection per the lecture disclosure."
      },
      {
        "file": "nm-sinuses.jpg",
        "alt": "Subcapsular, cortical and medullary sinuses",
        "caption": "Sinuses: A, subcapsular; B, cortical; C, medullary.",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 5. Image from the lecturer’s own collection per the lecture disclosure."
      },
      {
        "file": "nm-capsule.jpg",
        "alt": "Thin fibrous capsule of a normal lymph node",
        "caption": "Thin, fibrous capsule of a normal node.",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 6. Image from the lecturer’s own collection per the lecture disclosure."
      }
    ]
  },
  {
    "id": "normal-follicles",
    "title": "Lymphoid follicles and mantle zone",
    "glance": "Primary follicle: small, IgD+, BCL2 moderate, CD10−/BCL6−. Secondary follicle: germinal center plus mantle zone.",
    "points": [
      "Primary follicle: well-defined aggregate of small mature B cells; IgD+, IgM+; BCL2 moderate; scant FDC network; CD10−, BCL6−. Much smaller than a transformed follicle.",
      "Secondary follicle: mantle zone (outer, often thicker toward the capsule), light zone and dark zone.",
      "Mantle zone: small, monotonous B cells with slightly irregular nuclei, condensed chromatin and minimal cytoplasm; CD19, CD20, CD79a, PAX5, IgD, IgM positive; BCL2 moderate; CD5 and cyclin D1 negative; no t(11;14).",
      "Mantle cells with slight atypia (larger, more irregular nuclei, more cytoplasm) can be reactive; cyclin D1 IHC settles the question.",
      "Neoplastic follicles are larger, more solid, mostly centrocytes, strongly BCL2+, CD10+/BCL6+, IgD−, CD21/CD23+, and usually lack mantles."
    ],
    "figures": [
      {
        "file": "nm-follicle.jpg",
        "alt": "Secondary follicle with mantle zone, light zone and dark zone",
        "caption": "Secondary follicle: mantle zone, light zone (centrocytes, macrophages, FDCs, T cells) and dark zone (centroblasts).",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 10. Image from the lecturer’s own collection per the lecture disclosure."
      },
      {
        "file": "nm-primary.jpg",
        "alt": "Primary follicle compared with a neoplastic follicle",
        "caption": "Primary follicle (small; IgD+, BCL2 moderate, CD10−/BCL6−, scant FDC network) compared with a neoplastic follicle.",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 10. Image from the lecturer’s own collection per the lecture disclosure."
      },
      {
        "file": "nm-mantle.jpg",
        "alt": "Mantle zone and germinal center",
        "caption": "Mantle zone (small, monotonous B cells) and germinal center at high power.",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 11. Image from the lecturer’s own collection per the lecture disclosure."
      },
      {
        "file": "nm-mantle-ihc.jpg",
        "alt": "BCL2 and IgD staining of a secondary follicle",
        "caption": "BCL2 (negative in germinal center B cells; moderate in mantle cells and T cells) and IgD (positive in mantle cells).",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 12. Image from the lecturer’s own collection per the lecture disclosure."
      }
    ]
  },
  {
    "id": "normal-germinal",
    "title": "Germinal center cells and immunophenotype",
    "glance": "Polarized: dark zone centroblasts, light zone centrocytes, FDCs, T cells, tingible-body macrophages.",
    "points": [
      "Centroblasts (dark zone): medium to large, round nuclei, thick nuclear membrane, several peripheral nucleoli, thin basophilic cytoplasm.",
      "Centrocytes (light zone, the major population): small to medium, irregular, convoluted or folded nuclei, fine chromatin, inconspicuous nucleoli.",
      "Germinal center T cells: scattered, mostly light zone, CD4+ helper cells; CD57, CXCL13, PD1, BCL6 and CD10 positive; BCL2 moderate.",
      "Follicular dendritic cells: mesenchymal origin, form the 3-D meshwork; CD21, CD23, CD35, clusterin, fascin, D2-40 positive; S100 negative.",
      "Tingible-body macrophages: round or oval nucleus, open chromatin, abundant cytoplasm with nuclear debris.",
      "Germinal center B cells: CD20+, PAX5+, BCL6+ (nuclear), CD10+ (membranous), BCL2−, Ki-67 high. Never use PAX5 as the only B-lineage marker.",
      "Over- or loss of CD10 in germinal centers, strong BCL2, or scattered bright BCL2+ cells point to follicular lymphoma or in situ follicular neoplasia."
    ],
    "figures": [
      {
        "file": "nm-gc-cells.jpg",
        "alt": "Centroblasts and immunoblasts",
        "caption": "Centroblasts (germinal center, dark zone) compared with immunoblasts (mostly paracortex).",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 19. Image from the lecturer’s own collection per the lecture disclosure."
      },
      {
        "file": "nm-gc-ihc.jpg",
        "alt": "BCL6, CD10 and CD21/CD23 staining of a reactive germinal center",
        "caption": "Germinal center immunophenotype: BCL6 (nuclear), CD10 (membranous) and CD21/CD23 (FDC meshwork).",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout pp. 24 and 32. Image from the lecturer’s own collection per the lecture disclosure."
      },
      {
        "file": "nm-gc-t.jpg",
        "alt": "CD3, PD1 and CD57 staining of a reactive follicle",
        "caption": "T cells: CD3 (mostly paracortex), PD1 and CD57 (germinal center T cells).",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout pp. 28 and 29. Image from the lecturer’s own collection per the lecture disclosure."
      },
      {
        "file": "nm-fdc-tbm.jpg",
        "alt": "Follicular dendritic cell, tingible-body macrophage and endothelial cell in a germinal center",
        "caption": "Germinal center, 60×: A, follicular dendritic cell; B, tingible-body macrophage; C, endothelial cell.",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 31. Image from the lecturer’s own collection per the lecture disclosure."
      }
    ]
  },
  {
    "id": "normal-paracortex",
    "title": "Paracortex: T zone, HEVs and dendritic cells",
    "glance": "Mostly small T cells; HEVs; scattered immunoblasts, histiocytes and dendritic-cell subsets.",
    "points": [
      "Cells: mostly T cells with scattered B cells; reactive monocytoid B cells; transformed lymphocytes and immunoblasts; plasma cells; macrophages; Langerhans cells; interdigitating, plasmacytoid and fibroblastic reticular cells; eosinophils and neutrophils.",
      "High endothelial venules (HEV): plump endothelial cells with round or ovoid nuclei and a small central nucleolus; where lymphocytes enter and leave the node; proliferate in Castleman disease and AITL; may mimic glands on frozen sections.",
      "Reactive paracortical changes: expansion by small and transformed lymphocytes, immunoblastic proliferation, monocytoid B cells, plasmacytosis, Langerhans and interdigitating cell increase, plasmacytoid dendritic cell nodules, HEV proliferation.",
      "Reactive immunoblasts: large, round vesicular nuclei with a central basophilic nucleolus, mostly B-cell origin, variable CD30; can mimic Hodgkin or large B-cell lymphoma (EBV, drug reactions). Judge by the clinical setting and the company they keep.",
      "Reactive monocytoid B cells: patchy, perivascular, centrocyte-like cells with clear cytoplasm, BCL2 negative; marginal zone lymphoma is expansile and BCL2+.",
      "Plasmacytoid dendritic cells: CD123+, BDCA2+, CD4+, CD68 (punctate), CD56 negative when reactive.",
      "Langerhans cells: CD1a+, S100+, langerin+. Interdigitating cells: S100+, CD1a−, langerin−. Fibroblastic reticular cells: cytokeratin 8/18, vimentin, SMA, desmin positive."
    ],
    "figures": [
      {
        "file": "nm-hev.jpg",
        "alt": "Paracortex of a quiescent node with a high endothelial venule",
        "caption": "Quiescent paracortex: small reactive T lymphocytes with a high endothelial venule (HEV).",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 35. Image from the lecturer’s own collection per the lecture disclosure."
      },
      {
        "file": "nm-paracortex-reactive.jpg",
        "alt": "Paracortical T-cell hyperplasia with CD20 and CD3",
        "caption": "Reactive paracortical T-cell hyperplasia (CD20 and CD3).",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 36. Image from the lecturer’s own collection per the lecture disclosure."
      },
      {
        "file": "nm-monocytoid.jpg",
        "alt": "Reactive monocytoid B-cell hyperplasia with CD20, CD3 and BCL2",
        "caption": "Reactive monocytoid B-cell hyperplasia (perivascular; BCL2 negative) with CD20, CD3 and BCL2.",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout pp. 42 and 43. Image from the lecturer’s own collection per the lecture disclosure."
      },
      {
        "file": "nm-langerhans.jpg",
        "alt": "Paracortical expansion with Langerhans cells and CD1a, S100 staining",
        "caption": "Paracortical expansion with many Langerhans cells (and admixed iDCs); CD1a and S100 stains.",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 49. Image from the lecturer’s own collection per the lecture disclosure."
      }
    ]
  },
  {
    "id": "normal-medulla",
    "title": "Medulla and sinus histiocytes",
    "glance": "Medullary cords and sinuses; sinus histiocytes can form sheets that mimic metastasis.",
    "points": [
      "Sinus histiocytes: round, oval or spindle nuclei, open chromatin, small nucleolus, abundant pink cytoplasm with indistinct borders.",
      "Occasional hemophagocytosis or emperipolesis is not pathologic; rare nuclear grooves can resemble Langerhans cells.",
      "Solid sheets can mimic metastatic carcinoma or melanoma. Cytokeratin, melanoma markers, CD30 and ALK help exclude tumor.",
      "Staging nodes: incidental lymphoma is found in about 1.2% of prostate and 1.6% of breast cancer staging nodes (SLL, FL, MCL, DLBCL)."
    ],
    "figures": [
      {
        "file": "nm-sinus-histiocytes.jpg",
        "alt": "Sinus histiocytes in solid sheets and with nuclear grooves",
        "caption": "Sinus histiocytes: solid sheet formation (left) and occasional nuclear grooves (right).",
        "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 55. Image from the lecturer’s own collection per the lecture disclosure."
      }
    ]
  }
];

export const normalIhc: [string, string][] = [
  [
    "Mantle zone B cells",
    "CD20+, PAX5+, IgD+, IgM+, BCL2 moderate+; CD5−, cyclin D1−, CD10−, BCL6−"
  ],
  [
    "Germinal center B cells",
    "CD20+, PAX5+, BCL6+, CD10+, BCL2−, Ki-67 high"
  ],
  [
    "Germinal center T cells",
    "CD3+, CD4+, PD1+, CD57+, CXCL13+, BCL6+/CD10+ (subset)"
  ],
  [
    "Follicular dendritic cells",
    "CD21+, CD23+, CD35+, clusterin+, D2-40+; S100−"
  ],
  [
    "Paracortical T cells",
    "CD3+, CD2+, CD5+, CD7+; BCL2 moderate+"
  ],
  [
    "Macrophages / histiocytes",
    "CD68+, CD163+, CD14+; S100−, CD1a−"
  ],
  [
    "Langerhans cells",
    "CD1a+, S100+, langerin+"
  ],
  [
    "Interdigitating dendritic cells",
    "S100+, CD11c+; CD1a−, CD21−, langerin−"
  ],
  [
    "Plasmacytoid dendritic cells",
    "CD123+, BDCA2+, CD4+, CD68 (punctate)+; CD56−, S100−"
  ],
  [
    "Fibroblastic reticular cells",
    "Cytokeratin 8/18+, vimentin+, SMA+, desmin+"
  ]
];

/** Figures per entity id, in display order. */
export const entityFigures: Record<string, Figure[]> = {
  "follicular-hyperplasia": [
    {
      "file": "fh-bcl2-bcl6.jpg",
      "alt": "BCL2 and BCL6 in a normal reactive follicle",
      "caption": "Normal reactive follicle: BCL2 (germinal center negative) and BCL6 (germinal center positive).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 4. Original image source not stated on the slide."
    },
    {
      "file": "fh-fdc-cd10.jpg",
      "alt": "CD21/CD23 and CD10 in a normal reactive follicle",
      "caption": "Normal reactive follicle: CD21/CD23 (FDC meshwork) and CD10 (germinal center B cells).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 5. Original image source not stated on the slide."
    },
    {
      "file": "fh-early-gc.jpg",
      "alt": "Early reactive germinal center rich in centroblasts",
      "caption": "Early reactive germinal centers may contain mostly or abundant centroblasts. This is not lymphoma.",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 20. Image from the lecturer’s own collection per the lecture disclosure."
    },
    {
      "file": "fh-florid.jpg",
      "alt": "Florid or geographic germinal centers",
      "caption": "Florid/geographic proliferation of germinal centers (seen in HIV, CMV and other reactive conditions).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 21. Image from the lecturer’s own collection per the lecture disclosure."
    },
    {
      "file": "fh-vs-fl.jpg",
      "alt": "CD10 and Ki-67 in reactive germinal centers compared with follicular lymphoma",
      "caption": "CD10 and Ki-67 in reactive germinal centers (left panels) compared with follicular lymphoma (right panels).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout pp. 25 and 27. Image from the lecturer’s own collection per the lecture disclosure."
    }
  ],
  "hiv-lymphadenitis": [
    {
      "file": "hiv-fh.jpg",
      "alt": "Florid follicular hyperplasia in a cervical lymph node",
      "caption": "44-year-old man, cervical lymph node: florid follicular hyperplasia with coalescent follicles (lecture case, shown with the HIV lymphadenitis slides).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 6, 7. Original image source not stated on the slide."
    }
  ],
  "hyaline-vascular-castleman": [
    {
      "file": "hvc-low.jpg",
      "alt": "Hyaline vascular Castleman disease at low power",
      "caption": "37-year-old woman, mediastinal mass: numerous small follicles (lecture case, low power).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 12. Original image source not stated on the slide."
    },
    {
      "file": "hvc-onion.jpg",
      "alt": "Onion-skin mantle and penetrating vessel",
      "caption": "Regressed germinal center with onion-skin mantle and a penetrating vessel (“lollipop”); lecture case.",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 13. Original image source not stated on the slide."
    }
  ],
  "mantle-zone-hyperplasia": [
    {
      "file": "mzh-nm.jpg",
      "alt": "Mantle zone hyperplasia around reactive germinal centers",
      "caption": "Mantle zone hyperplasia: thickened mantles around reactive germinal centers; small, monotonous cells without atypia (low and high power).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 13. Image from the lecturer’s own collection per the lecture disclosure."
    },
    {
      "file": "mzh-cells.jpg",
      "alt": "Reactive mantle cells",
      "caption": "A follicle with reactive mantle cells and mantle cells in another case (lecture comparison).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 15. Image from the lecturer’s own collection per the lecture disclosure."
    },
    {
      "file": "mzh-mcl.jpg",
      "alt": "Mantle cell lymphoma with mantle zone growth pattern",
      "caption": "Mimic: mantle cell lymphoma with a mantle zone growth pattern (bright BCL2 and cyclin D1).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 15. Image from the lecturer’s own collection per the lecture disclosure."
    }
  ],
  "ptgc": [
    {
      "file": "ptgc-1.jpg",
      "alt": "Progressive transformation of germinal centers, axillary lymph node",
      "caption": "Axillary lymph node, 4×: large, sharply demarcated nodules among follicular hyperplasia (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 34, 35. Original image source not stated on the slide."
    },
    {
      "file": "ptgc-2.jpg",
      "alt": "Progressively transformed germinal center",
      "caption": "Large nodule composed predominantly of small lymphocytes, sharply demarcated (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 36. Original image source not stated on the slide."
    }
  ],
  "sinus-histiocytosis": [
    {
      "file": "sh-reactive.jpg",
      "alt": "Reactive histiocytes compared with Langerhans cell histiocytosis and Rosai-Dorfman disease",
      "caption": "Reactive sinus histiocytes (left) compared with Langerhans cell histiocytosis (middle) and Rosai-Dorfman disease (right).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 56. Image from the lecturer’s own collection per the lecture disclosure."
    }
  ],
  "rosai-dorfman": [
    {
      "file": "rdd-low.jpg",
      "alt": "Rosai-Dorfman disease with thick capsule",
      "caption": "18-year-old man, cervical lymph node: thick fibrotic capsule and pale expanded sinuses at low power (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 17. Original image source not stated on the slide."
    },
    {
      "file": "rdd-hp.jpg",
      "alt": "Rosai-Dorfman disease histiocytes with emperipolesis",
      "caption": "Rosai-Dorfman disease: dilated sinuses with large pale histiocytes containing intact lymphocytes and plasma cells (emperipolesis); lecture case.",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 18. Original image source not stated on the slide."
    },
    {
      "file": "rdd-ihc.jpg",
      "alt": "S100, CD68 and CD1a staining in Rosai-Dorfman disease",
      "caption": "Rosai-Dorfman disease IHC: S100+, CD68+, CD1a− (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 19. Original image source not stated on the slide."
    },
    {
      "file": "rdd-weiss.jpg",
      "alt": "Rosai-Dorfman disease, dilated sinuses and emperipolesis",
      "caption": "Rosai-Dorfman disease: dilated sinuses with histiocytes (left) and a histiocyte with engulfed lymphocytes, emperipolesis (right).",
      "credit": "Lawrence M. Weiss, MD (NeoGenomics), “Histiocytic and Dendritic Proliferations” lecture, slide 21, 24. Original image source not stated on the slide."
    },
    {
      "file": "rdd-s100.jpg",
      "alt": "S-100 and CD30 staining in Rosai-Dorfman disease",
      "caption": "Rosai-Dorfman disease: S-100 (two fields) and CD30 (focal positivity can occur).",
      "credit": "Lawrence M. Weiss, MD (NeoGenomics), “Histiocytic and Dendritic Proliferations” lecture, slide 32, 33, 34. Original image source not stated on the slide."
    }
  ],
  "hemophagocytic-syndrome": [
    {
      "file": "hps-weiss.jpg",
      "alt": "Hemophagocytic histiocytes with erythrophagocytosis and sinusoidal infiltrate",
      "caption": "Hemophagocytic lymphohistiocytosis: histiocytes with erythrophagocytosis (left) and a sinusoidal infiltrate of benign-appearing histiocytes (right).",
      "credit": "Lawrence M. Weiss, MD (NeoGenomics), “Histiocytic and Dendritic Proliferations” lecture, slide 15, 16. Original image source not stated on the slide."
    }
  ],
  "histiocytic-specific-cause": [
    {
      "file": "hcs-storage.jpg",
      "alt": "Gaucher cells",
      "caption": "Storage histiocytes from the Gaucher disease slide (“wrinkled tissue paper” cytoplasm).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 76. Original image source not stated on the slide."
    },
    {
      "file": "hcs-np.jpg",
      "alt": "Niemann-Pick cells",
      "caption": "Foamy storage histiocytes from the Niemann-Pick disease slide (one panel is an electron micrograph).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 77. Original image source not stated on the slide."
    }
  ],
  "paracortical-dermatopathic": [
    {
      "file": "derm-1.jpg",
      "alt": "Dermatopathic lymphadenitis with melanin-laden macrophages",
      "caption": "51-year-old man, axillary lymph node: expanded paracortex with pale nodules (left) and melanin-laden macrophages (right); lecture case.",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 38, 39. Original image source not stated on the slide."
    }
  ],
  "cat-scratch-disease": [
    {
      "file": "csd-1.jpg",
      "alt": "Cat scratch disease, axillary lymph node",
      "caption": "44-year-old woman, axillary lymph node: necrotizing stellate granulomas with surrounding follicular hyperplasia (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 45. Original image source not stated on the slide."
    },
    {
      "file": "csd-ws.jpg",
      "alt": "Warthin-Starry stain showing bacilli",
      "caption": "Warthin-Starry stain: clusters of small black bacilli (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 46. Original image source not stated on the slide."
    },
    {
      "file": "lgv.jpg",
      "alt": "Lymphogranuloma venereum lymphadenitis",
      "caption": "Mimic: lymphogranuloma venereum. Stellate abscess with central necrosis and palisaded histiocytes (left); macrophages with intracytoplasmic vacuoles containing organisms (right).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 50. Original image source not stated on the slide. Slide credit: “Diagnostic Pathology: Lymph Nodes and Spleen with Extranodal Lymphomas,” L. Jeffrey Medeiros MD."
    }
  ],
  "kimura-disease": [
    {
      "file": "kimura-1.jpg",
      "alt": "Kimura disease, cervical lymph node",
      "caption": "11-year-old boy, cervical lymph node: follicular hyperplasia with highly vascularized germinal centers, vascular proliferation and eosinophils (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 72. Original image source not stated on the slide."
    }
  ],
  "toxoplasmic-lymphadenitis": [
    {
      "file": "toxo-1.jpg",
      "alt": "Toxoplasmic lymphadenitis, cervical lymph node",
      "caption": "34-year-old man, cervical lymph node: florid follicular hyperplasia with clusters of epithelioid histiocytes (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 30. Original image source not stated on the slide."
    },
    {
      "file": "toxo-ihc.jpg",
      "alt": "Immunostain for Toxoplasma gondii",
      "caption": "Immunostain for Toxoplasma gondii (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 32. Original image source not stated on the slide."
    }
  ],
  "kikuchi-lymphadenitis": [
    {
      "file": "kikuchi-1.jpg",
      "alt": "Kikuchi-Fujimoto lymphadenitis",
      "caption": "32-year-old woman, cervical lymph node: patchy paracortical necrosis with karyorrhectic debris and histiocytes, without neutrophils (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 41. Original image source not stated on the slide."
    },
    {
      "file": "kikuchi-2.jpg",
      "alt": "Histiocytes and karyorrhectic debris in Kikuchi lymphadenitis",
      "caption": "High power: histiocytes with bland, irregular or crescentic nuclei and abundant karyorrhectic debris (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 42. Original image source not stated on the slide."
    }
  ],
  "bacillary-angiomatosis": [
    {
      "file": "ba-1.jpg",
      "alt": "Bacillary angiomatosis in a cervical lymph node",
      "caption": "Cervical lymph node from an HIV patient: vascular nodules with plump endothelial cells and interstitial granular material (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 51, 52. Original image source not stated on the slide."
    },
    {
      "file": "ba-ws.jpg",
      "alt": "Warthin-Starry stain of bacillary angiomatosis",
      "caption": "Left, H&E of a vascular nodule; right, Warthin-Starry stain showing bacterial aggregates in the eosinophilic granular material (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 53. Original image source not stated on the slide."
    },
    {
      "file": "ks-1.jpg",
      "alt": "Nodal Kaposi sarcoma with HHV8/LANA",
      "caption": "Differential diagnosis, nodal Kaposi sarcoma (24-year-old HIV-positive man, inguinal node): H&E 10× and 40×, and HHV8/LANA immunostain.",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 56, 57, 58. Original image source not stated on the slide."
    }
  ],
  "infectious-mononucleosis": [
    {
      "file": "im-1.jpg",
      "alt": "Infectious mononucleosis in a tonsil",
      "caption": "16-year-old, tonsil: architectural distortion with interfollicular expansion and numerous immunoblasts (lecture case; H&E 2×, 20×, 60×).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 25, 26, 27. Original image source not stated on the slide."
    },
    {
      "file": "im-2.jpg",
      "alt": "Infectious mononucleosis, interfollicular area with CD30 and EBV-LMP1",
      "caption": "21-year-old man, cervical lymph node: interfollicular area (H&E), CD30 and EBV-LMP1 immunostains (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 21 to 24. Original image source not stated on the slide."
    },
    {
      "file": "im-smear.jpg",
      "alt": "Atypical lymphocytes in peripheral blood",
      "caption": "Peripheral blood: mild lymphocytosis with atypical (reactive CD8+ T) lymphocytes.",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 28. Original image source not stated on the slide."
    },
    {
      "file": "im-immunoblasts.jpg",
      "alt": "Scattered paracortical immunoblasts",
      "caption": "Scattered paracortical immunoblasts (compare with Hodgkin and large B-cell lymphoma).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Normal Lymph Node” lecture (09/16/2018), handout p. 37. Image from the lecturer’s own collection per the lecture disclosure."
    }
  ],
  "mac-lymphadenitis": [
    {
      "file": "mac-1.jpg",
      "alt": "Mycobacterium avium complex lymphadenitis",
      "caption": "34-year-old HIV-positive man, inguinal lymph node: sheets of foamy histiocytes (H&E 2×, 10×, 40×; lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 65, 66, 67. Original image source not stated on the slide."
    },
    {
      "file": "mac-afb.jpg",
      "alt": "Touch imprint and acid-fast stain in MAC lymphadenitis",
      "caption": "Touch imprint (negative images of mycobacteria in histiocytes) and AFB stain showing abundant acid-fast bacilli (lecture case).",
      "credit": "Zenggang Pan, MD, PhD (Yale University School of Medicine), “Lymph Node/Lymphoid Pathology” lecture (updated 09/28/2018), slide 64, 68. Original image source not stated on the slide."
    }
  ]
};

/** Additional points from the lectures (Pan; Weiss), shown after the chapter-based outline. */
export const entityExtras: Record<string, string[]> = {
  "follicular-hyperplasia": [
    "WHO 5th ed.: florid follicular hyperplasia is seen with rheumatoid arthritis, SLE and HIV infection (particularly before HIV-specific treatment); follicles are widely spaced, uneven in size and shape, with polarized germinal centers; BCL2− germinal center cells with high Ki-67.",
    "Florid or geographic germinal centers (large, irregular, serpiginous; mantles preserved or attenuated) occur in HIV, CMV and other infections and can be diagnostically challenging.",
    "Early reactive germinal centers may consist mostly of centroblasts. This is not lymphoma.",
    "Follicular lymphoma: neoplastic follicles are more solid, mostly centrocytes, with fewer macrophages, T cells and dendritic cells, no dark and light zones, usually no mantles, strong BCL2 and often weak or absent tingible-body macrophages.",
    "About 10% of follicular lymphomas are BCL2-negative; this is due to BCL2 mutation (a different antibody may help) or absent t(14;18).",
    "Scattered bright BCL2+ cells in an otherwise benign-looking germinal center suggest in situ follicular neoplasia."
  ],
  "hyaline-vascular-castleman": [
    "WHO 5th ed.: nearly all unicentric Castleman disease is hyaline-vascular; HV-UCD has well-defined pathology and probably represents a stromal (FDC-derived) neoplasm with abundant reactive lymphoid tissue. Multicentric forms (KSHV/HHV8-MCD, idiopathic MCD) are separate, etiologically unrelated diseases. See the Unicentric Castleman disease card in the tumor-like section for the full WHO outline.",
    "WHO 5th ed.: in HV-UCD, LANA (KSHV/HHV8) is negative and EBER is negative or highlights only rare bystander lymphocytes. Where the lecture statements above about multicentric disease (HIV/HHV8 frequency, POEMS, prognosis) differ from the WHO 5th ed. cards (idiopathic MCD, KSHV/HHV8-MCD), follow the WHO cards.",
    "Typical age about 30 years; mostly mediastinal, asymptomatic; excellent prognosis and curative resection. Associated with follicular dendritic cell sarcoma.",
    "Localized plasma cell type: wide age range, M=F, mostly abdominal nodes; amyloidosis and renal insufficiency association; follicles hyperplastic, normal or atrophic; marked interfollicular plasmacytosis, sometimes with plasmacytoid immunoblasts.",
    "Multicentric plasma cell type: median age 50s; often HIV and HHV8 related (all HIV+ cases HHV8+; 40% of HIV− cases); several node groups, splenomegaly; malaise, fevers, night sweats; pancytopenia, hypoalbuminemia, raised IL-6, hypergammaglobulinemia; about 15% have POEMS; prognosis usually poor."
  ],
  "mantle-zone-hyperplasia": [
    "Nonspecific, or seen in Castleman disease, PTGC and lymphocyte-rich classic Hodgkin lymphoma. Mostly small mature cells like normal mantles; BCL2 moderately positive; CD5, cyclin D1 and SOX11 negative.",
    "CD5 can be weakly positive in reactive mantle cells (up to 40% in Castleman disease with the SP19 antibody), usually dimmer than T cells.",
    "Mantle cell lymphoma with a mantle zone pattern: preserved architecture, thickened mantles with irregular borders, CD5+, bright BCL2, cyclin D1+, t(11;14). Cyclin D1 is more sensitive and specific than CD5, BCL2 and SOX11.",
    "In situ mantle cell neoplasia: extremely rare, incidental; scattered cyclin D1+ cells in the inner mantle layer."
  ],
  "ptgc": [
    "WHO 5th ed.: PTGC most often affects cervical nodes of children and young adults; rarely mimics NLPHL (may precede, co-occur with, or follow it), floral variant follicular lymphoma, or mantle cell lymphoma, excluded by immunohistochemistry. Full WHO outline: see the reactive B-cell-rich proliferations card in the tumor-like section.",
    "Commonly young males; usually one asymptomatic cervical or axillary node.",
    "Nodules at least twice the size of normal follicles, sharply demarcated, predominantly small lymphocytes, no L&H cells, usually on a background of follicular hyperplasia.",
    "Sequence: follicular hyperplasia, blurring of the mantle/germinal center junction, follicular lysis, PTGC.",
    "May precede, coexist with or follow NLPHL (risk after PTGC about 1–5%).",
    "About one third of PTGC-like cases are IgG4-related lymphadenopathy (type IV): sustained, multifocal, with increased plasma cells in germinal centers.",
    "Excision is often curative; local recurrence is possible."
  ],
  "sinus-histiocytosis": [
    "Reactive histiocytes: abundant pale-pink cytoplasm, round nuclei, small nucleolus, S100−, CD1a−.",
    "Langerhans cell histiocytosis: epithelioid, grooved nuclei, mitoses, necrosis, eosinophils, S100+, CD1a+.",
    "Rosai–Dorfman disease: very large cells, ample cytoplasm, emperipolesis, prominent nucleoli, S100+, CD1a−.",
    "Tumors that resemble reactive histiocytosis: carcinoma, melanoma, ALCL, ALK+ large B-cell lymphoma, LCH."
  ],
  "histiocytic-specific-cause": [
    "Gaucher disease: glucocerebrosidase deficiency; glucocerebroside accumulates in macrophages of spleen, liver, marrow, nodes and lungs; “wrinkled tissue paper” cytoplasm; hepatosplenomegaly and pancytopenia.",
    "Niemann–Pick disease: sphingomyelinase deficiency; foamy macrophages in spleen, liver, marrow, nodes, lungs and brain; EM shows “zebra bodies.”",
    "Infection can also fill sinuses and nodal tissue with foamy histiocytes (Mycobacterium avium complex, Whipple disease)."
  ],
  "hemophagocytic-syndrome": [
    "Hemophagocytic lymphohistiocytosis is diagnosed clinically: 5 of 8 criteria (fever, splenomegaly, cytopenias in two or more lines, hypertriglyceridemia or hypofibrinogenemia, high ferritin, high soluble CD25, low or absent NK activity, hemophagocytosis in marrow, spleen or nodes).",
    "Genetic forms: familial HLH, Chediak–Higashi, Griscelli, X-linked lymphoproliferative syndrome. Acquired: infection (especially EBV), rheumatic disease and macrophage activation syndrome, malignancy.",
    "Nodes: sinusoidal benign histiocytes with erythrophagocytosis and phagocytosis of platelets and debris; plasma cells may be abundant; germinal centers inconspicuous; late lymphocyte depletion. Look for lymphoma.",
    "May resolve with treatment of the cause; death is due to the underlying disease or syndrome complications; rarely EBV-associated cases progress to EBV+ T-cell lymphoma."
  ],
  "paracortical-dermatopathic": [
    "Associated with chronic skin irritation; architecture preserved, mottled paracortex with pale nodules.",
    "Expanded Langerhans cells (CD1a+, S100+, langerin+, CD68+), interdigitating cells (S100+) and macrophages with melanin (CD68+, S100−), plus immunoblasts, eosinophils and plasma cells.",
    "DDX mycosis fungoides: architectural effacement, atypical cells, clonal TRG. DDX LCH: sinusoidal or patchy rather than paracortical, with cytologic atypia."
  ],
  "cat-scratch-disease": [
    "Cats (especially kittens), Bartonella henselae; axillary or cervical nodes; usually resolves over months.",
    "Early: small granulomas. Late: large stellate necrotizing granulomas with neutrophils and palisaded histiocytes; follicular hyperplasia and monocytoid B-cell reaction. Warthin–Starry positive.",
    "DDX Kikuchi lymphadenitis: no neutrophils, no bacteria, no well-formed granulomas.",
    "Similar morphology: Yersinia enterocolitica mesenteric lymphadenitis (right lower quadrant pain mimicking appendicitis) and lymphogranuloma venereum (Chlamydia trachomatis L1–L3, inguinal nodes, stellate abscess, vacuolated macrophages with organisms)."
  ],
  "kimura-disease": [
    "Young Asian males; head and neck nodes or soft tissue; eosinophilia and raised IgE; usually self-limited.",
    "Triad: florid follicular hyperplasia, eosinophilic abscesses, mild hypervascularity. Germinal centers are vascularized with polykaryocytes, eosinophils and IgE-rich proteinaceous precipitate.",
    "DDX angiolymphoid hyperplasia with eosinophilia (epithelioid hemangioma): middle-aged Caucasian women, deep subcutis, florid vascular proliferation with histiocytoid endothelial cells."
  ],
  "toxoplasmic-lymphadenitis": [
    "Immunocompetent patients, usually a solitary posterior cervical node; self-limited, but severe in immunodeficiency.",
    "Triad: florid follicular hyperplasia, interfollicular epithelioid histiocytes (singly or small clusters, may enter germinal centers), and sinusoidal or parasinusoidal monocytoid B cells. Usually no necrosis or well-formed granulomas."
  ],
  "kikuchi-lymphadenitis": [
    "Young Asian women; unilateral cervical lymphadenopathy, fever, leukopenia, ANA negative; resolves within months; may be associated with SLE.",
    "Geographic paracortical necrosis with fibrinoid and karyorrhectic debris and no neutrophils; mostly CD8+ T cells; histiocytes with bland, often C-shaped nuclei; plasmacytoid dendritic cells singly or in clusters; rare eosinophils or plasma cells.",
    "DDX lupus lymphadenitis: follicular hyperplasia, extensive necrosis, hematoxylin bodies, plasma cells and neutrophils, ANA+."
  ],
  "infectious-mononucleosis": [
    "WHO 5th ed.: IM immunoblasts have a post-germinal-center phenotype (MUM1+, CD10−, BCL6−) with polytypic light chains; HRS-like cells are usually CD30+, CD45+, CD15−, and include both B and T immunoblasts. EBV is positive in a range of cells (not only large cells) in IM, whereas in classic Hodgkin lymphoma it is in the HRS cells. IM has a CD8-predominant background; CHL has an elevated CD4:CD8 ratio. See the reactive B-cell-rich proliferations card in the tumor-like section.",
    "Children and teenagers: fever, pharyngitis, tonsillar enlargement, splenomegaly; atypical lymphocytes in blood and heterophile antibody.",
    "Partial effacement, often with necrosis; paracortical expansion by small and large lymphocytes, immunoblasts, plasma cells, histiocytes and eosinophils. Immunoblast sheets may mimic DLBCL or Reed–Sternberg cells.",
    "Immunoblasts: CD30+, CD15−, CD45+. EBV is found in large and small cells (uniform in DLBCL or Hodgkin lymphoma).",
    "DDX: classic Hodgkin lymphoma (fibrosis, eosinophils, RS cells with large nucleoli, CD15+), DLBCL (older age, uniform cells, CD30−), ALCL (large pleomorphic T cells).",
    "Be very cautious before diagnosing large B-cell lymphoma in the tonsil of a young adult."
  ],
  "bacillary-angiomatosis": [
    "Bartonella henselae (or B. quintana); immunocompromised, especially HIV+; mostly skin, less often nodes; excellent response to antibiotics.",
    "Coalescent nodules of small vessels with plump endothelium and no significant atypia; granular eosinophilic material = bacterial aggregates; neutrophils with leukocytoclasis. Warthin–Starry+, HHV8−.",
    "DDX nodal Kaposi sarcoma: early capsular involvement, then spread along trabeculae or wedge-shaped infiltration; spindle cells with slit-like spaces holding red cells; atypical endothelium, mitoses, PAS+ hyaline globules, hemosiderin; diffuse HHV8/LANA-1+; usually with skin disease.",
    "Vascular proliferation in late HIV lymphadenitis keeps the architecture, has numerous small mature vessels without slit-like lumens or atypia, and is HHV8−."
  ],
  "vascular-transformation": [
    "Also called nodal angiomatosis; incidental and benign."
  ],
  "inflammatory-pseudotumor": [
    "WHO 5th ed.: an inflammatory pseudotumor-like pattern with IgG4+ plasma cells and eosinophils in fibrotic or interfollicular zones is relatively specific for IgG4-related lymphadenopathy (type V); see the IgG4-related disease card in the tumor-like section.",
  ],
  "rosai-dorfman": [
    "WHO 5th ed.: Rosai–Dorfman disease is found in about a quarter of ALPS lymph nodes and is a listed mimic of IgG4-related disease (see the tumor-like section).",
  ],
};

export const glanceRules: string[] = [
  "Read the architecture first: follicular, sinus, interfollicular/paracortical or diffuse.",
  "Normal compartments: B-cell follicles in the cortex, T cells in the paracortex, cords and sinuses in the medulla.",
  "Reactive germinal center: polarized, tingible-body macrophages, BCL2−, CD10+/BCL6+, Ki-67 high. Follicular lymphoma: monotonous, bright BCL2.",
  "Reactive mantle cells are CD5− and cyclin D1−; add cyclin D1 when mantles are thick or atypical.",
  "Immunoblasts (infectious mononucleosis, drug reaction) can mimic Hodgkin or large B-cell lymphoma; judge by the company they keep.",
  "Sheets of sinus histiocytes: exclude carcinoma and melanoma; large S100+ cells with emperipolesis suggest Rosai–Dorfman disease.",
  "Thick capsule: syphilis, Rosai–Dorfman disease, nodular sclerosis Hodgkin lymphoma.",
  "Necrosis: Kikuchi (no neutrophils) versus suppurative granulomas (cat scratch, LGV, Yersinia) versus mycobacteria.",
  "Tumor-like lesions (WHO 5th ed.): polymorphous B-cell-rich proliferations, IgG4-related disease, Castleman disease (UCD, iMCD, KSHV/HHV8-MCD), ALPS and indolent T-lymphoblastic proliferation can all mimic lymphoma; see the orientation table in that section.",
  "Do not call lymphoma on architectural distortion, high Ki-67, immunoblasts or limited antigen loss alone."
];

export type WhoBlock = {
  clinical?: string[];
  histology?: string[];
  ihc?: string[];
  molecular?: string[];
  criteria?: string[];
  differential?: string[];
  prognosis?: string[];
};

/** WHO 5th ed. outline (tumor-like lesions chapter), keyed by entity id. */
export const whoBlocks: Record<string, WhoBlock> = {
  "reactive-b-cell-rich": {
    "clinical": [
      "Definition: non-neoplastic nodal or extranodal lymphoid proliferations that may resemble B-cell lymphoma; this group is new to the WHO classification of hematolymphoid tumors (5th ed.).",
      "Presentation: lymphadenopathy, enlarged tonsils or salivary glands, and/or mucosal ulceration, sometimes with necrosis; manifestations may be more severe in immunodeficient patients.",
      "Pathogenesis: infectious agents, drugs/toxins, or autoimmune phenomena.",
      "Florid follicular hyperplasia occurs with rheumatoid arthritis, systemic lupus erythematosus and HIV infection (particularly before HIV-specific treatment).",
      "Progressive transformation of germinal centers (PTGC): unknown etiology; most often cervical nodes of children and young adults on a background of reactive follicular hyperplasia.",
      "Female genital tract lymphoma-like lesion: cervix, less often endometrium and vulva; usually reproductive age; abnormal vaginal bleeding or incidental. Associations: EBV, Chlamydia trachomatis, HIV, HPV, intrauterine devices, prior surgery.",
      "Infectious mononucleosis: EBV in adolescents and young adults with lymphadenopathy and tonsillar enlargement.",
      "Indolent B-lymphoblastic proliferations (hematogone hyperplasia): most frequent in reactive nodes and tonsils of children."
    ],
    "histology": [
      "WHO grouping of mimics: nodal follicular/nodular (florid follicular hyperplasia, PTGC); extranodal follicular/nodular (genital tract lymphoma-like lesion); nodal/extranodal immunoblastic (infectious mononucleosis; EBV-positive mucocutaneous ulcer); other (indolent B-lymphoblastic proliferations).",
      "Florid follicular hyperplasia: follicles widely spaced, of uneven size and shape, with prominent polarized germinal centers and tingible-body macrophages.",
      "PTGC: large, well-circumscribed nodules; mantle zone B cells infiltrate the germinal centers with gradual dismantling. Rarely mimics NLPHL (may precede, co-occur with, or follow it), floral variant of follicular lymphoma, or mantle cell lymphoma.",
      "Genital tract lesion: superficial, erosion of the overlying epithelium, no mass; polymorphous small and large lymphoid cells, often with polytypic plasma cells and neutrophils; large cells mostly B cells; sclerosis absent.",
      "Infectious mononucleosis, later stages: paracortical expansion with architectural distortion and many immunoblasts among small lymphocytes and plasma cells; a diffuse immunoblastic proliferation, including HRS-like cells, may mimic large B-cell lymphoma or classic Hodgkin lymphoma.",
      "Hematogone hyperplasia: small TdT+ B lymphoblasts in the paracortex and/or medulla; B-lymphoblastic lymphoma has larger blasts with uniform TdT and B-cell marker expression."
    ],
    "ihc": [
      "PTGC: CD20+ germinal centers without lymphocyte-predominant cells or PD1+ rosettes; nodules are IgD+/BCL2+ mantle B cells admixed with germinal center B cells.",
      "Infectious mononucleosis versus classic Hodgkin lymphoma: IM shows incomplete effacement, a mixed infiltrate and CD8+ predominance; CHL has an elevated CD4:CD8 ratio.",
      "IM immunoblasts: post-germinal-center phenotype (IRF4/MUM1+, CD10−, BCL6−), polytypic light chains; HRS-like cells are usually CD30+ and CD45+, CD15−, and include both B and T immunoblasts.",
      "EBV: positive in HRS cells in CHL; in IM positive in a range of cells, including large immunoblasts and background small lymphocytes."
    ],
    "molecular": [
      "IGH or TR gene-rearrangement studies may help in equivocal cases, but occasional clonal or oligoclonal results can occur in otherwise reactive lesions, particularly genital-tract lymphoma-like lesions and infectious/inflammatory settings.",
      "EBER or pathogen-specific molecular testing may identify an infectious trigger.",
      "WHO: gene rearrangement studies help show the absence of a clonal B- or T-cell population when distortion or atypia raises the question of lymphoma.",
      "Clonal IGH rearrangement is not uncommon in genital tract lymphoma-like lesions, although patients remain free of lymphoma on follow-up.",
      "Genetic techniques can help identify certain infectious agents.",
      "FNA: distinction from B-cell lymphoma is challenging; flow cytometry for light chain monotypia may be supportive."
    ],
    "criteria": [
      "Identify the dominant reactive pattern: florid follicular hyperplasia, progressive transformation of germinal centers, genital-tract lymphoma-like lesion, EBV-associated immunoblastic proliferation, or hematogone hyperplasia.",
      "Evaluate architecture, cytology, distribution of cell populations, and the clinical setting together.",
      "Use flow cytometry, immunohistochemistry, EBER, microbiology, and/or immunoglobulin or T-cell receptor gene-rearrangement studies as indicated.",
      "Do not diagnose lymphoma solely because of architectural distortion, large immunoblasts, or an occasional clonal/oligoclonal rearrangement.",
      "Establish an underlying infection, autoimmune disease, immunodeficiency, or drug-related trigger whenever possible.",
      "WHO desirable: identification of an infectious agent (IHC, special stains, culture or molecular methods) where appropriate.",
      "WHO desirable: recognition of an underlying autoimmune disease, immunodeficiency or other disease by clinical or laboratory criteria.",
      "WHO essential: appropriate histologic features plus ancillary documentation of the nature of the proliferation, with no diagnostic evidence of lymphoma or another neoplasm."
    ],
    "differential": [
      "Follicular lymphoma: monotonous crowded follicles, loss of polarization/tingible-body macrophages, and aberrant BCL2 expression in germinal centers.",
      "Nodular lymphocyte-predominant B-cell lymphoma: LP cells and PD1-positive T-cell rosettes are absent in progressive transformation of germinal centers.",
      "Classic Hodgkin lymphoma: HRS cells typically lack CD45 and express CD15 in many cases; EBV is concentrated in HRS cells rather than a broad spectrum of immunoblasts.",
      "B-lymphoblastic lymphoma: larger, more uniform blasts with a coherent immature B-cell phenotype and often aberrant antigen expression; correlate with flow cytometry and clinical course."
    ],
    "prognosis": [
      "Outcome depends on the underlying disease and available therapy.",
      "Most infection-related cases resolve spontaneously or respond to antibiotics; outcome in autoimmune disease or immunodeficiency is variable."
    ]
  },
  "igg4-related-disease": {
    "clinical": [
      "ICD-O 9760/1. Not recommended terms: IgG4-related autoimmune disease; IgG4-related sclerosing disease.",
      "Any organ can be involved; pancreas, salivary glands and orbit are most common. Multiorgan disease is typical (three organs on average).",
      "Four patterns: pancreas/liver/biliary, retroperitoneum/aorta, head and neck, and systemic.",
      "About 30–60% have lymphadenopathy (> 10 mm): mediastinal, intra-abdominal, axillary and cervical nodes. Nodes are usually non-tender and < 30 mm, without necrosis or perinodal infiltration on imaging. Bone marrow involvement is rare.",
      "IgG4-related lymphadenopathy commonly occurs with IgG4-RD but may precede extranodal disease; it usually involves nodes regional to the extranodal site.",
      "Serum IgG4 generally correlates with activity but is not specific. Eosinophilia, IgE, ESR, ANA and rheumatoid factor are often elevated; complement is low; LDH, IgA and IgM are normal; CRP and IL-6 are typically normal (except aortitis/periaortitis). FDG-avid on PET.",
      "Pancreatic/hepatobiliary and retroperitoneal/aortic disease is more common in White patients and men; head and neck disease is more common in patients of Asian descent and women. Pediatric cases are rare.",
      "Pathogenesis: chronic antigenic stimulation and a breach of tolerance lead to oligoclonal plasmablasts and CD4+ cytotoxic T cells; follicular helper T cells drive IgG4 class switching; M2 macrophages and cytotoxic T cells produce profibrotic cytokines.",
      "Gross: lymph nodes rubbery to firm or fibrotic with tan-white cut surface; extranodal lesions are firm and non-circumscribed."
    ],
    "histology": [
      "Unifying features: IgG4+ plasma cell-rich lymphoplasmacytic and eosinophilic infiltrate plus storiform fibrosis; inflammation predominates early, fibrosis late. Both the absolute IgG4+ count (site-dependent) and an IgG4:IgG ratio > 40% are required.",
      "Nodal type I (multicentric Castleman disease-like): hyperplastic and regressed follicles with plasma cells, small lymphocytes and eosinophils.",
      "Nodal type II (follicular hyperplasia): many IgG4+ plasma cells in germinal centers or the interfollicular zone.",
      "Nodal type III (interfollicular expansion): many high endothelial venules, small lymphocytes, immunoblasts, plasmablasts, plasma cells and eosinophils; separated from angioimmunoblastic T-cell lymphoma by the absence of atypical T cells and irregularly expanded FDC meshworks.",
      "Nodal type IV (PTGC): transformed follicles two to four times normal size with thickened mantles and many IgG4+ plasma cells in germinal centers.",
      "Nodal type V (inflammatory pseudotumor-like): least common; focal to extensive fibrosclerosis with IgG4+ plasma cells and eosinophils.",
      "A node may show combined patterns. Type V with increased IgG4+ cells and ratio, and eosinophils in fibrotic or interfollicular zones, is relatively specific; isolated intrafollicular IgG4+ cells, Castleman-like, follicular hyperplasia and PTGC patterns are less specific.",
      "Perifollicular ring-like granulomas and phlebitis are useful but nonspecific; obliterative phlebitis is rare in nodes.",
      "Hyper-IL-6 syndrome (e.g., MCD, rheumatoid arthritis) can look similar, but sheet-like mature plasma cells and frequent hemosiderin are not seen in IgG4-related lymphadenopathy; patients have constitutional symptoms and elevated IL-6, CRP, IgA and IgM."
    ],
    "ihc": [
      "IgG4+ plasma cells are polyclonal; kappa/lambda immunostaining or in situ hybridization is recommended in all potential cases to exclude an IgG4-expressing lymphoma with plasmacytic differentiation or a plasma cell neoplasm. Rare oligoclonal expansions occur."
    ],
    "molecular": [
      "No defining molecular test is required.",
      "WHO: no diagnostic molecular test. FNA of extranodal sites is low in cellularity: fibrous fragments with lymphoplasmacytic infiltrate; ducts enveloped by collagen in exocrine glands."
    ],
    "criteria": [
      "For extranodal disease, identify a lymphoplasmacytic infiltrate rich in IgG4-positive plasma cells, an IgG4:IgG plasma-cell ratio greater than 40%, and storiform fibrosis.",
      "Exclude well-defined mimics, including ANCA-associated vasculitis, rheumatoid arthritis, multicentric Castleman disease, Rosai-Dorfman disease, infection, lymphoma, and plasma-cell neoplasia.",
      "For a primary nodal diagnosis, require established extranodal IgG4-RD (prior, concurrent, or subsequent), polytypic IgG4-positive plasma cells exceeding 400/mm², and an IgG4:IgG ratio greater than 40%.",
      "Interpret IgG4 counts and ratios in the context of organ site and morphology; serum IgG4 elevation is supportive but not specific.",
      "Demonstrate polytypic plasma cells with kappa/lambda studies.",
      "WHO nodal presentation, essential: extranodal IgG4-RD (prior, synchronous or subsequent); polytypic IgG4+ plasma cells > 400/mm² and IgG4:IgG ratio > 40%; exclusion of mimics, hyper-IL-6 syndrome and syphilis.",
      "WHO nodal, desirable: IgG4+ plasma cells and eosinophils in fibrotic and/or interfollicular zones.",
      "WHO extranodal, desirable: obliterative phlebitis; IgG4-RD at other sites, elevated serum IgG4, response to steroids or rituximab.",
      "Necrosis, abscess, neutrophilic infiltration, necrotizing vasculitis and granulomas are atypical and should prompt another diagnosis.",
      "IgG4-related lymphadenopathy can be confidently diagnosed only in the context of IgG4-RD, sometimes retrospectively; the nature of isolated lymphadenopathy with increased IgG4+ plasma cells is uncertain, and nodes in established IgG4-RD may show no specific change."
    ],
    "differential": [
      "Idiopathic multicentric Castleman disease: prominent systemic inflammation, elevated IL-6/CRP, anemia, hypoalbuminemia, and often sheet-like plasma cells; storiform fibrosis and obliterative phlebitis favor IgG4-RD.",
      "Rosai-Dorfman disease: S100/OCT2-positive histiocytes with emperipolesis rather than an IgG4-rich fibrosing lymphoplasmacytic lesion.",
      "Lymphoma or plasma-cell neoplasm: assess architecture, cytologic atypia, light-chain restriction, and clonality; IgG4 expression does not exclude malignancy.",
      "ANCA-associated vasculitis: necrotizing vasculitis and granulomatous inflammation are not typical of IgG4-RD."
    ],
    "prognosis": [
      "Highly steroid-responsive but remitting and relapsing; can cause organ dysfunction or death if untreated.",
      "Relapse risk factors: multiorgan disease, high baseline IgG4 and IgE, peripheral eosinophilia. Maintenance steroids, immunomodulators or rituximab are used with variable success.",
      "An increased incidence of carcinoma and lymphoma has been suggested, but causality is unclear."
    ]
  },
  "unicentric-castleman": {
    "clinical": [
      "WHO subtypes: hyaline-vascular UCD (HV-UCD) and mixed/plasmacytic UCD. Involves one node or one nodal station (mediastinum, neck, abdomen, retroperitoneum); rarely extranodal.",
      "UCD is 50–70% of Castleman disease; incidence 16–19 per million person-years; 70–80% are HV-UCD.",
      "Median age fourth decade; slight female predominance; usually asymptomatic and found by imaging.",
      "About 5% of HV-UCD have autoimmune or paraneoplastic disease; 15–20% of UCD have complications (paraneoplastic pemphigus, bronchiolitis obliterans, follicular dendritic cell sarcoma, lymphoma).",
      "Mixed/plasmacytic UCD (rarely HV-UCD) may have an MCD-like inflammatory syndrome; AA amyloidosis can occur in the mixed/plasmacytic subtype.",
      "Pathogenesis: HV-UCD is probably a benign clonal neoplasm of lymph node stromal cells (possibly FDCs); PDGFRB mutations in a subset; no IG or TR rearrangements. Mixed/plasmacytic UCD: unknown, IL-6 dysregulation.",
      "Gross: nodes 20–200 mm; HV-UCD firm, white, nodular, sometimes calcified; mixed/plasmacytic nodes are smaller and less firm."
    ],
    "histology": [
      "HV-UCD: increased follicles throughout; germinal centers depleted of lymphocytes and enriched in FDCs (occasionally dysplastic); twinning; interfollicular area may predominate, with sclerotic high endothelial venules, plasmacytoid dendritic cell clusters and fibrosis; sinuses compressed or obliterated; thickened fibrotic capsule and sclerotic bands.",
      "Mixed/plasmacytic: architecture usually preserved; interfollicular groups and sheets of mature plasma cells with prominent vessels; follicles large and hyperplastic to small and regressed; hyaline-vascular follicles less well formed."
    ],
    "ihc": [
      "Germinal center B cells CD10+, BCL6+, BCL2−; mantle cells IgD+, BCL2+, may be dim CD5+; interfollicular vessels CD31+.",
      "Plasmacytoid dendritic cells CD68+, CD123+, TCL1+.",
      "TdT+ cells may be present and rarely numerous (concomitant indolent T-lymphoblastic proliferation). Interfollicular FDC hyperplasia or SMA+ spindle cells (angiomyoid areas) can occur.",
      "Rare monotypic plasma cells: exclude POEMS syndrome, lymphoplasmacytic lymphoma, marginal zone lymphoma and plasmacytoma. LANA negative; EBER negative or rare bystanders."
    ],
    "molecular": [
      "Molecular testing is generally not required. A subset of hyaline-vascular UCDs harbor stromal-cell alterations, including PDGFRB mutations.",
      "WHO: molecular testing is typically not required. Cytology shows characteristic features but is usually not specific enough for a definitive diagnosis."
    ],
    "criteria": [
      "Confirm involvement of a single lymph node or multiple nodes confined to one lymph-node station by clinical and radiologic correlation.",
      "Hyaline-vascular subtype: regressed germinal centers, hyalinized vessels penetrating follicles, expanded mantle zones, and hypervascular fibrotic stroma.",
      "Mixed/plasmacytic subtype: dense interfollicular plasma-cell aggregates extending toward the cortex, with variable follicular hyperplasia or regression.",
      "Demonstrate polytypic plasma cells in most cases; investigate rare monotypic cases for an associated plasma-cell or lymphoid neoplasm.",
      "Exclude HHV8-associated disease and systemic multicentric Castleman disease.",
      "WHO essential, HV-UCD: one node or one station (clinical/radiographic correlation); hyaline-vascular follicles; fibrotic, hypervascular stroma with sinus compression.",
      "WHO essential, mixed/plasmacytic: one node or one station; dense interfollicular plasma cell sheets extending to the cortex; polytypic (rarely monotypic) plasmacytosis; variably sized follicles, some regressed."
    ],
    "differential": [
      "Idiopathic multicentric Castleman disease: two or more nodal stations with systemic inflammation and characteristic laboratory abnormalities.",
      "KSHV/HHV8-associated MCD: LANA-positive plasmablasts in mantle zones and systemic inflammatory flares.",
      "Follicular lymphoma: neoplastic follicles with aberrant BCL2 expression and loss of normal germinal-center compartmentalization.",
      "Mantle cell lymphoma: cyclin D1/SOX11 and/or CCND1 rearrangement with mantle-zone expansion by neoplastic cells.",
      "Nodal marginal zone lymphoma: monocytoid B-cell expansion, follicular colonization, and clonal B-cell population.",
      "WHO differential, HV-UCD: follicular hyperplasia and nodular lymphomas (follicular, mantle cell, nodal marginal zone). Mixed/plasmacytic: rheumatoid arthritis and other autoimmune disease, infection, IgG4-related lymphadenopathy, Hodgkin lymphoma, plasmacytoma."
    ],
    "prognosis": [
      "Complete excision is adequate in most cases regardless of subtype; recurrence is rare.",
      "Unresectable disease: observe if asymptomatic; radiation, immunochemotherapy or embolization for compression; anti-IL-6 therapy (siltuximab, tocilizumab) for inflammatory symptoms.",
      "Paraneoplastic pemphigus, bronchiolitis obliterans, FDC sarcoma or lymphoma worsens the prognosis."
    ]
  },
  "idiopathic-mcd": {
    "clinical": [
      "WHO definition: lymphoproliferative disorder with two or more nodal sites, systemic inflammatory symptoms and organ dysfunction from hypercytokinemia; requires morphologic, clinical and laboratory criteria and exclusion of HIV, KSHV/HHV8 and other forms of Castleman disease. Obsolete term: angiofollicular lymph node hyperplasia.",
      "Subtypes: iMCD-TAFRO (thrombocytopenia, anasarca, fever/inflammation, renal dysfunction or marrow reticulin fibrosis, organomegaly) and iMCD-NOS.",
      "More than 80% have systemic symptoms. TAFRO: thrombocytopenia and fluid overload; NOS: thrombocytosis and polyclonal hypergammaglobulinemia. TAFRO is more aggressive with shorter survival.",
      "Median age about 50 years; M:F about 1:1. Incidence about 3–3.5 per million person-years in the USA; TAFRO may be more common in Japan.",
      "Etiology unknown (inflammatory, neoplastic or viral proposed; no virus or recurrent genomic alteration found). Disease is driven by cytokines (IL-6, IL-2R, VEGF) with T-cell activation and PI3K/AKT/mTOR, MAPK and JAK/STAT pathway changes.",
      "Nodes must be ≥ 10 mm (short axis) in at least two stations; NOS nodes tend to be larger than TAFRO nodes. Spleen may be involved."
    ],
    "histology": [
      "WHO grading: five features each scored 0–3 in a lymph node biopsy: regressed germinal centers, FDC prominence, vascularity, hyperplastic follicles, plasmacytosis. Grade 2 or 3 regressed germinal centers or plasmacytosis is required.",
      "Spectrum from hypervascular to mixed to plasmacytic; overlaps with UCD, POEMS-associated MCD and KSHV/HHV8-MCD.",
      "TAFRO: more atrophic follicles, more high endothelial venules, fewer interfollicular plasma cells. NOS: more interfollicular plasma cells, fewer atrophic follicles.",
      "Compared with UCD: dysplastic FDCs are uncommon, sinuses usually patent, penetrating vessels less sclerotic.",
      "Bone marrow: NOS shows plasmacytosis and increased megakaryocytes; TAFRO is hypercellular with megakaryocytic hyperplasia and clustering and increased reticulin."
    ],
    "ihc": [
      "Increased phosphorylated S6 and phosphorylated 4EBP1 in the interfollicular area (mTOR activation). Atrophic germinal centers are B-cell depleted. LANA must be negative."
    ],
    "molecular": [
      "Antigen-receptor gene rearrangements are typically polyclonal; molecular testing is not a defining diagnostic test.",
      "WHO: typically no monoclonal antigen receptor gene rearrangement. Cytology (small branching vessels, small lymphocytes, plasma cells, FDCs) is suggestive but not diagnostic."
    ],
    "criteria": [
      "Document enlarged lymph nodes in at least two nodal stations.",
      "Biopsy must show compatible Castleman-like morphology, particularly grade 2–3 regressed germinal centers and/or plasmacytosis.",
      "Fulfill the required clinical and laboratory criteria for iMCD and exclude HIV, KSHV/HHV8, autoimmune disease, infection, lymphoma, POEMS-associated MCD, and other causes of cytokine-driven lymphadenopathy.",
      "Recognize iMCD-TAFRO when thrombocytopenia, anasarca, fever/inflammation, renal dysfunction or marrow reticulin fibrosis, and organomegaly predominate; otherwise classify as iMCD-NOS.",
      "Correlate histology with systemic findings; morphology alone is insufficient.",
      "WHO essential: enlarged nodes in at least two sites; grade 2 or 3 regressed germinal centers or plasmacytosis; clinical, laboratory and exclusion criteria fulfilled."
    ],
    "differential": [
      "KSHV/HHV8-associated MCD: LANA-positive plasmablasts and viral association.",
      "UCD: disease restricted to one nodal station, often without systemic inflammatory syndrome.",
      "IgG4-related lymphadenopathy: polytypic IgG4-rich plasma cells and compatible extranodal IgG4-RD; clinical inflammatory profile differs.",
      "POEMS-associated MCD: neuropathy, organomegaly, endocrinopathy, monoclonal plasma-cell disorder, and skin changes.",
      "Lymphoma: evaluate for destructive clonal populations, aberrant phenotype, and disease-specific molecular findings.",
      "WHO differential adds: POEMS-associated MCD, HIV-related lymphadenopathy, autoimmune lymphadenopathy, IgG4-related disease, Hodgkin and non-Hodgkin lymphomas; use LANA, light chains, IgG/IgG4, CD30 and IG/TR studies."
    ],
    "prognosis": [
      "Anti-IL-6 therapy (siltuximab or tocilizumab) is first-line for all patients; about one third respond. Non-responders may receive steroids, chemotherapy, rituximab, immunomodulators, IVIG or thalidomide; mTOR inhibitors may be an option.",
      "iMCD-TAFRO has significantly worse survival than iMCD-NOS. Risk of hematolymphoid and solid malignancies may be increased."
    ]
  },
  "hhv8-mcd": {
    "clinical": [
      "Acceptable term: HHV8-positive multicentric Castleman disease. Not recommended: plasmablastic multicentric Castleman disease.",
      "Nodes (axillary, abdominal, pelvic, mediastinal, cervical) and spleen; bone marrow involvement reported.",
      "Fever, fatigue, weight loss, myalgias; elevated CRP, anemia, hypoalbuminemia; diffuse lymphadenopathy, often hepatosplenomegaly, effusions, edema; some have autoimmune hemolytic anemia or hemophagocytic lymphohistiocytosis.",
      "Recurrent flares correlate with KSHV/HHV8 viral load and cytokines (human IL-6, IL-10, viral IL-6).",
      "Most patients have Kaposi sarcoma; 10–20% have a concurrent or later lymphoma, often KSHV/HHV8-related.",
      "About 80% are HIV-positive (M:F 8:1, median age 40–45 years, low or undetectable HIV load, CD4 usually 150–300/µL). HIV-negative patients are older (median about 65 years; M:F 2.4:1). Incidence is rising in HIV-positive patients; likely underreported in sub-Saharan Africa.",
      "KSHV/HHV8 is the etiologic agent; immunosuppression and genetic factors contribute. Viral IL-6 promotes proliferation, angiogenesis and human IL-6 secretion; B-cell depletion with rituximab works."
    ],
    "histology": [
      "Nodes and splenic white pulp resemble iMCD, usually plasmacytic or mixed. Plasmablasts (medium to large, one or two nucleoli, amphophilic cytoplasm) lie mainly in mantle zones, may extend into intrafollicular and perifollicular areas, and may form aggregates (formerly “microlymphomas”). Kaposi sarcoma foci are common."
    ],
    "ihc": [
      "Plasmablasts: LANA+ (ORF73), subset vIL-6+, IRF4/MUM1+, Blimp1+, cytoplasmic IgM-lambda; dim to negative CD20; CD138−; T-cell antigens negative; EBV generally negative. Despite lambda restriction they are polyclonal by molecular studies. Interfollicular KSHV/HHV8-negative polytypic plasma cells are numerous and usually IgM-negative."
    ],
    "molecular": [
      "KSHV/HHV8 infection is etiologic; viral molecular testing is not usually required when LANA immunohistochemistry is diagnostic.",
      "WHO: molecular studies are not necessary. FNA cannot diagnose HHV8-MCD with certainty (reactive-appearing; branching capillaries near germinal center cells)."
    ],
    "criteria": [
      "Identify multicentric Castleman-like nodal morphology in a patient with systemic inflammatory symptoms.",
      "Demonstrate KSHV/HHV8-infected plasmablasts by nuclear LANA immunostaining.",
      "Recognize plasmablasts in mantle zones, with possible intrafollicular/perifollicular extension and occasional aggregates.",
      "Correlate with HIV/immunosuppression, viral load, systemic inflammatory flares, and associated Kaposi sarcoma.",
      "Do not equate monotypic cytoplasmic IgM-lambda expression with a clonal B-cell neoplasm; these plasmablasts may be polyclonal by molecular studies.",
      "WHO essential: lymph node with iMCD-type histology and LANA+ KSHV/HHV8 plasmablasts in a patient with the clinical and laboratory findings of MCD."
    ],
    "differential": [
      "iMCD: LANA negative and lacks HHV8-infected mantle-zone plasmablasts.",
      "Plasmablastic lymphoma: destructive sheets of plasmablasts, usually strong plasma-cell phenotype and often EBV-positive; assess clinical context and HHV8 status.",
      "Classic Hodgkin lymphoma: HRS cells are scattered in a characteristic inflammatory background and show a different immunophenotype; LANA identifies HHV8-MCD plasmablasts.",
      "HIV-associated reactive lymphadenopathy: lacks the characteristic LANA-positive plasmablast population.",
      "WHO differential adds: HIV-associated lymphadenopathy (mixed follicular hyperplasia/involution, follicular involution), POEMS-associated MCD, autoimmune lymphadenopathy, classic Hodgkin lymphoma, follicular lymphoma with small hypocellular follicles. Helpful: clinical correlation, IG/TR studies, light chains, IgM, IgG, IgG4, CD30, LANA."
    ],
    "prognosis": [
      "Relapsing and remitting with flares (symptoms, cytokines, viral load, lymphadenopathy); increased lymphoma risk and other KSHV/HHV8-associated diseases.",
      "Historically overall survival was ≤ 2 years; rituximab (with liposomal doxorubicin if Kaposi sarcoma) and antiretroviral therapy in HIV-positive patients greatly improve survival and lower lymphoma risk."
    ]
  },
  "alps": {
    "clinical": [
      "WHO definition: inborn or acquired error of immunity (germline or somatic defects in FAS-mediated apoptosis) with lymphadenopathy, hepatosplenomegaly, autoimmune cytopenias, increased lymphoma risk and accumulation of αβ CD4/CD8 double-negative T (DNT) cells. Not recommended: Canale–Smith syndrome.",
      "Subtypes: ALPS-FAS (germline, homozygous or heterozygous), ALPS-sFAS (somatic), other FAS-pathway germline (FASLG, CASP10, CASP8, FADD), ALPS-U (unknown).",
      "Lymph nodes and spleen; less often extranodal sites including bone marrow. ALPS-FAS is diagnosed in early childhood; ALPS-sFAS across a broad age range. High risk of sepsis after splenectomy; IgG4-RD may coexist; PET features overlap with lymphoma.",
      "FAS mutations account for 85% of cases (87% of these germline). Pathogenesis: failure of lymphocyte apoptosis with persistence of CD38+, CD45RA+, IL-10+ T-cell populations; failed FAS-dependent T-cell surveillance and FAS-deficient germinal center B cells may predispose to lymphoma.",
      "Gross: enlarged, homogeneous nodes and spleen; sample firm, fleshy or necrotic areas to exclude lymphoma."
    ],
    "histology": [
      "Rosai–Dorfman disease is found in about a quarter of ALPS lymph nodes. Similar infiltrates occur in spleen and bone marrow."
    ],
    "ihc": [
      "DNT cells: CD45RA+, CD45RO−, positive for cytotoxic markers (perforin, TIA1, CD57)."
    ],
    "molecular": [
      "Evaluate germline and/or somatic FAS-pathway alterations, including FAS, FASLG, CASP8, FADD, and CASP10.",
      "DNT cells may show a restricted TCRVβ repertoire; restricted repertoire alone should not be mistaken for lymphoma clonality.",
      "WHO: assess germline and acquired mutations per diagnostic guidelines. Similar FAS death-domain mutations also occur in lymphoma. DNT cells have a restricted TCRVβ repertoire, raising the risk of false-positive T-cell clonality."
    ],
    "criteria": [
      "Document chronic, noninfectious lymphadenopathy and/or splenomegaly for more than six months.",
      "Peripheral-blood flow cytometry must show αβ double-negative T cells exceeding 1.5% of total lymphocytes or 2.5% of CD3-positive lymphocytes.",
      "Demonstrate a pathogenic defect in FAS-mediated apoptosis, commonly involving FAS; other genes include FASLG, CASP8, FADD, and CASP10.",
      "Assess autoimmune cytopenias, polyclonal hypergammaglobulinemia, family history, vitamin B12, soluble FAS ligand, and IL-10 as supportive findings.",
      "Do not substitute lymph-node DNT-cell expansion for the required peripheral-blood flow-cytometric assessment.",
      "WHO essential: > 6 months of benign, non-infectious adenopathy and/or splenomegaly; peripheral blood flow cytometry with normal or increased lymphocytes and αβ DNT cells > 1.5% of total or > 2.5% of CD3+ lymphocytes; FAS, FASLG, CASP8, FADD or CASP10 mutation.",
      "WHO desirable: probable diagnosis when typical lymph node findings are present (node DNT expansion does not substitute for blood flow); elevated vitamin B12, serum FASL and IL-10; autoimmune cytopenias with polyclonal hypergammaglobulinemia; compatible family history."
    ],
    "differential": [
      "RAS-associated leukoproliferative disease: overlapping immune dysregulation phenotype; distinguish by the underlying RAS-pathway defect and clinical/genetic criteria.",
      "iMCD/UCD: Castleman-like histology may overlap, but ALPS is defined by chronic immune dysregulation and expanded peripheral αβ DNT cells.",
      "Lymphoma: destructive atypical clonal population and disease-specific phenotype/genetics; ALPS carries increased lymphoma risk, so a new focal or progressive lesion requires evaluation.",
      "IgG4-related disease and Rosai-Dorfman disease may coexist with ALPS rather than simply mimic it.",
      "WHO differential: RAS-associated leukoproliferative disease, UCD (mixed/plasmacytic) and iMCD, IgG4-related disease, Rosai–Dorfman disease, lymphoma. IgG4-RD and RDD can coexist with ALPS; KSHV/HHV8-negative MCD is definitionally excluded in ALPS.",
      "ALPS may mimic T-cell lymphoma (high proliferation index, unusual phenotype, extranodal and marrow involvement); bone marrow benign lymphoproliferation must not be overinterpreted as lymphoma. Many ALPS-like primary immune regulation disorders share the phenotype."
    ],
    "prognosis": [
      "Increased risk of B-cell lymphomas (classic Hodgkin, NLPHL, DLBCL, Burkitt, follicular) and, rarely, T-cell lymphoma and histiocytic sarcoma."
    ]
  },
  "it-lbp": {
    "clinical": [
      "WHO definition: extrathymic non-clonal expansion of T lymphoblasts, alone or with other disorders such as Castleman disease.",
      "Sites: mandibular, cervical, supraclavicular, abdominal, retroperitoneal or oropharyngeal nodes and upper aerodigestive tract lymphoid tissue; not in bone marrow. Reported with myasthenia gravis, Castleman disease, hepatocellular carcinoma, FDC sarcoma, nodal TFH-cell lymphoma (angioimmunoblastic type) and acinic cell carcinoma.",
      "Often isolated lymphadenopathy or a mass in a healthy individual; may persist for years or resolve; diffuse lymphadenopathy is described. More frequent with paraneoplastic autoimmune multiorgan syndrome in FDC sarcoma.",
      "Reported with increasing frequency; slight male predominance; fourth or fifth decade, pediatric cases reported.",
      "Etiology unknown. Hypotheses: thymic T lymphoblasts homing to extrathymic sites, or an altered cytokine milieu (IL-6, IL-7) stimulating rare TdT+ T cells (small numbers of TdT+ T cells are normal in reactive lymphoid tissue).",
      "Gross: frequently a firm, pink-tan, fleshy mass; necrosis reported with hepatocellular carcinoma."
    ],
    "histology": [
      "Mitoses are frequent. With carcinoma, lymphoblasts are interspersed or clustered between malignant epithelial cells."
    ],
    "ihc": [
      "Immature thymocyte phenotype (CD3+, TdT+); most CD4/CD8 double-positive, double-negative cases occur. CD34 frequently negative; CD33 rarely positive. LMO2 negative (positive in most T-lymphoblastic leukemia). Cytokeratin negative, unlike ectopic thymic epithelium."
    ],
    "molecular": [
      "TR gene-rearrangement studies show a polyclonal population; a clonal TR rearrangement supports T-lymphoblastic neoplasia in the appropriate context.",
      "WHO: TR gene rearrangement testing shows a polyclonal population."
    ],
    "criteria": [
      "Identify confluent clusters or sheets of TdT-positive T cells without cytologic atypia or tissue destruction.",
      "Demonstrate a developmentally appropriate immature thymocyte phenotype, most often CD4/CD8 double positive.",
      "Establish an indolent clinical course and absence of clinical evidence for precursor T-cell neoplasia.",
      "Show polyclonal TR gene rearrangements; bone marrow involvement is generally absent.",
      "Distinguish from T-lymphoblastic leukemia/lymphoma before considering treatment.",
      "WHO essential: clinically indolent disease; no evidence of precursor T-cell neoplasia; confluent TdT+ T cells without atypia or tissue destruction; normal precursor thymocyte phenotype (usually cortical, CD4+/CD8+); no clonal TR rearrangement. Desirable: no bone marrow involvement."
    ],
    "differential": [
      "T-lymphoblastic leukemia/lymphoma: cytologic atypia, aberrant antigen expression (e.g., CD34, CD33, or CD79a), loss of normal T-cell markers, clonal TR rearrangement, and often marrow involvement or rapid progression.",
      "Ectopic thymic tissue: contains thymic epithelial cells highlighted by cytokeratin; iT-LBP lymphoblasts are cytokeratin negative.",
      "Reactive thymocyte-like T cells: assess whether there are organized confluent aggregates and whether the clinical setting supports a persistent proliferation.",
      "WHO differential: T-lymphoblastic leukemia shows atypia, aberrant antigens (CD34, CD33, CD79a) or loss of T-cell markers, clonal TR and rapid progression, often with marrow involvement."
    ],
    "prognosis": [
      "Indolent; needs no specific treatment. It must be distinguished from T-lymphoblastic leukemia to avoid unnecessary aggressive therapy."
    ]
  },
  "kikuchi-lymphadenitis": {
    "clinical": [
      "Young adults, median age approximately 23–30 years, with female predominance; pediatric cases more often affect boys.",
      "Usually unilateral cervical lymphadenopathy with fever, fatigue, weight loss, rash, or arthralgia.",
      "WHO definition: self-limiting disorder with paracortical immunoblast proliferation, histiocytes with characteristic nuclear features, and apoptosis or necrosis with abundant nuclear debris. Acceptable terms: histiocytic necrotizing lymphadenitis; Kikuchi disease; Kikuchi lymphadenitis.",
      "Acute or subacute, mostly unilateral cervical lymphadenopathy; fever (may be prolonged), asthenia, weight loss, rash, arthromyalgia. Rare concurrent skin lesions.",
      "Anemia (55%), leukopenia (9–58%); ESR (32–56%), LDH (32–81%) and aminotransferases (24–27%) may be elevated.",
      "Rare associations: systemic lupus erythematosus, Graves disease, meningoencephalitis, myocarditis, hemophagocytic lymphohistiocytosis. High FDG uptake on PET-CT can mimic lymphoma.",
      "Young adults (median age 23–30 years), female predominance (boys more often in children); high prevalence in Asian populations (HLA-DPA1 and HLA-DPB1 alleles) but seen in all ethnicities.",
      "Etiology unclear; infection and autoimmunity are postulated triggers; a causal role for EBV, parvovirus B19 or human herpesviruses has not been shown.",
      "Pathogenesis: exuberant T cell-mediated response; CD8+ cytotoxic T cells induce apoptosis via FAS and perforin; plasmacytoid dendritic cells produce type I interferon; interferon-γ, IL-6 and IL-18 are elevated. An IgD+/CD38+ small B-cell population is seen in KFD and SLE."
    ],
    "histology": [
      "Paracortical lesions are non-expansile, circumscribed, pale, and sometimes wedge-shaped.",
      "Proliferative phase: abundant karyorrhectic debris with crescentic or twisted histiocytes, immunoblasts, and plasmacytoid dendritic cells.",
      "Necrotizing phase: discrete or confluent coagulative necrosis among the cellular infiltrate and nuclear debris.",
      "Xanthomatous phase: foamy macrophages become prominent.",
      "Neutrophils and eosinophils are absent or strikingly inconspicuous; plasma cells are scarce.",
      "Circumscribed, non-expansile, sometimes wedge-shaped, pale paracortical karyorrhectic foci; three phases: proliferative, necrotizing (coagulative necrosis), xanthomatous (foamy macrophages).",
      "Granulocytes and eosinophils are notably absent; plasma cells scarce. Abundant immunoblasts with irregular nuclear folds may mimic lymphoma."
    ],
    "ihc": [
      "Histiocytes express CD68, CD163, CD4, and characteristically myeloperoxidase.",
      "Plasmacytoid dendritic cells express CD123, TCL1, TCF4, CD4, and CD68 and often cluster around necrotic foci.",
      "The lymphoid component is predominantly CD8-positive cytotoxic T cells; CD30 may be expressed.",
      "Partial or complete loss of CD2, CD5, or CD7 may occur and is not by itself evidence of T-cell lymphoma.",
      "Histiocytes: CD68+, CD163+, CD4+ and characteristically myeloperoxidase (MPO)+.",
      "Plasmacytoid dendritic cells: CD123+, TCL1+, TCF4+, CD4+, CD68+; cluster around proliferative or necrotic areas; characteristic but not specific.",
      "Lymphocytes: mostly CD8+ cytotoxic T cells, may express CD30; majority TCRβ+, minority TCRγ+.",
      "Partial or complete loss of CD2, CD5 or CD7 is not uncommon and may lead to misdiagnosis as T-cell lymphoma."
    ],
    "molecular": [
      "TR gene rearrangements are usually polyclonal; occasional monoclonal or oligoclonal results have been reported and must be interpreted cautiously.",
      "WHO: uncommonly, monoclonal or oligoclonal TR gene rearrangements are found; do not overdiagnose T-cell lymphoma.",
      "Cytology: karyorrhectic debris, phagocytic histiocytes with crescentic nuclei and pDCs."
    ],
    "criteria": [
      "Identify circumscribed paracortical foci of karyorrhexis, apoptosis, and variable necrosis.",
      "Recognize a mixed population of crescentic histiocytes, plasmacytoid dendritic cells, immunoblasts, and predominantly CD8-positive T cells.",
      "Granulocytes are notably absent and plasma cells are sparse.",
      "Exclude infection, lymphoma, and autoimmune disease—particularly systemic lupus erythematosus—using clinical and ancillary findings.",
      "Do not overcall T-cell lymphoma based solely on partial loss of CD5/CD7 or an occasional oligoclonal T-cell receptor rearrangement.",
      "WHO essential: lymphadenopathy; discrete paracortical karyorrhectic foci with histiocytes, pDCs and immunoblasts; no granulocytes and few plasma cells; exclusion of mimics (relevant infections, lymphomas, autoimmune diseases).",
      "WHO desirable: histiocytes with crescentic nuclei and phagocytosed debris."
    ],
    "differential": [
      "Lupus lymphadenitis: hematoxylin bodies, plasma cells, vascular changes, and clinical/serologic lupus support; correlate with ANA and other studies.",
      "Infectious lymphadenitis: neutrophils, granulomas, organisms, or pathogen-specific studies may identify infection.",
      "Peripheral T-cell lymphoma: atypical destructive T-cell population, aberrant phenotype, and convincing clonality favor lymphoma.",
      "Hodgkin lymphoma: diagnostic HRS cells and characteristic microenvironment; KFD instead shows karyorrhexis with crescentic histiocytes and no granulocytes."
    ],
    "prognosis": [
      "Resolves spontaneously in most patients; 3–21% recur. Rare deaths from pulmonary hemorrhage, hemophagocytic syndrome or heart failure.",
      "Recurrent disease involves multiple nodal sites (73%) and is associated with autoimmune disease (32%)."
    ]
  }
};

/** Diagnostic orientation table: clue, consider, key discriminator, entity id to link. */
export const orientation: [string, string, string, string][] = [
  [
    "Polymorphous B-cell-rich infiltrate; reactive follicles or immunoblasts",
    "Reactive B-cell-rich proliferation",
    "Preserved maturation/polarization, polytypic cells, pathogen or immune trigger",
    "reactive-b-cell-rich"
  ],
  [
    "Multiorgan mass lesions with lymphoplasmacytic inflammation and fibrosis",
    "IgG4-related disease",
    "Storiform fibrosis, obliterative phlebitis, increased IgG4+ plasma cells and IgG4:IgG ratio",
    "igg4-related-disease"
  ],
  [
    "Single nodal station with lollipop follicles / onion-skin mantle zones",
    "Unicentric Castleman disease",
    "Hyaline-vascular follicles and vascular/fibrotic stroma",
    "unicentric-castleman"
  ],
  [
    "Multistation nodes plus systemic inflammation, edema, cytopenias",
    "iMCD or HHV8-MCD",
    "LANA separates HHV8-MCD from iMCD; clinical/lab criteria establish iMCD",
    "idiopathic-mcd"
  ],
  [
    "Young adult with tender cervical nodes and paracortical necrosis",
    "Kikuchi-Fujimoto disease",
    "Karyorrhexis, crescentic MPO+ histiocytes, pDCs; absence of neutrophils",
    "kikuchi-lymphadenitis"
  ],
  [
    "Chronic adenopathy, splenomegaly, autoimmune cytopenias",
    "ALPS",
    "Peripheral blood αβ double-negative T cells and FAS-pathway defect",
    "alps"
  ],
  [
    "TdT+ T-cell clusters in a bland node or around another tumor",
    "Indolent T-lymphoblastic proliferation",
    "Maturely patterned thymocyte phenotype, polyclonal TR, indolent course",
    "it-lbp"
  ]
];

export const corePrinciple =
  "Architectural distortion, high Ki-67, immunoblasts, or limited antigen loss do not independently establish lymphoma. Confirm whether the atypical cells are truly neoplastic and whether the clinical distribution fits the proposed entity.";
