"use client";
import { useMemo, useState } from "react";

type Entity = {
  name: string;
  group: string;
  profile: string;
  criteria: string;
  hist: string;
  ihc: string;
  diff: string;
  molecular: string;
};
const entities: Entity[] = [
  {
    name: "T-Cell Prolymphocytic Leukemia",
    group: "Mature T-cell leukemia",
    profile:
      "Older adults; median ~65 years; slight male predominance. Marked lymphocytosis, hepatosplenomegaly, generalized lymphadenopathy, skin or serous involvement.",
    criteria:
      "Persistent/progressive mature T-cell lymphocytosis with compatible morphology and phenotype.",
    hist: "Small-to-medium prolymphocytes with visible nucleoli and basophilic cytoplasm; cytoplasmic blebs are characteristic.",
    ihc: "CD2+, surface/cytoplasmic CD3+, CD5+, usually CD7+; CD4+, CD8+, or double-positive; TdT−, CD1a−; TCL1A commonly positive; CD52 usually bright.",
    diff: "Sézary syndrome: cerebriform nuclei and skin-predominant disease. ATLL: HTLV-1 association and flower cells. T-LGLL: granular cytoplasm, cytopenias, indolent course. T-lymphoblastic leukemia: TdT+/immature phenotype.",
    molecular:
      "TCL1A or MTCP1 rearrangement involving TCR loci is defining; complex karyotype, ATM, JAK1/JAK3/STAT5B alterations may occur.",
  },
  {
    name: "T-Cell Large Granular Lymphocytic Leukemia",
    group: "Mature cytotoxic T-cell leukemia",
    profile:
      "Adults, median ~60 years; no sex predilection. Neutropenia, anemia/PRCA, recurrent infections, rheumatoid arthritis; spleen and marrow, rarely nodes.",
    criteria:
      "Persistent clonal cytotoxic T-cell expansion, typically with absolute lymphocytosis >2 × 10⁹/L; integrate count, phenotype, clonality, and clinical context.",
    hist: "Large granular lymphocytes have abundant pale cytoplasm with azurophilic granules and round-to-slightly irregular nuclei. Marrow shows subtle interstitial/intrasinusoidal infiltrates.",
    ihc: "Usually CD3+, CD8+, CD57+, CD16+, CD45RA+, TCRαβ+; CD5/CD7 dim or lost; CD4−; cytotoxic proteins positive.",
    diff: "Reactive cytotoxic T-cell expansion: polyclonal/transient and linked to infection. NK-LGLL: surface CD3− and no TCR rearrangement. T-PLL: marked lymphocytosis with prolymphocytes.",
    molecular:
      "STAT3 mutations common, especially CD8+ cases; STAT5B enriched in CD4+ cases.",
  },
  {
    name: "NK-Cell Large Granular Lymphocytic Leukemia",
    group: "Mature NK-cell lymphoproliferation",
    profile:
      "Older adults; often incidental persistent lymphocytosis or cytopenias, particularly neutropenia; blood, marrow, spleen.",
    criteria:
      "Persistent clonal/oligoclonal NK-cell expansion with compatible phenotype and clinical course; exclude reactive NK expansion and aggressive NK-cell leukemia.",
    hist: "Large granular lymphocytes resemble T-LGLL; marrow involvement is often subtle and interstitial/intrasinusoidal.",
    ihc: "Surface CD3−, cytoplasmic CD3ε+, CD2+, CD7+, CD16 and/or CD56+, cytotoxic proteins+; restricted KIR expression supports clonality.",
    diff: "T-LGLL: surface CD3+, TCR expression and clonal TCR rearrangement. Aggressive NK-cell leukemia: acute systemic illness, EBV association, high tumor burden.",
    molecular:
      "No TCR gene rearrangement; restricted KIR repertoire; STAT3/STAT5B pathway alterations may occur.",
  },
  {
    name: "Adult T-Cell Leukemia/Lymphoma",
    group: "HTLV-1-associated mature T-cell neoplasm",
    profile:
      "Adults from HTLV-1-endemic regions or with exposure risk; skin, blood, nodes, marrow, bone, and viscera. Hypercalcemia and skin lesions are important clues.",
    criteria:
      "Demonstrate HTLV-1 association in a mature T-cell neoplasm; classify clinical subtype (acute, lymphoma, chronic, smoldering).",
    hist: "Pleomorphic cells with multilobated “flower” nuclei; diffuse tissue infiltrates or nodal effacement; skin may show epidermotropism.",
    ihc: "CD2+, CD3+, CD4+, CD25+, CCR4+, often FOXP3+; CD7 frequently lost; CD8 usually negative; CADM1 supports phenotype.",
    diff: "Sézary syndrome/mycosis fungoides: no HTLV-1. PTCL-NOS: lacks HTLV-1 integration. T-PLL: TCL1-family rearrangement and typical prolymphocytes.",
    molecular:
      "HTLV-1 proviral DNA and monoclonal integration are central; recurrent alterations include PLCG1, PRKCB, CCR4, and immune-evasion genes.",
  },
  {
    name: "Sézary Syndrome",
    group: "Leukemic cutaneous T-cell lymphoma",
    profile:
      "Adults, usually older; erythroderma, severe pruritus, lymphadenopathy, and circulating atypical T cells.",
    criteria:
      "Generalized erythroderma plus clonal circulating neoplastic T cells; quantify blood tumor burden and establish clonality.",
    hist: "Cerebriform lymphocytes in blood; skin shows epidermotropic atypical lymphocytes, often with minimal spongiosis, and may form Pautrier microabscesses.",
    ihc: "Usually CD3+, CD4+, CD45RO+ with loss of CD7 and/or CD26; CD4:CD8 ratio increased; TCR clonality in blood/skin.",
    diff: "Erythrodermic mycosis fungoides: prior patch/plaque disease and less prominent blood involvement. Inflammatory erythroderma: no matching clonal aberrant T-cell population. T-PLL: prolymphocytes, TCL1.",
    molecular:
      "Clonal TCR rearrangement; genomic alterations overlap with MF, including copy-number changes and epigenetic regulator mutations.",
  },
  {
    name: "Aggressive NK-Cell Leukemia",
    group: "Aggressive NK-cell leukemia",
    profile:
      "Adults, often Asian; acute fever, hepatosplenomegaly, cytopenias, liver failure, coagulopathy, and hemophagocytic syndrome.",
    criteria:
      "Systemic aggressive NK-cell proliferation, usually EBV-associated, with leukemic blood/marrow involvement.",
    hist: "Medium-sized atypical lymphoid cells with azurophilic granules; sinusoidal/interstitial marrow and hepatic/splenic infiltration; necrosis and hemophagocytosis may occur.",
    ihc: "Surface CD3−, cytoplasmic CD3ε+, CD2+, CD56+, cytotoxic proteins+, usually CD16 variable; EBER positive in most cases.",
    diff: "Extranodal NK/T-cell lymphoma: localized extranodal destructive mass, often nasal, angiocentric/angiodestructive. NK-LGLL: indolent, usually EBV−. EBV+ T-cell lymphoma: surface CD3/T-cell lineage.",
    molecular:
      "Clonal EBV; JAK/STAT, RAS/MAPK, TET2, DDX3X, CREBBP and immune-checkpoint pathway alterations.",
  },
  {
    name: "Primary Cutaneous CD4-Positive Small/Medium T-Cell Lymphoproliferative Disorder",
    group: "Primary cutaneous T-cell lymphoproliferative disorder",
    profile:
      "Adults; solitary small nodule or plaque, commonly head/neck or upper trunk; usually localized and indolent.",
    criteria:
      "Solitary localized lesion with small/medium pleomorphic CD4+ T cells and no evidence of systemic lymphoma; exclude MF and primary cutaneous peripheral T-cell lymphoma.",
    hist: "Dense nodular or diffuse dermal infiltrate with small/medium pleomorphic lymphocytes, scattered larger cells, histiocytes and plasma cells; epidermis usually spared.",
    ihc: "CD3+, CD4+, often PD1+, ICOS+, BCL6 variable; CD8−, CD30 usually limited; retain at least some pan-T markers.",
    diff: "Primary cutaneous marginal zone lymphoma: B-cell follicles/plasma cells. TFH lymphoma: systemic nodes and broader TFH phenotype. Primary cutaneous PTCL-NOS: destructive, cytologically overt malignant infiltrate.",
    molecular:
      "Clonal TCR may be present but is not independently diagnostic; no defining recurrent molecular alteration.",
  },
  {
    name: "Primary Cutaneous Acral CD8-Positive T-Cell Lymphoproliferative Disorder",
    group: "Primary cutaneous cytotoxic T-cell proliferation",
    profile:
      "Adults; solitary slowly growing papule/nodule on ear, nose, or other acral site; indolent.",
    criteria:
      "Localized acral lesion with bland monomorphic CD8+ cytotoxic T cells and low proliferative activity.",
    hist: "Dense nodular dermal infiltrate of monomorphic small/medium cells; grenz zone may be present; epidermis and adnexa usually spared.",
    ihc: "CD3+, CD8+, TIA1+, often granzyme B variable; CD4−, CD30−; CD68 may be expressed; low Ki-67.",
    diff: "Primary cutaneous CD8+ aggressive epidermotropic lymphoma: epidermotropism, cytotoxic phenotype, high proliferation. Primary cutaneous ALCL: large cells, strong CD30.",
    molecular:
      "Clonal TCR rearrangement can occur; no defining genetic abnormality.",
  },
  {
    name: "Mycosis Fungoides",
    group: "Primary cutaneous T-cell lymphoma",
    profile:
      "Adults, often middle-aged/older; patches and plaques in sun-protected areas, progressing in some cases to tumors or erythroderma.",
    criteria:
      "Clinicopathologic diagnosis requiring persistent/progressive characteristic lesions and atypical epidermotropic T cells; early biopsies may be subtle.",
    hist: "Epidermotropism disproportionate to spongiosis, basal alignment, haloed atypical lymphocytes, Pautrier microabscesses in established lesions; band-like superficial dermal infiltrate.",
    ihc: "Usually CD3+, CD4+, CD45RO+; loss of CD7 and/or CD5; CD8+ variants occur; assess CD30 in large-cell transformation.",
    diff: "Inflammatory dermatitis: spongiosis and mixed reactive cells without convincing atypical epidermotropism. Sézary syndrome: erythroderma and significant blood disease. Primary cutaneous CD30+ LPD: cohesive CD30+ large cells.",
    molecular:
      "Clonal TCR supports but does not establish diagnosis; recurrent alterations include TP53, CDKN2A, and epigenetic regulators in advanced disease.",
  },
  {
    name: "Lymphomatoid Papulosis",
    group: "Primary cutaneous CD30-positive lymphoproliferative disorder",
    profile:
      "Adults; recurrent crops of papules/nodules, often ulcerating and spontaneously regressing; trunk/extremities.",
    criteria:
      "Recurrent self-healing papulonodular lesions with CD30+ atypical cells; clinical course is essential.",
    hist: "Type A: wedge-shaped mixed infiltrate with scattered/clustered large CD30+ cells. Type B: epidermotropic cerebriform cells. Type C: cohesive sheets of CD30+ large cells. Additional patterns include D/E and folliculotropic variants.",
    ihc: "Large atypical cells strongly CD30+; T-cell markers variable/lost; ALK usually negative; cytotoxic phenotype in some variants.",
    diff: "Primary cutaneous ALCL: persistent solitary tumor without spontaneous regression. MF with CD30+ transformation: established MF background. Systemic ALCL: systemic staging and clinical presentation.",
    molecular:
      "TCR clonality may be shared with associated MF/ALCL; no single molecular test separates entities.",
  },
  {
    name: "Primary Cutaneous Anaplastic Large Cell Lymphoma",
    group: "Primary cutaneous CD30-positive T-cell lymphoma",
    profile:
      "Adults, usually older; solitary or localized rapidly growing ulcerated skin tumor, usually without systemic disease.",
    criteria:
      "Primary skin-limited CD30+ large-cell lymphoma; exclude systemic ALCL and LyP by clinical staging and course.",
    hist: "Dermal/subcutaneous cohesive sheets or nodules of large anaplastic cells with hallmark horseshoe/kidney-shaped nuclei; epidermal ulceration common.",
    ihc: "Strong diffuse CD30 in >75% tumor cells; ALK−; T-cell markers variable; EMA usually negative; cytotoxic markers variable.",
    diff: "LyP: recurrent self-regressing lesions. Systemic ALK− ALCL: nodal/extranodal systemic disease. MF with large-cell transformation: known MF and residual MF phenotype.",
    molecular:
      "DUSP22 rearrangement occurs in a subset; no rearrangement is required for diagnosis.",
  },
  {
    name: "Subcutaneous Panniculitis-Like T-Cell Lymphoma",
    group: "Primary cutaneous cytotoxic T-cell lymphoma",
    profile:
      "Adults, often young-to-middle-aged; subcutaneous nodules/plaques on extremities/trunk, fever and hemophagocytic syndrome may occur.",
    criteria:
      "Lobular panniculitis-like infiltrate of atypical cytotoxic αβ T cells rimming adipocytes; exclude γδ phenotype.",
    hist: "Atypical lymphocytes rim adipocytes with lace-like growth; karyorrhexis, fat necrosis and histiocytes; epidermis/dermis often spared.",
    ihc: "CD3+, CD8+, βF1+, TIA1+, granzyme B+, perforin+; CD4−, CD56−, usually CD30−; EBER−.",
    diff: "Cutaneous γδ T-cell lymphoma: γδ TCR, often CD4−/CD8−, epidermal/dermal involvement and worse course. Lupus panniculitis: reactive lymphoid follicles, plasma cells, interface change.",
    molecular:
      "Clonal TCR; HAVCR2 mutations in a subset, particularly with hemophagocytic syndrome.",
  },
  {
    name: "Primary Cutaneous Gamma-Delta T-Cell Lymphoma",
    group: "Primary cutaneous cytotoxic γδ T-cell lymphoma",
    profile:
      "Adults; plaques, nodules, ulcerated tumors; may involve epidermis, dermis, and subcutis; systemic symptoms/HLH possible.",
    criteria:
      "Clonal mature γδ T-cell lymphoma with cytotoxic phenotype and primary skin presentation.",
    hist: "Epidermotropic, dermal, and/or panniculitic infiltrates; angioinvasion, necrosis and adipocyte rimming may occur.",
    ihc: "CD3+, γδ TCR+, TIA1+, granzyme B/perforin+; βF1−; CD4−, CD8 variable, CD56 variable; often CD5−.",
    diff: "S panniculitis-like αβ lymphoma: βF1+, CD8+, CD56− and restricted to subcutis. Primary cutaneous CD8+ aggressive epidermotropic lymphoma: αβ phenotype and marked epidermotropism.",
    molecular: "SETD2 mutations recurrent; clonal TCRγ/δ rearrangement.",
  },
  {
    name: "Primary Cutaneous CD8-Positive Aggressive Epidermotropic Cytotoxic T-Cell Lymphoma",
    group: "Aggressive primary cutaneous cytotoxic T-cell lymphoma",
    profile:
      "Adults; rapidly progressive multifocal plaques, tumors and ulcers; skin, mucosa, and sometimes lung/CNS involvement.",
    criteria:
      "Aggressive epidermotropic CD8+ cytotoxic T-cell neoplasm with destructive epidermal/adnexal involvement.",
    hist: "Marked pagetoid epidermotropism by atypical cells, often with keratinocyte necrosis, ulceration, adnexal involvement and angiocentricity.",
    ihc: "CD3+, CD8+, βF1+, TIA1+, granzyme B+, perforin+; CD4−, CD56 variable; high Ki-67.",
    diff: "Mycosis fungoides: less cytotoxic, slower course. γδ T-cell lymphoma: βF1−/γδ TCR+. S panniculitis-like lymphoma: predominantly subcutaneous adipocyte rimming.",
    molecular: "Clonal TCR; no single defining molecular alteration.",
  },
  {
    name: "Primary Cutaneous Peripheral T-Cell Lymphoma, NOS",
    group: "Primary cutaneous mature T-cell lymphoma, NOS",
    profile:
      "Adults; skin-limited or multifocal plaques/tumors, often rapidly progressive; diagnosis of exclusion.",
    criteria:
      "Malignant cutaneous T-cell lymphoma that does not meet criteria for a defined cutaneous T-cell entity.",
    hist: "Diffuse destructive dermal/subcutaneous infiltrate of atypical pleomorphic T cells; epidermotropism variable; exclude specific entities.",
    ihc: "Mature T-cell phenotype with variable CD4/CD8 and frequent antigen loss; CD30 variable; exclude ALK+ disease and EBV-associated NK/T lymphoma.",
    diff: "MF, primary cutaneous ALCL, γδ T-cell lymphoma, CD8+ aggressive epidermotropic lymphoma, and systemic PTCL involving skin.",
    molecular: "Clonal TCR supports neoplasia; no defining genetic signature.",
  },
  {
    name: "Indolent T-Cell Lymphoma of the Gastrointestinal Tract",
    group: "Indolent intestinal T-cell lymphoma",
    profile:
      "Adults; chronic diarrhea, abdominal pain, malabsorption; small bowel/colon; often long-standing.",
    criteria:
      "Clonal mature T-cell infiltrate confined predominantly to GI mucosa, without destructive mass-forming growth or systemic aggressive disease.",
    hist: "Monomorphic small/medium lymphocytes infiltrate lamina propria, often with preserved architecture and minimal epitheliotropism.",
    ihc: "CD3+, CD4+ or CD8+ (subset CD4−/CD8−), CD5 variable; CD56 usually negative; low Ki-67.",
    diff: "MEITL: monomorphic epitheliotropism and aggressive course. EATL: pleomorphic cells, inflammation, celiac association. Reactive inflammation: polytypic/non-clonal.",
    molecular:
      "Clonal TCR; recurrent STAT3-JAK1 pathway alterations in a subset.",
  },
  {
    name: "Indolent NK-Cell Lymphoproliferative Disorder of the Gastrointestinal Tract",
    group: "Indolent intestinal NK-cell proliferation",
    profile:
      "Adults; incidental or mild chronic GI symptoms; stomach, small bowel or colon.",
    criteria:
      "Persistent NK-cell proliferation in GI mucosa with indolent course; exclude EBV-associated aggressive NK/T-cell neoplasms.",
    hist: "Mucosal expansion by relatively bland medium-sized lymphocytes, usually without destructive mass or angioinvasion.",
    ihc: "Surface CD3−, cytoplasmic CD3ε+, CD56+, CD2+, cytotoxic markers+; EBER negative.",
    diff: "Extranodal NK/T-cell lymphoma: EBER+, angioinvasion/necrosis and destructive growth. Aggressive NK-cell leukemia: systemic leukemic disease.",
    molecular: "No TCR rearrangement; KIR restriction may support clonality.",
  },
  {
    name: "Enteropathy-Associated T-Cell Lymphoma",
    group: "Intestinal T-cell lymphoma associated with celiac disease",
    profile:
      "Adults, often older; small intestine, especially jejunum/ileum; abdominal pain, obstruction, perforation, malabsorption.",
    criteria:
      "Intestinal lymphoma in the setting of celiac disease/refractory celiac disease; integrate clinical enteropathy and morphology.",
    hist: "Pleomorphic medium/large cells with abundant pale cytoplasm, prominent inflammation, necrosis and destructive mucosal/submucosal growth; adjacent enteropathy may be present.",
    ihc: "Usually CD3+, CD7+, CD103+, cytotoxic markers+; CD4−, CD8 usually−, CD56−; aberrant phenotype common; EBER−.",
    diff: "MEITL: monomorphic epitheliotropic cells, often CD8+/CD56+. Intestinal PTCL-NOS: no celiac association. Indolent T-cell lymphoma: bland mucosal infiltrate.",
    molecular:
      "JAK/STAT and epigenetic alterations; associated celiac disease HLA-DQ2/DQ8 background.",
  },
  {
    name: "Monomorphic Epitheliotropic Intestinal T-Cell Lymphoma",
    group: "Aggressive intestinal cytotoxic T-cell lymphoma",
    profile:
      "Adults; often Asian; small intestine, multifocal ulcerated lesions, obstruction/perforation.",
    criteria:
      "Monomorphic epitheliotropic intestinal T-cell lymphoma, typically without celiac disease.",
    hist: "Monomorphic medium-sized cells with striking epitheliotropism, often forming nests within epithelium; mucosal ulceration and transmural invasion.",
    ihc: "CD3+, CD8+, CD56+, CD7+, CD5−; cytotoxic proteins+; CD4−; EBER−.",
    diff: "EATL: pleomorphic inflammatory background and celiac association. Indolent T-cell lymphoma: bland cells, low proliferation and no destructive epitheliotropism. NK-cell intestinal LPD: surface CD3−.",
    molecular:
      "SETD2, STAT5B, JAK3 and GNAI2 alterations reported; clonal TCR rearrangement.",
  },
  {
    name: "Intestinal T-Cell Lymphoma, NOS",
    group: "Intestinal mature T-cell lymphoma, NOS",
    profile:
      "Adults; intestinal mass, ulceration, pain, obstruction or perforation.",
    criteria:
      "Intestinal T-cell lymphoma that does not meet criteria for EATL, MEITL, or indolent T-cell lymphoma.",
    hist: "Variable pleomorphic or monomorphic infiltrate with destructive growth; morphology and phenotype lack defining pattern of another entity.",
    ihc: "Mature T-cell markers with variable CD4/CD8; cytotoxic markers variable; assess CD56, CD103, and EBER to exclude defined entities.",
    diff: "EATL, MEITL, indolent T-cell lymphoma, extranodal NK/T-cell lymphoma, and systemic PTCL involving bowel.",
    molecular:
      "Clonal TCR supports T-cell lineage; no defining molecular alteration.",
  },
  {
    name: "Hepatosplenic T-Cell Lymphoma",
    group: "Systemic cytotoxic T-cell lymphoma",
    profile:
      "Young adults, male predominance; hepatosplenomegaly, cytopenias, no or minimal lymphadenopathy; liver, spleen, marrow.",
    criteria:
      "Sinusoidal infiltrate in liver/spleen/marrow by clonal γδ or less often αβ T cells, typically with isochromosome 7q and/or trisomy 8.",
    hist: "Sinusoidal infiltration of red pulp, hepatic sinusoids and marrow; medium-sized cells with scant cytoplasm and inconspicuous nucleoli.",
    ihc: "CD2+, surface CD3+, CD7+, CD56 often+, TIA1+; usually CD4−/CD8−, CD5−, CD57−; βF1− in γδ cases.",
    diff: "T-LGLL: mature granular cells and indolent course. γδ T-cell lymphoma of skin: primary cutaneous disease. T-PLL: marked blood lymphocytosis and TCL1.",
    molecular: "i(7q), trisomy 8; SETD2 mutations common; clonal TCRγδ.",
  },
  {
    name: "ALK-Positive Anaplastic Large Cell Lymphoma",
    group: "Systemic CD30-positive T-cell lymphoma",
    profile:
      "Children and young adults, male predominance; lymph nodes, soft tissue, bone, skin, lung; systemic symptoms.",
    criteria:
      "Large-cell lymphoma with hallmark cells, strong uniform CD30 and ALK expression; demonstrate ALK rearrangement.",
    hist: "Sinusoidal, cohesive or diffuse sheets of large pleomorphic cells; hallmark cells with horseshoe/kidney-shaped nuclei and perinuclear eosinophilic Golgi region.",
    ihc: "Strong membranous/Golgi CD30; ALK+ (pattern reflects fusion partner); EMA often+; T-cell markers frequently lost; cytotoxic markers variable.",
    diff: "ALK-negative ALCL: ALK− but same CD30 pattern. DLBCL/CHL: B-cell markers or weak PAX5/CD15 pattern. ALK+ large B-cell lymphoma: plasma-cell phenotype and ALK expression with B lineage.",
    molecular:
      "ALK rearrangement, most commonly NPM1::ALK; other ALK fusion partners occur.",
  },
  {
    name: "ALK-Negative Anaplastic Large Cell Lymphoma",
    group: "Systemic CD30-positive T-cell lymphoma",
    profile:
      "Adults, median ~54 years; slight male predominance; nodes and extranodal sites; often advanced-stage disease and B symptoms.",
    criteria:
      "Large pleomorphic hallmark-cell lymphoma with uniform strong CD30; ALK protein and rearrangement absent; EBV negative.",
    hist: "Diffuse cohesive infiltrate of large pleomorphic cells, hallmark and wreath-like cells; DUSP22-rearranged cases may show doughnut cells and sheet-like growth.",
    ihc: "Strong uniform membranous/Golgi CD30; ALK−; T-cell antigens often lost; clusterin and MUM1 commonly+; cytotoxic markers variable; EBV−.",
    diff: "ALK+ ALCL: ALK expression/rearrangement. Primary cutaneous ALCL: skin-limited. CHL: CD15+, weak PAX5+, CD45−. PTCL-NOS: CD30 less uniformly strong.",
    molecular:
      "DUSP22 rearrangement (20–30%), TP63 rearrangement (~5%), JAK1/STAT3 alterations.",
  },
  {
    name: "Nodal T Follicular Helper Cell Lymphoma, Angioimmunoblastic Type",
    group: "Nodal TFH-cell lymphoma",
    profile:
      "Middle-aged/older adults; slight male predominance; generalized lymphadenopathy, B symptoms, hepatosplenomegaly, rash and immune dysregulation.",
    criteria:
      "Nodal lymphoma with TFH phenotype, polymorphous infiltrate, arborizing high endothelial venules and expanded FDC meshworks.",
    hist: "Polymorphous background with atypical clear-cell T cells, prominent arborizing HEVs and expanded CD21/CD23+ FDC networks; residual follicles often regressed.",
    ihc: "CD4+, at least 2 (preferably 3) TFH markers among PD1, ICOS, CXCL13, CD10, BCL6; often strong PD1/ICOS; CD7 loss common; EBV+ B immunoblasts may be numerous.",
    diff: "nTFHL follicular type: follicular growth pattern. nTFHL-NOS: lacks classic vascular/FDC pattern. PTCL-NOS: insufficient TFH phenotype. Reactive hyperplasia: no clonal atypical TFH population.",
    molecular:
      "RHOA G17V, TET2, DNMT3A, IDH2 R172; TET2/DNMT3A may be shared with clonal hematopoiesis.",
  },
  {
    name: "Nodal T Follicular Helper Cell Lymphoma, Follicular Type",
    group: "Nodal TFH-cell lymphoma",
    profile:
      "Adults; nodal disease, sometimes localized; less well characterized than angioimmunoblastic type.",
    criteria:
      "Nodal mature CD4+ T-cell lymphoma with TFH phenotype and follicular/nodular growth pattern.",
    hist: "Neoplastic TFH cells expand or colonize follicles; follicular dendritic cell meshworks are expanded; classic AITL-type arborizing vessels may be less conspicuous.",
    ihc: "CD4+, at least 2 TFH markers (PD1, ICOS, CXCL13, CD10, BCL6); CD10/BCL6 often highlight follicular localization; CD21/CD23 outline FDC networks.",
    diff: "nTFHL angioimmunoblastic type: polymorphous background, HEVs and extrafollicular FDC expansion. nTFHL-NOS: no follicular architecture. Follicular lymphoma: clonal B cells.",
    molecular:
      "RHOA, TET2, DNMT3A and other epigenetic alterations overlap with other nTFHLs.",
  },
  {
    name: "Nodal T Follicular Helper Cell Lymphoma, NOS",
    group: "Nodal TFH-cell lymphoma, NOS",
    profile:
      "Adults; nodal presentation, variable systemic symptoms; diagnosis after excluding AI and follicular types.",
    criteria:
      "Nodal CD4+ mature T-cell lymphoma expressing at least 2 TFH markers, without defining AI or follicular architecture.",
    hist: "Variable nodal effacement by atypical small/medium clear T cells; lacks the characteristic prominent HEVs/FDC expansion of AI type and follicular pattern of follicular type.",
    ihc: "CD4+, at least 2 TFH markers; PD1 and ICOS are common but less specific; assess broader panel and distribution.",
    diff: "nTFHL-AI and follicular type: defining architecture. PTCL-NOS: lacks convincing TFH phenotype. Reactive TFH expansion: preserved architecture and no convincing atypical clone.",
    molecular:
      "TET2/DNMT3A/RHOA alterations may support classification in context but are not individually diagnostic.",
  },
  {
    name: "Peripheral T-Cell Lymphoma, NOS",
    group: "Mature T-cell lymphoma, diagnosis of exclusion",
    profile:
      "Adults, usually older; generalized lymphadenopathy, extranodal disease and B symptoms.",
    criteria:
      "Mature clonal T-cell lymphoma that does not meet criteria for a defined T/NK entity; exclude TFH lymphoma, ALCL, EBV-associated and site-specific types.",
    hist: "Architectural effacement by polymorphous infiltrate of atypical small-to-large T cells; clear-cell, epithelioid, or inflammatory patterns may occur.",
    ihc: "Mature T-cell phenotype; CD4 more common than CD8; loss of CD5/CD7 frequent; CD30 variable; exclude ALK, TFH markers and EBER-defined entities.",
    diff: "nTFHL: TFH phenotype. ALCL: uniform strong CD30 and hallmark cells. ATLL: HTLV-1. EBV-positive nodal T/NK lymphoma: EBER+ tumor cells.",
    molecular:
      "Clonal TCR rearrangement; recurrent epigenetic and TCR/JAK-STAT pathway mutations, but no defining alteration.",
  },
  {
    name: "EBV-Positive Nodal T- and NK-Cell Lymphoma",
    group: "EBV-associated nodal T/NK-cell lymphoma",
    profile:
      "Adults, often older; generalized lymphadenopathy, systemic symptoms; usually no nasal primary.",
    criteria:
      "Nodal lymphoma with EBV-positive neoplastic T or NK cells; identify lineage and exclude extranodal NK/T-cell lymphoma and EBV-positive B-cell lymphoma.",
    hist: "Nodal effacement by polymorphous or diffuse infiltrate with atypical lymphoid cells; angiocentricity/necrosis may be variable; EBER labels tumor cells.",
    ihc: "EBER strongly positive in neoplastic cells; CD3 and TCR for T lineage; surface CD3−/cytoplasmic CD3ε+ and CD56 often+ for NK lineage; cytotoxic markers+.",
    diff: "Extranodal NK/T lymphoma: extranodal destructive nasal/other site and angioinvasion. EBV+ B-cell lymphoma: PAX5/CD20 lineage. PTCL-NOS: tumor cells EBER− or only background B cells positive.",
    molecular:
      "Clonal EBV; TCR rearrangement in T-cell cases; no single universal genetic lesion.",
  },
  {
    name: "Extranodal NK/T-Cell Lymphoma",
    group: "EBV-associated cytotoxic NK/T-cell lymphoma",
    profile:
      "Adults, more common in East Asia and Latin America; nasal cavity/upper aerodigestive tract, skin, GI tract and other extranodal sites; destructive mass.",
    criteria:
      "EBV-associated extranodal cytotoxic lymphoma with angiocentric/angiodestructive growth and tissue necrosis; demonstrate EBER in tumor cells.",
    hist: "Angiocentric and angiodestructive infiltrate with coagulative necrosis; atypical cells variable in size and may be obscured by inflammation.",
    ihc: "CD2+, cytoplasmic CD3ε+, surface CD3− in NK cases, CD56+, cytotoxic markers+; EBER+; T-cell cases may show surface CD3/TCR.",
    diff: "Aggressive NK-cell leukemia: systemic leukemic presentation. EBV+ nodal T/NK lymphoma: primarily nodal. EBV-positive B-cell lymphoma: B-cell markers. Infection: no clonal EBER+ tumor population.",
    molecular:
      "Clonal EBV; JAK/STAT, DDX3X, TP53 and epigenetic pathway alterations.",
  },
  {
    name: "Severe Mosquito Bite Allergy",
    group: "EBV-associated NK-cell lymphoproliferative disorder",
    profile:
      "Children/adolescents, particularly in East Asia; exaggerated local reactions to mosquito bites with fever, ulceration, systemic symptoms.",
    criteria:
      "Recurrent severe mosquito-bite reactions with EBV-infected NK-cell proliferation; evaluate for systemic CAEBV and lymphoma.",
    hist: "Dense infiltrate of atypical lymphocytes at bite sites, often with necrosis and angiocentricity; systemic organs may be involved.",
    ihc: "EBER+ NK cells; CD56+, cytoplasmic CD3ε+, surface CD3−; cytotoxic markers+.",
    diff: "Hydroa vacciniforme LPD: photosensitive vesiculopapules on sun-exposed skin. Extranodal NK/T lymphoma: destructive mass and persistent aggressive tumor. Reactive bite: no EBV+ clonal NK population.",
    molecular:
      "Clonal/oligoclonal EBV; germline susceptibility may contribute.",
  },
  {
    name: "Hydroa Vacciniforme Lymphoproliferative Disorder",
    group: "EBV-associated cutaneous T/NK-cell lymphoproliferative disorder",
    profile:
      "Children, often in Latin America/Asia; recurrent vesicles and crusted scars on sun-exposed skin, sometimes systemic disease.",
    criteria:
      "Photosensitivity-associated recurrent cutaneous lesions with EBV-positive cytotoxic T/NK-cell infiltrate; distinguish classic skin-limited from systemic disease.",
    hist: "Vesiculonecrotic epidermal lesions with atypical lymphocytes, interface change, angiocentricity and dermal infiltrates; scarring may occur.",
    ihc: "EBER+ atypical lymphocytes; CD8+ cytotoxic T cells common, or NK phenotype; CD56 variable; cytotoxic markers+.",
    diff: "Severe mosquito bite allergy: lesions at bite sites, not UV-exposed distribution. Extranodal NK/T lymphoma: destructive mass. Polymorphic reactive hydroa vacciniforme: lacks substantial EBV+ atypical clonal population.",
    molecular:
      "Clonal EBV; TCR rearrangement in T-cell cases; assess blood EBV DNA and systemic involvement.",
  },
  {
    name: "Systemic Chronic Active EBV Disease",
    group: "Systemic EBV-positive T/NK-cell lymphoproliferative disease",
    profile:
      "Children/adolescents or adults; persistent/recurrent mononucleosis-like illness, fever, hepatosplenomegaly, hepatitis, cytopenias, vasculitis and organ dysfunction.",
    criteria:
      "Persistent systemic symptoms with elevated EBV DNA and EBV-infected T or NK cells; establish infected lineage and exclude overt lymphoma.",
    hist: "Variable polymorphic infiltrates in liver, spleen, nodes, marrow and other organs; may progress to destructive lymphoma.",
    ihc: "EBER+ T or NK cells; lineage defined by surface CD3/TCR versus CD56/cytoplasmic CD3ε; cytotoxic markers often positive.",
    diff: "Systemic EBV+ T-cell lymphoma of childhood: overt destructive malignant disease. EBV+ nodal T/NK lymphoma: nodal tumor. Aggressive NK leukemia: acute leukemic presentation.",
    molecular:
      "High EBV DNA burden; clonal/oligoclonal EBV-infected T/NK populations; somatic mutations variable.",
  },
  {
    name: "Systemic EBV-Positive T-Cell Lymphoma of Childhood",
    group: "Aggressive EBV-associated systemic T-cell lymphoma",
    profile:
      "Children/adolescents, often after primary EBV infection; fulminant fever, hepatosplenomegaly, cytopenias, liver failure and HLH.",
    criteria:
      "Systemic clonal EBV-positive T-cell proliferation with destructive organ involvement and aggressive clinical course.",
    hist: "Diffuse infiltrates of atypical small-to-medium T cells in liver, spleen, marrow and nodes; hemophagocytosis and necrosis may be prominent.",
    ihc: "EBER+ neoplastic T cells; usually CD3+, often CD8+, cytotoxic markers+; CD56 variable; NK lineage must be excluded.",
    diff: "Systemic CAEBV: persistent inflammatory disease without overt destructive lymphoma. Aggressive NK-cell leukemia: NK phenotype. EBV+ nodal T/NK lymphoma: nodal-predominant adult disease.",
    molecular:
      "Clonal EBV; TCR rearrangement supports T-cell lineage; genomic abnormalities variable.",
  },
];
const lineageRows = [
  {
    lineage: "B-cell",
    morphology:
      "Small mature lymphocytes, centrocytes/centroblasts, immunoblasts, plasmablasts or plasma cells depending on entity; assess architecture, cytologic spectrum and plasmacytic differentiation.",
    markers:
      "CD20, PAX5, CD79a, CD19; OCT2/BOB1; surface/cytoplasmic immunoglobulin with light-chain restriction. Plasma cell differentiation: CD38, CD138, MUM1.",
    caveat:
      "Some aggressive B-cell neoplasms lose CD20/PAX5; plasmablastic neoplasms may be CD20− and require plasma-cell markers and EBER/HHV8 context.",
  },
  {
    lineage: "T-cell",
    morphology:
      "Variable small-to-large atypical lymphocytes; assess architectural pattern, epidermotropism, angioinvasion, cytotoxicity, TFH-like clear cells and background inflammatory cells.",
    markers:
      "Surface/cytoplasmic CD3, CD2, CD5, CD7; CD4/CD8; TCRβF1 or TCRγδ; TIA1, granzyme B, perforin; subset markers such as PD1, ICOS, CXCL13, BCL6.",
    caveat:
      "Loss of one or more pan-T antigens is common. CD3ε alone may be cytoplasmic in NK neoplasms; establish surface CD3/TCR and TCR gene rearrangement when needed.",
  },
  {
    lineage: "NK-cell",
    morphology:
      "Often cytotoxic medium-sized cells; assess sinusoidal, angiocentric/angiodestructive or mucosal infiltrates, necrosis and EBV association.",
    markers:
      "Surface CD3−, cytoplasmic CD3ε+, CD2+, CD56 often+, CD16 variable, cytotoxic proteins+; EBER in EBV-associated entities; KIR restriction may support clonality.",
    caveat:
      "NK cells lack rearranged TCR genes. CD56 is not lineage-specific; integrate CD3 localization, TCR phenotype, EBER and clinical distribution.",
  },
];
const alclRows = [
  {
    step: "1. Recognize the morphology",
    finding:
      "Large pleomorphic cells, hallmark cells with horseshoe/kidney-shaped nuclei, cohesive sheets or sinusoidal growth.",
    interpretation:
      "A compatible large-cell anaplastic pattern raises ALCL; morphology alone is insufficient.",
  },
  {
    step: "2. Confirm CD30 pattern",
    finding:
      "Strong, uniform membranous and Golgi staining in essentially all tumor cells.",
    interpretation:
      "Uniform strong CD30 is central; patchy CD30 favors other PTCLs or reactive activation.",
  },
  {
    step: "3. Determine ALK status",
    finding:
      "ALK IHC positive versus negative; confirm rearrangement if equivocal.",
    interpretation:
      "ALK-positive ALCL is a distinct entity; ALK-negative ALCL requires exclusion of systemic mimics.",
  },
  {
    step: "4. Establish lineage and exclude mimics",
    finding:
      "T-cell markers may be lost; assess EMA, clusterin, MUM1, cytotoxic markers, PAX5, CD15, EBER and myeloid/germ-cell markers as indicated.",
    interpretation:
      "Null phenotype does not exclude ALCL, but B-cell, Hodgkin, myeloid or germ-cell differentiation must be excluded.",
  },
  {
    step: "5. Integrate clinical distribution",
    finding:
      "Systemic nodal/extranodal disease versus skin-limited disease or breast implant-associated effusion/capsule.",
    interpretation:
      "Clinical staging separates systemic ALCL from primary cutaneous ALCL and breast implant-associated ALCL.",
  },
];
const tfhRows = [
  {
    entity: "Angioimmunoblastic type",
    architecture:
      "Polymorphous infiltrate; arborizing HEVs; expanded extrafollicular FDC meshworks; regressed follicles.",
    phenotype:
      "CD4+ atypical TFH cells; strong PD1/ICOS; ≥2 TFH markers, ideally ≥3; CD21/CD23 highlight FDC expansion.",
    clue: "Systemic immune dysregulation, EBV+ B immunoblasts, hypergammaglobulinemia, rash and generalized nodes.",
  },
  {
    entity: "Follicular type",
    architecture:
      "Neoplastic TFH cells expand/colonize follicles; follicular or nodular architecture with FDC meshworks.",
    phenotype:
      "CD4+ and ≥2 TFH markers; CD10/BCL6 often highlight follicular localization; assess PD1/ICOS/CXCL13.",
    clue: "Follicular growth pattern without the characteristic diffuse polymorphous/HEV-rich pattern of angioimmunoblastic type.",
  },
  {
    entity: "NOS",
    architecture:
      "Variable nodal effacement; neither diagnostic angioimmunoblastic architecture nor follicular pattern.",
    phenotype:
      "CD4+ with ≥2 TFH markers; PD1 and ICOS alone are less specific and require careful interpretation.",
    clue: "Diagnosis of exclusion after evaluating architecture, full TFH panel, clonality and molecular context.",
  },
];
const cutaneousRows = [
  {
    entity: "Mycosis fungoides",
    pattern:
      "Patch/plaque; epidermotropism disproportionate to spongiosis; basal alignment/Pautrier microabscesses.",
    phenotype: "Usually CD3+ CD4+; loss of CD7/CD5; CD8 variant possible.",
    discriminator:
      "Chronic patch/plaque course; assess blood involvement before classifying Sézary syndrome.",
  },
  {
    entity: "Sézary syndrome",
    pattern:
      "Erythroderma with cerebriform circulating cells; skin epidermotropism may resemble MF.",
    phenotype:
      "CD4+ with loss of CD7 and/or CD26; aberrant blood T-cell population and matching TCR clone.",
    discriminator:
      "Blood tumor burden and clonality are essential; not simply erythrodermic MF.",
  },
  {
    entity: "CD30-positive LPD: LyP",
    pattern:
      "Recurrent self-healing papules; variable type A–E histology with atypical CD30+ cells.",
    phenotype:
      "Large atypical cells strongly CD30+; T-cell markers variable; ALK usually negative.",
    discriminator:
      "Spontaneous regression and recurrent crops distinguish from persistent primary cutaneous ALCL.",
  },
  {
    entity: "Primary cutaneous ALCL",
    pattern:
      "Persistent solitary/localized ulcerated tumor; cohesive dermal sheets of large hallmark cells.",
    phenotype:
      "Strong CD30 in >75% tumor cells; ALK−; T-cell markers often reduced.",
    discriminator:
      "Skin-limited after staging; exclude systemic ALCL and LyP clinically.",
  },
  {
    entity: "CD4+ small/medium T-cell LPD",
    pattern:
      "Solitary dermal nodule; dense nodular infiltrate, epidermis usually spared.",
    phenotype:
      "CD3+ CD4+; PD1/ICOS and other TFH markers variable; low proliferation.",
    discriminator:
      "Localized indolent behavior; exclude nodal TFH lymphoma and systemic disease.",
  },
  {
    entity: "Acral CD8+ T-cell LPD",
    pattern:
      "Solitary acral papule/nodule; monomorphic dermal infiltrate, epidermis spared.",
    phenotype: "CD3+ CD8+ TIA1+; low Ki-67; CD30−.",
    discriminator:
      "Indolent localized lesion versus epidermotropic, highly proliferative aggressive CD8+ lymphoma.",
  },
  {
    entity: "Subcutaneous panniculitis-like T-cell lymphoma",
    pattern:
      "Lobular panniculitis with atypical lymphocytes rimming adipocytes.",
    phenotype: "CD3+ CD8+ βF1+ cytotoxic; CD56−; EBER−.",
    discriminator:
      "αβ phenotype and subcutaneous restriction distinguish from γδ lymphoma and lupus panniculitis.",
  },
  {
    entity: "Primary cutaneous γδ T-cell lymphoma",
    pattern:
      "Epidermal, dermal and/or panniculitic infiltrates; angioinvasion/necrosis may occur.",
    phenotype: "γδ TCR+, βF1−, cytotoxic; CD4− and CD8 variable.",
    discriminator:
      "Often broader skin compartment involvement and more aggressive behavior than αβ panniculitis-like lymphoma.",
  },
  {
    entity: "CD8+ aggressive epidermotropic cytotoxic lymphoma",
    pattern:
      "Marked pagetoid epidermotropism, keratinocyte necrosis, ulceration and adnexal involvement.",
    phenotype: "CD3+ CD8+ βF1+ cytotoxic; high Ki-67.",
    discriminator:
      "Rapid destructive course distinguishes from MF and indolent acral CD8+ LPD.",
  },
  {
    entity: "Primary cutaneous PTCL, NOS",
    pattern:
      "Destructive pleomorphic dermal/subcutaneous infiltrate not classifiable as a defined entity.",
    phenotype:
      "Mature T-cell phenotype, variable CD4/CD8, antigen loss and variable CD30.",
    discriminator:
      "Use only after excluding MF, CD30+ LPD, γδ, aggressive CD8+ and systemic lymphomas.",
  },
];
type Fig = { n: number; file: string; caption: string; credit: string };
type Extra = { id: string; short: string; glance: string; extra: string[]; figs: Fig[] };
const IMG_BASE = "/images/t-nk-lymphomas/";
const extras: Record<string, Extra> = {
 "T-Cell Prolymphocytic Leukemia": {
  "id": "tpll",
  "short": "T-PLL",
  "glance": "Aggressive leukemia of older adults with TCL1A/MTCP1 rearrangement; prolymphocytes with blebs.",
  "extra": [
   "WHO5: about 2% of mature lymphoid leukemias in adults >30 years; median age 65 (range 30–94); M:F 1.33:1.",
   "WHO5: clonal TRB/TRG rearrangements plus TCL1 family (TCL1A, MTCP1) rearrangements with TRA/TRD loci in all cases.",
   "WHO5: usually aggressive, but 20–30% have initially stable disease that almost always becomes active within 1–2 years; median overall survival about 21 months.",
   "(lecture) Hsi: in lymph node, suspect T-PLL when there is a monotonous infiltrate of T cells; TCL1 is expressed in about 77% of cases (Herling et al, Blood 2008); always check the peripheral blood."
  ],
  "figs": [
   {
    "n": 1,
    "file": "tp1.jpg",
    "caption": "T-cell prolymphocytic leukemia involving a lymph node (lecture case): low-power H&E and high-power H&E with inset.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slides 61, 62. Original image source not stated on the slide."
   },
   {
    "n": 2,
    "file": "tp2.jpg",
    "caption": "Same case: CD3, CD8, CD20, and CD4 immunostains.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 63. Original image source not stated on the slide."
   },
   {
    "n": 3,
    "file": "tp3.jpg",
    "caption": "Same case: TCL1 immunostain.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 64. Original image source not stated on the slide."
   }
  ]
 },
 "T-Cell Large Granular Lymphocytic Leukemia": {
  "id": "tlgl",
  "short": "T-LGLL",
  "glance": "Indolent clonal CD8+ cytotoxic expansion with cytopenias; STAT3/STAT5B mutations.",
  "extra": [
   "WHO5: <5% of lymphoproliferative disorders (5–6% in Asia); incidence 0.02 per 100,000 person-years; median age 60.",
   "WHO5 essential criteria: increased circulating cytotoxic T cells (often ≥2 × 10⁹/L but may be lower); aberrant phenotype (usually CD8+, down-regulated CD5 and/or CD7, or abnormal CD16/NK receptors); T-cell clonality. Three essential criteria, or two plus one desirable, are sufficient.",
   "WHO5 desirable: intrasinusoidal cytotoxic infiltrate in marrow; STAT3 or STAT5B mutation.",
   "WHO5 prognosis: generally good; most need treatment for cytopenias (methotrexate, cyclophosphamide, or ciclosporin). Neutropenia, transfusion-dependent anemia, and STAT3 mutation are adverse."
  ],
  "figs": []
 },
 "NK-Cell Large Granular Lymphocytic Leukemia": {
  "id": "nklgl",
  "short": "NK-LGLL",
  "glance": "Persistent NK expansion (sCD3−, CD16+) with restricted KIR; no TR clone; STAT3 and TET2 mutations.",
  "extra": [
   "WHO5: median age 60; no sex predilection; unlike aggressive NK-cell leukemia, no racial, geographic, or genetic predisposition.",
   "WHO5 essential criteria: circulating NK cells typically >2 × 10⁹/L for >6 months; uniform sCD3−/CD16+ NK population by flow cytometry; restricted KIR expression (dominant KIR or lack of KIRs). If criteria 2 and 3 are met, persistence need not be documented.",
   "WHO5: STAT3 mutations in about 30% and TET2 in 25–30%; no clonal T-cell population.",
   "WHO5 prognosis: indolent in over half and may regress spontaneously; treatment is driven by cytopenias, as in T-LGLL."
  ],
  "figs": []
 },
 "Adult T-Cell Leukemia/Lymphoma": {
  "id": "atll",
  "short": "ATLL",
  "glance": "HTLV-1-driven CD4+/CD25+ neoplasm with flower cells; clinical subtype determines outcome.",
  "extra": [
   "WHO5: endemic in southwestern Japan, the Caribbean, intertropical Africa, the Middle East, South America, and Papua New Guinea. HTLV-1 spreads by breastfeeding, sexual intercourse, and blood transfusion.",
   "WHO5: median age varies (Jamaica 43, USA 47, Latin America 57; Japan 68 now, 10 years older than in the 1980s).",
   "WHO5 essential criteria: mature T-cell neoplasm with proven HTLV-1 carriership. Desirable: convoluted, lobulated nuclei; monoclonal HTLV-1 integration.",
   "WHO5 prognosis: stage matters, but outcome correlates most closely with clinical subtype (acute, lymphomatous, chronic, smoldering)."
  ],
  "figs": []
 },
 "Sézary Syndrome": {
  "id": "ss",
  "short": "SS",
  "glance": "Erythroderma with a clonal circulating CD4+ T-cell population, CD7/CD26 loss.",
  "extra": [
   "WHO5: incidence 0.36 per 100,000 person-years; 2–3% of cutaneous T-cell lymphomas; typically >60 years; male predominance.",
   "WHO5 essential criteria: erythroderma >80% of body surface; blood involvement by a clonal neoplastic T-cell population; plus one of: Sézary cell count ≥1000/μL, CD4:CD8 ratio >10, or CD4+/CD7− ≥40% or CD4+/CD26− ≥30%.",
   "WHO5 prognosis: aggressive; median survival 32 months and 5-year overall survival 10–30% depending on stage; most die of opportunistic infection."
  ],
  "figs": []
 },
 "Aggressive NK-Cell Leukemia": {
  "id": "ankl",
  "short": "ANKL",
  "glance": "Fulminant EBV+ NK leukemia of young to middle-aged adults, mostly Asian.",
  "extra": [
   "WHO5: more prevalent in Asian populations; median age 40; no sex predilection.",
   "WHO5 essential criteria: fever and constitutional symptoms with leukemic blood picture; systemic multiorgan involvement by NK-cell phenotype cells; no TCR protein expression and/or no clonal TR rearrangement. Desirable: EBER (about 90%), hemophagocytic lymphohistiocytosis.",
   "WHO5: TR genes are in germline configuration, supporting NK lineage.",
   "WHO5 prognosis: fulminant, median survival in months; poor chemotherapy response, though L-asparaginase regimens can work in some; allogeneic transplant in responders may help."
  ],
  "figs": []
 },
 "Primary Cutaneous CD4-Positive Small/Medium T-Cell Lymphoproliferative Disorder": {
  "id": "pccd4",
  "short": "PC CD4+ LPD",
  "glance": "Solitary head/neck nodule with small/medium CD4+ TFH-phenotype cells and B cells; excellent prognosis.",
  "extra": [
   "WHO5: 6–7.5% of primary cutaneous lymphomas, the second most common cutaneous T-cell LPD after mycosis fungoides.",
   "WHO5 essential criteria: asymptomatic solitary skin lesion; nodular/diffuse or band-like pattern; predominance of CD4+ small/medium pleomorphic T cells admixed with B cells; TFH phenotype with strong PD1 (± ICOS, BCL6, CXCL13) but CD10 negative.",
   "WHO5: TR clonal in about 70% (no prognostic effect); a coexisting B-cell clone occurs in 26%.",
   "WHO5 prognosis: excellent with rare recurrence and no long-term risk of secondary lymphoma; spontaneous regression after biopsy in 32%; intralesional steroids, excision, or radiotherapy."
  ],
  "figs": []
 },
 "Primary Cutaneous Acral CD8-Positive T-Cell Lymphoproliferative Disorder": {
  "id": "pccd8",
  "short": "PC acral CD8+ LPD",
  "glance": "Solitary acral nodule of CD8+ cells with Golgi dot-like CD68; EBV-negative; indolent.",
  "extra": [
   "WHO5: <1% of primary cutaneous lymphomas; median age 56; M:F 2:1; no pediatric cases.",
   "WHO5 essential criteria: dense, predominantly dermal, non-epidermotropic infiltrate of atypical small/medium CD8+ cytotoxic T cells; typical solitary acral nodule; no extracutaneous disease at diagnosis.",
   "WHO5 desirable: characteristic Golgi dot-like CD68; clonal TR; no immunodeficiency; EBV always negative.",
   "WHO5 prognosis: excellent; no fatal outcomes reported; complete remission after excision or local radiotherapy is the rule, with occasional recurrence."
  ],
  "figs": []
 },
 "Mycosis Fungoides": {
  "id": "mf",
  "short": "MF",
  "glance": "Most common cutaneous T-cell lymphoma; patches/plaques with epidermotropic cerebriform T cells.",
  "extra": [
   "WHO5: more than 50% of cutaneous T-cell lymphomas; incidence 5.8 per million person-years; peak in the late fifties; 4–11% in children and adolescents; M:F 2:1.",
   "WHO5 essential criteria (early stage): persistent/progressive patches and plaques, especially in sun-protected areas; small/medium atypical T cells with hyperchromatic, cerebriform nuclei preferentially in the epidermis. Tumor stage requires concurrent or preceding characteristic patches/plaques.",
   "WHO5: clonality must be interpreted in context (clones occur in some elderly individuals and in chronic dermatoses; early MF can be falsely negative). Desirable: loss of pan-T antigens.",
   "WHO5 prognosis: TNMB stage is the key factor; limited disease has a survival similar to the general population; tumor stage and blood, node, or visceral involvement are adverse."
  ],
  "figs": [
   {
    "n": 4,
    "file": "mf1.jpg",
    "caption": "Lymph node involved by mycosis fungoides: H&E with high-power inset (as labeled on the slide).",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 60. Original image source not stated on the slide."
   }
  ]
 },
 "Lymphomatoid Papulosis": {
  "id": "lyp",
  "short": "LyP",
  "glance": "Recurrent self-healing papules with CD30+ atypical cells; excellent prognosis.",
  "extra": [
   "WHO5: incidence 1.2–1.9 per million person-years; M:F 2–3:1; median onset 35–45 years; children can be affected.",
   "WHO5 essential criteria: medium-sized atypical CD30+ T cells with variable inflammatory background; waxing and waning papulonodular lesions; spontaneous regression within weeks to months; exclusion of other lymphomas.",
   "WHO5: TR clones in 22–80% (most helpful in type A).",
   "WHO5 prognosis: excellent, but increased risk of secondary MF or primary cutaneous ALCL (before, during, or after LyP) and of some nonhematologic malignancies.",
   "(lecture) Hsi: DUSP22 is rearranged in about 3% of LyP, versus about 20% of primary cutaneous ALCL and 30% of ALK-negative systemic ALCL."
  ],
  "figs": []
 },
 "Primary Cutaneous Anaplastic Large Cell Lymphoma": {
  "id": "pcalcl",
  "short": "PC ALCL",
  "glance": "Skin-limited CD30+ (>75%) large-cell lymphoma; excellent 10-year survival.",
  "extra": [
   "WHO5: second most common cutaneous T-cell lymphoma; median age 60; M:F 2–3:1.",
   "WHO5 essential criteria: skin and/or mucosa only; anaplastic, pleomorphic, or immunoblastic cells; CD30 in >75% of tumor cells; no MF history (exclude MF with CD30+ transformation); no waxing/waning lesions (exclude LyP).",
   "WHO5 prognosis: favorable, 10-year disease-related survival about 90%; multifocal skin lesions or regional nodes do not change it; worse with extensive leg lesions or age >60."
  ],
  "figs": []
 },
 "Subcutaneous Panniculitis-Like T-Cell Lymphoma": {
  "id": "sptcl",
  "short": "SPTCL",
  "glance": "αβ CD8+ cytotoxic lymphoma rimming adipocytes; EBV-negative; HAVCR2 and HLH risk.",
  "extra": [
   "WHO5: about 1.5 per 10 million person-years in the USA, more common in Asia; M:F 1:2–3; median age about 35 with many pediatric and adolescent cases; autoimmune comorbidity in at least 25%.",
   "WHO5 essential criteria: lobular subcutaneous infiltrate of atypical lymphocytes rimming adipocytes; TCRαβ and CD8 expression; no TCRγδ; no EBV/EBER in atypical cells.",
   "WHO5 prognosis: good, responds to steroids, ciclosporin, or methotrexate (chemotherapy if these fail); 20–30%, especially with HAVCR2 germline mutations, develop life-threatening hemophagocytic syndrome."
  ],
  "figs": []
 },
 "Primary Cutaneous Gamma-Delta T-Cell Lymphoma": {
  "id": "pcgd",
  "short": "PC γδ TCL",
  "glance": "Clonal CD3+/TCRγδ+ cytotoxic skin lymphoma; aggressive.",
  "extra": [
   "WHO5: <1% of primary cutaneous lymphomas; incidence 0.05 per million person-years; median age 63; male predominance.",
   "WHO5 essential criteria: monoclonal CD3+/TCRγδ+ T-cell proliferation in skin or subcutis; exclusion of LyP and classic MF; EBV-negative. Desirable: CD4−/CD8− or CD4−/CD8+; a cytotoxic marker.",
   "WHO5 prognosis: generally aggressive, median survival <2 years; worse with panniculitic involvement, HLH, metastatic disease, or infection; poor chemotherapy response (allogeneic transplant may be the best option)."
  ],
  "figs": []
 },
 "Primary Cutaneous CD8-Positive Aggressive Epidermotropic Cytotoxic T-Cell Lymphoma": {
  "id": "pcaetl",
  "short": "PC CD8+ AECTCL",
  "glance": "Pagetoid/adnexotropic CD8+ αβ cytotoxic lymphoma with ulcerated plaques; median survival about 12 months.",
  "extra": [
   "WHO5: <1% of cutaneous T-cell lymphomas; adults; male predilection.",
   "WHO5 essential criteria: epidermotropic and adnexotropic diffuse infiltrate of pleomorphic cytotoxic TCRαβ+ T cells; ulcerated or erosive plaques and tumors without spontaneous resolution. Desirable: activating mutations or fusions of JAK2 pathway genes.",
   "WHO5 prognosis: aggressive, median survival 12 months, regardless of cell size or extent."
  ],
  "figs": []
 },
 "Primary Cutaneous Peripheral T-Cell Lymphoma, NOS": {
  "id": "pcptcl",
  "short": "PC PTCL-NOS",
  "glance": "Diagnosis of exclusion for skin-limited mature T-cell lymphoma; poor prognosis.",
  "extra": [
   "WHO5: exceedingly rare; mostly sixth decade; M:F 3:1.",
   "WHO5 essential criteria: diffuse or nodular dermal infiltrate of atypical T cells; no extracutaneous disease at diagnosis; does not meet criteria for any defined cutaneous T-cell lymphoma.",
   "WHO5 prognosis: poor, mean overall survival 27 months to 5.6 years; solitary lesions may fare better (radiotherapy rationale); B symptoms, multifocal lesions, and systemic involvement are unfavorable."
  ],
  "figs": []
 },
 "Indolent T-Cell Lymphoma of the Gastrointestinal Tract": {
  "id": "itcl",
  "short": "iTCL-GI",
  "glance": "Non-destructive small-cell T infiltrate of GI mucosa; Ki-67 <10%; chronic course.",
  "extra": [
   "WHO5: median age 51 (CD4+) and 45 (CD8+); M:F 1.5–2:1; rare in adolescents.",
   "WHO5 essential criteria: non-destructive, predominantly non-epitheliotropic infiltrate of small mature lymphocytes confined to GI mucosa ± submucosa; TCRαβ T lineage (CD4+, CD8+, double-positive, or double-negative); Ki-67 <10%.",
   "WHO5 prognosis: multifocal, relapsing or persistent; poor chemotherapy response but prolonged survival with conservative management; transformation or extra-GI spread can occur decades later."
  ],
  "figs": []
 },
 "Indolent NK-Cell Lymphoproliferative Disorder of the Gastrointestinal Tract": {
  "id": "inkl",
  "short": "iNK-LPD",
  "glance": "Superficial mucosal NK-cell proliferation, EBV-negative, lesions often regress spontaneously.",
  "extra": [
   "WHO5: rare; men and women in their third to eighth decades.",
   "WHO5 essential criteria: atypical small lymphoid cells with NK phenotype confined to the superficial GI mucosa (rarely lymph nodes); EBV-negative. Desirable: no clonal TR rearrangement.",
   "WHO5 prognosis: lesions usually regress in months, with persistent or recurrent lesions in some; no durable chemotherapy response is needed; progression has not been reported."
  ],
  "figs": []
 },
 "Enteropathy-Associated T-Cell Lymphoma": {
  "id": "eatl",
  "short": "EATL",
  "glance": "Pleomorphic intestinal T-cell lymphoma arising in celiac disease; very poor prognosis.",
  "extra": [
   "WHO5: about 3% of PTCLs and two thirds of primary intestinal T-cell lymphomas in Europe and the USA, extremely rare in Asia; median age 61. All patients have the genetic background of celiac disease.",
   "WHO5 essential criteria: bulk of disease in the GI tract; pleomorphic medium to large cells with variable inflammation (eosinophils, histiocytes); uninvolved mucosa shows celiac features (villous atrophy, crypt hyperplasia, intraepithelial lymphocytosis); T lineage, often CD4−/CD8−.",
   "WHO5 desirable: CD30 in large/anaplastic cases; JAK1 and/or STAT3 SH2 hotspot mutations help separate EATL from MEITL.",
   "WHO5 prognosis: median overall survival <10 months; de novo EATL does better than RCD2-related EATL; EPI outperforms IPI and PIT."
  ],
  "figs": []
 },
 "Monomorphic Epitheliotropic Intestinal T-Cell Lymphoma": {
  "id": "meitl",
  "short": "MEITL",
  "glance": "Monotonous epitheliotropic CD8+/CD56+ intestinal lymphoma without celiac disease.",
  "extra": [
   "WHO5: EATL and MEITL together are 2%, 6%, and 9% of PTCLs in Asia, North America, and Europe; MEITL outnumbers EATL in Asia, the reverse in Europe.",
   "WHO5 essential criteria: bulk in the GI tract; dense monotonous medium-sized cells, typically without necrosis or inflammation; epitheliotropism common; no celiac features in uninvolved mucosa; cytotoxic T-cell lineage.",
   "WHO5: EBER negative (EBV in 3 of 38 cases in one series is unresolved; consider ENKTL). Desirable: JAK3/STAT5 mutations and/or SETD2 inactivation.",
   "WHO5 prognosis: poor; median overall survival 7 months; perforation, local recurrence, and CHOP resistance."
  ],
  "figs": []
 },
 "Intestinal T-Cell Lymphoma, NOS": {
  "id": "itclnos",
  "short": "ITCL-NOS",
  "glance": "Exclusion diagnosis for intestinal T-cell lymphoma not fitting EATL, MEITL, or indolent entities.",
  "extra": [
   "WHO5: low frequency in the USA and Europe; 18–63% of intestinal T-cell lymphomas in Asia; median age 49.",
   "WHO5 essential criteria: bulk in GI tract; medium to large cells; proven T lineage; exclusion of defined primary GI T/NK entities.",
   "WHO5 prognosis: poor (median survival 35 months in one report; 5-year overall survival 23%); high stage and large-cell morphology are worse."
  ],
  "figs": []
 },
 "Hepatosplenic T-Cell Lymphoma": {
  "id": "hstcl",
  "short": "HSTCL",
  "glance": "Sinusoidal γδ (or αβ) T-cell lymphoma with isochromosome 7q; hepatosplenomegaly and cytopenias.",
  "extra": [
   "WHO5: 1.4–2% of PTCLs; early series median age in the fourth decade, but 51% were >60 in a recent study; γδ subtype shows male predominance.",
   "WHO5 essential criteria: sinusoidal involvement of liver, spleen, and marrow; small to intermediate cells without granules; cytotoxic T lineage. Desirable: CD4−, CD5−/+, CD8−/+, CD56+/−, isochromosome 7q, trisomy 8.",
   "WHO5: i(7q) in up to two thirds and trisomy 8 in about half; clonal TR rearrangement.",
   "WHO5 prognosis: poor, median survival <2 years; TCRαβ subtype may be worse; aggressive regimens and/or allogeneic transplant may improve outcome."
  ],
  "figs": []
 },
 "ALK-Positive Anaplastic Large Cell Lymphoma": {
  "id": "alkp",
  "short": "ALK+ ALCL",
  "glance": "Children and young adults; hallmark cells, uniform CD30 and ALK; favorable outcome.",
  "extra": [
   "WHO5: 10–15% of pediatric and adolescent NHL and about 3% of adult NHL; M:F 3:1; median age 30.",
   "WHO5 essential criteria: large pleomorphic cells with lobated nuclei and distinct nucleoli, including hallmark cells (other morphologies acceptable); uniform strong CD30 and ALK; EBV-negative. Desirable: T-cell and cytotoxic markers (often lost) and clonal TR.",
   "WHO5: most cases are diagnosed by ALK immunohistochemistry; genetic testing is optional (variant translocations).",
   "WHO5 prognosis: long-term survival about 80%; treatment failure about 30%; only 25% of patients who progress survive, even with aggressive salvage.",
   "(lecture) Hsi: ALK translocation partners and staining patterns — NPM1 (t(2;5)) gives cytoplasmic, nuclear, and nucleolar staining; other partners (TPM3, TFG, CLTC, ATIC, MSN) give cytoplasmic, granular, or membranous patterns.",
   "(lecture) Hsi: morphologic variants include small cell, neutrophil-rich, and sarcomatoid patterns; all should contain hallmark cells (eccentric horseshoe or kidney-shaped nuclei with a paranuclear eosinophilic region)."
  ],
  "figs": [
   {
    "n": 5,
    "file": "alk1.jpg",
    "caption": "ALCL, low-power H&E (lecture case).",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 12. Original image source not stated on the slide."
   },
   {
    "n": 6,
    "file": "alk2.jpg",
    "caption": "ALCL, H&E: large pleomorphic cells; the inset shows a hallmark cell.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 15. Original image source not stated on the slide."
   },
   {
    "n": 7,
    "file": "alk3.jpg",
    "caption": "ALCL, H&E with CD43, CD30, and EMA immunostains (as labeled on the slide).",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 17. Original image source not stated on the slide."
   },
   {
    "n": 8,
    "file": "alk4.jpg",
    "caption": "ALK immunostain (ALK1) in ALK-positive ALCL.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 18. Original image source not stated on the slide."
   },
   {
    "n": 9,
    "file": "alk5.jpg",
    "caption": "ALCL, small cell variant: H&E (two fields) and ALK-1 immunostain.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 20. Credit on the slide: Courtesy S.H. Kroft."
   },
   {
    "n": 10,
    "file": "alk6.jpg",
    "caption": "ALCL, neutrophil-rich pattern, H&E.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 21. Original image source not stated on the slide."
   },
   {
    "n": 11,
    "file": "alk7.jpg",
    "caption": "ALK-positive ALCL, sarcomatoid pattern: H&E, CD30, and ALK1.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 23. Original image source not stated on the slide."
   },
   {
    "n": 12,
    "file": "alk8.jpg",
    "caption": "ALK-positive ALCL with MSN-ALK: H&E and ALK1 immunostain with a membranous pattern.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 26. Original image source not stated on the slide."
   }
  ]
 },
 "ALK-Negative Anaplastic Large Cell Lymphoma": {
  "id": "alkn",
  "short": "ALK− ALCL",
  "glance": "ALK-negative, uniformly CD30+ ALCL of adults; test DUSP22 and TP63; better than PTCL-NOS.",
  "extra": [
   "WHO5: 5.5–15% of mature T-cell neoplasms; median age 54; M:F 1.6:1.",
   "WHO5 essential criteria: as in ALK+ ALCL but with no ALK protein or rearrangement; uniform strong CD30; EBV-negative.",
   "WHO5: clonal TR in about 80%; DUSP22 rearrangement 20–30%, TP63 about 5%, JAK1 and STAT3 mutations about 30%.",
   "WHO5 prognosis: 5-year overall survival about 50%, worse than ALK+ ALCL but better than PTCL-NOS; better with brentuximab vedotin plus chemotherapy.",
   "(lecture) Hsi: ALCL ALK− should be investigated for DUSP22 and TP63 rearrangements for prognostic information; TP63 rearrangements were found in 12.5% of ALK− ALCL (Vasmatzis et al, Blood 2012).",
   "(lecture) Hsi: CD15 can be expressed in PTCL and ALCL; in the lecture case of a 60-year-old man with an axillary node, CD30+, CD15+, clusterin+, with PAX5− and ALK1−, supported ALK− ALCL over classic Hodgkin lymphoma."
  ],
  "figs": [
   {
    "n": 13,
    "file": "akn1.jpg",
    "caption": "ALK-negative ALCL (lecture case; axillary lymph node of a 60-year-old man), H&E: large pleomorphic cells among small lymphocytes.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 100. Original image source not stated on the slide."
   },
   {
    "n": 14,
    "file": "akn2.jpg",
    "caption": "Same case: CD3, CD20, CD15, and CD30 immunostains.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 101. Original image source not stated on the slide."
   },
   {
    "n": 15,
    "file": "akn3.jpg",
    "caption": "Same case: CD30, PAX5, clusterin, and TIA1 immunostains.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 102. Original image source not stated on the slide."
   },
   {
    "n": 16,
    "file": "akn4.jpg",
    "caption": "Same case: ALK1 immunostain is negative.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 103. Original image source not stated on the slide."
   }
  ]
 },
 "Nodal T Follicular Helper Cell Lymphoma, Angioimmunoblastic Type": {
  "id": "aitl",
  "short": "nTFHL-AI",
  "glance": "Most common nodal PTCL; TFH phenotype, HEV proliferation, extrafollicular FDC expansion, EBV+ B cells; RHOA G17V.",
  "extra": [
   "WHO5: middle-aged and elderly patients; slight male predilection; the commonest type of node-based PTCL worldwide.",
   "WHO5 essential criteria: nodal disease; CD4+ (occasionally CD4−), CD8− atypical cells; extrafollicular FDC expansion and HEV hyperplasia (mild in tumor cell-rich cases).",
   "WHO5 desirable: at least two TFH markers including strong PD1; clonal TR and/or RHOA p.G17V or IDH2 p.R172; EBV+ B cells.",
   "WHO5: RHOA G17V in about 70%; EBV viral load in blood can track secondary EBV+ B-cell proliferations. Clones may be undetectable when tumor cell content is low.",
   "WHO5 prognosis: usually dismal (3-year overall survival about 50%) with occasional long-term survivors; male sex and TET2, DNMT3A, and IDH2 mutations are adverse; PIAI is more discriminative than IPI.",
   "(lecture) Hsi: Attygalle patterns — pattern 1 (20%) hyperplastic follicles present, pattern 2 (30%) regressed follicles, pattern 3 (50%) complete effacement; mixed and serially progressive patterns occur.",
   "(lecture) Hsi: median survival <2 years, though some cases remit spontaneously or respond to steroids; progression to EBV+ DLBCL may occur. Differential includes atypical hyperplasia with AITL-like features (needs CD21/CD23, CD3, CD5, CD10, EBER and gene rearrangement), PTCL-NOS lacking FDCs and TFH markers, and EBV+ DLBCL."
  ],
  "figs": [
   {
    "n": 17,
    "file": "ai1.jpg",
    "caption": "Angioimmunoblastic-type nodal TFH-cell lymphoma (AITL), H&E at low and high power with CD3, CD4, CD7, and CD20 immunostains.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 48. Original image source not stated on the slide."
   },
   {
    "n": 18,
    "file": "ai2.jpg",
    "caption": "AITL, high-power H&E with CD21 immunostain (inset).",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 49. Original image source not stated on the slide."
   },
   {
    "n": 19,
    "file": "ai3.jpg",
    "caption": "AITL case: CD3, CD20, CD10, CD21, PD1, and EBER.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 51. Original image source not stated on the slide."
   },
   {
    "n": 20,
    "file": "ai4.jpg",
    "caption": "AITL histologic pattern I/II (left) versus relapse pattern III (right): H&E, CD21, and CD10.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 46. Original figure: Attygalle A et al, Am J Surg Pathol 2007, as cited on the slide."
   }
  ]
 },
 "Nodal T Follicular Helper Cell Lymphoma, Follicular Type": {
  "id": "tfhf",
  "short": "nTFHL-F",
  "glance": "Follicle-colonizing TFH lymphoma resembling FL or PTGC; no extrafollicular FDC expansion; ITK::SYK.",
  "extra": [
   "WHO5: 1.8–2.6% of non-cutaneous PTCLs; median age 60–65; M:F 1.05:1.",
   "WHO5 essential criteria: nodal disease; follicular growth (FL-like or PTGC-like); no extrafollicular FDC expansion; CD4+, CD8− atypical T cells with at least two TFH markers including strong PD1. Desirable: no polymorphous infiltrate or HEV hyperplasia; clonal TR.",
   "WHO5 molecular: strategies as for nTFHL-AI, plus t(5;9)(q33;q22)/ITK::SYK where indicated.",
   "WHO5 prognosis: uncertain; 2-year overall survival 50–60% in two series.",
   "(lecture) Hsi: pattern 1 resembles follicular lymphoma and pattern 2 resembles PTGC with IgD+ mantle cells surrounding lymphoma nodules; EBER+ large B cells or RS-like cells in about 50%; ITK-SYK in about 20% of follicular-pattern cases. In the lecture case (65-year-old woman with mesenteric lymphadenopathy), neoplastic cells inside follicles expressed CD3, CD4, CD57, BCL6, and CD10."
  ],
  "figs": [
   {
    "n": 21,
    "file": "fo1.jpg",
    "caption": "Follicular T-cell lymphoma: H&E (D), IgD (E), and CD3 with CXCL13 inset (F).",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 76. Original figure: Huang et al, Am J Surg Pathol 2009, as cited on the slide."
   },
   {
    "n": 22,
    "file": "fo2.jpg",
    "caption": "Follicular T-cell lymphoma (lecture case; 65-year-old woman with mesenteric lymphadenopathy): H&E at 4x and high power inside a follicle.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 78. Original image source not stated on the slide."
   },
   {
    "n": 23,
    "file": "fo3.jpg",
    "caption": "Same case: CD20, CD3, CD4, CD57, BCL6, and CD10 immunostains.",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 79. Original image source not stated on the slide."
   }
  ]
 },
 "Nodal T Follicular Helper Cell Lymphoma, NOS": {
  "id": "tfhn",
  "short": "nTFHL-NOS",
  "glance": "Nodal CD4+ T-cell lymphoma with ≥2 TFH markers but without AI or follicular architecture.",
  "extra": [
   "WHO5: true incidence unknown; limited clinical data, with survival not clearly different from nTFHL-AI.",
   "WHO5 essential criteria: nodal disease; effaced architecture or T-zone involvement by atypical or aberrant CD4+, CD8− T cells with at least two TFH markers including strong PD1; no extrafollicular FDC hyperplasia, perifollicular distribution, or follicular growth.",
   "WHO5: RHOA G17V in up to 60% supports nTFHL over PTCL-NOS; clonal TR is desirable.",
   "(lecture) Hsi: 2016 WHO provisional entity (“PTCL with TFH phenotype”): CD4 plus at least 2, preferably 3, of PD1, CD10, BCL6, CXCL13, ICOS, SAP; diffuse growth without vascular or FDC proliferation or polymorphous background; shares TET2, DNMT3A, and RHOA mutations with AITL."
  ],
  "figs": []
 },
 "Peripheral T-Cell Lymphoma, NOS": {
  "id": "ptcl",
  "short": "PTCL-NOS",
  "glance": "Exclusion diagnosis of nodal/extranodal mature T-cell lymphoma; ≤1 TFH marker; EBER only in scattered B cells.",
  "extra": [
   "WHO5: as many as 35% of T-cell neoplasms (20% Asia, 28% France, 35% North America); adults; male predominance.",
   "WHO5 essential criteria: aberrant/clonal T-cell infiltrate; tumor cells negative for or expressing only one TFH marker; EBER only in scattered B cells; exclusion of other defined nodal and extranodal entities. Desirable: clonal TR; PTCL-TBX21 or PTCL-GATA3 designation.",
   "WHO5: RHOA G17V and IDH2 R172 are usually negative.",
   "WHO5 prognosis: aggressive with poor therapy response; 5-year overall and failure-free survival 32% and 20%; adverse factors include high IPI, GATA3 subtype, cytotoxic profile, many transformed cells, and CD30 in most cells.",
   "(lecture) Hsi: M:F 2:1; age 50–70; pan-T antigen loss in up to 80% of cases; about 75% CD4; CD30 in 30% (strong uniform in <5%); EBER in tumor cells 1% and background cells 15%.",
   "(lecture) Hsi: GATA3 is expressed in about 45% (>10% considered positive) and predicts poor outcome (Wang et al, Blood 2014); gene expression profiling reclassified 14% of PTCL-NOS as AITL (Iqbal et al, Blood 2014).",
   "(lecture) Hsi: differential includes drug effect, classic Hodgkin lymphoma, T/histiocyte-rich large B-cell lymphoma, AITL, ATLL, T-PLL, and myeloid sarcoma. Expert review matters: in one study 36% of referred nodal T-cell lymphoma patients were reclassified (Herrera et al, Cancer 2014)."
  ],
  "figs": [
   {
    "n": 24,
    "file": "pn1.jpg",
    "caption": "PTCL, NOS, low-power H&E (lecture case).",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 56. Original image source not stated on the slide."
   },
   {
    "n": 25,
    "file": "pn2.jpg",
    "caption": "PTCL, NOS, high-power H&E (lecture case).",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 57. Original image source not stated on the slide."
   },
   {
    "n": 26,
    "file": "pn3.jpg",
    "caption": "PTCL, NOS: CD3, CD7, CD20, and CD4 immunostains (lecture case).",
    "credit": "Eric D. Hsi, MD (Cleveland Clinic), \"The Nodal T-cell Non-Hodgkin Lymphomas\" (Las Vegas 2018 lecture), slide 58. Original image source not stated on the slide."
   }
  ]
 },
 "EBV-Positive Nodal T- and NK-Cell Lymphoma": {
  "id": "ebvnodal",
  "short": "EBV+ nodal T/NK",
  "glance": "Primarily nodal EBER+ cytotoxic T or NK lymphoma in older adults, mostly East Asia; poor outcome.",
  "extra": [
   "WHO5: rare; mostly eastern Asia; median age 61–64; M:F 1.5–3.8:1.",
   "WHO5 essential criteria: primarily nodal with a limited number of extranodal sites (no nasal involvement); cytotoxic T-cell or NK-cell lymphoma; EBER in the majority of neoplastic cells; exclusion of IDD-associated lymphoproliferative disease, ENKTL, systemic EBV+ LPD of childhood, and others.",
   "WHO5: monoclonal TR supports T lineage and is negative in NK lineage.",
   "WHO5 prognosis: median overall survival 2.5–8.0 months, worse than ENKTL (26–76) and PTCL-NOS (16–20)."
  ],
  "figs": []
 },
 "Extranodal NK/T-Cell Lymphoma": {
  "id": "enktl",
  "short": "ENKTL",
  "glance": "EBER+ angiocentric/angiodestructive NK or cytotoxic T-cell lymphoma, mostly nasal in East Asia and Latin America.",
  "extra": [
   "WHO5: predominantly eastern Asia and Indigenous peoples of Central and South America; median age 35–58; male predilection; HLA-DPB1, HLA-DRB1, and IL18RAP susceptibility.",
   "WHO5 essential criteria: extranodal infiltrate with variable morphology; NK or cytotoxic T-cell phenotype; EBER in the majority of tumor cells. Desirable: angiocentric growth and necrosis.",
   "WHO5 prognosis: early-stage 5-year overall survival >70% with non-anthracycline chemoradiotherapy; L-asparaginase regimens give about 80% response in advanced disease; PINK-E predicts risk; PD1/PD-L1 inhibitors are promising in relapsed disease."
  ],
  "figs": []
 },
 "Severe Mosquito Bite Allergy": {
  "id": "smba",
  "short": "SMBA",
  "glance": "Child with high fever and severe bite-site reactions; EBER+ NK (or T) cell infiltrate.",
  "extra": [
   "WHO5: extremely rare; East Asia, Mexico, and Central/South America; mostly before age 20 (mostly <10); no sex predilection.",
   "WHO5 essential criteria: high fever and severe skin reactions after mosquito bites; bite-site biopsy with NK (less often T) lymphoid infiltrate; EBER positivity. Desirable: high circulating EBV DNA; clonality is not required.",
   "WHO5 prognosis: protracted; risk of HLH, CAEBV, ANKL, and ENKTL; onset >9 years and BZLF1 expression predict poor outcome."
  ],
  "figs": []
 },
 "Hydroa Vacciniforme Lymphoproliferative Disorder": {
  "id": "hvlpd",
  "short": "HV-LPD",
  "glance": "Photo-exacerbated papulovesicular eruption with varioliform scars and EBER+ cytotoxic T/NK cells.",
  "extra": [
   "WHO5: children and adolescents from Asia and Indigenous populations of Latin America; median age 16 (range 4–60); M:F 2:1; rare in White populations.",
   "WHO5 essential criteria: papulovesicular eruption healing with varioliform scars; perivascular and periadnexal cytotoxic T/NK infiltrate; EBER positivity. Classic HV-LPD lacks persistent systemic manifestations; the systemic form has them.",
   "WHO5 prognosis: variable; classic disease often relapses and resolves by adolescence or adulthood, especially in White patients; onset >9 years and BZLF1 expression predict a poor course; clonality and EBV load do not correlate."
  ],
  "figs": []
 },
 "Systemic Chronic Active EBV Disease": {
  "id": "caebv",
  "short": "CAEBV",
  "glance": "Mononucleosis-like illness for >3 months with EBV-infected T or NK cells and high EBV DNA.",
  "extra": [
   "WHO5: mostly children and young adults in eastern Asia (also Central/South America); uncommon in adults; no sex predilection.",
   "WHO5 essential criteria: infectious mononucleosis-like symptoms for >3 months; increased blood EBV DNA or EBER+ cells in organs, with T- or NK-cell infection; exclusion of known immunodeficiency, malignancy, or autoimmune disorders.",
   "WHO5 prognosis: generally poor, though some are indolent; monomorphic and monoclonal proliferations do worse than polymorphic polyclonal ones; HLH and transformation cause death."
  ],
  "figs": []
 },
 "Systemic EBV-Positive T-Cell Lymphoma of Childhood": {
  "id": "sebvt",
  "short": "Systemic EBV+ T-cell (child)",
  "glance": "Fulminant EBV+ T-cell proliferation with multiorgan infiltration and HLH.",
  "extra": [
   "WHO5: mostly Asia, also Mexico, Central/South America, USA, and Europe; children and young adults; no sex predilection.",
   "WHO5 essential criteria: acute fever and systemic symptoms; multiorgan infiltration by atypical T cells; EBV positivity; no known immunodeficiency. Desirable: clonal TR, HLH, hepatosplenomegaly.",
   "WHO5 prognosis: fulminant, usually fatal within days to weeks; some respond to HLH-type protocols (etoposide, dexamethasone) or multiagent chemotherapy followed by allogeneic transplant."
  ],
  "figs": []
 }
};

function toPoints(value: string) {
  return value
    .split(/(?<=[.!?])\s+|;\s+/)
    .map((x) => x.trim())
    .filter(Boolean);
}
function PointList({ value }: { value: string }) {
  return (
    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">
      {toPoints(value).map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
export default function TAndNKCellLymphomasPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");
  const [expanded, setExpanded] = useState<string[]>([]);
  const groups = useMemo(
    () => ["All", ...Array.from(new Set(entities.map((e) => e.group)))],
    [],
  );
  const filtered = useMemo(
    () =>
      entities.filter(
        (e) =>
          (group === "All" || e.group === group) &&
          `${e.name} ${e.group} ${e.profile} ${e.criteria} ${e.hist} ${e.ihc} ${e.diff} ${e.molecular}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [query, group],
  );
  const toggle = (n: string) =>
    setExpanded((v) => (v.includes(n) ? v.filter((x) => x !== n) : [...v, n]));
  const allOpen =
    filtered.length > 0 && filtered.every((e) => expanded.includes(e.name));
  const jump = (name: string) => {
    setGroup("All");
    setQuery("");
    setExpanded((v) => (v.includes(name) ? v : [...v, name]));
    setTimeout(() => {
      document
        .getElementById("ent-" + extras[name].id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 text-slate-800">
      <header className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700">
          PathologyGPS · Hematopathology
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Mature T-Cell and NK-Cell Lymphomas
        </h1>
        <p className="mt-3 max-w-4xl text-slate-600">
          Integrated diagnostic reference for mature T-cell and NK-cell lymphoid
          proliferations. Diagnosis requires correlation of clinical
          distribution, tissue architecture, cytology, lineage, viral studies
          and molecular findings.
        </p>
      </header>
      <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold">At a Glance</h2>
        <p className="mt-1 text-sm text-slate-600">
          Select an entity to jump to its card. WHO 5th edition (WHO5) is the
          primary source; items tagged “(lecture)” are supplementary teaching
          points. 📷 = representative images with source credits.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {entities.map((e) => {
            const x = extras[e.name];
            return (
              <button
                key={e.name}
                onClick={() => jump(e.name)}
                className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sm font-medium text-sky-900 hover:bg-sky-100"
              >
                {x.short}
                {x.figs.length > 0 ? " 📷" : ""}
              </button>
            );
          })}
        </div>
        <ul className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
          {entities.map((e) => (
            <li
              key={e.name}
              className="min-w-0 rounded-lg bg-slate-50 p-3 text-sm leading-6"
            >
              <button
                onClick={() => jump(e.name)}
                className="text-left font-semibold text-sky-800 hover:underline"
              >
                {extras[e.name].short}
              </button>
              <span className="text-slate-700"> — {extras[e.name].glance}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="mb-8 rounded-xl border border-slate-200 p-5">
        <h2 className="text-xl font-semibold">
          Lineage Assignment: B Cells vs T Cells vs NK Cells
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Use a panel and the location of CD3 staining; no single antigen should
          be interpreted in isolation.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="p-3">Lineage</th>
                <th className="p-3">Histologic assessment</th>
                <th className="p-3">Core immunophenotype</th>
                <th className="p-3">Diagnostic caveat</th>
              </tr>
            </thead>
            <tbody>
              {lineageRows.map((r) => (
                <tr key={r.lineage} className="border-b align-top">
                  <th className="p-3 font-semibold">{r.lineage}</th>
                  <td className="p-3">{r.morphology}</td>
                  <td className="p-3">{r.markers}</td>
                  <td className="p-3">{r.caveat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mb-8 rounded-xl border border-slate-200 p-5">
        <h2 className="text-xl font-semibold">
          Anaplastic Large Cell Lymphoma: Diagnostic Workflow
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="p-3">Step</th>
                <th className="p-3">What to assess</th>
                <th className="p-3">Interpretation</th>
              </tr>
            </thead>
            <tbody>
              {alclRows.map((r) => (
                <tr key={r.step} className="border-b align-top">
                  <th className="p-3">{r.step}</th>
                  <td className="p-3">{r.finding}</td>
                  <td className="p-3">{r.interpretation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mb-8 rounded-xl border border-slate-200 p-5">
        <h2 className="text-xl font-semibold">
          Nodal T-Follicular Helper Cell Lymphoma: Subtype Assignment
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="p-3">Subtype</th>
                <th className="p-3">Architecture</th>
                <th className="p-3">Immunophenotype</th>
                <th className="p-3">Diagnostic clue</th>
              </tr>
            </thead>
            <tbody>
              {tfhRows.map((r) => (
                <tr key={r.entity} className="border-b align-top">
                  <th className="p-3">{r.entity}</th>
                  <td className="p-3">{r.architecture}</td>
                  <td className="p-3">{r.phenotype}</td>
                  <td className="p-3">{r.clue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mb-8 rounded-xl border border-slate-200 p-5">
        <h2 className="text-xl font-semibold">
          Cutaneous T-Cell Lymphomas: Pattern-Based Diagnostic Approach
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="p-3">Entity</th>
                <th className="p-3">Histologic pattern</th>
                <th className="p-3">Key immunophenotype</th>
                <th className="p-3">Main discriminator</th>
              </tr>
            </thead>
            <tbody>
              {cutaneousRows.map((r) => (
                <tr key={r.entity} className="border-b align-top">
                  <th className="p-3">{r.entity}</th>
                  <td className="p-3">{r.pattern}</td>
                  <td className="p-3">{r.phenotype}</td>
                  <td className="p-3">{r.discriminator}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">
              Entity-by-Entity Diagnostic Reference
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {filtered.length} of {entities.length} entities
            </p>
          </div>
          <button
            onClick={() =>
              setExpanded(allOpen ? [] : filtered.map((e) => e.name))
            }
            className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-slate-50"
          >
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-[1fr_280px]">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search entities, markers, morphology, or differential diagnoses…"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-600"
          />
          <select
            value={group}
            onChange={(e) => setGroup(e.target.value)}
            className="w-full min-w-0 rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            {groups.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>
        <div className="mt-5 space-y-3">
          {filtered.map((e) => (
            <article
              key={e.name}
              id={"ent-" + extras[e.name].id}
              className="scroll-mt-28 overflow-hidden rounded-xl border border-slate-200"
            >
              <button
                onClick={() => toggle(e.name)}
                className="flex w-full items-start justify-between gap-4 p-4 text-left hover:bg-slate-50"
              >
                <span>
                  <span className="block font-semibold">{e.name}</span>
                  <span className="mt-1 block text-xs font-medium uppercase tracking-wide text-sky-700">
                    {e.group}
                  </span>
                  <span className="mt-2 block text-sm text-slate-600">
                    {e.profile}
                  </span>
                </span>
                <span className="text-xl text-slate-500">
                  {expanded.includes(e.name) ? "−" : "+"}
                </span>
              </button>
              {expanded.includes(e.name) && (
                <div className="grid gap-4 border-t bg-white p-4 md:grid-cols-2">
                  <section>
                    <h3 className="font-semibold">
                      Essential Diagnostic Criteria
                    </h3>
                    <PointList value={e.criteria} />
                    <h3 className="mt-4 font-semibold">Histopathology</h3>
                    <PointList value={e.hist} />
                    <h3 className="mt-4 font-semibold">Molecular Pathology</h3>
                    <PointList value={e.molecular} />
                  </section>
                  <section>
                    <h3 className="font-semibold">Immunophenotype / IHC</h3>
                    <PointList value={e.ihc} />
                    <h3 className="mt-4 font-semibold">
                      Differential Diagnosis
                    </h3>
                    <PointList value={e.diff} />
                  </section>
                  <section className="min-w-0 md:col-span-2">
                    <h3 className="font-semibold">
                      Additional Points (WHO5 and Lecture)
                    </h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">
                      {extras[e.name].extra.map((x, i) => (
                        <li key={i}>{x}</li>
                      ))}
                    </ul>
                    {extras[e.name].figs.length > 0 && (
                      <>
                        <h3 className="mt-4 font-semibold">
                          Representative Images
                        </h3>
                        <div className="mt-2 grid grid-cols-1 gap-4 lg:grid-cols-2">
                          {extras[e.name].figs.map((f) => (
                            <figure
                              key={f.file}
                              className="min-w-0 rounded-lg border border-slate-200 bg-white p-2"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={IMG_BASE + f.file}
                                alt={f.caption}
                                loading="lazy"
                                className="h-auto w-full rounded"
                              />
                              <figcaption className="mt-2 text-xs leading-5 text-slate-700">
                                <strong>Figure {f.n}.</strong> {f.caption}
                                <span className="mt-1 block text-slate-500">
                                  Source: {f.credit}
                                </span>
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      </>
                    )}
                  </section>
                </div>
              )}
            </article>
          ))}
          {filtered.length === 0 && (
            <p className="rounded-lg border border-dashed p-8 text-center text-sm text-slate-500">
              No entities match the current search.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
