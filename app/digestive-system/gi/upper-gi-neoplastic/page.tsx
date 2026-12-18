"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  entities,
  organs,
  glance,
  rules,
  rulesHeader,
  esophagusKey,
  esophagusAncillary,
  esophagusCompare,
  esophagusChecklist,
  stomachField,
  stomachAncillary,
  stomachCompare,
  stomachChecklist,
  smallAncillary,
  smallSites,
  smallChecklist,
  figures,
  barrettGrading,
  barrettPearls,
  emrSteps,
  gastricHer2,
  gastricBiomarkers,
  familialGastric,
  gastricAdenomaCompare,
  gastricNetTable,
  amagWorkup,
  type Entity,
  type OrganId,
} from "./data";

const GROUPS = ["All", "Benign / Precursor", "Malignant"] as const;

const IMG_BASE = "/images/upper-gi/";
const figNo = (id: string) => figures.findIndex((f) => f.id === id) + 1;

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
    <div id={id} className="scroll-mt-24">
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
          {isOpen ? "Collapse −" : "View diagnostic profile +"}
        </span>
      </button>

      {isOpen && (
        <div className="grid gap-6 border-t border-slate-100 p-5 lg:grid-cols-2">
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
          {entity.figs && entity.figs.length > 0 && (
            <div className="lg:col-span-2">
              <SubHead first>Representative images</SubHead>
              <Figs ids={entity.figs} />
            </div>
          )}
          {entity.pitfalls.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 lg:col-span-2">
              <h4 className="mb-2 text-sm font-bold text-amber-950">
                Diagnostic pitfalls
              </h4>
              <Bullets items={entity.pitfalls} />
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default function UpperGiTumorsPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("All");
  const [opened, setOpened] = useState<string[]>([
    "eso-adenoca",
    "gas-adenoca",
    "si-ji-adenoca",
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
          ...e.staging,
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
            PathologyGPS / GI, Liver &amp; Pancreas / GI / Esophagus, Stomach &amp; Small
            Intestine
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 md:text-5xl">
            Esophageal, Gastric, and Small Intestinal Tumors
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-slate-500">
            Precursor lesions and epithelial tumors in outline form: diagnostic
            criteria, histology, immunophenotype, molecular findings, staging,
            and pitfalls.
          </p>
        </div>
      </header>

      {/* Three organ buttons (sticky) */}
      <nav
        aria-label="Jump to organ"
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
                  {countOf(o.id)} entities · {o.sub}
                </span>
              </span>
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-7xl space-y-14 px-5 py-8">
        {/* ---------------- At a glance ---------------- */}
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
              const benign = list.filter((e) => e.group === "Benign / Precursor");
              const malignant = list.filter((e) => e.group === "Malignant");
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
                    </div>

                    <SubHead>Key points</SubHead>
                    <Bullets items={glance[o.id].points} />
                  </div>
                </section>
              );
            })}
          </div>

          <Panel title="Rules to remember across the three sites">
            <GridTable head={rulesHeader} rows={rules} />
          </Panel>
        </section>

        {/* ---------------- Search (all organs) ---------------- */}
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
                Search by diagnosis, site, morphology, immunostain, molecular alteration, or
                stage.
              </p>
            </div>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. p53, MUC6, signet-ring, HER2, ampulla..."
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

        {/* ---------------- 1. Esophagus ---------------- */}
        <section className="space-y-6">
          <OrganHeading
            id="esophagus"
            n={1}
            title="Esophagus"
            sub="Squamous and Barrett pathways, adenocarcinoma, squamous cell carcinoma"
            count={countOf("esophagus")}
          />
          <div className="grid gap-5 lg:grid-cols-2">
            <Panel title="Precursor lesions: the key distinction">
              <div className="space-y-2.5 text-sm leading-6 text-slate-700">
                {esophagusKey.map((k) => (
                  <p key={k.title}>
                    <b>{k.title}:</b> {k.text}
                  </p>
                ))}
              </div>
            </Panel>
            <Panel title="High-yield ancillary studies">
              <PairTable rows={esophagusAncillary} />
            </Panel>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <Panel title="Barrett esophagus: definition and practical pearls">
              <Bullets items={barrettPearls} />
              <Figs ids={["bar-goblet"]} />
            </Panel>
            <Panel title="Barrett dysplasia: grade, management, and progression">
              <GridTable head={barrettGrading.head} rows={barrettGrading.rows} />
            </Panel>
          </div>
          {renderEntities("esophagus")}
          <Panel title="Endoscopic mucosal resection: step-wise reporting">
            <Bullets items={emrSteps} />
            <Figs ids={["emr-dupmm"]} />
          </Panel>
          <Panel title="High-stakes comparison: squamous versus glandular neoplasia">
            <GridTable head={esophagusCompare.head} rows={esophagusCompare.rows} />
          </Panel>
          <Panel title="Biopsy, sampling, and reporting checklist: esophagus">
            <Bullets items={esophagusChecklist} />
          </Panel>
        </section>

        {/* ---------------- 2. Stomach ---------------- */}
        <section className="space-y-6">
          <OrganHeading
            id="stomach"
            n={2}
            title="Stomach"
            sub="Polyps, adenomas, dysplasia, and gastric carcinoma"
            count={countOf("stomach")}
          />
          <div className="grid gap-5 lg:grid-cols-2">
            <Panel title="Gastric cancerization field">
              <Bullets items={stomachField} />
            </Panel>
            <Panel title="High-yield ancillary studies">
              <PairTable rows={stomachAncillary} />
            </Panel>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <Panel title="Familial gastric cancer syndromes">
              <Bullets items={familialGastric} />
            </Panel>
            <Panel title="Biomarkers in gastric and GEJ adenocarcinoma">
              <Bullets items={gastricBiomarkers} />
            </Panel>
          </div>
          <Panel title="HER2 interpretation: gastric versus breast">
            <GridTable head={gastricHer2.head} rows={gastricHer2.rows} />
            <Figs ids={["msi-surface", "her2-3", "her2-neg", "pdl1", "eber"]} />
          </Panel>
          <Panel title="Adenomatous gastric polyps: stepwise classification">
            <p className="mb-3 text-sm text-slate-600">
              Step 1 surface adenomatous change; step 2 deep gland architecture; step 3
              cytoplasmic qualities (goblet cells, mucin cap, ground glass); step 4
              surrounding clues (smooth muscle, background fundic gland polyps).
            </p>
            <GridTable
              head={gastricAdenomaCompare.head}
              rows={gastricAdenomaCompare.rows}
            />
            <Figs ids={["gas-intest", "gas-foveolar"]} />
          </Panel>
          {renderEntities("stomach")}
          <div className="grid gap-5 lg:grid-cols-2">
            <Panel title="Gastric neuroendocrine tumors: types compared">
              <GridTable head={gastricNetTable.head} rows={gastricNetTable.rows} />
            </Panel>
            <Panel title="Recognizing autoimmune metaplastic atrophic gastritis (AMAG)">
              <Bullets items={amagWorkup} />
            </Panel>
          </div>
          <Panel title="Key distinction: precursor lesion versus invasive carcinoma">
            <GridTable head={stomachCompare.head} rows={stomachCompare.rows} />
          </Panel>
          <Panel title="Biopsy, sampling, and reporting checklist: stomach">
            <Bullets items={stomachChecklist} />
          </Panel>
        </section>

        {/* ---------------- 3. Small intestine ---------------- */}
        <section className="space-y-6">
          <OrganHeading
            id="small-intestine"
            n={3}
            title="Small Intestine"
            sub="Duodenum, ampulla of Vater, jejunum, and ileum"
            count={countOf("small-intestine")}
          />
          <div className="grid gap-5 lg:grid-cols-2">
            <Panel title="High-yield site distinction">
              <GridTable head={smallSites.head} rows={smallSites.rows} />
            </Panel>
            <Panel title="High-yield ancillary studies">
              <PairTable rows={smallAncillary} />
            </Panel>
          </div>
          {renderEntities("small-intestine")}
          <Panel title="Biopsy, sampling, and reporting checklist: small intestine">
            <Bullets items={smallChecklist} />
          </Panel>
        </section>

        <footer className="border-t border-slate-200 py-5 text-xs leading-5 text-slate-500">
          <b className="text-slate-700">Scope note:</b> Based on the supplied WHO
          digestive system tumor source text and the SC46 short course
          &quot;Getting the Upper Hand on Upper GI&quot; (lecture slides, Parts A to C),
          including the figures (each figure lists its slide source). Ancillary findings should be interpreted with
          morphology, anatomic site, clinical context, and appropriate controls. This
          page is a diagnostic aid and does not replace adequate sampling or
          multidisciplinary correlation.
        </footer>
      </div>
    </main>
  );
}
