import type { Metadata } from "next";
import {
  architecture,
  cellularityPhotos,
  cytochem,
  extraneous,
  lineages,
  pearls,
  refCols,
  refNote,
  refRows,
  sourceNote,
  stainPhoto,
  variants,
  variantsNote,
  type Lineage,
  type LineageId,
  type Photo,
  type Stage,
} from "./data";

export const metadata: Metadata = {
  title: "Normal Bone Marrow",
  description:
    "Outline reference for the normal bone marrow: architecture, reference ranges, and stage-by-stage cell morphology with cartoons and photographs for each lineage.",
};

/* Figure numbers run 1, 2, 3 ... in reading order; a group of photos becomes 1A, 1B, 1C.
   A photo shown twice keeps the label it got the first time. */
function buildFigureLabels(): Map<string, string> {
  const groups: Photo[][] = [cellularityPhotos];
  for (const L of lineages) {
    for (const s of L.stages) if (s.photos) groups.push(s.photos);
    if (L.gallery) groups.push(L.gallery);
  }
  groups.push([stainPhoto]);
  const map = new Map<string, string>();
  let n = 0;
  for (const g of groups) {
    if (g.every((p) => map.has(p.file))) continue;
    n += 1;
    g.forEach((p, i) => {
      if (!map.has(p.file)) map.set(p.file, g.length > 1 ? `${n}${String.fromCharCode(65 + i)}` : `${n}`);
    });
  }
  return map;
}
const FIGS = buildFigureLabels();

const IMG = "/images/normal-bone-marrow/";
const CELLS = IMG + "cells/";

/* Full class names (not built dynamically) so Tailwind keeps them. */
const tone: Record<LineageId, { chip: string; bar: string; head: string; num: string; soft: string }> = {
  erythroid: { chip: "bg-rose-700 hover:bg-rose-800", bar: "border-rose-600", head: "text-rose-800", num: "bg-rose-700", soft: "bg-rose-50" },
  granulocytic: { chip: "bg-amber-700 hover:bg-amber-800", bar: "border-amber-600", head: "text-amber-800", num: "bg-amber-700", soft: "bg-amber-50" },
  monocytic: { chip: "bg-teal-700 hover:bg-teal-800", bar: "border-teal-600", head: "text-teal-800", num: "bg-teal-700", soft: "bg-teal-50" },
  megakaryocytic: { chip: "bg-indigo-700 hover:bg-indigo-800", bar: "border-indigo-600", head: "text-indigo-800", num: "bg-indigo-700", soft: "bg-indigo-50" },
  lymphoid: { chip: "bg-sky-700 hover:bg-sky-800", bar: "border-sky-600", head: "text-sky-800", num: "bg-sky-700", soft: "bg-sky-50" },
  other: { chip: "bg-slate-600 hover:bg-slate-700", bar: "border-slate-500", head: "text-slate-700", num: "bg-slate-600", soft: "bg-slate-100" },
};

function Outline({ title, items, note }: { title: string; items: string[]; note?: string }) {
  return (
    <div>
      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
        {title}
        {note && (
          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold normal-case tracking-normal text-amber-800">
            {note}
          </span>
        )}
      </h4>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-700 marker:text-slate-400">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

function PhotoFigure({ p }: { p: Photo }) {
  const label = FIGS.get(p.file) ?? "";
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={IMG + p.file}
        alt={`Figure ${label}: ${p.caption}`}
        loading="lazy"
        className="h-auto w-full rounded-xl border border-slate-200 bg-white object-cover"
      />
      <figcaption className="mt-1.5 text-xs leading-5 text-slate-500">
        {p.kind && (
          <span className="mr-1.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
            {p.kind}
          </span>
        )}
        <span className="font-semibold text-slate-600">Figure {label}.</span> {p.caption}
      </figcaption>
    </figure>
  );
}

function StageCard({ s, n, t }: { s: Stage; n: number; t: (typeof tone)[LineageId] }) {
  const first = s.photos?.[0];
  const rest = s.photos?.slice(1) ?? [];
  return (
    <article id={s.id} className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span aria-hidden="true" className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${t.num}`}>
          {n}
        </span>
        <h3 className="text-lg font-bold leading-snug tracking-tight text-slate-900">{s.name}</h3>
        {s.size && <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">{s.size}</span>}
        {s.added && (
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">Added: not from the chapter</span>
        )}
      </header>

      <div className={`mt-4 grid gap-5 ${first ? "md:grid-cols-2" : ""}`}>
        <figure className={first ? "" : "max-w-xl"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CELLS + s.cartoon}
            alt={`Cartoon of ${s.name.toLowerCase()}`}
            width={400}
            height={240}
            loading="lazy"
            className="h-auto w-full rounded-xl border border-slate-200"
          />
          <figcaption className="mt-1.5 text-xs text-slate-500">Cartoon (original drawing, Wright-Giemsa-like colors)</figcaption>
        </figure>
        {first && <PhotoFigure p={first} />}
      </div>

      {rest.length > 0 && (
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {rest.map((p) => (
            <PhotoFigure key={p.file} p={p} />
          ))}
        </div>
      )}

      <div className={`mt-5 grid gap-6 ${s.biopsy ? "md:grid-cols-2" : ""}`}>
        <Outline title={s.biopsy ? "Aspirate" : "Key features"} items={s.features} />
        {s.biopsy && <Outline title="Trephine biopsy" items={s.biopsy} />}
      </div>
      {s.extra && (
        <div className="mt-5">
          <Outline title="Added" note="from standard references" items={s.extra} />
        </div>
      )}
      {s.clue && (
        <p className={`mt-5 rounded-xl px-4 py-3 text-sm leading-6 text-slate-800 ${t.soft}`}>
          <span className="font-semibold">Clue: </span>
          {s.clue}
        </p>
      )}
    </article>
  );
}

function LineageSection({ L, start }: { L: Lineage; start: number }) {
  const t = tone[L.id];
  return (
    <section id={L.id} className="scroll-mt-24 space-y-5">
      <div className={`rounded-2xl border-l-8 bg-white p-5 shadow-sm md:p-6 ${t.bar}`}>
        <h2 className={`text-2xl font-bold tracking-tight ${t.head}`}>{L.title}</h2>
        <p className="mt-1 text-sm text-slate-600">{L.blurb}</p>
        <div className="mt-4">
          <Outline title="Overview" items={L.summary} />
        </div>
        {L.note && (
          <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">{L.note}</p>
        )}
      </div>

      {L.compare && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className={`text-xs uppercase tracking-wide text-white ${t.num}`}>
              <tr>
                <th className="px-4 py-3 font-semibold">Stage</th>
                <th className="px-4 py-3 font-semibold">Size</th>
                <th className="px-4 py-3 font-semibold">Nucleus</th>
                <th className="px-4 py-3 font-semibold">Cytoplasm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {L.compare.map((r) => (
                <tr key={r.stage}>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">{r.stage}</td>
                  <td className="px-4 py-2.5 text-slate-600">{r.size}</td>
                  <td className="px-4 py-2.5 text-slate-700">{r.nucleus}</td>
                  <td className="px-4 py-2.5 text-slate-700">{r.cytoplasm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="space-y-5">
        {L.stages.map((s, i) => (
          <StageCard key={s.id} s={s} n={start + i} t={t} />
        ))}
      </div>

      {L.gallery && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-500">More images from the chapter</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {L.gallery.map((p) => (
              <PhotoFigure key={p.file} p={p} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

const NAV: { href: string; label: string; cls: string }[] = [
  { href: "#overview", label: "Architecture and ranges", cls: "bg-slate-700 hover:bg-slate-800" },
  { href: "#erythroid", label: "Erythroid", cls: tone.erythroid.chip },
  { href: "#granulocytic", label: "Granulocytic", cls: tone.granulocytic.chip },
  { href: "#monocytic", label: "Monocytic", cls: tone.monocytic.chip },
  { href: "#megakaryocytic", label: "Megakaryocytic", cls: tone.megakaryocytic.chip },
  { href: "#lymphoid", label: "Lymphoid and plasma cells", cls: tone.lymphoid.chip },
  { href: "#other", label: "Other cells", cls: tone.other.chip },
  { href: "#stains", label: "Stains", cls: "bg-slate-700 hover:bg-slate-800" },
  { href: "#variants", label: "Normal variants", cls: "bg-slate-700 hover:bg-slate-800" },
  { href: "#pearls", label: "Pearls and pitfalls", cls: "bg-slate-700 hover:bg-slate-800" },
];

export default function NormalBoneMarrowPage() {
  let counter = 1;
  const starts = lineages.map((L) => {
    const s = counter;
    counter += L.stages.length;
    return s;
  });

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">PathologyGPS / Hematopathology</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">Normal Bone Marrow</h1>
          <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-600">
            Architecture, reference values, and stage-by-stage morphology of every normal marrow cell line. Each stage is a short
            outline with a cartoon and, where available, photographs of the real cell.
          </p>
        </div>
      </header>

      <nav aria-label="Sections" className="mx-auto flex max-w-7xl flex-wrap gap-2.5 px-5 py-5 md:px-8">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition ${n.cls}`}>
            {n.label}
          </a>
        ))}
      </nav>

      <div className="mx-auto max-w-7xl space-y-10 px-5 pb-14 md:px-8">
        {/* ------------------------------------------------------------ overview */}
        <section id="overview" className="scroll-mt-24 space-y-5">
          <div className="rounded-2xl border-l-8 border-slate-600 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-2xl font-bold tracking-tight text-slate-800">Architecture, cellularity and reference ranges</h2>
          </div>

          <figure className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG + "topography.svg"} alt="Cartoon of normal bone marrow topography" width={720} height={380} className="mx-auto h-auto w-full max-w-4xl rounded-xl" />
            <figcaption className="mt-2 text-center text-xs text-slate-500">Topography of normal marrow (original cartoon, not to scale).</figcaption>
          </figure>

          <div className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2 md:p-6 lg:grid-cols-3">
            {architecture.map((a) => (
              <Outline key={a.title} title={a.title} items={a.items} />
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-500">Cellularity</h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-3">
              {cellularityPhotos.map((p) => (
                <PhotoFigure key={p.file} p={p} />
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="px-5 pt-5 md:px-6">
              <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-500">Aspirate differential in healthy adults</h3>
              <p className="mt-1 text-xs text-slate-500">Percent of nucleated marrow cells, mean (95% range). Two published series.</p>
            </div>
            <table className="mt-3 w-full min-w-[560px] text-left text-sm">
              <thead className="bg-slate-700 text-xs uppercase tracking-wide text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Cell</th>
                  <th className="px-4 py-3 font-semibold">{refCols[0]}</th>
                  <th className="px-4 py-3 font-semibold">{refCols[1]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {refRows.map((r) => (
                  <tr key={r.cell}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">{r.cell}</td>
                    <td className="px-4 py-2.5 text-slate-700">{r.a}</td>
                    <td className="px-4 py-2.5 text-slate-700">{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="px-5 py-4 text-xs leading-5 text-slate-500 md:px-6">{refNote}</p>
          </div>
        </section>

        {/* ------------------------------------------------------------ lineages */}
        {lineages.map((L, i) => (
          <LineageSection key={L.id} L={L} start={starts[i]} />
        ))}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <Outline title={extraneous.title} items={extraneous.items} />
        </div>

        {/* ------------------------------------------------------------ stains */}
        <section id="stains" className="scroll-mt-24 space-y-5">
          <div className="rounded-2xl border-l-8 border-slate-600 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-2xl font-bold tracking-tight text-slate-800">Cytochemistry and histochemistry</h2>
            <p className="mt-1 text-sm text-slate-600">
              Expected reactivity in normal marrow. Flow cytometry or IHC has replaced most cytochemistry; Perls, reticulin and TRAP remain useful.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-slate-700 text-xs uppercase tracking-wide text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Stain</th>
                  <th className="px-4 py-3 font-semibold">Normal reactivity</th>
                  <th className="px-4 py-3 font-semibold">Use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 align-top">
                {cytochem.map((r) => (
                  <tr key={r.stain}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">{r.stain}</td>
                    <td className="px-4 py-2.5 text-slate-700">{r.normal}</td>
                    <td className="px-4 py-2.5 text-slate-700">{r.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="max-w-xl">
            <PhotoFigure p={stainPhoto} />
          </div>
        </section>

        {/* ------------------------------------------------------------ variants */}
        <section id="variants" className="scroll-mt-24 space-y-5">
          <div className="rounded-2xl border-l-8 border-slate-600 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-2xl font-bold tracking-tight text-slate-800">Normal variants that can look like dysplasia</h2>
            <p className="mt-1 text-sm text-slate-600">
              Healthy volunteers can show some features usually read as dysplasia, so a few cells with one of these are not diagnostic.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-700 text-xs uppercase tracking-wide text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Feature</th>
                  <th className="px-4 py-3 font-semibold">Healthy young volunteers (people; % of cells)</th>
                  <th className="px-4 py-3 font-semibold">Apparently normal elderly</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {variants.map((r) => (
                  <tr key={r.feature}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">{r.feature}</td>
                    <td className="px-4 py-2.5 text-slate-700">{r.young || "not reported"}</td>
                    <td className="px-4 py-2.5 text-slate-700">{r.old || "not reported"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="px-5 py-4 text-xs leading-5 text-slate-500 md:px-6">{variantsNote}</p>
          </div>
        </section>

        {/* ------------------------------------------------------------ pearls */}
        <section id="pearls" className="scroll-mt-24 space-y-5">
          <div className="rounded-2xl border-l-8 border-slate-600 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-2xl font-bold tracking-tight text-slate-800">Pearls and pitfalls</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {([
              ["Aspirate films", pearls.aspirate],
              ["Trephine sections", pearls.trephine],
            ] as const).map(([title, g]) => (
              <div key={title} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                <Outline title="Pearls" items={g.pearls} />
                <Outline title="Pitfalls" items={g.pitfalls} />
              </div>
            ))}
          </div>
        </section>

        <p className="rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-5 text-slate-500 shadow-sm">{sourceNote}</p>
      </div>
    </main>
  );
}
