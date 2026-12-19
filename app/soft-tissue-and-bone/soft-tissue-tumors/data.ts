export type CatId = "adipocytic" | "fibro" | "fibrohist" | "vascular" | "pericytic" | "muscle" | "gist" | "nerve" | "chondro" | "uncertain" | "round";
export type Entity = {
  id: string; cat: CatId; name: string; group: string; behavior: string; site: string; definition: string;
  clinical: string[]; criteria: string[]; histology: string[]; ihc: string[]; molecular: string[];
  differential: [string, string][]; pitfalls: string[]; prognosis: string[]; supplement: string[]; figs: string[];
};
export type Fig = { id: string; file: string; caption: string; credit: string };
export const cats: { id: CatId; n: number; label: string; sub: string }[] = [
 {
  "id": "adipocytic",
  "n": 1,
  "label": "Adipocytic",
  "sub": "Lipomas through liposarcomas"
 },
 {
  "id": "fibro",
  "n": 2,
  "label": "Fibroblastic & Myofibroblastic",
  "sub": "Reactive, benign, intermediate, malignant"
 },
 {
  "id": "fibrohist",
  "n": 3,
  "label": "Fibrohistiocytic & Synovial-type",
  "sub": "TGCT and giant cell-rich lesions"
 },
 {
  "id": "vascular",
  "n": 4,
  "label": "Vascular",
  "sub": "Malformations to angiosarcoma"
 },
 {
  "id": "pericytic",
  "n": 5,
  "label": "Pericytic (Perivascular)",
  "sub": "Glomus, myopericytoma, myofibroma"
 },
 {
  "id": "muscle",
  "n": 6,
  "label": "Smooth & Skeletal Muscle",
  "sub": "Leiomyoma to rhabdomyosarcoma"
 },
 {
  "id": "gist",
  "n": 7,
  "label": "GIST",
  "sub": "KIT/PDGFRA-driven and SDH-deficient"
 },
 {
  "id": "nerve",
  "n": 8,
  "label": "Peripheral Nerve Sheath",
  "sub": "Schwannoma to MPNST"
 },
 {
  "id": "chondro",
  "n": 9,
  "label": "Chondro-osseous",
  "sub": "Soft tissue chondroma, extraskeletal osteosarcoma"
 },
 {
  "id": "uncertain",
  "n": 10,
  "label": "Uncertain Differentiation",
  "sub": "Myxomas, synovial and epithelioid sarcoma, others"
 },
 {
  "id": "round",
  "n": 11,
  "label": "Undifferentiated Round Cell Sarcomas",
  "sub": "Ewing, NFATC2, BCOR, CIC"
 }
];
export const glance: Record<CatId, string[]> = {
 "adipocytic": [
  "Benign (lipoma family), intermediate (ALT/WDLPS, ASLT/APLT), and malignant (DDLPS, MLPS, pleomorphic, myxoid pleomorphic) tumors.",
  "ALT/WDLPS and DDLPS: 12q13-15 amplification (MDM2, CDK4); MDM2 IHC is less sensitive than FISH.",
  "Myxoid liposarcoma: FUS::DDIT3 or EWSR1::DDIT3; round-cell change is a high-grade feature.",
  "Pleomorphic liposarcoma and myxoid pleomorphic liposarcoma are separate entities; neither carries MDM2 amplification. Myxoid pleomorphic liposarcoma: CD34, p16, p53 positive, RB1 loss, MDM2/CDK4 negative.",
  "Do not diagnose a fatty tumor on lipoblasts alone; pseudolipoblasts are common."
 ],
 "fibro": [
  "Start with behavior: reactive, benign, intermediate (locally aggressive/rarely metastasizing), malignant.",
  "Nodular fasciitis: USP6 rearrangement; self-limited despite rapid growth and mitoses.",
  "Desmoid fibromatosis: nuclear beta-catenin and CTNNB1 or APC alteration; solitary fibrous tumor: STAT6 nuclear.",
  "DFSP: COL1A1::PDGFB; IMT: ALK or other kinase fusions; LGFMS: MUC4 and FUS::CREB3L2.",
  "Undifferentiated pleomorphic sarcoma is a diagnosis of exclusion."
 ],
 "fibrohist": [
  "TGCT: CSF1 rearrangement is the key genetic alteration.",
  "Localized (fingers) versus diffuse (knee) form determines recurrence risk.",
  "Malignant TGCT is rare and arises on a background of benign TGCT."
 ],
 "vascular": [
  "Separate malformations (TEK, PIK3CA, MAP2K1/KRAS) from true neoplasms.",
  "Epithelioid hemangioendothelioma: WWTR1::CAMTA1 or YAP1::TFE3; pseudomyogenic: FOSB.",
  "Kaposi sarcoma: HHV8 positive.",
  "Angiosarcoma: ERG/CD31 positive; MYC amplification in radiation-associated cases."
 ],
 "pericytic": [
  "Glomus tumor, myopericytoma, myofibroma, SRF-rearranged myoid neoplasm, and angioleiomyoma share perivascular growth.",
  "Glomus: malignancy requires marked atypia or atypical mitoses.",
  "SRF-rearranged myoid neoplasm is a separate entity from myofibroma."
 ],
 "muscle": [
  "Smooth muscle panel: SMA, desmin, h-caldesmon.",
  "Skeletal muscle panel: desmin, myogenin, MYOD1; myogenin is diffuse in alveolar RMS.",
  "Alveolar RMS: PAX3::FOXO1 or PAX7::FOXO1; MYOD1-mutant RMS requires MYOD1 p.(Leu122Arg).",
  "EBV-associated smooth muscle tumor requires EBER positivity."
 ],
 "gist": [
  "KIT (CD117) and DOG1 are positive; confirm with KIT/PDGFRA mutation testing.",
  "Risk is based on site, size, mitotic rate, and rupture, not soft tissue sarcoma grade.",
  "SDH-deficient GIST: SDHB loss by IHC, gastric, often young patients."
 ],
 "nerve": [
  "Schwannoma: diffuse S100/SOX10; neurofibroma: mixed cell types, S100 in a subset.",
  "Perineurioma: EMA, claudin-1, GLUT1; granular cell tumor: S100 and SOX10.",
  "MPNST: loss of H3K27me3 supports the diagnosis; assess NF1 setting.",
  "Hybrid nerve sheath tumor, epithelioid MPNST, and malignant melanotic nerve sheath tumor are distinct entities."
 ],
 "chondro": [
  "Soft tissue chondroma: fingers and toes; benign despite cellularity.",
  "Extraskeletal osteosarcoma: malignant osteoid by malignant cells; exclude dedifferentiated liposarcoma and metastasis.",
  "Extraskeletal myxoid chondrosarcoma is classified under Uncertain Differentiation."
 ],
 "uncertain": [
  "Synovial sarcoma: t(X;18) SS18::SSX; TLE1 is sensitive but not specific.",
  "Epithelioid sarcoma: loss of INI1 (SMARCB1); keratin and CD34 often positive.",
  "EMC: NR4A3; DSRCT: EWSR1::WT1; ASPS: ASPSCR1::TFE3; clear cell sarcoma: EWSR1::ATF1.",
  "PEComa: melanocytic and muscle markers; TFE3 or TSC alterations.",
  "Many entities here are defined by a specific fusion; molecular confirmation is often required."
 ],
 "round": [
  "Ewing sarcoma: strong membranous CD99, NKX2-2, EWSR1 rearrangement.",
  "CIC-rearranged sarcoma: ETV4, WT1; CD99 is often focal.",
  "BCOR-altered: BCOR positive IHC; NFATC2: EWSR1::NFATC2 with a more variable CD99.",
  "Confirm with molecular testing; IHC alone is not enough."
 ]
};
export const figures: Fig[] = [
 {
  "id": "alt-lipomalike",
  "file": "alt-lipomalike.jpg",
  "caption": "ALT/WDLPS, lipoma-like pattern: mature adipocytes with scattered atypical hyperchromatic stromal cells.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 5."
 },
 {
  "id": "alt-sclerosing",
  "file": "alt-sclerosing.jpg",
  "caption": "ALT/WDLPS, sclerosing pattern: fibrillary collagen with scattered bizarre hyperchromatic stromal cells.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 8."
 },
 {
  "id": "alt-inflammatory",
  "file": "alt-inflammatory.jpg",
  "caption": "ALT/WDLPS, inflammatory pattern: dense lymphoplasmacytic infiltrate that can obscure the atypical cells.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 9."
 },
 {
  "id": "alt-spectrum",
  "file": "alt-spectrum.jpg",
  "caption": "Spectrum of ALT: the slide lists myoid/myxofibrosarcoma-like, cellular, and osseous/cartilaginous metaplasia patterns (individual panels are not labeled).",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 10. Slide cites Evans HL. Am J Surg Pathol 2007;31:1-14."
 },
 {
  "id": "alt-karyotype",
  "file": "alt-karyotype.jpg",
  "caption": "Karyotype of ALT/WDLPS: giant marker chromosome (open arrows) and supernumerary ring chromosomes (arrows) containing amplified 12q13-15 DNA.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 11. Slide cites Rosai J et al. Am J Surg Pathol 1996;20:1182-9 and Fletcher CD et al. Am J Pathol 1996;148:623-30."
 },
 {
  "id": "alt-mdm2",
  "file": "alt-mdm2.jpg",
  "caption": "MDM2 by immunohistochemistry (left) and by FISH with CEP12 control (right) in ALT/WDLPS. IHC is less sensitive than FISH and works best in more cellular tumors.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 12. FISH figure credited on the slide as courtesy of Dr. John Reith and Dr. Julia Bridge."
 },
 {
  "id": "alt-mdm2-gl",
  "file": "alt-mdm2-gl.jpg",
  "caption": "MDM2 immunostain in well-differentiated lipomatous tumors. In most cases only rare atypical cells stain; FISH was required for definitive diagnosis in the cited study.",
  "credit": "Goldblum JR. \"The Trouble With Fat: Diagnostic Issues in Well-Differentiated Lipomatous Tumors.\" Cleveland Clinic lecture (CCF/UCLA 2017), handout page 21 (upper slide). Study cited on the slide: Clay MR et al. Am J Surg Pathol 2016."
 },
 {
  "id": "lipoblast",
  "file": "lipoblast.jpg",
  "caption": "True lipoblast: lipid-rich cytoplasm with a hyperchromatic, indented (scalloped) nucleus in an appropriate histologic background.",
  "credit": "Goldblum JR. \"The Trouble With Fat: Diagnostic Issues in Well-Differentiated Lipomatous Tumors.\" Cleveland Clinic lecture (CCF/UCLA 2017), handout page 4 (lower slide)."
 },
 {
  "id": "fat-necrosis",
  "file": "fat-necrosis.jpg",
  "caption": "Fat necrosis: variation in adipocyte size and shape with increased non-lipogenic tissue can mimic ALT at low power (left); higher power (right).",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 15. Slide cites Michal M et al. Am J Surg Pathol 2018;42:1530-40 for \"dysplastic lipoma\"."
 },
 {
  "id": "scl-a",
  "file": "scl-a.jpg",
  "caption": "Spindle cell/pleomorphic lipoma: bland spindle cells, ropey collagen, and pleomorphic floret-type cells among mature fat.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 20."
 },
 {
  "id": "scl-b",
  "file": "scl-b.jpg",
  "caption": "Spindle cell/pleomorphic lipoma: cellular pattern with spindle cells and prominent eosinophilic collagen (low and high power).",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 22."
 },
 {
  "id": "scl-cd34",
  "file": "scl-cd34.jpg",
  "caption": "Spindle cell/pleomorphic lipoma: CD34 (left) and MDM2 (right) immunostains.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 23."
 },
 {
  "id": "hibernoma",
  "file": "hibernoma.jpg",
  "caption": "Hibernoma: H&E (left, middle) and an immunostain (right; the antibody is not named on the slide).",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 26-27."
 },
 {
  "id": "lipoblastoma",
  "file": "lipoblastoma.jpg",
  "caption": "Lipoblastoma: lobules of adipocytes at different stages of maturation with myxoid stroma.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 30."
 },
 {
  "id": "lipoblastoma-myxoid",
  "file": "lipoblastoma-myxoid.jpg",
  "caption": "Lipoblastoma with myxoid change mimicking myxoid liposarcoma.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 31."
 },
 {
  "id": "lymphedema",
  "file": "lymphedema.jpg",
  "caption": "Massive localized lymphedema: ill-defined mass with fat lobules alternating with loose fibrous tissue and no atypical stromal cells or lipoblasts.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 33-34."
 },
 {
  "id": "ddlps-juxta",
  "file": "ddlps-juxta.jpg",
  "caption": "Dedifferentiated liposarcoma: high-grade non-lipogenic sarcoma juxtaposed to well-differentiated liposarcoma.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 40."
 },
 {
  "id": "ddlps-ups",
  "file": "ddlps-ups.jpg",
  "caption": "High-grade pleomorphic spindle-cell component of DDLPS. The slide reminds that UPS is a diagnosis of exclusion; exclude DDLPS first.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 41."
 },
 {
  "id": "ddlps-myoid",
  "file": "ddlps-myoid.jpg",
  "caption": "Dedifferentiated liposarcoma with myoid (spindle-cell, left) and pleomorphic (right) differentiation.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 42."
 },
 {
  "id": "ddlps-osteo",
  "file": "ddlps-osteo.jpg",
  "caption": "Dedifferentiated liposarcoma with osteosarcomatous and/or chondrosarcomatous differentiation.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 43."
 },
 {
  "id": "ddlps-homolog",
  "file": "ddlps-homolog.jpg",
  "caption": "\"Homologous\" dedifferentiated liposarcoma with a pleomorphic liposarcoma component.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 44. Slide cites Marino-Enriquez A et al. Am J Surg Pathol 2010;34:1122-31."
 },
 {
  "id": "ddlps-cellular",
  "file": "ddlps-cellular.jpg",
  "caption": "Cellular ALT versus dedifferentiated liposarcoma: cellularity, absence of fat, and mitotic rate are the discriminating features discussed.",
  "credit": "Kilpatrick SE. \"Updates on the Current Classification of Fatty Tumors: When Is Molecular Testing Cost-effective and Appropriate?\" Cleveland Clinic lecture, slide 46."
 },
 {
  "id": "pleo-lps",
  "file": "pleo-lps.jpg",
  "caption": "Pleomorphic liposarcoma: multivacuolated pleomorphic lipoblasts in a high-grade sarcoma.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 6 (upper slide)."
 },
 {
  "id": "nf-classic",
  "file": "nf-classic.jpg",
  "caption": "Classic nodular fasciitis: micro-tissue tears, tissue-culture quality, and extravasated lymphocytes and red blood cells.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 5."
 },
 {
  "id": "nf-mitoses",
  "file": "nf-mitoses.jpg",
  "caption": "Nodular fasciitis can be quite mitotically active (cells with ordinary mitoses, left; plump spindle cells, right).",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 7."
 },
 {
  "id": "nf-myxoid",
  "file": "nf-myxoid.jpg",
  "caption": "Myxoid change in nodular fasciitis.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 9."
 },
 {
  "id": "nf-sma",
  "file": "nf-sma.jpg",
  "caption": "H&E (left) and SMA immunostain (right): the slide cautions not to confuse this lesion with leiomyosarcoma (usually diffusely SMA-positive but desmin-negative).",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 12."
 },
 {
  "id": "pf-infiltrative",
  "file": "pf-infiltrative.jpg",
  "caption": "Proliferative fasciitis: \"infiltrative\" growth that expands fibrous septa between fat lobules.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 14."
 },
 {
  "id": "pf-ganglion",
  "file": "pf-ganglion.jpg",
  "caption": "Proliferative fasciitis: ganglion-like fibroblasts/myofibroblasts. Slide notes actin and desmin negative and INI1 (SMARCB1) retained.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 15."
 },
 {
  "id": "pm",
  "file": "pm.jpg",
  "caption": "Proliferative myositis: gross specimen (left) and histology with ganglion-like cells between muscle fibers.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 17."
 },
 {
  "id": "mo-low",
  "file": "mo-low.jpg",
  "caption": "Myositis ossificans: whole-mount sections showing zonal architecture.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 23."
 },
 {
  "id": "mo-bone",
  "file": "mo-bone.jpg",
  "caption": "Myositis ossificans: woven bone adjacent to a cellular spindle-cell zone (low power).",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 25."
 },
 {
  "id": "fop",
  "file": "fop.jpg",
  "caption": "Fibro-osseous pseudotumor of the digits (florid reactive periostitis): spindle-cell proliferation with woven bone.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 34."
 },
 {
  "id": "if-zoning",
  "file": "if-zoning.jpg",
  "caption": "Ischemic fasciitis: zonal architecture with central fibrinoid change.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 19."
 },
 {
  "id": "if-ganglion",
  "file": "if-ganglion.jpg",
  "caption": "Ischemic fasciitis: ganglion-type fibroblasts.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 20."
 },
 {
  "id": "lgfms-low",
  "file": "lgfms-low.jpg",
  "caption": "Low-grade fibromyxoid sarcoma: low-power view with infiltration of fat.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 38."
 },
 {
  "id": "lgfms-hp",
  "file": "lgfms-hp.jpg",
  "caption": "Low-grade fibromyxoid sarcoma: bland whorled spindle cells in collagenous (left) and myxoid (right) zones.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 40."
 },
 {
  "id": "hsct",
  "file": "hsct.jpg",
  "caption": "Hyalinizing spindle cell tumor with giant rosettes (shares the t(7;16) translocation with LGFMS).",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 42. Slide cites Lane KL et al. Am J Surg Pathol 1997;21:1481-8."
 },
 {
  "id": "lgfms-muc4",
  "file": "lgfms-muc4.jpg",
  "caption": "Low-grade fibromyxoid sarcoma: H&E (left) and diffuse MUC4 immunostain (right).",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 47."
 },
 {
  "id": "sef",
  "file": "sef.jpg",
  "caption": "Sclerosing epithelioid fibrosarcoma: epithelioid cells in cords within dense hyalinized stroma.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 44."
 },
 {
  "id": "ups",
  "file": "ups.jpg",
  "caption": "Undifferentiated pleomorphic sarcoma (formerly MFH): pleomorphic spindle cells with no identifiable line of differentiation.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 7 (lower slide)."
 },
 {
  "id": "pseudosarcoma-cam52",
  "file": "pseudosarcoma-cam52.jpg",
  "caption": "Spindle-cell tumor with a \"MFH-like\" pattern (H&E, left) and diffuse CAM5.2 keratin staining (right): sarcomatoid carcinoma must be excluded.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 10 (upper and lower slide)."
 },
 {
  "id": "cs-a",
  "file": "cs-a.jpg",
  "caption": "Cellular schwannoma: encapsulated, highly cellular fascicular growth (low and intermediate power).",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 14 (upper and lower slide)."
 },
 {
  "id": "cs-b",
  "file": "cs-b.jpg",
  "caption": "Cellular schwannoma: H&E (left) and diffuse S100 (right).",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 16 (upper and lower slide)."
 },
 {
  "id": "mpnst-pleo",
  "file": "mpnst-pleo.jpg",
  "caption": "Pleomorphic MPNST (origin from a major nerve, from a preexisting neurofibroma, or an S100-positive sarcoma in an NF1 patient).",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 6 (lower slide)."
 },
 {
  "id": "mss-mpnst",
  "file": "mss-mpnst.jpg",
  "caption": "Monophasic synovial sarcoma (MSS, left) and MPNST (right): overlapping cellular spindle-cell morphology.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 24 (upper slide)."
 },
 {
  "id": "ss-ck7-tle1",
  "file": "ss-ck7-tle1.jpg",
  "caption": "CK7 (left) and TLE1 (right) immunostains in the work-up of monophasic synovial sarcoma versus MPNST. Per WHO5, TLE1 is sensitive but not specific.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 25 (upper and lower slide)."
 },
 {
  "id": "ss-fish",
  "file": "ss-fish.jpg",
  "caption": "SS18 (18q11) break-apart FISH: synovial sarcoma positive.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 28 (lower slide)."
 },
 {
  "id": "es-gross",
  "file": "es-gross.jpg",
  "caption": "Epithelioid sarcoma: low-power view of a nodular dermal/subcutaneous tumor.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 50."
 },
 {
  "id": "es-nodule",
  "file": "es-nodule.jpg",
  "caption": "Epithelioid sarcoma: nodule with central necrosis (pseudogranulomatous pattern) and epithelioid tumor cells.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 51."
 },
 {
  "id": "es-types",
  "file": "es-types.jpg",
  "caption": "Epithelioid sarcoma cytologic patterns: rhabdoid (left), spindled (middle), and angiosarcoma-like (right).",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 52."
 },
 {
  "id": "es-ihc",
  "file": "es-ihc.jpg",
  "caption": "Epithelioid sarcoma immunoprofile: pankeratin positive, INI-1 usually lost, CD34 +/-, ERG +/-, CD31 negative. Use keratin for screening and be wary of vascular markers.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 53."
 },
 {
  "id": "es-proximal",
  "file": "es-proximal.jpg",
  "caption": "Proximal-type (large cell) epithelioid sarcoma: marked atypia, vesicular nuclei, prominent nucleoli, rhabdoid features.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 54."
 },
 {
  "id": "es-ck",
  "file": "es-ck.jpg",
  "caption": "Epithelioid sarcoma: cytokeratin immunostain.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 55."
 },
 {
  "id": "ews-cd99",
  "file": "ews-cd99.jpg",
  "caption": "Ewing sarcoma: strong diffuse membranous CD99.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 44 (upper slide)."
 },
 {
  "id": "ews-nkx",
  "file": "ews-nkx.jpg",
  "caption": "Ewing sarcoma: H&E (left) and nuclear NKX2-2 (right).",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 45 (upper slide). Image credited on the slide as courtesy of J. Hornick."
 },
 {
  "id": "ews-fish",
  "file": "ews-fish.jpg",
  "caption": "EWSR1 (22q12) break-apart FISH. A rearrangement is not specific for Ewing sarcoma and also occurs in other EWSR1-associated tumors.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 47 (upper slide)."
 },
 {
  "id": "cic",
  "file": "cic.jpg",
  "caption": "CIC::DUX4 sarcoma: H&E (left) and nuclear ETV4 (right).",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 55 (lower slide). Image credited on the slide as courtesy of J. Hornick."
 },
 {
  "id": "cic-cd99",
  "file": "cic-cd99.jpg",
  "caption": "CIC-rearranged sarcoma: CD99 is often focal or patchy.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 55 (upper slide)."
 },
 {
  "id": "lms-pleo",
  "file": "lms-pleo.jpg",
  "caption": "Pleomorphic leiomyosarcoma: large spindled cells with deeply eosinophilic cytoplasm.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 5 (upper slide)."
 },
 {
  "id": "rms-pleo",
  "file": "rms-pleo.jpg",
  "caption": "Pleomorphic rhabdomyosarcoma: pleomorphic cells with cytoplasmic eosinophilia.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 5 (lower slide)."
 },
 {
  "id": "erms-arms",
  "file": "erms-arms.jpg",
  "caption": "Embryonal (E-RMS, left) and alveolar (A-RMS, right) rhabdomyosarcoma.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 50 (lower slide)."
 },
 {
  "id": "arms-myogenin",
  "file": "arms-myogenin.jpg",
  "caption": "Alveolar rhabdomyosarcoma: diffuse nuclear myogenin.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 51 (upper slide)."
 },
 {
  "id": "arms-foxo1",
  "file": "arms-foxo1.jpg",
  "caption": "Alveolar rhabdomyosarcoma: FOXO1 break-apart FISH.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 52 (lower slide)."
 },
 {
  "id": "eos",
  "file": "eos.jpg",
  "caption": "Extraskeletal osteosarcoma: malignant osteoid produced by cytologically malignant cells.",
  "credit": "Goldblum JR. \"Common Morphologic Patterns in Soft Tissue Tumors.\" Cleveland Clinic lecture (CCF PGC 2017), handout page 7 (upper slide)."
 },
 {
  "id": "digital-bpop",
  "file": "digital-bpop.jpg",
  "caption": "Bizarre parosteal osteochondromatous proliferation (Nora lesion): cartilage cap with bone and atypical-appearing chondrocytes.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 29."
 },
 {
  "id": "digital-exostosis",
  "file": "digital-exostosis.jpg",
  "caption": "Subungual exostosis: fibrocartilaginous cap merging with trabecular bone.",
  "credit": "Kilpatrick SE. \"Soft Tissue Tumors: Benign Mimickers of Malignancy and Malignant Mimickers of Benignancy.\" Cleveland Clinic lecture, slide 32."
 },
 {
  "id": "cppd",
  "file": "cppd.jpg",
  "caption": "Calcium pyrophosphate dihydrate deposits (pseudogout): radiograph, gross and histology including polarized light.",
  "credit": "Kilpatrick SE. \"Common Non-Neoplastic Orthopedic Surgical Pathology Problems.\" Cleveland Clinic lecture, slide 32."
 },
 {
  "id": "tumoral-calcinosis",
  "file": "tumoral-calcinosis.jpg",
  "caption": "Tumoral calcinosis: radiographs and histology with calcified deposits and giant-cell reaction.",
  "credit": "Kilpatrick SE. \"Common Non-Neoplastic Orthopedic Surgical Pathology Problems.\" Cleveland Clinic lecture, slide 33."
 },
 {
  "id": "mpl-he-cd34-p53",
  "file": "mpl-he-cd34-p53.jpg",
  "caption": "Myxoid pleomorphic liposarcoma (left to right): H&E at 200x, CD34 positive at 100x, and p53 positive (nuclear) at 100x.",
  "credit": "Submitted case images from the owner of this website (pathologygps.com)."
 }
];
export const panelFigs: Record<string, string[]> = {"digital-mimics": ["digital-bpop", "digital-exostosis"], "calcified-mimics": ["cppd", "tumoral-calcinosis"]};
export const fibroDifferential: string[][] = [["Nodular fasciitis", "Myxofibrosarcoma", "Small, rapidly growing lesion; tissue-culture pattern, myxoid/microcystic stroma and ordinary mitoses. USP6 supports the diagnosis."], ["Myositis ossificans", "Extraskeletal osteosarcoma", "Peripheral maturation and zonal bone formation favor myositis ossificans; malignant cytology and absent zonation favor osteosarcoma."], ["Desmoid fibromatosis", "Scar / other spindle cell lesions", "Long sweeping bland fascicles with infiltrative growth; nuclear beta-catenin or CTNNB1 alteration supports desmoid."], ["DFSP", "Dermatofibroma", "Storiform growth with honeycomb infiltration of fat and diffuse CD34 favors DFSP; confirm PDGFB/PDGFD rearrangement when needed."], ["Low-grade fibromyxoid sarcoma", "Other bland spindle cell tumors", "Alternating fibrous and myxoid zones with bland whorled cells; diffuse MUC4 and FUS::CREB3L2 support the diagnosis."], ["Sclerosing epithelioid fibrosarcoma", "Carcinoma / epithelioid sarcoma", "Epithelioid cords or nests in dense hyalinized stroma; use keratins, MUC4 and fusion testing in context."], ["Myxofibrosarcoma", "Nodular fasciitis", "Infiltrative multinodular growth, curvilinear vessels and cytologic atypia favor myxofibrosarcoma."], ["Solitary fibrous tumor", "Other CD34-positive spindle cell tumors", "Patternless architecture and branching vessels with nuclear STAT6 support solitary fibrous tumor."], ["Inflammatory myofibroblastic tumor", "Reactive inflammation", "Myofibroblastic fascicles with lymphoplasmacytic inflammation; ALK/ROS1 or other kinase fusion may confirm."]];
export const fibroMarkerGuide: [string, string][] = [["SMA / desmin", "Myofibroblastic differentiation; expression is variable and not entity-specific. Desmin plus CD34 commonly supports myofibroblastoma in the right morphology."], ["CD34", "Useful in DFSP, superficial CD34-positive pleomorphic fibroblastic tumor, cellular angiofibroma, myofibroblastoma and several benign lesions; not specific. Distribution and architecture matter."], ["Nuclear beta-catenin", "Supports desmoid fibromatosis in context; may also occur in Gardner fibroma and cranial fasciitis. Correlate with CTNNB1 testing where appropriate."], ["STAT6", "Strong nuclear staining supports solitary fibrous tumor; interpret as nuclear staining in lesional cells."], ["MUC4", "Diffuse strong expression supports low-grade fibromyxoid sarcoma and most sclerosing epithelioid fibrosarcomas; not all SEF are positive."], ["ALK / ROS1 / NTRK", "Can identify kinase-rearranged inflammatory myofibroblastic tumor; negative ALK does not exclude IMT."], ["RB1", "Loss may support the RB1-deleted family (myofibroblastoma, cellular angiofibroma, spindle cell/pleomorphic lipoma) but is not independently diagnostic."], ["ERG", "Can be expressed in SMAD3-rearranged fibroblastic tumor; use with morphology and fusion testing rather than as a stand-alone lineage marker."]];
export const entities: Entity[] = [
 {
  "id": "lipoma",
  "cat": "adipocytic",
  "name": "Lipoma",
  "group": "Benign",
  "behavior": "Benign",
  "site": "Usually superficial subcutis of upper back, proximal extremity, and abdomen; deep variants include intramuscular, parosteal, and tendon-sheath lesions.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "Well-circumscribed proliferation of uniform mature adipocytes.",
   "Variable paucicellular fibrous septa and fat necrosis may be present; atypical hyperchromatic stromal cells are absent.",
   "Intramuscular lipomas may infiltrate skeletal muscle; atrophic entrapped muscle fibers can mimic atypical stromal cells."
  ],
  "ihc": [
   "No routine IHC is required for a typical lipoma."
  ],
  "molecular": [
   "HMGA2 rearrangements involving 12q13–q15 occur in a subset; HMGA2::LPP is a common fusion.",
   "MDM2 amplification testing is reserved for selected deep, large, recurrent, or retroperitoneal fatty tumors."
  ],
  "differential": [
   [
    "ALT/WDLPS",
    "Shows at least focal atypical hyperchromatic stromal/adipocytic nuclei, often in septa; MDM2 amplification supports the diagnosis."
   ],
   [
    "Intramuscular lipoma",
    "Muscle infiltration alone is not malignancy; distinguish atrophic entrapped muscle nuclei from true atypical stromal cells."
   ],
   [
    "Lipomatosis",
    "A discrete neoplasm versus diffuse regional overgrowth of mature fat."
   ]
  ],
  "pitfalls": [
   "Adipocyte size variation alone does not establish ALT/WDLPS.",
   "Deep location and large size warrant careful evaluation but are not independently diagnostic."
  ],
  "prognosis": [],
  "supplement": [
   "Karyotype often shows 12q, 6p, or 13q rearrangements (Kilpatrick)",
   "Rare retroperitoneal lipomas with HMGA2 rearrangement and no MDM2/CDK4 amplification are described (Kilpatrick)",
   "Fat necrosis and \"dysplastic lipoma\" can mimic ALT; correlate with atypia, MDM2 status, and clinical setting (Kilpatrick)",
   "Pseudolipoblasts include atrophic fat, hibernoma cells, silicone reaction, signet-ring cells, fixation artifact, and neoplastic fat infiltrating other tissue (Goldblum)",
   "A true lipoblast needs a hyperchromatic, indented nucleus and lipid vacuoles in an appropriate background (Goldblum)"
  ],
  "figs": [
   "lipoblast",
   "fat-necrosis"
  ]
 },
 {
  "id": "lipomatosis",
  "cat": "adipocytic",
  "name": "Lipomatosis",
  "group": "Benign",
  "behavior": "Diffuse overgrowth; subtype depends on clinical distribution",
  "site": "Trunk/extremity, head and neck, abdomen/pelvis, bowel, or symmetric upper-body/neck fat.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "Diffuse, poorly circumscribed overgrowth of mature adipose tissue in a characteristic anatomic distribution.",
   "Histology shows lobules and sheets of mature adipocytes, sometimes infiltrating adjacent structures.",
   "Clinical patterns include diffuse, multiple symmetric, pelvic, steroid-associated, and HIV-associated lipodystrophy."
  ],
  "ihc": [
   "No specific IHC profile is established."
  ],
  "molecular": [
   "Multiple symmetric lipomatosis has been associated with mitochondrial DNA variants.",
   "Some infiltrating/facial lipomatoses and overgrowth phenotypes harbor somatic PIK3CA variants."
  ],
  "differential": [
   [
    "Lipoma",
    "Discrete mass versus diffuse regional overgrowth."
   ],
   [
    "ALT/WDLPS",
    "Lipomatosis lacks atypical hyperchromatic stromal cells and the MDM2-amplified neoplastic phenotype."
   ]
  ],
  "pitfalls": [
   "Massive regional fat accumulation can mimic a neoplasm radiologically; distribution and imaging are important."
  ],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "lipomatosis-of-nerve",
  "cat": "adipocytic",
  "name": "Lipomatosis of nerve",
  "group": "Benign",
  "behavior": "Benign, often progressive hamartomatous overgrowth",
  "site": "Appendicular nerves, especially median nerve; upper extremity predominates.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "Epineurium is expanded by mature adipose tissue, separating and widely spacing nerve fascicles.",
   "Perineurial thickening and pseudo-onion-bulb-like hypertrophic change may occur; nerve fiber loss can be present.",
   "MRI: coaxial cable-like on cross-section and spaghetti-like longitudinally."
  ],
  "ihc": [
   "EMA, S100, and neurofilament protein may help characterize perineurial and nerve-fiber changes; anatomic relationship is defining."
  ],
  "molecular": [
   "Activating somatic PIK3CA hotspot variants occur in a subset."
  ],
  "differential": [
   [
    "Intraneural perineurioma",
    "A perineurial neoplasm versus epineurial mature fat separating nerve fascicles."
   ],
   [
    "Diffuse lipomatosis",
    "Nerve-centered epineurial expansion and nerve-territory overgrowth distinguish this entity."
   ]
  ],
  "pitfalls": [
   "Treatment should balance decompression/debulking with preservation of nerve function."
  ],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "lipoblastoma-lipoblastomatosis",
  "cat": "adipocytic",
  "name": "Lipoblastoma / lipoblastomatosis",
  "group": "Benign",
  "behavior": "Benign; localized or diffuse/infiltrative",
  "site": "Predominantly trunk and extremities in infants/young children; also abdomen, pelvis, retroperitoneum, head/neck, and perineum.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "Lobulated tumor with adipocytic cells at different stages of maturation: primitive stellate/spindled cells, multivacuolated or signet-ring lipoblasts, and mature adipocytes.",
   "Fibrovascular septa divide lobules; myxoid zones show plexiform vasculature and primitive mesenchymal cells.",
   "Zonal maturation may be present, with immature peripheral myxoid areas and mature central adipocytes.",
   "Mitoses are very rare; atypical mitoses and tumor necrosis are absent."
  ],
  "ihc": [
   "Adipocytes may express S100, CD56, and CD34; primitive mesenchymal cells may express CD34 and desmin.",
   "Nuclear PLAG1 IHC can support diagnosis but has limited sensitivity and is not a stand-alone test."
  ],
  "molecular": [
   "PLAG1 rearrangement/copy-number gain supports diagnosis in selected cases; 8q11–q13 rearrangements occur in about 60%.",
   "HMGA2 alterations are less common; negative PLAG1 does not exclude lipoblastoma."
  ],
  "differential": [
   [
    "Myxoid liposarcoma",
    "Usually older patient/deep extremity; uniform primitive cells, chicken-wire capillaries, DDIT3 alteration. Lipoblastoma shows maturation spectrum and lobular zonation."
   ],
   [
    "Lipoma",
    "Mature adipocytes only, without primitive mesenchymal-to-lipoblast maturation."
   ],
   [
    "ALT/WDLPS",
    "Atypical stromal cells and MDM2 amplification, unlike pediatric lipoblastoma."
   ]
  ],
  "pitfalls": [
   "Lipoblastoma may mature over time and later specimens may show few or no lipoblasts.",
   "Lipoblastomatosis is more diffuse/infiltrative and harder to excise, but does not metastasize."
  ],
  "prognosis": [],
  "supplement": [
   "Myxoid change can mimic myxoid liposarcoma (Kilpatrick)",
   "Lipoblastoma-like histology in an adult should prompt exclusion of myxoid liposarcoma (Kilpatrick)"
  ],
  "figs": [
   "lipoblastoma",
   "lipoblastoma-myxoid"
  ]
 },
 {
  "id": "lipoblastoma-like-tumor",
  "cat": "adipocytic",
  "name": "Lipoblastoma-like tumor",
  "group": "Benign",
  "behavior": "Benign; infrequent local recurrence",
  "site": "Often genital/perigenital, especially vulva; also extremities, trunk, pelvis, and retroperitoneum.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "Multinodular/lobulated growth separated by variably thick acellular fibrous bands.",
   "Lobules contain mature adipocytes, small uni-/bivacuolated lipoblasts, and bland spindle cells with fibrillary cytoplasm and blunt-to-tapered nuclei.",
   "Matrix is variably myxoid to collagenous, with conspicuous thin-walled plexiform vasculature.",
   "Mitoses are infrequent; necrosis is absent."
  ],
  "ihc": [
   "RB1 nuclear expression is often lost or mosaic.",
   "Desmin and/or S100 may be expressed; CD34 is positive in a minority.",
   "Weak PLAG1, DDIT3, MDM2, or CDK4 IHC may occur without corresponding gene rearrangement/amplification."
  ],
  "molecular": [
   "No recurrent RB1 loss, DDIT3 rearrangement, or PLAG1 rearrangement is established; molecular testing may exclude mimics."
  ],
  "differential": [
   [
    "Myxoid liposarcoma",
    "LLT spindle cells are bland and mature adipocytes/lipoblasts are admixed; conventional MLPS has uniform primitive cells and DDIT3 rearrangement."
   ],
   [
    "Lipoblastoma",
    "Usually infancy/early childhood with maturation spectrum; PLAG1 rearrangement in a subset."
   ],
   [
    "ASLT",
    "Requires atypical hyperchromatic spindle cells; LLT spindle cells are bland."
   ]
  ],
  "pitfalls": [
   "Do not diagnose MLPS from plexiform vessels and myxoid matrix alone.",
   "One metastatic case is reported, but dissemination otherwise has not been described in series."
  ],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "angiolipoma",
  "cat": "adipocytic",
  "name": "Angiolipoma",
  "group": "Benign",
  "behavior": "Benign",
  "site": "Usually subcutaneous extremities, especially forearm, then trunk.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "Well-circumscribed nodule of mature adipocytes and clusters of branching capillary-sized vessels.",
   "Fibrin thrombi within small vessels are a characteristic clue; vascularity may be peripheral.",
   "Cellular angiolipoma may be predominantly vascular."
  ],
  "ihc": [
   "No specific IHC panel is usually required."
  ],
  "molecular": [
   "Low-frequency PRKD2 variants are reported in many cases; no routine molecular test."
  ],
  "differential": [
   [
    "Ordinary lipoma",
    "Lacks conspicuous capillary clusters and fibrin thrombi."
   ],
   [
    "Intramuscular hemangioma / visceral vascular lesions",
    "Distinct lesions with larger-caliber vessels."
   ],
   [
    "Angiosarcoma",
    "Angiolipoma lacks endothelial atypia and destructive malignant vascular proliferation."
   ]
  ],
  "pitfalls": [
   "Usually small, painful/tender, and subcutaneous; do not mislabel other vascular lesions as angiolipoma."
  ],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "myolipoma-of-soft-tissue",
  "cat": "adipocytic",
  "name": "Myolipoma of soft tissue",
  "group": "Benign",
  "behavior": "Benign",
  "site": "Usually deep retroperitoneal, abdominal, pelvic, or inguinal soft tissue; less often trunk wall, pleura, or extremities.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "Intimate admixture of mature adipose tissue and well-differentiated smooth muscle.",
   "Smooth muscle forms intersecting fascicles of bland spindle cells with eosinophilic cytoplasm and cigar-shaped nuclei; mitoses absent or rare.",
   "Fat lacks atypical hyperchromatic stromal cells, significant fibrous septation, or convincing lipoblasts."
  ],
  "ihc": [
   "Smooth muscle expresses SMA, desmin, and h-caldesmon.",
   "ER/PR often positive; HMGA2 nuclear staining in a subset.",
   "MDM2, CDK4, and HMB45 are negative in source-described cases."
  ],
  "molecular": [
   "No routine molecular test; HMGA2 alterations reported in some cases."
  ],
  "differential": [
   [
    "Angiomyolipoma",
    "Myolipoma lacks PEComa phenotype/HMB45; angiomyolipoma typically has dysmorphic vessels and melanocytic markers."
   ],
   [
    "ALT/WDLPS with smooth muscle differentiation",
    "Look for atypical adipocytic/stromal cells and MDM2 amplification."
   ],
   [
    "Leiomyoma with entrapped fat",
    "Myolipoma has substantial intimate admixture of fat and smooth muscle."
   ]
  ],
  "pitfalls": [
   "Large retroperitoneal lesions can mimic aggressive tumors radiologically; bland cytology and absence of ALT features are important."
  ],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "chondroid-lipoma",
  "cat": "adipocytic",
  "name": "Chondroid lipoma",
  "group": "Benign",
  "behavior": "Benign",
  "site": "Usually deep subcutis abutting muscular fascia or skeletal muscle; limbs, limb girdles, and trunk.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "Circumscribed, usually encapsulated/lobulated mass with mature adipose tissue and chondroid-appearing areas.",
   "Chondroid zones contain small lipoblasts at different maturation stages, with uni- to multivacuolated droplets indenting bland or convoluted nuclei.",
   "Myxoid/chondroid/hyalinized matrix creates lacuna-like spaces and sharp cell borders; calcification/ossification may occur."
  ],
  "ihc": [
   "S100 reflects maturation: mature adipocytes stain strongly; lipoblastic cells may be weak/negative.",
   "Keratin and EMA usually negative; rare focal positivity."
  ],
  "molecular": [
   "ZFTA::MRTFB fusion can confirm selected cases; ZFTA::NCOA1 also reported.",
   "A distinct malignant chondroid-lipoma-like sarcoma with ZFTA::RELA has been reported."
  ],
  "differential": [
   [
    "Chondrolipoma/osteolipoma",
    "Mature lipoma with metaplastic cartilage/bone; chondroid lipoma has immature lipoblasts in myxohyaline matrix."
   ],
   [
    "Extraskeletal chondrosarcoma",
    "Chondroid lipoma is bland and adipocytic; chondrosarcoma shows malignant cytology/destructive growth."
   ],
   [
    "Myxoid liposarcoma",
    "Uniform primitive cells and DDIT3 alteration versus chondroid matrix and lipoblastic maturation."
   ]
  ],
  "pitfalls": [
   "Identify the adipocytic/lipoblastic component; use molecular confirmation in atypical cases."
  ],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "spindle-cell-lipoma-pleomorphic-lipoma",
  "cat": "adipocytic",
  "name": "Spindle cell lipoma / pleomorphic lipoma",
  "group": "Benign",
  "behavior": "Benign",
  "site": "Classically subcutaneous posterior neck, back, and shoulder in older men; other sites, particularly in women.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "Spindle cell lipoma: bland spindle cells, mature adipocytes, and ropey collagen in fibrous or myxoid stroma; mast cells are consistent.",
   "Spindle cells are uniform, elongated, randomly distributed or in short fascicles; mitoses absent/rare and necrosis absent.",
   "Pleomorphic lipoma additionally contains pleomorphic spindle cells and multinucleated floret-like giant cells.",
   "Fat-poor, myxoid, pseudoangiomatous, and plexiform patterns occur."
  ],
  "ihc": [
   "Spindle/floret cells typically CD34-positive; S100 and desmin variable/focal.",
   "Nuclear RB1 loss is common and supportive."
  ],
  "molecular": [
   "Heterozygous RB1 loss, often with 13q deletion; molecular confirmation usually unnecessary."
  ],
  "differential": [
   [
    "ASLT/APLT",
    "Require true atypical hyperchromatic spindle cells and/or broader pleomorphism; spindle cell lipoma cells are bland."
   ],
   [
    "ALT/WDLPS",
    "Atypical stromal/adipocytic cells and MDM2 amplification versus RB1 loss and no MDM2 amplification."
   ],
   [
    "DFSP",
    "Dermal storiform infiltrative spindle-cell tumor with honeycomb fat entrapment; spindle cell lipoma has ropey collagen, mature fat, CD34-positive bland cells."
   ]
  ],
  "pitfalls": [
   "Floret cells in pleomorphic lipoma do not by themselves indicate malignancy.",
   "Avoid obsolete term dendritic fibromyxolipoma."
  ],
  "prognosis": [],
  "supplement": [
   "Spindle cell/pleomorphic lipoma versus ALT: floret cells, ropey collagen, and CD34 positivity favor spindle cell/pleomorphic lipoma; MDM2 amplification and atypical hyperchromatic stromal cells favor ALT (Kilpatrick) (Goldblum)",
   "CD34 is positive in spindle cell lipoma and not discriminating by itself; MDM2 is negative (Kilpatrick)"
  ],
  "figs": [
   "scl-a",
   "scl-b",
   "scl-cd34"
  ]
 },
 {
  "id": "hibernoma",
  "cat": "adipocytic",
  "name": "Hibernoma",
  "group": "Benign",
  "behavior": "Benign; no malignant subtype",
  "site": "Often thigh, trunk, chest, upper extremity, and head/neck; usually deep/intramuscular.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "Highly vascular tumor of polygonal brown-fat cells with abundant finely multivacuolated cytoplasm.",
   "Central round bland nuclei with small nucleoli; scattered univacuolated white-fat cells common.",
   "Classic hibernoma contains >70% brown-fat cells; myxoid and spindle-cell patterns occur.",
   "Nuclear atypia and mitotic activity are absent."
  ],
  "ihc": [
   "UCP1 strongly highlights brown-fat cells.",
   "S100 and CD10 commonly positive; SOX10, CD68, keratin, EMA, and nuclear MDM2 generally negative; Ki-67 low/absent."
  ],
  "molecular": [
   "Rearrangements involving 11q, particularly 11q13; MDM2/CDK4/HMGA2 amplification is not typical."
  ],
  "differential": [
   [
    "ALT/WDLPS with hibernoma-like areas",
    "Atypical hyperchromatic stromal cells and MDM2 amplification versus bland UCP1-positive brown fat."
   ],
   [
    "Lipoma",
    "Lacks abundant multivacuolated brown-fat cells and UCP1 expression."
   ]
  ],
  "pitfalls": [
   "Can be intensely FDG-avid and hypervascular; imaging avidity alone does not indicate malignancy."
  ],
  "prognosis": [],
  "supplement": [
   "Typically age 20-40; MRI signal is intermediate between fat and muscle (Kilpatrick)",
   "Deletion of 11q13-21 (MEN1 and AIP loss) (Kilpatrick)"
  ],
  "figs": [
   "hibernoma"
  ]
 },
 {
  "id": "atypical-spindle-cell-lipomatous-tumor-aslt-atyp",
  "cat": "adipocytic",
  "name": "Atypical spindle cell lipomatous tumor (ASLT) / atypical pleomorphic lipomatous tumor (APLT)",
  "group": "Intermediate",
  "behavior": "Low local recurrence if incompletely excised; no metastases in source series",
  "site": "More often subcutaneous than deep; ASLT more often distal extremities.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "Lobulated/nodular, often poorly circumscribed lesion, sometimes infiltrative.",
   "ASLT: variable mature adipocytes, atypical spindle cells, lipoblasts, and collagenous/myxoid matrix; ropey collagen and mast cells may occur.",
   "Essential ASLT feature: at least focal mild-to-moderate spindle-cell atypia with enlarged hyperchromatic irregular nuclei; adipocytes often show marked size variation and focal binucleation/multinucleation.",
   "APLT: more extensive bizarre pleomorphic/hyperchromatic cells, often floret-like giant cells and/or pleomorphic lipoblasts; typically more cellular than pleomorphic lipoma.",
   "Mitoses generally <1/mm²; necrosis absent."
  ],
  "ihc": [
   "CD34, S100, and desmin variably expressed.",
   "RB1 nuclear loss in approximately 50–70%; focal MDM2/CDK4 staining can occur but is not amplification."
  ],
  "molecular": [
   "MDM2/CDK4 amplification absent; 13q14/RB1 loss common; TP53 alterations more frequent in APLT in cited studies."
  ],
  "differential": [
   [
    "Spindle/pleomorphic lipoma",
    "Bland spindle cells and classic posterior neck/back/shoulder site; ASLT requires genuine atypical spindle nuclei; APLT has broader pleomorphism and higher cellularity."
   ],
   [
    "ALT/WDLPS or DDLPS",
    "MDM2-amplified; ASLT/APLT lack MDM2 amplification and are often superficial."
   ],
   [
    "Myxoid liposarcoma",
    "Uniform primitive cells and chicken-wire vessels with DDIT3 alteration; ASLT/APLT show atypical spindle/pleomorphic cells."
   ]
  ],
  "pitfalls": [
   "Adipocyte size variation alone is insufficient; atypical spindle-cell nuclei are essential for ASLT.",
   "Floret cells alone do not distinguish APLT from pleomorphic lipoma; assess cellularity and extent of pleomorphism.",
   "Rare sarcomatous transformation is reported; significance remains uncertain."
  ],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "alt-well-differentiated-liposarcoma-wdlps",
  "cat": "adipocytic",
  "name": "ALT / well-differentiated liposarcoma (WDLPS)",
  "group": "Intermediate",
  "behavior": "Locally aggressive; no metastatic potential unless dedifferentiation occurs",
  "site": "ALT: deep proximal extremity/trunk. WDLPS: retroperitoneum, spermatic cord, mediastinum.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "At least focal nuclear atypia in adipocytes and/or stromal cells.",
   "Lipoma-like: mature adipocytes with variable fibrous septa and scattered hyperchromatic atypical stromal cells, often in septa or vessel walls.",
   "Sclerosing: low-cellularity, extensive fibrillary collagen with scattered bizarre hyperchromatic stromal cells; lipoblasts may be present and fat may be inconspicuous.",
   "Inflammatory: chronic lymphoplasmacytic infiltrate, sometimes follicles, may obscure atypical cells and mimic lymphoma.",
   "Lipoblasts are not required; patterns may coexist."
  ],
  "ihc": [
   "MDM2 and/or CDK4 typically strong diffuse nuclear expression; staining may be difficult in lipoma-like lesions.",
   "MDM2-positive histiocytes in fat necrosis are a pitfall."
  ],
  "molecular": [
   "MDM2 amplification, often with CDK4 co-amplification, is defining; MDM2 FISH is the preferred confirmatory test in difficult cases.",
   "Consider testing for recurrent lesions, deep extremity lesions >10 cm, patients >50 years, equivocal atypia, and retroperitoneal/pelvic/abdominal fatty tumors."
  ],
  "differential": [
   [
    "Lipoma",
    "No atypical stromal/adipocytic nuclei and no MDM2 amplification."
   ],
   [
    "ASLT/APLT",
    "Lack MDM2 amplification; often superficial with atypical spindle cells/lipoblasts."
   ],
   [
    "Cellular WDLPS vs bland DDLPS",
    "Source: 0–4 mitoses/10 HPF favors cellular WDLPS; ≥5 favors DDLPS. HPF diameter was not consistently reported."
   ],
   [
    "Perinephric myxoid pseudotumor of fat",
    "Mature fat, myxoid degeneration, bland spindle/stellate cells and lymphoplasmacytic inflammation; lacks atypical hyperchromatic stromal cells and MDM2 amplification."
   ]
  ],
  "pitfalls": [
   "Use ALT for surgically amenable sites; WDLPS for retroperitoneum, spermatic cord, and mediastinum.",
   "Do not use 'atypical lipoma'.",
   "Atypia may be focal; sample thick septa and solid areas."
  ],
  "prognosis": [],
  "supplement": [
   "Older adults; deep tumors can reach large size before detection (Kilpatrick)",
   "Characteristic ring and giant marker chromosomes carry amplified 12q13-15 sequences (Kilpatrick) (Goldblum)",
   "Subtypes (lipoma-like, sclerosing, inflammatory) have no prognostic relevance; other patterns include myoid, cellular, and osseous/cartilaginous metaplasia (Kilpatrick)",
   "Subcutaneous/superficial tumors dedifferentiate very rarely (Kilpatrick)",
   "Suspect ALT with a large, deep, or retroperitoneal fatty tumor, heterogeneous MRI signal, fibrous bands, or atypical stromal cells at low power; lipoblasts are not required (Kilpatrick) (Goldblum)",
   "MDM2 IHC is less sensitive than FISH (one series: MDM2 45% and CDK4 41% of FISH-proven ALT), so a negative stain does not exclude ALT (Kilpatrick)",
   "FISH is most useful for recurrent tumors, equivocal atypia, retroperitoneal/abdominal/pelvic location, or deep extremity tumors >10 cm in patients >50 years; it is often unnecessary for small superficial tumors, hands/feet, or a clearly benign lipoma (Kilpatrick)",
   "Pathologists tend to overestimate atypia; in one series of 405 tumors, histology and FISH agreed in 96% (Kilpatrick)",
   "Massive localized lymphedema is a benign mimic: fat lobules with edematous fibrous bands but no atypical stromal cells or lipoblasts (Kilpatrick)"
  ],
  "figs": [
   "alt-lipomalike",
   "alt-sclerosing",
   "alt-inflammatory",
   "alt-spectrum",
   "alt-karyotype",
   "alt-mdm2",
   "alt-mdm2-gl",
   "lymphedema"
  ]
 },
 {
  "id": "dedifferentiated-liposarcoma-ddlps",
  "cat": "adipocytic",
  "name": "Dedifferentiated liposarcoma (DDLPS)",
  "group": "Malignant",
  "behavior": "Malignant; local recurrence and metastatic potential",
  "site": "Most often retroperitoneum; also spermatic cord, abdomen/pelvis, mediastinum, and less often extremities.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "Non-lipogenic malignant mesenchymal component arising with ALT/WDLPS or in a characteristic site with MDM2 amplification.",
   "Transition from WDLPS is usually abrupt but may be gradual; WDLPS component may be unsampled or not obvious.",
   "High-grade areas commonly resemble UPS/pleomorphic spindle-cell sarcoma; may mimic myxofibrosarcoma, SFT, or inflammatory myofibroblastic tumor.",
   "Multiple patterns, including bland and high-grade areas, are common; heterologous myogenic or osteo-/chondrosarcomatous differentiation occurs in a minority.",
   "Bland DDLPS may be difficult to distinguish from non-lipogenic cellular WDLPS. Source: 0–4 mitoses/10 HPF favors cellular WDLPS; ≥5 favors DDLPS. 'Low-grade DDLPS' is no longer recommended."
  ],
  "ihc": [
   "MDM2 and/or CDK4 typically strong diffuse nuclear expression.",
   "STAT6 can be expressed in a subset due to STAT6 amplification and may mimic SFT."
  ],
  "molecular": [
   "MDM2 amplification is central; FISH is commonly used.",
   "High-amplitude copy-number gains involving MDM2 and other 12q13–q15 oncogenes support diagnosis."
  ],
  "differential": [
   [
    "UPS / pleomorphic sarcoma",
    "At characteristic sites, search for WDLPS and test MDM2 amplification."
   ],
   [
    "Pleomorphic liposarcoma",
    "Has pleomorphic lipoblasts but typically lacks MDM2/CDK4 amplification; DDLPS with homologous lipoblastic differentiation is amplified."
   ],
   [
    "ASLT/APLT",
    "Usually superficial and MDM2 non-amplified."
   ],
   [
    "Solitary fibrous tumor",
    "STAT6 alone is not specific in this setting; integrate morphology and MDM2 amplification."
   ]
  ],
  "pitfalls": [
   "Sample both fatty and solid components; core biopsy may sample only dedifferentiated area.",
   "Do not use 'low-grade DDLPS'.",
   "Retroperitoneal disease can recur late."
  ],
  "prognosis": [],
  "supplement": [
   "The non-lipogenic component may resemble pleomorphic liposarcoma (\"homologous\" pattern) (Kilpatrick)",
   "Undifferentiated pleomorphic sarcoma is a diagnosis of exclusion; exclude DDLPS first because margins and prognosis differ (Kilpatrick)",
   "Myoid, osteosarcomatous, and chondrosarcomatous differentiation occur (Kilpatrick)",
   "On a small biopsy of a suspected dedifferentiated tumor, \"at least ALT\" is a defensible diagnosis if the non-lipogenic component is doubtful (Kilpatrick)",
   "MDM2/CDK4 amplification occurs at low frequency in some simulators; interpret with morphology (Kilpatrick)"
  ],
  "figs": [
   "ddlps-juxta",
   "ddlps-ups",
   "ddlps-myoid",
   "ddlps-osteo",
   "ddlps-homolog",
   "ddlps-cellular"
  ]
 },
 {
  "id": "myxoid-liposarcoma-mlps",
  "cat": "adipocytic",
  "name": "Myxoid liposarcoma (MLPS)",
  "group": "Malignant",
  "behavior": "Malignant; >5% round-cell component defines higher-grade disease in supplied source",
  "site": "Deep soft tissue of extremities, especially thigh; primary retroperitoneal MLPS is exceedingly rare.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "Lobulated tumor with abundant myxoid stroma, uniform small spindle cells, variable lipoblasts, and delicate arborizing chicken-wire capillaries.",
   "Tumor cells often cluster around capillaries; mucin pools may create microcystic/pulmonary-edema-like areas.",
   "Classic areas are relatively uniform, without substantial atypia or mitotic activity; lipoblasts may be sparse or absent.",
   "Higher-grade MLPS: round-cell areas >5% of tumor, usually with diminished myxoid matrix and increased cellularity; record percentage.",
   "Pure higher-grade areas may mimic other round-cell sarcomas."
  ],
  "ihc": [
   "Strong diffuse nuclear DDIT3 IHC is highly sensitive/specific in source-cited studies and can be an alternative to molecular testing."
  ],
  "molecular": [
   "Most cases harbor FUS::DDIT3; a small subset has EWSR1::DDIT3.",
   "DDIT3 break-apart FISH, RT-PCR, or sequencing can confirm; DDIT3 is more specific than FUS/EWSR1 alone."
  ],
  "differential": [
   [
    "Lipoblastoma",
    "Infant/young child, maturation spectrum and PLAG1 alteration in subset; MLPS is usually deep extremity tumor with DDIT3 fusion."
   ],
   [
    "Lipoblastoma-like tumor",
    "Bland spindle cells/mature adipocytes; lacks DDIT3 rearrangement."
   ],
   [
    "Myxofibrosarcoma",
    "Pleomorphic spindle cells/curvilinear vessels versus uniform MLPS cells/chicken-wire network."
   ],
   [
    "Other round-cell sarcomas",
    "Higher-grade MLPS may be morphologically indistinguishable; demonstrate DDIT3 alteration or diffuse DDIT3 protein."
   ]
  ],
  "pitfalls": [
   "Modest hypercellularity without round-cell morphology is not sufficient for higher-grade MLPS.",
   "Adequate sampling is essential; round-cell percentage is prognostically important.",
   "Metastases may involve soft tissue and bone/spine rather than predominantly lung."
  ],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "pleomorphic-liposarcoma",
  "cat": "adipocytic",
  "name": "Pleomorphic liposarcoma",
  "group": "Malignant",
  "behavior": "High-grade malignant; substantial local recurrence and metastatic risk",
  "site": "Usually deep extremity soft tissue, especially lower limb; also trunk/head-neck; minority subcutaneous.",
  "definition": "",
  "clinical": [],
  "criteria": [],
  "histology": [
   "High-grade sarcoma with variable numbers of unequivocal pleomorphic lipoblasts; number varies within tumor, so extensive sampling is essential.",
   "Non-lipogenic component often resembles UPS, with markedly pleomorphic spindle cells, giant cells, brisk/atypical mitoses, and frequent necrosis.",
   "Myxofibrosarcoma-like areas may occur; approximately one quarter show epithelioid pattern.",
   "Epithelioid areas may mimic poorly differentiated carcinoma, renal clear cell carcinoma, adrenocortical carcinoma, or melanoma."
  ],
  "ihc": [
   "MDM2/CDK4 typically negative, separating from DDLPS with lipoblastic differentiation.",
   "Epithelioid cases may express keratins and Melan-A; use differential-directed panel."
  ],
  "molecular": [
   "No pathognomonic recurrent rearrangement; absence of MDM2 amplification supports distinction from DDLPS."
  ],
  "differential": [
   [
    "DDLPS with homologous lipoblastic differentiation",
    "DDLPS is MDM2-amplified; pleomorphic liposarcoma typically is not."
   ],
   [
    "UPS with entrapped fat",
    "Entrapped adipocytes are not pleomorphic lipoblasts; identify tumor-cell lipid vacuoles indenting atypical nuclei."
   ],
   [
    "Myxofibrosarcoma",
    "Pleomorphic liposarcoma requires pleomorphic lipoblasts."
   ],
   [
    "Carcinoma/melanoma in epithelioid cases",
    "Use keratin, melanocytic and organ-specific markers, and demonstrate pleomorphic lipoblasts."
   ]
  ],
  "pitfalls": [
   "Pleomorphic lipoblasts can be focal; generous sampling is mandatory.",
   "Do not infer DDLPS from pleomorphic lipoblasts alone; MDM2 status and site matter."
  ],
  "prognosis": [],
  "supplement": [
   "Of 159 \"MFH-like\" pleomorphic tumors in one series, 61% had specific differentiation, 12.6% were pseudosarcomas, and 26.4% were unclassifiable (Goldblum)"
  ],
  "figs": [
   "pleo-lps"
  ]
 },
 {
  "id": "myxoid-pleomorphic-liposarcoma",
  "cat": "adipocytic",
  "name": "Myxoid pleomorphic liposarcoma",
  "group": "Malignant",
  "behavior": "Aggressive malignant tumor with poor overall survival",
  "site": "Strong predilection for serosal-lined cavities, especially mediastinum; also abdominopelvic cavity, head/neck, chest wall, trunk, and extremities.",
  "definition": "",
  "clinical": [
   "Usually children and young adults (<30 years), but some cases occur in older adults; no consistent sex predilection",
   "Predominantly arises in the mediastinum; also head and neck, trunk, and limbs (PathologyOutlines)",
   "Often large at diagnosis (deep mass in a serosal-lined cavity, delayed symptoms); may present with a rapidly enlarging mass or pain (PathologyOutlines)",
   "Cases associated with Li-Fraumeni syndrome have been reported (PathologyOutlines)",
   "MRI: large deep mass, low T1 and high T2 signal favoring a myxoid component; imaging is otherwise poorly characterized (PathologyOutlines)"
  ],
  "criteria": [
   "Biphasic tumor: myxoid liposarcoma-like areas plus pleomorphic liposarcoma-like areas (PathologyOutlines)",
   "Absence of FUS/EWSR1::DDIT3 fusion and absence of MDM2 amplification",
   "Supportive immunoprofile: CD34, p16, and p53 positive; RB1 (Rb) loss in most cases; MDM2 and CDK4 negative (PathologyOutlines)"
  ],
  "histology": [
   "Extensively myxoid, relatively hypocellular zones resembling MLPS juxtaposed with hypercellular pleomorphic-liposarcoma-like areas.",
   "Myxoid zones may show pseudocysts, elaborate capillaries, and small lipoblasts, but greater spindling, nuclear irregularity, and hyperchromasia than true MLPS.",
   "Hypercellular areas show severe atypia, bizarre pleomorphic lipoblasts, increased mitoses, and necrosis.",
   "Myxoid areas: poorly to moderately cellular spindle cells with inconspicuous cytoplasm and round-to-oval hyperchromatic nuclei in a myxoid matrix with abundant ramified capillaries; mucin pools are frequent; atypia and pleomorphism are low but usually more prominent than in classic MLPS (PathologyOutlines)",
   "Pleomorphic areas: highly cellular sheets of pleomorphic cells with irregular hyperchromatic nuclei, frequent lipoblasts, brisk mitotic activity, and frequent necrosis (PathologyOutlines)",
   "Lobulated architecture may be seen (PathologyOutlines)"
  ],
  "ihc": [
   "IHC is useful as a supportive panel (the WHO text assigns it no defining role):",
   "Positive: CD34, p16, p53 (PathologyOutlines)",
   "Loss of Rb (RB1) expression in most cases (PathologyOutlines)",
   "Negative: MDM2 and CDK4 (PathologyOutlines)",
   "Interpret together with morphology and with FISH showing no DDIT3 rearrangement and no MDM2 amplification"
  ],
  "molecular": [
   "Widespread loss of heterozygosity with near-haploid or pseudohyperdiploid profiles is characteristic in reported cases.",
   "Absence of FUS/EWSR1::DDIT3 helps exclude conventional MLPS; absence of MDM2 amplification helps exclude myxoid WDLPS/DDLPS.",
   "Frequent loss of chromosome 13 including RB1 (PathologyOutlines)",
   "Array CGH: characteristic whole-chromosome gains (usually 1, 6, 8, 19-21, and X) and losses (2-5, 10, 17, and 22) (PathologyOutlines)",
   "Methylation profiling overlaps with conventional pleomorphic liposarcoma (PathologyOutlines)",
   "KMT2D mutation reported in one case (PathologyOutlines)"
  ],
  "differential": [
   [
    "Myxoid liposarcoma",
    "Conventional MLPS has uniform primitive cells/chicken-wire capillaries/DDIT3 fusion; myxoid pleomorphic tumor has greater atypia and pleomorphic lipoblast-rich high-grade zones."
   ],
   [
    "Pleomorphic liposarcoma with myxoid change",
    "Myxoid pleomorphic tumor more often affects younger patients and serosal cavities and has juxtaposed MLPS-like and pleomorphic areas. Typical pleomorphic liposarcoma occurs in older adults and usually lacks an MLPS-like component; distinction on morphology alone can be subjective but currently does not change management (PathologyOutlines)"
   ],
   [
    "DDLPS with myxoid morphology",
    "DDLPS: older adults, mostly retroperitoneum and lower limb, MDM2 and CDK4 positive with MDM2 amplification; myxoid pleomorphic liposarcoma lacks MDM2 amplification and shows widespread LOH."
   ],
   [
    "Atypical spindle cell / pleomorphic lipomatous tumor",
    "Mainly extremities, low mitotic activity, no necrosis, milder atypia, simpler aCGH profile without the whole-chromosome gains and losses (PathologyOutlines)"
   ]
  ],
  "pitfalls": [
   "Do not diagnose conventional MLPS from myxoid matrix and delicate vessels alone.",
   "Aggressive behavior: adequate sampling and complete excision with negative margins are critical"
  ],
  "prognosis": [
   "Poor overall survival; local recurrence in about 50% and metastasis in 40-100% of cases (PathologyOutlines)",
   "Complete excision with negative margins is the only potentially curative treatment; benefit of chemotherapy or radiotherapy is not well established, and radiotherapy needs caution in Li-Fraumeni syndrome (PathologyOutlines)"
  ],
  "supplement": [],
  "figs": [
   "mpl-he-cd34-p53"
  ]
 },
 {
  "id": "nodular-fasciitis",
  "cat": "fibro",
  "name": "Nodular fasciitis",
  "group": "Reactive / self-limited and pseudoneoplastic",
  "behavior": "Reactive / self-limited and pseudoneoplastic",
  "site": "",
  "definition": "Nodular fasciitis (NF) is a benign mesenchymal neoplasm composed of plump, uniform fibroblastic/myofibroblastic cells that display a tissue culture–like pattern.",
  "clinical": [
   "NF typically develops on the surface of fascia and extends into the subcutis, although occasional cases are intramuscular",
   "Dermal localization is less common"
  ],
  "criteria": [
   "Essential: bland, myofibroblastic spindle cell proliferation with a feathery, tissue culture–like growth pattern",
   "Variably myxoid stroma with microcystic changes",
   "Extravasated red blood cells",
   "Desirable: assessment of USP6 gene rearrangements can be helpful in selected cases"
  ],
  "histology": [
   "NF is composed of plump spindle to stellate cells lacking nuclear hyperchromasia or pleomorphism",
   "Mitotic figures may be plentiful, but atypical forms are not observed",
   "Although the tumor may be highly cellular, it typically exhibits cystic discohesion and myxoid stromal changes, imparting a torn, feathery, or tissue culture–like appearance",
   "Hypercellular areas often show S- or C-shaped fascicles, or a storiform growth pattern",
   "Stromal collagen is usually minimal, though keloidal collagen bundles may be present and occasionally prominent"
  ],
  "ihc": [],
  "molecular": [
   "Molecular testing is usually unnecessary in clinically and histologically typical cases",
   "However, in challenging cases, break-apart USP6 FISH or targeted RNA fusion assays or next-generation sequencing techniques may be used to support the diagnosis",
   "USP6 fusion genes are not identified in all cases of NF, and a negative result does not exclude the diagnosis"
  ],
  "differential": [
   [
    "Myxofibrosarcoma or low-grade myofibroblastic sarcoma",
    "look for infiltrative malignant growth, atypia, and atypical mitoses; USP6 supports nodular fasciitis"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [
   "Peak age 20-40; usually <3 cm; upper extremity, trunk, head and neck (extremities favored except in children) (Kilpatrick)",
   "Well circumscribed but not encapsulated; spontaneous regression can occur (Kilpatrick)",
   "Actin positive, desmin negative; IHC is generally unnecessary (Kilpatrick)",
   "Mitotically active but with no atypical mitoses; avoid overcalling sarcoma on a small, rapidly growing lesion (Kilpatrick)"
  ],
  "figs": [
   "nf-classic",
   "nf-mitoses",
   "nf-myxoid",
   "nf-sma"
  ]
 },
 {
  "id": "proliferative-fasciitis-and-proliferative-myosit",
  "cat": "fibro",
  "name": "Proliferative fasciitis and proliferative myositis",
  "group": "Reactive / self-limited and pseudoneoplastic",
  "behavior": "Reactive / self-limited and pseudoneoplastic",
  "site": "",
  "definition": "Proliferative fasciitis is a subcutaneous benign neoplasm characterized by large ganglion-like cells and plump myofibroblastic cells. Proliferative myositis has the same cellular composition but occurs within skeletal muscle.",
  "clinical": [
   "Proliferative fasciitis develops most frequently in the upper extremities, particularly the forearms, followed by the lower extremities and trunk",
   "Proliferative myositis arises predominantly in the trunk, shoulder girdles, and upper arms, and less often in the thighs"
  ],
  "criteria": [
   "Essential: plump spindle cells admixed with ganglion-like cells",
   "Variable collagenous/myxoid stroma",
   "Subcutaneous/fascial involvement (proliferative fasciitis)",
   "Intramuscular checkerboard growth pattern (proliferative myositis)"
  ],
  "histology": [
   "These cells usually have one nucleus but may have two or three",
   "They may be evenly or irregularly distributed",
   "Mitotic figures are found in both the spindle cells and the ganglion-like cells and may be relatively numerous but are not atypical",
   "The stroma varies from myxoid to collagenous",
   "The lesional borders are typically infiltrative or poorly defined"
  ],
  "ihc": [],
  "molecular": [
   "The neoplastic ganglion-like cells show FOS rearrangement, which is detectable by FISH, whereas the reactive spindle cells lack FOS rearrangement"
  ],
  "differential": [
   [
    "Nodular fasciitis",
    "ganglion-like cells favor proliferative fasciitis/myositis; Checkerboard entrapment of muscle favors proliferative myositis"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [
   "Age 40-70; rapid growth over weeks; about one-third report trauma (Kilpatrick)",
   "Proliferative fasciitis is subcutaneous (forearm, thigh); proliferative myositis is intramuscular (trunk, shoulder, upper arm) (Kilpatrick)",
   "Infiltrates along fibrous septa or between muscle fibers (\"checkerboard\" pattern); ganglion-like cells are actin/desmin negative with INI1 (SMARCB1) retained (Kilpatrick)"
  ],
  "figs": [
   "pf-infiltrative",
   "pf-ganglion",
   "pm"
  ]
 },
 {
  "id": "myositis-ossificans-and-fibro-osseous-pseudotumo",
  "cat": "fibro",
  "name": "Myositis ossificans and fibro-osseous pseudotumor of digits",
  "group": "Reactive / self-limited and pseudoneoplastic",
  "behavior": "Reactive / self-limited and pseudoneoplastic",
  "site": "",
  "definition": "Myositis ossificans and fibro-osseous pseudotumor of digits are self-limited, benign neoplasms composed of spindle cells and osteoblasts associated with bone formation.",
  "clinical": [
   "Myositis ossificans can occur throughout the body, with common sites including trauma-prone areas, such as the elbow, thigh, buttock, and shoulder"
  ],
  "criteria": [
   "Essential: hypercellular fascicles of uniform spindle cells",
   "Admixed woven bone with zonation, being most mature at the periphery"
  ],
  "histology": [
   "Myositis ossificans is characterized by a distinctive zonal architecture",
   "In the center, the lesion is densely cellular, composed of spindle cells oriented randomly or in short intersecting fascicles",
   "The spindle cells have eosinophilic cytoplasm and plump vesicular nuclei with nucleoli",
   "Normal mitoses are often numerous",
   "The stroma is vascular and myxoid and contains fibrin, extravasated erythrocytes, scattered lymphocytes, and osteoclast-like giant cells"
  ],
  "ihc": [],
  "molecular": [
   "Molecular studies for USP6 rearrangement may be useful in the appropriate clinicopathological context"
  ],
  "differential": [
   [
    "Extraskeletal osteosarcoma",
    "orderly peripheral maturation favors myositis ossificans; Malignant osteoid and absent zonation favor osteosarcoma"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [
   "Young athletic adults (20-40) with antecedent trauma; quadriceps, gluteal, and brachialis muscles (Kilpatrick)",
   "Zonation is the key: cellular center, osteoid/woven bone in the middle, mature bone at the periphery; MDM2/CDK4 negative (Kilpatrick)",
   "COL1A1::USP6 fusion is present in a subset (Kilpatrick)",
   "Fibro-osseous pseudotumor of the digits: age 20-30, MDM2/CDK4 absent, most have USP6 rearrangement (Kilpatrick)"
  ],
  "figs": [
   "mo-low",
   "mo-bone",
   "fop"
  ]
 },
 {
  "id": "ischemic-fasciitis",
  "cat": "fibro",
  "name": "Ischemic fasciitis",
  "group": "Reactive / self-limited and pseudoneoplastic",
  "behavior": "Reactive / self-limited and pseudoneoplastic",
  "site": "",
  "definition": "Ischemic fasciitis is a reactive pseudosarcomatous fibroblastic/myofibroblastic proliferation, often associated with prolonged compression of soft tissue overlying bony prominences.",
  "clinical": [
   "Ischemic fasciitis usually arises around the limb girdles, sacral region, and greater trochanter",
   "The chest wall and back may also be affected",
   "Ischemic fasciitis usually develops in the deep subcutis, but involvement of the deep dermis, skeletal muscle, and tendinous tissue can also occur"
  ],
  "criteria": [
   "Essential: zonal appearance with central fibrinoid degeneration and cystic changes",
   "Periphery with granulation tissue–like vascular component",
   "Admixed plump ganglion-like myofibroblasts"
  ],
  "histology": [
   "The histological hallmark of ischemic fasciitis is a distinct zonal appearance",
   "The central part of the lesion is characterized by a hypocellular area of fibrinoid degeneration/necrosis with or without pseudocystic degeneration or infarcted fat",
   "The fibroblastic/myofibroblastic cells vary in size and shape",
   "Fibrosis/fibrohyalinosis or myxoid stromal change, hyalinosis of vessel walls, vessels with fibrin thrombi, an inflammatory infiltrate, and extravasated erythrocytes may be observed",
   "Mitotic activity can be seen, mainly in the granulation tissue–like areas, but is inconspicuous overall"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "Proliferative fasciitis",
    "central fibrinoid necrosis and pseudocystic change with peripheral granulation tissue favor ischemic fasciitis"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [
   "Age 60-80, male predominance; overlies bony prominences in debilitated or immobilized patients (Kilpatrick)",
   "Zonal architecture with central fibrinoid necrosis; may persist or recur (Kilpatrick)"
  ],
  "figs": [
   "if-zoning",
   "if-ganglion"
  ]
 },
 {
  "id": "elastofibroma",
  "cat": "fibro",
  "name": "Elastofibroma",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Elastofibroma is a benign, poorly defined proliferation of fibroelastic tissue with excessive abnormal elastic fibers.",
  "clinical": [
   "Elastofibroma most often arises in the deep soft tissue between the lower scapula and the thoracic wall",
   "It may rarely occur in extrascapular locations, including other parts of the thoracic wall, extremities, limb girdles, neck, eyes, oral cavity, and gastrointestinal tract or other viscera"
  ],
  "criteria": [
   "Essential: a bland, hypocellular fibrofatty tumor with excessive abnormal elastic fibers"
  ],
  "histology": [
   "A focally myxoid matrix is common",
   "Immunohistochemically, the spindle cells are positive for CD34, but negative for SMA, desmin, and S100"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "Desmoid-type fibromatosis",
    "elastofibroma contains characteristic abnormal elastic fibers and mature fat; Desmoid shows sweeping fascicles"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "fibrous-hamartoma-of-infancy",
  "cat": "fibro",
  "name": "Fibrous hamartoma of infancy",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Fibrous hamartoma of infancy (FHI) is a benign soft tissue neoplasm of infants and young children, characterized by an organoid, triphasic morphology composed of bundles of bland fibroblastic/myofibroblastic cells, nodules of primitive mesenchyme, and mature adipose tissue.",
  "clinical": [
   "FHI commonly involves the axillae, trunk, upper extremities, and genital region",
   "Other reported locations include the scalp, foot, hand, orbit, and buttock"
  ],
  "criteria": [
   "Essential: triphasic morphology consisting of fibroblastic/myofibroblastic bundles, primitive mesenchymal nodules, and mature adipose tissue"
  ],
  "histology": [
   "About 25% of cases show areas resembling giant cell fibroblastoma [[Martos-Cabrera L, Sampedro-Ruiz R, Pérez-González YC, et al",
   "Hamartoma fibroso de la infancia: una serie de 21 casos y revisión de la literatura",
   "Actas Dermosifiliogr",
   "2021",
   "112:520–7"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "Lipofibromatosis",
    "the triphasic pattern with primitive mesenchymal nodules favors fibrous hamartoma of infancy"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "fibromatosis-colli",
  "cat": "fibro",
  "name": "Fibromatosis colli",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Fibromatosis colli is a benign, self-limited fibrous proliferation occurring in the sternocleidomastoid muscle of infants. Some cases progress to shortening of the muscle, resulting in torticollis.",
  "clinical": [
   "Fibromatosis colli affects the sternocleidomastoid muscle, with a predilection for the right over the left",
   "Most commonly, the middle or distal third of the muscle body is involved",
   "However, about 15% of cases involve the entire muscle"
  ],
  "criteria": [
   "Essential: fusiform mass in the sternocleidomastoid muscle of infants",
   "Bland fibroblastic proliferation with associated atrophic skeletal muscle"
  ],
  "histology": [
   "Surgical specimens are infrequent, obtained only from the minority of patients requiring tenotomy for persistent torticollis",
   "When histology is obtained, sections demonstrate a paucicellular, scar-like fibroblastic proliferation entrapping skeletal muscle"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "Infantile fibromatosis",
    "sternocleidomastoid-centered lesion in an infant with atrophic entrapped muscle supports fibromatosis colli"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "juvenile-hyaline-fibromatosis",
  "cat": "fibro",
  "name": "Juvenile hyaline fibromatosis",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Juvenile hyaline fibromatosis is a rare autosomal recessive disorder characterized by painful and disfiguring deposits of hyalinized fibrous material in the dermis, subcutaneous soft tissues, gingiva, and viscera.",
  "clinical": [
   "Juvenile hyaline fibromatosis is a multisystem disease that involves the skin, subcutaneous tissue, gingiva, bone, and viscera",
   "Juvenile hyaline fibromatosis typically presents in infancy but can also manifest later in childhood, with more severe cases appearing earlier"
  ],
  "criteria": [
   "Essential: subcutaneous nodules and gingival hypertrophy with abundant hyaline-like material",
   "Desirable: confirmation by germline sequencing of ANTXR2"
  ],
  "histology": [
   "Lesions are characterized by abundant extracellular eosinophilic, non-fibrillar hyaline-like material that obliterates normal tissue structures",
   "The cellular component comprises plump to spindled, uniform fibroblasts, often arranged in cords mimicking vascular spaces",
   "The extracellular matrix deposits are strongly PAS-positive and diastase-resistant"
  ],
  "ihc": [],
  "molecular": [
   "The identification of a pathogenic germline variant mutation in ANTXR2 (4q21.21) confirms the diagnosis"
  ],
  "differential": [
   [
    "Other hyaline deposition disorders",
    "PAS-positive, diastase-resistant extracellular hyaline plus gingival and systemic findings support this syndrome"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "calcifying-fibrous-tumor",
  "cat": "fibro",
  "name": "Calcifying fibrous tumor",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Calcifying fibrous tumor is a benign paucicellular fibroblastic neoplasm with dense stromal collagen, chronic inflammation, and variably prominent psammomatous and/or dystrophic calcification, which often arises on serosal surfaces.",
  "clinical": [
   "In soft tissues, calcifying fibrous tumor may involve subcutaneous fat or deep somatic tissue, and has been reported to occur on the trunk, neck, and extremities",
   "Tumors often arise at serosal sites, specifically pleura, peritoneum, and paratesticular serosal surfaces"
  ],
  "criteria": [
   "Essential: circumscribed hypocellular densely collagenous mass",
   "Scattered bland spindled fibroblasts and a sparse lymphoplasmacytic infiltrate",
   "Desirable: admixed dystrophic or psammomatous calcifications"
  ],
  "histology": [
   "Calcifying fibrous tumor is characteristically a paucicellular circumscribed mass with abundant hyalinized collagen, within which are scattered, bland, long spindled fibroblasts",
   "These lesional cells have pale eosinophilic cytoplasm and are often inconspicuous among the collagen",
   "There may be clefts or cracks within the collagenous stroma",
   "Admixed calcifications may be of dystrophic or psammomatous type and may be abundant or sparse",
   "Around 20% do not have calcifications and may be more difficult to recognize (non-calcifying calcifying fibrous tumor)"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "GIST or inflammatory myofibroblastic tumor",
    "dense hyalinized collagen, psammomatous/dystrophic calcification, and lymphoplasmacytic infiltrate; KIT/DOG1 and ALK are typically negative"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "inclusion-body-fibromatosis",
  "cat": "fibro",
  "name": "Inclusion body fibromatosis",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Inclusion body fibromatosis is a benign, sometimes multicentric, myofibroblastic neoplasm with characteristic eosinophilic intracytoplasmic inclusions.",
  "clinical": [
   "Extradigital examples are reported on the extremities, tongue, and breast"
  ],
  "criteria": [
   "Essential: dermal-based, cytologically bland myofibroblastic proliferation",
   "Eosinophilic intracytoplasmic and paranuclear inclusions"
  ],
  "histology": [
   "Spindle cells have lightly eosinophilic cytoplasm and an elongated, cytologically bland nucleus, and they exhibit low mitotic activity",
   "Cells proliferate in whorls, interlacing short fascicles, or storiform arrays within a variably collagenous dermis",
   "They characteristically grow perpendicular to the epidermis, surround adnexa, and occasionally infiltrate deeper tissues",
   "By immunohistochemistry, the inclusions are commonly highlighted with actin, calponin, and (occasionally) caldesmon"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "Digital fibromatosis without inclusions",
    "the characteristic eosinophilic paranuclear inclusions are the key discriminator"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "fibroma-of-tendon-sheath",
  "cat": "fibro",
  "name": "Fibroma of tendon sheath",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Fibroma of tendon sheath (FTS) is a benign fibroblastic/myofibroblastic spindle cell neoplasm, usually attached to a tendon sheath.",
  "clinical": [
   "FTS typically arises on the flexor tendons of the fingers, most commonly affecting the thumb, index, and middle fingers",
   "Intra-articular involvement, particularly of the knee, elbow, or wrist, is rare"
  ],
  "criteria": [
   "Essential: a paucicellular or moderately cellular collagen-rich lesion with slit-like vessels",
   "Desirable: occurs most often on the finger tendons"
  ],
  "histology": [
   "FTS is well circumscribed and lobulated, composed of bland spindle cells embedded in a collagenous stroma",
   "The cellularity is generally low but can be variable, often increasing towards the periphery of the tumor",
   "Characteristic slit-like, thin-walled vessels are typically present and tend to be more conspicuous at the edges",
   "Degenerative changes, including myxoid or cystic alterations, chondroid or osseous metaplasia, and occasional pleomorphic cells, may be observed",
   "The morphological features of FTS can overlap with those of nodular fasciitis, myofibroma, and desmoplastic fibroma, making the differential diagnosis challenging"
  ],
  "ihc": [],
  "molecular": [
   "The identification of USP6 fusion genes or locus rearrangement may be useful"
  ],
  "differential": [
   [
    "Nodular fasciitis",
    "FTS is collagen-rich and lobulated with slit-like vessels; NF is more myxoid and tissue-culture-like"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "desmoplastic-fibroblastoma",
  "cat": "fibro",
  "name": "Desmoplastic fibroblastoma",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Desmoplastic fibroblastoma is a benign, paucicellular, hypovascular neoplasm composed of bland spindle or stellate fibroblasts within abundant collagenous stroma.",
  "clinical": [
   "The most common sites are the upper arm, shoulder, lower limb, back, and forearm",
   "Tumors may also arise on the hands and feet",
   "The tumor typically presents as an asymptomatic, painless, slow-growing subcutaneous mass, but fascial and skeletal muscle involvement is relatively common"
  ],
  "criteria": [
   "Essential: hypocellular and hypovascular tumor with abundant collagenous stroma",
   "Bland spindled and stellate cells"
  ],
  "histology": [
   "Although well demarcated grossly, most tumors microscopically infiltrate subcutaneous fat, and approximately 25% extend into skeletal muscle",
   "Rare examples are purely intramuscular",
   "The lesions have abundant collagenous or myxocollagenous matrix with hypovascularity",
   "Cellularity ranges from low to moderate, and the neoplastic cells tend to be uniformly distributed within the extracellular matrix",
   "The lesional cells are stellate, bipolar, and spindled, and they have uniform, bland nuclei with distinct small nucleoli"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "Fibroma of tendon sheath",
    "diffuse strong nuclear FOSL1 supports desmoplastic fibroblastoma; FTS more often has slit-like vessels"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "myofibroblastoma",
  "cat": "fibro",
  "name": "Myofibroblastoma",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Myofibroblastoma is a benign neoplasm composed of myofibroblastic cells and bands of hyalinized collagen, with a variable adipocytic component.",
  "clinical": [
   "Approximately half of cases occur in the inguinal/groin area, including the vulva/vagina, perineum, and scrotum",
   "However, there is a wide anatomical distribution, including trunk/axilla, breast, extremities, abdominal cavity, retroperitoneum, and viscera",
   "The majority are superficial/subcutaneous"
  ],
  "criteria": [
   "Essential: haphazardly intersecting short fascicles of bland spindle cells",
   "Bands of hyalinized collagen",
   "Variable adipocytic component",
   "Desirable: expression of CD34 and/or desmin"
  ],
  "histology": [
   "Tumors are unencapsulated and generally well circumscribed",
   "The spindle cells are arranged in variably sized short fascicles, with interspersed broad bands of hyalinized collagen or (less commonly) ropy collagen",
   "Scattered mast cells are often present",
   "Tumors may vary from markedly cellular to paucicellular and hyalinized and usually contain admixed mature adipocytes, which can range from rare to occasionally the dominant component",
   "Schwannoma-like palisading, focal epithelioid or round cell morphology, or degenerative-type nuclear atypia (enlarged hyperchromatic nuclei and multinucleation) can occur"
  ],
  "ihc": [],
  "molecular": [
   "Loss of RB1 can be demonstrated by FISH, although this is usually not necessary to establish the diagnosis"
  ],
  "differential": [
   [
    "Cellular angiofibroma and spindle cell lipoma",
    "overlap in the RB1-deleted family; Integrate site, vessels, collagen, adipocytes, desmin and CD34"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "calcifying-aponeurotic-fibroma",
  "cat": "fibro",
  "name": "Calcifying aponeurotic fibroma",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Calcifying aponeurotic fibroma (CAF) is a benign neoplasm with a propensity to arise in the soft tissues of the hands and feet in children and adolescents, characterized by alternating zones of bland spindle cells and less cellular, partly calcified zones with plump to epithelioid cells.",
  "clinical": [
   "CAF arises most commonly on the palmar surfaces of the hands and fingers, followed by the plantar surfaces of the feet and toes",
   "Wrists and ankles are less commonly involved"
  ],
  "criteria": [
   "Essential: geographical areas of calcified matrix surrounded by palisading epithelioid fibroblasts",
   "Interspersed bland spindle cells in a collagenous stroma"
  ],
  "histology": [
   "The cellular component has a fibromatosis-like appearance with infiltration of adjacent soft tissue components",
   "Entrapment of nerves and vessels may be seen",
   "The cells show no nuclear atypia or mitotic activity",
   "The cells are often arranged around the calcifications",
   "Osteoclast-type giant cells are frequently seen in these areas, and osseous metaplasia has been described"
  ],
  "ihc": [],
  "molecular": [
   "Detection of the FN1::EGF gene fusion may be helpful in cases of CAF lacking calcification, although this is not required for routine diagnosis as most cases display the salient features"
  ],
  "differential": [
   [
    "Fibromatosis or soft-tissue chondroma",
    "alternating cellular spindle zones and calcified epithelioid-cell foci support calcifying aponeurotic fibroma"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "smad3-rearranged-fibroblastic-tumor",
  "cat": "fibro",
  "name": "SMAD3-rearranged fibroblastic tumor",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "SMAD3-rearranged fibroblastic tumor is a benign spindle cell neoplasm with EWSR1::SMAD3 fusion and a predilection for superficial acral sites, characterized by alternating cellular fascicles and hyalinized areas.",
  "clinical": [
   "Tumors are superficially located within dermis and/or subcutaneous fat",
   "These lesions occur on the extremities with a large majority located in the hands and feet"
  ],
  "criteria": [
   "Essential: superficial acral nodule",
   "Short intersecting cellular fascicles of bland spindle cells with variably hyalinized areas",
   "Desirable: immunoreactivity for ERG",
   "EWSR1::SMAD3 fusion or EWSR1 gene rearrangement in select cases"
  ],
  "histology": [
   "The tumors are typically well demarcated but show infiltration into subcutaneous fat",
   "Superficial cases may directly abut the epidermis",
   "The tumors consist of short intersecting cellular fascicles of monomorphic fibroblastic spindle cells lacking nuclear pleomorphism, hyperchromasia, or prominent nucleoli",
   "Mitotic activity is typically low",
   "The stroma is either collagenous or myxoid"
  ],
  "ihc": [],
  "molecular": [
   "The EWSR1::SMAD3 fusion or EWSR1 gene rearrangement may be confirmed by molecular methods"
  ],
  "differential": [
   [
    "Other superficial acral spindle-cell tumors",
    "correlate the characteristic morphology with SMAD3 rearrangement; Avoid diagnosis by CD34/ERG alone"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "prrx1-rearranged-fibroblastic-tumor",
  "cat": "fibro",
  "name": "PRRX1-rearranged fibroblastic tumor",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "PRRX1-rearranged fibroblastic tumor is a benign spindle cell neoplasm characterized by PRRX1 rearrangements, most often with NCOA1.",
  "clinical": [
   "Tumors most commonly arise in subcutaneous tissue of the trunk or proximal extremities, with a smaller subset presenting in the head and neck",
   "Rare dermal and intramuscular cases have been reported"
  ],
  "criteria": [
   "Essential: a paucicellular, circumscribed, bland spindle cell neoplasm",
   "Hyalinized stroma with variably wire-like and ropy collagen",
   "Prominent ectatic and irregular vascular spaces",
   "Demonstration of PRRX1 rearrangement"
  ],
  "histology": [
   "Tumors present as a circumscribed, occasionally multilobular mass with elongated, irregular, and ectatic vascular spaces evident at low magnification",
   "Closer inspection shows a predominantly paucicellular neoplasm composed of bland spindle cells arranged haphazardly or in short fascicles within a hyalinized background",
   "Focal increased cellularity, myxoid/edematous stromal change, or dense eosinophilic ropy or wire-like collagen are often appreciated",
   "Tumors with KMT2D alterations appear to have especially prominent perivascular hyalinization, and a subset of superficial cases may show scattered clusters of pigmented dendritic cells",
   "The tumor cells have monomorphic ovoid nuclei with small nucleoli and scant pale cytoplasm with tapering processes"
  ],
  "ihc": [],
  "molecular": [
   "Identification of a PRRX1 rearrangement helps differentiate this tumor from other fibroblastic neoplasms"
  ],
  "differential": [
   [
    "Desmoplastic fibroblastoma and fibroma of tendon sheath",
    "compare cellularity, collagen pattern, site, and defining molecular findings"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "angiomyofibroblastoma",
  "cat": "fibro",
  "name": "Angiomyofibroblastoma",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Angiomyofibroblastoma is a benign superficial myofibroblastic neoplasm with a predilection for the vulva and vagina.",
  "clinical": [
   "Virtually all cases arise in pelviperineal subcutaneous tissue, with the majority arising in the vulva",
   "About 10–15% of cases occur in the vagina"
  ],
  "criteria": [
   "Essential: bland round to spindle cells in a perivascular distribution",
   "Prominent small to medium vessels"
  ],
  "histology": [
   "Angiomyofibroblastoma is generally well demarcated by a thin fibrous pseudocapsule from surrounding soft tissue",
   "At low magnification, tumors show alternating hypocellular and hypercellular areas and prominent small to medium-sized thin-walled vessels",
   "Thick-walled, often hyalinized vessels, can be seen",
   "The tumor cells, which are set in a variably myxedematous to fibrous stroma and typically concentrated around the vasculature, are round to spindle-shaped, with eosinophilic cytoplasm",
   "Binucleated and multinucleated tumor cells may occur"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "Cellular angiofibroma",
    "angiomyofibroblastoma has alternating cellularity and perivascular clustering; Cellular angiofibroma has thick-walled vessels"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "cellular-angiofibroma",
  "cat": "fibro",
  "name": "Cellular angiofibroma",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Cellular angiofibroma is a benign, cellular, and richly vascularized fibroblastic neoplasm that usually arises in the superficial soft tissues of the vulvovaginal, inguinoscrotal, or paratesticular regions.",
  "clinical": [
   "Cellular angiofibromas typically arise in the superficial soft tissues of the vulvovaginal, inguinoscrotal, or paratesticular regions",
   "Rare examples have been described at other sites, including oral mucosa, anorectal region, orbit, male pelvis, prostate, and subcutaneous tissue of the chest wall"
  ],
  "criteria": [
   "Essential: bland spindle cells",
   "Short bundles of delicate collagen fibers",
   "And numerous small to medium-sized thick-walled vessels",
   "Variable adipocytic component"
  ],
  "histology": [
   "The tumors are generally well circumscribed",
   "Poorly marginated, infiltrative tumors occur rarely in men",
   "The spindle cell component is randomly distributed throughout the lesion, occasionally with a fascicular arrangement or nuclear palisading",
   "Spindle cells have short, oval to fusiform nuclei with inconspicuous nucleoli and scant, palely eosinophilic cytoplasm with poorly defined borders",
   "Mitoses are generally sparse, but they can be more frequent in some cases"
  ],
  "ihc": [],
  "molecular": [
   "Deletion of RB1, located in chromosome band 13q14, can be detected by FISH or other molecular methods but is usually not required for diagnosis"
  ],
  "differential": [
   [
    "Angiomyofibroblastoma and solitary fibrous tumor",
    "thick-walled hyalinized vessels favor cellular angiofibroma; STAT6 supports solitary fibrous tumor"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "angiofibroma-of-soft-tissue",
  "cat": "fibro",
  "name": "Angiofibroma of soft tissue",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Angiofibroma of soft tissue is a benign fibroblastic neoplasm composed of uniform spindle cells with abundant fibromyxoid stroma and a prominent network of branching, thin-walled blood vessels.",
  "clinical": [
   "Angiofibroma of soft tissue typically arises in the lower extremity, sometimes involving or adjacent to the knee",
   "Unusual anatomical locations include the upper extremity, back, abdominal wall, pelvic cavity, and breast"
  ],
  "criteria": [
   "Essential: bland and uniform short spindle cells",
   "Variably myxoid or collagenous stroma",
   "Prominent small, thin-walled branching blood vessels",
   "Desirable: AHRR or NCOA2 gene rearrangements in select cases"
  ],
  "histology": [
   "Angiofibroma of soft tissue is composed of uniform bland spindle cells in a variably myxoid to collagenous stroma with a prominent vascular network",
   "The lesions are mostly well circumscribed",
   "The architecture is vaguely lobulated, with alternating myxoid and collagenous areas and regional variation in cellularity",
   "The neoplastic spindle cells have inconspicuous palely eosinophilic cytoplasm and short ovoid or tapering nuclei, with irregular nuclear contours, fine chromatin, and indistinct nucleoli",
   "Cytological atypia and nuclear hyperchromasia are generally absent"
  ],
  "ihc": [],
  "molecular": [
   "Detection of AHRR or NCOA2 rearrangement or AHRR::NCOA2 gene fusion (or other rare variant fusion) supports the diagnosis, but it is generally not required"
  ],
  "differential": [
   [
    "Solitary fibrous tumor",
    "delicate branching vessels and bland short spindle cells; STAT6 nuclear staining favors solitary fibrous tumor"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "nuchal-type-fibroma",
  "cat": "fibro",
  "name": "Nuchal-type fibroma",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Nuchal-type fibroma is a benign fibroblastic proliferation that commonly arises in the posterior neck in middle-aged adults.",
  "clinical": [
   "Nuchal-type fibroma is a superficial lesion that occurs in the dermis and subcutis",
   "Although the majority arise in the posterior neck (70%), they may occur at extranuchal sites, including the upper back, shoulder, head, extremities, and buttock"
  ],
  "criteria": [
   "Essential: a hypocellular collagenous lesion with bland fibroblasts",
   "Entrapped adipose tissue and small nerve bundles",
   "Typically arising at the posterior aspect of neck in adults"
  ],
  "histology": [
   "Entrapped normal structures, including adipose tissue, skeletal muscle, and nerves, may be seen",
   "Many nuchal-type fibromas contain a localized proliferation of small nerves, in some cases similar to those in traumatic neuroma",
   "This feature is usually absent in Gardner fibroma, which may otherwise be morphologically indistinguishable from nuchal-type fibroma",
   "By immunohistochemistry, the stromal fibroblasts are positive for CD34 and negative for β-catenin (absent nuclear staining), SMA, and desmin"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "Desmoplastic fibroblastoma",
    "nuchal-type fibroma is markedly hypocellular and entraps fat and nerve bundles"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "acral-fibromyxoma",
  "cat": "fibro",
  "name": "Acral fibromyxoma",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Acral fibromyxoma is a benign fibroblastic neoplasm with a marked predilection for the periungual region of the digits.",
  "clinical": [
   "Acral fibromyxoma shows a strong predilection for the periungual and subungual regions of the fingers and toes",
   "Other areas of the hands and feet, ankles, wrists, lower legs, and thighs are affected rarely"
  ],
  "criteria": [
   "Essential: acral, usually periungual location",
   "Lobulated architecture with storiform or fascicular growth",
   "Bland spindle cells in a variably myxoid or collagenous matrix"
  ],
  "histology": [
   "Acral fibromyxomas present in the dermis and subcutis as lobulated tumors, occasionally with a polypoid growth and surrounding epidermal collarettes",
   "Most tumors show an infiltrative growth pattern, with rare invasion of underlying bone",
   "The tumors are composed of bland-appearing spindled or stellate cells arranged loosely in a variably myxoid or collagenous stroma",
   "Alternating myxoid and hyaline zones with wavy fascicles of collagen fibers are frequent",
   "Scattered multinucleated cells may be present"
  ],
  "ihc": [],
  "molecular": [
   "The tumors show deletion of the RB1 gene, but demonstration of this is not required"
  ],
  "differential": [
   [
    "Superficial acral fibromyxoma versus myxoid DFSP",
    "assess CD34, architecture, and infiltrative pattern"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "gardner-fibroma",
  "cat": "fibro",
  "name": "Gardner fibroma",
  "group": "Benign fibroblastic / myofibroblastic",
  "behavior": "Benign fibroblastic / myofibroblastic",
  "site": "",
  "definition": "Gardner fibroma is a benign plaque-like neoplasm composed of coarse, haphazardly arranged collagen bundles with sparsely interspersed fibroblasts, often associated with familial adenomatous polyposis (FAP).",
  "clinical": [
   "These tumors typically present as painless mass-forming lesions"
  ],
  "criteria": [
   "Essential: plaque-like mass in the paraspinal region or trunk of young children",
   "Haphazard arrangement of coarse collagen fibers with clefts or cracks and few inconspicuous spindle cells",
   "Desirable: expression of CD34 and nuclear β-catenin"
  ],
  "histology": [
   "A helpful diagnostic feature is entrapment of adjacent adipose tissue and neurovascular bundles at the edge of the lesion",
   "Rare tumors may show abundant intralesional adipose tissue",
   "By immunohistochemistry, CD34 is almost always positive, whereas SMA is negative",
   "Nuclear accumulation of β-catenin is often observed, particularly in cases associated with FAP"
  ],
  "ihc": [],
  "molecular": [
   "Although not necessary for diagnosis, identification of germline APC variants can have important implications for surgical and long-term case management"
  ],
  "differential": [
   [
    "Desmoid fibromatosis",
    "Gardner fibroma is hypocellular with coarse haphazard collagen; Desmoid is more cellular with sweeping fascicles"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "palmar-fibromatosis-and-plantar-fibromatosis",
  "cat": "fibro",
  "name": "Palmar fibromatosis and plantar fibromatosis",
  "group": "Fibromatoses",
  "behavior": "Fibromatoses",
  "site": "",
  "definition": "Palmar and plantar fibromatoses are benign nodular fibroblastic/myofibroblastic proliferations typically arising in the volar aspect of the hands and fingers or involving plantar aponeuroses, respectively.",
  "clinical": [
   "Palmar fibromatosis preferentially involves the volar or flexor aspect of the hands and is bilateral in as many as 50% of cases"
  ],
  "criteria": [
   "Essential: bland, variably cellular nodular proliferation of spindled fibroblasts/myofibroblasts",
   "Collagenous stroma",
   "Involvement of aponeurosis and variably subcutis and dermis in the palmar and plantar aspect"
  ],
  "histology": [
   "Typically, tumors involve a thickened palmar/plantar tendon or aponeurosis, forming single to multiple discontinuous, moderately cellular spindle cell nodules in a collagenous stroma",
   "Morphologically, there are three phases of growth (proliferative, involutional, and late-stage)",
   "Some plantar lesions are hypercellular and mitotically active and mimic spindle cell sarcomas, but they lack atypia",
   "Mitotic activity may be prominent in pediatric examples",
   "Occasionally, particularly plantar lesions show interspersed multinucleated cells"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "Scar or reactive fibrous proliferation",
    "nodular fascicular proliferation in palmar/plantar fascia supports fibromatosis"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "desmoid-fibromatosis",
  "cat": "fibro",
  "name": "Desmoid fibromatosis",
  "group": "Fibromatoses",
  "behavior": "Fibromatoses",
  "site": "",
  "definition": "Desmoid fibromatosis is an intermediate, locally aggressive, deep-seated myofibroblastic neoplasm with infiltrative growth and a propensity for local recurrence.",
  "clinical": [
   "Desmoid fibromatosis is most commonly diagnosed in the extremities (30–40% of cases)",
   "Lesions also occur in the retroperitoneum or abdominal cavity (15%), abdominal wall (20%), and chest wall (10–15%)"
  ],
  "criteria": [
   "Essential: long, sweeping fascicles of bland myofibroblasts",
   "Infiltrative growth",
   "Desirable: nuclear β-catenin expression",
   "CTNNB1 variant in select cases"
  ],
  "histology": [
   "Desmoid fibromatosis is characterized by long, sweeping fascicles of bland fibroblasts and myofibroblasts with infiltration into surrounding soft tissues",
   "The fascicles typically span an entire 10× objective field, and lymphoid aggregates are often appreciated at the advancing edge of the lesion",
   "The tumor cells demonstrate pale eosinophilic cytoplasm and lack nuclear hyperchromasia or cytological atypia",
   "Thin-walled blood vessels, occasionally with a gaping or staghorn appearance, are often prominent with variable perivascular edema",
   "Mitotic figures are variable, but atypical mitoses are lacking"
  ],
  "ihc": [],
  "molecular": [
   "Not specified in the supplied source."
  ],
  "differential": [
   [
    "Scar, nodular fasciitis, and low-grade fibromyxoid sarcoma",
    "long sweeping bland fascicles with infiltrative growth; Nuclear beta-catenin/CTNNB1 supports desmoid"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "lipofibromatosis",
  "cat": "fibro",
  "name": "Lipofibromatosis",
  "group": "Fibromatoses",
  "behavior": "Fibromatoses",
  "site": "",
  "definition": "Lipofibromatosis (LPF) is an intermediate, locally aggressive pediatric soft tissue neoplasm with a predilection for the hands and feet; it is composed of an admixture of mature fat, short fascicles of bland spindle cells, and lipoblast-like cells in the interface between these components.",
  "clinical": [
   "LPF preferentially involves the hands and feet, although it can also occur at other locations such as the trunk and the head and neck",
   "LPF typically presents as a slow-growing, poorly demarcated subcutaneous mass, which can also involve skeletal muscle"
  ],
  "criteria": [
   "Essential: an admixture of mature fat, short fascicles of bland spindle cells and lipoblast-like cells",
   "Infiltrative margins",
   "Most often in the hands and feet of young children"
  ],
  "histology": [
   "Lipofibromatosis is composed of mature adipose tissue traversed by cellular fascicles of spindle cells with bland, uniform, elongated nuclei",
   "Fat usually forms a major proportion of the lesion",
   "In newborn patients, the fat lobules may have an immature appearance with myxoid matrix",
   "Small collections of univacuolated cells may be present in the fibroblastic component, where melanin-laden cells have occasionally been documented",
   "Lipofibromatosis entraps subcutaneous tissue and sometimes skeletal muscle"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "Fibrous hamartoma of infancy",
    "lipofibromatosis is predominantly infiltrative spindle cells admixed with fat, without the classic triphasic pattern"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "giant-cell-fibroblastoma",
  "cat": "fibro",
  "name": "Giant cell fibroblastoma",
  "group": "Intermediate / locally aggressive",
  "behavior": "Intermediate / locally aggressive",
  "site": "",
  "definition": "Giant cell fibroblastoma (GCF) is a locally aggressive fibroblastic neoplasm, closely related to dermatofibrosarcoma protuberans (DFSP), arising primarily in children and characterized by the presence of multinucleated giant cells and pseudovascular spaces.",
  "clinical": [
   "GCF is preferentially located in superficial soft tissues of the trunk and (more rarely) the extremities, and the head and neck region",
   "GCF rarely involves superficial skeletal muscles"
  ],
  "criteria": [
   "Essential: spindle cells and scattered multinucleated cells, often lining pseudovascular spaces",
   "Infiltrative margins within dermis and subcutaneous fat",
   "Hypocellular lesion with myxoid or collagenous stroma",
   "Desirable: COL1A1::PDGFB fusion in select cases"
  ],
  "histology": [
   "GCF is a dermal and subcutaneous tumor, rarely involving skeletal muscle",
   "Classic GCF infiltrates the subcutaneous fat with a honeycomb pattern and spare cutaneous adnexal structures",
   "This neoplasm is usually hypocellular, composed of loose fascicles of wavy spindle cells in a myxoid to collagenous stroma",
   "Numerous pleomorphic mononucleated and multinucleated giant cells are also present",
   "Tumor cells display an amphophilic cytoplasm and oval hyperchromatic nuclei"
  ],
  "ihc": [],
  "molecular": [
   "The identification of t(17",
   "22) Is useful in non-classic cases"
  ],
  "differential": [
   [
    "DFSP",
    "giant cell fibroblastoma has pseudovascular spaces and multinucleated giant cells; Both may show COL1A1::PDGFB"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "dermatofibrosarcoma-protuberans",
  "cat": "fibro",
  "name": "Dermatofibrosarcoma protuberans",
  "group": "Intermediate / locally aggressive",
  "behavior": "Intermediate / locally aggressive",
  "site": "",
  "definition": "Dermatofibrosarcoma protuberans (DFSP) is a superficial, intermediate, locally aggressive spindle cell neoplasm with a diffusely infiltrative, storiform growth pattern. Fibrosarcomatous DFSP is characterized by a fascicular growth pattern, increased mitotic activity, and metastatic potential.",
  "clinical": [
   "These tumors show a predilection for the trunk and the proximal extremities, followed by the head and neck region",
   "Involvement of the genital area, the breast, and acral sites is less common"
  ],
  "criteria": [
   "Essential: storiform architecture and uniform spindle cell morphology",
   "Diffusely infiltrative growth with a honeycomb pattern in the subcutis",
   "For fibrosarcomatous DFSP: fascicular architecture with increased mitotic activity",
   "Desirable: expression of CD34"
  ],
  "histology": [
   "Classic DFSP DFSP is a dermal-based tumor typically showing additional diffuse infiltration of subcutaneous adipose tissue, giving rise to the characteristic honeycomb appearance",
   "The tumor is composed of cytologically uniform spindled cells containing plump or elongated wavy nuclei, arranged in storiform, whorled, or cartwheel growth patterns",
   "Cytological atypia is minimal and mitotic activity is low",
   "The collagenous stroma contains small blood vessels",
   "The superficial portion of the neoplasm may be less cellular, causing considerable challenges in the differential diagnosis on small biopsies"
  ],
  "ihc": [],
  "molecular": [
   "However, the COL1A1::PDGFB fusion may be cryptic in about 2% of cases, and another 2% of cases harbour alternative fusions involving PDGFD"
  ],
  "differential": [
   [
    "Dermatofibroma",
    "DFSP shows honeycomb infiltration of subcutaneous fat and diffuse CD34; Dermatofibroma is usually more circumscribed and factor XIIIa-positive"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "solitary-fibrous-tumor",
  "cat": "fibro",
  "name": "Solitary fibrous tumor",
  "group": "Intermediate / locally aggressive",
  "behavior": "Intermediate / locally aggressive",
  "site": "",
  "definition": "Solitary fibrous tumor (SFT) is an intermediate, rarely metastasizing fibroblastic neoplasm characterized by bland spindle cell morphology; a patternless growth pattern; a prominent branching, thin-walled, dilated (staghorn) vasculature; and NAB2::STAT6 gene fusion.",
  "clinical": [
   "SFTs may occur at any anatomical site, including superficial and deep soft tissues and within visceral organs and bone",
   "About 30–40% of extrapleural, extrameningeal SFTs arise in the extremities",
   "30–40% Arise in deep soft tissues, the abdominal cavity, the pelvis, or the retroperitoneum"
  ],
  "criteria": [
   "Essential: spindled to ovoid cells in a patternless architecture with prominent branching and hyalinized vasculature",
   "Variable stromal collagen deposition",
   "Desirable: STAT6 expression by immunohistochemistry"
  ],
  "histology": [
   "A prominent branching, frequently dilated vascular network is often present (termed staghorn or hemangiopericytomatous)",
   "Scattered smaller or medium-sized hyalinized blood vessels may also be identified",
   "Morphological patterns correlate with the NAB2::STAT6 fusion variant",
   "SFTs most often have low mitotic counts, without substantial nuclear pleomorphism or necrosis",
   "By immunohistochemistry, SFT typically shows strong and diffuse expression of CD34 and nuclear STAT6"
  ],
  "ihc": [],
  "molecular": [
   "NAB2::STAT6 gene fusions are pathognomonic of SFT, and STAT6 immunohistochemistry is a sensitive and specific surrogate for all fusion types"
  ],
  "differential": [
   [
    "Synovial sarcoma and other CD34-positive spindle tumors",
    "patternless architecture, branching vessels, and nuclear STAT6 support solitary fibrous tumor"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "inflammatory-myofibroblastic-tumor",
  "cat": "fibro",
  "name": "Inflammatory myofibroblastic tumor",
  "group": "Intermediate / locally aggressive",
  "behavior": "Intermediate / locally aggressive",
  "site": "",
  "definition": "Inflammatory myofibroblastic tumor (IMT) is an intermediate, rarely metastasizing myofibroblastic neoplasm composed of plump spindle cells accompanied by an inflammatory infiltrate of plasma cells, lymphocytes, and/or eosinophils.",
  "clinical": [
   "Unusual locations include somatic soft tissues, pancreas, liver, CNS, and placenta"
  ],
  "criteria": [
   "Essential: fascicles of plump spindle cells with inflammatory infiltrate and a variable collagenous or myxoid stroma",
   "Desirable: expression of ALK",
   "ALK, ROS1, RET, NTRK, or other gene rearrangements, in selected cases"
  ],
  "histology": [
   "The morphology of IMT can be heterogeneous",
   "Spindled fibroblastic-myofibroblastic cells and inflammatory cells form three basic histological patterns",
   "The second is a hypercellular pattern, which is characterized by a compact fascicular spindle cell proliferation with variable myxoid and collagenous stroma and inflammatory infiltrate",
   "Dystrophic calcifications and osseous metaplasia are occasionally seen",
   "One or more patterns are often seen within a single tumor"
  ],
  "ihc": [],
  "molecular": [
   "In addition to immunohistochemical detection of ALK protein, molecular assays for ALK may be used to confirm the diagnosis but are generally not required",
   "Exceptional situations such as inversion of ALK on the same chromosome arm may lead to a false negative FISH result",
   "In ALK-negative cases, immunohistochemistry for ROS1 and pan-TRK and/or molecular tests for non-ALK gene rearrangements may be useful"
  ],
  "differential": [
   [
    "Nodular fasciitis and reactive inflammation",
    "myofibroblastic spindle cells with lymphoplasmacytic infiltrate; Kinase fusion testing supports IMT"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "low-grade-myofibroblastic-sarcoma",
  "cat": "fibro",
  "name": "Low-grade myofibroblastic sarcoma",
  "group": "Malignant",
  "behavior": "Malignant",
  "site": "",
  "definition": "Low-grade myofibroblastic sarcoma (LGMS) is an intermediate, rarely metastasizing spindle cell neoplasm with mild nuclear variability and a diffusely infiltrative growth pattern.",
  "clinical": [
   "There is a wide anatomical distribution"
  ],
  "criteria": [
   "Essential: diffusely infiltrative growth",
   "Cellular fascicles of spindle cells with pale eosinophilic cytoplasm",
   "Nuclear atypia",
   "Desirable: variable expression of SMA and/or desmin"
  ],
  "histology": [
   "Histologically, LGMSs are characterized by a diffusely infiltrative growth pattern",
   "In deep neoplasms, cells often grow between individual skeletal muscle fibers",
   "The cytoplasm is sparser and less brightly eosinophilic than that of smooth muscle neoplasms",
   "More rarely, tumors are hypocellular, with more prominent, sometimes hyalinized, collagenous stroma",
   "Mitotic activity is present, while necrosis is relatively rare"
  ],
  "ihc": [],
  "molecular": [
   "There are no specific genetic or molecular markers"
  ],
  "differential": [
   [
    "Nodular fasciitis and desmoid fibromatosis",
    "infiltrative growth with cytologic atypia and mitotic activity favors sarcoma"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "superficial-cd34-positive-pleomorphic-fibroblast",
  "cat": "fibro",
  "name": "Superficial CD34-positive pleomorphic fibroblastic tumor",
  "group": "Malignant",
  "behavior": "Malignant",
  "site": "",
  "definition": "Superficial CD34-positive pleomorphic fibroblastic tumor is an intermediate, rarely metastasizing neoplasm of the skin and subcutis, characterized by spindled cells with abundant, granular to glassy eosinophilic cytoplasm, marked nuclear pleomorphism, a low mitotic count, and diffuse CD34 expression.",
  "clinical": [
   "This tumor most frequently occurs in the lower extremities, especially thigh, followed by arm, buttock, shoulder, and (rarely) vulva",
   "This tumor typically presents as a slow-growing, painless mass of superficial soft tissues"
  ],
  "criteria": [
   "Essential: superficial location",
   "Spindle cells with granular to glassy eosinophilic cytoplasm",
   "Marked nuclear pleomorphism but a low mitotic count",
   "Diffuse CD34 expression"
  ],
  "histology": [
   "Lipidized tumor cells are commonly present",
   "The neoplastic cells show moderate to marked nuclear pleomorphism, often with bizarre, hyperchromatic nuclei containing prominent nucleoli and intranuclear cytoplasmic pseudoinclusions",
   "Despite these alarming nuclear features, mitotic activity is very low, and necrosis is rarely seen",
   "A mixed inflammatory cell infiltrate is often present",
   "There is morphological overlap with tumors reported as PRDM10-rearranged soft tissue tumors"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "Atypical fibroxanthoma/pleomorphic dermal sarcoma and DFSP",
    "superficial dermal location, pleomorphism, and CD34 expression guide distinction"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "myxoinflammatory-fibroblastic-sarcoma",
  "cat": "fibro",
  "name": "Myxoinflammatory fibroblastic sarcoma",
  "group": "Malignant",
  "behavior": "Malignant",
  "site": "",
  "definition": "Myxoinflammatory fibroblastic sarcoma is an intermediate, rarely metastasizing neoplasm showing both a predilection for acral sites and variably myxoid and cellular areas with bland spindle cells, a prominent inflammatory infiltrate, and scattered large polygonal cells with macronucleoli.",
  "clinical": [
   "The tumor presents most often in the acral sites: hands, fingers, and feet, more often on dorsal sides",
   "Rarely it presents in the proximal parts of extremities and trunk wall"
  ],
  "criteria": [
   "Essential: variably myxoid and cellular areas with bland spindle cells, a prominent inflammatory infiltrate, and scattered large polygonal cells with macronucleoli"
  ],
  "histology": [
   "The tumor contains large polygonal cells with nuclear pleomorphism, pseudoinclusions, and large eosinophilic nucleoli, potentially mimicking Hodgkin cells",
   "Vacuolated pseudolipoblasts and mildly atypical spindle cells are often seen",
   "There is a prominent stromal lymphoplasmacytic and neutrophilic inflammatory component",
   "Cellularity is moderate to high in half of the cases",
   "Stroma is mostly collagenous, usually with at least focal myxoid areas"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "Tenosynovial giant cell tumor and acral fibromyxoma",
    "bizarre virocyte-like cells in myxoinflammatory stroma favor MIFS"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "nodular-necrotizing-fibroblastic-tumor",
  "cat": "fibro",
  "name": "Nodular necrotizing fibroblastic tumor",
  "group": "Malignant",
  "behavior": "Malignant",
  "site": "",
  "definition": "Nodular necrotizing fibroblastic tumor is a superficial mesenchymal neoplasm composed of epithelioid cells with a brisk inflammatory infiltrate and, in many cases, central necrosis.",
  "clinical": [
   "Tumors tend to occur in the skin and subcutis of the limbs, trunk, or acral sites, the latter of which account for less than half of cases",
   "No bone involvement has been reported so far"
  ],
  "criteria": [
   "Essential: well-defined nodules of neoplastic cells with surrounding and/or admixed inflammation",
   "Tumor cells with copious, eosinophilic to amphophilic cytoplasm and enlarged, vesicular nuclei with prominent nucleoli",
   "Often central necrosis",
   "Desirable: evidence of YAP1::MAML2 fusion"
  ],
  "histology": [
   "Nodular necrotizing fibroblastic tumor shows a nodular or multilobular growth pattern",
   "Tumor lobules are sometimes separated by fibrous septa showing florid lymphoplasmacytic inflammation",
   "Some lobules show central necrosis",
   "The neoplastic cells are large, with copious, dense, amphophilic to eosinophilic cytoplasm, usually with emperipolesis of inflammatory cells",
   "The nuclei are large and vesicular, with prominent red nucleoli"
  ],
  "ihc": [],
  "molecular": [
   "Identification of YAP1::MAML2 fusion can be helpful"
  ],
  "differential": [
   [
    "",
    "Inflammatory myofibroblastic tumor and other inflammatory spindle-cell lesions: assess nodular necrosis, cytologic features, and defining molecular findings"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "infantile-fibrosarcoma",
  "cat": "fibro",
  "name": "Infantile fibrosarcoma",
  "group": "Malignant",
  "behavior": "Malignant",
  "site": "",
  "definition": "Infantile fibrosarcoma (IFS) is a locally aggressive fibroblastic tumor, most frequently occurring in infancy, characterized by an ETV6::NTRK3 fusion or other alterations leading to oncogenic activation of kinase genes.",
  "clinical": [
   "IFS most commonly involves the soft tissues of the extremities, followed by the trunk and the head/neck",
   "Tumors in intra-abdominal, retroperitoneal, or visceral sites are less frequent but do occur"
  ],
  "criteria": [
   "Essential: a primitive ovoid/round cell or spindle cell tumor, often arranged in sheets or fascicles",
   "Thin-walled, ectatic, branching vessels and/or mixed chronic inflammation",
   "Desirable: ETV6::NTRK3 or other alterations of kinase genes"
  ],
  "histology": [
   "IFS may demonstrate a spectrum of histological patterns across cases and within a given case",
   "Most frequently, IFS is a cellular, monomorphic neoplasm composed of primitive, ovoid/round to spindled cells, arranged either in compact, haphazard sheets or in long fascicles",
   "Often tumors demonstrate a prominent ectatic or hemangiopericytoma-like vascular pattern",
   "The background stroma may range from myxoid to heavily collagenous",
   "A subset of cases have decreased cellularity with a collagenized matrix"
  ],
  "ihc": [],
  "molecular": [
   "Gene fusions or activating variants involving receptor tyrosine kinase encoding genes (e.g",
   "ETV6::NTRK3) or downstream effector molecule (BRAF) fusions or activating alterations may be demonstrated by various molecular modalities"
  ],
  "differential": [
   [
    "",
    "Fibrous hamartoma of infancy and cellular congenital/infantile fibromatosis: infantile fibrosarcoma is a malignant cellular spindle-cell neoplasm; Test for NTRK fusion when appropriate"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "myxofibrosarcoma",
  "cat": "fibro",
  "name": "Myxofibrosarcoma",
  "group": "Malignant",
  "behavior": "Malignant",
  "site": "",
  "definition": "Myxofibrosarcoma is a malignant fibroblastic neoplasm with variably myxoid stroma, nuclear pleomorphism, and a characteristic curvilinear vasculature.",
  "clinical": [
   "Myxofibrosarcomas usually arise in the superficial soft tissue of the limbs, including the limb girdles, with the lower extremities more commonly involved than the upper extremities",
   "Involvement of the trunk, head and neck, and hands and feet are rare"
  ],
  "criteria": [
   "Essential: multinodular architecture with infiltrative margins",
   "Variably pleomorphic tumor cells with myxoid stroma and curvilinear vasculature",
   "Hypercellular areas in higher-grade tumors"
  ],
  "histology": [
   "Subcutaneous tumors are highly infiltrative and often extend well beyond the clinically apparent lesion",
   "At the low-grade end of the spectrum, myxofibrosarcoma is relatively hypocellular, composed of scattered hyperchromatic, spindled to stellate cells within a prominent myxoid stroma",
   "The tumor cells are often clustered around the curvilinear vessels with or without associated chronic inflammatory cells",
   "Vacuolated tumor cells resembling lipoblasts (pseudolipoblasts) may be present",
   "In low-grade tumors, mitotic activity is inconspicuous"
  ],
  "ihc": [],
  "molecular": [
   "Not clinically relevant"
  ],
  "differential": [
   [
    "Nodular fasciitis and other myxoid sarcomas",
    "infiltrative multinodular growth, curvilinear vessels, and atypia favor myxofibrosarcoma"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "low-grade-fibromyxoid-sarcoma",
  "cat": "fibro",
  "name": "Low-grade fibromyxoid sarcoma",
  "group": "Malignant",
  "behavior": "Malignant",
  "site": "",
  "definition": "Low-grade fibromyxoid sarcoma is a malignant fibroblastic neoplasm characterized by alternating collagenous and myxoid areas, deceptively bland spindle cells with a whorling growth pattern, and arcades of small blood vessels.",
  "clinical": [
   "The most common sites of involvement are the proximal extremities and trunk, usually subfascial in depth"
  ],
  "criteria": [
   "Essential: alternating fibrous and myxoid areas",
   "Bland spindle cells in a whorling or short fascicular growth pattern",
   "Desirable: MUC4 expression",
   "FUS gene rearrangement in select cases"
  ],
  "histology": [
   "Low-grade fibromyxoid sarcoma is composed of collagenous areas and myxoid nodules",
   "An abrupt transition between these two areas is typical",
   "The tumor cells are bland, spindled, and sometimes plump, and they grow in short fascicles or in a whorling pattern",
   "Mitotic activity is generally inconspicuous",
   "Arcades of small vessels and arteriole-sized vessels with perivascular sclerosis are seen"
  ],
  "ihc": [],
  "molecular": [
   "If MUC4 is negative or not available, identification of FUS::CREB3L2 (or other rare variants) offers molecular genetic support for the diagnosis"
  ],
  "differential": [
   [
    "Myxofibrosarcoma and desmoid fibromatosis",
    "bland whorled cells with alternating fibrous/myxoid zones; Diffuse MUC4 and FUS::CREB3L2 support LGFMS"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [
   "Metastases can occur very late (one case 45 years after resection); long follow-up is required (Kilpatrick)",
   "Typical profile: MUC4 positive, CD34 +/-, S100 negative, CD99 negative, SMA +/-, desmin negative, EMA +/- (Kilpatrick)",
   "Hyalinizing spindle cell tumor with giant rosettes shares the t(7;16) translocation (Kilpatrick)",
   "MUC4 pitfalls: about 30% of OFMT, the epithelial component and scattered cells of biphasic synovial sarcoma, and carcinomas can be positive; sclerosing epithelioid fibrosarcoma is keratin negative (Kilpatrick)"
  ],
  "figs": [
   "lgfms-low",
   "lgfms-hp",
   "hsct",
   "lgfms-muc4"
  ]
 },
 {
  "id": "sclerosing-epithelioid-fibrosarcoma",
  "cat": "fibro",
  "name": "Sclerosing epithelioid fibrosarcoma",
  "group": "Malignant",
  "behavior": "Malignant",
  "site": "",
  "definition": "Sclerosing epithelioid fibrosarcoma is a rare malignant fibroblastic neoplasm composed of distinctive epithelioid cells arranged in cords and nests and embedded in a densely sclerotic hyalinized stroma.",
  "clinical": [
   "Tumors are deep-seated and arise most often in the upper or lower extremities or limb girdle, followed by the trunk and the head and neck",
   "Rarely, tumors arise in the pelvis, retroperitoneum, viscera, or bone"
  ],
  "criteria": [
   "Essential: epithelioid cells arranged in cords, nests, or trabeculae and embedded in a dense sclerotic hyalinized stroma",
   "Keratin-negative",
   "Desirable: diffuse strong MUC4 expression (in most cases)",
   "EWSR1::CREB3L1 or other rearrangements"
  ],
  "histology": [
   "Sclerosing epithelioid fibrosarcoma shows infiltrative growth within the adipose tissue and skeletal muscle in most cases",
   "A characteristic feature is the prominent hyalinized sclerotic collagenous stroma, showing variable degrees of cellularity",
   "The tumor cells usually have clear to pale eosinophilic cytoplasm and uniform round nuclei with inconspicuous nucleoli",
   "Although more than half of the cases may show a spindle cell component, it is usually limited in nature",
   "Pseudoalveolar or acinar growth patterns are occasionally seen"
  ],
  "ihc": [],
  "molecular": [
   "Demonstration of EWSR1::CREB3L1 or other rearrangements can help confirm the diagnosis",
   "For cases with characteristic morphology and MUC4 expression, additional molecular studies are not required",
   "However, in tumors lacking MUC4 staining, sequencing is recommended to demonstrate the alternative fusions involving YAP1 and KMT2A for a definitive diagnosis"
  ],
  "differential": [
   [
    "Carcinoma and epithelioid sarcoma",
    "epithelioid cords/nests in dense hyalinized stroma; Use keratins, MUC4, and fusion testing"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [
   "Bland-appearing foci do not indicate benign behavior; the tumor is fully malignant (Kilpatrick)",
   "MUC4 positive in most cases; keratin negative, which separates it from carcinoma (Kilpatrick)"
  ],
  "figs": [
   "sef"
  ]
 },
 {
  "id": "undifferentiated-pleomorphic-sarcoma",
  "cat": "fibro",
  "name": "Undifferentiated pleomorphic sarcoma",
  "group": "Malignant",
  "behavior": "Malignant",
  "site": "",
  "definition": "Undifferentiated pleomorphic sarcoma (UPS) is a malignant pleomorphic mesenchymal neoplasm showing no identifiable line of differentiation and no distinctive molecular aberration when analyzed by presently available technology. UPS is a diagnosis of exclusion.",
  "clinical": [
   "UPS may be found at any location",
   "UPS has no characteristic clinical features that distinguish it from other types of sarcoma"
  ],
  "criteria": [
   "Essential: spindle, pleomorphic, epithelioid morphology",
   "Absence of any morphological or immunohistochemical feature of specific lines of differentiation"
  ],
  "histology": [
   "UPS is morphologically intermediate- to high-grade and may display pleomorphic, spindle cell, and epithelioid areas, without specific defining features",
   "They lack an identifiable line of differentiation, other than a (myo)fibroblastic appearance",
   "UPS is often patternless, with frequent enlarged, irregular, bizarre, multinucleated tumor giant cells with coarse chromatin and prominent nucleoli",
   "The amount of cytoplasm is variable, and it is pale to eosinophilic",
   "Intracytoplasmic or intranuclear inclusions can be seen"
  ],
  "ihc": [],
  "molecular": [
   "Molecular analysis may help exclude other entities in the differential diagnosis of UPS",
   "The presence of MDM2 and CDK4 amplification may suggest a dedifferentiated liposarcoma",
   "Mutations in BRAF, NRAS, KIT, or NF1"
  ],
  "differential": [
   [
    "Exclude specific lineages first",
    "diagnosis requires pleomorphic malignancy without definable differentiation after appropriate IHC/molecular workup"
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [
   "Diagnosis of exclusion after sampling and IHC rule out carcinoma, melanoma, lymphoma, DDLPS, leiomyosarcoma, and other specific sarcomas (Kilpatrick) (Goldblum)",
   "Sarcomatoid carcinoma (AE1/AE3, CAM5.2, CK5/6, p63), melanoma (S100, SOX10), and anaplastic large cell lymphoma (CD30, ALK) are the usual pseudosarcoma mimics (Goldblum)"
  ],
  "figs": [
   "ups",
   "pseudosarcoma-cam52"
  ]
 },
 {
  "id": "tenosynovial-giant-cell-tumor-tgct",
  "cat": "fibrohist",
  "name": "Tenosynovial giant cell tumor (TGCT)",
  "group": "Benign / malignant variant",
  "behavior": "Localized and diffuse forms are benign but may recur; rare malignant TGCT is aggressive",
  "site": "Localized: fingers (≈85%), tendon sheath/interphalangeal joint. Diffuse: knee (≈75%), then hip/ankle. Extra-articular lesions: knee, thigh, foot.",
  "definition": "",
  "clinical": [
   "Localized: Slowly growing, usually painless mass; typically age 30–50 years; female predominance.",
   "Diffuse: Pain, swelling, tenderness, restricted motion, and often hemorrhagic effusion; usually young adults under 40; slight female predominance.",
   "Rare malignant TGCT: Usually adults aged 50–60 years; lower limb, especially knee."
  ],
  "criteria": [
   "Variable proportions of small histiocyte-like cells, larger epithelioid synoviocytes, foamy macrophages, and multinucleated giant cells.",
   "Hemosiderin deposition and variable stromal collagenization.",
   "Malignant TGCT requires overt malignant areas in a conventional TGCT or sarcomatous recurrence."
  ],
  "histology": [
   "Variable admixture of small histiocyte-like cells, larger epithelioid synoviocytes, osteoclast-like giant cells, foamy macrophages, inflammatory cells, and hemosiderin.",
   "Localized: Circumscribed, lobulated architecture; giant cells and xanthoma cells are often conspicuous; hemosiderin is virtually always present; stromal hyalinization varies.",
   "Diffuse: Infiltrative, expansile sheets; giant cells may be sparse or absent; cleft-like spaces are common; blood-filled pseudoalveolar spaces occur in a minority.",
   "Malignant TGCT: Enlarged atypical mononuclear cells, increased mitoses including atypical forms, necrosis, nuclear enlargement/nucleoli, spindle-cell areas, and sometimes myxoid change."
  ],
  "ihc": [
   "Larger mononuclear synoviocytic cells: Clusterin positive; a subset expresses desmin.",
   "Smaller histiocyte-like cells: CD68, CD163, and CD45 positive.",
   "Desmin highlights dendritic processes in a subset; expression is variable."
  ],
  "molecular": [
   "CSF1 rearrangements occur in approximately 75% of cases; diverse fusion partners are reported.",
   "Only a small neoplastic cell population carries the rearrangement; recruited macrophages form most of the tumor bulk.",
   "Molecular testing is not routinely clinically required in typical cases."
  ],
  "differential": [
   [
    "Giant cell tumor of soft tissue",
    "TGCT is synovial/tendon-sheath centered and hemosiderin-rich; soft-tissue GCT is usually superficial, multinodular, and lacks the characteristic synovial context."
   ],
   [
    "Keratin-positive giant cell–rich tumor",
    "KPGCT contains keratin-positive mononuclear cells and often a lymphoid cuff; TGCT shows synoviocytic/histiocytic populations with CSF1-associated biology."
   ],
   [
    "Malignant TGCT versus sarcoma",
    "Do not equate brisk mitoses alone with malignancy; malignant diagnosis requires overt malignant morphology in a conventional TGCT or sarcomatous recurrence."
   ]
  ],
  "pitfalls": [
   "Localized and diffuse TGCT differ in site, architecture, and recurrence risk.",
   "Brisk mitotic activity and occasional necrosis may occur in otherwise conventional TGCT; assess cytologic atypia and atypical mitoses.",
   "Avoid the outdated term pigmented villonodular synovitis; use diffuse-type TGCT when appropriate."
  ],
  "prognosis": [
   "Localized: Recurrence approximately 4–30%, usually manageable by re-excision.",
   "Diffuse: Recurrence approximately 40–60%; repeated recurrence may severely impair joint function.",
   "Malignant TGCT: Aggressive; about one third mortality in reported cases, with nodal and lung metastases."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "chondroid-synoviocytic-neoplasm",
  "cat": "fibrohist",
  "name": "Chondroid synoviocytic neoplasm",
  "group": "Locally aggressive",
  "behavior": "May recur or persist if incompletely excised; metastases have not been reported",
  "site": "Temporomandibular joint/temporal bone region in nearly 80%; rare cases in hip, knee, thumb, and spine.",
  "definition": "",
  "clinical": [
   "Rare; reported age range 17–75 years, mean/median approximately 50 years; no sex predilection.",
   "TMJ-region lesions present as expansile, locally aggressive masses; other sites usually present as nonspecific soft-tissue masses.",
   "Imaging may show a lytic/expansile lesion, often bone-centered, with calcified matrix on CT."
  ],
  "criteria": [
   "Multinodular proliferation of large eosinophilic, moderately pleomorphic synoviocytes.",
   "Chondroid/myxohyaline cartilage and calcified matrix with histiocytes, osteoclast-like giant cells, and foamy macrophages.",
   "Clusterin expression is supportive in selected cases."
  ],
  "histology": [
   "Multinodular tumor with large eosinophilic synoviocytes, small histiocytes, foamy macrophages, siderophages, and osteoclast-like giant cells.",
   "Prominent cellular nodules/sheets of synoviocytes admixed with lobules of myxohyaline cartilage.",
   "Pericellular (chondroblastoma-like) calcification or calcium pyrophosphate dihydrate deposits may occur.",
   "Mitotic activity is usually low; high-grade atypia is absent."
  ],
  "ihc": [
   "Clusterin highlights synoviocytes within and outside the chondroid matrix.",
   "CSF1 mRNA may be detected in synoviocytes by chromogenic in situ hybridization."
  ],
  "molecular": [
   "FN1 fusions are frequent, most often with FGFR2; other partners include TEK, FGFR1, PRG4, PLAG1, MERTK, NTRK1, BMPR2, AGFG1, and MALAT1.",
   "Other reported fusions include PDGFRA::USP8; rare cases have TIMP3::ZCCHC7 or CSF1::COL6A3.",
   "FN1 break-apart FISH can be used; RNA-based next-generation sequencing better identifies the fusion partner."
  ],
  "differential": [
   [
    "Synovial chondromatosis",
    "Chondroid synoviocytic neoplasm has prominent cellular synoviocytic nodules admixed with histiocytes/giant cells; synovial chondromatosis is dominated by cartilaginous nodules."
   ],
   [
    "Soft-tissue chondroma",
    "Chondroid synoviocytic neoplasm shows synoviocytic and histiocytic components, giant cells, and often an FN1 fusion."
   ],
   [
    "Tenosynovial giant cell tumor",
    "Chondroid matrix/lobules are a defining additional component in chondroid synoviocytic neoplasm."
   ],
   [
    "Chondroblastoma-like calcification / tumoral pseudogout",
    "Look for the underlying synoviocytic neoplasm and cartilage; extensive CPPD may mimic pseudogout."
   ]
  ],
  "pitfalls": [
   "High cellularity, synoviocytic overgrowth, atypia, or mitotic activity may be alarming but do not alone establish malignancy.",
   "Do not mistake chondroid matrix or CPPD deposits for a separate cartilage-forming neoplasm."
  ],
  "prognosis": [
   "Locally aggressive at most; local recurrence or persistence may follow incomplete excision.",
   "Metastatic disease has not been reported in the supplied source."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "plexiform-fibrohistiocytic-tumor",
  "cat": "fibrohist",
  "name": "Plexiform fibrohistiocytic tumor",
  "group": "Intermediate",
  "behavior": "Intermediate; local recurrence and rare metastasis",
  "site": "Superficial dermis/subcutis, especially upper extremities; lower extremities next. Trunk and head/neck less common.",
  "definition": "",
  "clinical": [
   "Usually children and young adults; median age approximately 14.5–20 years; slight female predominance in most series.",
   "Slow-growing, poorly defined plaque or nodule, typically 1–3 cm."
  ],
  "criteria": [
   "Plexiform architecture involving dermis and/or subcutis.",
   "Biphasic composition of histiocytoid/giant-cell nodules and interspersed myofibroblastic spindle-cell fascicles."
  ],
  "histology": [
   "Infiltrative lesion with plexiform architecture at the dermal–subcutaneous junction.",
   "Biphasic pattern: nodules of histiocytoid cells and osteoclast-like giant cells surrounded by fascicles of spindle cells.",
   "Hemorrhage, hemosiderin, and chronic inflammatory infiltrates may be present.",
   "Mitotic activity is generally low; necrosis is absent. Atypia and lymphovascular invasion are rare."
  ],
  "ihc": [
   "Spindle cells express SMA.",
   "Histiocytes in plexiform nodules express CD163 and CD11c.",
   "CSF1 mRNA may be detected in interspersed round cells by chromogenic in situ hybridization."
  ],
  "molecular": [
   "No recurrent defining molecular alteration is established.",
   "Molecular testing is not clinically relevant in routine diagnosis."
  ],
  "differential": [
   [
    "Giant cell tumor of soft tissue",
    "Plexiform fibrohistiocytic tumor has characteristic plexiform architecture and biphasic histology; soft-tissue GCT is more uniformly multinodular and giant-cell rich."
   ],
   [
    "Tenosynovial giant cell tumor",
    "Plexiform fibrohistiocytic tumor is a superficial dermal/subcutaneous lesion with spindle-cell fascicles and plexiform nodules."
   ],
   [
    "Dermatofibroma / other fibrohistiocytic lesions",
    "The plexiform architecture and biphasic histiocytoid/giant-cell plus spindle-cell pattern are key."
   ]
  ],
  "pitfalls": [
   "Lymphovascular invasion and cytologic atypia are uncommon but can occur.",
   "A small biopsy may not show the full plexiform architecture; correlate with the infiltrative superficial growth pattern."
  ],
  "prognosis": [
   "Local recurrence: approximately 12.5–37.5%.",
   "Regional lymph-node metastasis: approximately 6%; lung metastasis is exceptional."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "giant-cell-tumor-of-soft-tissue",
  "cat": "fibrohist",
  "name": "Giant cell tumor of soft tissue",
  "group": "Intermediate",
  "behavior": "Intermediate; local recurrence with very rare metastasis",
  "site": "Usually superficial soft tissues of upper/lower extremities (≈70%); trunk (≈20%) and head/neck (≈7%) less often.",
  "definition": "",
  "clinical": [
   "Rare; predominantly fifth decade, but reported age range 5–89 years; no clear sex predilection.",
   "Usually a painless enlarging mass; average symptom duration approximately 6 months.",
   "Peripheral mineralization is common."
  ],
  "criteria": [
   "Multinodular superficial soft-tissue neoplasm with histiocytoid mononuclear cells and osteoclast-like giant cells.",
   "Metaplastic bone formation is common.",
   "Absence of keratin expression."
  ],
  "histology": [
   "Well-circumscribed, multinodular superficial soft-tissue neoplasm; fibrous septa separate cellular nodules.",
   "Nodules contain round-to-oval mononuclear cells and numerous osteoclast-like multinucleated giant cells in a richly vascular stroma.",
   "Mitotic activity is readily seen, but nuclear pleomorphism and bizarre giant cells are absent; necrosis is rare.",
   "Metaplastic bone formation occurs in approximately 50%, often as a peripheral shell of woven bone; vascular invasion may be present.",
   "Lacks the peripheral lymphoid aggregates and keratin expression characteristic of keratin-positive giant cell–rich tumor."
  ],
  "ihc": [
   "Keratin is negative; this helps distinguish keratin-positive giant cell–rich tumor.",
   "The supplied source does not define a specific positive immunophenotype."
  ],
  "molecular": [
   "H3-3A variants typical of most giant cell tumors of bone are absent.",
   "HMGA2::NCOR2 fusion, characteristic of keratin-positive giant cell–rich tumor, is not present."
  ],
  "differential": [
   [
    "Giant cell tumor of bone",
    "Soft-tissue GCT is superficial and multinodular, often with peripheral metaplastic bone; bone GCT is an osseous-centered lesion and commonly has H3-3A alterations."
   ],
   [
    "Keratin-positive giant cell–rich tumor",
    "KPGCT has keratin-positive mononuclear cells and often peripheral lymphoid aggregates; soft-tissue GCT is keratin-negative."
   ],
   [
    "Tenosynovial giant cell tumor",
    "TGCT is centered on synovium/tendon sheath and typically contains hemosiderin-rich synoviocytic/histiocytic populations."
   ]
  ],
  "pitfalls": [
   "Mitotic activity alone is not evidence of malignancy; atypia, bizarre giant cells, and necrosis are generally absent.",
   "Peripheral bone formation and vascular invasion can occur in this intermediate neoplasm."
  ],
  "prognosis": [
   "Local recurrence approximately 12%; metastasis is very rare."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "keratin-positive-giant-cell-rich-tumor-kpgct",
  "cat": "fibrohist",
  "name": "Keratin-positive giant cell–rich tumor (KPGCT)",
  "group": "Intermediate / uncertain lineage",
  "behavior": "Usually indolent; local recurrence and rare distant metastasis reported",
  "site": "Subcutis and bone. Soft-tissue sites include trunk, extremities, and head/neck; rare deep, sinonasal, vocal-cord, and cranial-fossa lesions.",
  "definition": "",
  "clinical": [
   "Most common in young adults; median age approximately 25 years, with a wide age range; pronounced female predominance (≈72%).",
   "Soft-tissue lesions are usually asymptomatic solid masses; some are painful or grow rapidly.",
   "Osseous lesions are typically lytic intramedullary masses, sometimes with a soft-tissue component."
  ],
  "criteria": [
   "Polymorphous population of osteoclast-type/Touton giant cells, histiocytes, and inflammatory cells.",
   "Keratin-positive mononuclear cells.",
   "HMGA2::NCOR2 fusion is desirable in challenging or keratin-poor cases."
  ],
  "histology": [
   "Nodular polymorphous population of mononuclear cells/histiocytes, mixed inflammatory cells, and Touton-type and osteoclast-type giant cells.",
   "Soft-tissue lesions often have a peripheral pseudocapsule with lymphoid cuff/aggregates; hemosiderin, microhemorrhage, and intratumoral lymphoid aggregates are common.",
   "Mononuclear cells may have bright eosinophilic or plasmacytoid cytoplasm; giant-cell-rich, xanthomatous, and hybrid patterns occur.",
   "A subset shows storiform growth with few giant cells; most are cytologically bland, although moderate atypia may occur.",
   "Infarction is common; coagulative necrosis and vascular invasion are uncommon."
  ],
  "ihc": [
   "Keratin is variably positive in the mononuclear cell population; plasmacytoid cells may show a paranuclear dot-like pattern.",
   "H3.3 G34W is negative.",
   "SMARCB1 (INI1) expression is retained."
  ],
  "molecular": [
   "HMGA2::NCOR2 fusion occurs in most cases; rare HMGA2::COL14A1 has been reported.",
   "Fusion testing may support difficult or keratin-poor cases, but false-negative results occur with some methods.",
   "CSF1 expression may be increased without CSF1 gene alteration."
  ],
  "differential": [
   [
    "Giant cell tumor of soft tissue",
    "KPGCT has keratin-positive mononuclear cells and often a lymphoid cuff; soft-tissue GCT is keratin-negative."
   ],
   [
    "Tenosynovial giant cell tumor",
    "TGCT is synovium/tendon-sheath centered and commonly hemosiderin-rich; KPGCT is a polymorphous keratin-positive giant-cell/histiocytic neoplasm."
   ],
   [
    "Xanthogranulomatous epithelial tumor",
    "This term is an acceptable synonym/pattern when the xanthomatous component predominates; it is within the KPGCT spectrum."
   ],
   [
    "Giant cell tumor of bone",
    "KPGCT is H3.3 G34W negative and may show HMGA2::NCOR2; bone GCT typically has H3-3A mutation-associated staining."
   ]
  ],
  "pitfalls": [
   "Keratin may be focal or limited to a small mononuclear-cell population; carefully search for positive cells.",
   "A negative HMGA2::NCOR2 assay does not exclude KPGCT because false negatives are reported.",
   "Do not confuse infarction with coagulative tumor necrosis."
  ],
  "prognosis": [
   "Most reported tumors behave indolently; local recurrence may occur.",
   "Distant metastases have been reported in two patients; no fatal outcome documented in the supplied source."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "synovial-vascular-anomalies",
  "cat": "vascular",
  "name": "Synovial vascular anomalies",
  "group": "Malformation",
  "behavior": "Vascular malformation",
  "site": "Knee most common; also elbow, wrist, and ankle.",
  "definition": "",
  "clinical": [
   "Age/sex: Predominantly children and adolescents; no significant sex predilection.",
   "Presentation: Joint swelling, effusion, persistent pain, restricted movement, and sometimes recurrent hemarthrosis."
  ],
  "criteria": [
   "benign vascular anomalies arising in synovium-lined spaces morphologically within the spectrum of venous or arteriovenous malformation."
  ],
  "histology": [
   "The lesions display variable histological features depending on the subtype.",
   "Venous malformations are composed of spongiform, variably sized, dysmorphic venous channels, often associated with thrombosis and phleboliths.",
   "Arteriovenous malformations are infiltrative lesions comprising small, medium, and large arteries with loss of the internal elastic lamina, and veins of similar caliber exhibiting thickened walls and intimal hyperplasia.",
   "A diffuse or lobular proliferation of small vessels with plump endothelial cells and pericytes may also be observed.",
   "Villous hyperplasia of the synovium is present in some cases, particularly in chronic lesions with recurrent hemarthrosis, and may show prominent iron deposition."
  ],
  "ihc": [],
  "molecular": [],
  "differential": [
   [
    "Venous malformation",
    "Spongiform dysmorphic venous channels; no arterial component."
   ],
   [
    "Arteriovenous malformation",
    "Abnormal arteries and thick-walled veins with arteriovenous shunting."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "intramuscular-vascular-anomalies",
  "cat": "vascular",
  "name": "Intramuscular vascular anomalies",
  "group": "Malformation",
  "behavior": "Vascular malformation",
  "site": "Lower extremities, especially thigh and calf; also head and neck, upper limbs, and trunk.",
  "definition": "",
  "clinical": [
   "Age/sex: Up to 90% of reported cases occur in older children, adolescents, and young adults; sexes are equally affected.",
   "Presentation: Slowly growing, often painful intramuscular mass; pain may worsen after exercise."
  ],
  "criteria": [
   "For VM: spongiform clusters of dysmorphic venous channels For FAVA: prominent fibroadipose tissue, nodules of back-to-back venous channels, and variably thick-walled veins For IFVA: nodular aggregates of small vascular channels along with variably thick-walled veins For AVM: a combination of abnormal arteries with disruption of internal elastic lamina, large thick veins, and indeterminate vessels For PHOST: abundant fibromyxoid and adipose tissue and aggregates of abnormal vessels including arteries, veins, and indeterminate vessels"
  ],
  "histology": [
   "VMs form a spongiform network of irregularly shaped venous channels of varying calibers and have sharply demarcated borders with minimal to no interposed skeletal muscle or fibrofatty tissue (see section Venous malformations).",
   "FAVA lesions demonstrate extensive fibrofatty stroma containing nodular clusters of thin-walled venous channels, often budding from larger dysmorphic veins.",
   "Peripheral nerves may be surrounded by fibrous tissue and infiltrated by abnormal veins.",
   "Lymphoid aggregates are frequent, and occasional foci of metaplastic bone, dysmorphic lymphatic channels, and indeterminate vascular clusters with coiled lumina and concentric muscular layers may be present.",
   "IFVA consists of capillary-like vascular channels arranged in lobules or cords associated with large veins and arteries with thick walls and indeterminate vessels.",
   "Veins are enlarged, many having irregularly thickened walls.",
   "Arteries may show enlargement with loss of internal elastic lamina, intimal cushions, and medial muscular hyperplasia."
  ],
  "ihc": [],
  "molecular": [
   "Venous malformation: Somatic TEK (about 60%) or PIK3CA (about 20%).",
   "FAVA: Usually somatic PIK3CA.",
   "IFVA and AVM: MAP2K1 or KRAS variants.",
   "CM-AVM: RASA1 or EPHB4 variants.",
   "PHOST: Germline PTEN; PIK3CA-associated mimics are termed soft-tissue angiomatosis."
  ],
  "differential": [
   [
    "Venous malformation",
    "Spongiform venous channels with sharply demarcated borders and little intervening fibrofatty tissue."
   ],
   [
    "Fibroadipose vascular anomaly (FAVA)",
    "Prominent fibroadipose stroma with clustered venous channels and possible nerve involvement."
   ],
   [
    "Arteriovenous malformation",
    "Abnormal arteries, veins, and indeterminate vessels; fast-flow shunt."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "arteriovenous-malformation",
  "cat": "vascular",
  "name": "Arteriovenous malformation",
  "group": "Malformation",
  "behavior": "Vascular malformation",
  "site": "Head and neck most common in extracranial disease; also extremities, trunk, and viscera. Parkes Weber syndrome usually affects a lower extremity.",
  "definition": "",
  "clinical": [
   "Age/sex: Congenital; often recognized in childhood or early adulthood; no sex predilection.",
   "Presentation: Warm, erythematous superficial lesion; pain, ulceration, or bleeding may develop. Deep lesions may present later."
  ],
  "criteria": [
   "vessels of different sizes and types, including both arteries and veins with high-pressure arterial flow features; clinical and radiological evidence of an arteriovenous shunt within a poorly defined vascular lesion."
  ],
  "histology": [
   "AVMs exhibit variable morphology.",
   "The nidus is composed of disproportionately enlarged arteries and veins, along with vessels of indeterminate morphological features.",
   "Arteries exhibit tortuosity, irregular calibers, focal fragmentation or duplication of the internal elastic lamina, and focal neointimal hyperplasia.",
   "Veins demonstrate intimal hyperplasia, thickened smooth muscle coats, and adventitial fibrosis – changes driven by high-pressure arterial flow.",
   "A generalized increase in small vessels resembling small arteries, capillaries, or veins is commonly observed.",
   "Many AVMs contain lobular foci of small-caliber vessels, predominantly of capillary type, which may mimic other vascular lesions such as pyogenic granuloma, infantile or congenital hemangioma, or the pseudokaposiform proliferation seen in Stewart–Bluefarb syndrome.",
   "The intervascular stroma is variably cellular and shows edema, fibrosis, hemosiderin deposition, and occasional fat entrapment."
  ],
  "ihc": [],
  "molecular": [
   "Sporadic AVM: Somatic MAP2K1; less often KRAS, HRAS, or BRAF.",
   "CM-AVM1: Germline RASA1.",
   "CM-AVM2: Germline EPHB4.",
   "PTEN hamartoma tumor syndrome: Germline PTEN.",
   "HHT-associated disease: ENG, ACVRL1, GDF2, or SMAD4 in the relevant syndromic settings."
  ],
  "differential": [
   [
    "Venous malformation",
    "Venous channels only; lacks dysplastic arteries and high-flow shunting."
   ],
   [
    "Tufted angioma / kaposiform hemangioendothelioma",
    "Lobular capillary tufts and platelet-rich microthrombi rather than an arterial-venous nidus."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "venous-malformations",
  "cat": "vascular",
  "name": "Venous malformations",
  "group": "Malformation",
  "behavior": "Vascular malformation",
  "site": "Skin, mucosa, and subcutis; may extend into muscle, bone, and viscera. Head and neck are common; BRBNS favors palms, soles, and trunk; VVM favors lower extremities.",
  "definition": "",
  "clinical": [
   "Age/sex: Often present at birth or arise early in life; both sexes are affected.",
   "Presentation: Soft, compressible blue-purple lesions; thrombosis may cause swelling and pain. VVM may become hyperkeratotic."
  ],
  "criteria": [
   "For CVM and BRBNs: dysmorphic venous channels For VVM: capillary or venular-type channels with focal or diffuse endothelial immunopositivity for GLUT1 and focal immunopositivity for D2-40 or PROX1"
  ],
  "histology": [
   "VMs are characterized by haphazardly arranged large, ectatic, irregular, variably sized venous channels in the dermis, subcutis, and deep soft tissues.",
   "The vessels are lined by a single layer of flat endothelial cells and display a concentric smooth muscle wall, often discontinuous or thin relative to the luminal diameter.",
   "In some areas, the vessel walls show irregular strands or nodules of smooth muscle merging with fibromyxoid stroma, probably representing the sequelae of organized thrombi.",
   "Lumina are variably empty or congested, and organizing thrombi, which may evolve into calcified phleboliths, may be seen.",
   "Papillary endothelial hyperplasia (Masson phenomenon) is commonly observed.",
   "However, lymphatic marker expression has been reported in VMs associated with BRBNs.",
   "VMs in BRBNS typically show closely apposed, small, abnormal, and often spongiform veins and organizing thrombi."
  ],
  "ihc": [
   "CD31: Diffuse endothelial positivity.",
   "CD34: Variable expression.",
   "D2-40 and PROX1: Usually negative; expression may occur in BRBNS-associated lesions.",
   "WT1: Negative.",
   "Ki-67: Extremely low.",
   "Verrucous venous malformation: GLUT1 often focal or diffuse; D2-40 and PROX1 may be focally positive."
  ],
  "molecular": [
   "Common venous malformation: Somatic TEK (about 60%) or PIK3CA (about 20%).",
   "Familial multifocal cutaneous/mucosal lesions: Germline TEK with a second somatic event.",
   "Blue rubber bleb nevus syndrome: Dual cis-acting TEK variants.",
   "Verrucous venous malformation: Somatic MAP3K3."
  ],
  "differential": [
   [
    "Lymphatic malformation",
    "Lymphatic endothelial markers (D2-40/PROX1) support lymphatic differentiation; venous lesions are usually negative."
   ],
   [
    "Verrucous venous malformation",
    "Dermal/subcutaneous capillary-venular channels with GLUT1 and focal lymphatic-marker expression."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "spindle-cell-hemangioma",
  "cat": "vascular",
  "name": "Spindle cell hemangioma",
  "group": "Benign",
  "behavior": "Benign vascular tumor",
  "site": "Dermis or subcutis, especially distal extremities and hands; oral cavity also reported. About half are intravascular.",
  "definition": "",
  "clinical": [
   "Age/sex: Wide age range (8–78 years; median 32); no sex predilection.",
   "Presentation: Slowly developing, usually asymptomatic blue nodule, typically 1–2 cm."
  ],
  "criteria": [
   "cavernous vascular spaces admixed with more solid spindle cell areas; vacuolated endothelial cells; minimal nuclear atypia; and mitotic activity."
  ],
  "histology": [
   "The tumors are often well-circumscribed, mostly involving the dermis or subcutis.",
   "Around half of the tumors are intravascular.",
   "They consist of two components: irregular, dilated, thin-walled, congested, cavernous-like vascular channels admixed with more solid areas of spindle cells.",
   "The cavernous spaces are lined by bland and flat endothelial cells and may contain thrombi, with or without dystrophic calcification (phleboliths).",
   "The solid spindle cell areas contain bland spindle-shaped cells with pericytic and fibroblastic features, and may contain slit-like vascular spaces as well as vacuolated epithelioid endothelial cells (blister cells) that may resemble adipocytes.",
   "Spindle cells are also seen in the cavernous vessel septations.",
   "Mitotic activity and nuclear atypia are minimal."
  ],
  "ihc": [
   "Endothelial cells: Positive for endothelial markers.",
   "Spindle cells: May show focal SMA and/or desmin expression."
  ],
  "molecular": [
   "IDH1 p.Arg132Cys (R132C) in most cases; less often IDH2 p.Arg172."
  ],
  "differential": [
   [
    "Kaposi sarcoma",
    "Kaposi sarcoma shows slit-like vascular spaces and HHV8 positivity; spindle cell hemangioma has cavernous spaces and vacuolated endothelial cells."
   ],
   [
    "Kaposiform hemangioendothelioma",
    "KHE is infiltrative and associated with platelet-rich thrombi; spindle cell hemangioma is benign and circumscribed."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "hemangioma-of-bone",
  "cat": "vascular",
  "name": "Hemangioma of bone",
  "group": "Benign",
  "behavior": "Benign vascular tumor",
  "site": "Vertebral bodies most common, followed by calvarium and long bones; multifocal lesions occur.",
  "definition": "",
  "clinical": [
   "Age/sex: Any age (mean 32 years); slight female predominance.",
   "Presentation: Usually incidental and asymptomatic; large vertebral lesions may cause pain, cord compression, or neurologic symptoms."
  ],
  "criteria": [
   "bone tumor with compatible imaging; thin-walled blood vessels lined by a single layer of non-atypical endothelial cells."
  ],
  "histology": [
   "hemangiomas have variable histological features and comprise different morphologies such as cavernous (gaping vascular spaces), capillary (lobulated small vessels), mixed, venous, and arteriovenous patterns.",
   "In general, the vascular spaces are lined by a single layer of flat and cytologically bland endothelial cells.",
   "Secondary changes include reactive sclerosis of involved bone, new bone formation, calcification, and thrombosis.",
   "EWSR1::NFATC1/2 fusion is present in a small subset of histologically typical hemangiomas of bone , as well as in other osseous vascular tumors displaying epithelioid morphology and nuclear atypia."
  ],
  "ihc": [
   "Endothelial cells: CD31, ERG, FLI1, and CD34 positive.",
   "Pericytes: SMA highlights the preserved pericytic network."
  ],
  "molecular": [
   "A small subset harbors EWSR1::NFATC1 or EWSR1::NFATC2 fusions."
  ],
  "differential": [
   [
    "Epithelioid hemangioma of bone",
    "Epithelioid endothelial cells and lobular growth distinguish epithelioid hemangioma from bland conventional vascular channels."
   ],
   [
    "Angiosarcoma",
    "Cytologic atypia and destructive malignant growth are absent in conventional bone hemangioma."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "anastomosing-hemangioma",
  "cat": "vascular",
  "name": "Anastomosing hemangioma",
  "group": "Benign",
  "behavior": "Benign vascular tumor",
  "site": "Most often kidney; also genitourinary tract, paraspinal region, and other soft tissue/visceral sites.",
  "definition": "",
  "clinical": [
   "Age/sex: Typically adults; male predominance is reported.",
   "Presentation: Often incidental or presents as a localized mass; clinical symptoms depend on site."
  ],
  "criteria": [
   "anastomosing vessels lined by hobnail endothelial cells, often in association with fibrin thrombi, hyaline globules, and extramedullary hematopoiesis."
  ],
  "histology": [
   "These lesions have a loosely lobulated architecture at low magnification and can be associated with a medium-caliber vessel.",
   "There is often focal infiltration into adjoining tissue.",
   "The neoplasms consist of anastomosing sinusoidal capillary-sized vessels with scattered hobnail endothelial cells.",
   "There may be a lymphocytic infiltrate.",
   "Mitoses are absent or rare.",
   "Mild cytological atypia can be present, but no multilayering of endothelial cells is seen.",
   "Vascular thrombi are typical, and zones of central sclerosis with focal necrosis are common."
  ],
  "ihc": [
   "Endothelial cells: CD34, CD31, and ERG positive."
  ],
  "molecular": [],
  "differential": [
   [
    "Angiosarcoma",
    "Anastomosing hemangioma has bland hobnail endothelial cells without multilayering or significant atypia."
   ],
   [
    "Kaposi sarcoma",
    "Kaposi sarcoma has spindle-cell proliferation and HHV8 association."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "epithelioid-hemangioma",
  "cat": "vascular",
  "name": "Epithelioid hemangioma",
  "group": "Benign",
  "behavior": "Benign vascular tumor",
  "site": "Bone most common; also skin and soft tissue, especially head and neck, distal extremities, and trunk. Multifocal lesions may be regionally clustered.",
  "definition": "",
  "clinical": [
   "Age/sex: Wide age range; peak in the fourth decade. No overall sex predilection; bone lesions show slight male predominance.",
   "Presentation: Erythematous-violaceous papules or angiomatoid nodules; deep lesions cause localized pain."
  ],
  "criteria": [
   "well-formed vessels with a lobular architecture, lined by epithelioid endothelial cells; variable eosinophilic infiltrate."
  ],
  "histology": [
   "Conventional EH is typically well demarcated and has a distinctive lobular architecture at low power.",
   "The centers of the lobules are the most cellular with solid growth, while an increased maturation of the vascular lumina may be seen at the periphery, surrounded by an intact pericytic layer.",
   "The tumor vessels are lined by a single layer of large and polyhedral epithelioid endothelial cells, with occasional nuclear hobnailing and protrusion into the lumen, resembling a tombstone.",
   "The lesional cells have oval or kidney-shaped nuclei with vesicular or fine chromatin, which tend to be hyperlobated or cleaved, and abundant, deeply eosinophilic cytoplasm, with variable intracytoplasmic vacuoles (blister cells).",
   "Cytological atypia is often mild, and mitotic activity is generally low.",
   "Marked lymphoplasmacytic infiltrates, prominent lymphoid follicles, and abundant eosinophils are not uncommon, particularly in head and neck lesions.",
   "A subset of EH may display intravascular growth, with centrifugal extension into adjacent soft tissues."
  ],
  "ihc": [
   "Endothelial cells: CD31, FLI1, and ERG consistently positive.",
   "CD34: Variable and often diminished.",
   "Cytokeratins and EMA: Positive in a subset.",
   "SMA: Highlights the pericytic layer.",
   "FOS and FOSB: Useful ancillary nuclear markers; interpret cautiously because expression is not entirely specific.",
   "Decalcification may reduce FOS expression."
  ],
  "molecular": [
   "FOS rearrangements: Partners include LMNA, MBNL1, and VIM.",
   "FOSB rearrangements: Most often ZFP36; rarely WWTR1 or ACTB.",
   "GATA6::FOXO1: Subset with head-and-neck cutaneous predilection.",
   "TPM3::ALK or TPM4::ALK: Reported in cutaneous hemangioma with epithelioid features."
  ],
  "differential": [
   [
    "Epithelioid hemangioendothelioma",
    "Epithelioid hemangioma shows lobular vascular proliferation with well-formed vessels; EHE shows cords/nests of epithelioid cells in myxohyaline stroma."
   ],
   [
    "Angiosarcoma",
    "Epithelioid hemangioma lacks destructive infiltrative growth and marked endothelial atypia."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "lymphatic-malformation",
  "cat": "vascular",
  "name": "Lymphatic malformation",
  "group": "Malformation",
  "behavior": "Vascular malformation",
  "site": "Head and neck are common; also axilla, trunk, extremities, and viscera. Generalized lymphatic anomaly and kaposiform lymphangiomatosis may be multisystemic.",
  "definition": "",
  "clinical": [
   "Age/sex: Usually congenital or recognized in childhood; no consistent sex predilection stated.",
   "Presentation: Soft, often transilluminant or cystic swelling; may enlarge, bleed, or become infected."
  ],
  "criteria": [
   "malformed and usually excessive lymphatic channels; kaposiform clusters of lymphatic endothelial cells in KLA; compatible clinical and imaging features."
  ],
  "histology": [
   "Macrocystic LM consists of one or more dilated, relatively well-circumscribed cystic spaces, whereas microcystic LM consists of small, anastomosing lymphatic vessels with an infiltrative growth pattern.",
   "Many cases show mixed macrocystic and microcystic morphology.",
   "The cystic spaces typically contain proteinaceous fluid, sometimes with lymphocytes and histiocytes.",
   "In cases with intralesional hemorrhage, vessels are filled with blood, and abundant interstitial hemosiderin is often present.",
   "Reactive lymphoid tissue is frequently observed between vessels and may form follicles.",
   "Intravascular papillary projections resembling valves may be seen.",
   "The endothelium is flat or mildly swollen, but lacks atypia."
  ],
  "ihc": [
   "D2-40, PROX1, and VEGFR3: Useful lymphatic markers, particularly in macrocystic lesions.",
   "Large lymphatic channels: D2-40 and LYVE1 may be negative or only focally positive; PROX1 and VEGFR3 are usually positive.",
   "ERG and CD31: Positive.",
   "CD34: Negative or only focally positive."
  ],
  "molecular": [
   "Somatic PIK3CA variants are common; NRAS variants occur in selected cases."
  ],
  "differential": [
   [
    "Venous malformation",
    "Venous channels have smooth-muscle walls; lymphatic spaces are irregular and lymphatic-marker positive."
   ],
   [
    "Kaposiform lymphangiomatosis",
    "KLA shows kaposiform clusters of lymphatic endothelial cells and may be associated with coagulopathy."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "tufted-angioma-and-kaposiform-hemangioendothelio",
  "cat": "vascular",
  "name": "Tufted angioma and kaposiform hemangioendothelioma",
  "group": "Intermediate",
  "behavior": "Intermediate / rarely metastasizing",
  "site": "Usually skin and subcutis of the trunk or extremities; deeper soft tissue and retroperitoneal sites can occur.",
  "definition": "",
  "clinical": [
   "Age/sex: Predominantly infants and young children; most present in infancy.",
   "Presentation: Infiltrative violaceous plaque or mass; KHE may be associated with Kasabach–Merritt phenomenon."
  ],
  "criteria": [
   "cannonball-like distribution of multiple small and variably well-defined intradermal lobules of tightly packed small capillaries; dual positivity of spindled endothelial cells for panendothelial and lymphatic markers; presence of platelet-rich microthrombi."
  ],
  "histology": [
   "Classic TA histology shows multiple small, well-circumscribed vascular tufts dispersed in a cannonball-like fashion within the dermis, sometimes extending into the subcutis.",
   "The tufts are composed of closely packed capillaries with compressed lumina, occasionally accompanied by subtle fascicles of delicate spindled endothelial cells.",
   "Dilated thin-walled lymphatic vessels focally form crescentic clefts at the tuft periphery.",
   "Classic KHE histology includes the presence of vascular tufts equivalent to those of TA, but accompanied by larger, less defined, coalescing nodules composed of fascicles of spindled endothelial cells forming elongate slit-like lumina containing erythrocytes and curving around epithelioid, pericyte-rich nodules with central microthrombi.",
   "Other areas display more typical capillary formation.",
   "Dilated lymphatic vessels reminiscent of lymphatic malformation are frequently seen within adjacent desmoplastic stroma.",
   "Mitoses are rare."
  ],
  "ihc": [
   "CD31, CD34, and ERG: Strongly positive.",
   "Podoplanin (D2-40), LYVE1, and PROX1: Positive in spindled endothelial cells; less extensive in superficial tufted angioma.",
   "GLUT1: Negative.",
   "WT1: Positive."
  ],
  "molecular": [],
  "differential": [
   [
    "Lobular capillary hemangioma",
    "TA/KHE show lymphatic-marker expression and platelet-rich microthrombi; lobular capillary hemangioma lacks this combination."
   ],
   [
    "Venous malformation",
    "VM has ectatic venous channels rather than capillary tufts and spindle endothelial proliferation."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "retiform-hemangioendothelioma",
  "cat": "vascular",
  "name": "Retiform hemangioendothelioma",
  "group": "Intermediate",
  "behavior": "Intermediate / rarely metastasizing",
  "site": "Predominantly dermis and subcutis of distal extremities; trunk and other sites less common.",
  "definition": "",
  "clinical": [
   "Age/sex: Broad age range, often young to middle-aged adults; no consistent sex predilection.",
   "Presentation: Slowly growing, usually painless red-purple plaque or nodule."
  ],
  "criteria": [
   "arborizing branching vascular channels; hyperchromatic endothelial cells with hobnail morphology and no or very low mitotic activity."
  ],
  "histology": [
   "Scanning magnification reveals characteristic elongated and narrow arborizing vascular channels with a striking resemblance to normal rete testis.",
   "Although this pattern is usually readily apparent, if the vascular channels are small or collapsed, the retiform architecture may be less discernible.",
   "Monomorphic endothelial cells with prominent protuberant nuclei having a characteristic tombstone or hobnail appearance line the blood vessels.",
   "These cells have scant cytoplasm, which seems to blend with the underlying stroma.",
   "Pleomorphism is absent and mitotic figures are rare.",
   "A prominent sclerotic stroma is noted.",
   "Intravascular lymphocytic infiltrates are present in about half of the cases."
  ],
  "ihc": [
   "CD31, CD34, and ERG: Positive; CD34 is often stronger.",
   "PROX1: Positive.",
   "D2-40 and VEGFR3: Usually negative, but exceptions occur.",
   "KSHV/HHV8: Negative.",
   "YAP1-rearranged tumors may show loss of the YAP1 C-terminal region."
  ],
  "molecular": [
   "YAP1 rearrangement may support diagnosis in challenging cases."
  ],
  "differential": [
   [
    "Papillary intralymphatic angioendothelioma",
    "PILA shows intraluminal papillary tufts with matchstick-like hobnail endothelial cells."
   ],
   [
    "Angiosarcoma",
    "Retiform HE is usually low-grade with retiform architecture and limited atypia; angiosarcoma shows destructive growth and greater atypia."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "papillary-intralymphatic-angioendothelioma",
  "cat": "vascular",
  "name": "Papillary intralymphatic angioendothelioma",
  "group": "Intermediate",
  "behavior": "Intermediate / rarely metastasizing",
  "site": "Dermis and subcutis, often of extremities.",
  "definition": "",
  "clinical": [
   "Age/sex: Broad age range; commonly reported in children and young adults.",
   "Presentation: Slow-growing, usually painless cutaneous or subcutaneous nodule."
  ],
  "criteria": [
   "poorly defined lymphatic vessels with stromal and intraluminal lymphocytes and proteinaceous fluid; intralymphatic, intraluminal hobnail proliferation of polarized matchstick-like columnar endothelial cells; expression of panendothelial and lymphatic markers."
  ],
  "histology": [
   "PILA is a poorly delineated dermal and/or subcutaneous proliferation of lymphatic channels showing variable intraluminal papillary tuft proliferation, with hyaline cores and intermixed lymphocytes with proteinaceous fluid.",
   "A lymphatic vascular malformation is often present nearby.",
   "The cavernous or slit-like lymphatic vascular channels are lined by columnar, matchstick-like, or hobnail endothelial cells.",
   "The lesional cells have eosinophilic cytoplasm and round uniform nuclei with indistinct nucleoli; they lack cytological atypia and mitoses."
  ],
  "ihc": [
   "CD31 and ERG: Positive; CD34 is less consistently positive.",
   "Podoplanin, VEGFR3, and PROX1: Lymphatic endothelial markers are positive."
  ],
  "molecular": [],
  "differential": [
   [
    "Retiform hemangioendothelioma",
    "PILA has intraluminal papillary projections with hyaline cores and lymphocytes; retiform HE has elongated rete-testis-like channels."
   ],
   [
    "Angiosarcoma",
    "PILA lacks high-grade atypia and destructive malignant growth."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "composite-hemangioendothelioma",
  "cat": "vascular",
  "name": "Composite hemangioendothelioma",
  "group": "Intermediate",
  "behavior": "Intermediate / rarely metastasizing",
  "site": "Usually distal extremities, particularly hands and feet; dermis and subcutis.",
  "definition": "",
  "clinical": [
   "Age/sex: Usually adults; no consistent sex predilection.",
   "Presentation: Slowly growing, painless or mildly symptomatic cutaneous/subcutaneous mass."
  ],
  "criteria": [
   "at least two morphologically distinct vascular tumor elements, most often closely resembling RHE and EHE; demonstration of neuroendocrine marker expression in neuroendocrine CHE."
  ],
  "histology": [
   "CHE is a poorly circumscribed, infiltrative lesion that is typically centered in the dermis and subcutis, although occasional cases are deep-seated or involve viscera.",
   "It comprises a complex admixture of histologically benign and malignant vascular components that vary greatly in their relative proportions.",
   "Most often the tumors show mixed morphological features of RHE and epithelioid hemangioendothelioma (EHE), although the characteristic myxochondroid matrix of EHE is not seen.",
   "Less often, foci resembling spindle cell hemangioma, angiosarcoma, and benign vascular lesions (lymphangioma, angiomatosis, vascular malformation, and cavernous hemangioma) are present.",
   "Most cases contain 2–3 components.",
   "Vacuolated, pseudolipoblastic endothelial cells are frequently present.",
   "The angiosarcoma-like areas are usually characterized by a low-grade appearance, with complex dissecting vascular channels showing subtle endothelial atypia and relatively few mitotic figures."
  ],
  "ihc": [
   "CD31, ERG, and FLI1: Consistently positive.",
   "CD34 and D2-40: Positive in approximately half of cases.",
   "CAMTA1: Negative.",
   "Neuroendocrine-differentiated cases: Synaptophysin and other neuroendocrine markers may be positive."
  ],
  "molecular": [
   "YAP1::MAML2 occurs in composite hemangioendothelioma and retiform hemangioendothelioma.",
   "PTBP1::MAML2 has been reported in composite hemangioendothelioma with neuroendocrine differentiation."
  ],
  "differential": [
   [
    "Retiform hemangioendothelioma",
    "Composite HE contains multiple vascular patterns in one lesion, not a purely retiform pattern."
   ],
   [
    "Angiosarcoma",
    "Composite HE is generally low-grade/intermediate; angiosarcoma shows overt malignant endothelial atypia and destructive growth."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "kaposi-sarcoma",
  "cat": "vascular",
  "name": "Kaposi sarcoma",
  "group": "Intermediate",
  "behavior": "Intermediate / rarely metastasizing",
  "site": "Skin most common; also oral mucosa, lymph nodes, and viscera. Distribution varies with clinical subtype and immune status.",
  "definition": "",
  "clinical": [
   "Age/sex: Strong male predominance in classic and endemic forms; age distribution varies by subtype.",
   "Presentation: Multifocal red-purple macules, plaques, or nodules; visceral disease may cause organ-specific symptoms."
  ],
  "criteria": [
   "proliferation of small slit-like vessels lined by minimally to mildly atypical cells and surrounded by bland spindle cells; extravasated erythrocytes and patchy lymphoplasmacytic infiltrates in the early stage."
  ],
  "histology": [
   "All five clinical and epidemiological KS subtypes show identical histological features.",
   "Early skin lesions show subtle vascular proliferation.",
   "In the patch stage, vascular spaces are increased in number, dissecting collagen fibers in the upper reticular dermis.",
   "Lining endothelial cells are flattened or oval, with no or minimal atypia.",
   "Pre-existing vessels may protrude into lumina of new vessels.",
   "Ovoid/spindle endothelial cell proliferations surround pre-existing vessels, and admixed lymphoplasmacytic infiltrates, extravasated erythrocytes, and hemosiderin deposits are common.",
   "Rarely, lesions resemble lymphangioma or hemangioma, causing diagnostic confusion."
  ],
  "ihc": [
   "CD31, CD34, and ERG: Positive in lining endothelial cells and spindle tumor cells.",
   "Podoplanin (D2-40): Positive.",
   "KSHV/HHV8: Almost invariably shows nuclear positivity; staining may be very focal."
  ],
  "molecular": [
   "KSHV/HHV8 detection by PCR or in situ hybridization may be useful when immunohistochemistry is negative in rare cases."
  ],
  "differential": [
   [
    "Spindle cell hemangioma",
    "Kaposi sarcoma is HHV8-positive; spindle cell hemangioma is HHV8-negative and has cavernous vascular spaces."
   ],
   [
    "Kaposiform hemangioendothelioma",
    "KHE is typically HHV8-negative and shows platelet-rich microthrombi."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "pseudomyogenic-hemangioendothelioma",
  "cat": "vascular",
  "name": "Pseudomyogenic hemangioendothelioma",
  "group": "Intermediate",
  "behavior": "Intermediate / rarely metastasizing",
  "site": "Usually distal lower extremities; often involves multiple tissue planes and may be multifocal within one region. Bone may also be involved.",
  "definition": "",
  "clinical": [
   "Age/sex: Predominantly young adults; male predominance (approximately 3.5:1); mean age about 30 years.",
   "Presentation: Slowly growing, often painful or tender soft-tissue mass; multifocal lesions are common."
  ],
  "criteria": [
   "plump spindle or (less commonly) epithelioid cells with abundant eosinophilic cytoplasm and vesicular chromatin; fascicular or sheet-like growth pattern; expression of ERG and keratins (AE1/AE3)."
  ],
  "histology": [
   "The tumor is composed of sheets and loose fascicles of plump spindle cells with abundant, brightly eosinophilic cytoplasm, sometimes mimicking rhabdomyoblasts.",
   "A minor component of cells with epithelioid cytomorphology is often present, but sometimes epithelioid cells predominate.",
   "Intraosseous lesions are often dominated by epithelioid cells with densely eosinophilic cytoplasm, associated with reactive woven bone, hemorrhage, and osteoclast-like giant cells.",
   "The tumor cells contain vesicular nuclei with generally small nucleoli.",
   "The degree of nuclear atypia is usually mild, and mitotic activity is scarce.",
   "About 10% of tumors show notable pleomorphism or large nucleoli.",
   "Occasional tumors may contain myxoid stroma."
  ],
  "ihc": [
   "Cytokeratins (AE1/AE3): Diffuse; MNF116 is negative.",
   "ERG and FLI1: Positive.",
   "CD31: Positive in approximately half of cases.",
   "SMA: Focal positivity in about one third.",
   "CD34: Negative.",
   "INI1 (SMARCB1): Retained.",
   "FOSB: Consistent nuclear expression."
  ],
  "molecular": [
   "FOSB rearrangement supports the diagnosis."
  ],
  "differential": [
   [
    "Epithelioid sarcoma",
    "Pseudomyogenic HE expresses endothelial markers and may express keratin; epithelioid sarcoma typically shows loss of INI1."
   ],
   [
    "Epithelioid hemangioendothelioma",
    "Pseudomyogenic HE has eosinophilic rhabdomyoblast-like cells and FOSB expression; EHE has characteristic fusion-defined epithelioid morphology."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "yap1-tfe3-hemangioendothelioma",
  "cat": "vascular",
  "name": "YAP1::TFE3 hemangioendothelioma",
  "group": "Intermediate",
  "behavior": "Intermediate / locally aggressive, metastatic potential",
  "site": "Superficial/deep soft tissue, bone, lung, and liver; virtually any site may be involved.",
  "definition": "",
  "clinical": [
   "Age/sex: Adults, 20–78 years (median 44); slight female predominance.",
   "Presentation: Solitary or multifocal mass; symptoms depend on the involved site."
  ],
  "criteria": [
   "solid growth and/or well-formed vascular channels lined by epithelioid endothelial cells with abundant eosinophilic cytoplasm.",
   "Desirable (in selected cases): TFE3 rearrangement; YAP1::TFE3 fusion; strong and diffuse immunohistochemical positivity for TFE3."
  ],
  "histology": [
   "It may also demonstrate cells in coalescing nests, clusters, and discohesive strands, as well as a pseudoalveolar growth pattern.",
   "These growth patterns may be present in variable proportions.",
   "There is often a myxoid to myxohyaline stroma.",
   "An epithelioid cytomorphology usually predominates, with the cells showing well-demarcated cell borders and abundant, glassy eosinophilic to vacuolated cytoplasm.",
   "The nuclei are typically vesicular with prominent nucleoli."
  ],
  "ihc": [
   "ERG and CD31: Consistently positive.",
   "CD34: Positive in approximately 80%.",
   "Low-molecular-weight keratins: Positive in approximately 20%.",
   "TFE3: Diffuse nuclear expression; rare conventional EHE may show TFE3 staining.",
   "YAP1 C-terminus: Frequently lost.",
   "CAMTA1: Usually negative; rare fusion-confirmed positive cases reported."
  ],
  "molecular": [
   "YAP1::TFE3 fusion supports and helps distinguish this entity from other vascular tumors."
  ],
  "differential": [
   [
    "Epithelioid hemangioendothelioma, WWTR1::CAMTA1 type",
    "YAP1::TFE3 type has TFE3 expression and YAP1::TFE3 fusion; conventional EHE has WWTR1::CAMTA1 fusion."
   ],
   [
    "Angiosarcoma",
    "YAP1::TFE3 HE lacks the marked cytologic atypia and destructive growth typical of angiosarcoma."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "epithelioid-hemangioendothelioma",
  "cat": "vascular",
  "name": "Epithelioid hemangioendothelioma",
  "group": "Intermediate",
  "behavior": "Intermediate / locally aggressive, metastatic potential",
  "site": "Soft tissue, lung, liver, and bone; soft-tissue lesions are usually solitary, whereas visceral and bone disease is often multifocal.",
  "definition": "",
  "clinical": [
   "Age/sex: Usually adults (mean about 51 years); rare in children; sexes equally affected.",
   "Presentation: Painful soft-tissue or bone mass; large-vessel involvement may cause occlusion, edema, or thrombophlebitis."
  ],
  "criteria": [
   "cords or nests of epithelioid cells with cytoplasmic vacuolization within a myxochondroid or hyaline stroma; absence of vasoformation, showing immunoreactivity for endothelial markers."
  ],
  "histology": [
   "Epithelioid hemangioendothelioma presents as a solid mass that lacks a lobular architecture.",
   "Angiocentric tumors expand the vessel wall, obliterate the lumen, and spread centrifugally into surrounding tissue, where they elicit a sclerotic response.",
   "Infiltrative growth into adjacent skeletal muscle or fat may be seen.",
   "The tumor is characterized by cords and nests of epithelioid cells in a myxohyaline stroma.",
   "tumor cells have moderate amounts of eosinophilic cytoplasm and round nuclei with inconspicuous nucleoli.",
   "Intracytoplasmic vacuoles are sometimes present and may contain erythrocytes (blister cells or signet-ring cells).",
   "Well-formed blood vessels are not present."
  ],
  "ihc": [
   "ERG and CD31: Typically positive.",
   "CD34 and D2-40: Less frequently positive.",
   "Cytokeratins: Positive in approximately 40%; EMA is unusual.",
   "SMA: Positive in approximately 50%.",
   "CAMTA1: Diffuse strong nuclear expression in most WWTR1::CAMTA1-fused tumors.",
   "TFE3: Variable in WWTR1::CAMTA1-fused tumors, usually not strong/diffuse; TFE3-fused tumors are CAMTA1-negative."
  ],
  "molecular": [
   "WWTR1::CAMTA1 fusion supports conventional epithelioid hemangioendothelioma."
  ],
  "differential": [
   [
    "Epithelioid hemangioma",
    "Epithelioid hemangioma is lobular and well-formed; EHE shows cords/nests of epithelioid cells in myxohyaline stroma."
   ],
   [
    "Angiosarcoma",
    "EHE typically has characteristic fusion and relatively uniform epithelioid cells; angiosarcoma shows overtly malignant infiltrative vascular growth."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "angiosarcoma",
  "cat": "vascular",
  "name": "Angiosarcoma",
  "group": "Malignant",
  "behavior": "Malignant vascular tumor",
  "site": "Skin of head and neck most common; also breast, soft tissue, bone, liver, heart, and spleen. Radiation-associated cases often involve breast skin.",
  "definition": "",
  "clinical": [
   "Age/sex: Cutaneous cases peak around the seventh decade and show male predominance; primary breast angiosarcoma favors younger women.",
   "Presentation: Purplish-red papules, nodules, or plaques; deep lesions are often rapidly growing, poorly defined, and painful."
  ],
  "criteria": [
   "vasoformative malignant tumor, or poorly differentiated tumor with expression of endothelial markers (CD31, ERG)."
  ],
  "histology": [
   "Angiosarcomas have an infiltrative growth pattern and show variable degrees of cytological atypia and architectural differentiation.",
   "Well-differentiated vasoformative areas are composed of atypical endothelial cells lining anastomosing vascular spaces, whereas more solid components show endothelial multilayering and sheets of cellular growth.",
   "The cells can range from spindled to large epithelioid with pale eosinophilic cytoplasm and vesicular nuclei.",
   "Cytoplasmic vacuoles containing fragmented erythrocytes can be present.",
   "Epithelioid angiosarcoma shows predominance of epithelioid cells forming nests or sheets.",
   "Most tumors show a high-grade morphology, with nuclear atypia, increased mitotic activity (most prominent in solid areas), and coagulative necrosis.",
   "There may be associated blood lakes, extensive hemorrhage, and organizing hematoma that obscure the neoplasm."
  ],
  "ihc": [
   "CD31: Typically membranous positive.",
   "ERG: Typically nuclear positive.",
   "CD34: Variable.",
   "D2-40: May be positive.",
   "Epithelioid tumors: Cytokeratin and/or EMA may be positive.",
   "Perivascular SMA-positive pericytes: Commonly absent.",
   "Radiation- and lymphedema-associated tumors: MYC often strongly positive.",
   "CAMTA1, TFE3, and FOSB: Negative; INI1 retained in nearly all cases."
  ],
  "molecular": [
   "MYC amplification, assessed by FISH or MYC immunohistochemistry, can help distinguish radiation-associated angiosarcoma from atypical vascular lesions."
  ],
  "differential": [
   [
    "Epithelioid hemangioendothelioma",
    "EHE shows characteristic fusion and more uniform epithelioid cells; angiosarcoma has marked atypia and destructive infiltrative growth."
   ],
   [
    "Anastomosing hemangioma",
    "Anastomosing hemangioma is cytologically bland and lacks endothelial multilayering."
   ]
  ],
  "pitfalls": [],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "glomus-tumor",
  "cat": "pericytic",
  "name": "Glomus Tumor",
  "group": "Benign / malignant spectrum",
  "behavior": "Usually benign; malignant tumors are aggressive; uncertain malignant potential is a separate category",
  "site": "Distal extremities, especially subungual region, hand, wrist, and foot; rare visceral/deep tumors, with an unusual gastric predilection.",
  "definition": "",
  "clinical": [
   "Cutaneous lesions: usually <10 mm, reddish-blue nodules with longstanding pain, often cold- or touch-triggered.",
   "Deep/visceral lesions present as nonspecific masses. Most patients are 20–40 years old; subungual tumors are more common in women. Multiple lesions occur in approximately 10%.",
   "Familial multiple glomus tumors (glomuvenous malformations) are autosomal dominant and associated with GLMN inactivation; NF1-associated digital tumors may be multiple."
  ],
  "criteria": [
   "Essential: monomorphic round-to-epithelioid cells with central round nuclei and sharply defined borders, arranged in perivascular nests.",
   "Malignant: marked nuclear atypia (irrespective of mitotic activity) OR atypical mitotic figures. A benign-appearing component is often present.",
   "If no benign precursor is identified, demonstrate SMA and pericellular collagen IV and/or supportive molecular findings.",
   "Tumors with at least one atypical feature other than nuclear pleomorphism, but not meeting malignant criteria, are of uncertain malignant potential."
  ],
  "histology": [
   "Glomus cells are small, uniform, rounded, with central round nuclei, amphophilic to lightly eosinophilic cytoplasm, and sharp borders; oncocytic/epithelioid change may occur.",
   "Solid type (~75%): nests of glomus cells around capillary-sized vessels.",
   "Glomuvenous malformation/glomangioma (~20%): cavernous hemangioma-like channels with small clusters of glomus cells.",
   "Glomangiomyoma: transition from round glomus cells to elongated mature smooth-muscle-like cells.",
   "Glomangiopericytoma pattern: branching hemangiopericytoma-like vessels. Glomangiomatosis: diffuse vascular-malformation-like architecture with glomus cells investing vessel walls.",
   "Symplastic glomus tumor: striking nuclear atypia without other malignant features (e.g., large size, deep location, mitotic activity, necrosis)."
  ],
  "ihc": [
   "Typically SMA and muscle-specific actin positive; h-caldesmon positive.",
   "Pericellular collagen IV is desirable, particularly for malignant tumors without a benign precursor.",
   "CD34 is focal or absent. BRAF V600E IHC may be positive in the mutated subset; gastric tumors are commonly synaptophysin-positive."
  ],
  "molecular": [
   "Sporadic soft-tissue/visceral tumors may harbor NOTCH-family rearrangements, commonly CARMN (MIR143HG)::NOTCH1/2/3.",
   "NOTCH rearrangements were not detected in subungual glomus tumors or other pericytic tumors in the supplied source.",
   "A small subset has BRAF or KRAS variants; BRAF variants have been associated with malignant histology.",
   "Familial multiple tumors: germline GLMN inactivation; NF1-associated tumors: biallelic NF1 inactivation."
  ],
  "differential": [
   [
    "Myopericytoma",
    "Round, sharply demarcated glomus cells in nests versus oval/spindle myoid cells in multilayered concentric perivascular cuffs."
   ],
   [
    "Angioleiomyoma",
    "Mature smooth-muscle bundles around variably sized channels versus uniform round cells around capillaries."
   ],
   [
    "Symplastic glomus tumor",
    "Marked atypia alone, without atypical mitoses or other malignant features, may be symplastic rather than malignant."
   ],
   [
    "Gastric GIST",
    "Gastric glomus tumor is usually SMA-positive and may be synaptophysin-positive; interpret a differential-directed panel with morphology."
   ],
   [
    "SFT/branching-vessel lesions",
    "A branching vascular pattern is not diagnostic; identify the characteristic perivascular round glomus-cell population and myoid phenotype."
   ]
  ],
  "pitfalls": [
   "Size >2 cm and deep location alone do not establish malignancy; these tumors may be of uncertain malignant potential.",
   "Infiltrative growth, high cellularity, and spindle-cell morphology are more frequent in malignant/uncertain-potential tumors but require integration with cytology and mitoses.",
   "Separate symplastic atypia from malignancy; atypical mitotic figures are a decisive malignant feature."
  ],
  "prognosis": [
   "Typical glomus tumors, glomuvenous malformations, and symplastic tumors are benign.",
   "Malignant tumors may metastasize; disease-related death has been reported in up to 40%. Some large visceral tumors without other atypical features have behaved aggressively."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "myopericytoma",
  "cat": "pericytic",
  "name": "Myopericytoma",
  "group": "Benign / malignant spectrum",
  "behavior": "Usually benign; rare deep-seated malignant tumors may metastasize",
  "site": "Usually dermis/subcutis, especially distal extremities; less often proximal extremities, neck, trunk, and oral cavity. Deep, visceral, and intracranial sites are rare.",
  "definition": "",
  "clinical": [
   "Usually a painless, slow-growing superficial nodule present for years; most are solitary, but multiple lesions/myopericytomatosis occur.",
   "Any age, predominantly adults. EBV association has been reported in patients with AIDS."
  ],
  "criteria": [
   "Essential: bland oval-to-spindle myoid cells in multilayered concentric growth around numerous small vessels.",
   "SMA, h-caldesmon, and collagen IV support the diagnosis; desmin/CD34 are at most focal.",
   "Malignant myopericytoma is exceptionally rare: typically deep, infiltrative, with marked atypia and high mitotic count."
  ],
  "histology": [
   "Unencapsulated, usually well-circumscribed nodular/lobular lesion; cellularity ranges from solid to hypocellular collagenous/myxoid.",
   "Characteristic concentric multilayered cuffs of bland oval-to-spindle myoid cells around numerous small vessels; vessel caliber varies and branching vessels may occur.",
   "Fascicular/whorled areas may resemble myofibroma or angioleiomyoma; glomus-like and combined patterns occur.",
   "Intravascular examples occur. Degenerative changes include symplastic atypia, hyalinization, and cystic change.",
   "Myopericytomatosis describes diffuse dermal/subcutaneous involvement by numerous microscopic nodules."
  ],
  "ihc": [
   "SMA, h-caldesmon, and collagen IV typically positive.",
   "Desmin and CD34 usually negative or only focally positive."
  ],
  "molecular": [
   "PDGFRB variants occur in a subset across myopericytoma, myopericytomatosis, and myofibroma; NOTCH3 variants have also been reported.",
   "Molecular testing is not clinically relevant for routine diagnosis in the supplied source."
  ],
  "differential": [
   [
    "Glomus tumor",
    "Concentric spindle/ovoid perivascular cuffs favor myopericytoma; round glomus cells in nests favor glomus tumor."
   ],
   [
    "Angioleiomyoma",
    "Mature eosinophilic smooth-muscle bundles and vascular channels favor angioleiomyoma; layered perivascular cells favor myopericytoma."
   ],
   [
    "Myofibroma",
    "Biphasic primitive cellular zones plus hyalinized myoid nodules favor myofibroma; uniform concentric cuffs favor myopericytoma."
   ],
   [
    "Solitary fibrous tumor",
    "Branching vessels overlap; concentric myoid cuffs and SMA/h-caldesmon support myopericytoma."
   ]
  ],
  "pitfalls": [
   "Intravascular growth does not imply malignancy.",
   "Degenerative/symplastic atypia may occur in otherwise conventional tumors.",
   "Increased cellularity alone is insufficient for malignancy; require convincing atypia, infiltrative growth, and high mitotic activity."
  ],
  "prognosis": [
   "Most do not recur, even after marginal/incomplete excision; apparent recurrence may represent persistent growth.",
   "Rare malignant tumors have shown aggressive growth, distant spread, and poor outcome."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "myofibroma-myofibromatosis",
  "cat": "pericytic",
  "name": "Myofibroma / Myofibromatosis",
  "group": "Benign; clinical risk depends on distribution",
  "behavior": "Solitary myofibroma has an excellent prognosis; multicentric/visceral infantile disease may be life-threatening",
  "site": "Solitary lesions: skin of extremities, head/neck, and trunk. Infantile myofibromatosis may involve liver, heart, GI tract, brain, and bone.",
  "definition": "",
  "clinical": [
   "May be congenital, arise in the first 2 years, or occur in adults; adult cases show male predominance.",
   "Solitary or multicentric. Congenital/early-childhood lesions may involve viscera or bone.",
   "A subset of familial infantile cases is autosomal dominant with variable penetrance; germline PDGFRB variants are established."
  ],
  "criteria": [
   "Essential: biphasic zonation with primitive cellular areas (often branching hemangiopericytoma-like vessels) and peripheral nodules/fascicles of hyalinized myoid spindle cells.",
   "Primitive zones may show mitoses, necrosis, and calcification, particularly in infants; these findings alone do not establish malignancy.",
   "Both components typically express SMA and collagen IV; desmin and h-caldesmon are usually negative."
  ],
  "histology": [
   "Well-circumscribed nodule with biphasic architecture.",
   "Primitive component: plump immature spindle cells with branching hemangiopericytoma-like vessels; cellularity and mitotic activity may be prominent.",
   "Mature component: peripheral nodules/fascicles of variably hyalinized myoid spindle cells; chondroid-appearing matrix may occur.",
   "Zonation may be haphazard or reversed in older children/adults. Infantile lesions may consist almost entirely of primitive cellular zones.",
   "Intravascular extension is common and does not imply malignancy. Atypical cases may show high cellularity, predominantly fascicular growth, infiltrative growth, or perineurial invasion."
  ],
  "ihc": [
   "Both components express SMA and collagen IV.",
   "Desmin and h-caldesmon are usually negative."
  ],
  "molecular": [
   "Germline PDGFRB variants underlie a subset of familial autosomal dominant infantile myofibromatosis.",
   "NOTCH3 variants have also been reported in familial myofibromatosis and across the myopericytoma/myofibroma spectrum.",
   "Routine molecular testing is not clinically relevant in the supplied source."
  ],
  "differential": [
   [
    "Myopericytoma",
    "Biphasic primitive-to-hyalinized zonation favors myofibroma; concentric multilayered cuffs throughout favor myopericytoma."
   ],
   [
    "Infantile hemangiopericytoma",
    "Historical term for cellular infantile myofibroma; use myofibroma."
   ],
   [
    "SFT",
    "Branching vessels overlap, but biphasic zonation and SMA/collagen IV support myofibroma."
   ],
   [
    "Malignant spindle-cell neoplasm",
    "Mitoses/necrosis can occur in primitive zones; integrate atypia, infiltrative pattern, and biphasic architecture."
   ]
  ],
  "pitfalls": [
   "Intravascular extension is common and is not a malignancy criterion.",
   "Mitoses, necrosis, and calcification may be present in cellular infantile lesions.",
   "Distinguish solitary from multicentric/generalized disease with visceral involvement."
  ],
  "prognosis": [
   "Solitary lesions have excellent prognosis and do not recur or metastasize.",
   "Infants with generalized disease involving viscera/brain have worse outcomes.",
   "PDGFRB-mutant pediatric disease may respond to tyrosine kinase inhibitors such as imatinib."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "srf-rearranged-myoid-neoplasm",
  "cat": "pericytic",
  "name": "SRF-Rearranged Myoid Neoplasm",
  "group": "Usually benign",
  "behavior": "Usually benign; rare metastatic case reported",
  "site": "Usually deep soft tissue (skeletal muscle); less often subcutis. Trunk, head/neck, and extremities; rare visceral examples.",
  "definition": "",
  "clinical": [
   "Painless mass of variable duration; wide age range (infancy–63 years), most in children/young adults; approximately equal sex distribution."
  ],
  "criteria": [
   "Essential: monomorphic ovoid-to-spindle cells with fibrillary cytoplasm in short fascicles, files, or solid growth, showing myoid/immature smooth-muscle differentiation.",
   "One or more smooth-muscle markers support myoid differentiation; myogenin and MYOD1 should be negative.",
   "Definitive diagnosis requires SRF fusion detection; targeted RNA sequencing or SRF break-apart FISH is recommended."
  ],
  "histology": [
   "Well-demarcated, unencapsulated, homogeneous tan-white/rubbery mass; most <5 cm, occasional tumors >15 cm.",
   "Uniform ovoid-to-spindle cells resembling smooth muscle, with fibrillary cytoplasm and bland nuclei, arranged in short fascicles/files or solid areas.",
   "Some show myofibroma-like biphasic growth with primitive round-cell nests and surrounding myoid fascicles; tumor may protrude into dilated vessels.",
   "Calcification and collagenous stroma are common. Most have low mitotic activity, but a subset has >10 mitoses/2 mm² and focal necrosis."
  ],
  "ihc": [
   "Most express SMA, desmin, and h-caldesmon; profile varies by fusion partner.",
   "SRF::RELA commonly coexpresses SMA/desmin; SRF::ICA1L is often desmin-negative.",
   "Cytokeratin expression is variable. Myogenin and MYOD1 are negative."
  ],
  "molecular": [
   "Defining SRF fusion; common partners RELA, ICA1L, CITED1/2, NCOA2; rare partners include MKL2, C3orf62, ARGFXP1, NFKBIE.",
   "Most have similar SRF exon 4 breakpoints. Confirm with targeted RNA sequencing or SRF break-apart FISH.",
   "SRF fusions also occur in a rare subset of well-differentiated spindle-cell rhabdomyosarcoma in very young children; correlate with skeletal-muscle markers."
  ],
  "differential": [
   [
    "Leiomyoma/leiomyosarcoma",
    "Smooth-muscle markers overlap; SRF fusion and full morphology/context distinguish. High mitotic activity or necrosis warrants careful evaluation."
   ],
   [
    "Myofibroma",
    "Myofibroma has characteristic biphasic primitive/hyalinized zones; SRF tumor more often has short smooth-muscle-like fascicles and requires fusion confirmation."
   ],
   [
    "Spindle-cell rhabdomyosarcoma",
    "Myogenin/MYOD1 expression supports skeletal-muscle differentiation; usual SRF-rearranged myoid neoplasm is negative."
   ],
   [
    "Other pericytic tumors",
    "SMA/desmin/h-caldesmon are not specific; SRF fusion is required for definitive classification."
   ]
  ],
  "pitfalls": [
   "Smooth-muscle phenotype alone is insufficient.",
   "High mitotic activity/focal necrosis occur in a minority; integrate fusion, morphology, and clinical behavior.",
   "A reported metastatic tumor was 19 cm, highly mitotic, and SRF::ICA1L-positive; this does not establish generally malignant behavior."
  ],
  "prognosis": [
   "Most follow a benign course; one lung-metastatic case is reported in the supplied source."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "angioleiomyoma",
  "cat": "pericytic",
  "name": "Angioleiomyoma",
  "group": "Benign",
  "behavior": "Benign; recurrence after excision is very uncommon",
  "site": "Usually dermis/subcutis of extremities (lower > upper); also head/neck and trunk. Solid subtype favors lower extremity in women; venous subtype more often head/neck; cavernous subtype more often upper extremity.",
  "definition": "",
  "clinical": [
   "Firm, well-circumscribed, slow-growing nodule; approximately half are painful, particularly solid type.",
   "Broad age range, peaking in third–sixth decades; overall M:F approximately 2:3. Usually solitary and <2 cm."
  ],
  "criteria": [
   "Essential: well-circumscribed tumor of cytologically bland, well-differentiated smooth-muscle cells around variably sized vascular channels.",
   "Subtypes by predominant vascular morphology: solid, venous, cavernous; mixed patterns are common.",
   "SMA and h-caldesmon are desirable; desmin and calponin are commonly positive."
  ],
  "histology": [
   "Bundles of bland smooth-muscle cells with intervening vessels of variable caliber.",
   "Solid: compact smooth-muscle bundles with thin-walled slit-like channels.",
   "Venous: thick-walled muscle-coated vessels; vessel-wall muscle swirls and blends with intervascular bundles.",
   "Cavernous: dilated vascular channels with intervascular smooth-muscle bundles that may be difficult to distinguish from vessel walls.",
   "Myopericytoma-like concentric perivascular areas may occur. Adipocytic metaplasia, hyalinization, calcification, and degenerative atypia may be present; mitoses are absent."
  ],
  "ihc": [
   "Strong diffuse SMA and calponin; usually diffuse h-caldesmon and desmin.",
   "HMB45 and Melan-A are negative, including tumors with adipocytic metaplasia."
  ],
  "molecular": [
   "A subset has NOTCH2 rearrangements or PDGFRB/NOTCH3 variants; rare reports include Xq22/IRS4 rearrangement and CARMN::TXK fusion.",
   "Molecular testing is not clinically relevant for routine diagnosis."
  ],
  "differential": [
   [
    "Myopericytoma",
    "Mature smooth-muscle bundles/channels favor angioleiomyoma; concentric multilayered cuffs of less eosinophilic myoid cells favor myopericytoma."
   ],
   [
    "Glomus tumor",
    "Uniform round glomus cells in perivascular nests versus mature smooth-muscle fascicles."
   ],
   [
    "Angiomyolipoma",
    "Do not call angioleiomyoma with adipocytic metaplasia angiomyolipoma; PEComa typically expresses HMB45/Melan-A."
   ],
   [
    "Leiomyoma",
    "Numerous vascular channels intimately associated with smooth-muscle bundles define angioleiomyoma."
   ]
  ],
  "pitfalls": [
   "Adipocytic metaplasia does not imply angiomyolipoma; HMB45/Melan-A remain negative.",
   "Degenerative atypia may occur, but mitoses are absent in conventional angioleiomyoma.",
   "The continuum with myopericytoma can complicate classification; focus on mature smooth-muscle bundles versus concentric perivascular layering."
  ],
  "prognosis": [
   "Benign; recurrence after surgical excision is very uncommon."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "leiomyoma",
  "cat": "muscle",
  "name": "Leiomyoma",
  "group": "Smooth muscle tumors",
  "behavior": "Benign",
  "site": "Somatic type: deep subcutis or skeletal muscle of the extremities. Gynecological type: pelvis, abdomen, retroperitoneum, abdominal wall, omentum, mesentery, peritoneal surface, and round ligament.",
  "definition": "Benign smooth muscle tumor of deep somatic soft tissue, including retroperitoneal and abdominal sites.",
  "clinical": [
   "Somatic tumors occur mainly in middle-aged adults without sex predilection; gynecological-type tumors occur predominantly in women, often around perimenopause.",
   "Somatic lesions are usually solitary and may calcify. Gynecological-type retroperitoneal/abdominal lesions may be multiple and are associated in some patients with concurrent uterine leiomyomas or prior hysterectomy for leiomyomas.",
   "Local recurrence is not expected for somatic leiomyoma; recurrence is reported in fewer than 10% of gynecological-type retroperitoneal/abdominal lesions."
  ],
  "criteria": [
   "Essential: intersecting fascicles and bundles of benign, mature smooth muscle with essentially no mitotic activity.",
   "Somatic type: essentially no atypia, no necrosis, and less than 1 mitosis/7.95 mm² (equivalent to <1/50 HPF using a 0.45-mm field).",
   "Gynecological type: up to 10 mitoses/7.95 mm² may be acceptable only in the absence of necrosis and significant cytological atypia; focal degenerative atypia requires careful search for mitoses and additional sampling."
  ],
  "histology": [
   "Somatic tumors are circumscribed, tan-gray to white, often rubbery and whorled; stromal hyalinization and calcification are frequent. Occasional mucoid-cystic degeneration occurs.",
   "Somatic-type cells closely resemble normal smooth muscle: abundant eosinophilic cytoplasm and uniform blunt-ended, cigar-shaped nuclei in orderly intersecting and perpendicular fascicles.",
   "Gynecological-type tumors resemble uterine leiomyoma and are often paucicellular, with richer vascular stroma and sometimes greater cellularity. Macrotrabecular/microtrabecular patterns, fibrosis, hyalinization, calcification, myxoid/cystic change, focal epithelioid or clear-cell change, nuclear palisading, metaplastic bone, and fatty differentiation may occur.",
   "Deep leiomyoma should not show tumor necrosis. Focal degenerative nuclear atypia must trigger additional sampling and a deliberate search for mitotic activity."
  ],
  "ihc": [
   "Both types: usually strong, diffuse SMA, desmin, and h-caldesmon; S100 is negative.",
   "Gynecological type: ER, PR, and WT1 are almost always expressed.",
   "Somatic soft-tissue type: ER and PR are negative. Interpret hormone-receptor status in the context of site and morphology."
  ],
  "molecular": [
   "Routine diagnostic molecular testing is not clinically relevant.",
   "Gynecological-type retroperitoneal/abdominal leiomyomas may share uterine leiomyoma alterations: HMGA2 or PLAG1 rearrangements, MED12 exon 2 mutations, and rare KAT6B::KANSL1 or EWSR1::PBX3 fusions."
  ],
  "differential": [
   [
    "Leiomyosarcoma",
    "Any mitotic activity or atypia in a somatic smooth-muscle tumor warrants concern; assess the entire lesion for atypia, mitoses, necrosis, and infiltrative growth. Gynecological-type lesions have a different accepted mitotic range, but necrosis or significant atypia is not acceptable."
   ],
   [
    "EBV-associated smooth muscle tumor",
    "Consider in immunosuppressed patients, unusual/multifocal sites, or tumors with primitive round-cell areas; EBER in situ hybridization is required."
   ],
   [
    "GIST or other spindle-cell neoplasm",
    "Use site, morphology, and a context-directed panel; smooth-muscle markers should be interpreted as a panel rather than individually."
   ]
  ],
  "pitfalls": [
   "Do not apply uterine/gynecological-type mitotic thresholds to somatic deep soft-tissue leiomyoma.",
   "Focal degenerative atypia in gynecological-type lesions is not automatically malignant, but requires adequate sampling.",
   "Recurrence of gynecological-type retroperitoneal leiomyoma has been reported without subsequent progression or metastasis."
  ],
  "prognosis": [
   "Benign regardless of type; complete excision is curative. There is no metastatic risk. Rare local recurrences occur in gynecological-type retroperitoneal/abdominal lesions."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "ebv-associated-smooth-muscle-tumor",
  "cat": "muscle",
  "name": "EBV-Associated Smooth Muscle Tumor",
  "group": "Smooth muscle tumors",
  "behavior": "Uncertain behavior; clinical course is immune-status dependent",
  "site": "Any site. HIV-associated tumors favor intra- or extra-axial CNS; post-transplant tumors most often involve liver, followed by lung, gastrointestinal tract, and spleen. Head/neck and lymph nodes may also be involved.",
  "definition": "Smooth muscle neoplasm associated with EBV infection, usually in the setting of T-lymphocyte immunosuppression.",
  "clinical": [
   "Strongly associated with HIV/AIDS, solid-organ transplantation, and less commonly congenital/primary immunodeficiency (including GATA2 or CARMIL2 deficiency). Rare cases occur in immunocompetent or iatrogenically immunosuppressed patients.",
   "May arise months to years after onset of immunodeficiency or transplantation. Presentation depends on site and may include mass effect, neurological deficits, GI obstruction/bleeding/perforation, or endobronchial symptoms.",
   "Multicentric distribution is not uncommon. Multiple lesions should not automatically be interpreted as metastases."
  ],
  "criteria": [
   "Essential: clinical history of immunosuppression; neoplasm with smooth-muscle differentiation; EBER-positive tumor cells by in situ hybridization.",
   "EBER in situ hybridization is necessary for diagnosis; smooth-muscle immunophenotype alone is insufficient."
  ],
  "histology": [
   "Intersecting fascicles of spindle cells with abundant eosinophilic cytoplasm and elongated nuclei often resemble leiomyoma. A second population of primitive-appearing round/oval smooth-muscle cells is common and may be admixed.",
   "Patterns may be epithelioid, tightly packed, or hemangiopericytoma-like. Atypia is usually mild to moderate but may be marked, particularly in HIV-positive patients; mitotic activity is generally low but hotspots may exceed 10/2 mm².",
   "Tumor infiltration is common, usually sparse but occasionally more pronounced. Intratumoral lymphocytes are mainly CD8-positive and EBER-negative; the neoplastic smooth-muscle cells are EBER-positive."
  ],
  "ihc": [
   "Neoplastic cells are consistently and diffusely positive for SMA and h-caldesmon; desmin is variable and often focal.",
   "EBER in situ hybridization is consistently positive in tumor cells and is essential. Do not mistake EBER-negative intratumoral lymphocytes for the neoplastic population."
  ],
  "molecular": [
   "EBV demonstration, especially EBER in situ hybridization, is the diagnostic molecular pathology test.",
   "Multicentric lesions may represent independent EBV infection events rather than metastases from one clone. Post-transplant tumors may be donor- or recipient-derived.",
   "MYC overexpression and AKT/mTOR pathway activation have been implicated; these are pathogenetic observations, not routine diagnostic requirements."
  ],
  "differential": [
   [
    "Leiomyoma / leiomyosarcoma",
    "Smooth-muscle morphology overlaps. Clinical immunosuppression and EBER positivity in tumor cells establish EBV-SMT."
   ],
   [
    "Metastatic smooth-muscle tumor",
    "Multifocality is common and may reflect independent infection events; do not assume dissemination of one clone."
   ],
   [
    "Other spindle-cell neoplasm",
    "Demonstrate smooth-muscle differentiation and localize EBER signal to neoplastic cells."
   ]
  ],
  "pitfalls": [
   "Do not use the discouraged labels AIDS-associated EBV-positive SMT, post-transplant EBV-positive SMT, EBV-associated leiomyoma, or EBV-associated leiomyosarcoma.",
   "Histological grade is not a reliable predictor of behavior or outcome.",
   "EBER must be positive in tumor cells; intratumoral CD8-positive lymphocytes are generally EBER-negative."
  ],
  "prognosis": [
   "Outcome depends mainly on the patient's immune status; histological grading is not a reliable prognostic indicator.",
   "Overall prognosis may be more favorable than conventional leiomyosarcoma, but multifocal organ involvement and intracranial disease correlate with worse survival.",
   "Surgery is used for symptomatic or critical-site lesions. Immune restoration (antiretroviral optimization or reduction of immunosuppression when feasible) is central; mTOR inhibitors have shown reported benefit. Chemotherapy and radiotherapy are generally considered ineffective."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "leiomyosarcoma",
  "cat": "muscle",
  "name": "Leiomyosarcoma",
  "group": "Smooth muscle tumors",
  "behavior": "Malignant",
  "site": "Deep soft tissue of extremities and retroperitoneal/intra-abdominal cavities, frequently with vascular origin (especially IVC and tributaries). Visceral LMS arises in smooth-muscle-rich organs and has distinct biology.",
  "definition": "Malignant mesenchymal neoplasm with smooth-muscle differentiation.",
  "clinical": [
   "Usually presents with a mass effect and/or pain. IVC tumors may cause Budd–Chiari syndrome, leg edema, or deep-vein thrombosis.",
   "Most cases occur in the fifth to seventh decades. Retroperitoneal tumors are more common in women; extremity tumors show a slight male predominance.",
   "Most are sporadic. Predisposition settings include Li–Fraumeni syndrome, retinoblastoma, and genomic-instability syndromes; radiation and cyclophosphamide are reported risk factors."
  ],
  "criteria": [
   "Essential: neoplasm with morphological and/or immunohistochemical evidence of smooth-muscle differentiation, with variable nuclear pleomorphism and mitotic activity.",
   "Recognize intersecting fascicles of spindle cells with eosinophilic/fibrillary cytoplasm, blunt-ended nuclei, variable pleomorphism, and usually conspicuous mitotic activity; atypical mitoses and tumor necrosis support malignancy.",
   "Any mitoses in an adult smooth-muscle tumor warrant careful evaluation for malignancy in the supplied source."
  ],
  "histology": [
   "Usually intersecting fascicles of spindle cells; focal storiform or microcystic patterns and rare epithelioid morphology occur. Cells have eosinophilic, sometimes fibrillary cytoplasm, elongated ovoid nuclei with blunt ends, small nucleoli, and variable pleomorphism.",
   "Mitotic activity is usually conspicuous and atypical mitoses may be present. Necrosis, hemorrhage, cystic degeneration, lymphovascular invasion, and occasional chronic inflammation may occur.",
   "Poorly differentiated/dedifferentiated areas may resemble undifferentiated pleomorphic sarcoma and may be spindled, polygonal, epithelioid, or rhabdoid with bizarre multinucleated cells and brisk mitoses. A typical LMS component or prior history is needed to support this interpretation.",
   "Visceral LMS (uterus, GI tract, dermis) should be considered separately because of distinct biology."
  ],
  "ihc": [
   "Typically positive for desmin, SMA, smooth-muscle myosin, and h-caldesmon. h-Caldesmon is the most specific of these, but no single marker is entirely lineage-specific; concordant expression of multiple markers is more persuasive.",
   "Expression may decrease or be lost in poorly differentiated/dedifferentiated areas.",
   "Focal or weak CD34, KIT, DOG1, keratin, or EMA can occur and should not override morphology."
  ],
  "molecular": [
   "No consistent disease-defining genetic alteration; routine diagnostic molecular testing is not clinically relevant.",
   "Complex genomes commonly show widespread copy-number gains/losses, chromothripsis, and whole-genome duplication. TP53 and RB1 are frequently biallelically inactivated; PTEN, CDKN2A, ATRX, ATM, BRCA2, MYOCD, and other pathway alterations are reported.",
   "Gene-expression studies describe molecular groups with smooth-muscle differentiation enrichment, less differentiated/immunogenic features, and visceral/uterine enrichment; these are not routine diagnostic classifiers."
  ],
  "differential": [
   [
    "Leiomyoma",
    "Compare mitotic activity, cytological atypia, tumor necrosis, and infiltrative growth; site-specific criteria matter, particularly for gynecological-type leiomyoma."
   ],
   [
    "EBV-associated smooth muscle tumor",
    "Look for immunosuppression, primitive round-cell component, and EBER positivity in tumor cells."
   ],
   [
    "Undifferentiated pleomorphic sarcoma",
    "In poorly differentiated tumors, require a recognizable LMS component or prior LMS history; smooth-muscle markers may be lost in dedifferentiated areas."
   ],
   [
    "GIST / other spindle-cell tumors",
    "Focal/weak KIT, DOG1, CD34, keratin, or EMA can occur in LMS; interpret the complete panel and morphology."
   ]
  ],
  "pitfalls": [
   "Do not diagnose LMS from SMA positivity alone; use multiple smooth-muscle markers and morphology.",
   "Dedifferentiated areas may lose smooth-muscle markers, so sample and search for a conventional component.",
   "Visceral LMS is biologically distinct from primary soft-tissue LMS and should not be casually pooled with it.",
   "Prognostic variables include age, retroperitoneal location, size (>4–5 cm), bone/neurovascular involvement, prior disruptive surgery, mitotic activity, FNCLCC grade, and intratumoral vascular invasion."
  ],
  "prognosis": [
   "Aggressive tumor with significant risk of local recurrence, metastasis, and disease-related mortality.",
   "Metastatic risk is associated with older age, retroperitoneal location, larger size, bone/neurovascular involvement, mitotic activity, FNCLCC grade, and intratumoral vascular invasion.",
   "Disease-specific survival is associated with age, metastases at presentation, AJCC stage, size >50 mm, FNCLCC grade, and RB1/ATRX alterations."
  ],
  "supplement": [
   "Pleomorphic leiomyosarcoma shows large spindled cells with deeply eosinophilic cytoplasm; use a muscle panel (SMA, desmin, h-caldesmon) (Goldblum)"
  ],
  "figs": [
   "lms-pleo"
  ]
 },
 {
  "id": "rhabdomyoma-adult-fetal-and-genital",
  "cat": "muscle",
  "name": "Rhabdomyoma (Adult, Fetal, and Genital)",
  "group": "Skeletal muscle tumors",
  "behavior": "Benign",
  "site": "Adult and fetal types predominantly head and neck (parapharyngeal space, salivary glands, larynx, oral cavity); other sites include bladder, mediastinum, abdomen/pelvis, extremities, vulva, and scrotum. Genital type arises in genital tract, especially vagina, or paratesticular region.",
  "definition": "Benign extracardiac mesenchymal tumor with skeletal-muscle differentiation.",
  "clinical": [
   "Usually a slow-growing painless mass, although rapid growth and local compressive symptoms may occur. Adult rhabdomyoma may be unifocal or multifocal; fetal tumors are usually solitary.",
   "Adult type: median age about 60 years, male predominance. Fetal type occurs at all ages with peaks below 3 years and around 60 years; about one quarter are congenital.",
   "Multicentric fetal rhabdomyoma is associated with Gorlin syndrome (PTCH1); cases have also been reported with Birt–Hogg–Dubé syndrome (FLCN)."
  ],
  "criteria": [
   "Essential: well-circumscribed mass without invasion, composed of cells showing skeletal-muscle differentiation.",
   "Strong desmin, MYOD1, and myogenin expression supports skeletal-muscle lineage; MYOD1 and myogenin label primitive spindle cells."
  ],
  "histology": [
   "Unencapsulated lobular mass.",
   "Adult type: large polygonal cells with abundant granular eosinophilic cytoplasm, small round vesicular nuclei, and distinct borders. Spider-cell vacuoles, rod-like inclusions, or cross-striations may occur; mitoses and clear-cell change are rare.",
   "Classic fetal type: irregular bundles of immature skeletal-muscle fibers in myxoid stroma; fetal myotube-like spindle cells have central oblong nuclei and eosinophilic cytoplasm. Intermediate/juvenile lesions are more cellular with less myxoid stroma and differentiated rhabdomyoblasts. Cellular fetal type is more uniform and may show mitoses (up to 5/50 mm²), but lacks atypia, infiltrative margins, atypical mitoses, and necrosis.",
   "Female genital type: small polypoid lesions with loose fibrous tissue and differentiated spindle, polygonal, or elongated rhabdomyoblasts; cross-striations may be seen. Vaginal lesions lack a cambium layer. Male genital lesions resemble adult or fetal type and may be markedly sclerotic."
  ],
  "ihc": [
   "Desmin, MYOD1, and myogenin are positive; desmin is generally strong and diffuse.",
   "Focal SMA expression may occur."
  ],
  "molecular": [
   "Routine molecular testing is not clinically relevant.",
   "Fetal rhabdomyoma may involve Hedgehog pathway activation; PTCH1 loss-of-function underlies Gorlin syndrome-associated cases. A few adult tumors also show evidence of Hedgehog pathway activation."
  ],
  "differential": [
   [
    "Embryonal rhabdomyosarcoma",
    "Rhabdomyoma is circumscribed and lacks invasion; fetal rhabdomyoma may be cellular and mitotically active but lacks atypical mitoses, necrosis, and infiltrative margins."
   ],
   [
    "Vaginal embryonal rhabdomyosarcoma",
    "Genital rhabdomyoma is polypoid but lacks the subepithelial cambium layer characteristic of botryoid ERMS."
   ],
   [
    "Parathyroid adenoma",
    "Rare head-and-neck rhabdomyomas may mimic parathyroid lesions; skeletal-muscle markers and morphology clarify lineage."
   ]
  ],
  "pitfalls": [
   "Do not use the discouraged term rhabdomyomatous hamartoma for these extracardiac neoplasms.",
   "Mitotic activity in cellular fetal rhabdomyoma does not by itself establish malignancy.",
   "Genital rhabdomyoma may show some cytological atypia; correlate with circumscription, lack of invasion, and absence of mitoses."
  ],
  "prognosis": [
   "Benign. Local growth may cause site-related symptoms; multicentric fetal lesions may be associated with syndromic disease."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "inflammatory-rhabdomyoblastic-tumor",
  "cat": "muscle",
  "name": "Inflammatory Rhabdomyoblastic Tumor",
  "group": "Skeletal muscle tumors",
  "behavior": "Usually indolent; malignant progression is recognized",
  "site": "Predominantly deep soft tissue of extremities and trunk; may occur at other soft-tissue sites.",
  "definition": "A skeletal-muscle-lineage neoplasm with prominent inflammatory infiltrate and distinctive rhabdomyoblastic tumor cells.",
  "clinical": [
   "Typically presents as a slowly growing mass. The supplied source describes a spectrum from tumors with indolent behavior to rare tumors with malignant progression.",
   "Clinical context and adequate sampling are important because the inflammatory background may obscure the neoplastic cells."
  ],
  "criteria": [
   "Recognize a neoplasm with skeletal-muscle differentiation in a conspicuous inflammatory background.",
   "Assess cytological atypia, mitotic activity, necrosis, infiltrative growth, and any evidence of progression; do not infer benignity from the inflammatory component alone."
  ],
  "histology": [
   "Inflammatory background is a prominent component and may obscure the neoplastic population.",
   "Rhabdomyoblastic cells show variable size and shape, with eosinophilic cytoplasm and skeletal-muscle differentiation; the supplied source emphasizes the inflammatory and rhabdomyoblastic combination.",
   "Near-haploidization or widespread loss of heterozygosity may be demonstrable in selected cases."
  ],
  "ihc": [
   "Use skeletal-muscle lineage markers (desmin, MYOD1, and myogenin) to establish rhabdomyoblastic differentiation, interpreted with the morphology.",
   "The supplied source does not establish a single immunophenotypic marker as independently diagnostic."
  ],
  "molecular": [
   "Near-haploidization or widespread loss of heterozygosity is a desirable finding in selected cases, not a universal requirement."
  ],
  "differential": [
   [
    "Rhabdomyosarcoma",
    "Compare the inflammatory-rich architecture and clinical behavior with conventional ERMS, ARMS, and spindle/sclerosing RMS; establish skeletal-muscle lineage."
   ],
   [
    "Inflammatory myofibroblastic tumor",
    "A dense inflammatory infiltrate can overlap; demonstrate skeletal-muscle differentiation rather than assuming myofibroblastic lineage."
   ],
   [
    "Pleomorphic sarcoma with rhabdomyoblastic differentiation",
    "Correlate the extent and distribution of skeletal-muscle markers with the characteristic inflammatory-rhabdomyoblastic morphology."
   ]
  ],
  "pitfalls": [
   "Do not equate inflammatory background with reactive lesion.",
   "Distinguish the usual indolent course from the recognized malignant-progression category.",
   "Ancillary molecular findings are desirable in selected cases, not required in every case."
  ],
  "prognosis": [
   "The source recognizes uncertain-behavior and malignant-progression categories; behavior must be assessed in the context of morphology and clinical follow-up."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "embryonal-rhabdomyosarcoma",
  "cat": "muscle",
  "name": "Embryonal Rhabdomyosarcoma",
  "group": "Skeletal muscle tumors",
  "behavior": "Malignant; generally more favorable than other RMS subtypes",
  "site": "Common in children and adolescents; can arise at many sites. Botryoid pattern occurs on mucosal surfaces; paratesticular tumors often show spindle-cell morphology.",
  "definition": "Malignant skeletal-muscle neoplasm recapitulating embryonic skeletal-muscle differentiation.",
  "clinical": [
   "Occurs predominantly in children. ERMS is associated with RAS-pathway predisposition syndromes including Costello (HRAS), NF1, and Noonan; associations also include Beckwith–Wiedemann, DICER1-related predisposition, and Li–Fraumeni syndrome.",
   "About 7% of patients with RMS may harbor a germline cancer-predisposition variant; ERMS is more likely than ARMS to be associated with one."
  ],
  "criteria": [
   "Essential: primitive round and spindle-cell morphology with scattered differentiated rhabdomyoblasts; desmin positivity with heterogeneous nuclear myogenin and/or MYOD1; absence of FOXO1 fusion.",
   "Desirable: exclude MYOD1 p.(Leu122Arg) mutation and recurrent VGLL2/VGLL3- or NCOA2/NCOA3-related fusions, especially in spindle-cell lesions."
  ],
  "histology": [
   "Primitive mesenchymal cells span stages of myogenesis: stellate cells with sparse amphophilic cytoplasm, differentiating tadpole/spider cells, and occasional terminal differentiation with cross-striations or myotubes.",
   "Typical tumors contain variably differentiated rhabdomyoblasts in loose myxoid mesenchyme with alternating dense and loose cellularity. Poorly differentiated dense areas may mimic ARMS.",
   "Botryoid ERMS is polypoid and has a subepithelial cambium layer of condensed tumor cells over hypocellular myxoid stroma with radially oriented capillaries.",
   "Spindle-cell morphology is particularly seen in paratesticular tumors. Cartilaginous differentiation may occur, especially in female genitourinary tumors and DICER1-altered cases.",
   "Anaplastic ERMS contains markedly enlarged atypical cells with hyperchromatic nuclei and often bizarre multipolar mitoses. In children, extensively pleomorphic tumors are classified as anaplastic ERMS rather than pleomorphic RMS.",
   "A small subset has neuroectodermal elements ranging from ganglion cells/neuropil to mature ganglioneuroma, ganglioneuroblastoma, or primitive neuroblastoma; this component may be focal and missed in biopsy."
  ],
  "ihc": [
   "Desmin is essentially always positive, with variable extent. Myogenin and MYOD1 are positive in essentially all cases, but the number of positive nuclei is variable and may be extensive in dense-cellular ERMS.",
   "SMA and muscle-specific actin are frequently positive. Aberrant keratin, S100, CD56, synaptophysin, or neurofilament expression may occur; do not infer neural differentiation without corresponding morphology and neural-marker profile.",
   "p53 IHC may help identify anaplastic cases for further TP53 evaluation. H3K27me3 loss occurs in more than half and does not distinguish ERMS from malignant Triton tumor."
  ],
  "molecular": [
   "Absence of PAX3::FOXO1 and PAX7::FOXO1 distinguishes ERMS from fusion-positive ARMS.",
   "RAS-pathway alterations (NRAS, KRAS, HRAS, NF1, FGFR4), PI3K-pathway alterations (PTEN, PIK3CA), and cell-cycle pathway alterations (FBXW7, CTNNB1) are reported. HRAS/KRAS variants are enriched in infants; NRAS variants in adolescents.",
   "11p15.5 loss of heterozygosity and IGF2/H19/CDKN1C imprinting-region dysregulation are common pathogenetic themes. TP53 alterations occur in a subset and may associate with anaplasia.",
   "Exclude MYOD1 p.(Leu122Arg) and defining fusions in spindle-cell tumors when indicated."
  ],
  "differential": [
   [
    "Alveolar RMS",
    "ARMS typically has strong homogeneous nuclear myogenin and a PAX3/7::FOXO1 or alternative defining fusion; ERMS has heterogeneous myogenin/MYOD1 and lacks FOXO1 fusion."
   ],
   [
    "MYOD1-mutant spindle/sclerosing RMS",
    "Requires MYOD1 p.(Leu122Arg); may show spindle/sclerosing morphology and aggressive behavior."
   ],
   [
    "Fusion-associated spindle-cell RMS",
    "Monomorphic spindle-cell morphology with a defining fusion; test VGLL2/VGLL3, NCOA2/NCOA3-related groups as appropriate."
   ],
   [
    "Neuroblastoma / ganglioneuroblastic tumor",
    "A true neuroectodermal component requires morphologic and immunophenotypic evidence; aberrant neural-marker expression alone in ERMS is insufficient."
   ]
  ],
  "pitfalls": [
   "Primitive dense-cellular ERMS may mimic ARMS; do not diagnose ARMS by morphology alone.",
   "Botryoid ERMS has a cambium layer; genital rhabdomyoma does not.",
   "Anaplasia in a child remains an ERMS pattern, not adult-type pleomorphic RMS.",
   "Neuroectodermal differentiation can be focal and may be missed in small biopsies."
  ],
  "prognosis": [
   "ERMS is highly chemotherapy-sensitive and generally has a more favorable outcome than other RMS types.",
   "Risk stratification incorporates fusion status, IRSG group, primary site, stage, size, and age. Ages 1–9 years generally fare better than adolescents or adults.",
   "TP53 and MYOD1 alterations are important high-risk features in clinical-trial/risk assessment."
  ],
  "supplement": [
   "Embryonal and alveolar rhabdomyosarcoma differ in cell size and growth pattern; FOXO1 break-apart FISH confirms alveolar (Goldblum)"
  ],
  "figs": [
   "erms-arms"
  ]
 },
 {
  "id": "alveolar-rhabdomyosarcoma",
  "cat": "muscle",
  "name": "Alveolar Rhabdomyosarcoma",
  "group": "Skeletal muscle tumors",
  "behavior": "High-grade malignant; fusion-positive disease has adverse prognosis",
  "site": "Most often deep soft tissue of extremities; also head/neck, genitourinary and gynecological tracts, paraspinal tissue, and perineum.",
  "definition": "Malignant neoplasm of monomorphic primitive round cells with skeletal-muscle differentiation, defined by a recurrent fusion, usually PAX3::FOXO1 or PAX7::FOXO1.",
  "clinical": [
   "Rapidly growing and highly aggressive. Approximately 25–30% have locoregional or distant metastases at diagnosis.",
   "Peak incidence is around ages 10–25 years (median 15); roughly equal sex distribution. A subset occurs in adults over 40 years."
  ],
  "criteria": [
   "Essential: uniform primitive round-cell morphology, often with rare rhabdomyoblasts; strong homogeneous nuclear myogenin; evidence of PAX3::FOXO1, PAX7::FOXO1, or another qualifying fusion.",
   "Absence of PAX3/7::FOXO1 and alternative fusion suggests ERMS with primitive phenotype rather than fusion-negative ARMS."
  ],
  "histology": [
   "Highly cellular primitive round cells with scant cytoplasm and hyperchromatic nuclei, arranged in nests separated by fibrovascular septa. Central discohesion produces irregular alveolar spaces and variable cystic change.",
   "Solid ARMS retains cytomorphology but lacks septa and discohesion. Mitoses are often brisk; wreath-like multinucleated tumor giant cells are common.",
   "Rhabdomyoblastic differentiation may be present. Treatment may reduce cellularity and increase rhabdomyoblastic differentiation and stromal fibrosis."
  ],
  "ihc": [
   "Desmin, myogenin, and MYOD1 support skeletal-muscle differentiation. Nuclear myogenin is typically strong and diffuse/homogeneous, unlike the more heterogeneous or focal pattern in ERMS and other RMS subtypes; MYOD1 may be limited.",
   "Keratin, MUC4, ALK, OLIG2, and neuroendocrine markers (synaptophysin, chromogranin, CD56, INSM1) may be expressed and are diagnostic pitfalls."
  ],
  "molecular": [
   "PAX3::FOXO1 accounts for approximately 70–90% and PAX7::FOXO1 for 10–30% of fusions.",
   "Detect by RNA-based sequencing, other molecular methods, or fusion-protein IHC targeting the junctional region/FOXO1 C-terminus. Rare alternative fusions are reported.",
   "Formerly described fusion-negative ARMS is biologically and clinically closer to ERMS; do not retain 'fusion-negative ARMS' as a separate entity."
  ],
  "differential": [
   [
    "Dense-cellular ERMS",
    "ERMS lacks the defining fusion and usually shows heterogeneous myogenin/MYOD1; molecular testing resolves the overlap."
   ],
   [
    "Ewing sarcoma / other round-cell sarcoma",
    "Use morphology and a lineage-directed panel; ARMS may show aberrant ALK, keratin, MUC4, OLIG2, or neuroendocrine markers."
   ],
   [
    "Neuroendocrine neoplasm",
    "Neuroendocrine-marker expression can occur in ARMS; establish skeletal-muscle differentiation and defining fusion."
   ]
  ],
  "pitfalls": [
   "Alveolar architecture alone is not sufficient: solid ARMS lacks alveolar spaces, and ERMS can mimic ARMS.",
   "Strong diffuse nuclear myogenin is a useful clue but fusion confirmation is essential.",
   "Do not use 'mixed embryonal and alveolar RMS' or 'fusion-negative ARMS' as recommended terminology."
  ],
  "prognosis": [
   "Fusion-positive ARMS has worse prognosis than fusion-negative RMS/ERMS; PAX3::FOXO1 generally has worse outcome than PAX7::FOXO1.",
   "MYCN, CDK4, and MIR17HG amplification and rare pathogenic TP53 alterations correlate with poor outcomes."
  ],
  "supplement": [
   "Diffuse nuclear myogenin; FOXO1 break-apart FISH is the usual confirmatory test (Goldblum)"
  ],
  "figs": [
   "arms-myogenin",
   "arms-foxo1"
  ]
 },
 {
  "id": "pleomorphic-rhabdomyosarcoma",
  "cat": "muscle",
  "name": "Pleomorphic Rhabdomyosarcoma",
  "group": "Skeletal muscle tumors",
  "behavior": "Highly aggressive malignant sarcoma of adults",
  "site": "Deep soft tissue, most often lower extremity; also chest/abdominal wall, upper extremity, abdomen/retroperitoneum, and head/neck.",
  "definition": "High-grade pleomorphic sarcoma of adults with variable numbers of bizarre eosinophilic polygonal, round, and spindle cells showing skeletal-muscle differentiation.",
  "clinical": [
   "Usually rapidly growing, deep, variably painful mass.",
   "Most common in the sixth to seventh decades (mean age about 72 years), with male predominance. Similar tumors in children are considered ERMS."
  ],
  "criteria": [
   "Essential: high-grade pleomorphic sarcoma composed of pleomorphic spindle, epithelioid, round, and/or polygonal cells with a variable population of brightly eosinophilic rhabdomyoblastic cells and variable desmin, myogenin, and/or MYOD1 expression."
  ],
  "histology": [
   "Markedly atypical spindle, epithelioid, round, and pleomorphic cells with variable focal or extensive multinucleated, polygonal, spindle, or rhabdoid cells containing abundant eosinophilic cytoplasm.",
   "Usually large and well-marginated with pseudocapsule; cut surface is whitish/fleshy and often necrotic.",
   "Some tumors that resemble pleomorphic RMS represent other tumor types with divergent rhabdomyoblastic differentiation; exclude a definable alternative entity."
  ],
  "ihc": [
   "Desmin is positive to variable extent, sometimes diffuse. MYOD1 and myogenin are positive, sometimes only focally.",
   "Interpret skeletal-muscle markers in the context of the pleomorphic sarcoma; focal expression alone should prompt consideration of divergent differentiation in another sarcoma."
  ],
  "molecular": [
   "Routine diagnostic molecular testing is not clinically relevant.",
   "Complex karyotypes with TP53 mutations, RB1 alterations, and CDKN2A deletions are reported; genomic profiles resemble undifferentiated pleomorphic sarcoma."
  ],
  "differential": [
   [
    "Undifferentiated pleomorphic sarcoma with rhabdomyoblastic differentiation",
    "Determine whether skeletal-muscle differentiation is an integral defining component or focal divergent differentiation in another tumor type."
   ],
   [
    "Dedifferentiated leiomyosarcoma",
    "Search for conventional smooth-muscle component and assess smooth-muscle markers; dedifferentiated LMS may lose lineage markers."
   ],
   [
    "Anaplastic ERMS",
    "In children, extensively pleomorphic/anaplastic RMS is classified as anaplastic ERMS rather than pleomorphic RMS."
   ]
  ],
  "pitfalls": [
   "Age is critical: pediatric pleomorphic tumors should not be classified as adult-type pleomorphic RMS.",
   "Some apparent pleomorphic RMS cases are other sarcomas with divergent rhabdomyoblastic differentiation.",
   "Necrosis and atypical mitoses are common; correlate with the high-grade morphology."
  ],
  "prognosis": [
   "Highly aggressive. The largest cited study reported median survival of 7.3 months, with approximately 80% dying of disease.",
   "Lung metastases are common."
  ],
  "supplement": [
   "Requires cytoplasmic eosinophilia and desmin/myogenin; exclude sarcomatoid carcinoma and other pleomorphic sarcomas (Goldblum)"
  ],
  "figs": [
   "rms-pleo"
  ]
 },
 {
  "id": "fusion-associated-spindle-cell-rhabdomyosarcoma",
  "cat": "muscle",
  "name": "Fusion-Associated Spindle Cell Rhabdomyosarcoma",
  "group": "Skeletal muscle tumors",
  "behavior": "Molecularly heterogeneous; behavior varies by fusion group",
  "site": "Infantile group: trunk and head/neck. ZFP64::NCOA2/3 group: lower extremities and trunk. VGLL3-rearranged group: head/neck, especially tongue. Other fusions occur at varied sites, including viscera.",
  "definition": "Heterogeneous group of skeletal-muscle sarcomas with fascicular spindle-cell morphology, defined by recurrent pathognomonic gene fusions.",
  "clinical": [
   "Usually rapidly growing, localized, deep-seated mass; pain may result from local compression.",
   "Congenital/infantile group presents at birth or within the first year. ZFP64- and VGLL3-associated tumors tend to occur in middle-aged or older adults, with male predilection."
  ],
  "criteria": [
   "Essential: monomorphic spindle-cell morphology; expression of at least two skeletal-muscle markers (e.g. desmin and MYOD1/myogenin); confirmation of the characteristic gene fusion.",
   "RNA-based targeted sequencing or FISH can detect the defining fusion."
  ],
  "histology": [
   "Congenital/infantile tumors: cellular intersecting or herringbone fascicles of monomorphic spindle cells, resembling leiomyosarcoma or infantile fibrosarcoma; hypocellular zones may mimic myofibromatosis.",
   "ZFP64::NCOA2/3 tumors: monomorphic spindle cells in long herringbone fascicles; extensive chondro-osseous differentiation may occur.",
   "VGLL3-rearranged tumors: bland spindle cells diffusely infiltrate skeletal muscle, usually without significant mitoses or necrosis.",
   "Other fusion-defined groups have variable morphology. Large solid masses and necrosis may occur in some groups."
  ],
  "ihc": [
   "Infantile tumors: diffuse desmin with heterogeneous MYOD1 and myogenin.",
   "ZFP64::NCOA2/3: variable MYOD1 and desmin; myogenin usually negative.",
   "VGLL3-rearranged: diffuse desmin with scattered myogenin/MYOD1; patchy SMA may occur."
  ],
  "molecular": [
   "Infantile group: NCOA2 or CITED2 fusions, commonly SRF::NCOA2, VGLL2::NCOA2, VGLL2::CITED2; less often TEAD1::NCOA2.",
   "ZFP64 group: ZFP64 rearranged with NCOA2 or NCOA3.",
   "VGLL3 group: VGLL3 fusions with TCF12, EP300, or PPARGC1A.",
   "Other reported fusions include MEIS1::NCOA2, MEIS1::FOXO1, DCTN1::ALK, and EWSR1::NF2. EWSR1::TFCP2, FUS::TFCP2, and MEIS1::NCOA2 tumors are discussed separately as TFCP2-rearranged RMS in the source."
  ],
  "differential": [
   [
    "Infantile fibrosarcoma",
    "Infantile spindle-cell RMS expresses skeletal-muscle markers and has a defining fusion; morphology can overlap with fascicular spindle-cell tumors."
   ],
   [
    "Leiomyosarcoma",
    "Smooth-muscle morphology overlaps, but skeletal-muscle markers and a defining RMS-associated fusion establish this category."
   ],
   [
    "Myofibroma / myofibromatosis",
    "Hypocellular areas may mimic myofibroma; demonstrate skeletal-muscle differentiation and fusion."
   ],
   [
    "MYOD1-mutant spindle/sclerosing RMS",
    "MYOD1 p.(Leu122Arg) defines a separate aggressive entity; test mutation status in appropriate spindle/sclerosing lesions."
   ]
  ],
  "pitfalls": [
   "Do not classify all spindle-cell RMS as one biologic group; prognosis differs substantially by fusion partner.",
   "Infantile tumors may be indolent, whereas ZFP64::NCOA2/3 tumors have substantial recurrence/metastatic potential.",
   "Fusion confirmation is essential; morphology and immunostains alone do not define the molecular group."
  ],
  "prognosis": [
   "Congenital/infantile tumors usually behave indolently, with exceptional metastases or fatal outcomes.",
   "Most VGLL3-rearranged tumors follow an indolent course.",
   "ZFP64::NCOA2/3 tumors have high potential for local recurrence, distant metastasis, and death. Outcome data for rarer fusion groups are limited."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "myod1-mutant-spindle-cell-sclerosing-rhabdomyosa",
  "cat": "muscle",
  "name": "MYOD1-Mutant Spindle Cell / Sclerosing Rhabdomyosarcoma",
  "group": "Skeletal muscle tumors",
  "behavior": "Aggressive malignant",
  "site": "Occurs in children and adults; may arise in soft tissue at varied sites.",
  "definition": "Spindle-cell and/or sclerosing rhabdomyosarcoma defined by MYOD1 p.(Leu122Arg) mutation.",
  "clinical": [
   "Recognized in both children and adults. The source emphasizes aggressive clinical behavior despite multimodal therapy."
  ],
  "criteria": [
   "Essential: spindle cells in fascicles and/or oval-to-spindle cells with variable sclerotic stroma; typically diffuse, intense MYOD1 immunoreactivity; demonstration of MYOD1 p.(Leu122Arg) mutation.",
   "Desirable: variable desmin and myogenin staining."
  ],
  "histology": [
   "Spindle-cell pattern: hypercellular intersecting fascicles of long spindle cells with pale eosinophilic cytoplasm and oval, fusiform, or blunt hyperchromatic nuclei; herringbone/fibrosarcomatous growth may occur.",
   "Sclerosing pattern: round, oval, or short spindle cells in cords, nests, trabeculae, or microalveoli in striking hyaline to pseudochondroid stroma; pseudoangiomatous architecture may mimic osteosarcoma or extraskeletal myxoid chondrosarcoma.",
   "Hybrid spindle/sclerosing forms occur. Primitive round-cell areas, lipoblast-like cells, and multinucleated giant cells are rare. Rhabdomyoblastic differentiation may be more evident after chemotherapy."
  ],
  "ihc": [
   "MYOD1 is diffusely positive and is the most consistent marker.",
   "Desmin ranges from diffuse to focal; myogenin is usually focal.",
   "Do not rely on desmin or myogenin alone; molecular confirmation is required."
  ],
  "molecular": [
   "Demonstration of MYOD1 p.(Leu122Arg) is required for diagnosis.",
   "MYOD1-mutant spindle/sclerosing RMS is distinct from fusion-associated spindle-cell RMS; assess defining fusion status when morphology/context warrants."
  ],
  "differential": [
   [
    "Fusion-associated spindle-cell RMS",
    "Fusion-defined groups require recurrent fusions (e.g. VGLL2/VGLL3/NCOA2-related); MYOD1-mutant entity requires p.(Leu122Arg)."
   ],
   [
    "Embryonal RMS with spindle-cell component",
    "ERMS lacks MYOD1 p.(Leu122Arg) and defining spindle-cell RMS fusions; it usually shows heterogeneous myogenin/MYOD1."
   ],
   [
    "Extraskeletal myxoid chondrosarcoma / osteosarcoma",
    "Sclerosing RMS can mimic these through pseudochondroid/hyaline stroma and pseudoangiomatous pattern; establish skeletal-muscle differentiation and MYOD1 mutation."
   ]
  ],
  "pitfalls": [
   "Diffuse MYOD1 staining is supportive but mutation demonstration is required.",
   "Spindle and sclerosing patterns may coexist; both belong to the same molecularly defined entity when MYOD1 p.(Leu122Arg) is present.",
   "Do not mistake focal myogenin for absence of skeletal-muscle differentiation."
  ],
  "prognosis": [
   "Associated with aggressive clinical course, recurrence, metastasis, and fatal outcomes in children and adults despite multimodal treatment.",
   "The source reports 5-year event-free survival below 10% in MYOD1-mutant tumors."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "gastrointestinal-stromal-tumor-gist",
  "cat": "gist",
  "name": "Gastrointestinal Stromal Tumor (GIST)",
  "group": "KIT / PDGFRA-driven and other molecular subsets",
  "behavior": "Variable biological behavior; assess risk using site, size, mitotic activity, and tumor rupture rather than soft-tissue sarcoma grade",
  "site": "Anywhere in the GI tract: stomach (~55%), small bowel (~32%), colon/rectum (~6%), and esophagus (~1%). Extragastrointestinal examples occur mainly in mesentery, omentum, and retroperitoneum; many represent detached GI primaries or metastases.",
  "definition": "",
  "clinical": [
   "Most often presents in the sixth decade (median 60–65 years); slight male predominance. Small lesions may be incidental microGISTs.",
   "Symptoms include vague abdominal discomfort, bleeding from mucosal ulceration, abdominal mass, or perforation. Advanced disease commonly spreads to peritoneum and liver; bone, skin, and soft-tissue metastases are less frequent and lung metastases are exceedingly rare.",
   "About 10% are disseminated at presentation, sometimes preventing confident assignment of the primary site.",
   "Syndromic settings account for approximately 5–10%: particularly SDH-deficient GIST, and less commonly NF1-associated or familial KIT/PDGFRA-associated disease. NF1-associated tumors are often multifocal, small-bowel based, and KIT/PDGFRA wildtype."
  ],
  "criteria": [
   "Essential: an intramural, submucosal, or subserosal GI mass with spindle-cell, epithelioid, or mixed morphology and KIT (CD117) and/or DOG1 expression.",
   "Desirable: demonstration of a KIT or PDGFRA pathogenic variant (present in approximately 85% of tumors). Molecular testing is particularly important in KIT/DOG1-equivocal cases and for predictive treatment assessment.",
   "Interpret KIT and DOG1 with morphology and site. Strong diffuse KIT is typical, but a small minority (<5%), especially PDGFRA-mutant tumors, may be KIT-negative or only minimally positive.",
   "A diagnosis of GIST should not be based on KIT positivity alone; integrate the complete phenotype and exclude mimics."
  ],
  "histology": [
   "Spindle-cell morphology predominates, especially in gastric GIST; epithelioid morphology occurs in approximately 20–25% of gastric cases. Mixed spindle and epithelioid patterns also occur. Nuclear pleomorphism is uncommon.",
   "Spindle-cell patterns include conventional fascicular/sheet-like growth, sclerosing (often in small tumors and sometimes calcified), palisaded-vacuolated, and diffuse hypercellular patterns.",
   "Epithelioid GIST may be sclerosing, discohesive, hypercellular (occasionally pseudopapillary), or rarely sarcomatous. Myxoid stroma may be present.",
   "Small-intestinal and colonic GISTs are usually spindle-cell tumors in diffuse sheets or vague storiform arrays. Skeinoid collagen fibers are particularly associated with tumors of low biological potential.",
   "Additional intestinal features include neuropil-like anuclear areas, nuclear palisading, perivascular hyalinization, and regressive vascular changes (dilated/thrombosed vessels, hemosiderin, and fibrosis). Rectal GISTs are usually spindle-cell.",
   "Large tumors may show hemorrhage, cystic degeneration, or necrosis. Rarely, high-grade sarcomatoid dedifferentiation develops de novo or after imatinib, sometimes with loss of KIT and heterologous epithelial, myogenic, or angiosarcomatous differentiation."
  ],
  "ihc": [
   "KIT (CD117): usually strong and diffuse; staining may be cytoplasmic, membrane-associated, or perinuclear dot-like. A negative result does not exclude GIST, particularly in PDGFRA-mutant tumors.",
   "DOG1 (ANO1): similarly sensitive and specific; can identify a substantial proportion of KIT-negative GISTs. Use as a complementary key marker.",
   "CD34: common in spindle-cell GIST, especially gastric tumors; less consistently expressed in epithelioid examples.",
   "PDGFRA: often strong/diffuse with paranuclear dot-like accentuation in PDGFRA-mutant GIST.",
   "SMA and h-caldesmon may be positive; S100 may be expressed in some tumors. Desmin and keratins are rare. These variable markers should not override the KIT/DOG1-centered profile and morphology."
  ],
  "molecular": [
   "Approximately 85% harbor mutually exclusive activating KIT or PDGFRA variants, causing ligand-independent receptor tyrosine kinase activation and downstream RAS/MAPK and PI3K/AKT/mTOR signaling.",
   "KIT (~75%): exon 11 is most common (~66% overall; deletions, substitutions, and indels), followed by exon 9 (~6%; usually p.(Ala502_Tyr503dup), enriched in small-intestinal tumors). Exon 13 p.(Lys642Glu) and exon 17 p.(Asn822Lys) are uncommon.",
   "PDGFRA (~10%): most commonly exon 18 (~8% overall), especially p.(Asp842Val); exon 12 and 14 variants are rare. PDGFRA-mutant tumors are usually gastric and have a lower metastatic risk overall than KIT-mutant tumors.",
   "Rare alternatives include NF1, BRAF, or KRAS alterations; very rare tumors harbor NTRK3, FGFR1, or ALK fusions. KIT/PDGFRA/BRAF-wildtype and NF1-associated tumors are generally not imatinib-sensitive.",
   "Progression is associated with stepwise chromosomal losses (14q, 22q, 1p, 15q); higher-risk tumors may acquire CDKN2A, TP53, and RB1 inactivation. DMD inactivation is a late event found in nearly all metastatic GISTs.",
   "Secondary KIT mutations in exons 13/14 or 17/18 are important mechanisms of acquired imatinib resistance and may be polyclonal."
  ],
  "differential": [
   [
    "SDH-deficient GIST",
    "Usually gastric, often epithelioid, multinodular/plexiform and sometimes multifocal; KIT and DOG1 remain strong, but SDHB is lost (with SDHA loss only in SDHA-mutant cases). KIT/PDGFRA mutations are absent. See separate profile below."
   ],
   [
    "PDGFRA-mutant GIST versus SDH-deficient GIST",
    "Both may be gastric and epithelioid. PDGFRA-mutant tumors may show weak/focal or absent KIT and strong PDGFRA; SDH-deficient tumors show loss of SDHB with retained KIT and DOG1. Genotyping and SDH IHC resolve the distinction."
   ],
   [
    "Smooth-muscle neoplasm (leiomyoma / leiomyosarcoma)",
    "GIST may show SMA or h-caldesmon, but desmin is rare and KIT/DOG1 support GIST. A smooth-muscle phenotype with diffuse desmin and absence of KIT/DOG1 should prompt consideration of smooth-muscle tumor; correlate with the supplied morphology and panel."
   ],
   [
    "Schwannian neoplasm",
    "S100 can be expressed in a subset of GISTs, so S100 alone is not exclusionary. A diffuse Schwannian phenotype with absent KIT/DOG1 favors a nerve-sheath lesion; the supplied WHO excerpt does not provide a full schwannoma differential panel."
   ],
   [
    "Gastric glomus tumor",
    "A relevant gastric mesenchymal mimic. Use morphology and a differential-directed panel: GIST is usually KIT/DOG1-positive, whereas glomus tumor shows smooth-muscle differentiation; occasional gastric glomus tumors may express synaptophysin."
   ],
   [
    "Other mesenchymal masses / extragastrointestinal GIST",
    "For mesenteric, omental, or retroperitoneal lesions, determine whether a GI attachment or primary is present. Many reported extragastrointestinal GISTs may represent detached gastric tumors or metastases rather than a truly de novo extra-GI primary."
   ]
  ],
  "pitfalls": [
   "Do not apply FNCLCC soft-tissue sarcoma grading to GIST. Risk assessment is based principally on mitotic activity, size, and anatomic site, with tumor rupture as an additional adverse factor.",
   "Count mitoses in 5 mm², not an assumed number of high-power fields: this commonly corresponds to approximately 20–25 fields with a 40× objective, depending on microscope field diameter.",
   "A KIT-negative result does not exclude GIST; add DOG1 and consider PDGFRA-mutant disease. Conversely, KIT positivity alone is not sufficient for diagnosis.",
   "Do not infer benign behavior from small size or low mitotic activity without considering site and molecular subtype. Intestinal GISTs are generally more unpredictable than gastric tumors.",
   "Tumor rupture is an adverse prognostic factor and must be documented."
  ],
  "prognosis": [
   "The best-established risk variables are mitotic activity (per 5 mm²), tumor size, and anatomic site. Gastric and rectal GISTs have higher local recurrence rates than small-bowel GISTs, while small-bowel tumors have higher rates of abdominal dissemination/metastasis.",
   "KIT-mutant tumors tend to behave more aggressively than PDGFRA-mutant or triple-wildtype tumors. Mutation subtype also has predictive value: KIT exon 11 has the highest imatinib response; KIT exon 9 may benefit from higher-dose imatinib; PDGFRA p.(Asp842Val) is primarily resistant.",
   "Secondary KIT mutations are associated with acquired resistance. Sunitinib, regorafenib, and ripretinib have activity in selected resistant disease; avapritinib has activity in advanced PDGFRA p.(Asp842Val)-mutant disease.",
   "Risk models/nomograms may integrate site, size, and mitotic count as continuous variables."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "sdh-deficient-gist",
  "cat": "gist",
  "name": "SDH-Deficient GIST",
  "group": "Distinct molecularly defined GIST type",
  "behavior": "Metastatic potential is not reliably predicted by size or mitotic rate; metastases may nevertheless follow an indolent course",
  "site": "Almost exclusively gastric in well-characterized cases. Often multifocal and multinodular/plexiform.",
  "definition": "",
  "clinical": [
   "A key diagnosis in children, adolescents, and young adults; median age in young-adult series approximately 22 years, with female predominance. It accounts for the overwhelming majority of pediatric GISTs.",
   "Multifocality, young age, gastric location, and lymph-node metastases are important clinical clues, although some cases are indistinguishable clinically from other GISTs.",
   "May be syndromic: Carney-Stratakis syndrome (germline SDHx pathogenic variant) or Carney triad (SDHC promoter epimutation; GIST, paraganglioma, and pulmonary chondroma)."
  ],
  "criteria": [
   "Essential: epithelioid morphology, loss of SDHB expression by immunohistochemistry, and expression of KIT and/or DOG1.",
   "Loss of SDHB is required regardless of which SDH-complex subunit is affected. KIT and DOG1 are usually strongly and diffusely expressed, despite absence of KIT and PDGFRA mutations.",
   "SDHA IHC helps subclassify: loss of SDHA accompanies SDHA-associated tumors; SDHA is retained in tumors associated with SDHB, SDHC, or SDHD variants and in SDHC epimutation.",
   "Confirm that non-neoplastic cells provide an internal positive control before interpreting tumor-cell SDHB/SDHA loss."
  ],
  "histology": [
   "Typically gastric, centered in muscularis propria, relatively circumscribed but unencapsulated, and often pushes toward mucosal and serosal surfaces.",
   "Multifocality and multinodular/plexiform growth are characteristic clues; a rich capillary network and epithelioid predominance (sometimes nested) are common.",
   "Lymph-node metastases are more frequent than in conventional GIST and may be present despite a small primary tumor and low mitotic activity.",
   "Most tumors retain the general GIST phenotype; rare aggressive dedifferentiated tumors may show focal or complete loss of KIT and DOG1, with sarcomatoid morphology."
  ],
  "ihc": [
   "SDHB: complete loss of granular cytoplasmic staining in tumor cells is the defining IHC finding. Internal non-neoplastic elements must show convincing granular cytoplasmic positivity.",
   "SDHA: loss supports an SDHA-associated tumor; retained expression is expected with SDHB/SDHC/SDHD alterations and SDHC epimutation.",
   "Beware weak, diffuse, non-granular cytoplasmic blush in tumor cells. This is not equivalent to the strong, granular mitochondrial staining in internal controls and may still represent true SDH deficiency.",
   "KIT and DOG1: typically strong and diffuse, helping distinguish SDH-deficient GIST from some PDGFRA-mutant epithelioid GISTs, which often show weak/focal or absent KIT.",
   "Interpret SDHB carefully in small biopsies and cell blocks; insufficient internal controls should lead to a cautious/inconclusive interpretation rather than a false call of loss."
  ],
  "molecular": [
   "SDH-deficient GIST lacks KIT and PDGFRA mutations. SDH IHC is considered equally informative as SDH molecular testing for identifying deficiency.",
   "Approximately 30% are associated with germline SDHA pathogenic variants; approximately 20% with germline SDHB, SDHC, or SDHD variants; approximately 50% with postzygotic systemic SDHC promoter hypermethylation (epimutation).",
   "SDH complex (mitochondrial complex II) comprises SDHA, SDHB, SDHC, and SDHD; SDHAF2 supports SDHA flavination. Dysfunction destabilizes the complex, causing SDHB protein degradation and succinate accumulation.",
   "Succinate acts as an oncometabolite and contributes to hypoxic signaling and epigenetic reprogramming, including MGMT promoter hypermethylation.",
   "Consider genetic counseling/testing for SDH-associated syndromes, including evaluation for paraganglioma/pheochromocytoma, SDH-deficient renal carcinoma, and pulmonary chondroma."
  ],
  "differential": [
   [
    "Conventional KIT/PDGFRA-mutant epithelioid GIST",
    "Both can be gastric and epithelioid. SDH-deficient GIST shows SDHB loss, often multifocal/plexiform growth and strong KIT/DOG1; KIT/PDGFRA mutations are absent. PDGFRA-mutant tumors may show weak/focal or absent KIT and retain SDHB."
   ],
   [
    "PDGFRA-mutant GIST",
    "This is the most important molecular/IHC distinction in an epithelioid gastric GIST. Use SDHB (and SDHA) IHC plus KIT/PDGFRA genotyping; morphology alone may not reliably separate them."
   ],
   [
    "Gastric glomus tumor",
    "Both are gastric mesenchymal tumors and can enter the differential. Strong KIT/DOG1 and SDHB loss support SDH-deficient GIST; smooth-muscle marker expression and glomus-cell/perivascular morphology support glomus tumor."
   ],
   [
    "Other gastric mesenchymal tumors",
    "Use morphology and a targeted IHC panel rather than site alone. The supplied WHO excerpt specifically emphasizes KIT/DOG1 and SDH IHC; it does not provide a comprehensive marker-by-marker differential for all gastric mesenchymal mimics."
   ],
   [
    "Dedifferentiated SDH-deficient GIST",
    "Rare aggressive sarcomatoid tumors may lose KIT and DOG1. In a gastric sarcoma with suggestive history/morphology, consider dedifferentiation and review prior material; focal loss is reported in aggressive cases."
   ]
  ],
  "pitfalls": [
   "Do not use tumor size and mitotic rate to reassure against metastatic potential: small, mitotically inactive SDH-deficient GISTs may metastasize.",
   "Lymph-node spread, uncommon in conventional GIST, is a recognized feature of SDH-deficient GIST.",
   "Do not interpret SDHB as lost unless internal non-neoplastic positive controls are present. Distinguish granular mitochondrial staining from weak diffuse cytoplasmic blush.",
   "SDHA retention does not exclude SDH deficiency; SDHA is retained in most non-SDHA-associated cases.",
   "KIT/DOG1 positivity does not distinguish conventional from SDH-deficient GIST. The SDHB/SDHA profile and mutation status are decisive.",
   "Do not equate metastatic spread with rapidly fatal disease; metastases may be indolent and long-term disease-specific survival can remain high."
  ],
  "prognosis": [
   "Unlike conventional KIT/PDGFRA-mutant GIST, size and mitotic rate do not reliably predict outcome. Metastatic disease may be indolent despite substantial cumulative metastatic rates.",
   "Reported metastatic rates can be high, including lymph-node involvement, while disease-specific survival exceeds 80% at 10 and 15 years in reported series.",
   "SDH-deficient tumors do not respond to imatinib. Some activity has been reported with next-generation TKIs such as regorafenib; temozolomide has been explored in the setting of MGMT promoter hypermethylation, with early promising results.",
   "Additional KRAS or TP53 mutations and chromosome 1q amplification have been associated with worse outcomes.",
   "Because of multifocality, metachronous tumors, and syndromic associations, lifelong surveillance is indicated even when germline sequencing does not identify a pathogenic variant."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "schwannoma",
  "cat": "nerve",
  "name": "Schwannoma",
  "group": "Benign peripheral nerve sheath tumors",
  "behavior": "Benign; recurrence is uncommon after gross total resection",
  "site": "Peripheral nerves of skin/subcutis (especially head and neck and flexor surfaces of extremities), spinal intradural extramedullary compartment, and cranial nerves (especially vestibular division of CN VIII).",
  "definition": "",
  "clinical": [
   "Usually solitary and sporadic (>90%); peak incidence in the fourth to sixth decades, with no sex or race predilection.",
   "Slow-growing, often asymptomatic or incidental; pain may occur, especially in schwannomatosis. Spinal lesions may cause radicular sensory or motor symptoms; vestibular tumors may cause hearing loss and vertigo.",
   "Multiple tumors, young age, bilateral vestibular schwannomas, or multifocal nerve involvement should prompt consideration of NF2-related or other schwannomatosis."
  ],
  "criteria": [
   "Essential: a benign tumor composed almost entirely of Schwann cells, showing one or more characteristic architectural patterns.",
   "Desirable: diffuse S100 and SOX10 immunoreactivity.",
   "A capsule and displacement/draping of uninvolved nerve fascicles support schwannoma; intratumoral axons are generally absent or limited compared with neurofibroma."
  ],
  "histology": [
   "Conventional schwannoma is usually encapsulated and biphasic: compact Antoni A areas alternating with loose Antoni B areas.",
   "Antoni A: elongated tapered nuclei, modest eosinophilic cytoplasm, occasional nuclear palisading and Verocay bodies (parallel nuclear rows separated by aligned cell processes).",
   "Antoni B: loose cobweb-like tumor processes, lipid-laden histiocytes, thick-walled hyalinized vessels, hemosiderin, and cystic degeneration. Peripheral/subcapsular lymphoid aggregates may occur.",
   "Ancient schwannoma: scattered bizarre degenerative nuclei, often with hyalinization or ischemic change; atypia alone does not imply malignancy.",
   "Cellular schwannoma: predominantly/exclusively Antoni A, lacks Verocay bodies, may be hypercellular, hyperchromatic and mitotically active, with small necrotic foci. Encapsulation, subcapsular lymphocytes, hyalinized vessels and Schwannian whorls support schwannoma over MPNST.",
   "Plexiform schwannoma: thinly encapsulated or unencapsulated multinodular/plexiform growth, often superficial and presenting in childhood; thick-walled vessels may be absent.",
   "Epithelioid schwannoma: multilobulated epithelioid cells in myxoid/hyalinized stroma; conventional spindle areas may coexist.",
   "Microcystic/reticular schwannoma: interconnected microcyst-rich network of bland spindle cells in myxoid/fibrillary/hyalinized stroma; conventional Verocay bodies and hyalinized vessels are usually absent."
  ],
  "ihc": [
   "S100 and SOX10: diffuse, extensive nuclear and cytoplasmic staining is characteristic across subtypes.",
   "GFAP is variable; collagen IV typically outlines pericellular basement membranes.",
   "CD34 is commonly limited to subcapsular areas, unlike the lattice-like stromal pattern of neurofibroma.",
   "Neurofilament highlights entrapped axons, often at the periphery; EMA may highlight perineurial cells in the capsule.",
   "Cellular schwannoma: Ki-67 may show hotspots but remains below 20% in the source description; p16 and H3K27me3 are retained.",
   "Epithelioid schwannoma may lose SMARCB1/INI1 in a subset (~40%); this overlaps with epithelioid MPNST and is not independently proof of malignancy."
  ],
  "molecular": [
   "NF2 inactivation is found in approximately 50–75% of sporadic cases; other reported alterations include LATS1/2, ARID1A/B, DDR1 and SOX10.",
   "An SH3PXD2A::HTRA1 fusion is reported in roughly 10%.",
   "Multiple schwannomas may reflect NF2-, SMARCB1-, LZTR1- or chromosome 22-related schwannomatosis; mosaic/segmental forms occur.",
   "Molecular diagnostic testing is not clinically relevant for routine diagnosis according to the WHO excerpt."
  ],
  "differential": [
   [
    "Neurofibroma",
    "Schwannoma is usually encapsulated, composed almost entirely of Schwann cells, and diffusely S100/SOX10-positive; neurofibroma is unencapsulated, infiltrative, mixed-cellular and contains axons."
   ],
   [
    "Cellular schwannoma vs MPNST",
    "Cellular schwannoma may be hypercellular, hyperchromatic, mitotically active and occasionally show small necrotic foci. Look for encapsulation, subcapsular lymphocytes, hyalinized vessels and Schwannian whorls; retained H3K27me3/p16 and Ki-67 hotspots <20% support cellular schwannoma in the source description."
   ],
   [
    "Epithelioid schwannoma vs epithelioid MPNST",
    "Both may show epithelioid morphology and SMARCB1 loss. Infiltrative margins, geographic necrosis and significant atypia favor epithelioid MPNST; mild atypia without necrosis may remain challenging."
   ],
   [
    "Melanotic lesion",
    "Neuromelanin-like pigment can occur in otherwise typical schwannoma; melanocytic markers such as HMB45 are negative, unlike malignant melanotic nerve sheath tumor."
   ]
  ],
  "pitfalls": [
   "Bizarre degenerative nuclei in ancient schwannoma do not by themselves indicate malignancy.",
   "Cellular schwannoma may mimic MPNST; assess the overall architecture and ancillary profile, not cellularity alone.",
   "Diffuse S100/SOX10 is typical of schwannoma but is not the pattern of conventional MPNST; epithelioid MPNST is an important exception.",
   "SMARCB1 loss occurs in both epithelioid schwannoma and epithelioid MPNST."
  ],
  "prognosis": [
   "Usually no recurrence after gross total resection; cellular and plexiform tumors may be difficult to remove completely and may require debulking.",
   "Malignant transformation of conventional schwannoma is exceptionally rare; reported transformations have most often been epithelioid MPNST."
  ],
  "supplement": [
   "Cellular schwannoma, \"the perfect pseudosarcoma\": high cellularity, mitoses usually <4/10 HPF, atypia, focal necrosis, or bone erosion can occur without malignant behavior (Goldblum)",
   "Diffuse S100/SOX10 and a capsule favor cellular schwannoma over MPNST (Goldblum)"
  ],
  "figs": [
   "cs-a",
   "cs-b"
  ]
 },
 {
  "id": "neurofibroma",
  "cat": "nerve",
  "name": "Neurofibroma",
  "group": "Benign peripheral nerve sheath tumors",
  "behavior": "Benign overall; plexiform and sizeable intraneural lesions carry risk of transformation",
  "site": "Most often skin; less often deep medium-sized nerves, plexuses, major nerve trunks and spinal roots. Multiple paraspinal tumors are common in NF1.",
  "definition": "",
  "clinical": [
   "Most are sporadic and solitary; multiple or plexiform tumors strongly suggest NF1.",
   "Cutaneous lesions are usually asymptomatic, mobile, soft masses. Deep lesions may cause nerve-distribution motor or sensory symptoms.",
   "NF1-associated clues include café-au-lait macules, axillary/inguinal freckling, Lisch nodules, optic pathway gliomas and bone dysplasia.",
   "A distinct growing nodule or increased PET activity within a plexiform neurofibroma raises concern for ANNUBP or MPNST."
  ],
  "criteria": [
   "Essential: a low-cellularity spindle-cell neoplasm associated with variably myxoid to collagenous stroma.",
   "Desirable: Schwannian cells positive for S100/SOX10, with CD34-positive stromal cells in a lattice-like pattern and neurofilament-positive entrapped axons.",
   "In an NF1-associated lesion, at least two ANNUBP features (atypia, hypercellularity, loss of neurofibroma architecture, or specified increased mitotic activity) raise the diagnosis; p16 loss/CDKN2A/B inactivation may support it."
  ],
  "histology": [
   "Bland spindle cells with thin, wavy nuclei are dispersed in loose myxoid stroma with collagen often described as shredded-carrot-like.",
   "Mixed cellular components include neoplastic Schwann cells, perineurial/perineurial-like cells, fibroblasts and mast cells. The tumor is unencapsulated and tends to infiltrate soft tissue and parent nerves.",
   "Localized intraneural lesions expand one nerve fascicle; plexiform lesions expand multiple fascicles, each bounded by perineurium, producing a bag-of-worms/ropy pattern.",
   "Diffuse cutaneous and massive diffuse soft-tissue forms may extensively involve dermis, subcutis and skeletal muscle. Pseudomeissnerian corpuscles are typical in diffuse and plexiform forms.",
   "Ancient neurofibroma: scattered bizarre nuclei and smudgy chromatin without other worrisome features; not a premalignant lesion.",
   "Cellular neurofibroma: hypercellularity without cytologic atypia or increased mitotic activity.",
   "ANNUBP: at least two of four features—cytologic atypia, hypercellularity, loss of neurofibroma architecture, and mitotic count >1/10 mm² but <3/2 mm². This concept is principally developed for NF1-associated tumors."
  ],
  "ihc": [
   "S100 and SOX10 label the Schwannian component, often less extensively than in schwannoma; collagen IV is also positive in Schwann cells.",
   "CD34 highlights stromal cells in a characteristic lattice-like network; EMA/GLUT1 highlight limited perineurial cells.",
   "Neurofilament highlights entrapped axons. p16 is usually retained in a subset of tumor cells but may be lost in ANNUBP/MPNST foci; Ki-67 is typically low in conventional neurofibroma.",
   "p16 loss can serve as a surrogate for CDKN2A/CDKN2B inactivation in selected ANNUBP cases."
  ],
  "molecular": [
   "Biallelic NF1 inactivation in the neoplastic Schwann-cell population is the recurrent somatic event in conventional neurofibroma.",
   "ANNUBP is associated with CDKN2A/CDKN2B deletion; occasional SMARCA2 loss is reported. MPNST more often acquires additional alterations including SUZ12, EED or TP53 inactivation and chromosomal aneuploidy.",
   "CDKN2A/CDKN2B inactivation may support ANNUBP in selected cases; it is not a substitute for morphology."
  ],
  "differential": [
   [
    "Schwannoma",
    "Neurofibroma is unencapsulated, infiltrative, mixed-cellular, collagenous/myxoid and contains entrapped axons; schwannoma is usually encapsulated and diffusely S100/SOX10-positive."
   ],
   [
    "Ancient neurofibroma vs ANNUBP",
    "Scattered bizarre degenerative nuclei alone define atypia/ancient change and are not premalignant. ANNUBP requires at least two specified worrisome features."
   ],
   [
    "Cellular neurofibroma vs MPNST",
    "Cellularity alone is insufficient for MPNST; assess atypia, mitotic activity, necrosis and loss of architecture."
   ],
   [
    "ANNUBP vs MPNST",
    "ANNUBP falls short of MPNST criteria but is a precursor/early malignant stage with increased progression risk; MPNST typically shows additional genomic complexity and malignant histology."
   ]
  ],
  "pitfalls": [
   "Do not equate ancient neurofibroma with ANNUBP.",
   "Do not diagnose ANNUBP from hypercellularity alone; at least two specified features are required.",
   "Plexiform neurofibroma is strongly associated with NF1 and carries increased MPNST risk.",
   "A massive diffuse soft-tissue neurofibroma is benign in itself, but an associated intraneural/plexiform component may harbor MPNST."
  ],
  "prognosis": [
   "Localized cutaneous neurofibromas are consistently benign; diffuse cutaneous lesions rarely transform.",
   "Plexiform and sizeable solitary intraneural neurofibromas carry transformation risk. Lifetime MPNST risk in NF1 is estimated at 9–13%.",
   "ANNUBP is considered a precursor lesion; one study reported low recurrence even with positive margins, arguing against automatically aggressive surgery."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "perineurioma",
  "cat": "nerve",
  "name": "Perineurioma",
  "group": "Benign and rare malignant peripheral nerve sheath tumors",
  "behavior": "Soft-tissue and sclerosing forms are benign; malignant perineurioma is very rare",
  "site": "Soft-tissue lesions most often involve lower limbs, then upper limbs and trunk; sclerosing perineurioma commonly affects fingers and palms. Intraneural and mucosal forms occur at other sites.",
  "definition": "",
  "clinical": [
   "Usually a painless mass; subcutis is more often involved than deep soft tissue. About 10% are dermal.",
   "Middle-aged adults are typical, with slight female predominance; sclerosing perineurioma tends to affect young adult men."
  ],
  "criteria": [
   "Essential: storiform, whorled and/or lamellar architecture; elongated slender spindle cells with bipolar cytoplasmic processes; EMA expression.",
   "Desirable: variable claudin-1, GLUT1 and CD34 expression.",
   "Malignant perineurioma requires malignant cytologic/cellular features, including hypercellularity, atypia/hyperchromasia and high mitotic count."
  ],
  "histology": [
   "Soft-tissue perineurioma is well-circumscribed but unencapsulated, usually firm/rubbery and yellow-tan-white.",
   "Predominantly storiform or whorled growth; long lamellar fascicles and perivascular growth may occur. Cells are slender spindle cells with wavy/tapered nuclei and delicate bipolar processes.",
   "Stroma is usually collagenous; approximately 20% show focal myxoid matrix. Mitoses are scarce or absent. Degenerative pleomorphic or multinucleated cells may occur.",
   "Sclerosing perineurioma: cords of small epithelioid-to-spindle cells in dense collagen. Reticular perineurioma: elongated interconnected cells in a lacy pattern.",
   "Intraneural perineurioma forms circumferential perineurial whorls around nerve fibers (pseudo-onion bulbs); mucosal perineurioma expands lamina propria with swirling delicate spindle cells.",
   "Rare malignant perineurioma shows hypercellularity, nuclear atypia/hyperchromasia and high mitotic activity."
  ],
  "ihc": [
   "EMA is consistently expressed, ranging from weak/focal to strong/diffuse; claudin-1 and GLUT1 are often positive.",
   "CD34 is positive in about 60%. S100, SOX10 and GFAP are negative, supporting separation from Schwannian tumors.",
   "Sclerosing perineurioma may show limited keratin staining."
  ],
  "molecular": [
   "22q12 deletion and NF2 mutations are recurrent; 17q11 deletion including NF1 is also reported. 10q24 alterations recur in sclerosing perineurioma.",
   "Molecular diagnostic testing is not clinically relevant for routine diagnosis in the supplied WHO excerpt."
  ],
  "differential": [
   [
    "Schwannoma",
    "Perineurioma expresses EMA/claudin-1/GLUT1 and lacks S100/SOX10; schwannoma shows diffuse S100/SOX10 and pericellular collagen IV."
   ],
   [
    "Neurofibroma",
    "Perineurioma has a characteristic storiform/whorled/lamellar pattern and EMA-positive perineurial phenotype; neurofibroma has Schwannian S100/SOX10-positive cells and lattice-like CD34 stromal cells."
   ],
   [
    "Malignant perineurioma",
    "Degenerative atypia alone may occur in benign tumors. Malignancy requires a combination of hypercellularity, significant atypia/hyperchromasia and high mitotic activity."
   ],
   [
    "Sclerosing perineurioma vs other sclerosing acral lesions",
    "Cords of epithelioid/spindle cells in dense collagen with EMA positivity support sclerosing perineurioma."
   ]
  ],
  "pitfalls": [
   "Degenerative nuclear atypia does not by itself indicate malignancy.",
   "Do not expect S100/SOX10 positivity in a conventional perineurioma.",
   "EMA can highlight capsule/perineurial cells in other nerve sheath tumors; interpret staining in the lesional cells."
  ],
  "prognosis": [
   "Benign soft-tissue and sclerosing perineuriomas rarely recur locally.",
   "Malignant perineuriomas may metastasize but appear less aggressive than conventional MPNST in reported cases."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "granular-cell-tumor",
  "cat": "nerve",
  "name": "Granular Cell Tumor",
  "group": "Schwannian tumors with benign and malignant forms",
  "behavior": "Usually benign; malignant tumors are rare (approximately 1–2%) but have substantial metastatic risk",
  "site": "Deep dermis/subcutis, especially head and neck, trunk and proximal extremities; tongue is the most common single site (~25%), followed by breast. GI and respiratory mucosa may be involved.",
  "definition": "",
  "clinical": [
   "Usually an indolent, firm, often asymptomatic lesion; skin/tongue lesions may itch or hurt.",
   "Typically adults aged 40–60 years; some series report female predominance. Up to 10% are multifocal.",
   "Malignant tumors usually arise in deep soft tissues, especially trunk and extremities, and are often >5 cm."
  ],
  "criteria": [
   "Essential: nests, trabeculae and sheets of epithelioid-to-polygonal cells with abundant intensely eosinophilic granular cytoplasm and diffuse S100 or SOX10 immunoreactivity.",
   "For malignant potential, assess the six histologic parameters: spindling, high N:C ratio, vesicular nuclei with prominent nucleoli, pleomorphism, increased mitoses (>2/2 mm²), and geographic necrosis. Three or more are helpful to identify tumors with metastatic propensity; neither mitoses nor necrosis alone captures all metastatic cases."
  ],
  "histology": [
   "Poorly defined/infiltrative sheets, nests and trabeculae of large polygonal cells with abundant granular eosinophilic cytoplasm.",
   "Granularity reflects lysosomal accumulation; granules are PAS-positive and diastase-resistant, sometimes with clear halos. Cell borders may be indistinct and syncytial.",
   "Nuclei range from small mildly hyperchromatic to vesicular with prominent nucleoli; mitoses are usually scant in benign lesions.",
   "Overlying squamous epithelium, especially tongue and esophagus, may show florid pseudoepitheliomatous hyperplasia mimicking squamous cell carcinoma.",
   "Malignant tumors range from overtly sarcomatous to deceptively bland; assess the complete six-feature panel rather than any single feature."
  ],
  "ihc": [
   "S100 and SOX10 are typically diffuse; α-inhibin and calretinin are commonly positive.",
   "CD68, CD63/NKI-C3 and NSE are positive but likely reflect lysosomal content and are nonspecific.",
   "Keratin, CD163 and myogenic markers are negative. MITF and TFE3 often show diffuse nuclear staining; HMB45 is consistently negative, while rare focal melan-A may occur."
  ],
  "molecular": [
   "Loss-of-function variants in ATP6AP1 (~61%) and ATP6AP2 (~11%) collectively occur in approximately 72%; other V-ATPase-related genes are altered in a subset.",
   "These V-ATPase gene alterations are highly characteristic/pathognomonic in the WHO excerpt, but molecular testing is not designated clinically relevant for routine diagnosis."
  ],
  "differential": [
   [
    "Squamous cell carcinoma",
    "Florid pseudoepitheliomatous hyperplasia can overlie a granular cell tumor. Identify the subepithelial granular cells and confirm Schwannian phenotype."
   ],
   [
    "Histiocytic lesion",
    "Granular cell tumor may express CD68/CD63, but diffuse S100/SOX10 and absence of CD163 support granular cell tumor over histiocytic proliferation."
   ],
   [
    "Melanocytic tumor",
    "Granular cell tumor is typically HMB45-negative and strongly S100/SOX10-positive; MITF/TFE3 nuclear staining is not proof of melanocytic differentiation."
   ],
   [
    "Benign vs malignant granular cell tumor",
    "Use the constellation of six histologic parameters; three or more are helpful for metastatic propensity. A single feature, including necrosis or mitotic activity, is insufficient."
   ]
  ],
  "pitfalls": [
   "Pseudoepitheliomatous hyperplasia can be mistaken for invasive squamous cell carcinoma; sample and examine the underlying lesion.",
   "CD68 positivity is nonspecific and reflects lysosomes.",
   "No single histologic feature reliably identifies every tumor that will metastasize."
  ],
  "prognosis": [
   "Benign tumors may recur if incompletely excised.",
   "Malignant granular cell tumors have approximately 50% metastatic rate, including regional nodes and distant sites.",
   "Older age, size >5 cm, local recurrence and metastasis are adverse factors. The supplied excerpt notes no established prognostic value for AJCC TNM staging."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "dermal-nerve-sheath-myxoma",
  "cat": "nerve",
  "name": "Dermal Nerve Sheath Myxoma",
  "group": "Benign peripheral nerve sheath tumors",
  "behavior": "Benign; incomplete excision is associated with frequent local recurrence",
  "site": "Predominantly distal extremities, especially fingers/toes and lower extremities; fingers account for approximately 36%.",
  "definition": "",
  "clinical": [
   "Small, superficial, slow-growing, often asymptomatic mass; occasional pain.",
   "Rare tumor, peak incidence in young adults (mid-thirties), slight male predominance; reported age range 8–72 years."
  ],
  "criteria": [
   "Essential: a myxoid dermal and/or subcutaneous neoplasm with multilobulated growth, composed of bland spindle and epithelioid Schwann cells; S100 positivity.",
   "Desirable: small superficial lesion on distal extremity (often finger/toe) in a young adult."
  ],
  "histology": [
   "Usually dermal/subcutaneous, often multinodular with abundant myxoid matrix bordered by dense fibrous tissue; rare extension into skeletal muscle.",
   "Small epithelioid, ring-like, stellate and spindle Schwann cells form cords, nests and syncytial aggregates. Ring-like cells may mimic lipoblasts.",
   "Usually mild atypia and very few or absent mitoses; scattered moderate degenerative pleomorphism may occur.",
   "Rare focal palisading or Verocay-like structures; multivacuolated cells and spider-like processes are uncommon."
  ],
  "ihc": [
   "Diffuse S100 and SOX10; GFAP and CD57 often moderate-to-diffuse; collagen IV strongly outlines tumor cells.",
   "Rare keratin-positive cells, scattered EMA-positive capsule perineurial cells, occasional CD34-positive fibroblasts; NFP-positive axons are infrequent."
  ],
  "molecular": [
   "No recurrent genetic abnormality identified. Expression profiling resembles dermal schwannoma and differs from cellular neurothekeoma.",
   "Molecular diagnostic pathology is not clinically relevant."
  ],
  "differential": [
   [
    "Cellular neurothekeoma",
    "Dermal nerve sheath myxoma is Schwannian (diffuse S100/SOX10) and abundantly myxoid/multinodular; cellular neurothekeoma is biologically and molecularly distinct."
   ],
   [
    "Lipoblastoma / liposarcoma mimic",
    "Ring-like or multivacuolated cells can resemble lipoblasts; use the diffuse Schwannian immunophenotype and abundant myxoid lobulated architecture."
   ],
   [
    "Schwannoma",
    "Both are S100/SOX10-positive; dermal nerve sheath myxoma is typically superficial, multinodular and abundantly myxoid, with ring-like/epithelioid cells."
   ]
  ],
  "pitfalls": [
   "Do not use the obsolete term myxoid variant of neurothekeoma; WHO identifies this as a Schwann cell tumor distinct from cellular neurothekeoma.",
   "Ring-like cells can mimic lipoblasts.",
   "Incomplete excision has a high recurrence rate, particularly in finger lesions."
  ],
  "prognosis": [
   "Benign, but local recurrence is common after incomplete removal.",
   "In the largest modern series, 47% recurred after local excision; repeated recurrences and persistent disease were reported, especially in finger tumors."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "solitary-circumscribed-neuroma",
  "cat": "nerve",
  "name": "Solitary Circumscribed Neuroma",
  "group": "Benign peripheral nerve sheath tumors",
  "behavior": "Benign; recurrence is exceptional after complete excision",
  "site": "Approximately 90% occur on the face (cheek, nose, forehead, lips, eyelids, chin); oral mucosa is the second most common site.",
  "definition": "",
  "clinical": [
   "Usually a solitary, slow-growing, firm, painless dermal nodule, typically 2–5 mm.",
   "Most common in fifth to seventh decades; no sex predilection. Multiple cases are rare."
  ],
  "criteria": [
   "Essential: circumscribed cutaneous lesion composed of Schwann-cell-rich nerve fascicles, with or without partial capsule, focal palisading and artefactual clefting; S100 positivity and NFP-positive axons.",
   "Desirable: capsule highlighted by perineurial markers EMA/GLUT1."
  ],
  "histology": [
   "Well-demarcated dermal proliferation of bland spindle Schwann cells with wavy nuclei in hyalinized collagen; commonly lobular with well-developed microfascicles and variable nuclear palisading.",
   "Thin perineurial-derived capsule may be incomplete superficially; a parent nerve may be seen at the base. Artefactual clefting is frequent.",
   "No cytologic atypia and inconspicuous mitoses; overlying epidermis is usually normal or attenuated."
  ],
  "ihc": [
   "Spindle cells strongly and diffusely S100-positive and GFAP-negative.",
   "NFP highlights intratumoral axons; axon-to-Schwann cell ratio is <1:2.",
   "Capsular perineurial cells express EMA, claudin-1 and GLUT1."
  ],
  "molecular": [
   "Pathogenesis unknown; molecular testing is not clinically relevant."
  ],
  "differential": [
   [
    "Traumatic neuroma",
    "Solitary circumscribed neuroma is usually not associated with trauma or histologic evidence of traumatic nerve injury; it is a circumscribed Schwann-cell-rich dermal nodule."
   ],
   [
    "Schwannoma",
    "SCN contains intratumoral NFP-positive axons and microfascicles; schwannoma is typically encapsulated and composed almost entirely of Schwann cells."
   ],
   [
    "Neurofibroma",
    "SCN is circumscribed and Schwann-cell-rich with hyalinized collagen and palisading; neurofibroma is unencapsulated, mixed-cellular and more diffusely myxocollagenous."
   ]
  ],
  "pitfalls": [
   "The presence of axons is important; use NFP to demonstrate them.",
   "Do not assume a traumatic etiology in the absence of history or histologic evidence.",
   "Rare multiple lesions have been described, but the source does not establish a consistent syndrome association."
  ],
  "prognosis": [
   "Benign; generally no recurrence after complete excision. Only a single recurrence was documented in the cited literature; no metastases reported."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "ectopic-meningioma-and-meningothelial-hamartoma",
  "cat": "nerve",
  "name": "Ectopic Meningioma and Meningothelial Hamartoma",
  "group": "Other nerve-associated / meningothelial lesions",
  "behavior": "Usually benign; behavior follows meningioma grade and extent of resection",
  "site": "Entirely extracranial/extraspinal sites, including scalp, calvarium, sinonasal region and rare visceral sites; meningothelial hamartoma most often involves scalp skin/subcutis.",
  "definition": "",
  "clinical": [
   "Ectopic meningioma is a rare extra-CNS meningioma; scalp meningothelial hamartoma may present as a congenital or early-life cutaneous lesion.",
   "Some lesions are incidental and may represent ectopic rests or metaplastic meningothelial-like cells."
  ],
  "criteria": [
   "Essential: meningothelial rest or neoplasm located entirely outside the CNS, with no connection to the CNS.",
   "Establish absence of a primary intracranial/intraspinal connection by imaging and clinical correlation."
  ],
  "histology": [
   "Ectopic meningiomas resemble their CNS counterparts and may show similar histologic grades; benign meningothelial tumors predominate.",
   "Scalp meningothelial hamartomas often show slit-like spaces resembling lymphatics but lined by meningothelial cells, with meningothelial clusters and psammoma bodies.",
   "Gross appearance varies; calvarial meningiomas are typically hyperostotic."
  ],
  "ihc": [
   "No highly sensitive/specific marker is available. Most express vimentin, EMA and progesterone receptor; SSTR2A may also be expressed.",
   "p63 may be positive in meningioma and is not reliable for distinguishing it from epithelial neoplasms."
  ],
  "molecular": [
   "Molecular studies are limited; PTEN and Gorlin syndrome associations have been reported, but pathogenesis remains uncertain.",
   "Molecular diagnostic pathology is not clinically relevant."
  ],
  "differential": [
   [
    "Primary CNS meningioma with extracranial extension",
    "The essential distinction is a lesion entirely outside the CNS with no connection; correlate with imaging."
   ],
   [
    "Lymphatic or vascular lesion in scalp",
    "Meningothelial hamartoma may form slit-like spaces, but the lining cells are meningothelial rather than endothelial; psammoma bodies and meningothelial clusters may help."
   ],
   [
    "Epithelial neoplasm",
    "EMA and p63 are not specific; interpret the full morphology and clinical/anatomic setting."
   ]
  ],
  "pitfalls": [
   "Do not diagnose ectopic meningioma without excluding a CNS connection.",
   "SSTR2A/EMA/PR positivity supports but does not independently establish the diagnosis.",
   "p63 expression is not a reliable discriminator from epithelial tumors."
  ],
  "prognosis": [
   "Tumor grade and completeness of resection influence outcome. Intraosseous skull-base cases recur more often than convexity cases.",
   "Distant metastases have been reported in approximately 6%, mostly in anaplastic examples; hamartomas are usually cured by surgery with rare recurrence."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "neuromuscular-choristoma",
  "cat": "nerve",
  "name": "Neuromuscular Choristoma",
  "group": "Benign peripheral nerve sheath tumors",
  "behavior": "Benign intraneural lesion; important association with subsequent desmoid fibromatosis",
  "site": "Proximal large nerves and plexuses, especially sciatic nerve and brachial plexus; cranial nerve and intraorbital examples reported.",
  "definition": "",
  "clinical": [
   "Extremely rare (<100 reported cases), usually infancy/childhood but adult presentation occurs; sexes roughly equal.",
   "Pain or peripheral neuropathy, often with limb atrophy/undergrowth. MRI signal resembles skeletal muscle; interfascicular fat is limited (<50%), unlike lipomatosis of nerve.",
   "Desmoid fibromatosis develops in roughly 80%, often after surgery/biopsy; MRI may show a contrast-enhancing fibroblastic mass."
  ],
  "criteria": [
   "Essential: mature skeletal muscle within nerve fascicles.",
   "For neuromuscular choristoma–desmoid fibromatosis: associated invasive fibroblastic/myofibroblastic proliferation with sweeping fascicles.",
   "Desirable: validate both myogenic and neural components; EMA-positive perineurium around individual fascicles; nuclear β-catenin may be present."
  ],
  "histology": [
   "Fusiform enlargement of a proximal nerve with multifascicular involvement; some fascicles appear beefy red on cut surface.",
   "Haphazard bundles of mature cross-striated skeletal muscle are intercalated among intraneural Schwann cells, axons and perineurium.",
   "Associated desmoid fibromatosis shows invasive fibroblastic/myofibroblastic proliferation with sweeping fascicles."
  ],
  "ihc": [
   "Myogenic component expresses mature skeletal muscle markers including desmin.",
   "Residual nerve: neurofilament-positive axons and S100/SOX10-positive Schwann cells; EMA outlines perineurium around individual fascicles.",
   "Nuclear β-catenin may be seen in neural and myogenic cells and in associated desmoid fibromatosis."
  ],
  "molecular": [
   "Most cases and associated desmoid components show CTNNB1 exon 3 mutations, commonly p.(Ser45Phe); possible somatic mosaicism is proposed.",
   "Molecular testing is not clinically relevant for routine diagnosis."
  ],
  "differential": [
   [
    "Lipomatosis of nerve",
    "Neuromuscular choristoma contains mature skeletal muscle within fascicles and has limited interfascicular fat (<50%); lipomatosis of nerve is characterized by abundant interfascicular adipose tissue."
   ],
   [
    "Intraneural rhabdomyoma / other myogenic lesion",
    "Demonstrate mature muscle intercalated within native nerve fascicles, with preserved axons, Schwann cells and perineurium."
   ],
   [
    "Desmoid fibromatosis",
    "A fibroblastic mass may coexist with neuromuscular choristoma; recognize the intraneural muscle component and avoid confusing the primary nerve lesion with the secondary desmoid."
   ]
  ],
  "pitfalls": [
   "Because the lesion involves a functional nerve, biopsy or radical resection can cause morbidity and may trigger desmoid fibromatosis.",
   "In classic radiologic settings, a no-touch approach has been advocated due to risk of desmoid development after biopsy.",
   "Do not confuse mature intraneural skeletal muscle with a malignant rhabdomyoblastic component."
  ],
  "prognosis": [
   "NMC is considered benign, but associated desmoid fibromatosis is frequent and may be locally aggressive.",
   "Accurate intraoperative recognition is important to avoid overly aggressive nerve resection; advanced desmoid disease may require radical surgery or amputation."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "hybrid-nerve-sheath-tumor",
  "cat": "nerve",
  "name": "Hybrid Nerve Sheath Tumor",
  "group": "Benign peripheral nerve sheath tumors",
  "behavior": "Benign; recurrence is uncommon and generally related to incomplete excision",
  "site": "Schwannoma-perineurioma usually occurs in superficial soft tissues of extremities, trunk and head/neck; schwannoma-neurofibroma often arises in association with a nerve and may be superficial or deep.",
  "definition": "",
  "clinical": [
   "Schwannoma-perineurioma: superficial mass, usually asymptomatic or mildly tender; young adults are common, slight female predilection.",
   "Schwannoma-neurofibroma: mass with possible pain, paresthesia or paresis; multiple lesions may occur with NF2-related, SMARCB1/LZTR1-related schwannomatosis or NF1."
  ],
  "criteria": [
   "Schwannoma-perineurioma: bland spindle cells with Schwannian differentiation (S100/SOX10) admixed with perineurial-differentiated cells (CD34 and/or EMA); VGLL3 rearrangement is desirable in unusual cases.",
   "Schwannoma-neurofibroma: juxtaposed components morphologically and immunophenotypically typical of both schwannoma and neurofibroma.",
   "Other combinations include neurofibroma-perineurioma and granular cell tumor-perineurioma, but the supplied WHO excerpt notes these are exceptionally uncommon and does not elaborate."
  ],
  "histology": [
   "Schwannoma-perineurioma: generally lobulated, composed of vague spindle-cell fascicles with variable cellularity; focal storiform, whorled or microcystic patterns may occur. Low-power appearance often resembles perineurioma.",
   "Schwannoma-perineurioma cells have eosinophilic cytoplasm with delicate fibrillar processes, monomorphic ovoid nuclei and inconspicuous mitoses; necrosis has not been reported.",
   "Schwannoma-neurofibroma: two distinct components—circumscribed cellular schwannoma-like nodules with fascicular/whorled growth, and hypocellular neurofibroma-like areas with wavy nuclei, myxoid collagenous stroma and capillary-like vessels.",
   "There is no consensus on whether schwannoma-neurofibroma is a distinct entity; it may represent a heterogeneous group or Schwann-cell-rich neurofibroma/Antoni B-like areas."
  ],
  "ihc": [
   "Schwannoma-perineurioma: dominant S100/SOX10-positive Schwannian population plus a second slender-cell population variably highlighted by CD34, EMA, claudin-1 and GLUT1.",
   "Schwannoma-neurofibroma: schwannoma component diffusely S100/SOX10-positive; neurofibroma component variably S100-positive and consistently CD34-positive. EMA is negative in tumor cells but may highlight a perineurial layer.",
   "CD34 and entrapped axons are not independently diagnostic because similar findings may occur in schwannoma."
  ],
  "molecular": [
   "Schwannoma-perineurioma: approximately 50% have CHD7::VGLL3 fusion; other VGLL3 partners and diverse alternative fusions are reported.",
   "Schwannoma-neurofibroma: monosomy 22 and chromosome 22q gene alterations (including LZTR1, NF2, SMARCB1) are reported; molecular findings are heterogeneous.",
   "Molecular testing is not required for prototypical morphology/immunophenotype; VGLL3 or related fusion may support challenging schwannoma-perineurioma."
  ],
  "differential": [
   [
    "Schwannoma",
    "Hybrid tumor requires a distinct second component with perineurial or neurofibromatous morphology/phenotype; focal CD34 alone is insufficient."
   ],
   [
    "Neurofibroma with Schwann-cell-rich nodules",
    "Schwannoma-neurofibroma criteria lack consensus; consider the possibility that apparent hybrid areas represent Schwann-cell proliferations within neurofibroma."
   ],
   [
    "Myxoid schwannoma / Antoni B areas",
    "Some schwannoma-neurofibroma-like lesions may reflect Antoni B areas rather than a distinct hybrid entity; correlate morphology and immunophenotype across the lesion."
   ],
   [
    "Schwannoma-perineurioma",
    "Look for two immunophenotypically distinct cell populations, S100/SOX10-positive and perineurial-marker-positive."
   ]
  ],
  "pitfalls": [
   "Do not diagnose a hybrid tumor solely because CD34-positive cells or entrapped axons are present.",
   "Schwannoma-neurofibroma is a less settled category; document the two components and acknowledge diagnostic uncertainty when appropriate.",
   "Prototypical schwannoma-perineurioma generally does not require molecular confirmation."
  ],
  "prognosis": [
   "Schwannoma-perineurioma is benign; local recurrence is associated with incomplete excision.",
   "Schwannoma-neurofibroma is considered benign, with very rare local recurrence."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "malignant-peripheral-nerve-sheath-tumor-mpnst",
  "cat": "nerve",
  "name": "Malignant Peripheral Nerve Sheath Tumor (MPNST)",
  "group": "Malignant peripheral nerve sheath tumors",
  "behavior": "Aggressive sarcoma with poor prognosis; malignant triton tumor is particularly aggressive",
  "site": "Often deep, arising from a major nerve or pre-existing plexiform neurofibroma; may occur anywhere in the body.",
  "definition": "",
  "clinical": [
   "Usually affects adults aged 20–50 years; rare in children and often NF1-associated when pediatric.",
   "Associated with NF1 or prior radiation; may present with enlarging mass, pain, neuropathic symptoms or neurologic deficit.",
   "In NF1, a distinct growing nodule or increased FDG-PET activity within plexiform neurofibroma is concerning but imaging is not specific."
  ],
  "criteria": [
   "Essential: spindle-cell sarcoma usually arising from a pre-existing nerve sheath tumor or in a patient with NF1.",
   "In sporadic/radiation-associated cases, diagnosis integrates morphology and evidence of Schwannian differentiation (often focal S100/SOX10) and/or H3K27me3 loss.",
   "Low-grade MPNST: 1.5–4.5 mitoses/mm² without necrosis; high-grade: ≥5 mitoses/mm², or 1.5–4.5 mitoses/mm² with necrosis (criteria cited in the WHO excerpt)."
  ],
  "histology": [
   "Typically fascicles of spindle cells with alternating hypercellular and hypocellular areas (tapestry/marble-like pattern), often with hemangiopericytoma-like vasculature.",
   "Cells have monomorphic hyperchromatic wavy nuclei and pale eosinophilic cytoplasm; geographic necrosis and conspicuous mitoses are common. Pleomorphism may be extensive and mimic undifferentiated pleomorphic sarcoma.",
   "Perivascular accentuation may occur; tumor may track along nerve bundles.",
   "Heterologous differentiation occurs in ~15%: skeletal muscle (malignant triton tumor), bone, cartilage or endothelium. Rare glandular MPNST, usually in NF1, may produce mucin."
  ],
  "ihc": [
   "S100 is positive in <50%, SOX10 in <70%, and GFAP in 20–30%; staining is usually focal/patchy. Diffuse S100/SOX10 is generally incompatible with conventional MPNST.",
   "Complete H3K27me3 loss is a surrogate for PRC2 deficiency and supports MPNST, especially high-grade, sporadic de novo and radiation-associated tumors. Weak/focal staining or mosaic loss is not diagnostically meaningful.",
   "Heterologous components stain with their respective lineage markers; glandular areas express keratin and CEA and may express neuroendocrine markers."
  ],
  "molecular": [
   "Complex karyotypes with frequent concurrent inactivation of NF1, CDKN2A/CDKN2B, TP53 and PRC2 components EED or SUZ12.",
   "PRC2 loss causes complete H3K27me3 loss in many high-grade tumors; additional copy-number alterations accumulate during progression from plexiform neurofibroma through ANNUBP to MPNST.",
   "Rare NTRK fusions have been reported, including in NF1-associated or H3K27me3-loss cases; routine molecular diagnostic testing is not used."
  ],
  "differential": [
   [
    "Cellular schwannoma",
    "Cellular schwannoma may be mitotically active but usually retains H3K27me3/p16 and shows capsule, subcapsular lymphocytes, hyalinized vessels and Schwannian whorls; S100/SOX10 is typically diffuse."
   ],
   [
    "ANNUBP",
    "ANNUBP is an NF1-associated precursor/early lesion with at least two specified histologic features but falls short of MPNST criteria; assess mitotic count, necrosis, architecture and molecular progression."
   ],
   [
    "Undifferentiated pleomorphic sarcoma",
    "MPNST may be markedly pleomorphic; nerve association, NF1 history, focal Schwannian markers and H3K27me3 loss support MPNST."
   ],
   [
    "Epithelioid MPNST",
    "Epithelioid MPNST is a distinct entity with diffuse S100/SOX10, frequent SMARCB1 loss and retained H3K27me3, unlike conventional MPNST."
   ],
   [
    "Malignant triton tumor",
    "This is MPNST with skeletal muscle differentiation, including mature rhabdomyoblasts; it is particularly aggressive."
   ]
  ],
  "pitfalls": [
   "S100/SOX10 are often only focal or absent; lack of diffuse staining does not exclude MPNST.",
   "Only complete H3K27me3 loss is meaningful; weak/focal staining or mosaic loss lacks diagnostic relevance.",
   "H3K27me3 loss is a surrogate, not an entity-specific standalone test; integrate NF1/nerve association and morphology.",
   "Distinguish ANNUBP from low-grade MPNST carefully, especially on small biopsies."
  ],
  "prognosis": [
   "Aggressive with poor prognosis. Adverse factors include truncal site, size >5 cm, local recurrence and high-grade morphology.",
   "NF1-associated MPNST appears to have worse prognosis than sporadic tumors; malignant triton tumors are particularly aggressive.",
   "UICC/AJCC TNM staging may be used."
  ],
  "supplement": [
   "Practical definition: arises from a major nerve, arises from a preexisting neurofibroma, or is an S100-positive sarcoma in an NF1 patient (Goldblum)",
   "Monophasic synovial sarcoma and MPNST overlap morphologically; work up with TLE1 (sensitive but not specific), CK7, and SS18 FISH (Goldblum)"
  ],
  "figs": [
   "mpnst-pleo",
   "mss-mpnst"
  ]
 },
 {
  "id": "epithelioid-malignant-peripheral-nerve-sheath-tu",
  "cat": "nerve",
  "name": "Epithelioid Malignant Peripheral Nerve Sheath Tumor",
  "group": "Malignant peripheral nerve sheath tumors",
  "behavior": "Malignant; capable of local recurrence, distant metastasis and disease-related death",
  "site": "Usually superficial mass in extremities or trunk; some are deep-seated or visceral.",
  "definition": "",
  "clinical": [
   "Rare (~1% of soft tissue sarcomas), median age approximately 40 years, equal sex distribution.",
   "Usually not associated with NF1; may arise de novo or in a pre-existing schwannoma."
  ],
  "criteria": [
   "Essential: sarcoma with solid/nested architecture and epithelioid cytomorphology, prominent nucleoli, geographic necrosis and often limited nuclear pleomorphism, with diffuse S100/SOX10 positivity.",
   "Desirable: loss of SMARCB1/INI1, seen in the majority.",
   "Exclude melanoma by appropriate melanocytic markers and clinical correlation."
  ],
  "histology": [
   "Plump, relatively uniform epithelioid cells with abundant eosinophilic cytoplasm and round vesicular nuclei with prominent nucleoli.",
   "Characteristic multilobular growth, often with extracellular myxoid or hyalinized matrix; hemorrhage/necrosis may be present.",
   "Infiltrative margins, geographic necrosis and/or significant nuclear atypia support malignancy over epithelioid schwannoma; borderline cases can be challenging."
  ],
  "ihc": [
   "Strong diffuse S100 and SOX10, unlike conventional MPNST.",
   "Most show loss of SMARCB1/INI1; H3K27me3 is retained.",
   "Melanoma markers are absent; keratin may be positive."
  ],
  "molecular": [
   "SMARCB1 genomic inactivation occurs in approximately 70%, usually large arm-level/homozygous deletions, less often intragenic deletions or nonsense variants.",
   "Unlike conventional MPNST, NF1/CDKN2A/B alterations are uncommon and EED/SUZ12 alterations are absent."
  ],
  "differential": [
   [
    "Epithelioid schwannoma",
    "Both may show diffuse S100/SOX10 and SMARCB1 loss. Infiltrative margins, geographic necrosis and significant atypia favor epithelioid MPNST."
   ],
   [
    "Melanoma",
    "Epithelioid MPNST shows Schwannian markers but lacks melanoma marker expression in the source description; use a melanocytic panel and clinical context."
   ],
   [
    "Conventional MPNST",
    "Epithelioid MPNST has diffuse S100/SOX10 and usually retained H3K27me3; conventional MPNST more often has focal/patchy Schwannian markers and may lose H3K27me3."
   ]
  ],
  "pitfalls": [
   "SMARCB1 loss is not specific: it also occurs in a subset of benign epithelioid schwannomas.",
   "Diffuse S100/SOX10 does not exclude malignancy in this epithelioid subtype.",
   "Mild atypia without necrosis may make distinction from epithelioid schwannoma difficult."
  ],
  "prognosis": [
   "Potential for local recurrence, distant metastasis and death from disease; stage using UICC/AJCC TNM as applicable."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "malignant-melanotic-nerve-sheath-tumor",
  "cat": "nerve",
  "name": "Malignant Melanotic Nerve Sheath Tumor",
  "group": "Malignant peripheral nerve sheath tumors",
  "behavior": "Unpredictable malignant behavior; long-term recurrence and metastasis can occur even without overtly malignant morphology",
  "site": "Usually spinal or autonomic nerves near the midline; also reported in GI tract, bone, soft tissue, heart, bronchus, liver and skin.",
  "definition": "",
  "clinical": [
   "Rare, chiefly adults, equal sex distribution. Carney complex-associated cases occur younger (average ~22.5 years) than sporadic cases (~33.2 years).",
   "Pain, sensory symptoms or mass effect; multiple tumors occur in approximately 20% and increase suspicion for Carney complex.",
   "Carney complex is variably associated across series; psammomatous and non-psammomatous tumors have similar clinical behavior."
  ],
  "criteria": [
   "Essential: fascicular-to-sheet-like proliferation of variably pigmented, relatively uniform plump spindle-to-epithelioid cells; coexpression of S100/SOX10 and melanocytic markers (e.g. HMB45, melan-A).",
   "Desirable: loss of PRKAR1A by IHC and/or a PRKAR1A pathogenic variant.",
   "Do not rely on psammoma bodies or overt malignant cytology to predict behavior."
  ],
  "histology": [
   "Short fascicles or sheets of polygonal-to-spindle cells, often syncytial; vague palisading or whorls may occur.",
   "Heavy melanin may obscure cytologic detail; pigment is Fontana–Masson-positive and iron/PAS-negative. Less pigmented areas show eosinophilic/amphophilic cytoplasm, round/ovoid nuclei, grooves and pseudoinclusions.",
   "Psammoma bodies occur in roughly 50% and may require extensive sampling. Mitoses and necrosis may occur but are not clearly associated with outcome."
  ],
  "ihc": [
   "Strong S100 and SOX10 plus melanocytic markers HMB45, melan-A and tyrosinase.",
   "PRKAR1A expression is typically lost; PRAME is not expressed in the source description.",
   "Collagen IV/laminin may show increased intercellular deposition compared with melanoma, but exceptions occur."
  ],
  "molecular": [
   "PRKAR1A inactivation/loss is common and underlies many Carney complex cases; PRKAR1A loss also occurs in many apparently sporadic tumors.",
   "Unlike primary CNS melanocytoma/melanoma, GNAQ/GNA11 p.Q209, CYSLTR2 and PLCB4 mutations are generally absent; BRAF, NRAS and TERT promoter mutations are also absent in the reported series.",
   "Molecular testing may help support diagnosis and exclude melanoma/melanocytoma."
  ],
  "differential": [
   [
    "Metastatic melanoma",
    "Both express melanocytic markers; MMNST arises in association with spinal/autonomic nerves, coexpresses Schwannian markers and often loses PRKAR1A. BRAF/NRAS/TERT promoter and GNAQ/GNA11 pathway findings may help in selected cases."
   ],
   [
    "Primary CNS melanocytoma/melanoma",
    "MMNST generally lacks GNAQ/GNA11 p.Q209, CYSLTR2 and PLCB4 alterations described in these lesions."
   ],
   [
    "Pigmented epithelioid melanocytoma",
    "PRKAR1A loss may also occur in pigmented epithelioid melanocytoma; do not use PRKAR1A loss alone."
   ],
   [
    "Pigmented schwannoma",
    "MMNST coexpresses melanocytic markers; ordinary schwannoma with neuromelanin-like pigment lacks more-specific melanocytic markers such as HMB45."
   ]
  ],
  "pitfalls": [
   "The former term melanotic schwannoma is not recommended; use malignant melanotic nerve sheath tumor.",
   "Psammoma bodies do not define a clinically indolent subgroup.",
   "Histologic atypia, mitoses and necrosis are not reliable predictors of outcome; metastasis may occur without malignant morphology.",
   "PRKAR1A loss is supportive but not entirely specific."
  ],
  "prognosis": [
   "Behavior is difficult to predict. Older reports suggested <15% metastatic risk, but more recent series report local recurrence/metastasis rates of 26–44%.",
   "Only approximately 53% of patients followed for >5 years remained disease-free in reported series; long-term follow-up is required.",
   "UICC/AJCC staging may be applied, although prognostic value has not been established."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "soft-tissue-chondroma",
  "cat": "chondro",
  "name": "Soft Tissue Chondroma",
  "group": "Benign chondro-osseous tumors",
  "behavior": "Benign; local recurrence is reported in approximately 15–20% after marginal excision",
  "site": "Approximately 80% occur in the region of the fingers. Other common sites include the hands, toes, and feet; trunk and head and neck are uncommon.",
  "definition": "",
  "clinical": [
   "Usually a solitary, painless, firm, slowly enlarging mass.",
   "Most patients are adults aged 30–60 years (median 34.5 years); men are affected more often than women (M:F approximately 1.5:1).",
   "Radiographs typically show a well-demarcated soft-tissue mass separated from bone, with spiculated or ring-like calcifications. Cartilage is bright on T2-weighted MRI.",
   "Rare locations reported in the skin, lip, and dura."
  ],
  "criteria": [
   "Essential: a soft-tissue mass composed of nodules of well-delineated cartilage.",
   "The cartilaginous matrix is hyaline or myxoid and may show calcification.",
   "Chondrocytes show limited atypia and little mitotic activity.",
   "Establish the extraosseous and extrasynovial location; imaging should demonstrate separation from adjacent bone."
  ],
  "histology": [
   "Grossly, a well-circumscribed, nodular, solid, grayish-bluish-white mass, sometimes with focal myxoid areas; most are smaller than 30 mm.",
   "Microscopy shows lobules of well-formed hyaline cartilage delineated by fibrous septa.",
   "Cartilage is often hypercellular. Chondrocytes occur in clusters within lacunar spaces or may appear to float in a flocculent myxoid matrix.",
   "Nuclei are usually small, round, and dark. Larger nuclei with fine or coarse chromatin, small nucleoli, and mild-to-moderate pleomorphism may occur; these changes should be interpreted with the overall bland architecture and limited mitotic activity.",
   "Coarse calcification and endochondral ossification may be present. Chondrocytes in mineralized areas may undergo necrosis; heavily calcified lesions may contain histiocytes that obscure the underlying cartilage.",
   "A chondroblastoma-like pattern is hypercellular, with grooved or cleaved nuclei and moderate eosinophilic cytoplasm. Grungy calcification may surround individual chondrocytes and mimic chondroblastoma.",
   "Calcium pyrophosphate dihydrate crystals may be present in a subset. Mitotic activity is limited."
  ],
  "ihc": [
   "The supplied WHO excerpt does not specify a defining immunohistochemical profile.",
   "Do not invent a marker-based diagnosis: the diagnosis rests on the extraosseous location and characteristic lobulated hyaline cartilage with limited atypia and mitotic activity."
  ],
  "molecular": [
   "Diagnostic molecular pathology is not clinically relevant according to the supplied WHO excerpt.",
   "Limited cytogenetic studies have reported heterogeneous abnormalities, including 12q13–q15 rearrangements and trisomy 5; HMGA2 transcripts have been identified in a subset with 12q13–q15 rearrangements.",
   "Approximately half of cases, particularly those with a chondroblastoma-like pattern, have been reported to harbor FN1 rearrangements with FGFR1 or FGFR2 fusion partners; PDGFRA fusions have also been reported.",
   "These reported alterations are pathogenetic observations, not required diagnostic tests."
  ],
  "differential": [
   [
    "Chondroblastoma-like soft tissue chondroma vs chondroblastoma",
    "The chondroblastoma-like pattern can show grooved/cleaved nuclei and pericellular grungy calcification. Correlate with imaging and anatomic location: soft tissue chondroma is extraosseous and extrasynovial, whereas the supplied excerpt describes the mimicry but does not provide a complete bone-tumor differential panel."
   ],
   [
    "Heavily calcified soft tissue chondroma vs a nonspecific calcified mass",
    "Extensive mineralization, chondrocyte necrosis, and histiocytic infiltrates can obscure the cartilage. Search for residual lobules of hyaline cartilage and fibrous septa."
   ],
   [
    "Soft tissue chondroma vs malignant cartilaginous lesion",
    "The expected pattern is well-delineated cartilage nodules, limited cytologic atypia, and little mitotic activity. The supplied excerpt does not provide formal criteria for extraskeletal chondrosarcoma; do not overcall malignancy from hypercellularity or focal nuclear variation alone."
   ]
  ],
  "pitfalls": [
   "Do not mistake hypercellularity or mild-to-moderate nuclear pleomorphism alone for malignancy; integrate lobular architecture, limited atypia, and low mitotic activity.",
   "The chondroblastoma-like variant may be misleading because of grooved nuclei and grungy pericellular calcification.",
   "Heavy calcification can produce necrotic chondrocytes and a histiocytic infiltrate that obscures the cartilaginous nature of the lesion.",
   "Confirm that the lesion is separate from bone and is extrasynovial; imaging correlation is important.",
   "Molecular alterations reported in small series are not clinically required for diagnosis."
  ],
  "prognosis": [
   "Treatment is marginal excision.",
   "The reported recurrence rate is approximately 15–20%.",
   "The supplied WHO excerpt does not describe metastatic behavior."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "extraskeletal-osteosarcoma",
  "cat": "chondro",
  "name": "Extraskeletal Osteosarcoma",
  "group": "Malignant chondro-osseous tumors",
  "behavior": "High-grade malignant neoplasm; prognosis is substantially influenced by metastatic status, size, site, and completeness of resection",
  "site": "Usually a deep soft-tissue mass, most often in the limbs and particularly the lower extremity. Other frequent sites include buttock, shoulder, trunk, and retroperitoneum; dermal or subcutaneous origin is occasional.",
  "definition": "",
  "clinical": [
   "Usually presents as a progressively enlarging mass, sometimes painful; some patients have lung metastases at presentation.",
   "Typically occurs in midlife or later adulthood, most often between 50 and 60 years, although the reported age range is wide (12–90 years); pediatric cases are uncommon.",
   "Accounts for less than 1% of soft-tissue sarcomas and approximately 5% of osteosarcomas. No clear sex predilection is established.",
   "Imaging generally shows a large, deep soft-tissue mass with variable mineralization and heterogeneous post-contrast enhancement.",
   "By definition, the tumor does not arise from bone and does not represent metastasis from a skeletal osteosarcoma, although secondary involvement of bone may occur.",
   "Most cases arise de novo; approximately 5–10% are associated with previous radiation."
  ],
  "criteria": [
   "Essential: malignant cells are directly associated with neoplastic bone/osteoid produced by the tumor.",
   "The tumor must have no connection to the skeletal system at origin.",
   "Exclude osteoblastic/osteogenic differentiation occurring as a heterologous component of another tumor.",
   "There is no minimum amount of neoplastic bone required, but the osteoid/bone must be convincingly neoplastic and intimately associated with malignant tumor cells."
  ],
  "histology": [
   "Grossly, tumors range from 10 to 500 mm (mean approximately 80–100 mm) and may be circumscribed, tan-white, hemorrhagic, and necrotic. Mineralization ranges from gritty foci to heavily formed bone; extensive hemorrhagic cystic change occurs in a minority.",
   "The histology spans the patterns recognized in conventional skeletal osteosarcoma. Osteoblastic morphology is most common; chondroblastic and fibroblastic patterns also occur.",
   "Tumor cells may be spindle, polygonal, epithelioid, plasmacytoid, or markedly anaplastic. Mitotic activity is typically brisk, and atypical mitoses may be present; tumor necrosis is common.",
   "The defining feature is neoplastic bone intimately associated with malignant cells. Deposition may be lace-like, ribbon-like, trabecular, or sheet-like.",
   "In some tumors, bone is more prominent centrally while densely cellular tumor is peripheral. This is the reverse of the zonal pattern described for myositis ossificans.",
   "Distinguish true neoplastic osteoid/bone from fibrillary collagen deposition (pseudo-osteoid).",
   "Rare well-differentiated examples show abundant well-formed trabecular bone surrounded by a minimally atypical spindle-cell component resembling parosteal or low-grade central osteosarcoma; high-grade transformation/dedifferentiation has rarely been reported."
  ],
  "ihc": [
   "SATB2 immunoreactivity may help identify osteoblastic differentiation when bone is difficult to distinguish from collagenous stroma.",
   "SATB2 is not specific. It supports osteoblastic differentiation but cannot establish extraskeletal osteosarcoma independently.",
   "MDM2 expression may occur in rare well-differentiated examples, similar to parosteal and low-grade central osteosarcoma; MDM2 amplification in low-grade extraskeletal osteosarcoma has been reported rarely and inconsistently.",
   "The supplied WHO excerpt does not define a comprehensive immunohistochemical panel. Use morphology, imaging, and exclusion of another primary tumor as the diagnostic foundation."
  ],
  "molecular": [
   "Diagnostic molecular pathology is not clinically relevant according to the supplied WHO excerpt.",
   "High-grade tumors show clonal, highly complex chromosomal aberrations.",
   "Reported genomic changes include losses involving CDKN2A, TP53, RB1, PTEN, NF1, and LSAMP; gains/amplifications involving RUNX2, CDC5L, COPS3, EGFR, MDM2, CDK4, and PMP22; and mutations in multiple tumor-suppressor, chromatin-remodeling, histone-modifying, WNT/β-catenin, and sonic hedgehog pathway genes.",
   "TERT promoter and PIK3CA mutations have also been reported. Genomic profiles overlap with conventional skeletal osteosarcoma and undifferentiated pleomorphic sarcoma.",
   "Rare MDM2 amplification in low-grade examples is not a consistent defining finding and should not be used as a stand-alone diagnostic criterion."
  ],
  "differential": [
   [
    "Myositis ossificans",
    "The supplied WHO excerpt highlights a reverse zonation pattern: extraskeletal osteosarcoma may have more prominent bone centrally and densely cellular tumor peripherally, the reverse of myositis ossificans. Evaluate the architecture and the intimate association of malignant cells with neoplastic osteoid."
   ],
   [
    "Pseudo-osteoid / collagen deposition",
    "Fibrillary collagen may mimic osteoid. Confirm genuine neoplastic bone/osteoid intimately associated with malignant cells; SATB2 may assist in recognizing osteoblastic differentiation but is not specific."
   ],
   [
    "Skeletal osteosarcoma with soft-tissue extension or metastasis",
    "Extraskeletal osteosarcoma requires no skeletal connection at origin and must not represent metastasis from an underlying skeletal osteosarcoma. Correlate with imaging and clinical history."
   ],
   [
    "Heterologous osteoblastic differentiation in another tumor",
    "Exclude osteoblastic differentiation as a heterologous component of another neoplasm; this exclusion is part of the essential diagnostic criteria."
   ],
   [
    "Well-differentiated extraskeletal osteosarcoma vs parosteal/low-grade central osteosarcoma",
    "Rare extraskeletal examples may resemble these low-grade skeletal osteosarcomas, with abundant trabecular bone and minimally atypical spindle cells. Establish the extraosseous origin and absence of skeletal attachment; MDM2 expression is not by itself decisive."
   ]
  ],
  "pitfalls": [
   "Do not diagnose extraskeletal osteosarcoma merely because a soft-tissue tumor contains calcification or bone; malignant cells must be intimately associated with neoplastic osteoid/bone.",
   "Do not mistake fibrillary collagen (pseudo-osteoid) for true osteoid.",
   "There is no minimum quantity of neoplastic bone required, but its authenticity and association with malignant cells are essential.",
   "Do not overlook the requirement to exclude a skeletal primary, metastasis, or secondary extension from bone.",
   "SATB2 is supportive for osteoblastic differentiation but is not specific and cannot replace morphologic assessment.",
   "Remember the reverse central-to-peripheral distribution relative to myositis ossificans described in some cases.",
   "Do not use rare MDM2 expression/amplification as a general defining feature of extraskeletal osteosarcoma."
  ],
  "prognosis": [
   "In non-metastatic patients undergoing complete resection, reported 5-year overall survival is approximately 37–66%; reported 5-year disease-free survival is approximately 43–82%.",
   "Adverse or significant prognostic variables identified in multivariable analyses include older age, larger tumor size, positive surgical margins, axial site, metastasis, and chemotherapy status.",
   "Simultaneous TP53 and RB1 copy-number losses or CDKN2A loss have been associated with worse overall survival and/or local recurrence in reported studies.",
   "UICC/AJCC TNM staging can be applied."
  ],
  "supplement": [
   "Malignant osteoid produced by cytologically malignant cells is required; reactive bone in a pleomorphic sarcoma is not enough (Goldblum)"
  ],
  "figs": [
   "eos"
  ]
 },
 {
  "id": "intramuscular-myxoma",
  "cat": "uncertain",
  "name": "Intramuscular myxoma",
  "group": "Benign myxoid neoplasms",
  "behavior": "Benign; cellular subtype may recur locally but is not destructive",
  "site": "Large muscles of the thigh, shoulder, buttock, and upper arm; may be multiple with fibrous dysplasia (Mazabraud syndrome).",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: intramuscular, hypocellular myxoid tumor composed of bland spindle cells.",
   "Desirable: GNAS activating variant in selected diagnostically challenging cases."
  ],
  "histology": [
   "Uniform spindle-to-stellate cells with small oval nuclei, inconspicuous nucleoli, and indistinct pale eosinophilic cytoplasm in abundant myxoid matrix.",
   "Hypovascular; sparse capillary-sized vessels. Cystic change and stromal vacuolation may occur. Necrosis and mitotic figures should be absent.",
   "Peripheral infiltration between and around individual skeletal muscle fibers is common despite a deceptively circumscribed gross appearance.",
   "Cellular myxoma contains hypercellular areas (10–90%) with increased cells and more conspicuous vessels, occasionally thick-walled or in collagenous stroma; mitoses remain very rare and pleomorphism/necrosis are absent."
  ],
  "ihc": [
   "CD34 is commonly positive; SMA is rarely positive.",
   "Desmin, S100, and MUC4 are negative. Scattered CD163-positive muciphages may be present."
  ],
  "molecular": [
   "Activating GNAS variants in exons 8 or 9 occur in >90% of sporadic intramuscular/cellular myxomas and in Mazabraud-associated cases.",
   "GNAS activation leads to downstream FOS (c-FOS) activation. Copy-number variants are absent in cellular myxoma.",
   "GNAS testing can help distinguish cellular myxoma from low-grade myxofibrosarcoma on limited material."
  ],
  "differential": [
   [
    "Low-grade myxofibrosarcoma",
    "Atypia, nuclear hyperchromasia, and infiltrative curvilinear vessels favor myxofibrosarcoma; these are not features of cellular myxoma. GNAS variant supports myxoma but must be interpreted with morphology."
   ],
   [
    "Myxoid liposarcoma",
    "Search for lipoblasts and characteristic delicate branching vasculature; use DDIT3 fusion testing when morphology/site warrant. The supplied excerpt does not detail this differential."
   ],
   [
    "Juxta-articular myxoma",
    "Periarticular location, cyst-like spaces, and fibrin/hemosiderin-related reactive change favor juxta-articular myxoma."
   ]
  ],
  "pitfalls": [
   "Cellularity alone does not establish malignancy: cellular myxoma may be substantially hypercellular.",
   "Nuclear atypia/hyperchromasia, necrosis, or appreciable mitotic activity should prompt reconsideration of the diagnosis.",
   "Do not mistake peripheral entrapment of skeletal muscle fibers for sarcomatous invasion."
  ],
  "prognosis": [
   "Classic intramuscular myxoma usually does not recur. Cellular lesions have a small risk of local, non-destructive recurrence.",
   "Malignant transformation is not described."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "juxta-articular-myxoma",
  "cat": "uncertain",
  "name": "Juxta-articular myxoma",
  "group": "Benign myxoid neoplasms",
  "behavior": "Benign but locally recurrent (up to approximately one third)",
  "site": "Periarticular soft tissue, most often around the knee (>85%); also hip, shoulder, elbow, and ankle.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: bland, paucicellular myxoid tumor arising in soft tissue around a large joint."
  ],
  "histology": [
   "Poorly circumscribed and infiltrative into periarticular soft tissue; bland spindle cells with uniform ovoid nuclei and inconspicuous nucleoli in myxoid matrix.",
   "Few vessels; cellularity may increase, but mitoses remain scarce.",
   "Cyst-like spaces lined by delicate fibrin or thicker collagen are common. Hemorrhage, chronic inflammation, hemosiderin, and fibrin may reflect trauma and can also occur in recurrent lesions."
  ],
  "ihc": [
   "IHC is generally not diagnostic. Lesional cells may express CD34 and/or SMA; S100 is negative.",
   "Intratumoral muciphages may be CD163-positive."
  ],
  "molecular": [
   "Molecular testing is not clinically relevant according to the supplied WHO excerpt."
  ],
  "differential": [
   [
    "Intramuscular myxoma",
    "Both are bland and myxoid. Periarticular location, cyst-like spaces, fibrin lining, and hemorrhagic/hemosiderin reactive change favor juxta-articular myxoma."
   ],
   [
    "Ganglion or synovial cyst",
    "A cystic lesion without a true bland spindle-cell myxoid neoplasm favors a cyst; correlate with joint relationship and histology."
   ],
   [
    "Low-grade myxofibrosarcoma",
    "Significant nuclear atypia/hyperchromasia and malignant vascular architecture are not expected in juxta-articular myxoma."
   ]
  ],
  "pitfalls": [
   "Do not interpret infiltrative growth as evidence of malignancy; local infiltration is characteristic.",
   "Recurrence may occur more than once, but malignant transformation does not occur."
  ],
  "prognosis": [
   "Local recurrence occurs in up to one third of patients; incomplete excision and difficulty defining the border are practical concerns.",
   "No malignant transformation is reported."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "ogt-rearranged-mesenchymal-neoplasm",
  "cat": "uncertain",
  "name": "OGT-rearranged mesenchymal neoplasm",
  "group": "Molecularly defined / emerging entities",
  "behavior": "Benign; limited follow-up",
  "site": "Predominantly acral; occasional more proximal extremity or limb-girdle lesions.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: cords/nests of epithelioid cells in hyalinized or fibromyxoid stroma AND an OGT gene rearrangement.",
   "Molecular confirmation is required; morphology and CD34 alone are insufficient."
  ],
  "histology": [
   "Well-circumscribed, often lobulated tumor with alternating moderately cellular and hypocellular zones; two-tone appearance from myxoid cellular areas and hyalinized/fibromyxoid hypocellular areas.",
   "Predominantly epithelioid/plump ovoid cells with a minor spindle-cell component, arranged in cords, nests, reticular structures, or perivascular concentric whorls.",
   "Uniform nuclei, delicate chromatin, inconspicuous nucleoli, very low mitotic activity, and no necrosis. Some OGT::FOXO1/FOXO3 tumors have vacuolated or signet-ring-like cells."
  ],
  "ihc": [
   "CD34 is focal to diffuse in all reported cases; EMA is focal in some.",
   "A minority show keratin (AE1/AE3) and/or ERG. SMARCB1/INI1 is retained; broad endothelial, myoepithelial, nerve-sheath, myogenic, and perineurial markers are generally negative."
  ],
  "molecular": [
   "OGT fusions are defining; reported partners include FOXO1, FOXO3, FOXO4, and CITED1.",
   "OGT::FOXO4 and OGT::CITED1 may arise through intrachromosomal rearrangements and can be missed by dual-color break-apart FISH. Use an assay capable of detecting the relevant fusion."
  ],
  "differential": [
   [
    "Myoepithelioma",
    "Myoepithelial tumors show a broader myoepithelial immunophenotype (keratin/EMA with S100, SOX10, or GFAP); OGT-rearranged tumors are typically negative for these lineage markers."
   ],
   [
    "Perineurioma",
    "Perineurial markers (EMA, claudin-1, GLUT1) support perineurioma; OGT-rearranged tumors are not typically perineurial."
   ],
   [
    "Other acral epithelioid mesenchymal tumors",
    "The characteristic hyalinized/fibromyxoid stroma is suggestive but not definitive; demonstrate OGT fusion for confirmation."
   ]
  ],
  "pitfalls": [
   "A negative break-apart FISH result does not exclude OGT rearrangement when an intrachromosomal fusion is suspected.",
   "CD34 positivity is not specific; do not diagnose this entity without molecular confirmation."
  ],
  "prognosis": [
   "No recurrence or metastasis has been reported after excision to date, but follow-up is limited."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "deep-angiomyxoma",
  "cat": "uncertain",
  "name": "Deep angiomyxoma",
  "group": "Benign / locally recurrent myxoid neoplasms",
  "behavior": "Locally infiltrative; recurrence possible; no metastatic behavior expected",
  "site": "Deep pelviperineal soft tissue, especially vulvovaginal, inguinoscrotal, and perianal regions.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: poorly demarcated, highly infiltrative, uniformly hypocellular spindle-cell lesion with abundant myxoid matrix and evenly distributed medium-to-thick-walled vessels."
  ],
  "histology": [
   "Uniformly hypocellular tumor with copious myxoid/fibromyxoid matrix and medium-to-large vessels distributed throughout.",
   "Spindle or stellate cells with delicate processes; collagen fibrils and smooth-muscle (myoid) bundles may lie near vessels.",
   "Highly infiltrative growth with imperceptible blending into adjacent tissue; margins can be difficult to assess. Focal hypercellularity, collagenous areas, or neurofibroma-like morphology may occur."
  ],
  "ihc": [
   "Desmin is usually diffusely positive. CD34 is positive in a minority; SMA is generally limited to myoid bundles.",
   "ER and PR are typically positive in tumors in women and may also be positive in men (more often PR). HMGA2 is sensitive but not specific."
  ],
  "molecular": [
   "Chromosome 12q13–q15 aberrations and HMGA2 rearrangement/upregulation are characteristic in a subset.",
   "HMGA2 may be rearranged or aberrantly expressed through other regulatory mechanisms; HMGA2 expression is not specific and is seen in several other mesenchymal tumors.",
   "Molecular testing is not considered clinically relevant for routine diagnosis in the supplied WHO text."
  ],
  "differential": [
   [
    "Angiomyofibroblastoma",
    "Usually more circumscribed and superficial, with alternating cellularity and perivascular clustering; deep angiomyxoma is deeply infiltrative and uniformly hypocellular with vessels throughout."
   ],
   [
    "Cellular angiofibroma",
    "Typically circumscribed and collagenous with conspicuous hyalinized vessels; deep angiomyxoma is extensively myxoid and infiltrative."
   ],
   [
    "Myxoid liposarcoma",
    "Adipocytic differentiation and characteristic lipoblasts/vascular pattern favor liposarcoma; deep angiomyxoma shows bland uniform spindle cells and characteristic thick-walled vessels."
   ],
   [
    "Other pelvic myxoid neoplasms",
    "Integrate depth, infiltrative pattern, vascular caliber/distribution, desmin and hormone-receptor profile; HMGA2 alone is not specific."
   ]
  ],
  "pitfalls": [
   "The term “aggressive” is increasingly avoided; depth and infiltrative local behavior are the defining clinical issues.",
   "HMGA2 positivity supports but does not establish the diagnosis.",
   "Margins may be difficult to assess because tumor blends with normal tissue."
  ],
  "prognosis": [
   "Reported local recurrence ranges widely (approximately 9–50%), likely partly reflecting margin-assessment uncertainty; multiple recurrences are uncommon.",
   "Hormone-receptor-positive recurrent tumors have been treated with surgery and GnRH analogues."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "acral-fibrochondromyxoid-tumor",
  "cat": "uncertain",
  "name": "Acral fibrochondromyxoid tumor",
  "group": "Benign / locally recurrent myxoid neoplasms",
  "behavior": "Indolent; local recurrence if incompletely excised",
  "site": "Exclusively acral, about twice as common in hands (especially fingers) as feet.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: acral multinodular tumor with fibrovascular septa and bland spindle/round cells in fibrous, myxoid, or chondroid matrix.",
   "Desirable: CD34 and ERG expression; THBS1::ADGRF5 fusion or THBS1 rearrangement in selected cases."
  ],
  "histology": [
   "Multinodular lesion partitioned by fibrous bands containing numerous small vessels.",
   "Spindle or round cells in abundant myxoid, chondroid, or fibrous matrix; cells form poorly defined groups, small clusters, or rows, sometimes in lacunar spaces.",
   "Scant eosinophilic cytoplasm; small round, ovoid, or reniform nuclei, occasionally with longitudinal grooves; pleomorphism and mitoses are usually absent.",
   "Rare cystic change, calcification, or ischemic necrosis may occur."
  ],
  "ihc": [
   "CD34 and ERG are positive in approximately 94% and 97%, respectively."
  ],
  "molecular": [
   "THBS1::ADGRF5 fusion was identified in 27/29 cases in the cited series.",
   "Fusion/rearrangement supports the diagnosis but is generally not required in a morphologically typical lesion."
  ],
  "differential": [
   [
    "Chondromyxoid fibroma / soft-tissue chondroma",
    "Acral location, multinodular fibrovascular septa, bland cells, and THBS1::ADGRF5 support AFCMT; correlate with whether the lesion is soft tissue-based and the characteristic architecture."
   ],
   [
    "Low-grade chondrosarcoma",
    "Atypia, permeative growth, and destructive bone-centered disease should prompt consideration of chondrosarcoma; mild cortical scalloping can occur with AFCMT."
   ],
   [
    "Other acral myxoid tumors",
    "CD34/ERG coexpression and fusion testing can support AFCMT, but neither marker alone is specific."
   ]
  ],
  "pitfalls": [
   "Mild cortical scalloping or saucerization does not by itself imply a primary bone malignancy.",
   "Rare ischemic necrosis should not be overcalled as malignant necrosis in the absence of other malignant features."
  ],
  "prognosis": [
   "Local recurrence is approximately 18%, particularly after incomplete excision. No malignant transformation or distant metastasis has been reported."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "angiomatoid-fibrous-histiocytoma-afh",
  "cat": "uncertain",
  "name": "Angiomatoid fibrous histiocytoma (AFH)",
  "group": "Intermediate / rarely metastasizing",
  "behavior": "Intermediate; rarely metastasizing",
  "site": "Usually subcutis/deep dermis of extremities; also trunk, head and neck, often near lymph-node basins.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: nodules of epithelioid-to-ovoid cells in syncytial-like sheets with peripheral lymphoplasmacytic rims/infiltrates, often with germinal centers.",
   "Desirable: blood-filled pseudovascular spaces, fibrous pseudocapsule/hemosiderin, and EWSR1 or FUS rearrangement in selected cases."
  ],
  "histology": [
   "Usually circumscribed and lobulated, with spindle, epithelioid, or histiocytoid cells in sheets/fascicles/nodules.",
   "Blood-filled pseudovascular spaces are not lined by endothelium; thick fibrous pseudocapsule with hemosiderin and peripheral lymphoplasmacytic cuff with germinal centers are characteristic.",
   "About one third lack pseudovascular spaces and may be solid, mimicking a lymph node. A rare small-round-cell variant may mimic undifferentiated round-cell sarcoma.",
   "Mitotic activity is usually low; atypical mitoses, focal necrosis, pleomorphic cells, or multinucleated giant cells can occur and do not reliably predict aggressive behavior."
  ],
  "ihc": [
   "Desmin and SOX9 are commonly focal or diffuse; membranous CD99 is common.",
   "Tumor cells are consistently negative for MYOD1, myogenin, keratins, S100, and CD34. ALK, EMA, pan-TRK, TLE1, synaptophysin, and CD68 may be variable."
  ],
  "molecular": [
   ">90% harbor EWSR1::CREB1; rare cases show EWSR1::ATF1, FUS::ATF1, or EWSR1::CREM.",
   "EWSR1::CREB1/ATF1 also occurs in clear cell sarcoma and other FET-CREB tumors; fusion detection must be interpreted with morphology and immunophenotype.",
   "AFH lacks the downstream MITF pathway activation characteristic of clear cell sarcoma."
  ],
  "differential": [
   [
    "Clear cell sarcoma",
    "Both may harbor EWSR1::ATF1/CREB1. Clear cell sarcoma shows melanocytic differentiation (S100/SOX10/Melan-A/HMB45); AFH typically lacks these markers and has lymphoplasmacytic cuff/pseudocapsule."
   ],
   [
    "Lymph node / nodal metastasis",
    "AFH can mimic a lymph node, especially when solid; look for characteristic peripheral lymphoplasmacytic cuff, fibrous pseudocapsule, hemosiderin, and molecular findings."
   ],
   [
    "Ewing / other round-cell sarcoma",
    "Small-round-cell AFH may mimic sarcoma; integrate desmin/SOX9, negative myogenic markers, architecture, and FET-CREB fusion."
   ],
   [
    "FET-CREB family epithelioid mesenchymal tumor",
    "Fusion overlap exists. FET-CREB tumors are often keratin-positive and may be cavity-based; AFH is usually desmin/SOX9-positive and keratin-negative."
   ]
  ],
  "pitfalls": [
   "“Angiomatoid malignant fibrous histiocytoma” is not recommended terminology.",
   "Pseudovascular spaces are absent in a substantial minority; their absence does not exclude AFH.",
   "Atypia or mitotic activity alone does not establish aggressive behavior."
  ],
  "prognosis": [
   "Local recurrence is approximately 10–15%; incomplete excision is associated with recurrence.",
   "Metastases occur in approximately 1–5%, mainly locoregional lymph nodes; distant metastasis and disease-related death are rare."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "ossifying-fibromyxoid-tumor-ofmt",
  "cat": "uncertain",
  "name": "Ossifying fibromyxoid tumor (OFMT)",
  "group": "Intermediate / variable behavior",
  "behavior": "Variable; malignant examples defined by high cellularity, atypia, and mitotic activity",
  "site": "Usually subcutaneous on extremities; less often trunk or head and neck.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: ovoid/epithelioid cells in cords or sheets within collagenous or myxoid matrix, often with peripheral bone; variable S100 and often focal desmin.",
   "Malignant OFMT: high cellularity, high nuclear atypia, and >1 mitosis/6 mm² (>2 mitoses/50 HPF).",
   "Desirable: PHF1 rearrangement or other characteristic fusion in selected cases."
  ],
  "histology": [
   "Often encapsulated or well circumscribed and lobulated; peripheral shell of bone is present in about half but is not required.",
   "Uniform ovoid/epithelioid cells arranged in cords or diffuse sheets in collagenous or myxoid matrix.",
   "Most have <1 mitosis/6 mm² (<2/50 HPF). Approximately 10% have increased mitotic activity; malignant examples may show osteosarcoma-like bone elements."
  ],
  "ihc": [
   "S100 is variable; desmin and keratin are focal in a minority.",
   "CD34, EMA, SMA, and SOX10 are negative in the WHO-described profile."
  ],
  "molecular": [
   "Approximately 80% harbor a fusion involving PHF1; common examples are EP400::PHF1 (up to 40%) and PHF1::TFE3 (about 10%).",
   "PHF1 fusions alter chromatin accessibility and are useful in unusual cases; absence does not exclude OFMT."
  ],
  "differential": [
   [
    "Chondromyxoid fibroma / chondroid lesion",
    "OFMT has ovoid/epithelioid cells in cords/sheets and often a peripheral bone shell; well-formed cartilage is not the defining feature."
   ],
   [
    "Soft-tissue chondroma",
    "Chondroma shows mature hyaline cartilage; OFMT has a fibromyxoid/collagenous matrix with cords/sheets of ovoid cells."
   ],
   [
    "Extraskeletal osteosarcoma",
    "Malignant osteoid with sarcomatous cells favors osteosarcoma; OFMT may contain bone, including osteosarcoma-like elements in malignant examples, so evaluate the overall architecture and criteria."
   ],
   [
    "Myoepithelial tumor",
    "Myoepithelial tumors typically express keratin/EMA with S100/SOX10/GFAP; OFMT has a different phenotype and may show PHF1 fusion."
   ]
  ],
  "pitfalls": [
   "Peripheral bone is not obligatory; its absence does not exclude OFMT.",
   "Metastases have been reported even in tumors with lower mitotic activity; no single threshold guarantees benign behavior.",
   "Delayed metastases may occur up to 20 years after primary excision."
  ],
  "prognosis": [
   "Tumors with >1 mitosis/6 mm² recur more often and may metastasize, but metastasis can occur below this threshold.",
   "Lung and soft tissue are common metastatic sites; long-term follow-up is warranted."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "myoepithelioma-myoepithelial-carcinoma-and-mixed",
  "cat": "uncertain",
  "name": "Myoepithelioma, myoepithelial carcinoma, and mixed tumor",
  "group": "Myoepithelial / lineage-defined",
  "behavior": "Myoepithelioma and mixed tumor usually benign; carcinoma malignant",
  "site": "Soft tissue and subcutis, often extremities; also trunk and head/neck.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: trabecular, reticular, nested, and/or solid growth of spindle or epithelioid cells, often in myxoid or hyalinized stroma; keratin/EMA plus S100, SOX10, or GFAP expression.",
   "Mixed tumor additionally shows ductal differentiation.",
   "Myoepithelial carcinoma shows increased cytologic atypia and mitotic activity."
  ],
  "histology": [
   "Broad morphologic spectrum: spindle, epithelioid, plasmacytoid, or clear cells in cords, nests, reticular/trabecular arrays, or solid sheets.",
   "Myxoid, chondromyxoid, or hyalinized stroma is common; mixed tumors contain ductal structures.",
   "Carcinoma is supported by infiltrative growth, increased cytologic atypia, and mitotic activity; no single morphologic pattern alone defines malignancy."
  ],
  "ihc": [
   "Myoepithelial phenotype requires epithelial marker expression (keratin and/or EMA) together with one or more myoepithelial markers: S100, SOX10, or GFAP.",
   "Marker expression is variable and no single marker is sufficient; correlate with morphology."
  ],
  "molecular": [
   "EWSR1 rearrangements occur in a subset, with multiple fusion partners; FUS rearrangements also occur.",
   "EWSR1::POU5F1 and other fusions are reported; molecular findings support classification but are not independently specific for malignancy."
  ],
  "differential": [
   [
    "AFH",
    "AFH may show syncytial nodules, pseudovascular spaces, peripheral lymphoplasmacytic cuff, and EWSR1::CREB1/ATF1; myoepithelial tumors show keratin/EMA plus S100/SOX10/GFAP."
   ],
   [
    "Extraskeletal myxoid chondrosarcoma",
    "EMC is usually keratin-negative and defined by NR4A3 rearrangement; myoepithelial tumors have a true myoepithelial phenotype."
   ],
   [
    "Myoepithelial carcinoma vs benign myoepithelioma",
    "Assess infiltrative growth, atypia, and mitotic activity; molecular alteration alone does not establish carcinoma."
   ],
   [
    "Parachordoma",
    "Not recommended terminology; use the current myoepithelial tumor classification and demonstrate the appropriate phenotype."
   ]
  ],
  "pitfalls": [
   "Do not use “parachordoma” as a preferred diagnosis.",
   "A myxoid matrix or S100 positivity alone is not enough; require the combined epithelial and myoepithelial phenotype.",
   "Molecular fusions overlap with other entities; use clinicopathologic correlation."
  ],
  "prognosis": [
   "Behavior depends on subtype and malignant features; myoepithelial carcinoma has meaningful risk of local recurrence and metastasis."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "pleomorphic-hyalinizing-angiectatic-tumor-phat",
  "cat": "uncertain",
  "name": "Pleomorphic hyalinizing angiectatic tumor (PHAT)",
  "group": "Intermediate / locally recurrent",
  "behavior": "Locally recurrent; metastatic behavior is not established",
  "site": "Usually subcutaneous soft tissue of distal extremities, especially lower limb.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: clusters of ectatic, hyalinized vessels surrounded by pleomorphic hemosiderin-laden cells with nuclear pseudoinclusions; very low or absent mitotic activity.",
   "A peripheral component of hemosiderotic fibrolipomatous tumor (HFLT) is often present."
  ],
  "histology": [
   "Distinctive ectatic, thin-walled vessels with conspicuous perivascular hyalinization.",
   "Perivascular pleomorphic spindle/epithelioid cells with abundant hemosiderin and characteristic intranuclear pseudoinclusions; mitoses are very low or absent.",
   "Often associated with peripheral HFLT-like fatty tissue; infiltrative margins may be present."
  ],
  "ihc": [
   "No single immunophenotype is defining; hemosiderin-laden macrophages and lesional spindle cells must be distinguished. CD34 may label spindle cells in the HFLT/PHAT spectrum."
  ],
  "molecular": [
   "PHAT and HFLT are linked by recurrent TGFBR3::MGEA5 fusion or related rearrangements involving TGFBR3 and/or MGEA5 in a subset.",
   "Molecular findings support the HFLT-PHAT spectrum but do not replace characteristic morphology."
  ],
  "differential": [
   [
    "HFLT",
    "HFLT is predominantly adipocytic with bland hemosiderin-laden spindle cells; PHAT shows ectatic hyalinized vessels and more conspicuous pleomorphic perivascular cells."
   ],
   [
    "Myxofibrosarcoma",
    "Myxofibrosarcoma shows atypical spindle cells and curvilinear vessels in myxoid stroma, often with mitotic activity; PHAT has hyalinized ectatic vessels, hemosiderin, and pseudoinclusions."
   ],
   [
    "Angiosarcoma",
    "PHAT vessels are ectatic but not lined by malignant endothelial cells; endothelial markers should be interpreted with architecture."
   ],
   [
    "Ancient schwannoma",
    "Can show degenerative atypia and hemosiderin, but lacks the characteristic ectatic hyalinized vessels and HFLT association."
   ]
  ],
  "pitfalls": [
   "Marked pleomorphism can be striking despite very low mitotic activity; do not equate atypia alone with high-grade sarcoma.",
   "Recognize an associated HFLT component and sample the lesion adequately."
  ],
  "prognosis": [
   "Local recurrence can occur, particularly after incomplete excision; metastasis is not a defining feature."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "hemosiderotic-fibrolipomatous-tumor-hflt",
  "cat": "uncertain",
  "name": "Hemosiderotic fibrolipomatous tumor (HFLT)",
  "group": "Intermediate / locally recurrent",
  "behavior": "Locally recurrent; rare progression/association with sarcoma in the spectrum",
  "site": "Acral/distal extremity, especially foot and ankle.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: mature adipose tissue admixed with bland hemosiderin-laden spindle cells and macrophages in an acral lesion."
  ],
  "histology": [
   "Mature adipose tissue with infiltrating bland spindle cells, often in fibrous septa and between fat lobules.",
   "Abundant hemosiderin-laden macrophages and spindle cells; chronic inflammatory cells may be present.",
   "May coexist with or transition to PHAT, which has ectatic hyalinized vessels and pleomorphic perivascular cells."
  ],
  "ihc": [
   "Spindle cells are often CD34-positive; macrophages are highlighted by histiocytic markers. No single IHC marker is diagnostic."
  ],
  "molecular": [
   "TGFBR3::MGEA5 fusion/rearrangements are reported in HFLT and PHAT, supporting a biologic spectrum.",
   "Some tumors in this spectrum may acquire additional alterations; molecular testing is supportive rather than required in classic cases."
  ],
  "differential": [
   [
    "Ordinary lipoma",
    "HFLT has infiltrative growth, hemosiderin-laden spindle cells/macrophages, and acral predilection; ordinary lipoma lacks this component."
   ],
   [
    "Atypical lipomatous tumor",
    "ALT shows atypical hyperchromatic stromal cells and MDM2 amplification; HFLT spindle cells are typically bland and hemosiderin-rich."
   ],
   [
    "PHAT",
    "Look for ectatic hyalinized vessels and pleomorphic hemosiderin-laden perivascular cells to diagnose PHAT rather than HFLT."
   ],
   [
    "Myxoinflammatory fibroblastic sarcoma",
    "Acral site overlaps; MIFS has myxoid/inflammatory background and bizarre virocyte-like cells, whereas HFLT is adipocytic and hemosiderin-rich."
   ]
  ],
  "pitfalls": [
   "Acral location and hemosiderin are clues, not sufficient criteria without the characteristic adipocytic/spindle-cell composition.",
   "Sample for a PHAT component or a more cellular atypical area."
  ],
  "prognosis": [
   "Local recurrence is possible; careful excision and long-term clinical follow-up are appropriate."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "phosphaturic-mesenchymal-tumor-pmt",
  "cat": "uncertain",
  "name": "Phosphaturic mesenchymal tumor (PMT)",
  "group": "Molecularly / clinically defined mesenchymal tumors",
  "behavior": "Usually benign; rare malignant examples",
  "site": "Any soft tissue or bone site; often small and difficult to localize.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: bland spindle-cell tumor with matrix deposition, grungy calcification and/or rich vascular network, plus clinical hypophosphatemia and/or osteomalacia.",
   "Desirable: FGF23 overproduction in serum or tumor (in the absence of tumor-induced osteomalacia, TIO).",
   "Malignant examples show frankly sarcomatous morphology."
  ],
  "histology": [
   "Bland spindle or stellate cells in variable myxoid/chondromyxoid or basophilic matrix, with characteristic “grungy” calcification.",
   "Prominent branching vascular network; osteoclast-like giant cells and mature adipose tissue may be present.",
   "Malignant tumors show overt sarcomatous cytology and growth rather than merely increased cellularity."
  ],
  "ihc": [
   "FGF23 expression may be demonstrated in tumor, but sensitivity can be limited; use in context with clinical biochemistry.",
   "SSTR2A and other markers may be expressed but are not independently diagnostic."
  ],
  "molecular": [
   "Most PMTs harbor FN1::FGFR1 fusion; a smaller subset has FN1::FGF1 fusion.",
   "FGF23 overproduction causes renal phosphate wasting, hypophosphatemia, and osteomalacia. Molecular confirmation is useful in difficult cases."
  ],
  "differential": [
   [
    "Osteosarcoma / chondrosarcoma",
    "PMT is generally bland with grungy calcified matrix and clinical TIO; malignant bone-forming/cartilage-forming tumors show overt malignant cytology and destructive growth."
   ],
   [
    "Myositis ossificans / reactive fibro-osseous lesion",
    "Zonal maturation and clinical/radiologic evolution support reactive lesion; PMT has a spindle-cell neoplasm with characteristic matrix/vascularity and FGF23-related syndrome."
   ],
   [
    "Other calcifying mesenchymal tumors",
    "The combination of grungy calcification, rich vessels, biochemical hypophosphatemia, and FN1-related fusion is most useful."
   ]
  ],
  "pitfalls": [
   "Do not diagnose PMT from calcification alone; correlate with serum phosphate and evidence of tumor-induced osteomalacia.",
   "FGF23 may be difficult to demonstrate by IHC; biochemical and molecular correlation is valuable.",
   "The clinical syndrome may be absent in an incidental lesion; the WHO essential criteria emphasize clinical evidence."
  ],
  "prognosis": [
   "Complete excision usually resolves the biochemical syndrome. Recurrence or metastasis may occur, particularly in malignant examples."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "gli1-altered-mesenchymal-tumor",
  "cat": "uncertain",
  "name": "GLI1-altered mesenchymal tumor",
  "group": "Molecularly defined / emerging entities",
  "behavior": "Variable; local recurrence and metastasis reported in a subset",
  "site": "Soft tissue, often deep extremity or trunk; may occur in children and adults.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: lobular architecture, spindle-cell or nested epithelioid growth, prominent admixed branching capillaries, and GLI1 rearrangement, amplification, or protein overexpression."
  ],
  "histology": [
   "Lobulated tumor with spindle-cell fascicles or nested epithelioid cells and conspicuous branching capillary vessels.",
   "Cytology ranges from bland to atypical; some tumors show increased cellularity or epithelioid morphology.",
   "The entity includes GLI1-rearranged and GLI1-amplified lesions; morphology alone may overlap with other perivascular/epithelioid tumors."
  ],
  "ihc": [
   "GLI1 nuclear immunoreactivity may be present and is supportive, but protein overexpression is not equivalent to a specific fusion.",
   "CD34 and S100 may be coexpressed in some kinase-altered/GLI1-spectrum tumors; interpret as a panel."
  ],
  "molecular": [
   "GLI1 rearrangements commonly involve partners such as ACTB or MALAT1; GLI1 amplification is another mechanism.",
   "Molecular confirmation by RNA-based fusion assay, FISH, or copy-number analysis is useful when morphology/IHC suggests the entity."
  ],
  "differential": [
   [
    "PEComa",
    "PEComa typically coexpresses melanocytic and smooth-muscle markers and has perivascular growth; GLI1-altered tumors may show GLI1 alteration without the full PEComa phenotype."
   ],
   [
    "GIST",
    "GIST is usually KIT/DOG1-positive and has a GI mural origin; GLI1-altered tumors require molecular classification."
   ],
   [
    "Solitary fibrous tumor",
    "SFT shows nuclear STAT6/NAB2::STAT6; branching vessels alone are not specific."
   ],
   [
    "Other kinase-altered spindle-cell neoplasms",
    "Use a broad fusion panel when morphology and CD34/S100 coexpression raise a kinase-driven differential."
   ]
  ],
  "pitfalls": [
   "GLI1 protein expression alone is not fully specific; integrate morphology, site, and molecular results.",
   "Do not assume all GLI1-altered tumors have identical behavior; the category is heterogeneous."
  ],
  "prognosis": [
   "Behavior is variable; local recurrence and metastasis have been reported. Long-term follow-up is appropriate."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "superficial-fet-ets-family-neurocristic-tumor",
  "cat": "uncertain",
  "name": "Superficial FET-ETS family neurocristic tumor",
  "group": "Molecularly defined / emerging entities",
  "behavior": "Usually indolent but recurrence/metastasis may occur",
  "site": "Cutaneous or subcutaneous, often superficial extremity or trunk.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: cutaneous/subcutaneous lesion of bland small round-to-ovoid cells in nests, cords, and trabeculae; no significant atypia or necrosis; strong diffuse SOX10, S100, and CD99.",
   "Desirable: FET::ETS-family fusion."
  ],
  "histology": [
   "Superficial dermal/subcutaneous, well-circumscribed or multinodular tumor with nests, cords, and trabeculae of uniform small round/ovoid cells.",
   "Cells are bland with scant-to-moderate cytoplasm; significant pleomorphism and tumor necrosis are absent in the defining pattern.",
   "Some cases may show myxoid or sclerotic stroma; distinguish from malignant clear cell sarcoma and other neurocristic tumors."
  ],
  "ihc": [
   "Strong diffuse S100 and SOX10 with CD99 expression are characteristic.",
   "Melanocytic marker expression may overlap with related neurocristic lesions; use the complete profile and fusion context."
  ],
  "molecular": [
   "FET-ETS family fusions are characteristic; molecular testing supports classification and helps separate from other neural crest-derived tumors."
  ],
  "differential": [
   [
    "Clear cell sarcoma",
    "CCS is typically deep, infiltrative, and cytologically more conspicuous with prominent nucleoli; shares melanocytic markers but has EWSR1::ATF1/CREB1 rather than the defining FET-ETS family fusion."
   ],
   [
    "Melanoma",
    "Clinical skin primary, junctional component, and broader melanoma phenotype may favor melanoma; molecular and clinicopathologic correlation is essential."
   ],
   [
    "Malignant gastrointestinal neuroectodermal tumor",
    "MGNET is deep GI/mesenteric and usually lacks melanocytic differentiation; superficial site and FET-ETS phenotype favor this superficial tumor."
   ],
   [
    "Schwannoma",
    "Schwannoma has characteristic Antoni A/B and/or Verocay architecture and lacks the defining FET-ETS fusion."
   ]
  ],
  "pitfalls": [
   "Do not classify a bland superficial SOX10/S100-positive lesion solely by immunophenotype; the fusion and clinical site are important.",
   "Do not conflate this entity with deep clear cell sarcoma or gastrointestinal neuroectodermal tumor."
  ],
  "prognosis": [
   "The supplied WHO text describes generally indolent behavior, but recurrence/metastasis can occur; follow-up data remain limited."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "kinase-altered-spindle-cell-neoplasm",
  "cat": "uncertain",
  "name": "Kinase-altered spindle cell neoplasm",
  "group": "Molecularly defined / emerging entities",
  "behavior": "Variable; includes locally aggressive and malignant tumors",
  "site": "Soft tissue of extremities and trunk; may be superficial or deep.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: fibrosarcoma-like, MPNST-like, or lipofibromatosis-like morphology; often CD34/S100 coexpression; kinase-pathway fusion or activating alteration (e.g., NTRK1/2/3, RET, RAF1, ALK, FGFR1, EGFR, BRAF)."
  ],
  "histology": [
   "Morphologic spectrum includes infiltrative fascicular spindle-cell tumors resembling fibrosarcoma or MPNST and lipofibromatosis-like lesions.",
   "Some tumors are relatively bland; others show increased cellularity, atypia, and mitotic activity. The morphologic pattern does not reliably identify the driver.",
   "CD34 and S100 coexpression is a useful clue in selected cases but is not universal."
  ],
  "ihc": [
   "CD34 and S100 may be coexpressed; SOX10 may vary depending on differentiation.",
   "Pan-TRK, ALK, and other kinase-related IHC may be useful screening tools, but molecular confirmation is required."
  ],
  "molecular": [
   "Recurrent kinase fusions/alterations involve NTRK1, NTRK2, NTRK3, RET, RAF1, ALK, FGFR1, EGFR, and BRAF.",
   "Use RNA-based NGS/fusion testing where possible; DNA panels may miss some intronic fusion events. Identify the actual driver because it may have therapeutic implications."
  ],
  "differential": [
   [
    "Conventional fibrosarcoma",
    "Morphology may overlap; a kinase fusion identifies a molecularly defined subset and may alter treatment."
   ],
   [
    "MPNST",
    "MPNST may show S100/SOX10 but typically has a different clinical/molecular context; kinase fusion testing is important in atypical spindle tumors."
   ],
   [
    "Lipofibromatosis",
    "A bland infiltrative fibroblastic tumor with adipose entrapment may overlap morphologically; kinase alteration defines a subset."
   ],
   [
    "NTRK-rearranged spindle-cell neoplasm",
    "This is within the broader kinase-altered spectrum; confirm the specific kinase fusion rather than relying on pan-TRK staining."
   ]
  ],
  "pitfalls": [
   "Pan-TRK immunostaining is a screening surrogate, not proof of an NTRK fusion.",
   "Do not treat all morphologically similar spindle tumors as one entity; molecular driver classification is central."
  ],
  "prognosis": [
   "Behavior depends on the specific tumor and molecular driver; targeted therapy may be relevant in advanced disease."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "pseudoendocrine-sarcoma",
  "cat": "uncertain",
  "name": "Pseudoendocrine sarcoma",
  "group": "Molecularly defined / emerging entities",
  "behavior": "Malignant; limited case numbers",
  "site": "Predominantly soft tissue of extremities; often deep-seated.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: nested/trabecular architecture; uniform epithelioid cells with round nuclei and speckled chromatin; nuclear β-catenin in most; keratin and neuroendocrine markers negative.",
   "Desirable: CTNNB1 alteration in selected cases."
  ],
  "histology": [
   "Uniform epithelioid cells in nests and trabeculae, resembling a neuroendocrine neoplasm.",
   "Round nuclei with finely speckled chromatin and relatively uniform cytology; architecture may be organoid.",
   "The name reflects morphologic mimicry, not true neuroendocrine differentiation."
  ],
  "ihc": [
   "Nuclear β-catenin is present in most cases.",
   "Keratins and neuroendocrine markers are negative, helping exclude epithelial and neuroendocrine neoplasms."
  ],
  "molecular": [
   "CTNNB1 alterations are reported and may support diagnosis; molecular testing is desirable in selected cases."
  ],
  "differential": [
   [
    "Neuroendocrine neoplasm",
    "Pseudoendocrine sarcoma is negative for neuroendocrine markers and keratins; nuclear β-catenin supports the diagnosis."
   ],
   [
    "Epithelioid sarcoma",
    "Epithelioid sarcoma often expresses keratin/EMA and loses INI1; pseudoendocrine sarcoma is typically keratin-negative."
   ],
   [
    "Other nested epithelioid sarcomas",
    "Integrate site, nuclear β-catenin, negative neuroendocrine/epithelial markers, and CTNNB1 status."
   ]
  ],
  "pitfalls": [
   "Do not infer neuroendocrine differentiation from nested/trabecular morphology alone.",
   "Nuclear β-catenin is supportive but should be interpreted with the full phenotype."
  ],
  "prognosis": [
   "Malignant potential is recognized; outcome data are limited by rarity."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "nut-rearranged-sarcoma",
  "cat": "uncertain",
  "name": "NUT-rearranged sarcoma",
  "group": "Molecularly defined / emerging entities",
  "behavior": "Malignant",
  "site": "Deep soft tissue; may arise in multiple anatomic regions.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: monomorphic round, epithelioid, and/or spindle cells in sheets, nests, or fascicles with variable collagenous/myxoid stroma, plus a NUT-family gene fusion with a specific partner.",
   "Desirable: nuclear NUT immunoreactivity."
  ],
  "histology": [
   "Pure or mixed population of round, epithelioid, and spindle cells with monomorphic nuclei.",
   "Sheets, nests, or fascicles; variable collagenous or myxoid stroma. Cytologic appearance may be nonspecific."
  ],
  "ihc": [
   "Nuclear NUT staining is a useful surrogate and supports the diagnosis; a negative stain does not replace molecular assessment if suspicion remains."
  ],
  "molecular": [
   "NUTM1 rearrangements occur with different partners; the partner and fusion context matter for classification.",
   "Demonstrate the fusion by RNA sequencing or an appropriate rearrangement assay; molecular confirmation is central."
  ],
  "differential": [
   [
    "Ewing sarcoma / round-cell sarcoma",
    "Round-cell morphology overlaps; NUT immunohistochemistry and fusion testing distinguish NUT-rearranged sarcoma."
   ],
   [
    "Synovial sarcoma",
    "Can be spindle/epithelioid and keratin-positive; SS18::SSX fusion or surrogate IHC supports synovial sarcoma, while NUT fusion supports this entity."
   ],
   [
    "Poorly differentiated carcinoma",
    "NUT-rearranged sarcoma is a mesenchymal tumor; integrate morphology, NUT, keratin, and fusion testing."
   ]
  ],
  "pitfalls": [
   "NUT staining is a surrogate; molecular confirmation is recommended in diagnostically consequential cases.",
   "Do not assume that all NUT-positive tumors are identical without identifying the fusion partner."
  ],
  "prognosis": [
   "Aggressive malignant behavior is reported; prognosis varies with site and disease extent."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "patz1-rearranged-sarcoma",
  "cat": "uncertain",
  "name": "PATZ1-rearranged sarcoma",
  "group": "Molecularly defined / emerging entities",
  "behavior": "Malignant; clinical behavior variable",
  "site": "Soft tissue, including deep extremity and trunk.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: monomorphic round-to-spindle cells in fibromyxoid background with thick fibrous capsule and hyalinized vessels; coexpression of skeletal-muscle and myoepithelial markers; PATZ1 rearrangement."
  ],
  "histology": [
   "Monomorphic round-to-spindle cells in a fibromyxoid stroma, often with thick fibrous capsule and hyalinized vessels.",
   "May show variable cellularity and patterns that overlap with other spindle/round-cell sarcomas."
  ],
  "ihc": [
   "Coexpression of skeletal muscle markers and myoepithelial markers is characteristic; interpret the panel rather than a single marker.",
   "Myogenic markers should be assessed alongside myoepithelial markers to distinguish from conventional rhabdomyosarcoma."
  ],
  "molecular": [
   "PATZ1 rearrangement is defining; fusion partners include EWSR1 and other partners reported in the literature.",
   "Molecular confirmation is essential in the appropriate morphologic/immunophenotypic setting."
  ],
  "differential": [
   [
    "Rhabdomyosarcoma",
    "PATZ1-rearranged sarcoma may express skeletal muscle markers but also shows myoepithelial marker coexpression and PATZ1 rearrangement."
   ],
   [
    "Myoepithelial tumor",
    "Myoepithelial phenotype overlaps; the characteristic morphology and PATZ1 rearrangement establish the distinct entity."
   ],
   [
    "Ewing/round-cell sarcoma",
    "Monomorphic round-cell morphology overlaps; fusion testing is required."
   ]
  ],
  "pitfalls": [
   "Myogenic marker positivity alone is not sufficient for rhabdomyosarcoma.",
   "Do not diagnose based on morphology/IHC alone without considering PATZ1 rearrangement."
  ],
  "prognosis": [
   "Reported outcomes are variable; long-term data are limited."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "synovial-sarcoma",
  "cat": "uncertain",
  "name": "Synovial sarcoma",
  "group": "Established malignant tumors of uncertain differentiation",
  "behavior": "Malignant",
  "site": "Deep soft tissue of extremities, especially near joints; also trunk, head/neck, and visceral sites.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: characteristic monophasic spindle-cell, biphasic epithelial/spindle-cell, or poorly differentiated morphology in the appropriate setting, with SS18::SSX fusion or a highly specific surrogate immunophenotype.",
   "Desirable: demonstration of SS18 rearrangement/fusion or validated SS18::SSX surrogate IHC."
  ],
  "histology": [
   "Monophasic tumors show uniform spindle cells in intersecting fascicles with wiry collagen and branching vessels.",
   "Biphasic tumors contain epithelial glands/nests admixed with spindle-cell component.",
   "Poorly differentiated areas may be round-cell, epithelioid, or highly cellular and can mimic other sarcomas."
  ],
  "ihc": [
   "Keratin and EMA are variable in monophasic tumors and more conspicuous in epithelial areas of biphasic tumors.",
   "TLE1 is sensitive but not specific. SS18::SSX fusion-specific antibody is highly useful when available."
  ],
  "molecular": [
   "Defining t(X;18) rearrangement produces SS18::SSX1, SS18::SSX2, or rarely SS18::SSX4 fusion.",
   "Fusion testing by RNA sequencing, RT-PCR, or SS18 break-apart FISH; fusion-specific IHC can serve as a strong surrogate."
  ],
  "differential": [
   [
    "MPNST",
    "Both can be spindle-cell tumors; synovial sarcoma often expresses keratin/EMA and has SS18::SSX, whereas MPNST has nerve association and may show H3K27me3 loss."
   ],
   [
    "Fibrosarcoma / solitary fibrous tumor",
    "Morphology overlaps; SS18::SSX fusion is decisive. SFT is supported by nuclear STAT6."
   ],
   [
    "Ewing sarcoma",
    "Poorly differentiated synovial sarcoma may be round-cell; keratin/EMA and SS18::SSX distinguish it from Ewing family tumors."
   ],
   [
    "Carcinoma",
    "Biphasic synovial sarcoma can mimic carcinoma; demonstrate spindle-cell component and SS18::SSX fusion."
   ]
  ],
  "pitfalls": [
   "TLE1 is not specific and should not be used alone.",
   "A negative SS18 break-apart FISH result may require RNA-based fusion testing if morphology is compelling.",
   "The historical term “synoviosarcoma” is not recommended."
  ],
  "prognosis": [
   "Risk depends on size, site, grade, and stage; late recurrence and metastasis may occur."
  ],
  "supplement": [
   "Monophasic synovial sarcoma versus MPNST: SS18 break-apart FISH is the confirmatory test (Goldblum)"
  ],
  "figs": [
   "ss-ck7-tle1",
   "ss-fish"
  ]
 },
 {
  "id": "epithelioid-sarcoma",
  "cat": "uncertain",
  "name": "Epithelioid sarcoma",
  "group": "Established malignant tumors of uncertain differentiation",
  "behavior": "Malignant; regional lymph-node metastases are relatively characteristic",
  "site": "Distal type: hands/forearms; proximal type: pelvis, perineum, genital region, and trunk.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: nodular epithelioid/spindle-cell tumor with central necrosis or pseudogranulomatous pattern and loss of SMARCB1/INI1 in most cases.",
   "Confirm with epithelial marker expression and appropriate clinical/anatomic setting."
  ],
  "histology": [
   "Distal type: nodules of epithelioid cells with central necrosis, often creating a pseudogranulomatous appearance.",
   "Proximal type: larger epithelioid/rhabdoid cells, often with more marked atypia; may show myxoid areas and can mimic extrarenal rhabdoid tumor.",
   "Tumor cells may be epithelioid or spindle-shaped; necrosis and infiltrative growth are common."
  ],
  "ihc": [
   "Broad-spectrum keratins and EMA are commonly positive.",
   "Loss of nuclear INI1/SMARCB1 is characteristic in most cases; internal non-neoplastic cells must retain staining.",
   "CD34 may be positive; S100 and endothelial markers are generally not defining."
  ],
  "molecular": [
   "Biallelic SMARCB1 inactivation/deletion is the central molecular event in most cases.",
   "Rare cases may have alternative molecular mechanisms; loss of INI1 is a key surrogate."
  ],
  "differential": [
   [
    "Extrarenal rhabdoid tumor",
    "Both may lose INI1 and express keratin/EMA. Epithelioid sarcoma usually shows nodular/pseudogranulomatous architecture and occurs in characteristic distal/proximal sites; ERT typically affects infants/young children and has diffuse rhabdoid morphology."
   ],
   [
    "Carcinoma",
    "Epithelioid sarcoma expresses keratin/EMA but is a mesenchymal tumor with characteristic morphology and INI1 loss."
   ],
   [
    "Granulomatous inflammation",
    "Central necrosis and epithelioid cells can mimic granuloma; demonstrate neoplastic keratin-positive cells and assess INI1."
   ],
   [
    "MPNST",
    "MPNST usually has nerve association and different phenotype; INI1 loss alone is not specific."
   ]
  ],
  "pitfalls": [
   "INI1 loss is not unique to epithelioid sarcoma; correlate with age, site, morphology, and phenotype.",
   "Rhabdoid cells in proximal epithelioid sarcoma can mimic extrarenal rhabdoid tumor.",
   "The historical distal/proximal subtypes differ morphologically; sample adequately."
  ],
  "prognosis": [
   "Local recurrence and distant metastasis are significant risks; regional lymph-node involvement is relatively common."
  ],
  "supplement": [
   "ERG may be positive and CD31 is negative, so do not interpret ERG alone as a vascular marker (Kilpatrick)",
   "Differential from lecture: granuloma annulare, rheumatoid nodule, metastatic carcinoma, melanoma, epithelioid angiosarcoma, and pseudomyogenic hemangioendothelioma (Kilpatrick)",
   "Use keratin for screening; INI1 loss confirms (Kilpatrick)"
  ],
  "figs": [
   "es-gross",
   "es-nodule",
   "es-types",
   "es-ihc",
   "es-proximal",
   "es-ck"
  ]
 },
 {
  "id": "alveolar-soft-part-sarcoma-asps",
  "cat": "uncertain",
  "name": "Alveolar soft part sarcoma (ASPS)",
  "group": "Established malignant tumors of uncertain differentiation",
  "behavior": "Malignant; often indolent but metastatic",
  "site": "Deep soft tissue of extremities; head and neck in children; also trunk and other sites.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: nested/alveolar growth of eosinophilic polygonal cells with prominent sinusoidal capillaries.",
   "Desirable: nuclear TFE3 expression and/or ASPSCR1::TFE3 fusion."
  ],
  "histology": [
   "Uniform large polygonal cells in nests separated by thin fibrovascular septa; central discohesion creates pseudoalveolar pattern.",
   "Abundant granular eosinophilic cytoplasm, vesicular nuclei, and prominent nucleoli; glycogen may impart clear-cell appearance.",
   "PAS-positive, diastase-resistant crystals are present in approximately 80%, sometimes sparse. Mitotic activity is often low; vascular invasion is common."
  ],
  "ihc": [
   "Nuclear TFE3 (C-terminal antibody) is characteristic; cathepsin K and GPNMB are consistently expressed.",
   "Usually negative for epithelial, neuroendocrine, and melanocytic markers. Desmin may be focal; myogenin and MYOD1 are negative."
  ],
  "molecular": [
   "ASPSCR1::TFE3 fusion is the defining alteration in most cases; detection is useful in selected cases.",
   "TFE3 IHC is a surrogate and can be interpreted with morphology; confirm fusion when needed."
  ],
  "differential": [
   [
    "Granular cell tumor",
    "Both may have granular cytoplasm; ASPS shows pseudoalveolar nests, sinusoidal vessels, TFE3, and crystals; granular cell tumor expresses S100/SOX10."
   ],
   [
    "Paraganglioma",
    "Can show nested architecture and vascularity; ASPS is negative for neuroendocrine markers and shows TFE3/fusion."
   ],
   [
    "Metastatic renal cell carcinoma",
    "Clear/eosinophilic nested tumor with vessels; correlate with clinical history and renal markers, and use ASPSCR1::TFE3 testing."
   ],
   [
    "PEComa",
    "Both can express TFE3; PEComa usually expresses melanocytic markers and often smooth-muscle markers, whereas ASPS is typically negative for melanocytic markers."
   ]
  ],
  "pitfalls": [
   "Low mitotic activity does not imply benign behavior.",
   "TFE3 IHC is a useful surrogate but is not by itself fully specific; correlate with molecular testing and exclusion of mimics.",
   "Do not confuse ASPS with granular cell tumor or paraganglioma in pediatric head/neck lesions."
  ],
  "prognosis": [
   "Distant metastasis at diagnosis, older age, size >10 cm, and truncal location are adverse factors.",
   "Metastases may occur late; conventional chemotherapy has limited activity. Targeted and immune therapies have changed treatment options."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "fet-creb-family-epithelioid-mesenchymal-tumor",
  "cat": "uncertain",
  "name": "FET-CREB family epithelioid mesenchymal tumor",
  "group": "Molecularly defined malignant epithelioid tumors",
  "behavior": "Malignant; frequent recurrence/progression and metastasis",
  "site": "Often mesothelial-lined cavities, especially abdominal/peritoneal; also other sites.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: monomorphic epithelioid/round-cell neoplasm with keratin expression and FET-CREB family fusion, after excluding other established entities with the same fusion family.",
   "Fusion alone is not specific; clinicopathologic correlation is mandatory."
  ],
  "histology": [
   "Solid sheets, cords, or nests of medium-sized epithelioid/round cells with eosinophilic-to-clear cytoplasm; some small-round-cell or focal spindle-cell areas.",
   "Hyaline sclerosis may separate organoid nests/cords. Abdominal lesions may be encapsulated; other sites may be infiltrative.",
   "Lymphoplasmacytic cuffing is common; cystic change frequent, hemorrhage usually absent. Focal necrosis may occur; mitotic activity often low (<4/2 mm²)."
  ],
  "ihc": [
   "Broad-spectrum keratin and EMA are commonly positive; peritoneal cases may express WT1 (C-terminal) and occasionally HEG1.",
   "Calretinin is almost always negative and BAP1 is retained; S100, SOX10, HMB45, and Melan-A are consistently negative. Desmin is usually negative.",
   "Variable ALK, CD99, CD34, synaptophysin, inhibin, and MUC4 can mislead."
  ],
  "molecular": [
   "Fusions involve EWSR1 or FUS with CREB-family genes (CREM, ATF1, CREB1); EWSR1::CREM is most frequent in reported genetically confirmed cases.",
   "FET-CREB fusions also occur in AFH, clear cell sarcoma, and other tumors; the fusion is critical but not entity-specific."
  ],
  "differential": [
   [
    "Epithelioid mesothelioma",
    "Can share keratin, WT1, and epithelioid morphology; FET-CREB fusion, retained BAP1, almost always negative calretinin, and lack of classic mesothelioma architecture/course support this tumor."
   ],
   [
    "AFH",
    "AFH often has desmin/SOX9 and peripheral pseudocapsule/hemorrhagic spaces; FET-CREB epithelioid tumors are keratin-positive and usually desmin-negative."
   ],
   [
    "Clear cell sarcoma / MGNET",
    "These share FET-CREB fusions but express melanocytic markers (CCS) or arise in GI tract with neuroectodermal phenotype (MGNET); FET-CREB epithelioid tumors are consistently S100/SOX10/HMB45/Melan-A-negative."
   ],
   [
    "Sclerosing epithelioid fibrosarcoma",
    "MUC4 positivity may overlap; FET-CREB fusion and keratin profile help resolve."
   ],
   [
    "Neuroendocrine neoplasm",
    "Some cases express synaptophysin; chromogranin is rare. Evaluate morphology and broad panel rather than one neuroendocrine marker."
   ]
  ],
  "pitfalls": [
   "Do not equate any FET-CREB fusion with this entity; first exclude AFH, clear cell sarcoma, MGNET, and other established fusion-defined tumors.",
   "WT1 positivity alone does not establish mesothelioma.",
   "Retained BAP1 and negative calretinin are useful context, not standalone proof."
  ],
  "prognosis": [
   "Approximately three quarters recur or progress; about one third develop systemic metastasis or die of disease."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "clear-cell-sarcoma-of-soft-tissue",
  "cat": "uncertain",
  "name": "Clear cell sarcoma of soft tissue",
  "group": "Established malignant tumors of uncertain differentiation",
  "behavior": "Aggressive malignant tumor with late metastases",
  "site": "Deep soft tissue of distal extremities, especially tendons/aponeuroses; may occur elsewhere.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: nested/fascicular architecture; plump spindle/ovoid cells with pale eosinophilic cytoplasm and prominent nucleoli; melanocytic marker expression (S100, SOX10, Melan-A, HMB45).",
   "Desirable: EWSR1::ATF1 or EWSR1::CREB1 fusion."
  ],
  "histology": [
   "Nested or fascicular growth partitioned by thin fibrous septa; often infiltrates dense fibrous tissue.",
   "Plump spindle/ovoid cells with pale eosinophilic/amphophilic cytoplasm, vesicular nuclei, and macronucleoli; true clear cytoplasm is uncommon despite the name.",
   "Melanin pigment is present in >50% but may be subtle; multinucleated wreath-like giant cells may occur. Mitotic activity can be low; necrosis in roughly one third."
  ],
  "ihc": [
   "Consistent S100, SOX10, Melan-A, HMB45, and MITF expression.",
   "Diffuse PRAME staining is generally absent; interpret in context."
  ],
  "molecular": [
   "EWSR1::ATF1 is most common; EWSR1::CREB1 is an alternative. EWSR1 rearrangement alone is less specific than identifying the fusion partner.",
   "Fusion drives MITF pathway activation and melanocytic differentiation."
  ],
  "differential": [
   [
    "Metastatic melanoma",
    "CCS can be nearly indistinguishable immunohistochemically. Deep soft-tissue/tendon-associated primary, characteristic architecture, and EWSR1::ATF1/CREB1 fusion favor CCS; correlate with skin/mucosal history."
   ],
   [
    "AFH",
    "Both may harbor EWSR1::ATF1/CREB1; AFH is usually desmin/SOX9-positive and lacks melanocytic markers, with pseudocapsule/lymphoplasmacytic cuff."
   ],
   [
    "Superficial neurocristic tumor",
    "Usually superficial and cytologically bland, with FET-ETS fusion; CCS is typically deep, infiltrative, and has prominent nucleoli."
   ],
   [
    "PEComa",
    "PEComa coexpresses melanocytic and smooth-muscle markers; CCS has melanocytic markers without the characteristic smooth-muscle phenotype."
   ]
  ],
  "pitfalls": [
   "Despite the name, cells are usually not truly clear.",
   "Low mitotic activity does not indicate indolent behavior; late metastases are characteristic.",
   "EWSR1 break-apart positivity alone is not sufficient without partner and clinicopathologic context."
  ],
  "prognosis": [
   "Recurrence approaches 40%; pulmonary or nodal metastases occur in at least 30–50%, sometimes more than a decade after diagnosis.",
   "Large size, necrosis, incomplete excision, and nodal involvement are adverse features."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "extraskeletal-myxoid-chondrosarcoma-emc",
  "cat": "uncertain",
  "name": "Extraskeletal myxoid chondrosarcoma (EMC)",
  "group": "Established malignant tumors of uncertain differentiation",
  "behavior": "Malignant; often prolonged course with late distant recurrence",
  "site": "Deep soft tissue, usually proximal extremities and limb girdles.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: generally bland cells with eosinophilic cytoplasm arranged in strands/cords in predominantly myxoid stroma.",
   "Desirable: NR4A3 rearrangement in selected cases."
  ],
  "histology": [
   "Multinodular tumor with fibrous septa and hypocellular lobules containing abundant pale-blue myxoid/chondromyxoid matrix; strikingly hypovascular.",
   "Uniform round-to-oval cells form interconnected cords, clusters, trabeculae, or cribriform networks; delicate processes and modest eosinophilic/vacuolated cytoplasm.",
   "Well-formed hyaline cartilage is virtually never present. Rare hypercellular, high-grade, pseudopapillary, rhabdoid, or non-myxoid solid variants occur."
  ],
  "ihc": [
   "S100 is positive in no more than 20%; KIT in up to 30%. INSM1/synaptophysin may be positive; pan-TRK can be positive in a subset.",
   "Keratin, GFAP, and muscle markers are usually negative. Rhabdoid examples may lose INI1."
  ],
  "molecular": [
   ">90% harbor NR4A3 rearrangement, most often EWSR1::NR4A3, less commonly TAF15::NR4A3; rare alternative partners occur.",
   "NR4A3 rearrangement is a hallmark but has rarely been reported in a distinct subset of uterine leiomyosarcomas; interpret in site/context."
  ],
  "differential": [
   [
    "Myoepithelial tumor",
    "May show cords in myxoid matrix; keratin/EMA and S100/SOX10/GFAP phenotype favors myoepithelial tumor, while NR4A3 fusion supports EMC."
   ],
   [
    "Low-grade fibromyxoid sarcoma",
    "LGFMS has alternating fibrous/myxoid zones and MUC4; EMC has multinodular hypovascular myxoid lobules and NR4A3 rearrangement."
   ],
   [
    "Chordoma",
    "Chordoma expresses brachyury and keratins and is axial; EMC lacks well-formed cartilage and is usually soft-tissue based."
   ],
   [
    "Undifferentiated round-cell sarcoma",
    "Solid high-grade EMC may mimic round-cell sarcoma; NR4A3 rearrangement is decisive in the correct context."
   ]
  ],
  "pitfalls": [
   "The name is misleading: true cartilage is generally absent.",
   "S100 negativity does not exclude EMC; most cases are S100-negative.",
   "Pan-TRK, KIT, or neuroendocrine marker positivity can occur and should not redirect diagnosis without molecular context."
  ],
  "prognosis": [
   "Older age, large size (>100 mm), metastasis at presentation, and proximal location are adverse factors.",
   "Distant recurrence can occur late; variant non-EWSR1 fusions may be associated with more aggressive morphology/behavior."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "desmoplastic-small-round-cell-tumor-dsrct",
  "cat": "uncertain",
  "name": "Desmoplastic small round cell tumor (DSRCT)",
  "group": "Established malignant tumors of uncertain differentiation",
  "behavior": "Highly aggressive malignant tumor",
  "site": "Usually peritoneal/abdominal cavity in young males; can occur at extra-abdominal sites.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: nests of predominantly small round cells in variable desmoplastic stroma with keratin and desmin immunopositivity.",
   "Desirable: EWSR1 rearrangement or EWSR1::WT1 fusion."
  ],
  "histology": [
   "Sharply defined nests and trabeculae of small round cells in prominent desmoplastic collagenous stroma; central necrosis common.",
   "Cells have scant cytoplasm, hyperchromatic nuclei, dispersed chromatin, and inconspicuous nucleoli; mitoses frequent. Rhabdoid inclusions, rosettes, or tubular structures may occur.",
   "Desmoplasia may be less conspicuous when tumor trabeculae become confluent."
  ],
  "ihc": [
   "Polyphenotypic profile: keratin, EMA, and desmin (often dot-like) positivity.",
   "Nuclear WT1 with C-terminal antibody is usually positive; N-terminal antibody is not. Myogenin and MYOD1 are consistently negative.",
   "Some cases express neuroendocrine markers, but INSM1 is not typically positive."
  ],
  "molecular": [
   "Characteristic t(11;22)(p13;q12) produces EWSR1::WT1 fusion; detection is useful for confirmation.",
   "Tumors are otherwise genomically relatively quiet; secondary alterations are uncommon."
  ],
  "differential": [
   [
    "Ewing sarcoma",
    "Both are small round-cell tumors; DSRCT has desmoplasia, keratin/desmin coexpression, C-terminal WT1, and EWSR1::WT1 rather than EWSR1::FLI1/ERG."
   ],
   [
    "Rhabdomyosarcoma",
    "Desmin positivity overlaps, but DSRCT is keratin-positive and myogenin/MYOD1-negative."
   ],
   [
    "Neuroendocrine carcinoma",
    "Nested architecture and occasional neuroendocrine marker expression overlap; keratin/desmin polyphenotype and WT1 C-terminal staining support DSRCT."
   ],
   [
    "Wilms tumor / other WT1-positive tumors",
    "Use anatomic context, morphology, antibody epitope, and EWSR1::WT1 fusion."
   ]
  ],
  "pitfalls": [
   "Desmin is often dot-like; do not misinterpret as specific skeletal-muscle differentiation.",
   "Use WT1 antibody directed to the C-terminus; N-terminal antibody may be negative.",
   "EWSR1 break-apart alone is not fully specific; identify the WT1 partner when possible."
  ],
  "prognosis": [
   "Overall survival remains poor despite multimodality therapy; reported 5-year survival is approximately 10–23%.",
   "Absence of liver or extra-abdominal disease may be associated with better outcome."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "extrarenal-rhabdoid-tumor-ert",
  "cat": "uncertain",
  "name": "Extrarenal rhabdoid tumor (ERT)",
  "group": "Established malignant tumors of uncertain differentiation",
  "behavior": "Highly aggressive malignant tumor",
  "site": "Extrarenal soft tissue and organs, predominantly infants and young children.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: infant/young child, rhabdoid cell morphology, and loss of SMARCB1/INI1 expression."
  ],
  "histology": [
   "Infiltrative hypercellular mass of sheets or solid trabeculae of rhabdoid cells with large vesicular round/bean-shaped nuclei, prominent nucleoli, and abundant cytoplasm.",
   "Juxtanuclear eosinophilic PAS-positive, diastase-resistant hyaline inclusions/globules are characteristic. Mitoses and necrosis are prominent.",
   "Some tumors are predominantly small round-cell with only scattered rhabdoid cells."
  ],
  "ihc": [
   "Loss of nuclear INI1/SMARCB1 is characteristic; confirm intact internal positive controls.",
   "Keratin and EMA are common (often dot-like); synaptophysin, SALL4, and glypican-3 may be positive. CD34 is typically negative.",
   "Desmin is unusual; if positive, myogenin/MYOD1 should be checked and are negative in ERT."
  ],
  "molecular": [
   "Most show biallelic SMARCB1 inactivation, including mutation, deletion, or copy-neutral LOH; rare cases have SMARCA4 alteration with retained INI1.",
   "Germline SMARCB1/SMARCA4 alterations may indicate rhabdoid tumor predisposition syndrome and warrant genetic evaluation."
  ],
  "differential": [
   [
    "Epithelioid sarcoma",
    "Both may lose INI1 and express keratin/EMA. Epithelioid sarcoma more often has nodular/pseudogranulomatous architecture and occurs in distal/proximal characteristic sites; ERT is typically in very young children with diffuse rhabdoid morphology."
   ],
   [
    "DSRCT",
    "Both may express keratin and desmin; DSRCT has desmoplastic nests, dot-like desmin, C-terminal WT1, and EWSR1::WT1."
   ],
   [
    "Rhabdomyosarcoma",
    "ERT lacks myogenin/MYOD1; these markers support skeletal muscle differentiation."
   ],
   [
    "Carcinoma / neuroendocrine tumor",
    "ERT may express epithelial and neural markers; age, rhabdoid morphology, and INI1 loss are key."
   ]
  ],
  "pitfalls": [
   "INI1 loss alone does not distinguish ERT from epithelioid sarcoma and other SWI/SNF-deficient tumors.",
   "Retained INI1 does not exclude every rhabdoid tumor; consider SMARCA4 in rare cases.",
   "Desmin positivity should trigger myogenin/MYOD1 testing, not automatic classification as rhabdomyosarcoma."
  ],
  "prognosis": [
   "Outcome is poor across sites; median survival is approximately one year and 5-year survival is <15% in reported series."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "pecoma",
  "cat": "uncertain",
  "name": "PEComa",
  "group": "Established malignant tumors of uncertain differentiation",
  "behavior": "Variable; malignant PEComa defined by adverse morphologic features",
  "site": "Abdominal cavity, pelvis, retroperitoneum, uterus, and GI tract; broad distribution.",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: epithelioid and/or spindle cells with granular eosinophilic-to-clear cytoplasm, nested/trabecular/sheet-like architecture with perivascular orientation, and variable melanocytic plus smooth-muscle marker expression.",
   "Desirable: TFE3 expression/rearrangement when smooth-muscle markers are negative."
  ],
  "histology": [
   "Nested epithelioid cells with abundant granular eosinophilic or clear cytoplasm and round nuclei; thin-walled capillaries surround nests.",
   "Perivascular radial growth is characteristic; sclerosing variant shows cords/trabeculae in dense collagen.",
   "A classic triphasic angiomyolipoma pattern may occur but is uncommon outside kidney/liver. Malignant tumors show variable mitoses, necrosis, atypia, and pleomorphism."
  ],
  "ihc": [
   "Melanocytic markers: HMB45 (most sensitive), Melan-A, cathepsin K. Smooth-muscle markers: SMA, desmin, h-caldesmon; SMA is often more extensive.",
   "S100 nuclear staining is generally absent. Some tumors lack smooth-muscle markers.",
   "Strong nuclear TFE3 in approximately 15–20%; TFE3-rearranged tumors often have epithelioid/alveolar morphology and may lack muscle markers."
  ],
  "molecular": [
   "Most harbor TSC2 variants/16p loss; a small subset has TFE3 fusions (commonly SFPQ, ASPSCR1, or NONO).",
   "TFE3-rearranged PEComas generally lack TSC2 alterations and are pathogenetically distinct. A subset is associated with tuberous sclerosis."
  ],
  "differential": [
   [
    "Clear cell sarcoma",
    "Both express melanocytic markers; CCS is typically S100/SOX10-positive and lacks smooth-muscle phenotype, with EWSR1::ATF1/CREB1 fusion."
   ],
   [
    "Alveolar soft part sarcoma",
    "Both can show TFE3; ASPS is typically negative for melanocytic markers and smooth-muscle markers, and has ASPSCR1::TFE3."
   ],
   [
    "Melanoma",
    "Melanoma has melanocytic phenotype but lacks characteristic perivascular growth and smooth-muscle coexpression; correlate with clinical primary."
   ],
   [
    "Leiomyosarcoma",
    "Smooth-muscle markers overlap, but melanocytic marker expression and perivascular epithelioid morphology support PEComa."
   ],
   [
    "TFE3-rearranged renal cell carcinoma",
    "Can share TFE3 and clear/eosinophilic cells; correlate with renal origin, epithelial markers, and molecular context."
   ]
  ],
  "pitfalls": [
   "HMB45 is sensitive but not entirely specific; use the combined melanocytic/smooth-muscle phenotype and morphology.",
   "TFE3-rearranged PEComas may lack smooth-muscle markers; consider TFE3 testing in the appropriate phenotype.",
   "Do not rely on the historic terms “sugar tumor of lung” or “clear cell myomelanocytic tumor.”"
  ],
  "prognosis": [
   "Large size (>5 cm), infiltrative margins, marked atypia/pleomorphism, conspicuous mitoses, and necrosis are associated with aggressive behavior.",
   "Common metastatic sites include liver, lymph nodes, lungs, and bone."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "intimal-sarcoma",
  "cat": "uncertain",
  "name": "Intimal sarcoma",
  "group": "Established malignant tumors of uncertain differentiation",
  "behavior": "Highly aggressive malignant tumor",
  "site": "Large-caliber pulmonary arteries, aorta, and cardiac chambers (often left atrium).",
  "definition": "",
  "clinical": [],
  "criteria": [
   "Essential: intraluminal growth within a large-caliber blood vessel or cardiac chamber and spindle-cell/variably pleomorphic morphology.",
   "Desirable: MDM2 and/or CDK4 amplification in selected cases; amplification is helpful but not specific."
  ],
  "histology": [
   "Intraluminal mass may resemble thrombus or thromboembolus; can extend along vessel or cardiac chamber.",
   "Mildly to severely atypical spindle cells with variable mitoses, necrosis, and nuclear polymorphism; myxoid or epithelioid areas may occur.",
   "May show cartilage, osteoid, or focal rhabdomyosarcomatous differentiation. SMA is variable; desmin may be positive; myogenin/MYOD1 mark rhabdomyoblastic areas."
  ],
  "ihc": [
   "MDM2 nuclear expression in at least 70%; CDK4 may be positive.",
   "SMA variable, desmin in a subset; myogenin/MYOD1 only with rhabdomyosarcomatous differentiation."
  ],
  "molecular": [
   "MDM2 amplification is frequent, often with CDK4 and PDGFRA coamplification; MDM2/CDK4 amplification is supportive but not specific.",
   "Some cases show amplification/high polysomy of receptor tyrosine kinase genes (PDGFRA, KIT, PDGFRB, EGFR). Molecular subsets include copy-number-high and rare MSI-high-like tumors."
  ],
  "differential": [
   [
    "Thrombus / organized thromboembolus",
    "Intimal sarcoma is a true intraluminal neoplasm with atypical spindle/pleomorphic cells; imaging may show heterogeneous intravascular material and FDG uptake."
   ],
   [
    "Undifferentiated pleomorphic sarcoma of heart",
    "Can share MDM2 amplification/methylation profile; anatomic intraluminal origin in large vessel/cardiac chamber supports intimal sarcoma."
   ],
   [
    "Leiomyosarcoma",
    "Fascicular spindle morphology and SMA/desmin may overlap; MDM2 amplification and intraluminal origin favor intimal sarcoma."
   ],
   [
    "Dedifferentiated liposarcoma",
    "MDM2 amplification overlaps; exclude a primary retroperitoneal/soft-tissue DDLPS and use the intraluminal vascular/cardiac origin."
   ],
   [
    "Metastatic sarcoma",
    "Assess primary site and true vascular intimal origin; MDM2 amplification alone is not diagnostic."
   ]
  ],
  "pitfalls": [
   "MDM2 or CDK4 amplification is not specific; do not diagnose intimal sarcoma without the characteristic intraluminal site and growth.",
   "Aortic lesions may mimic atherosclerosis with adherent thrombus or aneurysmal change.",
   "Pulmonary artery intimal sarcoma may be misdiagnosed as recurrent pulmonary embolism."
  ],
  "prognosis": [
   "Poor prognosis; mean survival reported at 5–9 months for aortic and 13–18 months for pulmonary/cardiac tumors.",
   "Multimodal therapy is often used; no established standard of care. Anthracycline-based therapy has some activity."
  ],
  "supplement": [],
  "figs": []
 },
 {
  "id": "ewing-sarcoma",
  "cat": "round",
  "name": "Ewing sarcoma",
  "group": "FET–ETS fusion sarcoma",
  "behavior": "Malignant",
  "site": "Diaphysis/metadiaphysis of long bones, pelvis, and ribs; approximately 25–30% are extraskeletal and may arise in viscera.",
  "definition": "",
  "clinical": [
   "Peak incidence in the second decade; nearly half of patients are younger than 20 years.",
   "Male predominance (M:F approximately 1.4:1).",
   "Pain and a palpable mass; pathological fracture or fever may occur.",
   "Bone imaging: permeative osteolysis with aggressive periosteal reaction; often a large soft-tissue component."
  ],
  "criteria": [
   "Small round cell morphology.",
   "Strong, diffuse membranous CD99 expression.",
   "Desirable: NKX2-2 expression.",
   "Desirable: EWSR1 (rarely FUS) rearrangement or a defining FET–ETS fusion."
  ],
  "histology": [
   "Uniform small round cells in sheets.",
   "Round nuclei with finely stippled chromatin and inconspicuous nucleoli.",
   "Scant clear or eosinophilic cytoplasm; indistinct cell borders.",
   "Occasional larger cells with prominent nucleoli and irregular nuclear contours (large-cell/atypical pattern).",
   "Poorly formed rosettes may be present.",
   "Uncommon patterns: pseudoalveolar, clear-cell, mildly spindled, or sclerotic.",
   "After chemotherapy: variable necrosis with residual tumor in loose connective tissue."
  ],
  "ihc": [
   "CD99: strong, diffuse membranous staining in approximately 95%; sensitive but not specific.",
   "NKX2-2: useful supportive marker; more specific than CD99.",
   "PAX7: higher specificity than CD99.",
   "Keratin: positive in approximately 25%; may be focal.",
   "Neuroendocrine markers and S100: occasionally positive."
  ],
  "molecular": [
   "EWSR1::FLI1: approximately 85%; usually t(11;22)(q24;q12).",
   "EWSR1::ERG: approximately 10%; usually t(21;22)(q22;q12).",
   "Rare alternative FET–ETS fusions involve EWSR1, FUS, or rarely TAF15 with an ETS-family partner.",
   "Confirm with fusion testing or rearrangement testing; EWSR1 rearrangement alone is not specific.",
   "Additional alterations may include STAG2, CDKN2A, TP53, ERF, and FGFR1."
  ],
  "differential": [
   [
    "CIC-rearranged sarcoma",
    "Often more pleomorphic, with prominent nucleoli and brisk mitoses; CD99 is usually patchy, while ETV4, WT1, and DUX4 are useful nuclear markers. CIC rearrangement supports the diagnosis."
   ],
   [
    "Sarcoma with BCOR genetic alterations",
    "Often shows round-to-spindle morphology and delicate vasculature; nuclear BCOR, SATB2, and cyclin D1 are supportive. Molecular confirmation is required."
   ],
   [
    "NFATC2-rearranged sarcoma",
    "Fibrohyaline stroma with cords, nests, trabeculae, or pseudoacini; CD99 may be diffuse but often dot-like/paranuclear. NFATC2 rearrangement is required."
   ],
   [
    "Adamantinoma-like Ewing sarcoma",
    "Head and neck tumor with basaloid nests, fibromyxoid/hyalinized stroma, and squamous differentiation; keratin and p63/p40 expression, sometimes keratin pearls."
   ]
  ],
  "pitfalls": [
   "CD99 positivity alone does not establish Ewing sarcoma.",
   "FET–ETS fusions are not entirely specific and occur in other tumor types.",
   "Do not use the historical term primitive neuroectodermal tumor as a separate entity."
  ],
  "prognosis": [],
  "supplement": [
   "EWSR1 rearrangement is not specific for Ewing sarcoma; interpret FISH together with morphology, CD99, and NKX2-2 (Goldblum)"
  ],
  "figs": [
   "ews-cd99",
   "ews-nkx",
   "ews-fish"
  ]
 },
 {
  "id": "nfatc2-rearranged-sarcoma",
  "cat": "round",
  "name": "NFATC2-rearranged sarcoma",
  "group": "NFATC2 fusion sarcoma",
  "behavior": "Malignant",
  "site": "Predominantly bone (approximately 2.1:1 bone-to-soft-tissue ratio); metaphysis/diaphysis of long bones. Soft-tissue cases involve extremities, head and neck, and chest wall.",
  "definition": "",
  "clinical": [
   "Wide age range (reported 0–78 years); median approximately 38.5 years.",
   "Male predominance in reported cases (M:F approximately 2.6:1).",
   "Painful, locally destructive bone lesion; symptoms may precede diagnosis for years.",
   "May extend into surrounding soft tissue; occasional surface/periosteal origin."
  ],
  "criteria": [
   "Round-to-spindle cells arranged in cords, nests, and trabeculae.",
   "Fibrohyaline or myxohyaline stroma.",
   "Genetic confirmation of NFATC2 rearrangement is required.",
   "Supportive molecular pattern: EWSR1 break-apart FISH with 5′ probe gain/amplification or direct identification of an NFATC2 fusion."
  ],
  "histology": [
   "Small-to-medium round and/or spindle cells.",
   "Cords, small nests, trabeculae, and pseudoacinar structures.",
   "Fibrohyaline or myxohyaline stromal background.",
   "Cytoplasm is limited and eosinophilic or clear.",
   "Nuclear features range from monotonous small nuclei to marked pleomorphism; chromatin may be dense/hyperchromatic or vesicular.",
   "Mitotic activity and necrosis are variable.",
   "Focal matrix-poor sheets may occur."
  ],
  "ihc": [
   "CD99: diffuse in approximately half of cases; often paranuclear dot-like rather than classic membranous.",
   "PAX7 and NKX2-2: may be positive.",
   "NKX3-1: often positive, but results vary between laboratories.",
   "Keratin: may show focal dot-like staining."
  ],
  "molecular": [
   "EWSR1::NFATC2 is the common fusion; FUS::NFATC2 also occurs.",
   "EWSR1::NFATC2 is often associated with amplification of the rearranged regions and a derivative ring chromosome.",
   "FUS::NFATC2 has not shown the same amplification pattern in reported cases.",
   "NFATC2 fusions are not specific: similar fusions without partner-region amplification occur in simple bone cysts and vascular malformations/hemangiomas.",
   "A rare FUS::NFATC4 fusion has been reported."
  ],
  "differential": [
   [
    "Ewing sarcoma",
    "Ewing typically has monotonous sheets of small round cells without prominent fibrohyaline stroma; classic CD99 is diffuse membranous and FET–ETS fusion is defining."
   ],
   [
    "Myoepithelioma",
    "Can show cords/nests in myxoid or hyaline stroma; correlate with myoepithelial differentiation and the full immunophenotype."
   ],
   [
    "Ossifying fibromyxoid tumor",
    "Consider in a bone/soft-tissue lesion with fibromyxoid stroma; assess for characteristic peripheral ossification and its broader morphologic pattern."
   ],
   [
    "Osteosarcoma / osteoblastoma",
    "Evaluate for tumor osteoid or osteoblastic differentiation in the appropriate bone lesion."
   ]
  ],
  "pitfalls": [
   "NFATC2 fusion alone is not sufficient without the appropriate morphology and context.",
   "An unbalanced EWSR1 FISH pattern with 5′ gain/amplification is a useful clue, not a substitute for integrated interpretation."
  ],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "sarcoma-with-bcor-genetic-alterations",
  "cat": "round",
  "name": "Sarcoma with BCOR genetic alterations",
  "group": "BCOR-altered sarcoma",
  "behavior": "Malignant",
  "site": "BCOR::CCNB3: pelvis, lower-extremity long bones (metadiaphysis), and paraspinal region; slightly more common in bone. BCOR-ITD: soft tissues of trunk, retroperitoneum, and head/neck; extremity involvement is uncommon.",
  "definition": "",
  "clinical": [
   "BCOR::CCNB3: predominantly children/adolescents; more than 90% are younger than 20 years.",
   "BCOR::CCNB3: marked male predominance (M:F approximately 4.5:1).",
   "BCOR-ITD: often congenital or arises during the first year of life; adult cases are rare.",
   "Pain and swelling are common.",
   "Often a large mass; bone lesions may show cortical destruction and a soft-tissue component."
  ],
  "criteria": [
   "Primitive round-to-spindle cells in nests, sheets, or fascicles.",
   "Variably myxoid stroma with delicate vasculature.",
   "Expression of BCOR, SATB2, and cyclin D1.",
   "Molecular confirmation of a BCOR abnormality (fusion or ITD), YWHAE::NUTM2B fusion, or KDM2B fusion."
  ],
  "histology": [
   "BCOR::CCNB3: uniform primitive round, ovoid, or short spindle cells in solid sheets or vague nests.",
   "Rich capillary network is characteristic.",
   "Less common patterns include hypocellular short spindle cells in myxoid matrix or solid fascicles of plump spindle cells.",
   "Nuclei have finely dispersed chromatin; nucleoli are usually inconspicuous.",
   "Mitotic activity is variable.",
   "BCOR-ITD spectrum: cellularity ranges from hypercellular primitive sheets to hypocellular spindle-cell areas in a richly vascular myxoid matrix.",
   "Primitive myxoid mesenchymal tumor of infancy (PMMTI) usually has a low-cellularity myxoid phenotype."
  ],
  "ihc": [
   "BCOR: strong, diffuse nuclear staining; supportive but not specific.",
   "SATB2 and cyclin D1: commonly positive.",
   "Cyclin B3: expressed in BCOR::CCNB3 sarcoma; not typically seen in other BCOR-family tumors.",
   "TLE1, KDM2B, and pan-TRK may be positive; pan-TRK expression does not establish a kinase fusion.",
   "CD99: positive in approximately 50%."
  ],
  "molecular": [
   "BCOR::CCNB3 is the most common fusion in this group.",
   "Other BCOR fusions include YWHAE and less common partners such as MAML3, ZC3H7B, CHD9, KMT2D, CIITA, RTL9/RGAG1, CLGN, MAML1, and AHR.",
   "BCOR internal tandem duplication (ITD) defines a subset including undifferentiated round-cell sarcoma and PMMTI.",
   "YWHAE::NUTM2B and KDM2B fusions occur in a small subset.",
   "Detection: BCOR break-apart FISH; targeted RNA sequencing for fusions and ITD."
  ],
  "differential": [
   [
    "Ewing sarcoma",
    "BCOR sarcoma often has short spindle-cell areas and a rich capillary network; BCOR/SATB2/cyclin D1 expression and a BCOR-family alteration support BCOR sarcoma."
   ],
   [
    "CIC-rearranged sarcoma",
    "CIC tumors more often show nuclear pleomorphism, prominent nucleoli, brisk mitoses, and necrosis; ETV4/WT1/DUX4 are useful markers."
   ],
   [
    "Synovial sarcoma",
    "BCOR can be positive in synovial sarcoma; BCOR IHC alone is not specific. Integrate morphology and molecular findings."
   ],
   [
    "Kinase fusion–positive spindle-cell neoplasm",
    "Pan-TRK can be expressed in BCOR-altered sarcoma without a NTRK fusion; confirm a suspected kinase fusion molecularly."
   ],
   [
    "Clear cell sarcoma of kidney / high-grade endometrial stromal sarcoma",
    "These can share BCOR ITD-related biology; correlate with the primary site and entity-specific morphology."
   ]
  ],
  "pitfalls": [
   "BCOR immunoreactivity is not specific and should not replace molecular confirmation.",
   "Pan-TRK positivity may be misleading in this group.",
   "BCOR::CCNB3, BCOR-ITD, and other BCOR-family alterations have different clinical settings and should not be treated as interchangeable."
  ],
  "prognosis": [],
  "supplement": [],
  "figs": []
 },
 {
  "id": "cic-rearranged-sarcoma",
  "cat": "round",
  "name": "CIC-rearranged sarcoma",
  "group": "CIC fusion sarcoma",
  "behavior": "Malignant",
  "site": "Usually deep soft tissue of limbs or trunk; less often head/neck, retroperitoneum, or pelvis. Visceral sites include kidney, GI tract, and brain. Primary bone involvement is rare (<5%).",
  "definition": "",
  "clinical": [
   "Predominantly young adults; reported median age approximately 25–35 years.",
   "Wide reported age range, including children and older adults.",
   "Presents as a mass, with or without pain.",
   "Large tumors; visceral or metastatic symptoms may be the initial presentation."
  ],
  "criteria": [
   "Predominant round-cell phenotype.",
   "Mild nuclear pleomorphism.",
   "Epithelioid and/or spindle-cell components may be present.",
   "Variably myxoid stroma.",
   "CIC gene rearrangement or supportive surrogate expression (ETV-family transcription factors)."
  ],
  "histology": [
   "Diffuse sheets of undifferentiated round cells, often with lobulated growth separated by fibrotic stroma.",
   "Minor spindle, rhabdoid, or epithelioid components may be present.",
   "Mild nuclear pleomorphism with vesicular chromatin and prominent nucleoli.",
   "Lightly eosinophilic cytoplasm, sometimes with clearing.",
   "Necrosis is common; mitotic activity is brisk.",
   "Focal myxoid areas occur in approximately one third, with reticular or pseudoacinar architecture."
  ],
  "ihc": [
   "CD99: often positive but usually patchy cytoplasmic/membranous; diffuse membranous staining is less common.",
   "ETV4: nuclear staining in approximately 85%; relatively high specificity.",
   "WT1: nuclear staining in approximately 83%; specificity is higher than CD99. N-terminal antibody is more sensitive than C-terminal antibody.",
   "DUX4: nuclear staining in approximately 97%; highly specific in the cited series.",
   "NKX2-2: typically negative.",
   "CIC::NUTM1 tumors: NUT positive.",
   "Calretinin and ERG may be positive; keratin, S100, and myogenic markers are rarely positive."
  ],
  "molecular": [
   "CIC::DUX4 accounts for approximately 95%; associated with t(4;19) or t(10;19).",
   "Less common partners include AXL, CITED1, FOXO4, LEUTX, NUTM1, NUTM2A, and SYK.",
   "Trisomy 8 and MYC amplification are reported additional alterations.",
   "CIC break-apart FISH may be false negative (reported 14–43%); targeted RNA sequencing can also be false negative.",
   "DNA methylation profiling may help distinguish CIC-rearranged sarcoma from other round-cell sarcomas."
  ],
  "differential": [
   [
    "Ewing sarcoma",
    "CIC sarcoma has more nuclear pleomorphism and prominent nucleoli; CD99 is commonly patchy, NKX2-2 is typically negative, and ETV4/WT1/DUX4 are useful."
   ],
   [
    "Sarcoma with BCOR genetic alterations",
    "BCOR sarcoma often has a rich capillary network and round-to-spindle/fascicular areas; BCOR, SATB2, cyclin D1, and molecular testing aid classification."
   ],
   [
    "NFATC2-rearranged sarcoma",
    "NFATC2 tumors characteristically have cords/nests/trabeculae in fibrohyaline stroma and require NFATC2 fusion confirmation."
   ]
  ],
  "pitfalls": [
   "CD99 is highly nonspecific; a patchy pattern is common in CIC sarcoma.",
   "A negative CIC break-apart FISH result does not exclude the diagnosis.",
   "Do not classify as Ewing sarcoma solely because of small round-cell morphology or CD99 positivity."
  ],
  "prognosis": [],
  "supplement": [
   "CD99 is often only focal or patchy, and nuclear ETV4 is a useful supportive stain (Goldblum)"
  ],
  "figs": [
   "cic",
   "cic-cd99"
  ]
 }
];
