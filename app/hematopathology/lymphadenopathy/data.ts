export type PatternId = "follicular" | "sinus" | "interfollicular" | "diffuse";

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
    "Florid or geographic germinal centers (large, irregular, serpiginous; mantles preserved or attenuated) occur in HIV, CMV and other infections and can be diagnostically challenging.",
    "Early reactive germinal centers may consist mostly of centroblasts. This is not lymphoma.",
    "Follicular lymphoma: neoplastic follicles are more solid, mostly centrocytes, with fewer macrophages, T cells and dendritic cells, no dark and light zones, usually no mantles, strong BCL2 and often weak or absent tingible-body macrophages.",
    "About 10% of follicular lymphomas are BCL2-negative; this is due to BCL2 mutation (a different antibody may help) or absent t(14;18).",
    "Scattered bright BCL2+ cells in an otherwise benign-looking germinal center suggest in situ follicular neoplasia."
  ],
  "hyaline-vascular-castleman": [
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
  ]
};

export const glanceRules: string[] = [
  "Read the architecture first: follicular, sinus, interfollicular/paracortical or diffuse.",
  "Normal compartments: B-cell follicles in the cortex, T cells in the paracortex, cords and sinuses in the medulla.",
  "Reactive germinal center: polarized, tingible-body macrophages, BCL2−, CD10+/BCL6+, Ki-67 high. Follicular lymphoma: monotonous, bright BCL2.",
  "Reactive mantle cells are CD5− and cyclin D1−; add cyclin D1 when mantles are thick or atypical.",
  "Immunoblasts (infectious mononucleosis, drug reaction) can mimic Hodgkin or large B-cell lymphoma; judge by the company they keep.",
  "Sheets of sinus histiocytes: exclude carcinoma and melanoma; large S100+ cells with emperipolesis suggest Rosai–Dorfman disease.",
  "Thick capsule: syphilis, Rosai–Dorfman disease, nodular sclerosis Hodgkin lymphoma.",
  "Necrosis: Kikuchi (no neutrophils) versus suppurative granulomas (cat scratch, LGV, Yersinia) versus mycobacteria."
];
