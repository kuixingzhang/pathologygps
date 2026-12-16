import type { Metadata } from "next";
import { entities, patterns, pearls, type Entity, type PatternId } from "./data";

export const metadata: Metadata = {
  title: "Reactive Lymphadenopathies",
  description:
    "Outline reference for benign lymph node enlargement: causes, histology, immunohistochemistry and molecular findings.",
};

const FIG_DIR = "/images/lymphadenopathy/";

/* Full class names (not built dynamically) so Tailwind keeps them. */
const tone: Record<PatternId, { chip: string; bar: string; head: string; num: string }> = {
  follicular: {
    chip: "bg-teal-700 hover:bg-teal-800",
    bar: "border-teal-600",
    head: "text-teal-800",
    num: "bg-teal-700",
  },
  sinus: {
    chip: "bg-indigo-700 hover:bg-indigo-800",
    bar: "border-indigo-600",
    head: "text-indigo-800",
    num: "bg-indigo-700",
  },
  interfollicular: {
    chip: "bg-amber-700 hover:bg-amber-800",
    bar: "border-amber-600",
    head: "text-amber-800",
    num: "bg-amber-700",
  },
  diffuse: {
    chip: "bg-rose-700 hover:bg-rose-800",
    bar: "border-rose-600",
    head: "text-rose-800",
    num: "bg-rose-700",
  },
};

function Outline({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
        {title}
      </h4>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-700 marker:text-slate-400">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

function EntityCard({ e, n }: { e: Entity; n: number }) {
  const t = tone[e.pattern];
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
        <div>
          <h3 className="text-lg font-bold leading-snug tracking-tight text-slate-900">
            {e.name}
          </h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">{e.clue}</p>
        </div>
      </header>

      {e.figure && (
        <figure className="mt-4 max-w-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={FIG_DIR + e.figure.file}
            alt={e.figure.alt}
            width={480}
            height={320}
            loading="lazy"
            className="h-auto w-full rounded-xl border border-slate-200"
          />
          <figcaption className="mt-1.5 text-xs text-slate-500">
            {e.figure.caption}
          </figcaption>
        </figure>
      )}

      <div className="mt-5 grid gap-6 md:grid-cols-3">
        <Outline title="Causes / setting" items={e.causes} />
        <Outline title="Histology" items={e.histology} />
        <Outline title="IHC & molecular" items={e.ihc} />
      </div>
    </article>
  );
}

export default function LymphadenopathyPage() {
  const numbered = entities.map((e, i) => ({ e, n: i + 1 }));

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
            Benign causes of lymph node enlargement, grouped by predominant
            architectural pattern. Each entity is a short outline of causes,
            histology, and immunohistochemical and molecular findings.
          </p>
        </div>
      </header>

      <nav
        aria-label="Patterns"
        className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-5 py-5 sm:grid-cols-2 lg:grid-cols-4 md:px-8"
      >
        {patterns.map((p) => (
          <a
            key={p.id}
            href={`#pattern-${p.id}`}
            className={`rounded-xl px-5 py-4 text-center text-sm font-semibold text-white shadow-sm transition ${tone[p.id].chip}`}
          >
            {p.title}
          </a>
        ))}
      </nav>

      <div className="mx-auto max-w-7xl space-y-7 px-5 pb-12 md:px-8">
        {/* ------------------------------------------------------------ overview */}
        <section
          id="overview"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
        >
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Overview: all entities
          </h2>
          <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-600">
            The main question is whether a node biopsy shows a benign or a
            malignant process. A specific diagnosis usually needs morphology,
            clinical history, immunohistochemistry, and often serology,
            cultures or molecular tests. More than one nodal compartment can be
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
                        <td className="border-b border-slate-200 px-3 py-2.5 align-top text-slate-500">
                          {n}
                        </td>
                        <td className="border-b border-slate-200 px-3 py-2.5 align-top font-semibold text-slate-900">
                          <a href={`#${e.id}`} className="hover:underline">
                            {e.name}
                          </a>
                        </td>
                        <td className="border-b border-slate-200 px-3 py-2.5 align-top text-slate-700">
                          {e.clue}
                        </td>
                        <td className="border-b border-slate-200 px-3 py-2.5 align-top text-slate-700">
                          {e.mimic}
                        </td>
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
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                {p.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{p.blurb}</p>
            </div>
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
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Pearls and pitfalls
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-700 marker:text-slate-400">
            {pearls.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <p className="text-xs leading-5 text-slate-500">
          Source: Hsi ED, Schnitzer B. The Reactive Lymphadenopathies. In: Jaffe,
          Hematopathology, Chapter 9. Diagrams are original schematic cartoons,
          simplified from the chapter&rsquo;s micrographs and not to scale. This page
          is an educational summary; correlate with clinical, microbiologic and
          serologic findings.
        </p>
      </div>
    </main>
  );
}
