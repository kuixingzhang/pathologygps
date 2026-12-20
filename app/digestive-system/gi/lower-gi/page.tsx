"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  entities,
  organs,
  glance,
  rules,
  rulesHeader,
  patterns,
  crcLocation,
  crcMolecular,
  crcGrading,
  crcFeatures,
  crcPredictive,
  serratedCompare,
  crcChecklist,
  appxLadder,
  appxMolecular,
  appxChecklist,
  analAnatomy,
  analAncillary,
  analAdenoCompare,
  analChecklist,
  figures,
  entityFigs,
  panelFigs,
  supplements,
  appxHisto,
  appxMimics,
  appxGrade,
  gcaGrade,
  appxStaging,
  crcReport,
  mmrRows,
  mmrPatterns,
  her2Rows,
  ibdDesc,
  ibdBullets,
  ibdReactive,
  ibdLgdHgd,
  ibdSerr,
  type Entity,
  type OrganId,
  type Pattern,
} from "./data";

const IMG_BASE = "/images/lower-gi/";

/* Figure numbers follow the order in which figures appear on the page. */
const figOrder: string[] = [
  ...entities.filter((e) => e.organ === "colorectum").flatMap((e) => entityFigs[e.id] ?? []),
  ...(panelFigs["crc-report"] ?? []),
  ...(panelFigs["crc-mmr"] ?? []),
  ...(panelFigs["crc-her2"] ?? []),
  ...entities.filter((e) => e.organ === "appendix").flatMap((e) => entityFigs[e.id] ?? []),
  ...(panelFigs["appx-staging"] ?? []),
  ...entities.filter((e) => e.organ === "anal-canal").flatMap((e) => entityFigs[e.id] ?? []),
];
const figNo = (id: string) => figOrder.indexOf(id) + 1;

const GROUPS = ["All", "Benign / Precursor", "Malignant", "Tumor-like"] as const;

function Figs({ ids }: { ids: string[] }) {
  const list = ids
    .map((id) => figures.find((f) => f.id === id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  if (!list.length) return null;
  return (
    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {list.map((f) => (
        <figure key={f.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <a href={IMG_BASE + f.file} target="_blank" rel="noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG_BASE + f.file} alt={f.caption} loading="lazy" className="w-full bg-slate-50 object-contain" />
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
            <span className="rounded-md bg-teal-50 px-2 py-1 text-[10px] font-bold uppercase text-teal-800">
              {entity.group}
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] text-slate-600">
              {entity.tag}
            </span>
            {(entityFigs[entity.id] ?? []).length > 0 && (
              <span className="rounded-md bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-800">
                {entityFigs[entity.id].length} {entityFigs[entity.id].length === 1 ? "image" : "images"}
              </span>
            )}
            {(supplements[entity.id] ?? []).length > 0 && (
              <span className="rounded-md bg-indigo-50 px-2 py-1 text-[10px] font-semibold text-indigo-800">
                + lecture points
              </span>
            )}
          </div>
          <h3 className="mt-2 text-lg font-bold text-slate-950">{entity.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{entity.site}</p>
        </div>
        <span className="shrink-0 text-sm font-semibold text-teal-800">
          {isOpen ? "Collapse −" : "View diagnostic profile +"}
        </span>
      </button>

      {isOpen && (
        <div className="grid grid-cols-1 gap-6 border-t border-slate-100 p-5 lg:grid-cols-2">
          <div>
            <SubHead first>Clinical profile</SubHead>
            <Bullets items={entity.clinical} />
            <SubHead>Essential diagnostic criteria</SubHead>
            <Bullets items={entity.criteria} />
            <SubHead>Staging and prognosis</SubHead>
            <Bullets items={entity.staging} />
          </div>
          <div>
            <SubHead first>Histopathology</SubHead>
            <Bullets items={entity.histology} />
            {entity.ihc.length > 0 && (
              <>
                <SubHead>Immunophenotype</SubHead>
                <Bullets items={entity.ihc} />
              </>
            )}
            {entity.molecular.length > 0 && (
              <>
                <SubHead>Molecular pathology</SubHead>
                <Bullets items={entity.molecular} />
              </>
            )}
          </div>
          {(entityFigs[entity.id] ?? []).length > 0 && (
            <div className="lg:col-span-2">
              <SubHead first>Images</SubHead>
              <Figs ids={entityFigs[entity.id]} />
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
              <h4 className="mb-2 text-sm font-bold text-amber-950">
                Diagnostic pitfalls
              </h4>
              <Bullets items={entity.pitfalls} />
            </div>
          )}
          {(supplements[entity.id] ?? []).length > 0 && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 lg:col-span-2">
              <h4 className="mb-2 text-sm font-bold text-indigo-950">
                Additional points from lectures (Reetesh Pai; Rish Pai)
              </h4>
              <Bullets items={supplements[entity.id]} />
            </div>
          )}
        </div>
      )}
    </article>
  );
}

function PatternCard({ p, index }: { p: Pattern; index: number }) {
  return (
    <article
      id={p.id}
      className="scroll-mt-28 md:scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="border-b border-slate-100 bg-teal-50/60 p-4">
        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-sm font-bold text-white">
            {index + 1}
          </span>
          <div className="min-w-0">
            <h4 className="text-base font-bold text-slate-950">{p.name}</h4>
            <p className="mt-0.5 text-xs font-semibold text-teal-800">{p.threshold}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-md bg-white px-2 py-0.5 text-[11px] text-slate-600 ring-1 ring-slate-200">
                Frequency: {p.freq}
              </span>
              <span className="rounded-md bg-white px-2 py-0.5 text-[11px] text-slate-600 ring-1 ring-slate-200">
                Grade: {p.grade}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-4">
        <SubHead first>Histology</SubHead>
        <Bullets items={p.look} />
        <SubHead>Ancillary and molecular</SubHead>
        <Bullets items={p.ancillary} />
        <SubHead>Behavior</SubHead>
        <Bullets items={p.behavior} />
        <SubHead>Main mimic</SubHead>
        <p className="text-sm leading-6 text-slate-700">{p.mimic}</p>
      </div>
    </article>
  );
}

export default function LowerGiTumorsPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("All");
  const [opened, setOpened] = useState<string[]>([
    "crc-adenoca",
    "app-lamn",
    "anal-scc",
  ]);

  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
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
          ...e.molecular,
          ...e.staging,
          ...e.differential.flat(),
          ...e.pitfalls,
          ...(supplements[e.id] ?? []),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q),
    );
  }, [q, group]);

  const filteredPatterns = useMemo(
    () =>
      patterns.filter((p) =>
        [p.name, p.threshold, p.freq, p.grade, ...p.look, ...p.ancillary, ...p.behavior, p.mimic]
          .join(" ")
          .toLowerCase()
          .includes(q),
      ),
    [q],
  );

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
            No matching entity in this organ.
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
            PathologyGPS / GI, Liver &amp; Pancreas / GI / Colon, Appendix &amp; Anal Canal
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 md:text-5xl">
            Colorectal, Appendiceal, and Anal Canal Tumors
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-slate-500">
            Precursor lesions and epithelial tumors in outline form, with a dedicated
            section on the histologic patterns of colorectal carcinoma: thresholds,
            morphology, ancillary findings, grade, and behavior.
          </p>
        </div>
      </header>

      <nav
        aria-label="Jump to organ"
        className="sticky top-[58px] z-20 border-b border-slate-200 bg-white/95 backdrop-blur md:top-0"
      >
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-3 py-2 md:grid md:grid-cols-3 md:gap-3 md:overflow-visible md:px-5 md:py-3">
          {organs.map((o) => (
            <a
              key={o.id}
              href={`#${o.id}`}
              title={o.label}
              className="group flex shrink-0 items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 transition hover:border-teal-700 hover:bg-teal-700 md:shrink md:gap-3 md:rounded-xl md:px-4 md:py-3"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-teal-700 text-[10px] font-bold text-white group-hover:bg-white group-hover:text-teal-800 md:h-8 md:w-8 md:rounded-lg md:text-sm">
                {o.n}
              </span>
              <span className="min-w-0">
                <span className="block whitespace-nowrap text-xs font-bold text-teal-900 group-hover:text-white md:text-base">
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
        {/* At a glance */}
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

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {organs.map((o) => {
              const list = entities.filter((e) => e.organ === o.id);
              const benign = list.filter((e) => e.group === "Benign / Precursor");
              const malignant = list.filter((e) => e.group === "Malignant");
              const like = list.filter((e) => e.group === "Tumor-like");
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
                        Go to section ↓
                      </a>
                    </div>

                    <SubHead first>Benign / precursor</SubHead>
                    <div className="flex flex-wrap gap-1.5">
                      {benign.map((e) => (
                        <button
                          key={e.id}
                          type="button"
                          onClick={() => jumpTo(e.id)}
                          className="rounded-full border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-700 hover:border-teal-600 hover:text-teal-800"
                        >
                          {e.name}
                        </button>
                      ))}
                    </div>

                    <SubHead>Malignant</SubHead>
                    <div className="flex flex-wrap gap-1.5">
                      {malignant.map((e) => (
                        <button
                          key={e.id}
                          type="button"
                          onClick={() => jumpTo(e.id)}
                          className="rounded-full border border-teal-300 bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-900 hover:bg-teal-100"
                        >
                          {e.name}
                        </button>
                      ))}
                      {o.id === "colorectum" && (
                        <a
                          href="#crc-patterns"
                          className="rounded-full border border-teal-700 bg-teal-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-teal-800"
                        >
                          13 histologic patterns ↓
                        </a>
                      )}
                    </div>

                    {like.length > 0 && (
                      <>
                        <SubHead>Tumor-like</SubHead>
                        <div className="flex flex-wrap gap-1.5">
                          {like.map((e) => (
                            <button
                              key={e.id}
                              type="button"
                              onClick={() => jumpTo(e.id)}
                              className="rounded-full border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs text-slate-700 hover:border-teal-600 hover:text-teal-800"
                            >
                              {e.name}
                            </button>
                          ))}
                        </div>
                      </>
                    )}

                    <SubHead>Key points</SubHead>
                    <Bullets items={glance[o.id]} />
                  </div>
                </section>
              );
            })}
          </div>

          <Panel title="Rules to remember across the three sites">
            <GridTable head={rulesHeader} rows={rules} />
          </Panel>
        </section>

        {/* Search */}
        <section className="space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Entity reference
              </div>
              <h2 className="mt-1 text-2xl font-bold text-slate-950">
                Search all {entities.length} entities and {patterns.length} carcinoma patterns
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Search by diagnosis, site, morphology, immunostain, molecular alteration, or
                stage.
              </p>
            </div>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. signet-ring, BRAF, p16, GNAS, budding..."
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
              {filtered.length} of {entities.length} entities shown
            </span>
          </div>
        </section>

        {/* 1. Colon and rectum */}
        <section className="space-y-6">
          <OrganHeading
            id="colorectum"
            n={1}
            title="Colon and Rectum"
            sub="Serrated and adenomatous precursors, IBD dysplasia, and colorectal carcinoma"
            count={countOf("colorectum")}
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="Precursor distinction: serrated lesions">
              <GridTable head={serratedCompare.head} rows={serratedCompare.rows} />
            </Panel>
            <Panel title="Carcinoma: site and molecular pathways">
              <Bullets items={crcLocation} />
              <SubHead>Molecular classes</SubHead>
              <PairTable rows={crcMolecular} />
            </Panel>
          </div>
          {renderEntities("colorectum")}

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="CAP / AJCC 8 reporting essentials (lecture)">
              <PairTable rows={crcReport} />
            </Panel>
            <Panel title="Images: pT4a, venous invasion, deposits, budding, regression grade">
              <Figs ids={panelFigs["crc-report"] ?? []} />
            </Panel>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="MMR immunohistochemistry: interpretation (lecture)">
              <PairTable rows={mmrRows} />
              <SubHead>Unusual staining patterns</SubHead>
              <Bullets items={mmrPatterns} />
            </Panel>
            <Panel title="Images: MMR IHC patterns">
              <Figs ids={panelFigs["crc-mmr"] ?? []} />
            </Panel>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="HER2 in colorectal carcinoma (lecture)">
              <PairTable rows={her2Rows} />
            </Panel>
            <Panel title="Images: HER2 IHC and FISH">
              <Figs ids={panelFigs["crc-her2"] ?? []} />
            </Panel>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="IBD dysplasia: endoscopic descriptors (AGA vs SCENIC)">
              <GridTable head={ibdDesc.head} rows={ibdDesc.rows} />
              <Bullets items={ibdBullets} />
            </Panel>
            <Panel title="IBD dysplasia: reactive atypia vs low-grade dysplasia">
              <GridTable head={ibdReactive.head} rows={ibdReactive.rows} />
            </Panel>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="IBD dysplasia: low-grade vs high-grade">
              <GridTable head={ibdLgdHgd.head} rows={ibdLgdHgd.rows} />
            </Panel>
            <Panel title="Serrated epithelial change vs hyperplastic polyp vs SSL in IBD">
              <GridTable head={ibdSerr.head} rows={ibdSerr.rows} />
            </Panel>
          </div>

          {/* Histologic patterns */}
          <div id="crc-patterns" className="scroll-mt-28 md:scroll-mt-24 space-y-5">
            <div className="rounded-2xl border-2 border-teal-600 bg-white p-5 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Colorectal carcinoma
              </div>
              <h3 className="mt-1 text-2xl font-bold text-slate-950">
                Histologic patterns
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Adenocarcinoma NOS is the default (&gt;95%). Use a subtype only when its
                threshold is met; otherwise report a component. Each pattern: defining
                threshold, morphology, ancillary findings, grade, and behavior.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[820px] text-left text-sm">
                  <thead>
                    <tr className="border-b text-xs uppercase text-slate-500">
                      <th className="py-2 pr-3">Pattern</th>
                      <th className="py-2 pr-3">Defining threshold</th>
                      <th className="py-2 pr-3">Frequency</th>
                      <th className="py-2">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {patterns.map((p) => (
                      <tr key={p.id}>
                        <td className="py-2 pr-3 align-top font-semibold">
                          <a href={`#${p.id}`} className="text-teal-800 hover:underline">
                            {p.name}
                          </a>
                        </td>
                        <td className="py-2 pr-3 align-top text-slate-700">{p.threshold}</td>
                        <td className="py-2 pr-3 align-top text-slate-700">{p.freq}</td>
                        <td className="py-2 align-top text-slate-700">{p.grade}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredPatterns.map((p) => (
                <PatternCard key={p.id} p={p} index={patterns.indexOf(p)} />
              ))}
            </div>
            {filteredPatterns.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
                No matching histologic pattern.
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <Panel title="Grading rules (two-tier, gland formation only)">
                <Bullets items={crcGrading} />
              </Panel>
              <Panel title="Histologic risk features to report">
                <PairTable rows={crcFeatures} />
              </Panel>
            </div>
            <Panel title="Predictive and prognostic biomarkers">
              <PairTable rows={crcPredictive} />
            </Panel>
          </div>

          <Panel title="Biopsy, sampling, and reporting checklist: colon and rectum">
            <Bullets items={crcChecklist} />
          </Panel>
        </section>

        {/* 2. Appendix */}
        <section className="space-y-6">
          <OrganHeading
            id="appendix"
            n={2}
            title="Appendix"
            sub="Serrated lesions, mucinous neoplasms, adenocarcinoma, goblet cell adenocarcinoma"
            count={countOf("appendix")}
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="Mucinous lesion ladder">
              <GridTable head={appxLadder.head} rows={appxLadder.rows} />
            </Panel>
            <Panel title="Molecular pathology by lesion">
              <PairTable rows={appxMolecular} />
            </Panel>
          </div>
          <Panel title="Histology compared: serrated lesion (SSL) vs LAMN vs HAMN">
            <GridTable head={appxHisto.head} rows={appxHisto.rows} />
          </Panel>
          {renderEntities("appendix")}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="LAMN staging (AJCC 8): practical pitfalls">
              <Bullets items={appxStaging} />
            </Panel>
            <Panel title="Images: LAMN staging and peritoneal disease">
              <Figs ids={panelFigs["appx-staging"] ?? []} />
            </Panel>
          </div>
          <Panel title="Grade of appendiceal mucinous adenocarcinoma (AJCC 8 / WHO 5th)">
            <GridTable head={appxGrade.head} rows={appxGrade.rows} />
          </Panel>
          <Panel title="Goblet cell adenocarcinoma: WHO 5th grade, outcome, and management">
            <GridTable head={gcaGrade.head} rows={gcaGrade.rows} />
          </Panel>
          <Panel title="Mimics of appendiceal mucinous neoplasms">
            <GridTable head={appxMimics.head} rows={appxMimics.rows} />
          </Panel>
          <Panel title="Gross examination and reporting checklist: appendix">
            <Bullets items={appxChecklist} />
          </Panel>
        </section>

        {/* 3. Anal canal */}
        <section className="space-y-6">
          <OrganHeading
            id="anal-canal"
            n={3}
            title="Anal Canal"
            sub="HPV-related SIL, squamous carcinoma, adenocarcinoma, tumor-like lesions"
            count={countOf("anal-canal")}
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="Anatomic landmarks">
              <PairTable rows={analAnatomy.map((a) => [a.t, a.x] as [string, string])} />
            </Panel>
            <Panel title="High-yield ancillary studies">
              <PairTable rows={analAncillary} />
            </Panel>
          </div>
          {renderEntities("anal-canal")}
          <Panel title="Anal adenocarcinoma types compared">
            <GridTable head={analAdenoCompare.head} rows={analAdenoCompare.rows} />
          </Panel>
          <Panel title="Biopsy, sampling, and reporting checklist: anal canal">
            <Bullets items={analChecklist} />
          </Panel>
        </section>

        <footer className="border-t border-slate-200 py-5 text-xs leading-5 text-slate-500">
          <b className="text-slate-700">Scope note:</b> Based on the supplied WHO digestive
          system tumor source text, supplemented with lecture material by Reetesh K. Pai, MD (appendiceal neoplasia;
          dysplasia in IBD; University of Pittsburgh Medical Center) and Rish K. Pai, MD, PhD (CAP/AJCC 8 updates and
          biomarkers; Mayo Clinic Arizona). Where the lectures differ from WHO 5th edition, WHO is used. Each figure lists
          its slide source. Perianal skin tumors and cysts are outside this page.
          Ancillary findings should be interpreted with morphology, anatomic site, clinical
          context, and appropriate controls. This page is a diagnostic aid and does not
          replace adequate sampling or multidisciplinary correlation.
        </footer>
      </div>
    </main>
  );
}
