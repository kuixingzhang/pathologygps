"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  entities, organs, overview, glance, rules, rulesHeader, groups,
  termsHead, termsRows, classPoints, germHistology, germIhc, scstHistology, scstIhc,
  molHead, molRows, stagingPoints, mgmtPoints, scstPoints, epiPoints, pathoPoints,
  adnApproach, adnMeta, adnDistHead, adnDist, adnAnc, germReport, scstReport, adnReport,
  type Entity, type OrganId,
} from "./data";

const refLinks: { id: string; label: string }[] = [
  { id: "terms", label: "WHO5 changes" },
  { id: "classification", label: "Classification" },
  { id: "germ-matrix", label: "Germ cell matrices" },
  { id: "scst-matrix", label: "Sex cord-stromal matrices" },
  { id: "molecular", label: "Molecular findings" },
  { id: "staging", label: "Staging" },
  { id: "management", label: "Clinical management" },
  { id: "scst-risk", label: "SCST risk assessment" },
  { id: "adnexa-approach", label: "Adnexal approach" },
  { id: "epidemiology", label: "Epidemiology and pathogenesis" },
  { id: "reporting", label: "Reporting checklists" },
];




function Panel({
  title,
  children,
  id,
}: {
  title: string;
  children?: ReactNode;
  id?: string;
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


export default function TestisAdnexaTumorsPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string>("All");
  const [opened, setOpened] = useState<string[]>(["seminoma", "embryonal", "leydig"]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entities.filter(
      (e) =>
        (group === "All" || e.group === group) &&
        [
          e.name, e.group, e.tag, e.site,
          ...e.clinical, ...e.gross, ...e.criteria, ...e.histology, ...e.ihc,
          ...e.molecular, ...e.reporting, ...e.differential.flat(), ...e.pitfalls,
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

  const section = (id: OrganId) => {
    const o = organs.find((x) => x.id === id)!;
    return (
      <section key={o.id} className="space-y-6">
        <OrganHeading id={o.id} n={o.n} title={o.label} sub={o.sub} count={countOf(o.id)} />
        {id === "adnexa" && (
          <>
            <div className="grid gap-5 lg:grid-cols-2">
              <Panel id="adnexa-approach" title="Diagnostic approach: from site to classification">
                <Bullets items={adnApproach} />
              </Panel>
              <Panel title="Primary versus metastatic or secondary tumor">
                <Bullets items={adnMeta} />
              </Panel>
            </div>
            <Panel title="High-yield diagnostic distinctions">
              <GridTable head={adnDistHead} rows={adnDist} />
            </Panel>
            <Panel title="Ancillary testing: practical use">
              <Bullets items={adnAnc} />
            </Panel>
          </>
        )}
        {id === "scst" && (
          <Panel id="scst-risk" title="Risk assessment, bilaterality, and management">
            <Bullets items={scstPoints} />
          </Panel>
        )}
        {renderEntities(id)}
      </section>
    );
  };

  return (
    <main id="top" className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-6 pt-10">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
            PathologyGPS / Genitourinary Pathology / Testis and Testicular Adnexa Tumors
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 md:text-5xl">
            Testis and Testicular Adnexa Tumors
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-slate-500">
            Morphology-first outline of testicular germ cell and sex cord-stromal tumors and of tumors of the
            testicular adnexa (WHO 5th edition), with matrices, staging, management, and reporting points.
          </p>
        </div>
      </header>

      <nav aria-label="Jump to section" className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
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
                <span className="block text-base font-bold text-teal-900 group-hover:text-white">{o.label}</span>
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
            <div className="text-xs font-bold uppercase tracking-widest text-teal-700">At a glance</div>
            <h2 id="glance-title" className="mt-1 text-2xl font-bold text-slate-950">
              Overview, key points, and entity map
            </h2>
            <p className="mt-1 text-sm text-slate-500">Click an entity name to open its full profile below.</p>
          </div>

          <Panel title="Overview">
            <Bullets items={overview} />
          </Panel>

          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
            {organs.map((o) => {
              const list = entities.filter((e) => e.organ === o.id);
              return (
                <section key={o.id} className="flex flex-col overflow-hidden rounded-2xl border border-teal-200 bg-white shadow-sm">
                  <div className="h-1 bg-teal-600" />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-slate-950">
                        {o.n}. {o.label}
                      </h3>
                      <a href={`#${o.id}`} className="text-xs font-semibold text-teal-800 hover:underline">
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
              <div className="text-xs font-bold uppercase tracking-widest text-teal-700">Entity reference</div>
              <h2 className="mt-1 text-2xl font-bold text-slate-950">Search all {entities.length} entities</h2>
              <p className="mt-1 text-sm text-slate-500">Search by diagnosis, morphology, marker, gene, or clinical clue.</p>
            </div>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. OCT3/4, CD30, inhibin, BAP1, VHL..."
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
                  group === g ? "bg-teal-700 text-white" : "border border-slate-300 bg-white text-slate-600"
                }`}
              >
                {g}
              </button>
            ))}
            <span className="mx-1 hidden h-5 w-px bg-slate-300 sm:block" />
            <button type="button" onClick={() => setOpened(filtered.map((e) => e.id))} className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-teal-600">
              Expand all
            </button>
            <button type="button" onClick={() => setOpened([])} className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-teal-600">
              Collapse all
            </button>
            <span className="text-xs text-slate-500">
              {filtered.length} of {entities.length} shown
            </span>
          </div>
        </section>

        {section("germ")}
        {section("scst")}
        {section("adnexa")}

        <section className="space-y-6">
          <OrganHeading id="ref" n={4} title="Reference: Matrices, Staging & Reporting" sub="WHO5 changes, histology and IHC matrices, molecular findings, staging, management, and reporting" count={0} />

          <Panel id="terms" title="What changed in WHO 5th edition">
            <GridTable head={termsHead} rows={termsRows} />
          </Panel>

          <Panel id="classification" title="Germ cell tumor classification">
            <Bullets items={classPoints} />
          </Panel>

          <div id="germ-matrix" className="scroll-mt-24 grid gap-5 lg:grid-cols-2">
            <Panel title="Germ cell tumors: histologic features">
              <GridTable head={["Tumor", "Key histology"]} rows={germHistology} />
            </Panel>
            <Panel title="Germ cell tumors: immunohistochemical profiles">
              <GridTable head={["Tumor", "Typical profile / diagnostic use"]} rows={germIhc} />
            </Panel>
          </div>

          <div id="scst-matrix" className="scroll-mt-24 grid gap-5 lg:grid-cols-2">
            <Panel title="Sex cord-stromal tumors: histologic features">
              <GridTable head={["Tumor", "Key histology"]} rows={scstHistology} />
            </Panel>
            <Panel title="Sex cord-stromal tumors: immunohistochemical profiles">
              <GridTable head={["Tumor", "Typical profile / diagnostic use"]} rows={scstIhc} />
            </Panel>
          </div>

          <Panel id="molecular" title="High-yield molecular pathology">
            <GridTable head={molHead} rows={molRows} />
          </Panel>

          <Panel id="staging" title="Staging">
            <Bullets items={stagingPoints} />
          </Panel>

          <Panel id="management" title="Clinical management and prognostic factors (germ cell tumors)">
            <Bullets items={mgmtPoints} />
          </Panel>

          <div id="epidemiology" className="scroll-mt-24 grid gap-5 lg:grid-cols-2">
            <Panel title="Epidemiology">
              <Bullets items={epiPoints} />
            </Panel>
            <Panel title="Pathogenesis and molecular landscape (germ cell tumors)">
              <Bullets items={pathoPoints} />
            </Panel>
          </div>

          <div id="reporting" className="scroll-mt-24 grid gap-5 lg:grid-cols-3">
            {[
              ["Germ cell tumors: reporting and sampling", germReport],
              ["Sex cord-stromal tumors: reporting", scstReport],
              ["Testicular adnexa: grossing and reporting", adnReport],
            ].map(([title, items]) => (
              <Panel key={title as string} title={title as string}>
                <ul className="space-y-2">
                  {(items as string[]).map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
                      <span className="text-teal-700">□</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Panel>
            ))}
          </div>
        </section>

        <footer className="border-t border-slate-200 py-5 text-xs leading-5 text-slate-500">
          <b className="text-slate-700">Scope note:</b> Based on the WHO Classification of Tumours, 5th edition
          (urinary and male genital tumors: testis and testicular adnexa chapters). Where earlier
          sources differ, WHO terminology and criteria are used. IHC patterns are summarized for differential
          diagnosis; no single stain should be interpreted in isolation. Educational reference; confirm with current
          WHO, AJCC, UICC, and institutional protocols and clinical correlation.
        </footer>
      </div>
    </main>
  );
}
