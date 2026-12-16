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
  figure?: { file: string; alt: string; caption: string };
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
    figure: {
      file: "follicular-hyperplasia.svg",
      alt: "Cartoon of a reactive follicle with mantle zone, light zone, dark zone and tingible body macrophages",
      caption: "Polarized reactive germinal center (cartoon, after Figs. 9-1 to 9-3).",
    },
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
    figure: {
      file: "castleman-hyaline-vascular.svg",
      alt: "Cartoon of a Castleman follicle with onion-skin mantle and a vessel entering the regressed germinal center",
      caption: "Onion-skin mantle and “lollipop” vessel (cartoon, after Fig. 9-8).",
    },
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
    figure: {
      file: "ptgc.svg",
      alt: "Cartoon of progressive transformation of germinal centers: one large nodule of small lymphocytes next to reactive follicles",
      caption: "Large PTGC nodule beside ordinary follicles (cartoon, after Fig. 9-9).",
    },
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
    figure: {
      file: "mantle-zone-hyperplasia.svg",
      alt: "Cartoon of mantle zone hyperplasia: follicles with thick mantle zones and tiny germinal centers",
      caption: "Thick mantles, tiny germinal centers (cartoon, after Fig. 9-10).",
    },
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
    figure: {
      file: "sinus-histiocytosis.svg",
      alt: "Cartoon of sinus histiocytosis: subcapsular and trabecular sinuses filled with bland histiocytes",
      caption: "Sinuses packed with bland histiocytes (cartoon, after Fig. 9-11).",
    },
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
    figure: {
      file: "epithelioid-granuloma.svg",
      alt: "Cartoon of a non-necrotizing epithelioid granuloma with a multinucleated giant cell",
      caption: "Well-formed granuloma without necrosis (cartoon, after Fig. 9-17).",
    },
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
    figure: {
      file: "suppurative-granuloma.svg",
      alt: "Cartoon of a suppurative granuloma with central neutrophils and palisading histiocytes",
      caption: "Suppurative granuloma (cartoon, after Fig. 9-18).",
    },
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
    figure: {
      file: "kikuchi-necrosis.svg",
      alt: "Cartoon of Kikuchi lymphadenitis: patch of necrosis with nuclear debris surrounded by histiocytes and immunoblasts",
      caption: "Necrosis with nuclear debris and crescentic histiocytes (cartoon, after Fig. 9-22).",
    },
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
];

export const pearls = [
  "Know normal lymph node structure and function; it is the basis of accurate diagnosis.",
  "Immunostains highlight architectural and cytologic components that H&E alone may not show.",
  "Use immunostains as a panel chosen from the H&E appearance.",
  "Judge atypical cells by “the company they keep”; Reed–Sternberg-like cells occur in reactive conditions, especially infectious mononucleosis.",
  "Limited clonal B- or T-cell populations can appear by PCR in reactive hyperplasia; interpret them with the clinical and histologic findings.",
];
