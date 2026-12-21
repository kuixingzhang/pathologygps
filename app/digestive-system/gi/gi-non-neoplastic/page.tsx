"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  entities,
  organs,
  glance,
  rules,
  rulesHeader,
  figures,
  foreignCompare,
  esophagusHyperkeratotic,
  esophagusEosinophilia,
  gastricBiopsyProtocol,
  gastritisCompare,
  hpyloriPractice,
  smallBowelChecklist,
  marshTable,
  malabsorptionReporting,
  esophagusPatterns,
  gerdVsEoe,
  barrettNomenclature,
  barrettChecklist,
  gastritisPatterns,
  atrophicCompare,
  paucicellularStomach,
  duodenalApproach,
  ielCompare,
  colitisAcuteChronic,
  colitisDifferential,
  ucVsCrohn,
  ibdReporting,
  panelFigs,
  panelLinks,
  xt,
  xb,
  type Entity,
  type OrganId,
} from "./data";

const GROUPS = [
  "All",
  "Foreign material",
  "Drug injury",
  "Inflammatory / infectious",
  "Immune-mediated",
  "Ischemic / vascular",
  "IBD",
  "Dysplasia / preneoplastic",
  "Other pattern",
] as const;

const IMG_BASE = "/images/gi-non-neoplastic/";

/* Figure numbers follow the order in which figures appear on the page. */
const PANEL_ORGAN: Record<string, string> = { "ibd-endo": "ibd", "ibd-cases": "ibd" };
const figOrder: string[] = organs.flatMap((o) => [
  ...Object.entries(panelFigs)
    .filter(([k]) => PANEL_ORGAN[k] === o.id)
    .flatMap(([, v]) => v),
  ...entities.filter((e) => e.organ === o.id).flatMap((e) => e.figs ?? []),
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

function Panel({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="scroll-mt-28 overflow-hidden md:scroll-mt-24 rounded-2xl border border-teal-200 bg-white shadow-sm">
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

function OrganHeading({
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
      className="scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:scroll-mt-24"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full flex-col gap-3 p-5 text-left hover:bg-slate-50 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-md bg-teal-50 px-2 py-1 text-[10px] font-bold uppercase text-teal-800">
              {entity.group}
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] text-slate-600">
              {entity.tag}
            </span>
            {entity.figs && entity.figs.length > 0 && (
              <span className="rounded-md bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-800">
                {entity.figs.length} {entity.figs.length === 1 ? "image" : "images"}
              </span>
            )}
          </div>
          <h3 className="mt-2 text-lg font-bold text-slate-950">{entity.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{entity.site}</p>
        </div>
        <span className="shrink-0 text-sm font-semibold text-teal-800">
          {isOpen ? "Collapse −" : "View profile +"}
        </span>
      </button>

      {isOpen && (
        <div className="grid grid-cols-1 gap-6 border-t border-slate-100 p-5 lg:grid-cols-2">
          <div>
            <SubHead first>Clinical profile</SubHead>
            <Bullets items={entity.clinical} />
            <SubHead>Key diagnostic features</SubHead>
            <Bullets items={entity.criteria} />
            <SubHead>Significance and reporting</SubHead>
            <Bullets items={entity.significance} />
          </div>
          <div>
            <SubHead first>Histopathology</SubHead>
            <Bullets items={entity.histology} />
            {entity.ihc.length > 0 && (
              <>
                <SubHead>Special stains and ancillary tests</SubHead>
                <Bullets items={entity.ihc} />
              </>
            )}
            {entity.genetics.length > 0 && (
              <>
                <SubHead>Genetics</SubHead>
                <Bullets items={entity.genetics} />
              </>
            )}
          </div>
          {entity.supplement && entity.supplement.length > 0 && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 lg:col-span-2">
              <h4 className="mb-2 text-sm font-bold text-indigo-950">
                Additional points from lectures
              </h4>
              <Bullets items={entity.supplement} />
            </div>
          )}
          {entity.figs && entity.figs.length > 0 && (
            <div className="lg:col-span-2">
              <SubHead first>Images</SubHead>
              <Figs ids={entity.figs} />
            </div>
          )}
          <div className="lg:col-span-2">
            <SubHead first>Differential diagnosis</SubHead>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <tbody className="divide-y divide-slate-100">
                  {entity.differential.map((entry, index) => (
                    <tr key={index}>
                      <td className="w-1/4 py-2.5 pr-3 align-top font-semibold">
                        {entry[0]}
                      </td>
                      <td className="py-2.5 leading-6 text-slate-700">{entry[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {entity.pitfalls.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 lg:col-span-2">
              <h4 className="mb-2 text-sm font-bold text-amber-950">Diagnostic pitfalls</h4>
              <Bullets items={entity.pitfalls} />
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default function GiNonNeoplasticPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("All");
  const [opened, setOpened] = useState<string[]>([
    "fm-lift",
    "fm-y90",
    "eso-candida",
    "gas-hp",
    "si-celiac",
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entities.filter(
      (e) =>
        (group === "All" || e.group === group) &&
        [
          e.name,
          e.group,
          e.tag,
          e.site,
          ...e.clinical,
          ...e.criteria,
          ...e.histology,
          ...e.ihc,
          ...e.genetics,
          ...e.significance,
          ...e.differential.flat(),
          ...e.pitfalls,
          ...(e.supplement ?? []),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q),
    );
  }, [query, group]);

  const byOrgan = (id: OrganId) => filtered.filter((e) => e.organ === id);
  const countOf = (id: OrganId) => entities.filter((e) => e.organ === id).length;

  const toggle = (id: string) =>
    setOpened((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const jumpTo = (id: string) => {
    setQuery("");
    setGroup("All");
    setOpened((cur) => (cur.includes(id) ? cur : [...cur, id]));
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const renderEntities = (id: OrganId) => {
    const list = byOrgan(id);
    return (
      <div className="space-y-3">
        {list.map((e) => (
          <EntityCard
            key={e.id}
            entity={e}
            isOpen={opened.includes(e.id)}
            onToggle={() => toggle(e.id)}
          />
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
            PathologyGPS / GI, Liver &amp; Pancreas / GI / GI Non-Neoplastic
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 md:text-5xl">
            GI Non-Neoplastic: Inflammatory, Injury, and Foreign Material Patterns
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-slate-500">
            Non-neoplastic esophagus (including Barrett esophagus and its dysplasia), stomach, small
            intestine, colon, and inflammatory bowel disease in outline form, with an image atlas.
          </p>
        </div>
      </header>

      <nav
        aria-label="Jump to section"
        className="sticky top-[58px] z-20 border-b border-slate-200 bg-white/95 backdrop-blur md:top-0"
      >
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-2 md:grid md:grid-cols-2 md:gap-3 md:overflow-visible md:py-3 lg:grid-cols-3">
          {organs.map((o) => (
            <a
              key={o.id}
              href={`#${o.id}`}
              className="group flex shrink-0 items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 transition md:gap-3 md:px-4 md:py-3 hover:border-teal-700 hover:bg-teal-700"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-sm font-bold text-white group-hover:bg-white group-hover:text-teal-800">
                {o.n}
              </span>
              <span className="min-w-0">
                <span className="block whitespace-nowrap text-sm font-bold text-teal-900 group-hover:text-white md:text-base">
                  {o.label}
                </span>
                <span className="hidden truncate text-xs text-teal-800/80 group-hover:text-teal-50 md:block">
                  {countOf(o.id)} entities · {o.sub}
                </span>
              </span>
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-7xl space-y-14 px-5 py-8">
        <section aria-labelledby="glance-title" className="space-y-5">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-teal-700">
              At a glance
            </div>
            <h2 id="glance-title" className="mt-1 text-2xl font-bold text-slate-950">
              Key points and entity map
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Click an entity name to open its full profile below.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {organs.map((o) => {
              const list = entities.filter((e) => e.organ === o.id);
              return (
                <section
                  key={o.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-teal-200 bg-white shadow-sm"
                >
                  <div className="h-1 bg-teal-600" />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-slate-950">
                        {o.n}. {o.label}
                      </h3>
                      <a
                        href={`#${o.id}`}
                        className="text-xs font-semibold text-teal-800 hover:underline"
                      >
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
                    <Bullets items={glance[o.id]} />
                    {panelLinks[o.id] && (
                      <>
                        <SubHead>Tables and images below</SubHead>
                        <div className="flex flex-wrap gap-1.5">
                          {panelLinks[o.id].map(([pid, label]) => (
                            <a
                              key={pid}
                              href={`#${pid}`}
                              className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs text-indigo-900 hover:border-indigo-500"
                            >
                              {label} ↓
                            </a>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </section>
              );
            })}
          </div>

          <Panel title="Rules to remember across the six sections">
            <GridTable head={rulesHeader} rows={rules} />
          </Panel>
        </section>

        <section className="space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Entity reference
              </div>
              <h2 className="mt-1 text-2xl font-bold text-slate-950">
                Search all {entities.length} entities
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Search by diagnosis, morphology, stain, drug, or clinical clue.
              </p>
            </div>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. crospovidone, Barrett, goblet cells, collagenous, GVHD, DALM..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 md:max-w-sm"
              aria-label="Search entities"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  group === g
                    ? "bg-teal-700 text-white"
                    : "border border-slate-300 bg-white text-slate-600"
                }`}
              >
                {g}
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

        {/* 1. Foreign material */}
        <section className="space-y-6">
          <OrganHeading
            id="foreign"
            n={1}
            title="Foreign Material"
            sub="Pill fillers, lifting agents, radioembolization beads, binders, iron, and deposits"
            count={countOf("foreign")}
          />
          <Panel title="Quick comparison: what each material looks like">
            <GridTable head={foreignCompare.head} rows={foreignCompare.rows} />
          </Panel>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Panel id="p-resin" title="Medication resins: bile acid sequestrants, Kayexalate, sevelamer">
                <GridTable head={xt.resinCompare.head} rows={xt.resinCompare.rows} />
              </Panel>
            </div>
            <Panel title="Reporting resins">
              <Bullets items={xb.resinReport} />
            </Panel>
          </div>
          {renderEntities("foreign")}
        </section>

        {/* 2. Esophagus */}
        <section className="space-y-6">
          <OrganHeading
            id="esophagus"
            n={2}
            title="Esophagus"
            sub="Hyperkeratotic and eosinophilic patterns"
            count={countOf("esophagus")}
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="Hyperkeratotic pattern: checklist">
              <Bullets items={esophagusHyperkeratotic} />
            </Panel>
            <Panel title="Eosinophilia pattern: diagnosis and reporting">
              <Bullets items={esophagusEosinophilia} />
            </Panel>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="Esophagitis patterns by predominant cell type">
              <SimpleTable t={esophagusPatterns} />
            </Panel>
            <Panel title="GERD versus eosinophilic esophagitis">
              <SimpleTable t={gerdVsEoe} />
            </Panel>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="Barrett esophagus: reporting checklist">
              <Bullets items={barrettChecklist} />
            </Panel>
            <Panel title="Dysplasia grading systems for Barrett esophagus">
              <SimpleTable t={barrettNomenclature} />
            </Panel>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel id="p-barrett-path" title="Barrett esophagus: 2016 management pathway">
              <Bullets items={xb.barrettPath} />
            </Panel>
            <Panel id="p-barrett-bio" title="Barrett esophagus: biomarkers (2016 lecture)">
              <GridTable head={xt.barrettBiomarkers.head} rows={xt.barrettBiomarkers.rows} />
            </Panel>
          </div>
          {renderEntities("esophagus")}
        </section>

        {/* 3. Stomach */}
        <section className="space-y-6">
          <OrganHeading
            id="stomach"
            n={3}
            title="Stomach"
            sub="Gastritis, reactive gastropathy, and medication injury"
            count={countOf("stomach")}
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="Biopsy protocol">
              <Bullets items={gastricBiopsyProtocol} />
            </Panel>
            <Panel title="When to stain for Helicobacter">
              <Bullets items={hpyloriPractice} />
            </Panel>
          </div>
          <Panel title="Categories of chronic nonspecific gastritis">
            <GridTable head={gastritisCompare.head} rows={gastritisCompare.rows} />
          </Panel>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="Gastritis patterns by predominant cell type">
              <SimpleTable t={gastritisPatterns} />
            </Panel>
            <Panel title="Paucicellular pattern: reactive gastropathy, GAVE, and PHG">
              <SimpleTable t={paucicellularStomach} />
            </Panel>
          </div>
          <Panel title="Atrophic gastritis: H. pylori-associated versus autoimmune">
            <SimpleTable t={atrophicCompare} />
          </Panel>
          {renderEntities("stomach")}
        </section>

        {/* 4. Small intestine */}
        <section className="space-y-6">
          <OrganHeading
            id="small-intestine"
            n={4}
            title="Small Intestine"
            sub="Malabsorption pattern and its causes"
            count={countOf("small-intestine")}
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <Panel title="Malabsorption pattern: checklist">
              <Bullets items={smallBowelChecklist} />
            </Panel>
            <Panel title="Marsh classification (celiac disease)">
              <GridTable head={marshTable.head} rows={marshTable.rows} />
            </Panel>
            <Panel title="Reporting the pattern">
              <Bullets items={malabsorptionReporting} />
            </Panel>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="Approach to duodenal biopsies">
              <Bullets items={duodenalApproach} />
            </Panel>
            <Panel title="Differential diagnosis of increased intraepithelial lymphocytes">
              <SimpleTable t={ielCompare} />
            </Panel>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel id="p-celiac-forms" title="Celiac disease: clinical forms">
              <GridTable head={xt.celiacForms.head} rows={xt.celiacForms.rows} />
            </Panel>
            <Panel id="p-celiac-testing" title="Celiac disease: testing and IEL counting">
              <Bullets items={[...xb.celiacSerology, ...xb.celiacCount]} />
            </Panel>
          </div>
          <Panel id="p-marsh" title="Marsh-Oberhuber versus Corazza-Villanacci classification">
            <GridTable head={xt.marshCorazza.head} rows={xt.marshCorazza.rows} />
          </Panel>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel id="p-iel2" title="Increased IELs: normal villi versus villous atrophy">
              <GridTable head={xt.iel2.head} rows={xt.iel2.rows} />
            </Panel>
            <div className="space-y-5">
              <Panel id="p-six" title="Six things to check in every small bowel biopsy">
                <Bullets items={xb.sixThings} />
              </Panel>
              <Panel title="Mechanisms of malabsorption">
                <Bullets items={xb.malabsMech} />
              </Panel>
            </div>
          </div>
          {renderEntities("small-intestine")}
        </section>

        {/* 5. Colon, non-IBD */}
        <section className="space-y-6">
          <OrganHeading
            id="colon"
            n={5}
            title="Colon: Non-IBD Colitis"
            sub="Infectious, ischemic, drug, microscopic, eosinophilic, apoptotic, and immune patterns"
            count={countOf("colon")}
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="Acute versus chronic colitis">
              <SimpleTable t={colitisAcuteChronic} />
            </Panel>
            <Panel title="Differential diagnosis by pattern">
              <SimpleTable t={colitisDifferential} />
            </Panel>
          </div>
          {renderEntities("colon")}
        </section>

        {/* 6. IBD */}
        <section className="space-y-6">
          <OrganHeading
            id="ibd"
            n={6}
            title="Inflammatory Bowel Disease"
            sub="Ulcerative colitis, Crohn disease, unclassified IBD, and IBD-related dysplasia"
            count={countOf("ibd")}
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="Ulcerative colitis versus Crohn disease">
              <SimpleTable t={ucVsCrohn} />
            </Panel>
            <Panel title="Reporting IBD and IBD-related dysplasia">
              <Bullets items={ibdReporting} />
            </Panel>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel id="p-ibd-aga" title="Dysplasia terminology: AGA 2010 versus SCENIC 2015">
              <GridTable head={xt.agaScenic.head} rows={xt.agaScenic.rows} />
            </Panel>
            <Panel id="p-ibd-lgd" title="Reactive changes versus low-grade dysplasia">
              <GridTable head={xt.reactiveLgd.head} rows={xt.reactiveLgd.rows} />
            </Panel>
          </div>
          <Panel title="Low-grade versus high-grade dysplasia in IBD">
            <GridTable head={xt.lgdHgd.head} rows={xt.lgdHgd.rows} />
          </Panel>
          <Panel id="p-ibd-sec" title="Serrated epithelial change versus hyperplastic polyp versus sessile serrated polyp">
            <GridTable head={xt.secTable.head} rows={xt.secTable.rows} />
          </Panel>
          <Panel id="p-ibd-endo" title="Surveillance, sampling, and endoscopic terminology (images)">
            <Figs ids={panelFigs["ibd-endo"]} />
          </Panel>
          <Panel id="p-ibd-cases" title="Biopsy reporting cases: visible, polypoid, and invisible dysplasia">
            <Bullets items={xb.ibdCases} />
            <Figs ids={panelFigs["ibd-cases"]} />
          </Panel>
          {renderEntities("ibd")}
        </section>

        <footer className="border-t border-slate-200 py-5 text-xs leading-5 text-slate-500">
          <b className="text-slate-700">Scope note:</b> Based on the SC46 short course
          &quot;Getting the Upper Hand on Upper GI&quot; (Parts A to C); D. Allende, MD,
          &quot;Updates in the diagnosis of upper GI inflammatory conditions&quot; and &quot;Non IBD
          colitis&quot;; D. Patil, MD, Cleveland Clinic, &quot;Barrett&apos;s Esophagus and
          Barrett&apos;s-Related Dysplasia&quot;, &quot;IBD and IBD-Related Dysplasia&quot; and
          &quot;Diagnostic Approach to Small Bowel Pathology&quot;; R. K. Pai, MD, PhD,
          &quot;Dysplasia in Inflammatory Bowel Disease&quot;; and Gonzalez RS et al., Arch Pathol
          Lab Med 2017;141:1276-1282 (medication resins). The taxane paragraph is from the
          published literature (Am J Surg Pathol 2008;32:473-477 and teaching case
          archives), not from a lecture. Where sources disagree on IBD cancer-risk figures, use
          the current WHO classification. Each figure lists its source. Confirm with the current WHO classification, literature, institutional
          protocols, and clinical correlation. Neoplasms of the GI tract are on the
          companion GI tumor pages.
        </footer>
      </div>
    </main>
  );
}
