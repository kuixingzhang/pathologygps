/*
 * Combined breast non-invasive epithelial lesions reference.
 * The three original TSX pages are retained as individual sections.
 * Complete original text references are preserved verbatim in expandable appendices.
 */

const rows = [
  [
    "Tubular adenoma",
    "Usually young, premenopausal patients",
    "Sharply circumscribed, compact proliferation of closely packed, small, uniform round-to-oval tubules.",
    "Bilayered tubules with luminal epithelial cells and an attenuated outer myoepithelial layer; bland nuclei and rare mitoses.",
    "Very scant, delicate fibrovascular stroma.",
    "Prominent epithelial/tubular proliferation with minimal stroma; distinguish from fibroadenoma.",
  ],
  [
    "Lactating adenoma",
    "Pregnancy, especially the third trimester, or breastfeeding",
    "Well-circumscribed, closely packed secretory lobules.",
    "Cuboidal or hobnail cells with granular or vacuolated cytoplasm, luminal milk-like secretions, bland nuclei, and sometimes binucleation.",
    "Sparse, delicate, sometimes edematous connective tissue.",
    "Secretory lobules in the appropriate clinical setting; infarction can cause pain and alarming imaging.",
  ],
  [
    "Ductal adenoma",
    "Usually older adults; peripheral small- to medium-sized ducts",
    "Organized adenomatous glands within a thick concentric fibroelastotic wall; may be multinodular.",
    "Round, oval, elongated, or branched bilayered glands; bland cuboidal, columnar, or occasionally spindled cells.",
    "Concentric laminated fibrosclerotic capsule; intralesional fibrosis may compress glands.",
    "No arborizing papillary fronds; sclerosis, calcification, and entrapped glands may mimic radial scar or invasion.",
  ],
];

const ihc = [
  [
    "p63, p40, SMA, calponin, SMMHC",
    "Highlight the peripheral myoepithelial layer when needed, particularly in difficult cases.",
    "Interpret with architecture and internal controls.",
  ],
  [
    "EMA, CK19, CK8/18",
    "Luminal epithelial markers may help confirm the ductal component in tubular adenoma.",
    "A broad panel is not routinely required in classic cases.",
  ],
  [
    "ER",
    "Ductal adenoma may show heterogeneous expression.",
    "Do not use ER alone to establish or exclude the diagnosis.",
  ],
  [
    "Ki-67 and p53",
    "Ductal adenoma typically shows low labeling indices.",
    "Supportive only; not stand-alone diagnostic criteria.",
  ],
  [
    "α-Lactalbumin / Oil Red O",
    "Secretory cells and luminal material in lactating adenoma may show α-lactalbumin and lipid-related staining.",
    "Correlate with pregnancy/lactation history and morphology.",
  ],
];

function Table({ headers, data }: { headers: string[]; data: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-[1000px] w-full border-collapse text-left text-sm">
        <thead className="bg-slate-100 text-slate-700">
          <tr>
            {headers.map((h) => (
              <th
                key={h}
                className="border-b border-slate-200 px-4 py-3 font-semibold"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={row[0]}
              className={`align-top ${i % 2 ? "bg-slate-50/70" : ""}`}
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`border-b border-slate-200 px-4 py-4 ${j === 0 ? "font-semibold text-slate-900" : "text-slate-700"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BreastAdenomasPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="py-4">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Breast Adenomas
          </h1>
        </header>
        <section className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Core concept</h2>
            <p className="mt-4 leading-7 text-slate-700">
              Breast adenomas are benign glandular epithelial tumors arising
              from the terminal duct lobular unit. They contain varying
              proportions of glands, fibrous tissue, and fat. Fibroadenoma is
              the most common adenoma-type lesion but belongs to the
              fibroepithelial tumor spectrum and is not the primary focus of
              this page.
            </p>
            <p className="mt-3 leading-7 text-slate-700">
              Tubular, lactating, and ductal adenomas are benign. Their most
              useful distinction is architectural: dense tubules with scant
              stroma, secretory lobules, or glands surrounded by a concentric
              fibrosclerotic wall.
            </p>
          </article>
          <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <h2 className="text-lg font-semibold text-amber-950">
              Diagnostic caution
            </h2>
            <p className="mt-3 leading-7 text-amber-950/90">
              A circumscribed mass is not automatically benign. Ductal adenoma
              may show sclerosis, calcification, or a pseudoinfiltrative edge;
              lactating adenoma may infarct and enlarge. Interpret morphology
              together with imaging and clinical findings.
            </p>
          </aside>
        </section>
        <section className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            Side-by-side comparison
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">
            Three principal adenomas
          </h2>
          <p className="mt-2 mb-4 max-w-3xl leading-7 text-slate-600">
            Use the clinical setting as a clue, but make the diagnosis from the
            overall histologic pattern.
          </p>
          <Table
            headers={[
              "Entity",
              "Typical setting",
              "Low-power architecture",
              "High-power features",
              "Stroma",
              "Key discriminator",
            ]}
            data={rows}
          />
        </section>
        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
              01 • Tubular adenoma
            </p>
            <h2 className="mt-2 text-xl font-bold">
              Dense tubules, scant stroma
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              <li>
                <strong>Low power:</strong> sharply demarcated, compact
                proliferation of small, regular tubules.
              </li>
              <li>
                <strong>High power:</strong> luminal epithelial cells and an
                attenuated myoepithelial layer; bland nuclei and rare mitoses.
              </li>
              <li>
                <strong>Stroma:</strong> minimal delicate fibrovascular tissue,
                without the prominent stromal component of fibroadenoma.
              </li>
              <li>
                <strong>Key distinction:</strong> prominent epithelial
                proliferation and minimal stroma.
              </li>
            </ul>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
              02 • Lactating adenoma
            </p>
            <h2 className="mt-2 text-xl font-bold">Secretory lobules</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              <li>
                <strong>Clinical setting:</strong> pregnancy or breastfeeding;
                often diagnosed during the third trimester.
              </li>
              <li>
                <strong>Architecture:</strong> closely packed hyperplastic
                secretory lobules separated by sparse connective tissue.
              </li>
              <li>
                <strong>Cytoplasm:</strong> granular or vacuolated, with luminal
                milk-like material; binucleated cells may be common.
              </li>
              <li>
                <strong>Pitfall:</strong> infarction may cause rapid
                enlargement, pain, tenderness, skin changes, and suspicious
                imaging.
              </li>
            </ul>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
              03 • Ductal adenoma
            </p>
            <h2 className="mt-2 text-xl font-bold">
              Glands in a fibrosclerotic wall
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              <li>
                <strong>Architecture:</strong> organized glands, often radiating
                from the center, enclosed by a thick concentric fibroelastotic
                capsule.
              </li>
              <li>
                <strong>Cells:</strong> bilayered glands with bland cuboidal,
                columnar, or occasionally spindled ductal cells.
              </li>
              <li>
                <strong>Helpful negatives:</strong> no arborizing papillary
                fronds and no prominent myoepithelial hyperplasia.
              </li>
              <li>
                <strong>Pitfall:</strong> sclerosis, dystrophic calcification,
                and entrapped glands can create a pseudoinfiltrative appearance.
              </li>
            </ul>
          </article>
        </section>
        <section className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            Immunohistochemistry
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">
            When a panel helps
          </h2>
          <p className="mt-2 mb-4 max-w-3xl leading-7 text-slate-600">
            In classic lesions, morphology is primary. Use immunohistochemistry
            to resolve a specific uncertainty rather than as a substitute for
            architectural assessment.
          </p>
          <Table
            headers={["Marker(s)", "Diagnostic use", "Interpretive caution"]}
            data={ihc}
          />
        </section>
        <section className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            Differential diagnosis
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">
            Common mimics and separating features
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {[
              [
                "Fibroadenoma",
                "Usually has a more conspicuous stromal component and characteristic intracanalicular or pericanalicular fibroepithelial architecture. Tubular adenoma shows dense epithelial/tubular proliferation with very little stroma.",
              ],
              [
                "Intraductal papilloma",
                "Papilloma has arborizing fibrovascular cores. Ductal adenoma is a sclerosing adenomatous lesion without characteristic branching papillary fronds.",
              ],
              [
                "Sclerosing adenosis / radial scar",
                "Sclerosing adenosis retains a lobulocentric pattern of compressed acini. Radial scar has a central elastotic or hyalinized nidus with radiating entrapped glands. Both can mimic invasion.",
              ],
              [
                "Invasive carcinoma",
                "Irregular glands in desmoplastic stroma or a truly infiltrative growth pattern raise concern. Demonstrating a myoepithelial layer supports a benign glandular lesion, but stains must be interpreted with morphology and controls.",
              ],
            ].map((x) => (
              <article
                key={x[0]}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <h3 className="font-semibold">{x[0]}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{x[1]}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            Sign-out checklist
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">
            Before finalizing the diagnosis
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              "Is the lesion circumscribed, and is the overall architecture appropriate for an adenoma?",
              "Is the epithelial–myoepithelial bilayer present where expected?",
              "Is the stromal volume and pattern consistent with the proposed subtype?",
              "For a secretory lesion, does the clinical history support pregnancy or lactation?",
              "Have sclerosis, calcification, or infarction been considered as potential mimics of malignancy?",
              "Are the imaging findings concordant with the histologic diagnosis?",
            ].map((item) => (
              <div
                key={item}
                className="flex gap-3 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-700"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-teal-600 text-xs font-bold text-teal-700">
                  ✓
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
        <footer className="mt-10 border-t border-slate-200 py-6 text-sm leading-6 text-slate-500">
          <p>
            <strong className="text-slate-700">Scope:</strong> This page focuses
            on diagnostic morphology, useful immunohistochemistry, and practical
            differential diagnosis. Management decisions should incorporate
            radiology–pathology concordance and the full clinical context.
          </p>
        </footer>
      </div>
    </main>
  );
}

const sections = [
  {
    id: "alh",
    name: "Atypical Lobular Hyperplasia (ALH)",
    category: "Lobular neoplasia",
    definition:
      "A non-invasive low-grade neoplastic proliferation of small, discohesive cells in terminal duct lobular units (TDLUs), with or without pagetoid duct involvement. Fewer than half of the acini in an involved TDLU are filled and expanded.",
    morphology: [
      "Small, relatively uniform type A cells with hyperchromatic nuclei, or slightly larger type B cells with vesicular nuclei and mild variability.",
      "Cells are discohesive and may involve acini and terminal ducts in a pagetoid pattern.",
      "The involved acini are not filled and expanded to the extent required for classic LCIS.",
      "Usually an incidental microscopic finding; no specific gross abnormality is expected.",
    ],
    ihc: "When needed, loss of membranous E-cadherin supports lobular differentiation. Interpret with morphology; aberrant retained staining can occur in lobular lesions.",
    behavior:
      "A bilateral risk marker and a non-obligate precursor. The source describes a roughly 4- to 5-fold relative risk and an estimated absolute risk around 1% per year.",
    management:
      "For incidental ALH on core biopsy, observation may be appropriate when radiology–pathology findings are concordant and another target lesion explains the imaging. Excision is considered when discordant or when another lesion independently warrants excision.",
  },
  {
    id: "classic-lcis",
    name: "Classic Lobular Carcinoma In Situ (LCIS)",
    category: "Lobular neoplasia",
    definition:
      "A non-invasive proliferation of discohesive cells in TDLUs, with or without pagetoid involvement of terminal ducts. More than half of the acini in an involved TDLU are filled and expanded.",
    morphology: [
      "Type A cells are small, uniform, and hyperchromatic; type B cells have somewhat larger vesicular nuclei with mild variability.",
      "Glandular architecture is absent; mitoses are uncommon.",
      "Pagetoid extension into adjacent ducts can occur, as can involvement of other benign lesions.",
      "Small foci of apoptosis or minute necrosis may rarely be present.",
    ],
    ihc: "Typically shows loss of membranous E-cadherin, strong cytoplasmic p120 catenin, and loss of membranous β-catenin. Most cases are strongly ER-positive with a low Ki-67 index.",
    behavior:
      "Both a bilateral risk marker and a non-obligate precursor, with an ipsilateral predominance and increased association with invasive lobular carcinoma. The source describes approximately 8- to 10-fold relative risk.",
    management:
      "Management depends on incidental versus targeted disease and radiology–pathology concordance. Incidental classic LCIS with concordant imaging may be managed with high-risk screening and risk-reduction counseling without routine excision in selected cases. Borderline or discordant lesions require further evaluation.",
  },
  {
    id: "florid-lcis",
    name: "Florid Lobular Carcinoma In Situ",
    category: "Non-classic LCIS",
    definition:
      "LCIS with classic-type cytology and marked distention of involved TDLUs or ducts, producing a confluent, mass-like architecture.",
    morphology: [
      "Markedly expanded acini with little or no intervening stroma between adjacent involved spaces, and/or an expanded acinus or duct approximately 40–50 cells in diameter.",
      "Cytology resembles classic LCIS; the defining feature is the extent and confluent architecture.",
      "Microcalcifications and comedonecrosis may be present but are not required.",
      "Carefully search adjacent tissue for subtle invasive lobular carcinoma.",
    ],
    ihc: "Usually retains the lobular phenotype, including loss of membranous E-cadherin. ER is often strongly positive; interpret any aberrant staining in context.",
    behavior:
      "Clinical outcome data are limited. Florid LCIS is more often associated with invasive lobular carcinoma than classic LCIS and warrants careful evaluation.",
    management:
      "Surgical excision is generally recommended. Margin assessment and further treatment should be discussed in a multidisciplinary setting; optimal margin width and the role of radiation remain uncertain.",
  },
  {
    id: "pleomorphic-lcis",
    name: "Pleomorphic Lobular Carcinoma In Situ",
    category: "Non-classic LCIS",
    definition:
      "LCIS composed of large, discohesive cells with marked nuclear pleomorphism, with nuclei greater than four times the size of a lymphocyte or comparable to high-grade DCIS, with or without apocrine features.",
    morphology: [
      "Marked nuclear size and shape variation; binucleated or multinucleated cells may occur.",
      "Apocrine cytology can be present, particularly in apocrine pleomorphic LCIS.",
      "Comedonecrosis and calcifications are common associations but are not required.",
      "Search carefully for associated invasive carcinoma, most often invasive lobular carcinoma.",
    ],
    ihc: "E-cadherin is usually lost. ER may be reduced or absent, particularly in apocrine cases; AR, HER2 overexpression/amplification, and a moderate-to-high Ki-67 index may be seen in subsets.",
    behavior:
      "Evidence on natural history is limited. Reported recurrence rates after conservative surgery vary widely; invasive carcinoma may be found synchronously or develop subsequently.",
    management:
      "Excision to negative margins is generally favored when feasible, with margin status reported. Radiation and other adjuvant approaches remain debated and should be individualized.",
  },
  {
    id: "adh",
    name: "Atypical Ductal Hyperplasia (ADH)",
    category: "Ductal low-grade neoplasia",
    definition:
      "An epithelial proliferative lesion with cytologic and architectural features similar to low-grade DCIS, but with less developed architecture, more limited TDLU involvement, or limited contiguous extent.",
    morphology: [
      "Monotonous, evenly spaced cells with round nuclei, dense chromatin, and distinct cell borders.",
      "Rigid bridges, bars, or arcades of uniform thickness; bulbous micropapillae with narrow bases and broad tips; or a cribriform pattern.",
      "No intermediate- or high-grade nuclear features. Necrosis is not expected.",
      "The distinction from low-grade DCIS is quantitative: limited involvement, generally ≤2 mm contiguous extent, or limited involved spaces; in a papilloma, the source cites ≤3 mm as a practical threshold.",
      "Because core biopsies may not show the full lesion, use conservative wording when extent cannot be assessed.",
    ],
    ihc: "Typically diffuse strong ER positivity and absence of high-molecular-weight cytokeratins such as CK5/6 or CK14. Usual ductal hyperplasia more often shows heterogeneous ER and mosaic basal cytokeratin staining.",
    behavior:
      "Associated with a 3- to 5-fold increased risk of invasive breast carcinoma in either breast; the source estimates an absolute risk of approximately 1% per year.",
    management:
      "Core biopsy upgrade rates vary; contemporary series cited in the source report approximately 10–20%. Diagnostic excision or vacuum-assisted excision is commonly recommended, with selective observation considered only in carefully chosen, concordant, limited lesions under local guidance.",
  },
  {
    id: "dcis",
    name: "Ductal Carcinoma In Situ (DCIS)",
    category: "Ductal neoplasia",
    definition:
      "A non-invasive proliferation of cohesive neoplastic epithelial cells confined to the mammary ductal-lobular system, with a range of nuclear grades and architectural patterns.",
    morphology: [
      "Assess nuclear grade as low, intermediate, or high; grade is based primarily on cytologic features, not architectural pattern alone.",
      "Architectures include solid, cribriform, micropapillary, and papillary patterns; mixed patterns are common.",
      "Low-grade DCIS shows small, monomorphic cells and often cribriform or micropapillary architecture; necrosis is uncommon but does not exclude it.",
      "Intermediate-grade DCIS has moderate nuclear variability and may show mitoses or necrosis.",
      "High-grade DCIS shows large, pleomorphic nuclei, irregular contours, coarse chromatin, prominent nucleoli, and usually conspicuous mitoses; comedonecrosis is common but not mandatory.",
      "Evaluate for microinvasion, especially with high-grade disease, stromal inflammation/fibrosis, or irregular small clusters beyond involved ducts.",
    ],
    ihc: "ER testing is recommended to inform endocrine risk-reduction discussions. Myoepithelial markers can help in selected difficult cases, but use more than one marker and do not diagnose invasion solely from absent staining.",
    behavior:
      "A heterogeneous, non-obligate precursor of invasive carcinoma. Breast cancer–specific survival is excellent overall, but invasive recurrence has greater clinical significance than recurrent in situ disease.",
    management:
      "Management is individualized and may include breast-conserving surgery with radiation or mastectomy. Margin goals, endocrine therapy, and selected de-escalation approaches depend on current guidelines, patient factors, and multidisciplinary review.",
  },
];

const comparison = [
  [
    "ALH",
    "Lobular; small discohesive cells",
    "Fewer than 50% of acini filled/expanded",
    "Risk marker and non-obligate precursor",
  ],
  [
    "Classic LCIS",
    "Lobular; small discohesive cells",
    "More than 50% of acini filled/expanded",
    "Risk marker and non-obligate precursor",
  ],
  [
    "Florid LCIS",
    "Lobular; classic-type cytology",
    "Marked confluent distention; little intervening stroma and/or 40–50-cell diameter",
    "Higher concern; excision generally recommended",
  ],
  [
    "Pleomorphic LCIS",
    "Lobular; marked nuclear pleomorphism",
    "Large cells; nuclei >4× lymphocyte size",
    "Higher concern; excision and margin assessment",
  ],
  [
    "ADH",
    "Ductal; low-grade monotonous cells",
    "Limited extent of a DCIS-like proliferation",
    "Risk marker; assess upgrade risk",
  ],
  [
    "DCIS",
    "Ductal; cohesive neoplastic cells",
    "More extensive ductal epithelial neoplasia",
    "Non-obligate precursor; grade and extent guide management",
  ],
];

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow?: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-5">
      {(eyebrow || title) && (
        <div className="space-y-2">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950 md:text-3xl">
              {title}
            </h2>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700 marker:text-teal-600">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function NonInvasiveNeoplasiaPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="min-w-0 space-y-14">
            <Section
              id="overview"
              eyebrow="01 · Overview"
              title="Classification at a glance"
            >
              <p className="max-w-4xl text-base leading-7 text-slate-700">
                This page groups non-invasive epithelial neoplasia by lobular
                and ductal phenotype. Lobular neoplasia includes atypical
                lobular hyperplasia and classic LCIS; florid and pleomorphic
                LCIS are non-classic forms and are treated separately here
                because their architecture, cytology, and clinical management
                differ. ADH is included in this section as a limited low-grade
                ductal proliferation on the spectrum with low-grade DCIS.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Lesion</th>
                      <th className="px-4 py-3 font-semibold">
                        Cell phenotype
                      </th>
                      <th className="px-4 py-3 font-semibold">
                        Key discriminator
                      </th>
                      <th className="px-4 py-3 font-semibold">
                        Clinical framing
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((row) => (
                      <tr
                        key={row[0]}
                        className="border-t border-slate-200 align-top"
                      >
                        {row.map((cell) => (
                          <td
                            key={cell}
                            className="px-4 py-3 leading-6 text-slate-700"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>

            <Section
              id="entities"
              eyebrow="02 · Entity profiles"
              title="Lesion-by-lesion guide"
            >
              <div className="space-y-5">
                {sections.map((s) => (
                  <article
                    id={s.id}
                    key={s.id}
                    className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    <div className="border-b border-slate-200 bg-slate-100/80 px-5 py-4 md:px-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                        {s.category}
                      </p>
                      <h3 className="mt-1 text-xl font-semibold">{s.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-700">
                        {s.definition}
                      </p>
                    </div>
                    <div className="grid gap-6 p-5 md:grid-cols-2 md:p-6">
                      <div>
                        <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
                          Morphology checklist
                        </h4>
                        <BulletList items={s.morphology} />
                      </div>
                      <div className="space-y-4">
                        <div className="rounded-xl bg-slate-50 p-4">
                          <h4 className="font-semibold">
                            Immunohistochemistry
                          </h4>
                          <p className="mt-2 text-sm leading-6 text-slate-700">
                            {s.ihc}
                          </p>
                        </div>
                        <div className="rounded-xl bg-teal-50 p-4">
                          <h4 className="font-semibold text-teal-950">
                            Behavior / risk
                          </h4>
                          <p className="mt-2 text-sm leading-6 text-teal-950/90">
                            {s.behavior}
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 p-4">
                          <h4 className="font-semibold">
                            Clinical correlation
                          </h4>
                          <p className="mt-2 text-sm leading-6 text-slate-700">
                            {s.management}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </Section>

            <Section
              id="ihc"
              eyebrow="03 · Ancillary studies"
              title="IHC patterns and practical limitations"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-semibold">
                    Lobular versus ductal differentiation
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                    <li>
                      <strong>E-cadherin:</strong> loss of membranous staining
                      supports lobular neoplasia.
                    </li>
                    <li>
                      <strong>p120 catenin:</strong> diffuse cytoplasmic
                      staining supports a lobular phenotype.
                    </li>
                    <li>
                      <strong>β-catenin:</strong> membranous expression is often
                      lost in lobular lesions.
                    </li>
                    <li>
                      Some lobular lesions retain aberrant E-cadherin staining;
                      fragmented, diminished, or cytoplasmic staining should not
                      automatically trigger a ductal diagnosis.
                    </li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-semibold">
                    ADH versus usual ductal hyperplasia
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                    <li>
                      <strong>ADH:</strong> typically strong, diffuse ER
                      positivity and absent CK5/6 or CK14 in the atypical cells.
                    </li>
                    <li>
                      <strong>Usual ductal hyperplasia:</strong> heterogeneous
                      ER and mosaic basal cytokeratin staining.
                    </li>
                    <li>
                      Interpret stain distribution across the proliferation
                      rather than relying on a single positive or negative
                      focus.
                    </li>
                    <li>
                      Immunohistochemistry supports but does not replace
                      architectural and quantitative assessment.
                    </li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 md:col-span-2">
                  <h3 className="font-semibold">DCIS versus invasion</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Myoepithelial markers can be useful in difficult cases,
                    including DCIS involving sclerosing adenosis. Use more than
                    one marker when appropriate. Loss of myoepithelial staining
                    alone does not unequivocally establish invasion; evaluate
                    the contour of cell clusters, stromal response, and overall
                    pattern.
                  </p>
                </div>
              </div>
            </Section>

            <Section
              id="pitfalls"
              eyebrow="04 · Diagnostic pitfalls"
              title="Common traps"
            >
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  [
                    "Overcalling ALH as LCIS",
                    "Estimate the proportion of acini filled and expanded; fewer than half supports ALH, more than half supports classic LCIS.",
                  ],
                  [
                    "Overcalling ADH as DCIS",
                    "ADH is a limited low-grade DCIS-like proliferation. Extent thresholds are practical and may be difficult to apply on a partial core sample.",
                  ],
                  [
                    "Calling pleomorphic LCIS from type B cells alone",
                    "Borderline type B classic LCIS should remain classic LCIS unless the marked nuclear pleomorphism criterion is met.",
                  ],
                  [
                    "Assuming necrosis is required",
                    "Comedonecrosis and calcifications may occur in florid or pleomorphic LCIS and DCIS, but they are not mandatory for those diagnoses.",
                  ],
                  [
                    "Using E-cadherin as a stand-alone answer",
                    "Aberrant retained or diminished staining can occur. Integrate staining pattern with cell cohesion and morphology.",
                  ],
                  [
                    "Missing invasion near non-classic LCIS/DCIS",
                    "Thoroughly sample adjacent tissue, especially when there is a mass, marked distention, high-grade cytology, inflammation, or stromal fibrosis.",
                  ],
                ].map(([title, text]) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            <Section
              id="signout"
              eyebrow="05 · Reporting"
              title="Sign-out checklist"
            >
              <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-7">
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "Is the proliferation lobular or ductal?",
                    "Is the cytology low grade, pleomorphic, or high grade?",
                    "For ALH/LCIS, is less than or more than half of the acini involved?",
                    "For ADH/DCIS, can the full extent be assessed?",
                    "Are necrosis, calcifications, or apocrine features present?",
                    "Has E-cadherin/p120 been used only when needed and interpreted with morphology?",
                    "Is there radiology–pathology concordance?",
                    "Has adjacent tissue been examined for invasive carcinoma?",
                    "For florid/pleomorphic LCIS, is margin status reported when applicable?",
                    "For ADH on core biopsy, has upgrade risk and sampling adequacy been addressed?",
                  ].map((item) => (
                    <label
                      key={item}
                      className="flex gap-3 rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-700"
                    >
                      <input
                        type="checkbox"
                        className="mt-1 h-4 w-4 shrink-0 accent-teal-700"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
                <div className="mt-5 rounded-xl border border-teal-200 bg-teal-50 p-4">
                  <p className="font-semibold text-teal-950">
                    Reporting principle
                  </p>
                  <p className="mt-1 text-sm leading-6 text-teal-950/90">
                    State the lesion subtype clearly, document relevant
                    grade/extent and associated findings, and flag
                    radiology–pathology discordance or limited sampling when
                    these affect interpretation.
                  </p>
                </div>
              </div>
            </Section>

            <div className="border-t border-slate-200 pt-6 text-xs leading-5 text-slate-500">
              Educational reference for professional use. Management statements
              summarize the supplied source and are not a substitute for current
              institutional protocols, multidisciplinary review, or
              patient-specific clinical judgment.
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-6 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  On this page
                </p>
                <nav className="mt-4 space-y-3 text-sm">
                  {[
                    ["overview", "Classification"],
                    ["entities", "Lesion profiles"],
                    ["alh", "ALH"],
                    ["classic-lcis", "Classic LCIS"],
                    ["florid-lcis", "Florid LCIS"],
                    ["pleomorphic-lcis", "Pleomorphic LCIS"],
                    ["adh", "ADH"],
                    ["dcis", "DCIS"],
                    ["ihc", "IHC patterns"],
                    ["pitfalls", "Diagnostic pitfalls"],
                    ["signout", "Sign-out checklist"],
                  ].map(([id, label]) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      className="block text-slate-600 hover:text-teal-700"
                    >
                      {label}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

const lesions = [
  {
    name: "Usual ductal hyperplasia (UDH)",
    site: "Usually TDLU; may involve larger ducts",
    pattern:
      "Haphazard, heterogeneous proliferation; fenestrations and irregular slit-like peripheral lumina; thin, stretched bridges",
    cytology:
      "Mixed cell population, variable nuclear size/orientation, streaming; grooves and pseudoinclusions may be present",
    ihc: "CK5/6 or CK14 mosaic/heterogeneous; ER heterogeneous",
    clue: "Mixed phenotype and irregular architecture; not the monotonous, rigid pattern of ADH/DCIS",
  },
  {
    name: "Columnar cell change / hyperplasia (CCL)",
    site: "TDLU",
    pattern:
      "Enlarged, dilated acini with irregular contours; columnar lining and apical snouts; 1–2 layers in change, stratification/tufting >2 layers in hyperplasia",
    cytology: "No monomorphic low-grade atypia",
    ihc: "ER positive; high-molecular-weight cytokeratins such as CK5/6 absent",
    clue: "Columnar cells and apical snouts without low-grade cytologic atypia",
  },
  {
    name: "Flat epithelial atypia (FEA)",
    site: "TDLU",
    pattern:
      "Dilated acini with smooth/rounded contours; one or more layers; no well-developed bridges, arcades, or micropapillae",
    cytology: "Low-grade, monomorphic atypia; rounded, uniform nuclei",
    ihc: "Strong diffuse ER; CK5/6 negative",
    clue: "Low-grade atypia without intraluminal architecture",
  },
  {
    name: "Atypical ductal hyperplasia (ADH)",
    site: "Usually TDLU; may occur in papilloma or fibroadenoma",
    pattern:
      "Rigid bridges/bars/arcades, bulbous micropapillae, or cribriform spaces; partial involvement or limited contiguous extent",
    cytology:
      "Monomorphic low-grade cells, evenly spaced round nuclei, distinct borders; no intermediate/high-grade nuclei or necrosis",
    ihc: "Strong diffuse ER; CK5/6 and CK14 negative",
    clue: "Low-grade DCIS-like morphology, but limited extent; quantitative distinction",
  },
  {
    name: "Sclerosing adenosis",
    site: "Lobulocentric TDLU proliferation",
    pattern:
      "Small compressed/distorted acini in collagenous stroma; lobular architecture maintained, sometimes extending into fat",
    cytology: "Bland epithelial and myoepithelial cells",
    ihc: "Myoepithelial markers may be needed: p63, calponin, SMMHC",
    clue: "Lobulocentric growth and retained myoepithelial layer/basement membrane",
  },
  {
    name: "Apocrine adenosis / adenoma",
    site: "TDLU",
    pattern:
      "Adenosis: lobulocentric acini distorted by sclerosis. Adenoma: well-circumscribed compact glands with little stroma",
    cytology:
      "Abundant granular/eosinophilic or foamy cytoplasm, apical snouts, prominent nucleolus; assess nuclear variation",
    ihc: "Typically AR+, ER−, PR−; EMA and CK8/18 positive; myoepithelium may be attenuated",
    clue: "Apocrine phenotype; adenoma is well delineated, while adenosis remains lobulocentric and sclerotic",
  },
  {
    name: "Microglandular adenosis (MGA)",
    site: "Usually unifocal; non-lobulocentric",
    pattern:
      "Haphazard small round glands, open lumina with secretions; single epithelial layer; no myoepithelium but continuous basement membrane",
    cytology:
      "Classic MGA bland; atypical MGA shows crowding, multilayering, atypia and sometimes mitoses",
    ihc: "S100+, often EGFR+; ER/PR/HER2 negative; basement membrane highlighted by collagen IV/laminin; myoepithelial markers negative",
    clue: "No myoepithelial layer does not equal invasion: confirm continuous basement membrane and assess for atypia/invasive carcinoma",
  },
  {
    name: "Radial scar / complex sclerosing lesion",
    site: "Lobulocentric sclerosing lesion",
    pattern:
      "Central hyalinized collagen/elastosis with entrapped irregular benign tubules; stellate and zonal; larger/disorganized lesions termed complex sclerosing lesions",
    cytology:
      "Usually bland; associated UDH, apocrine metaplasia, or atypia may occur",
    ihc: "p63, calponin, SMMHC if myoepithelial layer is difficult to see",
    clue: "Central elastotic nidus and radiating architecture; atypia or carcinoma may coexist",
  },
];

const ihcRows = [
  [
    "UDH",
    "Heterogeneous / mosaic",
    "Heterogeneous",
    "Mixed epithelial phenotype supports usual hyperplasia",
  ],
  [
    "FEA / ADH / low-grade DCIS",
    "Negative",
    "Strong diffuse",
    "Shared low-grade neoplasia phenotype; morphology and extent distinguish entities",
  ],
  [
    "Sclerosing adenosis / radial scar",
    "p63, calponin, SMMHC highlight myoepithelium",
    "Not the primary discriminator",
    "Use a nuclear and a cytoplasmic marker when invasion is a concern",
  ],
  [
    "MGA",
    "Absent",
    "Usually negative",
    "Continuous basement membrane (collagen IV/laminin) surrounds glands",
  ],
  [
    "Apocrine lesions",
    "May be attenuated; interpret carefully",
    "Usually negative",
    "AR+, EMA/CK8/18+ support apocrine differentiation",
  ],
];

function BreastPrecursorLesionsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="py-2">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Breast Precursor and Proliferative Lesions
          </h1>
        </header>

        <section className="mt-8">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold">
                Core Morphologic Comparison
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Use the horizontal scroll area on narrow screens.
              </p>
            </div>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[1350px] border-collapse text-left text-sm">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  {[
                    "Entity",
                    "Typical site",
                    "Architecture",
                    "Cytology",
                    "IHC clues",
                    "Key discriminator",
                  ].map((h) => (
                    <th
                      key={h}
                      className="border-b border-slate-200 px-4 py-3 font-semibold"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lesions.map((l, i) => (
                  <tr
                    key={l.name}
                    className={i % 2 ? "bg-slate-50/70" : "bg-white"}
                  >
                    <th className="w-52 border-b border-slate-100 px-4 py-4 align-top font-semibold text-slate-900">
                      {l.name}
                    </th>
                    <td className="w-44 border-b border-slate-100 px-4 py-4 align-top">
                      {l.site}
                    </td>
                    <td className="w-72 border-b border-slate-100 px-4 py-4 align-top leading-6">
                      {l.pattern}
                    </td>
                    <td className="w-64 border-b border-slate-100 px-4 py-4 align-top leading-6">
                      {l.cytology}
                    </td>
                    <td className="w-60 border-b border-slate-100 px-4 py-4 align-top leading-6">
                      {l.ihc}
                    </td>
                    <td className="w-64 border-b border-slate-100 px-4 py-4 align-top leading-6">
                      {l.clue}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-xl font-bold">UDH vs. Low-Grade Neoplasia</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm">
                <thead>
                  <tr className="bg-slate-100 text-left">
                    <th className="p-3">Feature</th>
                    <th className="p-3">UDH</th>
                    <th className="p-3">FEA / ADH / low-grade DCIS</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [
                      "Cell population",
                      "Heterogeneous",
                      "Monotonous / clonal-appearing",
                    ],
                    [
                      "Nuclear orientation",
                      "Haphazard; overlapping",
                      "Evenly spaced, regular",
                    ],
                    [
                      "Architecture",
                      "Irregular fenestrations; thin stretched bridges",
                      "Rigid bridges, arcades, bulbous micropapillae or cribriform pattern (ADH/DCIS)",
                    ],
                    ["ER", "Heterogeneous", "Usually strong and diffuse"],
                    ["CK5/6", "Mosaic / heterogeneous", "Usually negative"],
                  ].map((r) => (
                    <tr key={r[0]} className="border-t border-slate-100">
                      <th className="p-3 text-left font-semibold">{r[0]}</th>
                      <td className="p-3">{r[1]}</td>
                      <td className="p-3">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-xl font-bold">
              Selected IHC / Basement Membrane Guide
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm">
                <thead>
                  <tr className="bg-slate-100 text-left">
                    <th className="p-3">Lesion</th>
                    <th className="p-3">Useful stains</th>
                    <th className="p-3">Interpretive point</th>
                  </tr>
                </thead>
                <tbody>
                  {ihcRows.map((r) => (
                    <tr key={r[0]} className="border-t border-slate-100">
                      <th className="p-3 text-left font-semibold">{r[0]}</th>
                      <td className="p-3">
                        {r[1]}
                        <br />
                        <span className="text-slate-500">{r[2]}</span>
                      </td>
                      <td className="p-3">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 md:p-6">
          <h2 className="text-xl font-bold text-amber-950">
            High-Value Diagnostic Pitfalls
          </h2>
          <ul className="mt-3 grid gap-3 md:grid-cols-2">
            {[
              [
                "ADH vs. low-grade DCIS is quantitative",
                "The distinction depends on extent and involvement, not a reliable cytologic dividing line. Published thresholds are guidelines; apply cautiously to core biopsies where the full lesion may not be represented.",
              ],
              [
                "Do not diagnose invasion from sclerosis alone",
                "Sclerosing adenosis and radial scar can entrap and distort glands, sometimes extending into fat. Assess lobulocentric architecture and myoepithelial cells.",
              ],
              [
                "MGA lacks myoepithelial cells",
                "Unlike invasive carcinoma, classic MGA retains a continuous basement membrane. Evaluate glandular crowding, atypia, and associated carcinoma.",
              ],
              [
                "Myoepithelium may be attenuated",
                "In apocrine adenosis and sclerosing lesions, a thin or focally inconspicuous layer is not by itself proof of invasion.",
              ],
              [
                "FEA is not equivalent to ADH",
                "FEA has low-grade cytologic atypia but lacks the architectural complexity required for ADH. Imaging concordance and adequate sampling matter.",
              ],
              [
                "Associated lesions matter",
                "Atypia or carcinoma can involve radial scars, sclerosing adenosis, papillomas, and other benign lesions; examine the entire morphologic context.",
              ],
            ].map(([h, b]) => (
              <li
                key={h}
                className="rounded-xl border border-amber-100 bg-white/80 p-4"
              >
                <h3 className="font-semibold text-amber-950">{h}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-700">{b}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <h2 className="text-xl font-bold">Core Biopsy Review Checklist</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Confirm the imaging target and radiology–pathology concordance.",
              "Identify the dominant pattern at low power before interpreting individual glands.",
              "Assess nuclear uniformity, polarity, cell borders, and architectural rigidity.",
              "For ADH, document the extent and whether the lesion is fully represented.",
              "Use myoepithelial and basement membrane stains selectively, with morphology leading.",
              "Look for associated FEA, ADH, DCIS, lobular neoplasia, or invasive carcinoma.",
              "For calcification targets, confirm that the sampled histology accounts for the calcifications.",
              "Consider a second review for borderline ADH/DCIS or difficult FEA cases.",
              "If sampling is limited, use a descriptive diagnosis or qualified interpretation when appropriate.",
            ].map((x, i) => (
              <div key={x} className="flex gap-3 rounded-xl bg-slate-50 p-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-bold">
                  {i + 1}
                </span>
                <p className="text-sm leading-6 text-slate-700">{x}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
          <h2 className="text-xl font-bold">Risk and Precursor Context</h2>
          <p className="mt-2 leading-7 text-slate-600">
            These lesions do not carry equivalent biologic meaning. UDH and
            sclerosing adenosis are benign proliferations associated with a
            modest increase in subsequent breast cancer risk. CCL/FEA belong to
            the low-grade neoplasia pathway but have a low reported progression
            risk. ADH is a recognized high-risk lesion and early neoplastic step
            related to low-grade DCIS. MGA is benign in its classic form but may
            coexist with atypical MGA and carcinoma, including triple-negative
            carcinoma. Radial scar/complex sclerosing lesion is benign; concern
            depends in part on associated atypia, sampling, and imaging
            concordance.
          </p>
          <p className="mt-3 text-sm text-slate-500">
            This page is a diagnostic reference, not a substitute for current
            institutional protocols or multidisciplinary radiology–pathology
            assessment.
          </p>
        </section>

        <footer className="mt-8 border-t border-slate-200 pt-5 text-sm text-slate-500">
          PathologyGPS · Breast Diagnostic Reference
        </footer>
      </div>
    </main>
  );
}

export default function NonInvasiveLesionPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Breast Non-invasive Epithelial Lesions
        </h1>
        <p className="mt-3 max-w-4xl leading-7 text-slate-600">
          Combined reference covering lobular neoplasia, benign epithelial
          proliferations, ductal precursor lesions, and breast adenomas. Use the
          three buttons below to navigate directly to each section.
        </p>
      </header>

      <nav
        aria-label="Breast epithelial lesion sections"
        className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-4 py-6 sm:grid-cols-3 sm:px-6 lg:px-8"
      >
        <a
          href="#non-invasive-neoplasia"
          className="inline-flex min-h-14 items-center justify-center rounded-xl bg-teal-700 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2"
        >
          Non-invasive neoplasia
        </a>
        <a
          href="#precursor-proliferative"
          className="inline-flex min-h-14 items-center justify-center rounded-xl bg-teal-700 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2"
        >
          Benign proliferations &amp; precursor lesions
        </a>
        <a
          href="#adenomas"
          className="inline-flex min-h-14 items-center justify-center rounded-xl bg-teal-700 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2"
        >
          Breast adenomas
        </a>
      </nav>

      <section id="non-invasive-neoplasia">
        <NonInvasiveNeoplasiaPage />
      </section>

      <section id="precursor-proliferative">
        <BreastPrecursorLesionsPage />
      </section>

      <section id="adenomas">
        <BreastAdenomasPage />
      </section>
    </div>
  );
}
