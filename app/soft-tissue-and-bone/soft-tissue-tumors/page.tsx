"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  entities,
  cats,
  glance,
  figures,
  panelFigs,
  fibroDifferential,
  fibroMarkerGuide,
  type Entity,
  type CatId,
} from "./data";

const IMG_BASE = "/images/soft-tissue-tumors/";

/* Figure numbers follow the order in which figures appear on the page. */
const figOrder: string[] = cats.flatMap((c) => [
  ...entities.filter((e) => e.cat === c.id).flatMap((e) => e.figs ?? []),
  ...(c.id === "chondro" ? [...(panelFigs["digital-mimics"] ?? []), ...(panelFigs["calcified-mimics"] ?? [])] : []),
]);
const figNo = (id: string) => figOrder.indexOf(id) + 1;

function Figs({ ids }: { ids: string[] }) {
  const list = ids
    .map((id) => figures.find((f) => f.id === id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  if (!list.length) return null;
  return (
    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {list.map((f) => (
        <figure
          key={f.id}
          className="overflow-hidden rounded-xl border border-slate-200 bg-white"
        >
          <a href={IMG_BASE + f.file} target="_blank" rel="noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMG_BASE + f.file}
              alt={f.caption}
              loading="lazy"
              className="w-full bg-slate-50 object-contain"
            />
          </a>
          <figcaption className="border-t border-slate-100 p-3 text-xs leading-5 text-slate-600">
            <b className="text-slate-900">Figure {figNo(f.id)}.</b> {f.caption}
            <div className="mt-1 text-[11px] leading-4 text-slate-500">
              <b className="text-slate-700">Source:</b> {f.credit}
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-teal-200 bg-white shadow-sm">
      <div className="h-1 bg-teal-600" />
      <div className="p-5">
        <h3 className="mb-3 font-bold text-slate-900">{title}</h3>
        {children}
      </div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ul className="space-y-1.5">
      {items.map((value, index) => (
        <li key={index} className="flex gap-2 text-sm leading-6 text-slate-700">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
          <span>{value}</span>
        </li>
      ))}
    </ul>
  );
}

function SubHead({ children, first }: { children: ReactNode; first?: boolean }) {
  return (
    <h4
      className={`mb-2 text-xs font-bold uppercase tracking-wider text-slate-900 ${first ? "" : "mt-5"}`}
    >
      {children}
    </h4>
  );
}

function PairTable({ rows }: { rows: [string, string][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, index) => (
            <tr key={index}>
              <td className="w-2/5 py-2 pr-3 align-top font-semibold">{row[0]}</td>
              <td className="py-2 text-slate-600">{row[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GridTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-b text-xs uppercase text-slate-500">
            {head.map((h) => (
              <th key={h} className="py-2 pr-3">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`py-2 pr-3 align-top ${j === 0 ? "font-semibold" : "leading-6 text-slate-700"}`}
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

function SimpleTable({ t }: { t: { head: string[]; rows: string[][] } }) {
  return <GridTable head={t.head} rows={t.rows} />;
}

function CatHeading({
  id,
  n,
  title,
  sub,
  count,
}: {
  id: string;
  n: number;
  title: string;
  sub: string;
  count: number;
}) {
  return (
    <div id={id} className="scroll-mt-28 md:scroll-mt-24">
      <div className="flex items-center gap-4 border-b-2 border-teal-600 pb-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-xl font-bold text-white">
          {n}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold text-slate-950 md:text-3xl">{title}</h2>
          <p className="text-sm text-slate-500">{sub}</p>
        </div>
        <span className="hidden shrink-0 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 sm:inline">
          {count} entities
        </span>
        <a
          href="#top"
          className="shrink-0 text-xs font-semibold text-teal-800 hover:underline"
        >
          Back to top ↑
        </a>
      </div>
    </div>
  );
}


function Ref_adipocytic() {
  return (
    <>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Panel title="Behavior categories are not histologic grade">
            <div className="space-y-3 text-sm leading-6 text-slate-700">
              <p>
                <b>Benign:</b> usually cured by local excision; recurrence is
                uncommon or related to incomplete removal.
              </p>
              <p>
                <b>Intermediate, locally aggressive:</b> may recur/infiltrate
                locally but has little or no metastatic potential. ALT/WDLPS at
                resectable sites is locally aggressive.
              </p>
              <p>
                <b>Intermediate, rarely metastasizing:</b> locally aggressive
                with a small metastatic risk; the supplied adipocytic excerpt
                does not assign a principal example.
              </p>
              <p>
                <b>Malignant:</b> destructive growth with metastatic potential;
                risk varies by histotype and grade.
              </p>
            </div>
          </Panel>
          <Panel title="High-yield molecular tests">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-slate-100">
                  {[
                    ["ALT/WDLPS; DDLPS", "MDM2 amplification (FISH)"],
                    [
                      "Myxoid liposarcoma",
                      "DDIT3 rearrangement / diffuse DDIT3 IHC",
                    ],
                    [
                      "Lipoblastoma",
                      "PLAG1 rearrangement (supportive; incomplete sensitivity)",
                    ],
                    [
                      "Spindle cell / pleomorphic lipoma",
                      "RB1 loss (supportive)",
                    ],
                    ["Hibernoma", "UCP1 IHC"],
                    [
                      "Chondroid lipoma",
                      "ZFTA::MRTFB or ZFTA::NCOA1 in selected cases",
                    ],
                  ].map((r, i) => (
                    <tr key={i}>
                      <td className="py-2 pr-3 font-semibold">{r[0]}</td>
                      <td className="py-2 text-slate-600">{r[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
        <Panel title="High-stakes comparison: lipoma, ALT/WDLPS, ASLT/APLT, and DDLPS">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-slate-500">
                  <th className="py-2 pr-3">Feature</th>
                  <th className="py-2 pr-3">Lipoma</th>
                  <th className="py-2 pr-3">ALT/WDLPS</th>
                  <th className="py-2 pr-3">ASLT/APLT</th>
                  <th className="py-2">DDLPS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2 pr-3 font-semibold">Atypical nuclei</td>
                  <td className="py-2 pr-3">Absent</td>
                  <td className="py-2 pr-3">Present, often focal</td>
                  <td className="py-2 pr-3">
                    Atypical spindle/pleomorphic cells
                  </td>
                  <td className="py-2">
                    Variable; malignant non-lipogenic component
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">
                    MDM2 amplification
                  </td>
                  <td className="py-2 pr-3">Absent</td>
                  <td className="py-2 pr-3">Present</td>
                  <td className="py-2 pr-3">Absent</td>
                  <td className="py-2">Present</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">Typical site</td>
                  <td className="py-2 pr-3">Often superficial</td>
                  <td className="py-2 pr-3">
                    Deep extremity / retroperitoneum
                  </td>
                  <td className="py-2 pr-3">Often subcutaneous</td>
                  <td className="py-2">Predominantly retroperitoneal</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">
                    Metastatic potential
                  </td>
                  <td className="py-2 pr-3">None</td>
                  <td className="py-2 pr-3">Only after dedifferentiation</td>
                  <td className="py-2 pr-3">
                    Not established in source series
                  </td>
                  <td className="py-2">Yes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Biopsy, sampling, and reporting checklist">
          <Bullets
            items={[
              "Correlate with imaging: exact site, depth, size, and fatty/nonfatty solid components.",
              "Sample radiologically enhancing solid nodules, thick septa, and heterogeneous areas.",
              "For suspected ALT/WDLPS or DDLPS, target atypical septa/solid areas and consider MDM2 FISH when morphology is equivocal or sampling is limited.",
              "In core biopsies, state limitations: a small sample may miss a WDLPS component, dedifferentiation, or focal pleomorphic lipoblasts.",
              "For MLPS, quantify round-cell component; >5% defines higher-grade disease in the supplied source.",
              "Report histotype, grade where applicable, necrosis, mitotic activity per mm² when feasible, and margins.",
            ]}
          />
        </Panel>
    </>
  );
}

function Ref_fibrohist() {
  return (
    <>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Panel title="Behavior categories">
            <div className="space-y-3 text-sm leading-6 text-slate-700">
              <p>
                <b>Benign, recurrence-prone:</b> Conventional localized and
                diffuse TGCT; recurrence risk is substantially higher in diffuse
                disease.
              </p>
              <p>
                <b>Locally aggressive:</b> Chondroid synoviocytic neoplasm;
                local recurrence or persistence may follow incomplete excision,
                but metastases have not been reported.
              </p>
              <p>
                <b>Intermediate, rarely metastasizing:</b> Plexiform
                fibrohistiocytic tumor and giant cell tumor of soft tissue.
              </p>
              <p>
                <b>Uncertain lineage, usually indolent:</b> KPGCT; local
                recurrence and rare distant metastases have been reported.
              </p>
              <p>
                <b>Malignant:</b> Malignant TGCT is exceptionally rare and
                should be diagnosed only when overt malignant morphology is
                present.
              </p>
            </div>
          </Panel>
          <Panel title="High-yield ancillary findings">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-slate-100">
                  {[
                    [
                      "TGCT",
                      "CSF1 rearrangement in approximately 75%; clusterin in larger synoviocytic cells",
                    ],
                    [
                      "Chondroid synoviocytic neoplasm",
                      "FN1 fusion, often with FGFR2; clusterin",
                    ],
                    [
                      "Plexiform fibrohistiocytic tumor",
                      "SMA in spindle cells; CD163/CD11c in histiocytes",
                    ],
                    [
                      "Giant cell tumor of soft tissue",
                      "Keratin negative; lacks typical H3-3A variants",
                    ],
                    [
                      "KPGCT",
                      "Keratin-positive mononuclear cells; HMGA2::NCOR2 in most cases",
                    ],
                  ].map((row, index) => (
                    <tr key={index}>
                      <td className="py-2 pr-3 font-semibold">{row[0]}</td>
                      <td className="py-2 text-slate-600">{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        <Panel title="High-stakes comparison: giant-cell-rich lesions">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-slate-500">
                  <th className="py-2 pr-3">Feature</th>
                  <th className="py-2 pr-3">TGCT</th>
                  <th className="py-2 pr-3">Soft-tissue GCT</th>
                  <th className="py-2 pr-3">KPGCT</th>
                  <th className="py-2">Plexiform FHT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2 pr-3 font-semibold">Typical setting</td>
                  <td className="py-2 pr-3">Synovium / tendon sheath</td>
                  <td className="py-2 pr-3">Superficial soft tissue</td>
                  <td className="py-2 pr-3">Subcutis or bone</td>
                  <td className="py-2">Dermis / subcutis</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">Architecture</td>
                  <td className="py-2 pr-3">
                    Localized nodules or diffuse sheets
                  </td>
                  <td className="py-2 pr-3">Multinodular with fibrous septa</td>
                  <td className="py-2 pr-3">Polymorphous nodules / sheets</td>
                  <td className="py-2">Plexiform, biphasic</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">Key clue</td>
                  <td className="py-2 pr-3">Hemosiderin; clusterin</td>
                  <td className="py-2 pr-3">Keratin negative</td>
                  <td className="py-2 pr-3">
                    Keratin-positive mononuclear cells
                  </td>
                  <td className="py-2">
                    Histiocytoid nodules with spindle-cell fascicles
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">Molecular clue</td>
                  <td className="py-2 pr-3">CSF1 rearrangement subset</td>
                  <td className="py-2 pr-3">No defining alteration</td>
                  <td className="py-2 pr-3">HMGA2::NCOR2</td>
                  <td className="py-2">No recurrent event established</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="Sampling and reporting checklist">
          <Bullets
            items={[
              "Correlate with the precise anatomic relationship to joint, synovium, tendon sheath, dermis, subcutis, and bone.",
              "Sample heterogeneous, nodular, hemorrhagic, chondroid, and radiologically aggressive areas.",
              "For TGCT, document localized versus diffuse growth and assess for overt malignant areas when atypia is present.",
              "For giant-cell-rich lesions, specifically assess keratin in mononuclear cells and look for peripheral lymphoid aggregates.",
              "For chondroid synoviocytic neoplasm, identify the synoviocytic component and calcified/chondroid matrix; consider fusion testing in difficult cases.",
              "For plexiform fibrohistiocytic tumor, demonstrate the plexiform architecture and biphasic cellular composition.",
              "Report tumor size, site, growth pattern, margins, mitotic activity, necrosis, vascular invasion, and any malignant component as appropriate.",
            ]}
          />
        </Panel>

    </>
  );
}

function Ref_vascular() {
  return (
    <>
        <Panel title="High-yield molecular associations">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {[
              [
                "Venous malformations",
                "TEK, PIK3CA; MAP3K3 in verrucous venous malformation",
              ],
              [
                "Fast-flow AVM / IFVA",
                "MAP2K1, KRAS; selected syndromic cases involve RASA1 or EPHB4",
              ],
              ["Lymphatic malformation", "PIK3CA; NRAS in selected cases"],
              ["Spindle cell hemangioma", "IDH1, less often IDH2"],
              [
                "Epithelioid hemangioendothelioma",
                "WWTR1::CAMTA1 or YAP1::TFE3",
              ],
              [
                "Pseudomyogenic hemangioendothelioma",
                "FOSB-related rearrangements",
              ],
              [
                "Angiosarcoma",
                "MYC amplification in selected secondary/radiation-associated cases",
              ],
            ].map((x, i) => (
              <div
                key={i}
                className="flex flex-col gap-1 rounded-lg border border-slate-200 p-3 sm:flex-row sm:justify-between"
              >
                <b className="text-sm">{x[0]}</b>
                <span className="text-sm text-slate-600">{x[1]}</span>
              </div>
            ))}
          </div>
        </Panel>
    </>
  );
}

function Ref_pericytic() {
  return (
    <>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Panel title="Behavior categories">
            <div className="space-y-3 text-sm leading-6 text-slate-700">
              <p>
                <b>Benign:</b> conventional glomus tumor, glomuvenous
                malformation, symplastic glomus tumor, most myopericytomas,
                solitary myofibroma, and angioleiomyoma.
              </p>
              <p>
                <b>Uncertain malignant potential:</b> glomus tumors with
                atypical features that do not meet malignant criteria; size/deep
                location alone are insufficient.
              </p>
              <p>
                <b>Rare malignant forms:</b> malignant glomus tumor and
                malignant myopericytoma; evaluate cytology, mitoses, necrosis,
                and infiltrative growth.
              </p>
              <p>
                <b>Clinical distribution matters:</b> solitary myofibroma is
                usually indolent, whereas generalized infantile myofibromatosis
                with visceral/brain involvement has a worse outcome.
              </p>
            </div>
          </Panel>
          <Panel title="High-yield morphology and ancillary tests">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-slate-100">
                  {[
                    [
                      "Glomus tumor",
                      "SMA, h-caldesmon, collagen IV; NOTCH-family fusions in subset",
                    ],
                    [
                      "Myopericytoma",
                      "Concentric perivascular cuffs; SMA, h-caldesmon, collagen IV",
                    ],
                    ["Myofibroma", "Biphasic zonation; SMA and collagen IV"],
                    [
                      "SRF-rearranged myoid neoplasm",
                      "SRF fusion by RNA sequencing or break-apart FISH",
                    ],
                    [
                      "Angioleiomyoma",
                      "Mature smooth-muscle bundles; SMA, calponin, h-caldesmon, desmin",
                    ],
                  ].map((r, i) => (
                    <tr key={i}>
                      <td className="py-2 pr-3 font-semibold">{r[0]}</td>
                      <td className="py-2 text-slate-600">{r[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
        <Panel title="High-stakes comparison: perivascular myoid tumors">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-slate-500">
                  <th className="py-2 pr-3">Feature</th>
                  <th className="py-2 pr-3">Glomus tumor</th>
                  <th className="py-2 pr-3">Myopericytoma</th>
                  <th className="py-2 pr-3">Myofibroma</th>
                  <th className="py-2">Angioleiomyoma</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2 pr-3 font-semibold">Dominant cell</td>
                  <td className="py-2 pr-3">Round glomus cells</td>
                  <td className="py-2 pr-3">Oval/spindle myoid cells</td>
                  <td className="py-2 pr-3">Primitive + mature myoid cells</td>
                  <td className="py-2">Mature smooth-muscle cells</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">Architecture</td>
                  <td className="py-2 pr-3">Perivascular nests</td>
                  <td className="py-2 pr-3">Concentric multilayered cuffs</td>
                  <td className="py-2 pr-3">Biphasic zonation</td>
                  <td className="py-2">
                    Muscle bundles around vascular channels
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">
                    Key marker pattern
                  </td>
                  <td className="py-2 pr-3">SMA, h-caldesmon, collagen IV</td>
                  <td className="py-2 pr-3">SMA, h-caldesmon, collagen IV</td>
                  <td className="py-2 pr-3">SMA, collagen IV</td>
                  <td className="py-2">SMA, calponin, h-caldesmon, desmin</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">
                    Useful distinction
                  </td>
                  <td className="py-2 pr-3">Round cells / capillary nests</td>
                  <td className="py-2 pr-3">Layered perivascular growth</td>
                  <td className="py-2 pr-3">Primitive and hyalinized zones</td>
                  <td className="py-2">Mature muscle / channel pattern</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Sampling and reporting checklist">
          <Bullets
            items={[
              "Document exact site, depth, size, and relationship to skin, digit, tendon, skeletal muscle, or viscera.",
              "Sample heterogeneous areas, especially infiltrative edges, solid nodules, necrosis, and areas with cytologic atypia.",
              "For glomus tumors, distinguish symplastic atypia from malignant criteria; record atypical mitoses, mitotic activity, necrosis, and growth pattern.",
              "For myopericytoma/myofibroma, assess concentric perivascular cuffs versus biphasic zonation; do not interpret intravascular extension alone as malignancy.",
              "For SRF-rearranged myoid neoplasm, obtain molecular confirmation by RNA sequencing or SRF break-apart FISH.",
              "For angioleiomyoma, describe predominant solid, venous, or cavernous vascular pattern and document any atypia or mitoses.",
            ]}
          />
        </Panel>
    </>
  );
}

function Ref_muscle() {
  return (
    <>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Panel title="High-yield classification">
            <div className="space-y-3 text-sm leading-6 text-slate-700">
              <p>
                <b>Smooth muscle:</b> leiomyoma (benign), EBV-associated smooth
                muscle tumor (immune-status-dependent, uncertain behavior), and
                leiomyosarcoma (malignant).
              </p>
              <p>
                <b>Skeletal muscle:</b> rhabdomyoma (benign); inflammatory
                rhabdomyoblastic tumor; and rhabdomyosarcoma groups—embryonal,
                alveolar, pleomorphic, fusion-associated spindle-cell, and
                MYOD1-mutant spindle/sclerosing.
              </p>
              <p>
                <b>Do not collapse molecular groups:</b> infantile and
                VGLL3-rearranged spindle-cell RMS are usually indolent, whereas
                ZFP64::NCOA2/3 and MYOD1-mutant spindle/sclerosing RMS have
                aggressive behavior.
              </p>
            </div>
          </Panel>
          <Panel title="Marker and molecular quick guide">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-slate-100">
                  {[
                    [
                      "Smooth-muscle phenotype",
                      "SMA, desmin, h-caldesmon; use a panel, not one marker",
                    ],
                    [
                      "Gynecological leiomyoma",
                      "ER, PR, WT1 usually positive; somatic leiomyoma ER/PR negative",
                    ],
                    [
                      "EBV-SMT",
                      "EBER ISH positive in neoplastic cells (required)",
                    ],
                    [
                      "Skeletal-muscle lineage",
                      "Desmin, MYOD1, myogenin; distribution/intensity varies by RMS subtype",
                    ],
                    [
                      "Alveolar RMS",
                      "PAX3::FOXO1 / PAX7::FOXO1 or alternative defining fusion",
                    ],
                    ["MYOD1-mutant RMS", "MYOD1 p.(Leu122Arg) required"],
                    [
                      "Fusion-associated spindle RMS",
                      "RNA-based sequencing or FISH for recurrent fusion",
                    ],
                  ].map((r, i) => (
                    <tr key={i}>
                      <td className="py-2 pr-3 font-semibold">{r[0]}</td>
                      <td className="py-2 text-slate-600">{r[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
        <Panel title="Practical sign-out checklist">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <Bullets
              items={[
                "Document exact anatomic site, depth, size, and relationship to vessel, organ, mucosal surface, or skeletal muscle.",
                "For smooth-muscle tumors, record atypia, mitotic count with area, atypical mitoses, necrosis, and infiltrative/vascular invasion.",
                "For suspected EBV-SMT, document immune/transplant history and confirm EBER in tumor cells.",
                "For RMS, document age, site, subtype-defining morphology, skeletal-muscle marker distribution, and molecular test status.",
              ]}
            />
            <Bullets
              items={[
                "For ARMS, report FOXO1 fusion status and fusion partner when available.",
                "For spindle-cell RMS, consider fusion testing and MYOD1 p.(Leu122Arg) according to morphology and age.",
                "For pleomorphic RMS, exclude another sarcoma with divergent rhabdomyoblastic differentiation.",
                "Correlate molecular subgroup with behavior; do not infer prognosis from spindle-cell morphology alone.",
              ]}
            />
          </div>
        </Panel>
    </>
  );
}

function Ref_gist() {
  return (
    <>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Panel title="High-yield diagnostic criteria">
            <Bullets
              items={[
                "Conventional GIST: GI mural/submucosal/subserosal mass; spindle, epithelioid, or mixed morphology; KIT and/or DOG1 expression.",
                "SDH-deficient GIST: epithelioid morphology; loss of SDHB; KIT and/or DOG1 expression; absence of KIT/PDGFRA mutations.",
                "KIT negativity does not exclude GIST. DOG1 can rescue a subset of KIT-negative cases.",
                "SDHB loss must be judged against granular cytoplasmic staining in non-neoplastic internal controls.",
              ]}
            />
          </Panel>
          <Panel title="Critical distinction: conventional vs SDH-deficient">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b text-xs uppercase text-slate-500">
                    <th className="py-2 pr-3">Feature</th>
                    <th className="py-2 pr-3">Conventional GIST</th>
                    <th className="py-2">SDH-deficient GIST</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    [
                      "Typical age",
                      "Usually older adults",
                      "Children / young adults enriched",
                    ],
                    [
                      "Site",
                      "Any GI site; stomach most common",
                      "Almost always stomach",
                    ],
                    [
                      "Morphology",
                      "Often spindle; gastric epithelioid subset",
                      "Often epithelioid, plexiform/multinodular",
                    ],
                    ["KIT / DOG1", "Usually positive", "Strong and diffuse"],
                    ["SDHB", "Retained", "Lost"],
                    [
                      "KIT / PDGFRA variants",
                      "~85% have KIT or PDGFRA",
                      "Absent",
                    ],
                    [
                      "Risk assessment",
                      "Size + mitoses + site; rupture adverse",
                      "Size and mitoses do not reliably predict",
                    ],
                  ].map((r, i) => (
                    <tr key={i}>
                      <td className="py-2 pr-3 font-semibold">{r[0]}</td>
                      <td className="py-2 pr-3 text-slate-700">{r[1]}</td>
                      <td className="py-2 text-slate-700">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
        <Panel title="Differential diagnosis: practical decision points">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-slate-500">
                  <th className="py-2 pr-3">Diagnostic problem</th>
                  <th className="py-2 pr-3">Features favoring GIST</th>
                  <th className="py-2">Most useful next step</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  [
                    "KIT-negative suspected GIST",
                    "Compatible GI mural tumor; DOG1 may remain positive",
                    "DOG1 IHC; consider PDGFRA mutation testing",
                  ],
                  [
                    "Gastric epithelioid GIST",
                    "Epithelioid cells with KIT/DOG1 expression",
                    "SDHB IHC; add SDHA and KIT/PDGFRA genotyping",
                  ],
                  [
                    "Gastric mesenchymal tumor with smooth-muscle phenotype",
                    "KIT/DOG1 expression supports GIST; SMA/h-caldesmon may overlap",
                    "Use a panel and interpret desmin, KIT, DOG1 with morphology",
                  ],
                  [
                    "Multifocal gastric GIST in a young patient",
                    "Plexiform/multinodular growth, epithelioid cells, lymph-node spread",
                    "SDHB/SDHA IHC and genetic counseling assessment",
                  ],
                  [
                    "Mesenteric/omental/retroperitoneal GIST-like mass",
                    "GIST phenotype but no obvious mural primary",
                    "Search for attachment, detached primary, or occult metastatic GI GIST",
                  ],
                ].map((r, i) => (
                  <tr key={i}>
                    <td className="py-3 pr-3 font-semibold">{r[0]}</td>
                    <td className="py-3 pr-3 text-slate-700">{r[1]}</td>
                    <td className="py-3 text-slate-700">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Risk assessment and reporting checklist">
          <Bullets
            items={[
              "Record exact anatomic site, tumor size, multifocality, mural layer, and whether the lesion is primary GI or extragastrointestinal.",
              "Document spindle, epithelioid, or mixed morphology and relevant pattern (plexiform, sclerosing, hypercellular, palisaded-vacuolated, skeinoid fibers).",
              "Report KIT and DOG1 results; in epithelioid gastric tumors, multifocal tumors, or young patients, assess SDHB and consider SDHA.",
              "For conventional GIST, count mitoses in 5 mm² and report tumor size, site, and rupture status. Do not substitute FNCLCC grade.",
              "For SDH-deficient GIST, explicitly state that conventional size/mitotic risk models are not reliably predictive; recommend consideration of SDH-syndrome evaluation and lifelong surveillance.",
              "In advanced or recurrent disease, mutation subtype and secondary KIT mutations may be relevant to predictive treatment assessment.",
            ]}
          />
        </Panel>
    </>
  );
}

function Ref_nerve() {
  return (
    <>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Panel title="High-yield diagnostic criteria">
            <Bullets
              items={[
                "Schwannoma: benign tumor composed almost entirely of Schwann cells; diffuse S100/SOX10 is desirable.",
                "Neurofibroma: low-cellularity spindle-cell neoplasm in myxoid/collagenous stroma, with mixed cellular elements and entrapped axons.",
                "Perineurioma: storiform/whorled/lamellar spindle-cell lesion with bipolar processes and EMA expression.",
                "MPNST: spindle-cell sarcoma usually associated with a nerve sheath tumor or NF1; in sporadic cases, focal Schwannian differentiation and/or complete H3K27me3 loss may support the diagnosis.",
                "Epithelioid MPNST: epithelioid sarcoma with diffuse S100/SOX10; SMARCB1 loss is desirable but not specific.",
                "MMNST: coexpression of Schwannian and melanocytic markers in a variably pigmented spindle/epithelioid tumor.",
              ]}
            />
          </Panel>
          <Panel title="Critical immunophenotypic distinctions">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead>
                  <tr className="border-b text-xs uppercase text-slate-500">
                    <th className="py-2 pr-3">Entity</th>
                    <th className="py-2 pr-3">Key phenotype</th>
                    <th className="py-2">Interpretive caution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    [
                      "Schwannoma",
                      "Diffuse S100/SOX10; collagen IV",
                      "CD34 usually subcapsular; axons often peripheral",
                    ],
                    [
                      "Neurofibroma",
                      "S100/SOX10 in Schwannian cells; lattice-like CD34 stroma",
                      "Mixed cell population; NFP highlights axons",
                    ],
                    [
                      "Perineurioma",
                      "EMA; often claudin-1/GLUT1",
                      "S100/SOX10 negative in lesional cells",
                    ],
                    [
                      "Conventional MPNST",
                      "S100/SOX10 often focal; H3K27me3 may be completely lost",
                      "Weak/focal or mosaic H3K27me3 is not diagnostic",
                    ],
                    [
                      "Epithelioid MPNST",
                      "Diffuse S100/SOX10; frequent INI1 loss; H3K27me3 retained",
                      "INI1 loss also occurs in benign epithelioid schwannoma",
                    ],
                    [
                      "MMNST",
                      "S100/SOX10 plus HMB45/melan-A/tyrosinase; PRKAR1A often lost",
                      "PRKAR1A loss is not entirely specific",
                    ],
                  ].map((row, index) => (
                    <tr key={index}>
                      <td className="py-2 pr-3 font-semibold">{row[0]}</td>
                      <td className="py-2 pr-3 text-slate-700">{row[1]}</td>
                      <td className="py-2 text-slate-700">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        <Panel title="Differential diagnosis: practical decision points">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-slate-500">
                  <th className="py-2 pr-3">Diagnostic problem</th>
                  <th className="py-2 pr-3">Key discriminator</th>
                  <th className="py-2">Next step</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  [
                    "Encapsulated nerve-associated spindle tumor",
                    "Antoni A/B, Verocay bodies, diffuse S100/SOX10",
                    "Assess capsule, nerve displacement and axonal distribution",
                  ],
                  [
                    "Unencapsulated myxocollagenous spindle lesion",
                    "Wavy nuclei, mixed cells, lattice-like CD34, intratumoral axons",
                    "Favor neurofibroma; in NF1 lesions assess ANNUBP criteria",
                  ],
                  [
                    "Hypercellular NF1-associated nodule",
                    "Atypia, hypercellularity, architecture loss, mitotic activity and necrosis",
                    "Separate ancient/cellular neurofibroma, ANNUBP and MPNST",
                  ],
                  [
                    "Spindle tumor with EMA positivity",
                    "Storiform/whorled/lamellar pattern; S100/SOX10 negative",
                    "Consider perineurioma",
                  ],
                  [
                    "Epithelioid Schwannian malignancy",
                    "Diffuse S100/SOX10, infiltrative growth/necrosis; INI1 often lost",
                    "Distinguish epithelioid MPNST from epithelioid schwannoma and melanoma",
                  ],
                  [
                    "Pigmented nerve-associated tumor",
                    "Schwannian plus melanocytic phenotype; PRKAR1A often lost",
                    "Consider MMNST; do not infer benignity from bland histology",
                  ],
                ].map((row, index) => (
                  <tr key={index}>
                    <td className="py-3 pr-3 font-semibold">{row[0]}</td>
                    <td className="py-3 pr-3 text-slate-700">{row[1]}</td>
                    <td className="py-3 text-slate-700">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="Reporting checklist">
          <Bullets
            items={[
              "Record exact site, depth, relationship to a named nerve, nerve fascicle involvement, multiplicity and relevant syndrome/radiation history.",
              "Describe circumscription/encapsulation, growth pattern, cellularity, cytologic atypia, mitotic activity, necrosis and any heterologous differentiation.",
              "For Schwannian lesions, report S100/SOX10 distribution; for perineurial differentiation, EMA/claudin-1/GLUT1; document NFP-positive axons when relevant.",
              "In NF1-associated neurofibromatous lesions, explicitly assess the four ANNUBP features and distinguish them from MPNST.",
              "For suspected conventional MPNST, describe the extent of S100/SOX10 staining and whether H3K27me3 loss is complete with appropriate internal controls.",
              "For epithelioid MPNST, assess INI1/SMARCB1 and exclude melanoma; for MMNST, document melanocytic coexpression and PRKAR1A status when tested.",
              "Document margins and relevant staging for malignant tumors; UICC/AJCC TNM may be used for MPNST and epithelioid MPNST.",
            ]}
          />
        </Panel>

    </>
  );
}

function Ref_chondro() {
  return (
    <>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Panel title="High-yield essential diagnostic criteria">
            <Bullets
              items={[
                "Soft tissue chondroma: well-delineated cartilage nodules; hyaline or myxoid matrix, sometimes calcified; limited chondrocytic atypia and little mitotic activity.",
                "Extraskeletal osteosarcoma: malignant cells intimately associated with neoplastic bone/osteoid; no skeletal connection at origin; exclude heterologous osteoblastic differentiation in another tumor.",
                "No minimum amount of neoplastic bone is required for extraskeletal osteosarcoma, but the matrix must be genuine neoplastic osteoid/bone.",
                "SATB2 can help identify osteoblastic differentiation when osteoid is difficult to distinguish from collagen, but it is not specific.",
              ]}
            />
          </Panel>
          <Panel title="Critical distinction">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b text-xs uppercase text-slate-500">
                    <th className="py-2 pr-3">Feature</th>
                    <th className="py-2 pr-3">Soft tissue chondroma</th>
                    <th className="py-2">Extraskeletal osteosarcoma</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    ["Biology", "Benign", "Malignant"],
                    [
                      "Typical setting",
                      "Digits / hands; adults 30–60",
                      "Deep soft tissue; usually age 50–60",
                    ],
                    [
                      "Matrix",
                      "Hyaline or myxoid cartilage",
                      "Neoplastic osteoid / bone",
                    ],
                    [
                      "Architecture",
                      "Well-delineated cartilage lobules",
                      "Variable osteoblastic, chondroblastic, or fibroblastic pattern",
                    ],
                    [
                      "Cytology",
                      "Limited atypia; low mitotic activity",
                      "Malignant cells; usually brisk mitoses",
                    ],
                    [
                      "Necrosis",
                      "May affect chondrocytes in calcified areas",
                      "Tumor necrosis common",
                    ],
                    [
                      "Key exclusion",
                      "Bone connection / synovial origin",
                      "Skeletal primary, metastasis, or secondary extension",
                    ],
                  ].map((row, index) => (
                    <tr key={index}>
                      <td className="py-2 pr-3 font-semibold">{row[0]}</td>
                      <td className="py-2 pr-3 text-slate-700">{row[1]}</td>
                      <td className="py-2 text-slate-700">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        <Panel title="Differential diagnosis: practical decision points">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-slate-500">
                  <th className="py-2 pr-3">Diagnostic problem</th>
                  <th className="py-2 pr-3">Key discriminating feature</th>
                  <th className="py-2">Practical next step</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  [
                    "Calcified digital soft-tissue mass",
                    "Well-delineated lobules of hyaline cartilage, limited atypia, low mitotic activity",
                    "Correlate with imaging to confirm separation from bone and extrasynovial location",
                  ],
                  [
                    "Chondroblastoma-like chondroma",
                    "Grooved/cleaved nuclei and grungy pericellular calcification may mimic chondroblastoma",
                    "Reassess the anatomic compartment and search for the characteristic soft-tissue cartilage lobules",
                  ],
                  [
                    "Soft-tissue mass with mineralization and atypical cells",
                    "True osteoid must be intimately associated with malignant cells",
                    "Distinguish osteoid from fibrillary collagen; SATB2 may assist but is not specific",
                  ],
                  [
                    "Osteoid-forming soft-tissue malignancy",
                    "Extraskeletal osteosarcoma requires no skeletal connection at origin",
                    "Review imaging/history to exclude skeletal primary, metastasis, and secondary extension",
                  ],
                  [
                    "Ossifying lesion with central bone",
                    "Extraskeletal osteosarcoma may show central bone and peripheral cellular tumor, reverse of myositis ossificans",
                    "Evaluate zonation and the cytologic malignancy of the cellular component",
                  ],
                  [
                    "Osteoid in a tumor with another line of differentiation",
                    "Heterologous osteoblastic differentiation in another neoplasm must be excluded",
                    "Classify the primary neoplasm before diagnosing extraskeletal osteosarcoma",
                  ],
                ].map((row, index) => (
                  <tr key={index}>
                    <td className="py-3 pr-3 font-semibold">{row[0]}</td>
                    <td className="py-3 pr-3 text-slate-700">{row[1]}</td>
                    <td className="py-3 text-slate-700">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="Reporting checklist">
          <Bullets
            items={[
              "Record the precise soft-tissue site, depth, size, and relationship to adjacent bone and joint/synovium.",
              "For soft tissue chondroma, describe lobular cartilage architecture, matrix type, calcification/ossification, cytologic atypia, and mitotic activity.",
              "For extraskeletal osteosarcoma, document malignant cell morphology, osteoid/bone pattern, necrosis, mitotic activity, and the intimate association of malignant cells with neoplastic matrix.",
              "State that imaging/clinical correlation excludes a skeletal primary, metastatic osteosarcoma, and secondary extension from bone.",
              "If SATB2 is used, interpret it as supportive but nonspecific evidence of osteoblastic differentiation.",
              "For extraskeletal osteosarcoma, report margin status and relevant staging information; UICC/AJCC TNM staging can be applied.",
            ]}
          />
        </Panel>

    </>
  );
}

function Ref_uncertain() {
  return (
    <>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Panel title="High-yield diagnostic principles">
            <Bullets
              items={[
                "A bland myxoid tumor is not automatically benign: evaluate site, vascular pattern, cellularity, atypia, mitoses, and defining molecular findings.",
                "For epithelioid tumors, distinguish true lineage (melanocytic, myoepithelial, smooth muscle, epithelial) from nonspecific marker expression.",
                "Fusion testing must identify the partner whenever the same gene family is shared by multiple entities (e.g., EWSR1/FUS–CREB family).",
                "INI1 loss occurs in more than one tumor type; age, site, architecture, and phenotype separate epithelioid sarcoma from extrarenal rhabdoid tumor.",
                "MDM2 amplification is supportive in intimal sarcoma but is not specific; the intraluminal large-vessel/cardiac origin is essential.",
              ]}
            />
          </Panel>
          <Panel title="Molecular-first triage: practical targets">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b text-xs uppercase text-slate-500">
                    <th className="py-2 pr-3">Diagnostic pattern</th>
                    <th className="py-2 pr-3">High-value molecular target</th>
                    <th className="py-2">Key caveat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    [
                      "Intramuscular/cellular myxoma",
                      "GNAS",
                      "Useful in selected cases; interpret morphology.",
                    ],
                    [
                      "Acral epithelioid / hyalinized tumor",
                      "OGT fusion",
                      "Some intrachromosomal events may evade break-apart FISH.",
                    ],
                    [
                      "Acral chondromyxoid tumor",
                      "THBS1::ADGRF5",
                      "Supports a typical morphology; usually not required.",
                    ],
                    [
                      "AFH-like tumor",
                      "EWSR1::CREB1 / EWSR1::ATF1 / FUS::ATF1",
                      "Fusion overlap with CCS and other FET-CREB tumors.",
                    ],
                    [
                      "OFMT-like tumor",
                      "PHF1 rearrangement",
                      "Supports diagnosis; not all cases harbor PHF1 fusion.",
                    ],
                    [
                      "Myxoid corded tumor",
                      "NR4A3 rearrangement",
                      "Rarely occurs in another tumor context.",
                    ],
                    [
                      "Spindle tumor with neural/myoid markers",
                      "Kinase fusion panel",
                      "NTRK/RET/RAF1/ALK/FGFR1/EGFR/BRAF alterations.",
                    ],
                    [
                      "Round-cell/desmoplastic tumor",
                      "EWSR1::WT1",
                      "EWSR1 break-apart alone is less specific.",
                    ],
                    [
                      "Melanocytic soft-tissue tumor",
                      "EWSR1::ATF1 / CREB1",
                      "Separate CCS from AFH and FET-CREB epithelioid tumor.",
                    ],
                    [
                      "Intraluminal cardiac/vascular sarcoma",
                      "MDM2/CDK4 amplification",
                      "Supportive but not specific.",
                    ],
                  ].map((r, i) => (
                    <tr key={i}>
                      <td className="py-2 pr-3 font-semibold">{r[0]}</td>
                      <td className="py-2 pr-3 text-slate-700">{r[1]}</td>
                      <td className="py-2 text-slate-700">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
        <Panel title="Critical differential diagnosis: pattern-based checkpoints">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-slate-500">
                  <th className="py-2 pr-3">Diagnostic problem</th>
                  <th className="py-2 pr-3">Most useful discriminator</th>
                  <th className="py-2">Next step</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  [
                    "Bland but infiltrative myxoid lesion",
                    "Intramuscular myxoma: hypocellular, hypovascular, bland; deep angiomyxoma: pelvic, infiltrative, thick-walled vessels; juxta-articular myxoma: periarticular cystic/fibrin change.",
                    "Use site and vessel pattern first; GNAS only for selected intramuscular/cellular myxoma cases.",
                  ],
                  [
                    "Acral myxoid/chondroid lesion",
                    "AFCMT: multinodular fibrovascular septa and bland cells; OGT-rearranged neoplasm: epithelioid cords/nests in hyalinized/fibromyxoid stroma.",
                    "THBS1::ADGRF5 for AFCMT when needed; OGT fusion required for OGT-rearranged neoplasm.",
                  ],
                  [
                    "EWSR1/FUS-rearranged epithelioid tumor",
                    "AFH, CCS, and FET-CREB epithelioid mesenchymal tumor can share fusion family members but differ in lineage markers and architecture.",
                    "Identify exact fusion partner and integrate desmin/SOX9, melanocytic markers, keratin, site, and pseudocapsule/lymphoid cuff.",
                  ],
                  [
                    "INI1-deficient epithelioid/rhabdoid tumor",
                    "Epithelioid sarcoma versus extrarenal rhabdoid tumor; age, site, pseudogranulomatous architecture, and rhabdoid morphology matter.",
                    "INI1 with internal control; keratin/EMA, myogenin/MYOD1, WT1, and clinical context.",
                  ],
                  [
                    "TFE3-positive epithelioid tumor",
                    "ASPS, TFE3-rearranged PEComa, and renal cell carcinoma may overlap.",
                    "Use melanocytic and smooth-muscle markers, epithelial markers, site, and fusion partner.",
                  ],
                  [
                    "Spindle cell tumor with CD34/S100",
                    "Kinase-altered spindle-cell neoplasm is a molecularly heterogeneous group.",
                    "Use RNA-based fusion panel; do not rely on pan-TRK or CD34/S100 alone.",
                  ],
                  [
                    "Intraluminal large-vessel mass",
                    "Intimal sarcoma versus thrombus or metastatic tumor.",
                    "Demonstrate malignant spindle-cell neoplasm and assess MDM2/CDK4 amplification; amplification alone is not specific.",
                  ],
                ].map((r, i) => (
                  <tr key={i}>
                    <td className="py-3 pr-3 font-semibold">{r[0]}</td>
                    <td className="py-3 pr-3 text-slate-700">{r[1]}</td>
                    <td className="py-3 text-slate-700">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Molecular testing and reporting checklist">
          <Bullets
            items={[
              "State the exact anatomic site, depth, relationship to a named structure, and clinical setting; for myxoid lesions, note periarticular versus intramuscular versus pelviperineal location.",
              "Describe architecture, cellularity, cytologic atypia, mitotic activity, necrosis, vascular pattern, matrix type, and any distinctive inclusions or pigment.",
              "Report the complete immunophenotype, including internal controls for INI1/SMARCB1 and any other loss-based marker.",
              "For fusion-driven tumors, identify the fusion partner whenever possible; a generic EWSR1/FUS rearrangement may not be sufficiently specific.",
              "For kinase-altered spindle-cell neoplasms, favor RNA-based fusion testing when available; document the actual kinase alteration.",
              "For intimal sarcoma, document intraluminal origin and report MDM2/CDK4 results with the caveat that amplification is supportive, not specific.",
              "Separate diagnostic certainty from biologic behavior; apply the entity-specific criteria rather than relying on atypia or molecular results alone.",
            ]}
          />
        </Panel>
    </>
  );
}

function Ref_round() {
  return (
    <>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-bold text-slate-900">
            High-yield differential: four major molecular classes
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-slate-500">
                  <th className="py-2 pr-3">Feature</th>
                  <th className="py-2 pr-3">Ewing</th>
                  <th className="py-2 pr-3">NFATC2</th>
                  <th className="py-2 pr-3">BCOR-altered</th>
                  <th className="py-2">CIC-rearranged</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  [
                    "Architecture",
                    "Sheets",
                    "Cords/nests/trabeculae",
                    "Sheets/nests/fascicles",
                    "Sheets; lobulated",
                  ],
                  [
                    "Stroma",
                    "Usually scant",
                    "Fibrohyaline / myxohyaline",
                    "Delicate capillaries; variable myxoid",
                    "Fibrous septa; focal myxoid",
                  ],
                  [
                    "CD99",
                    "Strong diffuse membranous",
                    "Variable; often dot-like",
                    "Positive in ~50%",
                    "Often patchy",
                  ],
                  [
                    "Helpful IHC",
                    "NKX2-2, PAX7",
                    "PAX7, NKX2-2; variable NKX3-1",
                    "BCOR, SATB2, cyclin D1; cyclin B3 in BCOR::CCNB3",
                    "ETV4, WT1, DUX4",
                  ],
                  [
                    "Molecular class",
                    "FET–ETS",
                    "EWSR1/FUS::NFATC2",
                    "BCOR fusion/ITD; selected YWHAE/KDM2B",
                    "CIC fusion, usually CIC::DUX4",
                  ],
                ].map((r, i) => (
                  <tr key={i}>
                    {r.map((v, j) =>
                      j === 0 ? (
                        <td key={j} className="py-3 pr-3 font-semibold">
                          {v}
                        </td>
                      ) : (
                        <td key={j} className="py-3 pr-3 text-slate-700">
                          {v}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
    </>
  );
}



function Ref_fibro() {
  return (
    <>
      <Panel title="Common lookalike pairs: what separates them">
        <PairTable rows={fibroDifferential.map((r): [string, string] => [r[0] + " vs " + r[1], r[2]])} />
      </Panel>
      <Panel title="Immunostain quick guide">
        <PairTable rows={fibroMarkerGuide} />
      </Panel>
    </>
  );
}

const REFS: Record<CatId, () => ReactNode> = {
  adipocytic: Ref_adipocytic,
  fibro: Ref_fibro,
  fibrohist: Ref_fibrohist,
  vascular: Ref_vascular,
  pericytic: Ref_pericytic,
  muscle: Ref_muscle,
  gist: Ref_gist,
  nerve: Ref_nerve,
  chondro: Ref_chondro,
  uncertain: Ref_uncertain,
  round: Ref_round,
};

function EntityCard({
  entity,
  isOpen,
  onToggle,
}: {
  entity: Entity;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <article
      id={entity.id}
      className="scroll-mt-28 md:scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full flex-col gap-3 p-5 text-left hover:bg-slate-50 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <div className="flex flex-wrap gap-2">
            {entity.group && (
              <span className="rounded-md bg-teal-50 px-2 py-1 text-[10px] font-bold uppercase text-teal-800">
                {entity.group}
              </span>
            )}
            {entity.behavior && entity.behavior !== entity.group && (
              <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] text-slate-600">
                {entity.behavior}
              </span>
            )}
            {entity.figs.length > 0 && (
              <span className="rounded-md bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-800">
                {entity.figs.length} {entity.figs.length === 1 ? "image" : "images"}
              </span>
            )}
            {entity.supplement.length > 0 && (
              <span className="rounded-md bg-indigo-50 px-2 py-1 text-[10px] font-semibold text-indigo-800">
                + lecture points
              </span>
            )}
          </div>
          <h3 className="mt-2 text-lg font-bold text-slate-950">{entity.name}</h3>
          {entity.site && <p className="mt-1 text-sm text-slate-500">{entity.site}</p>}
        </div>
        <span className="shrink-0 text-sm font-semibold text-teal-800">
          {isOpen ? "Collapse −" : "View profile +"}
        </span>
      </button>

      {isOpen && (
        <div className="grid grid-cols-1 gap-6 border-t border-slate-100 p-5 lg:grid-cols-2">
          <div>
            {entity.definition && (
              <>
                <SubHead first>Definition</SubHead>
                <Bullets items={[entity.definition]} />
              </>
            )}
            {entity.clinical.length > 0 && (
              <>
                <SubHead first={!entity.definition}>Clinical profile</SubHead>
                <Bullets items={entity.clinical} />
              </>
            )}
            {entity.criteria.length > 0 && (
              <>
                <SubHead>Diagnostic criteria</SubHead>
                <Bullets items={entity.criteria} />
              </>
            )}
            {entity.prognosis.length > 0 && (
              <>
                <SubHead>Prognosis and behavior</SubHead>
                <Bullets items={entity.prognosis} />
              </>
            )}
          </div>
          <div>
            <SubHead first>Histopathology</SubHead>
            <Bullets items={entity.histology} />
            {entity.ihc.length > 0 && (
              <>
                <SubHead>Immunohistochemistry</SubHead>
                <Bullets items={entity.ihc} />
              </>
            )}
            {entity.molecular.length > 0 && (
              <>
                <SubHead>Molecular</SubHead>
                <Bullets items={entity.molecular} />
              </>
            )}
          </div>
          {entity.figs.length > 0 && (
            <div className="lg:col-span-2">
              <SubHead first>Images</SubHead>
              <Figs ids={entity.figs} />
            </div>
          )}
          {entity.differential.length > 0 && (
            <div className="lg:col-span-2">
              <SubHead first>Differential diagnosis</SubHead>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <tbody className="divide-y divide-slate-100">
                    {entity.differential.map((entry, index) => (
                      <tr key={index}>
                        <td className="w-1/4 py-2.5 pr-3 align-top font-semibold">{entry[0]}</td>
                        <td className="py-2.5 leading-6 text-slate-700">{entry[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {entity.pitfalls.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 lg:col-span-2">
              <h4 className="mb-2 text-sm font-bold text-amber-950">Diagnostic pitfalls</h4>
              <Bullets items={entity.pitfalls} />
            </div>
          )}
          {entity.supplement.length > 0 && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 lg:col-span-2">
              <h4 className="mb-2 text-sm font-bold text-indigo-950">
                Additional points from lectures (Kilpatrick; Goldblum)
              </h4>
              <Bullets items={entity.supplement} />
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default function SoftTissueTumorsPage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<"All" | CatId>("All");
  const [opened, setOpened] = useState<string[]>([
    "alt-well-differentiated-liposarcoma-wdlps",
    "nodular-fasciitis",
    "synovial-sarcoma",
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entities.filter(
      (e) =>
        (cat === "All" || e.cat === cat) &&
        [
          e.name,
          e.group,
          e.behavior,
          e.site,
          e.definition,
          ...e.clinical,
          ...e.criteria,
          ...e.histology,
          ...e.ihc,
          ...e.molecular,
          ...e.differential.flat(),
          ...e.pitfalls,
          ...e.prognosis,
          ...e.supplement,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q),
    );
  }, [query, cat]);

  const byCat = (id: CatId) => filtered.filter((e) => e.cat === id);
  const countOf = (id: CatId) => entities.filter((e) => e.cat === id).length;
  const toggle = (id: string) =>
    setOpened((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  const jumpTo = (id: string) => {
    setQuery("");
    setCat("All");
    setOpened((cur) => (cur.includes(id) ? cur : [...cur, id]));
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const renderEntities = (id: CatId) => {
    const list = byCat(id);
    return (
      <div className="space-y-3">
        {list.map((e) => (
          <EntityCard key={e.id} entity={e} isOpen={opened.includes(e.id)} onToggle={() => toggle(e.id)} />
        ))}
        {list.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No matching entity in this section.
          </div>
        )}
      </div>
    );
  };

  return (
    <main id="top" className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-6 pt-10">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
            PathologyGPS / Soft Tissue &amp; Bone / Soft Tissue Tumors
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 md:text-5xl">
            Soft Tissue Tumors: WHO 5th Edition Reference
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-slate-500">
            All soft tissue tumor families in outline form: adipocytic, fibroblastic, fibrohistiocytic,
            vascular, pericytic, muscle, GIST, nerve sheath, chondro-osseous, uncertain differentiation,
            and undifferentiated round cell sarcomas, with a lecture-supplemented image atlas.
          </p>
        </div>
      </header>

      <nav
        aria-label="Jump to section"
        className="sticky top-[58px] z-20 border-b border-slate-200 bg-white/95 backdrop-blur md:top-0"
      >
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-3 py-2 md:grid md:grid-cols-3 md:gap-2 md:overflow-visible md:px-5 md:py-3 lg:grid-cols-4 xl:grid-cols-6">
          {cats.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              title={c.label}
              className="group flex shrink-0 items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 transition hover:border-teal-700 hover:bg-teal-700 md:shrink md:gap-2 md:rounded-xl md:px-3 md:py-2"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-teal-700 text-[10px] font-bold text-white group-hover:bg-white group-hover:text-teal-800 md:h-7 md:w-7 md:rounded-lg md:text-xs">
                {c.n}
              </span>
              <span className="min-w-0">
                <span className="block whitespace-nowrap text-xs font-bold text-teal-900 group-hover:text-white md:truncate md:text-sm">{c.label}</span>
                <span className="hidden text-[11px] text-teal-800/80 group-hover:text-teal-50 md:block">
                  {countOf(c.id)} entities
                </span>
              </span>
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-7xl space-y-14 px-5 py-8">
        <section aria-labelledby="glance-title" className="space-y-5">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-teal-700">At a glance</div>
            <h2 id="glance-title" className="mt-1 text-2xl font-bold text-slate-950">
              Key points and entity map
            </h2>
            <p className="mt-1 text-sm text-slate-500">Click an entity name to open its full profile below.</p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {cats.map((c) => {
              const list = entities.filter((e) => e.cat === c.id);
              return (
                <section key={c.id} className="flex flex-col overflow-hidden rounded-2xl border border-teal-200 bg-white shadow-sm">
                  <div className="h-1 bg-teal-600" />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-slate-950">
                        {c.n}. {c.label}
                      </h3>
                      <a href={`#${c.id}`} className="text-xs font-semibold text-teal-800 hover:underline">
                        Go ↓
                      </a>
                    </div>
                    <SubHead first>Entities</SubHead>
                    <div className="flex flex-wrap gap-1.5">
                      {list.map((e) => (
                        <button
                          key={e.id}
                          type="button"
                          onClick={() => jumpTo(e.id)}
                          className="rounded-full border border-slate-300 bg-white px-2.5 py-1 text-left text-xs text-slate-700 hover:border-teal-600 hover:text-teal-800"
                        >
                          {e.name}
                        </button>
                      ))}
                    </div>
                    <SubHead>Key points</SubHead>
                    <Bullets items={glance[c.id]} />
                  </div>
                </section>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-teal-700">Entity reference</div>
              <h2 className="mt-1 text-2xl font-bold text-slate-950">Search all {entities.length} entities</h2>
              <p className="mt-1 text-sm text-slate-500">Search by diagnosis, morphology, stain, fusion, or clinical clue.</p>
            </div>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. USP6, MDM2, NKX2-2, rosettes, myogenin..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 md:max-w-sm"
              aria-label="Search entities"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCat("All")}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${cat === "All" ? "bg-teal-700 text-white" : "border border-slate-300 bg-white text-slate-600"}`}
            >
              All
            </button>
            {cats.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${cat === c.id ? "bg-teal-700 text-white" : "border border-slate-300 bg-white text-slate-600"}`}
              >
                {c.label}
              </button>
            ))}
            <span className="mx-1 hidden h-5 w-px bg-slate-300 sm:block" />
            <button
              type="button"
              onClick={() => setOpened(filtered.map((e) => e.id))}
              className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-teal-600"
            >
              Expand all
            </button>
            <button
              type="button"
              onClick={() => setOpened([])}
              className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-teal-600"
            >
              Collapse all
            </button>
            <span className="text-xs text-slate-500">
              {filtered.length} of {entities.length} shown
            </span>
          </div>
        </section>

        {cats.map((c) => {
          const Ref = REFS[c.id];
          return (
            <section key={c.id} className="space-y-6">
              <CatHeading id={c.id} n={c.n} title={c.label} sub={c.sub} count={countOf(c.id)} />
              <details className="rounded-2xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer text-sm font-semibold text-teal-800">
                  Reference tables and checklists
                </summary>
                <div className="mt-4 space-y-5">
                  <Ref />
                </div>
              </details>
              {renderEntities(c.id)}
              {c.id === "chondro" && (
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <Panel title="Lecture mimics: digital osteochondromatous lesions">
                    <Bullets
                      items={[
                        "Bizarre parosteal osteochondromatous proliferation (Nora lesion): age 25-35, small bones of the hands and feet, recurrence up to 50% (Kilpatrick)",
                        "Subungual exostosis: age 15-25, great toe in about 75%, t(X;6) (Kilpatrick)",
                        "Both are bone-surface lesions with cartilage and bone; they are not soft tissue chondroma or osteosarcoma (Kilpatrick)",
                      ]}
                    />
                    <Figs ids={panelFigs["digital-mimics"] ?? []} />
                  </Panel>
                  <Panel title="Lecture mimics: calcified deposits">
                    <Bullets
                      items={[
                        "Calcium pyrophosphate dihydrate deposition (pseudogout) and tumoral calcinosis can present as calcified periarticular masses (Kilpatrick)",
                        "Correlate imaging with crystal type and the histiocytic/giant-cell reaction (Kilpatrick)",
                      ]}
                    />
                    <Figs ids={panelFigs["calcified-mimics"] ?? []} />
                  </Panel>
                </div>
              )}
            </section>
          );
        })}

        <footer className="border-t border-slate-200 py-5 text-xs leading-5 text-slate-500">
          <b className="text-slate-700">Scope note:</b> Content follows the WHO Classification of Tumours, 5th
          edition (Soft Tissue and Bone Tumours). Where the lectures differ from WHO 5th edition, WHO 5th edition is
          used. Lecture additions are labeled and attributed: S. E. Kilpatrick, MD (Cleveland Clinic lectures on
          fatty tumors, soft tissue mimickers, and non-neoplastic orthopedic pathology) and J. R. Goldblum, MD
          (common morphologic patterns; well-differentiated lipomatous tumors). The myxoid pleomorphic liposarcoma profile is supplemented from PathologyOutlines (R. Perret, MD; updated 2022), labeled "(PathologyOutlines)", including its IHC panel. Each figure lists its source.
          Confirm with the current WHO classification, literature, institutional protocols, and clinical correlation.
        </footer>
      </div>
    </main>
  );
}
