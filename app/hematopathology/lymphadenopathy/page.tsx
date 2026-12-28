import type { Metadata } from "next";
import {
  entities,
  entityExtras,
  entityFigures,
  glanceRules,
  normalIhc,
  normalNode,
  orientation,
  corePrinciple,
  patterns,
  pearls,
  type Entity,
  type Figure,
  type PatternId,
  type WhoBlock,
  whoBlocks,
} from "./data";

export const metadata: Metadata = {
  title: "Reactive Lymphadenopathies",
  description:
    "Normal lymph node, benign lymph node enlargement by pattern, and tumor-like lymphoid lesions that mimic lymphoma (WHO 5th ed.): causes, histology, immunohistochemistry and molecular findings, with annotated lecture images.",
};

const FIG_DIR = "/images/lymphadenopathy/";

/* Full class names (not built dynamically) so Tailwind keeps them. */
const tone: Record<PatternId, { chip: string; soft: string; bar: string; head: string; num: string }> = {
  follicular: {
    chip: "bg-teal-700 hover:bg-teal-800",
    soft: "border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100",
    bar: "border-teal-600",
    head: "text-teal-800",
    num: "bg-teal-700",
  },
  sinus: {
    chip: "bg-indigo-700 hover:bg-indigo-800",
    soft: "border-indigo-200 bg-indigo-50 text-indigo-900 hover:bg-indigo-100",
    bar: "border-indigo-600",
    head: "text-indigo-800",
    num: "bg-indigo-700",
  },
  interfollicular: {
    chip: "bg-amber-700 hover:bg-amber-800",
    soft: "border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100",
    bar: "border-amber-600",
    head: "text-amber-800",
    num: "bg-amber-700",
  },
  diffuse: {
    chip: "bg-rose-700 hover:bg-rose-800",
    soft: "border-rose-200 bg-rose-50 text-rose-900 hover:bg-rose-100",
    bar: "border-rose-600",
    head: "text-rose-800",
    num: "bg-rose-700",
  },
  tumorlike: {
    chip: "bg-fuchsia-700 hover:bg-fuchsia-800",
    soft: "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-900 hover:bg-fuchsia-100",
    bar: "border-fuchsia-600",
    head: "text-fuchsia-800",
    num: "bg-fuchsia-700",
  },
};

/* Figure numbers follow page order: normal node first, then entities by pattern. */
const figNo = new Map<string, number>();
{
  let k = 0;
  for (const s of normalNode) for (const f of s.figures) figNo.set(f.file, ++k);
  for (const p of patterns)
    for (const e of entities.filter((x) => x.pattern === p.id))
      for (const f of entityFigures[e.id] ?? []) figNo.set(f.file, ++k);
}

function Outline({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="min-w-0">
      <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{title}</h4>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-700 marker:text-slate-400">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

function Figures({ figures }: { figures: Figure[] }) {
  if (!figures.length) return null;
  return (
    <div
      className={`mt-4 grid grid-cols-1 gap-4 ${figures.length > 1 ? "lg:grid-cols-2" : "max-w-3xl"}`}
    >
      {figures.map((f) => (
        <figure key={f.file} className="min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={FIG_DIR + f.file}
            alt={f.alt}
            loading="lazy"
            className="h-auto w-full rounded-xl border border-slate-200 bg-white"
          />
          <figcaption className="mt-1.5 text-xs leading-5 text-slate-600">
            <span className="font-semibold text-slate-800">Figure {figNo.get(f.file)}.</span>{" "}
            {f.caption}
            <span className="mt-0.5 block text-slate-500">Source: {f.credit}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

const whoTitles: [keyof WhoBlock, string][] = [
  ["clinical", "Clinical profile"],
  ["criteria", "Essential / desirable criteria"],
  ["histology", "Histopathology"],
  ["ihc", "Immunophenotype"],
  ["molecular", "Molecular / cytology"],
  ["differential", "Differential diagnosis"],
  ["prognosis", "Prognosis"],
];

function WhoBox({ w }: { w: WhoBlock }) {
  return (
    <div className="mt-5 rounded-xl border border-fuchsia-200 bg-fuchsia-50/40 p-4">
      <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-fuchsia-800">
        WHO 5th edition: tumor-like lesions
      </h4>
      <div className="mt-3 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {whoTitles.map(([k, t]) =>
          w[k] && w[k]!.length > 0 ? <Outline key={k} title={t} items={w[k]!} /> : null,
        )}
      </div>
    </div>
  );
}

function EntityCard({ e, n }: { e: Entity; n: number }) {
  const t = tone[e.pattern];
  const figs = entityFigures[e.id] ?? [];
  const extra = entityExtras[e.id];
  return (
    <article
      id={e.id}
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6"
    >
      <header className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className={`mt-0.5 inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${t.num}`}
        >
          {n}
        </span>
        <div className="min-w-0">
          {e.group && (
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-fuchsia-800">{e.group}</p>
          )}
          <h3 className="text-lg font-bold leading-snug tracking-tight text-slate-900">{e.name}</h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">{e.clue}</p>
        </div>
      </header>

      <Figures figures={figs} />

      <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Outline title="Causes / setting" items={e.causes} />
        <Outline title="Histology" items={e.histology} />
        <Outline title="IHC & molecular" items={e.ihc} />
      </div>

      {whoBlocks[e.id] && <WhoBox w={whoBlocks[e.id]} />}

      {extra && extra.length > 0 && (
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <Outline title="Additional points (lecture)" items={extra} />
        </div>
      )}
    </article>
  );
}

export default function LymphadenopathyPage() {
  const numbered = entities.map((e, i) => ({ e, n: i + 1 }));
  const hasFig = (id: string) => (entityFigures[id] ?? []).length > 0;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
            PathologyGPS / Hematopathology
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
            Reactive Lymphadenopathies
          </h1>
          <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-600">
            The normal lymph node, then benign causes of lymph node enlargement grouped by
            predominant architectural pattern, followed by tumor-like lesions that mimic lymphoma (WHO 5th edition). Each entity is a short outline of causes,
            histology, and immunohistochemical and molecular findings, with annotated images.
          </p>
        </div>
      </header>

      <nav
        aria-label="Sections"
        className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 py-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 md:px-8"
      >
        <a href="#glance" style={{ color: "#fff" }} className="rounded-xl bg-slate-800 px-4 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-slate-900">
          At a glance
        </a>
        <a href="#normal" style={{ color: "#fff" }} className="rounded-xl bg-slate-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700">
          Normal lymph node
        </a>
        {patterns.map((p) => (
          <a
            key={p.id}
            href={`#pattern-${p.id}`}
            style={{ color: "#fff" }}
            className={`rounded-xl px-4 py-3 text-center text-sm font-semibold text-white shadow-sm transition ${tone[p.id].chip}`}
          >
            {p.title}
          </a>
        ))}
      </nav>

      <div className="mx-auto max-w-7xl space-y-7 px-5 pb-12 md:px-8">
        {/* ------------------------------------------------------------ at a glance */}
        <section
          id="glance"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
        >
          <h2 className="text-xl font-bold tracking-tight text-slate-900">At a glance</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-700 marker:text-slate-400">
            {glanceRules.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          <div className="mt-5 space-y-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                Normal lymph node
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {normalNode.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-100"
                  >
                    {s.title}
                    {s.figures.length > 0 && <span aria-label="has images"> 📷</span>}
                  </a>
                ))}
              </div>
            </div>
            {patterns.map((p) => (
              <div key={p.id}>
                <h3 className={`text-xs font-bold uppercase tracking-[0.12em] ${tone[p.id].head}`}>
                  {p.title}
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {numbered
                    .filter(({ e }) => e.pattern === p.id)
                    .map(({ e, n }) => (
                      <a
                        key={e.id}
                        href={`#${e.id}`}
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${tone[p.id].soft}`}
                      >
                        {n}. {e.name}
                        {hasFig(e.id) && <span aria-label="has images"> 📷</span>}
                      </a>
                    ))}
                </div>
              </div>
            ))}
            <p className="text-xs text-slate-500">📷 = entity or section includes lecture images.</p>
          </div>
        </section>

        {/* ------------------------------------------------------------ normal node */}
        <section id="normal" className="scroll-mt-24">
          <div className="mb-4 border-l-4 border-slate-500 pl-4">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">Normal lymph node</h2>
            <p className="mt-1 text-sm text-slate-600">
              Knowing normal morphology and immunophenotype is the basis for diagnosing reactive and
              neoplastic lymphoid disorders.
            </p>
          </div>
          <div className="space-y-4">
            {normalNode.map((s) => (
              <article
                key={s.id}
                id={s.id}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6"
              >
                <h3 className="text-lg font-bold leading-snug tracking-tight text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{s.glance}</p>
                <Figures figures={s.figures} />
                <div className="mt-5">
                  <Outline title="Key points" items={s.points} />
                </div>
              </article>
            ))}

            <article
              id="normal-ihc"
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6"
            >
              <h3 className="text-lg font-bold leading-snug tracking-tight text-slate-900">
                Immunophenotype by compartment
              </h3>
              <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm leading-5">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="border-b px-3 py-2.5 font-bold">Cell / compartment</th>
                      <th className="border-b px-3 py-2.5 font-bold">Typical markers</th>
                    </tr>
                  </thead>
                  <tbody>
                    {normalIhc.map(([cell, markers]) => (
                      <tr key={cell} className="odd:bg-white even:bg-slate-50/60">
                        <td className="border-b border-slate-200 px-3 py-2 align-top font-semibold text-slate-900">
                          {cell}
                        </td>
                        <td className="border-b border-slate-200 px-3 py-2 align-top text-slate-700">
                          {markers}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          </div>
        </section>

        {/* ------------------------------------------------------------ overview */}
        <section
          id="overview"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
        >
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Overview: all entities</h2>
          <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-600">
            The main question is whether a node biopsy shows a benign or a malignant process. A
            specific diagnosis usually needs morphology, clinical history, immunohistochemistry, and
            often serology, cultures or molecular tests. More than one nodal compartment can be
            involved, and the pattern can change as the disease evolves.
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm leading-5">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="w-12 border-b px-3 py-3 font-bold">#</th>
                  <th className="border-b px-3 py-3 font-bold">Entity</th>
                  <th className="border-b px-3 py-3 font-bold">Key clue</th>
                  <th className="border-b px-3 py-3 font-bold">Main mimic</th>
                </tr>
              </thead>
              {patterns.map((p) => (
                <tbody key={p.id}>
                  <tr>
                    <th
                      colSpan={4}
                      scope="colgroup"
                      className={`border-b border-t border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] ${tone[p.id].head}`}
                    >
                      {p.title}
                    </th>
                  </tr>
                  {numbered
                    .filter(({ e }) => e.pattern === p.id)
                    .map(({ e, n }) => (
                      <tr key={e.id} className="odd:bg-white even:bg-slate-50/60">
                        <td className="border-b border-slate-200 px-3 py-2.5 align-top text-slate-500">{n}</td>
                        <td className="border-b border-slate-200 px-3 py-2.5 align-top font-semibold text-slate-900">
                          <a href={`#${e.id}`} className="hover:underline">
                            {e.name}
                          </a>
                          {hasFig(e.id) && <span aria-label="has images"> 📷</span>}
                        </td>
                        <td className="border-b border-slate-200 px-3 py-2.5 align-top text-slate-700">{e.clue}</td>
                        <td className="border-b border-slate-200 px-3 py-2.5 align-top text-slate-700">{e.mimic}</td>
                      </tr>
                    ))}
                </tbody>
              ))}
            </table>
          </div>
        </section>

        {/* ----------------------------------------------- entities by pattern */}
        {patterns.map((p) => (
          <section key={p.id} id={`pattern-${p.id}`} className="scroll-mt-24">
            <div className={`mb-4 border-l-4 pl-4 ${tone[p.id].bar}`}>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">{p.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{p.blurb}</p>
            </div>
            {p.id === "tumorlike" && (
              <section
                id="orientation"
                className="mb-4 scroll-mt-24 rounded-2xl border border-fuchsia-200 bg-fuchsia-50/50 p-5 shadow-sm md:p-6"
              >
                <h3 className="text-lg font-bold tracking-tight text-fuchsia-950">
                  Diagnostic orientation: when to consider these lesions
                </h3>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-white">
                        <th className="border border-fuchsia-100 p-3">Clinical / morphologic clue</th>
                        <th className="border border-fuchsia-100 p-3">Consider</th>
                        <th className="border border-fuchsia-100 p-3">Key discriminator</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orientation.map(([clue, consider, disc, id]) => (
                        <tr key={id} className="align-top odd:bg-white even:bg-fuchsia-50/40">
                          <td className="border border-fuchsia-100 p-3 leading-6">{clue}</td>
                          <td className="border border-fuchsia-100 p-3 font-semibold leading-6">
                            <a href={`#${id}`} className="text-fuchsia-900 hover:underline">
                              {consider}
                            </a>
                          </td>
                          <td className="border border-fuchsia-100 p-3 leading-6">{disc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-sm leading-6 text-fuchsia-950">
                  <strong>Core principle:</strong> {corePrinciple}
                </p>
              </section>
            )}
            <div className="space-y-4">
              {numbered
                .filter(({ e }) => e.pattern === p.id)
                .map(({ e, n }) => (
                  <EntityCard key={e.id} e={e} n={n} />
                ))}
            </div>
          </section>
        ))}

        {/* ------------------------------------------------------------- pearls */}
        <section
          id="pearls"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
        >
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Pearls and pitfalls</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-700 marker:text-slate-400">
            {pearls.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <p className="text-xs leading-5 text-slate-500">
          Sources: Hsi ED, Schnitzer B. The Reactive Lymphadenopathies. In: Jaffe, Hematopathology,
          Chapter 9 (outlines). Tumor-like lesions: WHO Classification of Haematolymphoid Tumours, 5th ed.
          (chapter “Tumour-like lesions with B-cell predominance” and T-cell-predominant lesions). Lecture material and images: Zenggang Pan, MD, PhD (Yale University
          School of Medicine), “Normal Lymph Node” (2018) and “Lymph Node/Lymphoid Pathology” (2018);
          Lawrence M. Weiss, MD, “Histiocytic and Dendritic Proliferations.” Each figure carries its
          own source line. This page is an educational summary; correlate with clinical,
          microbiologic and serologic findings.
        </p>
      </div>
    </main>
  );
}
