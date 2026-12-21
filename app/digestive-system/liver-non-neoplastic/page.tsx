"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  entities,
  sections,
  glance,
  figures,
  meta,
  groups,
  type Entity,
  type PanelDef,
  type Block,
} from "./data";

const IMG_BASE = meta.imgBase;
const GROUPS = ["All", ...groups] as string[];

/* Figure numbers follow the order in which figures appear on the page. */
const panelFigIds = (p: PanelDef) =>
  p.blocks.flatMap((b) => (b.t === "figs" ? b.ids : []));
const figOrder: string[] = sections.flatMap((s) => [
  ...s.panels.flatMap(panelFigIds),
  ...entities.filter((e) => e.section === s.id).flatMap((e) => e.figs ?? []),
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
    <section
      id={id}
      className="scroll-mt-28 overflow-hidden rounded-2xl border border-teal-200 bg-white shadow-sm md:scroll-mt-24"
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

function GridTable({ head, rows, min }: { head: string[]; rows: string[][]; min?: number }) {
  return (
    <div className="overflow-x-auto">
      <table
        className="w-full text-left text-sm"
        style={{ minWidth: min ?? Math.max(520, head.length * 170) }}
      >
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

function BlockView({ b }: { b: Block }) {
  if (b.t === "bullets") return <Bullets items={b.items} />;
  if (b.t === "table") return <GridTable head={b.head} rows={b.rows} min={b.min} />;
  if (b.t === "figs") return <Figs ids={b.ids} />;
  if (b.t === "text")
    return <p className="mb-3 text-sm leading-6 text-slate-600">{b.text}</p>;
  return (
    <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
      {b.lead && <b>{b.lead} </b>}
      {b.text}
    </div>
  );
}

function PanelView({ p }: { p: PanelDef }) {
  return (
    <Panel id={p.id} title={p.title}>
      <div className="space-y-3">
        {p.blocks.map((b, i) => (
          <BlockView key={i} b={b} />
        ))}
      </div>
    </Panel>
  );
}

function PanelFlow({ panels }: { panels: PanelDef[] }) {
  const out: ReactNode[] = [];
  for (let i = 0; i < panels.length; i++) {
    const p = panels[i];
    const n = panels[i + 1];
    if (p.half && n && n.half) {
      out.push(
        <div key={p.id ?? i} className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <PanelView p={p} />
          <PanelView p={n} />
        </div>,
      );
      i++;
    } else {
      out.push(<PanelView key={p.id ?? i} p={p} />);
    }
  }
  return <>{out}</>;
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
          {count} {count === 1 ? "entity" : "entities"}
        </span>
        <a href="#top" className="shrink-0 text-xs font-semibold text-teal-800 hover:underline">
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
            {entity.supplement && entity.supplement.length > 0 && (
              <span className="rounded-md bg-indigo-50 px-2 py-1 text-[10px] font-semibold text-indigo-800">
                lecture additions
              </span>
            )}
          </div>
          <h3 className="mt-2 text-lg font-bold text-slate-950">{entity.name}</h3>
          {entity.site && <p className="mt-1 text-sm text-slate-500">{entity.site}</p>}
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
            {entity.significance.length > 0 && (
              <>
                <SubHead>Significance and reporting</SubHead>
                <Bullets items={entity.significance} />
              </>
            )}
          </div>
          <div>
            <SubHead first>Histopathology</SubHead>
            <Bullets items={entity.histology} />
            {entity.ihc.length > 0 && (
              <>
                <SubHead>{meta.ihcLabel}</SubHead>
                <Bullets items={entity.ihc} />
              </>
            )}
            {entity.genetics.length > 0 && (
              <>
                <SubHead>{meta.geneticsLabel}</SubHead>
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
                      <td className="w-1/4 py-2.5 pr-3 align-top font-semibold">{entry[0]}</td>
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

export default function LiverPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string>("All");
  const [opened, setOpened] = useState<string[]>(meta.defaultOpen);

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

  const bySection = (id: string) => filtered.filter((e) => e.section === id);
  const countOf = (id: string) => entities.filter((e) => e.section === id).length;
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

  const renderEntities = (id: string) => {
    const list = bySection(id);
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
            {meta.breadcrumb}
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 md:text-5xl">
            {meta.title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-slate-500">{meta.subtitle}</p>
          {meta.related && (
            <a
              href={meta.related.href}
              className="mt-3 inline-block rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 hover:border-teal-600"
            >
              {meta.related.label} →
            </a>
          )}
        </div>
      </header>

      <nav
        aria-label="Jump to section"
        className="sticky top-[58px] z-20 border-b border-slate-200 bg-white/95 backdrop-blur md:top-0"
      >
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-2 md:grid md:grid-cols-2 md:gap-3 md:overflow-visible md:py-3 lg:grid-cols-3">
          {sections.map((o) => (
            <a
              key={o.id}
              href={`#${o.id}`}
              className="group flex shrink-0 items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 transition hover:border-teal-700 hover:bg-teal-700 md:gap-3 md:px-4 md:py-3"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-sm font-bold text-white group-hover:bg-white group-hover:text-teal-800">
                {o.n}
              </span>
              <span className="min-w-0">
                <span className="block whitespace-nowrap text-sm font-bold text-teal-900 group-hover:text-white md:text-base">
                  {o.label}
                </span>
                <span className="hidden truncate text-xs text-teal-800/80 group-hover:text-teal-50 md:block">
                  {countOf(o.id)} {countOf(o.id) === 1 ? "entity" : "entities"} · {o.sub}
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
            {sections.map((o) => {
              const list = entities.filter((e) => e.section === o.id);
              const links = o.panels.filter((p) => p.id && p.link);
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
                          {e.chip ?? e.name}
                        </button>
                      ))}
                    </div>
                    <SubHead>Key points</SubHead>
                    <Bullets items={glance[o.id] ?? []} />
                    {links.length > 0 && (
                      <>
                        <SubHead>Tables and images below</SubHead>
                        <div className="flex flex-wrap gap-1.5">
                          {links.map((p) => (
                            <a
                              key={p.id}
                              href={`#${p.id}`}
                              className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs text-indigo-900 hover:border-indigo-500"
                            >
                              {p.link} ↓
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
                Search by diagnosis, morphology, stain, gene, or clinical clue.
              </p>
            </div>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={meta.searchPlaceholder}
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

        {sections.map((s) => (
          <section key={s.id} className="space-y-6">
            <OrganHeading id={s.id} n={s.n} title={s.label} sub={s.sub} count={countOf(s.id)} />
            <PanelFlow panels={s.panels} />
            {renderEntities(s.id)}
          </section>
        ))}

        <footer className="border-t border-slate-200 py-5 text-xs leading-5 text-slate-500">
          <b className="text-slate-700">Scope note:</b> {meta.footer}
        </footer>
      </div>
    </main>
  );
}
