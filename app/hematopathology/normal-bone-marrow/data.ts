/* Normal bone marrow: content for the page.
   Source: Bain BJ, "The Normal Bone Marrow", in Jaffe ES et al., Hematopathology (Ch. 10).
   Items marked `added` are NOT from that chapter and come from standard references; review before publishing. */

export type Photo = { file: string; caption: string; kind?: "Aspirate" | "Trephine biopsy" | "Special stain" };

export type Stage = {
  id: string;
  name: string;
  size?: string;
  cartoon: string; // file in /images/normal-bone-marrow/cells/
  features: string[]; // aspirate (or general) features
  biopsy?: string[]; // trephine biopsy features
  clue?: string; // one-line discriminator
  extra?: string[]; // added from standard references (not in the chapter)
  added?: boolean; // whole card is outside the chapter
  photos?: Photo[];
};

export type LineageId = "erythroid" | "granulocytic" | "monocytic" | "megakaryocytic" | "lymphoid" | "other";

export type Lineage = {
  id: LineageId;
  title: string;
  blurb: string;
  summary: string[];
  compare?: { stage: string; size: string; nucleus: string; cytoplasm: string }[];
  stages: Stage[];
  gallery?: Photo[];
  note?: string;
};

/* ------------------------------------------------------------------ overview */

export const architecture: { title: string; items: string[] }[] = [
  {
    title: "Where hematopoiesis happens",
    items: [
      "In the cavities between bony spicules (intertrabecular space), supported by stroma",
      "Stem-cell niches lie next to bone or blood vessels; stem cells cannot be recognized by morphology (CD34+, with or without CD38)",
      "Stroma: blood vessels, nerves, fat cells, reticular cells, macrophages, fibroblasts and a fine fiber network",
    ],
  },
  {
    title: "Topography (see figure)",
    items: [
      "Next to bone and around arterioles: myeloblasts and promyelocytes",
      "Farther from bone: myelocytes, metamyelocytes, bands and neutrophils",
      "Central intertrabecular space: erythroid islands around a central macrophage",
      "Megakaryocytes abut sinusoids; plasma cells sit beside capillaries",
      "Eosinophils, lymphocytes, monocytes and macrophages: scattered; mast cells prefer bone and arterioles",
    ],
  },
  {
    title: "Fibers",
    items: [
      "Reticulin: graded 0 to 4; most normal people have grade 0 to 1, some grade 2",
      "Reticulin is deposited mainly around arterioles and beside bony spicules",
      "Collagen is not detectable on H&E or trichrome in normal marrow",
    ],
  },
  {
    title: "Cellularity (trephine)",
    items: [
      "About 100% at birth, falling to roughly 30% to 65% after age 80",
      "Age 30 to 70: about 40% to 70% cellular",
      "Judge cellularity against age; use intertrabecular marrow, not the subcortical zone",
    ],
  },
  {
    title: "Getting a valid aspirate count",
    items: [
      "Make wedge films from the first 0.1 to 0.2 mL of aspirate (least hemodilution)",
      "Aspirate must be particulate; count along the trails of individual particles",
      "Count at least 500 cells when percentages will assign a diagnostic category (for example AML versus MDS)",
      "Add a Perls stain to every aspirate: it shows iron stores and siderotic granules",
    ],
  },
];

export const cellularityPhotos: Photo[] = [
  { file: "fig-10-3a-normal-cellularity.jpg", caption: "Normal cellularity", kind: "Trephine biopsy" },
  { file: "fig-10-3b-hypocellular.jpg", caption: "Hypocellular marrow", kind: "Trephine biopsy" },
  { file: "fig-10-3c-hypercellular.jpg", caption: "Hypercellular marrow", kind: "Trephine biopsy" },
];

/* Table 10-1, two of the six series: shows how much "normal" varies. mean (95% range), % of marrow cells */
export const refCols = ["Jacobsen (sternum, 20-29 y, n = 28)", "Vaughan and Brockmyr (sternum, 17-45 y, n = 50)"];
export const refRows: { cell: string; a: string; b: string }[] = [
  { cell: "Myeloblasts", a: "1.21 (0.75-1.67)", b: "1.3 (0-3)" },
  { cell: "Promyelocytes", a: "2.49 (0.99-3.99)", b: "counted with other groups" },
  { cell: "Myelocytes", a: "17.4 (11.5-23.2)", b: "8.9 (3-15)" },
  { cell: "Metamyelocytes", a: "16.9 (11.4-22.4)", b: "8.8 (4-15)" },
  { cell: "Band forms", a: "8.7 (3.6-13.8)", b: "23.9 (12.5-33.5)" },
  { cell: "Neutrophils", a: "13.4 (4.3-22.5)", b: "18.5 (9-31.5)" },
  { cell: "Eosinophils (and precursors)", a: "2.9 (0.3-5.7)", b: "1.9 (0-5.5)" },
  { cell: "Basophils", a: "0.28 (0-0.69)", b: "0.2 (0-1)" },
  { cell: "Monocytes", a: "1.04 (0.36-1.72)", b: "2.4 (0-6)" },
  { cell: "Erythroblasts", a: "19.3 (9.1-29.4)", b: "9.5 (2.5-17.5)" },
  { cell: "Lymphocytes", a: "14.6 (6.7-22.5)", b: "16.2 (7.5-26.5)" },
  { cell: "Plasma cells", a: "0.46 (0-0.96)", b: "0.3 (0-1.5)" },
  { cell: "Myeloid : erythroid ratio", a: "3.34", b: "6.9" },
];
export const refNote =
  "Reference values depend on method, site and population, so the series differ (for example band forms). The myeloid-to-erythroid ratio was higher in women than men in one study, but this was not confirmed in two others.";

/* ------------------------------------------------------------------ lineages */

const P = (file: string, caption: string, kind?: Photo["kind"]): Photo => ({ file, caption, kind });

export const lineages: Lineage[] = [
  /* ============================================================ ERYTHROID */
  {
    id: "erythroid",
    title: "Erythroid lineage",
    blurb: "Proerythroblast to late erythroblast",
    summary: [
      "About 19% of marrow cells in one normal series (range 9% to 29%)",
      "Erythroblasts cluster in erythroid islands around a central macrophage, deep in the intertrabecular space",
      "Cells of each later stage are more numerous than those of the stage before",
      "Islands are easier to see in trephine sections; they are disrupted in aspirates",
      "Normal late erythroblasts contain a few fine hemosiderin granules (Perls); some intermediate erythroblasts do too",
      "A small proportion of normal erythroblasts can be binucleate, show cytoplasmic bridging, nuclear fragments or irregular hemoglobinization (see normal variants)",
    ],
    compare: [
      { stage: "Proerythroblast", size: "12-20 µm", nucleus: "Round, fine chromatin, nucleoli", cytoplasm: "Deep blue, Golgi zone" },
      { stage: "Early (basophilic)", size: "Smaller", nucleus: "Slight clumping, nucleoli fading", cytoplasm: "Still deep blue" },
      { stage: "Intermediate (polychromatic)", size: "Intermediate", nucleus: "Coarse clumps, no nucleolus", cytoplasm: "Gray-blue to pink" },
      { stage: "Late (orthochromatic)", size: "Near RBC size", nucleus: "Small, condensed, round", cytoplasm: "Pink" },
    ],
    stages: [
      {
        id: "proerythroblast",
        name: "Proerythroblast",
        size: "12-20 µm",
        cartoon: "proerythroblast.svg",
        features: [
          "Large round cell",
          "Finely stippled or reticular chromatin",
          "Strongly basophilic (deep blue) cytoplasm",
          "One or more nucleoli (may be indistinct)",
          "Perinuclear clear Golgi zone may be seen",
        ],
        biopsy: [
          "Large cell, round or slightly oval nucleus, one or more visible nucleoli",
          "Nucleoli are often linear or comma-shaped and abut the nuclear membrane",
          "Strongly amphophilic cytoplasm on H&E; basophilia best seen on Giemsa",
        ],
        clue: "Versus myeloblast: rounder, more basophilic cytoplasm, and (in sections) nucleoli that touch the nuclear membrane.",
        photos: [
          P("fig-10-4-proerythroblasts.jpg", "Two proerythroblasts in a normal aspirate", "Aspirate"),
          P("fig-10-7-proerythroblasts-biopsy.jpg", "Four proerythroblasts (arrow) among later erythroid cells; note comma-shaped nucleoli", "Trephine biopsy"),
        ],
      },
      {
        id: "early-erythroblast",
        name: "Early (basophilic) erythroblast",
        size: "Smaller than proerythroblast",
        cartoon: "early-erythroblast.svg",
        features: [
          "Similar to a proerythroblast but smaller",
          "Some chromatin clumping now visible",
          "Hemoglobin synthesis begins, but cytoplasm is still deeply basophilic",
          "Golgi zone may be apparent",
        ],
        biopsy: ["Somewhat smaller than a proerythroblast, otherwise similar"],
        photos: [P("fig-10-5-early-erythroblast.jpg", "Early erythroblast with a perinuclear Golgi zone, beside a neutrophil", "Aspirate")],
      },
      {
        id: "intermediate-erythroblast",
        name: "Intermediate (polychromatic) erythroblast",
        size: "Intermediate",
        cartoon: "intermediate-erythroblast.svg",
        features: [
          "Cytoplasm less basophilic than the early erythroblast",
          "Lower nuclear-to-cytoplasmic ratio",
          "Moderate chromatin condensation into coarse clumps",
          "Golgi zone paranuclear, often partly perinuclear; nucleus may look slightly eccentric",
        ],
        biopsy: [
          "Less cytoplasmic basophilia than the early erythroblast; moderate chromatin clumping",
          "Paraffin sections may show an artifactual perinuclear halo from cytoplasmic shrinkage",
        ],
        photos: [P("fig-10-9-erythroid-island-aspirate.jpg", "Disrupted erythroid island: early, intermediate and late erythroblasts", "Aspirate")],
      },
      {
        id: "late-erythroblast",
        name: "Late (orthochromatic) erythroblast",
        size: "Not much larger than a red cell",
        cartoon: "late-erythroblast.svg",
        features: [
          "Small cell with a low nuclear-to-cytoplasmic ratio",
          "Marked chromatin clumping",
          "Cytoplasm acquires a pink tinge from hemoglobin",
          "In normoblastic erythropoiesis there is still some basophilia, so it is not truly orthochromatic",
        ],
        biopsy: [
          "Small cell, condensed chromatin, pink (eosinophilic) cytoplasm, prominent perinuclear halo",
          "Little basophilia on Giemsa",
          "Nucleus is rounder and more regular than a lymphocyte nucleus",
        ],
        clue: "Late erythroblasts are the round dark nuclei that fill an erythroid island; they extrude the nucleus to become reticulocytes.",
        photos: [P("fig-10-10-erythroid-island-biopsy.jpg", "Erythroid island of intermediate and late erythroblasts; a megakaryocyte, an eosinophil myelocyte and neutrophils are nearby", "Trephine biopsy")],
      },
    ],
    gallery: [P("fig-10-11-perls-sideroblasts.jpg", "Late erythroblasts with siderotic granules (arrows), Perls stain", "Special stain"), P("fig-10-8-proerythroblasts-biopsy.jpg", "Two proerythroblasts (long arrows) and a late proerythroblast to early erythroblast (short arrow) among late erythroid precursors", "Trephine biopsy")],
  },

  /* ============================================================ GRANULOCYTIC */
  {
    id: "granulocytic",
    title: "Granulocytic lineage",
    blurb: "Myeloblast to segmented neutrophil, plus eosinophils and basophils",
    summary: [
      "Neutrophil precursors: about 56% of marrow cells in one normal series (myelocytes through neutrophils)",
      "Earliest cells (myeloblasts, promyelocytes) lie against the bone surface and in a band around arterioles",
      "Myelocytes, metamyelocytes and neutrophils are found progressively farther from bone",
      "Eosinophil and basophil lineages are recognizable from the myelocyte stage onward",
      "Eosinophils and their precursors are scattered randomly; the distribution of basophils is not known",
      "Myeloperoxidase: weak or scattered fine granules in myeloblasts, strong from the promyelocyte stage",
    ],
    compare: [
      { stage: "Myeloblast", size: "12-20 µm", nucleus: "Diffuse chromatin, nucleolus", cytoplasm: "Moderately basophilic, few granules" },
      { stage: "Promyelocyte", size: "15-25 µm", nucleus: "Eccentric, nucleolus", cytoplasm: "Basophilic, many primary granules" },
      { stage: "Myelocyte", size: "10-20 µm", nucleus: "Oval, condensing, no nucleolus", cytoplasm: "Pink, specific granules" },
      { stage: "Metamyelocyte", size: "10-12 µm", nucleus: "Indented or U-shaped", cytoplasm: "Pink, granular" },
      { stage: "Band", size: "Medium", nucleus: "Band-shaped", cytoplasm: "Pink, granular" },
      { stage: "Neutrophil", size: "Medium", nucleus: "Segmented, coarse chromatin", cytoplasm: "Pink, granular" },
    ],
    stages: [
      {
        id: "myeloblast",
        name: "Myeloblast",
        size: "12-20 µm",
        cartoon: "myeloblast.svg",
        features: [
          "Large cell with a high nuclear-to-cytoplasmic ratio",
          "Moderately basophilic cytoplasm",
          "Diffuse chromatin; one or more round or oval nucleoli",
          "More irregular in shape than a proerythroblast, with less basophilic cytoplasm",
          "A few azurophilic (reddish-purple) granules may be present",
        ],
        biopsy: [
          "Large cell, high nuclear-to-cytoplasmic ratio",
          "Sits near the surface of a bony spicule or beside an arteriole",
          "Nucleolus is rounder than a proerythroblast's and does not touch the nuclear membrane",
        ],
        clue: "Only about 1% of normal marrow cells (range roughly 0.75% to 1.7%), and they hug the bone and arterioles.",
        photos: [
          P("fig-10-12a-myeloblast.jpg", "Myeloblast (arrow) in a normal aspirate", "Aspirate"),
          P("fig-10-15-immature-granulocytes-trabecula.jpg", "Immature granulocytes along a trabecula: the most immature cells (including blasts, arrows) are next to bone, more mature cells deeper", "Trephine biopsy"),
        ],
      },
      {
        id: "promyelocyte",
        name: "Promyelocyte",
        size: "15-25 µm",
        cartoon: "promyelocyte.svg",
        features: [
          "Larger than a myeloblast",
          "Plentiful basophilic cytoplasm",
          "More abundant reddish-purple azurophilic (primary) granules",
          "Paranuclear Golgi zone",
          "Eccentric nucleus containing a nucleolus",
        ],
        biopsy: [
          "Larger than a myeloblast with a similar nucleus but more abundant granular cytoplasm",
          "Located like the myeloblast: near bony spicules or arterioles",
        ],
        clue: "In reactive eosinophilia, eosinophil promyelocytes show a persistent nucleolus, paranuclear Golgi zone, bright primary granules and a few eosinophilic granules.",
        photos: [
          P("fig-10-12b-promyelocyte.jpg", "Promyelocyte (arrow) surrounded by maturing neutrophil precursors", "Aspirate"),
          P("fig-10-13-promyelocyte.jpg", "Promyelocyte with two lymphocytes in a normal aspirate", "Aspirate"),
        ],
      },
      {
        id: "myelocyte",
        name: "Myelocyte",
        size: "10-20 µm",
        cartoon: "myelocyte.svg",
        features: [
          "Medium to large cell",
          "Nucleus has no nucleolus and shows some chromatin condensation",
          "Cytoplasm pinker (more acidophilic) than in the promyelocyte",
          "Contains azurophilic granules (now staining less strongly) and finer neutrophilic granules",
          "Golgi zone not conspicuous; if present it may slightly indent the nucleus",
        ],
        biopsy: [
          "Smaller than a promyelocyte and farther from the bone surface",
          "Granular cytoplasm; oval nucleus without an apparent nucleolus",
        ],
        photos: [P("fig-10-14-myelocyte-erythroblasts.jpg", "A myelocyte and three intermediate erythroblasts (May-Grunwald-Giemsa)", "Aspirate")],
      },
      {
        id: "metamyelocyte",
        name: "Metamyelocyte",
        size: "10-12 µm",
        cartoon: "metamyelocyte.svg",
        features: [
          "Resembles a myelocyte",
          "Granular, acidophilic (pink) cytoplasm",
          "Indented or U-shaped nucleus",
        ],
        biopsy: ["Similar to a myelocyte and similarly situated, but with an indented or U-shaped nucleus"],
      },
      {
        id: "band-neutrophil",
        name: "Band form",
        size: "Medium-sized",
        cartoon: "band-neutrophil.svg",
        features: [
          "Granular pink cytoplasm",
          "Band-shaped nucleus",
          "Coarsely clumped chromatin",
        ],
        biopsy: ["Located some distance from bony spicules or arterioles, with coarsely clumped chromatin in a band-shaped nucleus"],
        photos: [P("fig-10-19-macrophage-eos-myelocyte-bands.jpg", "Two neutrophil band forms beside a debris-laden macrophage and an eosinophil myelocyte", "Aspirate")],
      },
      {
        id: "segmented-neutrophil",
        name: "Segmented neutrophil",
        size: "Medium-sized",
        cartoon: "segmented-neutrophil.svg",
        features: [
          "Granular pink cytoplasm",
          "Segmented (lobulated) nucleus",
          "Chromatin coarsely clumped, most obviously in the mature cell",
        ],
        biopsy: ["Lobulated nucleus with coarsely clumped chromatin, far from bone and arterioles"],
      },
      {
        id: "eosinophil",
        name: "Eosinophil lineage",
        size: "From myelocyte stage",
        cartoon: "eosinophil.svg",
        features: [
          "Recognizable from the myelocyte stage onward",
          "Scattered at random, unlike neutrophil precursors",
          "Myeloperoxidase and Sudan black B positive; the eosinophil granules look hollow",
          "Naphthol AS-D chloroacetate esterase negative in normal eosinophils; PAS: cytoplasm positive, granules negative",
        ],
        extra: ["Mature eosinophil: bilobed nucleus and large, round, uniform orange-red granules"],
        photos: [P("fig-10-19-macrophage-eos-myelocyte-bands.jpg", "Eosinophil myelocyte (with a macrophage and two band forms)", "Aspirate")],
      },
      {
        id: "basophil",
        name: "Basophil lineage",
        size: "From myelocyte stage",
        cartoon: "basophil.svg",
        features: [
          "Recognizable from the myelocyte stage onward; the normal marrow distribution is not known",
          "Very few: about 0.3% of marrow cells",
          "Granules stain with toluidine blue; PAS may show large irregular positive blocks in the cytoplasm",
          "Basophil myelocytes have myeloperoxidase-positive granules; normal mature basophils do not",
        ],
        extra: ["Mature basophil: coarse dark purple-black granules that overlie and hide the nucleus"],
      },
    ],
  },

  /* ============================================================ MONOCYTIC (added) */
  {
    id: "monocytic",
    title: "Monocytic lineage",
    blurb: "Monoblast, promonocyte, monocyte and macrophage",
    summary: [
      "Monocytes and macrophages are a minor population in normal marrow: about 1% monocytes in one series (range 0.4% to 1.7%)",
      "Monoblasts and promonocytes are not seen in appreciable numbers in normal marrow, so their morphology is learned from reactive and neoplastic marrows",
      "Cytochemistry: alpha-naphthyl acetate and butyrate esterase positive (butyrate is more specific); myeloperoxidase granules are finer and fewer than in neutrophils",
      "Alternative to cytochemistry: CD14 and CD64 immunophenotyping",
      "Why it matters: myeloblasts, monoblasts and promonocytes are all counted as blasts or blast equivalents in CMML, and acute monocytic leukemia requires 80% or more monocytic cells (monoblasts and/or promonocytes); mature monocytes are not counted",
    ],
    note: "The chapter says little about monoblasts and promonocytes. The stage descriptions below are added from standard hematology references and the cartoons are generic. No photographs are shown here because the chapter has none; add your own through the photos field in data.ts.",
    compare: [
      { stage: "Monoblast", size: "Large", nucleus: "Round-oval, lacy chromatin, prominent nucleoli", cytoplasm: "Abundant, gray-blue" },
      { stage: "Promonocyte", size: "Large", nucleus: "Folded or indented, delicate chromatin", cytoplasm: "Gray-blue, fine granules" },
      { stage: "Monocyte", size: "12-20 µm", nucleus: "Convoluted, lacy, no nucleolus", cytoplasm: "Ground-glass gray-blue, vacuoles" },
      { stage: "Macrophage", size: "Very large", nucleus: "Round-oval", cytoplasm: "Pale, vacuolated, debris" },
    ],
    stages: [
      {
        id: "monoblast",
        name: "Monoblast",
        size: "Large",
        cartoon: "monoblast.svg",
        added: true,
        features: [
          "Large cell with a round to oval nucleus",
          "Fine, lacy chromatin",
          "One or more prominent nucleoli",
          "Abundant, moderately basophilic gray-blue cytoplasm; occasional vacuoles or fine azurophilic granules",
        ],
        biopsy: ["Looks like other blasts on H&E; IHC (CD64, CD68, lysozyme, CD163) and CD34/CD117 help to place it"],
        clue: "Counted as a blast.",
      },
      {
        id: "promonocyte",
        name: "Promonocyte",
        size: "Large",
        cartoon: "promonocyte.svg",
        added: true,
        features: [
          "Nucleus folded, indented or convoluted",
          "Delicate chromatin; nucleolus variable",
          "Gray-blue cytoplasm with fine azurophilic (\"dust-like\") granules and some vacuoles",
        ],
        clue: "Counted as a blast equivalent; the open chromatin and nucleoli separate it from a mature monocyte.",
      },
      {
        id: "monocyte",
        name: "Monocyte",
        size: "12-20 µm",
        cartoon: "monocyte.svg",
        added: true,
        features: [
          "Convoluted, folded or kidney-shaped (\"brain-like\") nucleus",
          "Lacy chromatin, no nucleolus",
          "Abundant gray-blue ground-glass cytoplasm with fine dusty granules and vacuoles",
          "Alpha-naphthyl acetate and butyrate esterase positive; CD14 and CD64 positive",
        ],
        clue: "Not counted as a blast, even when increased.",
      },
      {
        id: "macrophage",
        name: "Macrophage",
        size: "Very large",
        cartoon: "macrophage.svg",
        features: [
          "Seen as isolated cells or in relation to erythroid islands",
          "May contain cellular debris or hemosiderin; Perls stain positive",
          "Esterase positive (alpha-naphthyl acetate and butyrate)",
        ],
        extra: ["Round-oval nucleus and abundant pale, often vacuolated cytoplasm"],
        photos: [P("fig-10-19-macrophage-eos-myelocyte-bands.jpg", "Debris-laden macrophage", "Aspirate")],
      },
    ],
  },

  /* ============================================================ MEGAKARYOCYTIC */
  {
    id: "megakaryocytic",
    title: "Megakaryocytic lineage",
    blurb: "Immature, mature and late megakaryocytes",
    summary: [
      "All recognizable megakaryocytes are large, polyploid cells; the smallest recognizable cells are already 30 µm or more",
      "Irregularly distributed; they lie near sinusoids with part of the cytoplasm touching the sinusoid wall",
      "Counting is subjective and depends on film quality. In normal sections there are usually 3 to 6 per intertrabecular space; clusters of 3 or more are not normal",
      "Small clusters of up to 2 cells (occasionally 3) can occur",
      "Cytoplasm may contain intact cells of other lineages (emperipolesis): physiologic, but may be exaggerated in disease",
      "Crush artifact in aspirates can fragment nuclei or extrude parts of them",
      "Best shown by IHC: CD61 (platelet glycoprotein IIIa) or CD41 (glycoprotein IIb)",
    ],
    compare: [
      { stage: "Immature", size: "30 µm or more", nucleus: "High N:C ratio", cytoplasm: "Basophilic, many blebs" },
      { stage: "Mature", size: "Up to 160 µm", nucleus: "Lobulated", cytoplasm: "Pink-lilac granular, platelets budding" },
      { stage: "Late", size: "Like immature", nucleus: "Pyknotic, almost bare", cytoplasm: "Thin rim" },
    ],
    stages: [
      {
        id: "immature-megakaryocyte",
        name: "Immature megakaryocyte",
        size: "30 µm or more",
        cartoon: "immature-megakaryocyte.svg",
        features: [
          "The smallest recognizable megakaryocytes",
          "High nuclear-to-cytoplasmic ratio",
          "Basophilic cytoplasm with many cytoplasmic blebs",
        ],
        biopsy: ["Early megakaryocytes are harder to spot because they are not much bigger than other marrow cells; IHC (CD61, CD41) finds them easily"],
        clue: "Cells smaller than 30 µm (micromegakaryocytes) are not seen in healthy young adults.",
        photos: [P("fig-10-16a-immature-megakaryocyte.jpg", "Immature megakaryocyte", "Aspirate")],
      },
      {
        id: "mature-megakaryocyte",
        name: "Mature megakaryocyte",
        size: "Up to 160 µm",
        cartoon: "mature-megakaryocyte.svg",
        features: [
          "Very large cell with a lobulated nucleus",
          "Abundant pink or lilac granular cytoplasm",
          "Irregular, scalloped cytoplasmic border; platelets may be seen budding from the surface",
        ],
        biopsy: [
          "Easily recognized by size and lobulated nuclei",
          "Giemsa shows platelet demarcation zones; PAS stains the glycogen-rich pink cytoplasm",
          "Variation in size and lobulation in a section is partly due to sectioning of a large 3-D cell",
        ],
        photos: [
          P("fig-10-16b-mature-megakaryocyte.jpg", "Mature megakaryocyte", "Aspirate"),
          P("fig-10-18-megakaryocytes-biopsy.jpg", "Three megakaryocytes in a trephine section; differences in size and lobulation reflect sectioning", "Trephine biopsy"),
        ],
      },
      {
        id: "late-megakaryocyte",
        name: "Late megakaryocyte (bare nucleus)",
        size: "Similar to an immature megakaryocyte",
        cartoon: "late-megakaryocyte.svg",
        features: [
          "Almost all cytoplasm has been shed as platelets",
          "Pyknotic nucleus with a thin rim of cytoplasm",
        ],
        biopsy: ["Readily recognized as an apparently bare nucleus that is larger and more pyknotic than the nuclei of other cells of similar size"],
        photos: [P("fig-10-17-late-megakaryocyte.jpg", "Late megakaryocyte: an almost bare nucleus, with the cytoplasm shed as platelets", "Aspirate")],
      },
    ],
  },

  /* ============================================================ LYMPHOID */
  {
    id: "lymphoid",
    title: "Lymphoid cells and plasma cells",
    blurb: "Lymphocytes, immature lymphoid cells (hematogones) and plasma cells",
    summary: [
      "Aspirate: normal adult lymphocytes are small and mature, like those in blood; use the first few drops to avoid dilution by blood",
      "Children have more lymphocytes than adults, including immature forms (hematogones)",
      "Trephine: lymphocytes are mainly interstitial and fewer than in aspirates; about 10% of nucleated cells in one study",
      "T cells outnumber B cells (T:B about 6:1 in one study, 4:1 to 5:1 in another)",
      "Lymphoid aggregates become more frequent with age (7 of 54 elderly subjects in one study), often with more mast cells",
      "Aggregates are seen best in sections, only occasionally in crushed-particle films, and do not raise the lymphocyte count in wedge films",
    ],
    compare: [
      { stage: "Mature lymphocyte", size: "Small", nucleus: "Round, dense", cytoplasm: "Scant, pale blue" },
      { stage: "Hematogone", size: "Larger", nucleus: "Diffuse chromatin, nucleolus may show", cytoplasm: "Scant, high N:C" },
      { stage: "Plasma cell", size: "Medium", nucleus: "Eccentric, clock-face", cytoplasm: "Deep blue, hof" },
    ],
    stages: [
      {
        id: "lymphocyte",
        name: "Small mature lymphocyte",
        size: "Small",
        cartoon: "lymphocyte.svg",
        features: [
          "Resembles the lymphocyte of peripheral blood",
          "About 15% of marrow cells in one adult series (range 7% to 23%)",
        ],
        biopsy: ["Interstitial; reactive lymphoid aggregates are normal, especially in older people"],
        clue: "Reactive lymphoid aggregates can be mistaken for lymphoma infiltrates.",
      },
      {
        id: "hematogone",
        name: "Immature lymphoid cell (hematogone)",
        size: "Larger than a mature lymphocyte",
        cartoon: "hematogone.svg",
        features: [
          "Ranges from a slightly larger lymphocyte, sometimes with a visible nucleolus, to a cell indistinguishable from a lymphoblast",
          "High nuclear-to-cytoplasmic ratio, diffuse chromatin, nucleoli",
          "Seen even in healthy children, such as marrow donors; may reach 20% to 30% of cells",
        ],
        clue: "Told from leukemic cells by the full spectrum from lymphoblast to mature lymphocyte; normal hematopoiesis is not displaced.",
      },
      {
        id: "plasma-cell",
        name: "Plasma cell",
        size: "Medium-sized",
        cartoon: "plasma-cell.svg",
        features: [
          "Infrequent: about 0.5% of marrow cells (range 0% to 1%)",
          "Preferentially pericapillary; occasional binucleate forms",
          "Russell bodies (large, homogeneous round immunoglobulin inclusions) may occur",
          "Strong diffuse PAS positivity and strong acid phosphatase reactivity",
        ],
        extra: ["Eccentric nucleus with clock-face chromatin, deep blue cytoplasm, perinuclear clear zone (hof)"],
        biopsy: ["Pericapillary in sections (Giemsa or IHC for confirmation)"],
        clue: "Osteoblasts mimic plasma cells: slightly larger, with more voluminous cytoplasm and a Golgi zone not immediately next to the nucleus.",
        photos: [
          P("fig-10-23-plasma-cell.jpg", "Plasma cell, a promyelocyte and several erythroid precursors", "Aspirate"),
          P("fig-10-25-pericapillary-plasma-cells.jpg", "Two plasma cells next to a capillary", "Aspirate"),
          P("fig-10-26-pericapillary-plasma-cells-biopsy.jpg", "Pericapillary plasma cells in a trephine section", "Trephine biopsy"),
          P("fig-10-24-russell-body.jpg", "Plasma cell containing a Russell body (Giemsa, trephine)", "Trephine biopsy"),
        ],
      },
    ],
  },

  /* ============================================================ OTHER */
  {
    id: "other",
    title: "Other normal cells",
    blurb: "Mast cells, osteoclasts, osteoblasts, stroma and extraneous tissue",
    summary: [
      "Monocytes, macrophages, mast cells and osteoclasts are myeloid-lineage cells present in small, variable numbers",
      "Stromal cells in aspirates: fat cells and reticulum cells; capillaries appear as parallel rows of fusiform cells",
      "Fat cells, capillaries and sinusoids are easy to recognize in sections",
    ],
    stages: [
      {
        id: "mast-cell",
        name: "Mast cell",
        size: "Round cell",
        cartoon: "mast-cell.svg",
        features: [
          "Infrequent but easy to spot in aspirates",
          "Round or oval central nucleus; cytoplasm packed with brightly staining purple granules (a minority are more fusiform)",
          "Hard to recognize on H&E; obvious on Giemsa (purple granules)",
          "Located mostly beside bone and around arterioles, with a few scattered through the marrow",
          "Highlighted by toluidine blue, Leder (naphthol AS-D chloroacetate esterase) or mast cell tryptase IHC",
        ],
        photos: [P("fig-10-20-mast-cell.jpg", "Mast cell in an aspirate from a healthy volunteer", "Aspirate")],
      },
      {
        id: "osteoclast",
        name: "Osteoclast",
        size: "Very large",
        cartoon: "osteoclast.svg",
        features: [
          "Large, generally multinucleated cell with heavily granulated cytoplasm",
          "Nuclei oval and very uniform; each has a single lilac nucleolus",
          "Few in adult aspirates, more in children",
          "TRAP positive (also useful in the work-up of hairy cell leukemia)",
        ],
        biopsy: ["Multinucleated cells adjacent to bone; mononuclear forms are recognized from position and cytology"],
        photos: [
          P("fig-10-21-osteoclast-aspirate.jpg", "Normal osteoclast", "Aspirate"),
          P("fig-10-22-osteoclast-biopsy.jpg", "Osteoclast beside a bony spicule (child)", "Trephine biopsy"),
        ],
      },
      {
        id: "osteoblast",
        name: "Osteoblast",
        size: "Slightly larger than a plasma cell",
        cartoon: "osteoblast.svg",
        features: [
          "Small numbers in normal aspirates; more in children",
          "Distinguished from plasma cells by slightly larger size, more voluminous cytoplasm and a Golgi zone not immediately adjacent to the nucleus",
          "May occur in clumps (a mimic of tumor cells)",
        ],
        biopsy: ["Recognized by their position lining bone and by cytologic features"],
        photos: [
          P("fig-10-27-osteoblasts-aspirate.jpg", "Cluster of osteoblasts (aspirate from a child)", "Aspirate"),
          P("fig-10-28-osteoblasts-bone-lining.jpg", "Osteoblasts lining bone", "Trephine biopsy"),
        ],
      },
    ],
  },
];

export const extraneous = {
  title: "Extraneous cells and tissue (not marrow)",
  items: [
    "Aspirates: epithelial and endothelial cells introduced during the procedure",
    "Trephine sections: epidermis, sweat glands and sebaceous glands",
    "Clumps of these cells can be mistaken for tumor cells; check the clinical and procedural context",
  ],
};

/* ------------------------------------------------------------------ stains */

export const cytochem: { stain: string; normal: string; use: string }[] = [
  { stain: "Perls Prussian blue", normal: "Hemosiderin in macrophages and developing erythroid cells", use: "Do on every aspirate; unreliable on decalcified sections" },
  { stain: "Myeloperoxidase / Sudan black B", normal: "Neutrophil lineage (fine granules in some blasts, all primary and secondary granules from the promyelocyte); eosinophils (hollow granules); basophil myelocytes; monocytes (finer, fewer granules)", use: "IHC or flow is now more sensitive; negative in congenital deficiency" },
  { stain: "Naphthol AS-D chloroacetate esterase (specific esterase)", normal: "Neutrophils and precursors from promyelocyte; mast cells; normal eosinophils negative", use: "Leder stain on sections; highlights neutrophil lineage and mast cells" },
  { stain: "Alpha-naphthyl acetate esterase (non-specific)", normal: "Monocytes, macrophages, megakaryocytes and platelets; many T lymphocytes positive; normal neutrophils and erythroblasts negative", use: "Alternative: CD14 and CD64 (monocytic), CD42 and CD61 (megakaryocytic)" },
  { stain: "Alpha-naphthyl butyrate esterase", normal: "Monocytes, precursors and macrophages; some T cells", use: "More specific for monocytes than acetate esterase" },
  { stain: "Toluidine blue", normal: "Mast cell and basophil granules", use: "Metachromatic granules" },
  { stain: "PAS", normal: "Neutrophils (strongest when mature); plasma cells strongly diffuse; megakaryocytes and platelets; monocytes variable; erythroblasts negative", use: "Little help in normal sections; highlights megakaryocytes and plasma cells" },
  { stain: "Acid phosphatase", normal: "Positive in most cells: neutrophils, macrophages, megakaryocytes; plasma cells strongly", use: "Redundant in acute leukemia work-up when immunophenotyping is available" },
  { stain: "TRAP (tartrate-resistant acid phosphatase)", normal: "Osteoclasts", use: "Still used for hairy cell leukemia; also doable by IHC on sections" },
  { stain: "Reticulin (Gomori or Gordon-Sweet)", normal: "Grade 0 to 1 (some grade 2), around arterioles and bone", use: "Routine on trephines; key in myeloproliferative neoplasms" },
  { stain: "Martius scarlet blue; Congo red", normal: "Normally negative (no collagen, no amyloid)", use: "Collagen / fibrin; amyloid shows apple-green birefringence" },
];

export const stainPhoto: Photo = { file: "fig-10-29-reticulin.jpg", caption: "Reticulin stain in a healthy volunteer: grade 2 reticulin (Bauermeister grading)", kind: "Special stain" };

/* ------------------------------------------------------------------ normal variants (Table 10-4) */

export const variants: { feature: string; young: string; old: string }[] = [
  { feature: "Binucleate erythroblasts", young: "12 of 42 people; 1-2% of cells", old: "" },
  { feature: "Nuclear lobulation", young: "3 of 42; 1%", old: "" },
  { feature: "Detached nuclear fragments (Howell-Jolly-like)", young: "3 of 42; 1%", old: "3 of 30; under 10%" },
  { feature: "Irregular nuclear membrane", young: "5 of 42; 1-2%", old: "" },
  { feature: "Cytoplasmic bridging", young: "21 of 42; 1-6%", old: "" },
  { feature: "Vacuolated, irregular or poorly hemoglobinized cytoplasm", young: "31 of 42; 1-7%", old: "3 of 30; under 10%" },
  { feature: "Basophilic stippling", young: "8 of 42; 1-3%", old: "19 of 30; under 10%" },
  { feature: "Macronormoblastic maturation", young: "not seen", old: "18 of 30; under 10%" },
  { feature: "Hypolobated megakaryocytes", young: "15 of 50; 1-2%", old: "45 of 54; 1-5%" },
  { feature: "Multinucleated megakaryocytes", young: "4 of 50; 1-2%", old: "25 of 54; 1-3%" },
  { feature: "Giant megakaryocytes", young: "not seen", old: "5 of 54; 1-4%" },
  { feature: "Mononuclear micromegakaryocytes", young: "not seen", old: "5 of 54; 1-2%" },
];
export const variantsNote =
  "Not (or rarely) seen in healthy people, so they point to disease: agranular neutrophils, acquired Pelger-Huet anomaly and ring sideroblasts. Micromegakaryocytes (under 30 µm) were not seen in healthy young subjects but were reported in elderly subjects without hematologic disease.";

/* ------------------------------------------------------------------ pearls & pitfalls */

export const pearls = {
  aspirate: {
    pearls: [
      "Know every normal cell in the marrow, including the rare ones",
      "Read the aspirate with the clinical history, the blood count and the blood film",
      "The aspirate must be particulate to be valid",
      "A differential count greatly helps to detect a minor abnormal population",
    ],
    pitfalls: [
      "Hematogones misread as leukemic lymphoblasts",
      "Osteoclasts mistaken for pathologic cells; osteoblasts mistaken for abnormal plasma cells",
      "Crushed erythroid cells or osteoblast clumps mistaken for tumor cells",
      "Sweat gland or other extraneous tissue mistaken for tumor",
      "Poorly fixed erythroblasts (nuclear contents leaking into the cytoplasm) mistaken for dyserythropoiesis; anticoagulated marrow stored before films are made may show nuclear lobulation",
    ],
  },
  trephine: {
    pearls: [
      "Know the histology of normal bone marrow and the artifacts that complicate it",
      "Specimens must be large enough, well fixed before processing, and cut thin enough to see single cells",
      "Interpret sections in light of age, clinical features and the aspirate",
    ],
    pitfalls: [
      "Reactive lymphoid aggregates mistaken for lymphoma infiltrates",
      "Dermis fragments pushed into the specimen, or tissue from another patient, taken for pathology",
      "A biopsy taken at the wrong angle (subcortical marrow only) read as hypocellular or fibrotic; twisting artifact read as fibrosis",
      "Reading normal cellularity without adjusting for age",
    ],
  },
};

export const sourceNote =
  "Content summarized from Bain BJ, The Normal Bone Marrow, Chapter 10 in Jaffe ES et al., Hematopathology (Part II: Normal and Reactive Conditions of Hematopoietic Tissues). Photographs are reproduced from that chapter; the cartoons are original drawings. Material marked \"Added\" (monoblast, promonocyte, monocyte morphology, and a few other details) is not from the chapter. Educational use only; not a substitute for the current WHO classification or institutional protocols.";
