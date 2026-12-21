"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  entities,
  organs,
  overview,
  glance,
  rules,
  rulesHeader,
  figures,
  groups,
  termsHead,
  termsRows,
  gradingPoints,
  gradeHead,
  gradeRows,
  sigPoints,
  biopsyPoints,
  mimicHead,
  mimicRows,
  ihcHead,
  ihcRows,
  mriPoints,
  focalHead,
  focalRows,
  focalNote,
  treatHead,
  treatRows,
  stagingPoints,
  testPoints,
  epiPoints,
  pathoPoints,
  svApproach,
  svSecondary,
  svMimics,
  svIhcHead,
  svIhcRows,
  mimicIntro,
  mimicAHead,
  mimicARows,
  mimicBRows,
  mimicCHead,
  mimicCRows,
  atrophyHead,
  atrophyRows,
  atrophyPoints,
  hyperPoints,
  glandsPoints,
  g710Points,
  casesHead,
  casesRows,
  subHead,
  subRows,
  subGradeHead,
  subGradeRows,
  gleasonHead,
  gleasonRows,
  gleasonPoints,
  workflowGroups,
  signout,
  type Entity,
  type OrganId,
} from "./data";

const IMG_BASE = "/images/prostate/";

// Figures shown in reference panels, in page order (numbering follows render order).
const panelFigs: Record<string, string[]> = {
  grading: ["c-gleason", "c-gp3", "c-gp4", "c-gp5", "c-rfp"],
  "mimic-atrophy": ["m-atrophy-types", "m-atrophy-simple", "m-partial", "m-atrophic-ca", "m-atrophic-dd"],
  "mimic-hyper": ["m-adenosis", "m-adenosis2", "m-bch1", "m-bch2", "m-bch3", "m-sa", "m-ccch"],
  "mimic-glands": ["m-cowper1", "m-cowper2", "m-cowper3", "m-cowper4", "m-mesonephric", "m-na1", "m-na2", "m-na-ihc", "m-na-case", "m-rad"],
  "mimic-g710": ["m-xan1", "m-xan2", "m-xan-dd", "m-mal", "m-gran", "m-para1", "m-para2", "m-para-dd"],
  subtypes: ["c-foamy", "c-foamy2", "c-paneth", "c-p63", "c-pinlike", "c-pinlike2", "c-idcp1", "c-idcp2", "c-idcp-pbx"],
};
const entityFigIds = (organ: OrganId) =>
  entities.filter((e) => e.organ === organ).flatMap((e) => e.figs);
const figOrder: string[] = [
  ...entityFigIds("epi"),
  ...entityFigIds("stromal"),
  ...Object.keys(panelFigs).flatMap((k) => panelFigs[k]),
  ...entityFigIds("sv"),
];
const figNo = (id: string) => figOrder.indexOf(id) + 1;


const refLinks: { id: string; label: string }[] = [
  { id: "terms", label: "WHO5 changes" },
  { id: "grading", label: "Gleason and grade groups" },
  { id: "gleason-patterns", label: "Gleason pattern morphology" },
  { id: "significance", label: "Clinical significance" },
  { id: "biopsy", label: "Biopsy reporting" },
  { id: "mimics", label: "Benign mimics" },
  { id: "mimic-table", label: "Mimicker comparison tables" },
  { id: "mimic-atrophy", label: "Atrophy vs atrophic carcinoma" },
  { id: "mimic-hyper", label: "Adenosis, BCH, sclerosing adenosis" },
  { id: "mimic-glands", label: "Cowper, nephrogenic adenoma, radiation" },
  { id: "mimic-g710", label: "Xanthoma, paraganglia, granulomatous" },
  { id: "mimic-cases", label: "Biopsy pitfall cases" },
  { id: "subtypes", label: "Histologic subtypes and patterns" },
  { id: "ihc", label: "IHC markers" },
  { id: "imaging", label: "mpMRI and imaging" },
  { id: "focal", label: "Focal therapy histology" },
  { id: "treatment", label: "Treatment effects" },
  { id: "staging", label: "Staging and prognosis" },
  { id: "testing", label: "Molecular testing" },
  { id: "epi", label: "Epidemiology and pathogenesis" },
  { id: "workflow", label: "Workflow and sign-out" },
];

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
            <span className="mt-1 block text-[11px] italic text-slate-500">
              Source: {f.credit}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Panel({
  title,
  children,
  id,
  figs,
}: {
  title: string;
  children?: ReactNode;
  id?: string;
  figs?: string[];
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 md:scroll-mt-24 overflow-hidden rounded-2xl border border-teal-200 bg-white shadow-sm"
    >
      <div className="h-1 bg-teal-600" />
      <div className="p-5">
        <h3 className="mb-3 font-bold text-slate-900">{title}</h3>
        {children}
        {figs && figs.length > 0 && <Figs ids={figs} />}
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
        {count > 0 && (
          <span className="hidden shrink-0 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 sm:inline">
            {count} entities
          </span>
        )}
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
        <div className="grid gap-6 border-t border-slate-100 p-5 lg:grid-cols-2">
          <div>
            <SubHead first>Clinical profile</SubHead>
            <Bullets items={entity.clinical} />
            <SubHead>Key diagnostic features</SubHead>
            <Bullets items={entity.criteria} />
            <SubHead>Prognosis and staging</SubHead>
            <Bullets items={entity.reporting} />
          </div>
          <div>
            <SubHead first>Gross</SubHead>
            <Bullets items={entity.gross} />
            <SubHead>Histology</SubHead>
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



export default function ProstaticTumorsPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string>("All");
  const [opened, setOpened] = useState<string[]>(["acinar", "idcp"]);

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
          ...e.gross,
          ...e.criteria,
          ...e.histology,
          ...e.ihc,
          ...e.molecular,
          ...e.reporting,
          ...e.differential.flat(),
          ...e.pitfalls,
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
            PathologyGPS / Genitourinary Pathology / Prostate and Seminal Vesicle Tumors
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 md:text-5xl">
            Prostate and Seminal Vesicle Tumors
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-slate-500">
            Morphology-first outline of prostatic epithelial and stromal tumors and seminal vesicle tumors
            (WHO 5th edition), with Gleason grading, ancillary studies, imaging, treatment effects, staging, and sign-out points. Illustrated with selected figures.
          </p>
        </div>
      </header>

      <nav
        aria-label="Jump to section"
        className="relative z-20 border-b border-slate-200 bg-white/95 backdrop-blur md:sticky md:top-0"
      >
        <div className="mx-auto grid max-w-7xl gap-3 px-5 py-3 sm:grid-cols-2 lg:grid-cols-4">
          {organs.map((o) => (
            <a
              key={o.id}
              href={`#${o.id}`}
              className="group flex items-center gap-3 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 transition hover:border-teal-700 hover:bg-teal-700"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-sm font-bold text-white group-hover:bg-white group-hover:text-teal-800">
                {o.n}
              </span>
              <span className="min-w-0">
                <span className="block text-base font-bold text-teal-900 group-hover:text-white">
                  {o.label}
                </span>
                <span className="block truncate text-xs text-teal-800/80 group-hover:text-teal-50">
                  {o.hasEntities ? `${countOf(o.id)} entities` : "Reference panels"}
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
              Overview, key points, and entity map
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Click an entity name to open its full profile below.
            </p>
          </div>

          <Panel title="Overview">
            <Bullets items={overview} />
          </Panel>

          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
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
                    <SubHead first>{o.hasEntities ? "Entities" : "Panels"}</SubHead>
                    <div className="flex flex-wrap gap-1.5">
                      {o.hasEntities
                        ? list.map((e) => (
                            <button
                              key={e.id}
                              type="button"
                              onClick={() => jumpTo(e.id)}
                              className="rounded-full border border-slate-300 bg-white px-2.5 py-1 text-left text-xs text-slate-700 hover:border-teal-600 hover:text-teal-800"
                            >
                              {e.name}
                            </button>
                          ))
                        : refLinks.map((l) => (
                            <a
                              key={l.id}
                              href={`#${l.id}`}
                              className="rounded-full border border-slate-300 bg-white px-2.5 py-1 text-left text-xs text-slate-700 hover:border-teal-600 hover:text-teal-800"
                            >
                              {l.label}
                            </a>
                          ))}
                    </div>
                    <SubHead>Key points</SubHead>
                    <Bullets items={glance[o.id]} />
                  </div>
                </section>
              );
            })}
          </div>

          <Panel title="Rules to remember across the page">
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
                Search by diagnosis, morphology, marker, gene, or clinical clue.
              </p>
            </div>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. PTEN, cribriform, NKX3.1, PAX8, comedonecrosis..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 md:max-w-sm"
              aria-label="Search entities"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {["All", ...groups].map((g) => (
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

        {(["epi", "stromal"] as OrganId[]).map((id) => {
          const o = organs.find((x) => x.id === id)!;
          return (
            <section key={o.id} className="space-y-6">
              <OrganHeading
                id={o.id}
                n={o.n}
                title={o.label}
                sub={o.sub}
                count={countOf(o.id)}
              />
              {renderEntities(o.id)}
            </section>
          );
        })}

        <section className="space-y-6">
          <OrganHeading
            id="ref"
            n={3}
            title="Prostate: Grading, Ancillary & Workflow"
            sub="WHO5 changes, grading, testing, imaging, treatment effects, staging, and sign-out"
            count={0}
          />

          <Panel id="terms" title="What changed in WHO 5th edition">
            <GridTable head={termsHead} rows={termsRows} />
          </Panel>

          <Panel id="grading" title="Gleason patterns and WHO/ISUP grade groups" figs={panelFigs.grading}>
            <Bullets items={gradingPoints} />
            <div className="mt-3">
              <GridTable head={gradeHead} rows={gradeRows} />
            </div>
          </Panel>

          <Panel id="gleason-patterns" title="Gleason pattern morphology (2014 ISUP, adopted in WHO5)">
            <GridTable head={gleasonHead} rows={gleasonRows} />
            <div className="mt-3">
              <Bullets items={gleasonPoints} />
            </div>
          </Panel>

          <Panel id="significance" title="Clinical significance and active surveillance">
            <Bullets items={sigPoints} />
          </Panel>

          <Panel id="biopsy" title="Needle biopsy reporting">
            <Bullets items={biopsyPoints} />
          </Panel>

          <Panel id="mimics" title="Benign mimics of prostate cancer">
            <GridTable head={mimicHead} rows={mimicRows} />
          </Panel>

          <Panel id="mimic-table" title="Benign mimickers: overview and comparison tables">
            <Bullets items={mimicIntro} />
            <SubHead>Mimickers of Gleason score 6 (small crowded glands)</SubHead>
            <GridTable head={mimicAHead} rows={mimicARows} />
            <SubHead>Mimickers of Gleason score 7–10</SubHead>
            <GridTable head={mimicAHead} rows={mimicBRows} />
            <SubHead>Carcinoma subtypes and patterns that mimic benign conditions</SubHead>
            <GridTable head={mimicCHead} rows={mimicCRows} />
          </Panel>

          <Panel id="mimic-atrophy" title="Atrophy and its variants versus atrophic pattern carcinoma" figs={panelFigs["mimic-atrophy"]}>
            <Bullets items={atrophyPoints} />
            <div className="mt-3">
              <GridTable head={atrophyHead} rows={atrophyRows} />
            </div>
          </Panel>

          <Panel id="mimic-hyper" title="Adenosis, basal cell hyperplasia, sclerosing adenosis, and clear cell cribriform hyperplasia" figs={panelFigs["mimic-hyper"]}>
            <Bullets items={hyperPoints} />
          </Panel>

          <Panel id="mimic-glands" title="Cowper gland, mesonephric remnant, nephrogenic adenoma, and radiation atypia" figs={panelFigs["mimic-glands"]}>
            <Bullets items={glandsPoints} />
          </Panel>

          <Panel id="mimic-g710" title="Xanthoma, paraganglia, malakoplakia, and granulomatous prostatitis (mimics of high-grade carcinoma)" figs={panelFigs["mimic-g710"]}>
            <Bullets items={g710Points} />
          </Panel>

          <Panel id="mimic-cases" title="Problem diagnoses on biopsy and TURP: case-based pitfalls">
            <GridTable head={casesHead} rows={casesRows} />
          </Panel>

          <Panel id="subtypes" title="Histologic subtypes and patterns of prostatic carcinoma (WHO5)" figs={panelFigs.subtypes}>
            <GridTable head={subHead} rows={subRows} />
            <SubHead>Grading rules by subtype</SubHead>
            <GridTable head={subGradeHead} rows={subGradeRows} />
          </Panel>

          <Panel id="ihc" title="IHC markers in prostate pathology">
            <GridTable head={ihcHead} rows={ihcRows} />
          </Panel>

          <Panel id="imaging" title="Multiparametric MRI, PI-RADS, and staging imaging">
            <Bullets items={mriPoints} />
          </Panel>

          <Panel id="focal" title="Histology after focal therapy">
            <GridTable head={focalHead} rows={focalRows} />
            <div className="mt-3">
              <Bullets items={focalNote} />
            </div>
          </Panel>

          <Panel id="treatment" title="Histologic effects of treatment">
            <GridTable head={treatHead} rows={treatRows} />
          </Panel>

          <Panel id="staging" title="Staging and prognostic factors">
            <Bullets items={stagingPoints} />
          </Panel>

          <Panel id="testing" title="Molecular and biomarker testing">
            <Bullets items={testPoints} />
          </Panel>

          <div id="epi" className="scroll-mt-28 md:scroll-mt-24 grid gap-5 lg:grid-cols-2">
            <Panel title="Epidemiology and risk factors">
              <Bullets items={epiPoints} />
            </Panel>
            <Panel title="Pathogenesis and molecular landscape">
              <Bullets items={pathoPoints} />
            </Panel>
          </div>

          <div id="workflow" className="scroll-mt-28 md:scroll-mt-24 grid gap-5 lg:grid-cols-2">
            <Panel title="Practical differential diagnosis workflow">
              <div className="space-y-4">
                {workflowGroups.map((g) => (
                  <div key={g.title}>
                    <SubHead first>{g.title}</SubHead>
                    <Bullets items={g.items} />
                  </div>
                ))}
              </div>
            </Panel>
            <Panel title="Sign-out checklist">
              <ul className="space-y-2">
                {signout.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
                    <span className="text-teal-700">□</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </section>

        <section className="space-y-6">
          <OrganHeading
            id="sv"
            n={4}
            title="Seminal Vesicle Tumors"
            sub="Cystadenoma, adenocarcinoma, squamous cell carcinoma, and mixed epithelial and stromal tumor"
            count={countOf("sv")}
          />
          <div className="grid gap-5 lg:grid-cols-2">
            <Panel title="Diagnostic approach">
              <Bullets items={svApproach} />
            </Panel>
            <Panel title="Secondary involvement is more common than primary tumors">
              <Bullets items={svSecondary} />
            </Panel>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <Panel title="Benign mimics and interpretive pitfalls">
              <Bullets items={svMimics} />
            </Panel>
            <Panel title="Immunophenotype: seminal vesicle versus prostate and urothelium">
              <GridTable head={svIhcHead} rows={svIhcRows} />
            </Panel>
          </div>
          {renderEntities("sv")}
        </section>

        <footer className="border-t border-slate-200 py-5 text-xs leading-5 text-slate-500">
          <b className="text-slate-700">Scope note:</b> Based on the WHO Classification of
          Tumours, 5th edition (urinary and male genital tumours: prostate and seminal vesicle chapters), with figures
          from the USCAP 2020 short course SC10, Part 2 (Prostate Pathology) by Rafael E. Jimenez,
          MD (Mayo Clinic), and from lectures by Cristina Magi-Galluzzi, MD, PhD (Cleveland Clinic): Benign Mimickers of Prostate Cancer and Prostate Cancer Mimics of Benign; Problem Diagnoses on Prostate Biopsies and TURP; WHO 2016 and Beyond; and Prostate Cancer Grading, Staging and Reporting. Each figure lists its credit. Where the lecture and WHO 5th edition
          differ, WHO terminology and criteria are used. IHC patterns are summarized for
          differential diagnosis; no single stain should be interpreted in isolation.
          Educational reference; confirm with current WHO, AJCC, ISUP, and institutional
          protocols and clinical correlation.
        </footer>
      </div>
    </main>
  );
}
