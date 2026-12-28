import type { Metadata } from "next";
import {
  checklist,
  comparisonRows,
  coreCards,
  entities,
  entityFigures,
  glanceRules,
  groups,
  ihcRules,
  lastTable,
  mesComparison,
  mesPractical,
  pearls,
  principles,
  quickIhc,
  sources,
  workflow,
  type Entity,
  type Figure,
  type GroupId,
} from "./data";

export const metadata: Metadata = {
  title: "Vulva and Vagina: Epithelial and Mesenchymal Tumors",
  description:
    "Epithelial and mesenchymal tumors of the vulva and vagina (WHO classification): HPV-associated and HPV-independent squamous lesions, p16/p53 interpretation, glandular and mammary-type tumors, Paget disease and benign vaginal tumors, with annotated lecture images.",
};

const FIG_DIR = "/images/vulva-vagina/";

/* Full class names (not built dynamically) so Tailwind keeps them. */
const tone: Record<GroupId, { chip: string; soft: string; bar: string; head: string; num: string }> = {
  squamous: {
    chip: "bg-rose-700 hover:bg-rose-800",
    soft: "border-rose-200 bg-rose-50 text-rose-900 hover:bg-rose-100",
    bar: "border-rose-600",
    head: "text-rose-800",
    num: "bg-rose-700",
  },
  glandular: {
    chip: "bg-indigo-700 hover:bg-indigo-800",
    soft: "border-indigo-200 bg-indigo-50 text-indigo-900 hover:bg-indigo-100",
    bar: "border-indigo-600",
    head: "text-indigo-800",
    num: "bg-indigo-700",
  },
  vaginal: {
    chip: "bg-teal-700 hover:bg-teal-800",
    soft: "border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100",
    bar: "border-teal-600",
    head: "text-teal-800",
    num: "bg-teal-700",
  },
  mesenchymal: {
    chip: "bg-violet-700 hover:bg-violet-800",
    soft: "border-violet-200 bg-violet-50 text-violet-900 hover:bg-violet-100",
    bar: "border-violet-600",
    head: "text-violet-800",
    num: "bg-violet-700",
  },
  other: {
    chip: "bg-amber-700 hover:bg-amber-800",
    soft: "border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100",
    bar: "border-amber-600",
    head: "text-amber-800",
    num: "bg-amber-700",
  },
};

/* Figure numbers follow page order (groups, then entities within each group). */
const figNo = new Map<string, number>();
{
  let k = 0;
  for (const g of groups)
    for (const e of entities.filter((x) => x.group === g.id))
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

function EntityCard({ e, n }: { e: Entity; n: number }) {
  const t = tone[e.group];
  const figs = entityFigures[e.id] ?? [];
  const blocks: [string, string[]][] = [
    ["Setting & clinical", e.setting],
    ["Histology", e.histology],
    ["IHC & molecular", e.ihc],
    ["Differential diagnosis", e.differential],
    ["WHO diagnostic criteria", e.criteria],
    ["Prognosis", e.prognosis],
  ];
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
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-600">
              {e.site}
            </span>
            {e.lectureOnly && (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-amber-900">
                Lecture content
              </span>
            )}
          </div>
          <h3 className="mt-1 text-lg font-bold leading-snug tracking-tight text-slate-900">{e.name}</h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">{e.clue}</p>
        </div>
      </header>

      <Figures figures={figs} />

      <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {blocks.map(([title, items]) =>
          items.length > 0 ? <Outline key={title} title={title} items={items} /> : null,
        )}
      </div>

      {e.pitfalls.length > 0 && (
        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <Outline title="Diagnostic pitfall" items={e.pitfalls} />
        </div>
      )}

      {e.extras.length > 0 && (
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <Outline title="Additional points (lecture)" items={e.extras} />
        </div>
      )}
    </article>
  );
}

function DataTable({
  headers,
  rows,
  min,
}: {
  headers: string[];
  rows: string[][];
  min: string;
}) {
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
      <table className={`w-full ${min} border-collapse text-left text-sm leading-5`}>
        <thead className="bg-slate-100 text-slate-700">
          <tr>
            {headers.map((h) => (
              <th key={h} className="border-b px-3 py-2.5 font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="odd:bg-white even:bg-slate-50/60">
              {r.map((c, i) => (
                <td
                  key={i}
                  className={`border-b border-slate-200 px-3 py-2 align-top ${i === 0 ? "font-semibold text-slate-900" : "text-slate-700"}`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function VulvaVaginaPage() {
  const numbered = entities.map((e, i) => ({ e, n: i + 1 }));
  const hasFig = (id: string) => (entityFigures[id] ?? []).length > 0;
  const white = { color: "#fff" } as const;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-700">
            PathologyGPS / Female Genital Tract / Vulva and Vagina
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
            Vulva and Vagina: Epithelial and Mesenchymal Tumors
          </h1>
          <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-600">
            A morphology-first guide to epithelial and selected mesenchymal lesions of the vulva and vagina, based on the WHO
            classification: HPV/p53 classification, invasion, site-of-origin rules, and practical
            immunohistochemical separation of mimics. Each entity is a short outline with annotated
            lecture images where available.
          </p>
        </div>
      </header>

      <nav
        aria-label="Sections"
        className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 py-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 md:px-8"
      >
        <a href="#glance" style={white} className="rounded-xl bg-slate-800 px-4 py-3 text-center text-sm font-semibold shadow-sm transition hover:bg-slate-900">
          At a glance
        </a>
        <a href="#p16-p53" style={white} className="rounded-xl bg-slate-600 px-4 py-3 text-center text-sm font-semibold shadow-sm transition hover:bg-slate-700">
          p16 / p53 guide
        </a>
        {groups.map((g) => (
          <a
            key={g.id}
            href={`#group-${g.id}`}
            style={white}
            className={`rounded-xl px-4 py-3 text-center text-sm font-semibold shadow-sm transition ${tone[g.id].chip}`}
          >
            {g.title}
          </a>
        ))}
        <a href="#approach" style={white} className="rounded-xl bg-slate-600 px-4 py-3 text-center text-sm font-semibold shadow-sm transition hover:bg-slate-700">
          Diagnostic approach
        </a>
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

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
            {coreCards.map(([kicker, title, text]) => (
              <div key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{kicker}</p>
                <h3 className="mt-1 text-base font-semibold text-slate-900">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-4">
            {groups.map((g) => (
              <div key={g.id}>
                <h3 className={`text-xs font-bold uppercase tracking-[0.12em] ${tone[g.id].head}`}>
                  {g.title}
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {numbered
                    .filter(({ e }) => e.group === g.id)
                    .map(({ e, n }) => (
                      <a
                        key={e.id}
                        href={`#${e.id}`}
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${tone[g.id].soft}`}
                      >
                        {n}. {e.name}
                        {hasFig(e.id) && <span aria-label="has images"> 📷</span>}
                      </a>
                    ))}
                </div>
              </div>
            ))}
            <p className="text-xs text-slate-500">📷 = entity includes lecture images.</p>
          </div>
        </section>

        {/* ------------------------------------------------ site-of-origin principles */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Classification and key principles
          </h2>
          <div className="mt-3">
            <Outline title="Site of origin and scope" items={principles} />
          </div>
        </section>

        {/* ------------------------------------------------------- p16 / p53 guide */}
        <section
          id="p16-p53"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
        >
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            p16 / p53 interpretation guide
          </h2>
          <DataTable
            headers={["Marker pattern", "Practical interpretation"]}
            rows={ihcRules}
            min="min-w-[640px]"
          />
          <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            Important: basal-only p53 overexpression can occur in inflammatory dermatoses. Do not call a
            mutation-type pattern from this finding alone. If p53 is indeterminate, TP53 sequencing may be
            useful.
          </p>

          <h3 className="mt-7 text-lg font-bold tracking-tight text-slate-900">
            Squamous neoplasia: side by side
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            The key diagnostic axis is precursor/invasive status plus HPV and p53 phenotype.
          </p>
          <DataTable
            headers={["Entity", "Histology", "IHC pattern", "Classification"]}
            rows={comparisonRows}
            min="min-w-[900px]"
          />

          <h3 className="mt-7 text-lg font-bold tracking-tight text-slate-900">
            Vaginal SIL: two-tier classification (LAST / WHO)
          </h3>
          <DataTable
            headers={["LAST / WHO category", "Legacy terminology", "Interpretation"]}
            rows={lastTable}
            min="min-w-[640px]"
          />
        </section>

        {/* ------------------------------------------------- mesenchymal guide */}
        <section
          id="mes-guide"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
        >
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Vulvar mesenchymal tumors: practical approach
          </h2>
          <DataTable headers={["Feature", "Diagnostic use"]} rows={mesPractical} min="min-w-[640px]" />
          <h3 className="mt-7 text-lg font-bold tracking-tight text-slate-900">
            Side-by-side comparison
          </h3>
          <DataTable
            headers={["Entity", "Key morphology", "IHC / molecular clues", "Behavior"]}
            rows={mesComparison}
            min="min-w-[900px]"
          />
        </section>

        {/* ------------------------------------------------------------ overview */}
        <section
          id="overview"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
        >
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Overview: all entities</h2>
          <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-600">
            Entities that occur at both sites are combined; site-specific points are prefixed
            “Vulva:” or “Vagina:” inside each card. Lecture-only entities are marked.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm leading-5">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="w-12 border-b px-3 py-3 font-bold">#</th>
                  <th className="border-b px-3 py-3 font-bold">Entity</th>
                  <th className="border-b px-3 py-3 font-bold">Site</th>
                  <th className="border-b px-3 py-3 font-bold">Key clue</th>
                  <th className="border-b px-3 py-3 font-bold">Main mimic</th>
                </tr>
              </thead>
              {groups.map((g) => (
                <tbody key={g.id}>
                  <tr>
                    <th
                      colSpan={5}
                      scope="colgroup"
                      className={`border-b border-t border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] ${tone[g.id].head}`}
                    >
                      {g.title}
                    </th>
                  </tr>
                  {numbered
                    .filter(({ e }) => e.group === g.id)
                    .map(({ e, n }) => (
                      <tr key={e.id} className="odd:bg-white even:bg-slate-50/60">
                        <td className="border-b border-slate-200 px-3 py-2.5 align-top text-slate-500">{n}</td>
                        <td className="border-b border-slate-200 px-3 py-2.5 align-top font-semibold text-slate-900">
                          <a href={`#${e.id}`} className="hover:underline">
                            {e.name}
                          </a>
                          {hasFig(e.id) && <span aria-label="has images"> 📷</span>}
                        </td>
                        <td className="border-b border-slate-200 px-3 py-2.5 align-top text-slate-700">{e.site}</td>
                        <td className="border-b border-slate-200 px-3 py-2.5 align-top text-slate-700">{e.clue}</td>
                        <td className="border-b border-slate-200 px-3 py-2.5 align-top text-slate-700">{e.mimic}</td>
                      </tr>
                    ))}
                </tbody>
              ))}
            </table>
          </div>
        </section>

        {/* ----------------------------------------------------- entities by group */}
        {groups.map((g) => (
          <section key={g.id} id={`group-${g.id}`} className="scroll-mt-24">
            <div className={`mb-4 border-l-4 pl-4 ${tone[g.id].bar}`}>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">{g.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{g.blurb}</p>
            </div>
            <div className="space-y-4">
              {numbered
                .filter(({ e }) => e.group === g.id)
                .map(({ e, n }) => (
                  <EntityCard key={e.id} e={e} n={n} />
                ))}
            </div>
          </section>
        ))}

        {/* ------------------------------------------------- diagnostic approach */}
        <section
          id="approach"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
        >
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Diagnostic approach</h2>
          <h3 className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
            Stepwise workflow for a vulvar or vaginal mass or biopsy
          </h3>
          <ol className="mt-2 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-700">
            {workflow.map(([head, text]) => (
              <li key={head}>
                <strong className="text-slate-900">{head}</strong> {text}
              </li>
            ))}
          </ol>

          <h3 className="mt-7 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
            Quick IHC selection guide
          </h3>
          <DataTable
            headers={["Morphologic question", "Useful initial studies", "Interpretation"]}
            rows={quickIhc}
            min="min-w-[760px]"
          />

          <div className="mt-7">
            <Outline title="Reporting checklist" items={checklist} />
          </div>
        </section>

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
          Sources: {sources} Educational reference. Classification and IHC interpretation should be
          integrated with morphology, clinical context, sampling, and validated laboratory assays. Where
          the source does not specify an IHC panel or differential algorithm, this page says so rather
          than inventing one.
        </p>
      </div>
    </main>
  );
}
