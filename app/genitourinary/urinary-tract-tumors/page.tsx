"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  entities,
  organs,
  glance,
  rules,
  rulesHeader,
  figures,
  papillaryCompare,
  keyDistinctions,
  variantList,
  variantWhy,
  variantReporting,
  molecularPanel,
  ihcClues,
  ucPositivity,
  ucPositivityNotes,
  mpcDdx,
  spindleTable,
  spindleNotes,
  t1Points,
  pT3aPoints,
  psiPoints,
  ajccChanges,
  workflow,
  signout,
  whoUpdates,
  tpsPoints,
  riskFactors,
  consensusClasses,
  consensusNotes,
  whoStagingExtra,
  type Entity,
  type OrganId,
} from "./data";

const GROUPS = [
  "All",
  "Benign",
  "Non-invasive / flat",
  "Invasive urothelial",
  "Mimic",
  "Squamous",
  "Glandular",
  "Gland origin / Müllerian",
] as const;

const IMG_BASE = "/images/bladder/";
const figNo = (id: string) => figures.findIndex((f) => f.id === id) + 1;

const ancillaryLinks: { id: string; label: string }[] = [
  { id: "ihc-panels", label: "IHC marker panels" },
  { id: "spindle-panel", label: "Spindle cell and micropapillary panels" },
  { id: "cyto-molecular", label: "Cytology and molecular classes" },
  { id: "t1-staging", label: "T1 substaging" },
  { id: "pt3a-staging", label: "pT3a and pT2" },
  { id: "psi-staging", label: "Prostatic stromal invasion" },
  { id: "signout", label: "Workflow and sign-out" },
];

function Figs({ ids }: { ids: string[] }) {
  const list = ids
    .map((id) => figures.find((f) => f.id === id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  if (!list.length) return null;
  return (
    <div className="mt-4 grid gap-4 sm:grid-cols-2">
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
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-teal-200 bg-white shadow-sm"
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
    <div id={id} className="scroll-mt-24">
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
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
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
            <SubHead first>Clinical profile and behavior</SubHead>
            <Bullets items={entity.clinical} />
            <SubHead>Key diagnostic features</SubHead>
            <Bullets items={entity.criteria} />
            <SubHead>Reporting and staging</SubHead>
            <Bullets items={entity.reporting} />
          </div>
          <div>
            <SubHead first>Histology</SubHead>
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


export default function UrinaryTractTumorsPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("All");
  const [opened, setOpened] = useState<string[]>([
    "uro-hgpuc",
    "uro-micropap",
    "gl-urachal",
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
            PathologyGPS / Urinary Tract / Tumors
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 md:text-5xl">
            Urinary Tract Tumors: Urothelial and Non-Urothelial
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-slate-500">
            Morphology-first outline of urothelial neoplasia, histologic subtypes, and rare
            non-urothelial tumors, with ancillary studies, T1 substaging, and
            reporting points. Illustrated with selected figures.
          </p>
        </div>
      </header>

      <nav
        aria-label="Jump to section"
        className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur"
      >
        <div className="mx-auto grid max-w-7xl gap-3 px-5 py-3 sm:grid-cols-3">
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
                  {o.hasEntities ? `${countOf(o.id)} entities` : "Reference panels"} · {o.sub}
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

          <div className="grid gap-5 lg:grid-cols-3">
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
                        : ancillaryLinks.map((l) => (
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
                Search by diagnosis, morphology, marker, or clinical clue.
              </p>
            </div>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. micropapillary, urachal, GATA3, CDX2, nested..."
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

        {/* 1. Urothelial */}
        <section className="space-y-6">
          <OrganHeading
            id="urothelial"
            n={1}
            title="Urothelial Tumors"
            sub="Benign, non-invasive, flat, invasive, and variant morphologies"
            count={countOf("urothelial")}
          />

          <div className="grid gap-5 lg:grid-cols-2">
            <Panel title="WHO 5th edition: what changed">
              <Bullets items={whoUpdates} />
            </Panel>
            <Panel title="Risk factors and etiology">
              <Bullets items={riskFactors} />
            </Panel>
          </div>

          <Panel title="Papillary tumors: histologic comparison">
            <GridTable head={papillaryCompare.head} rows={papillaryCompare.rows} />
            <div className="mt-4">
              <PairTable rows={keyDistinctions as [string, string][]} />
            </div>
          </Panel>

          <Panel
            title="Flat and papillary lesions are analogs (ICUD simplification)"
            figs={["normal-papilloma", "hyperplasia-punlmp", "dysplasia-lg", "cis-hg"]}
          >
            <Bullets
              items={[
                "Normal urothelium and papilloma: key feature is normal-appearing urothelium.",
                "Hyperplasia and PUNLMP: key feature is hyperplastic-appearing urothelium.",
                "Dysplasia and low-grade papillary carcinoma: mild loss of polarity and mild nuclear atypia.",
                "CIS and high-grade papillary carcinoma: high-grade cytology, widespread nucleomegaly, brisk mitoses.",
              ]}
            />
          </Panel>

          <div>
            <Panel title="Molecular pathology: what matters">
              <PairTable rows={molecularPanel as [string, string][]} />
            </Panel>
          </div>

          <Panel
            title="Incipient lesions and inverted growth"
            figs={["incipient", "inverted"]}
          >
            <Bullets
              items={[
                "Flat lesions with early papillary formation can show dysplasia-like or CIS-like morphology; classify by cytology.",
                "Non-invasive inverted tumors are graded with the papillary scheme: papilloma, PUNLMP, low-grade, high-grade.",
                "The main differential for inverted growth is invasion.",
              ]}
            />
          </Panel>

          <div className="grid gap-5 lg:grid-cols-3">
            <Panel title="Histologic subtypes (formerly called variants)">
              <ol className="list-decimal space-y-1 pl-5 text-sm leading-6 text-slate-700">
                {variantList.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ol>
            </Panel>
            <Panel title="Why subtypes matter">
              <Bullets items={variantWhy} />
            </Panel>
            <Panel title="Reporting subtypes in TURBT">
              <Bullets items={variantReporting} />
            </Panel>
          </div>

          {renderEntities("urothelial")}
        </section>

        {/* 2. Non-urothelial */}
        <section className="space-y-6">
          <OrganHeading
            id="non-urothelial"
            n={2}
            title="Non-Urothelial Tumors"
            sub="Squamous, glandular, urachal, diverticular, urethral gland, and Müllerian-type"
            count={countOf("non-urothelial")}
          />
          <div className="grid gap-5 md:grid-cols-3">
            <Panel title="First question: where did it arise?">
              <Bullets
                items={[
                  "Bladder, urachus, diverticulum, urethra, or periurethral gland.",
                  "Epicenter and relationship to surface mucosa are essential.",
                ]}
              />
            </Panel>
            <Panel title="Second question: what is the phenotype?">
              <Bullets
                items={[
                  "Squamous, enteric, mucinous, signet ring, clear cell, or endometrioid.",
                  "Define the phenotype before choosing ancillary studies.",
                ]}
              />
            </Panel>
            <Panel title="Safeguard: exclude another primary">
              <Bullets
                items={[
                  "Primary urinary tract adenocarcinoma is uncommon.",
                  "Exclude colorectal, prostatic, gynecologic, and other adjacent primaries.",
                ]}
              />
            </Panel>
          </div>
          {renderEntities("non-urothelial")}
        </section>

        {/* 3. Ancillary, staging, reporting */}
        <section className="space-y-6">
          <OrganHeading
            id="ancillary"
            n={3}
            title="IHC, Staging & Reporting"
            sub="Marker panels, T1 substaging, pT3a versus pT2, prostatic stromal invasion, sign-out"
            count={0}
          />

          <div id="ihc-panels" className="scroll-mt-24 grid gap-5 lg:grid-cols-2">
            <Panel title="Selected IHC clues for flat and papillary lesions">
              <PairTable rows={ihcClues as [string, string][]} />
            </Panel>
            <Panel title="Confirming urothelial origin">
              <GridTable head={ucPositivity.head} rows={ucPositivity.rows} />
              <div className="mt-4">
                <Bullets items={ucPositivityNotes} />
              </div>
            </Panel>
          </div>

          <Panel
            title="Caution: GATA3-positive non-urothelial tumors, and uroplakin II"
            figs={["gata3-a", "gata3-b", "uroplakin"]}
          >
            <Bullets
              items={[
                "GATA3 is positive in paraganglioma, squamous carcinoma, and breast ductal and lobular carcinoma.",
                "Uroplakin II is more sensitive than uroplakin III and is highly specific.",
              ]}
            />
          </Panel>

          <div id="spindle-panel" className="scroll-mt-24 grid gap-5 lg:grid-cols-2">
            <Panel title="Spindle cell neoplasm of the bladder">
              <GridTable head={spindleTable.head} rows={spindleTable.rows} />
              <div className="mt-4">
                <Bullets items={spindleNotes} />
              </div>
            </Panel>
            <Panel title="Micropapillary carcinoma: IHC differential">
              <GridTable head={mpcDdx.head} rows={mpcDdx.rows} />
            </Panel>
          </div>

          <div id="cyto-molecular" className="scroll-mt-24 grid gap-5 lg:grid-cols-2">
            <Panel title="Urine cytology: The Paris System">
              <Bullets items={tpsPoints} />
            </Panel>
            <Panel title="Consensus molecular classes (muscle-invasive)">
              <GridTable head={consensusClasses.head} rows={consensusClasses.rows} />
              <div className="mt-4">
                <Bullets items={consensusNotes} />
              </div>
            </Panel>
          </div>

          <Panel
            id="t1-staging"
            title="T1 substaging in TURBT"
            figs={["t1-micrometric", "t1-allica"]}
          >
            <Bullets items={t1Points} />
          </Panel>

          <Panel
            id="pt3a-staging"
            title="Perivesical fat invasion (pT3a) and muscularis propria invasion (pT2)"
            figs={["pt3a-lvi", "pt3a-boundary", "pt3a-vs-pt2b", "pt2"]}
          >
            <Bullets items={pT3aPoints} />
          </Panel>

          <Panel
            id="psi-staging"
            title="Bladder cancer with prostatic stromal invasion (PSI)"
            figs={["psi-diagram", "psi-cases"]}
          >
            <Bullets items={psiPoints} />
          </Panel>

          <div className="grid gap-5 lg:grid-cols-2">
            <Panel title="AJCC 8th edition: summary of changes">
              <Bullets items={ajccChanges} />
            </Panel>
            <Panel title="Other staging points (WHO 5th edition)">
              <Bullets items={whoStagingExtra} />
            </Panel>
          </div>

          <div id="signout" className="scroll-mt-24 grid gap-5 lg:grid-cols-2">
            <Panel title="Diagnostic workflow">
              <ol className="space-y-2">
                {workflow.map((step, i) => (
                  <li key={step} className="flex gap-3 text-sm leading-6 text-slate-700">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-800">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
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

        <footer className="border-t border-slate-200 py-5 text-xs leading-5 text-slate-500">
          <b className="text-slate-700">Scope note:</b> Merges the urothelial and
          non-urothelial tumor pages and adds content from the WHO 5th edition (urinary
          tract chapters, as supplied) and figures from the USCAP 2020 GU short course,
          Part 1 (Urinary Bladder Tumor). Terminology and criteria follow the WHO 5th edition.
          Educational reference; confirm with current WHO, AJCC, and
          institutional protocols and clinical correlation.
        </footer>
      </div>
    </main>
  );
}
