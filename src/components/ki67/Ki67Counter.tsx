"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { circlePolygon, measurePolygon, pickNucleus } from "./geometry";
import type { Action, ApiResult, Cls, Nucleus, Pt, Tool } from "./types";

/** Address of the Python analysis server (set NEXT_PUBLIC_KI67_API_URL in .env.local / Vercel). */
const API_BASE = (process.env.NEXT_PUBLIC_KI67_API_URL ?? "http://localhost:8000").replace(/\/$/, "");
const MAX_BYTES = 15 * 1024 * 1024;

const PALETTES = {
  normal: { pos: "#e11d48", neg: "#16a34a", posFill: "rgba(225,29,72,.20)", negFill: "rgba(22,163,74,.12)" },
  safe: { pos: "#ea580c", neg: "#2563eb", posFill: "rgba(234,88,12,.22)", negFill: "rgba(37,99,235,.14)" },
};

const TOOLS: { id: Tool; label: string; key: string; dot?: "pos" | "neg" | "grey" }[] = [
  { id: "pos", label: "Positive", key: "1", dot: "pos" },
  { id: "neg", label: "Negative", key: "2", dot: "neg" },
  { id: "exclude", label: "Exclude", key: "3", dot: "grey" },
  { id: "auto", label: "Reset to AI", key: "4" },
  { id: "addpos", label: "+ Positive", key: "5" },
  { id: "addneg", label: "+ Negative", key: "6" },
];

/* ---------- edit history (undo / redo) ---------- */

interface EditState {
  nuclei: Nucleus[];
  past: Action[];
  future: Action[];
}
type EditMsg = { type: "load"; nuclei: Nucleus[] } | { type: "do"; a: Action } | { type: "undo" } | { type: "redo" };

function applyAction(nuclei: Nucleus[], a: Action, dir: 1 | -1): Nucleus[] {
  if (a.kind === "set") {
    return nuclei.map((n) => (n.id === a.id ? { ...n, override: dir > 0 ? a.to : a.from } : n));
  }
  return dir > 0 ? [...nuclei, a.n] : nuclei.filter((n) => n.id !== a.n.id);
}

function editReducer(s: EditState, m: EditMsg): EditState {
  switch (m.type) {
    case "load":
      return { nuclei: m.nuclei, past: [], future: [] };
    case "do":
      return { nuclei: applyAction(s.nuclei, m.a, 1), past: [...s.past, m.a], future: [] };
    case "undo": {
      const a = s.past[s.past.length - 1];
      if (!a) return s;
      return { nuclei: applyAction(s.nuclei, a, -1), past: s.past.slice(0, -1), future: [...s.future, a] };
    }
    case "redo": {
      const a = s.future[s.future.length - 1];
      if (!a) return s;
      return { nuclei: applyAction(s.nuclei, a, 1), past: [...s.past, a], future: s.future.slice(0, -1) };
    }
  }
}

/* ---------- component ---------- */

export default function Ki67Counter() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const hoverRef = useRef<{ id: number; x: number; y: number } | null>(null);
  const rafRef = useRef(0);

  const [file, setFile] = useState<File | null>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [meta, setMeta] = useState<Pick<ApiResult, "engine" | "rescued" | "deepliif_scoring"> | null>(null);
  const [edit, dispatch] = useReducer(editReducer, { nuclei: [], past: [], future: [] });
  const { nuclei } = edit;
  const [medianR, setMedianR] = useState(12);

  const [tool, setTool] = useState<Tool>("pos");
  const [thr, setThr] = useState(0.08);
  const [engine, setEngine] = useState("stardist");
  const [hasDeepliif, setHasDeepliif] = useState(false);
  const [prob, setProb] = useState(0.3);
  const [upscale, setUpscale] = useState("2");
  const [rescue, setRescue] = useState(true);
  const [minArea, setMinArea] = useState(40);
  const [mag, setMag] = useState("40");
  const [newR, setNewR] = useState(12);
  const [zoom, setZoom] = useState("fit");
  const [showExc, setShowExc] = useState(true);
  const [cbSafe, setCbSafe] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  /* Which engines does the server offer? (DeepLIIF only exists on a locally configured server.) */
  useEffect(() => {
    fetch(`${API_BASE}/api/engines`)
      .then((r) => r.json())
      .then((j) => setHasDeepliif(Boolean(j.deepliif)))
      .catch(() => undefined);
  }, []);

  /* ---------- classification ---------- */
  const autoCls = useCallback(
    (n: Nucleus): Cls => (n.manual ? (n.override as Cls) : (n.score ?? 0) >= thr ? "pos" : "neg"),
    [thr],
  );
  const clsOf = useCallback((n: Nucleus): Cls => n.override ?? autoCls(n), [autoCls]);

  const stats = useMemo(() => {
    let pos = 0, neg = 0, exc = 0, edited = 0;
    for (const n of nuclei) {
      const c = clsOf(n);
      if (c === "pos") pos++;
      else if (c === "neg") neg++;
      else exc++;
      if (n.override || n.manual) edited++;
    }
    const total = pos + neg;
    return { pos, neg, exc, edited, total, pct: total ? (pos / total) * 100 : null };
  }, [nuclei, clsOf]);

  /* ---------- drawing (reads the latest values through a ref so mouse-move redraws are cheap) ---------- */
  const live = useRef({ img, nuclei, clsOf, tool, cbSafe, showExc, newR });
  useEffect(() => {
    live.current = { img, nuclei, clsOf, tool, cbSafe, showExc, newR };
  }); // declared before the repaint effect below, so it always runs first

  const draw = useCallback(() => {
    const cv = canvasRef.current;
    const L = live.current;
    if (!cv || !L.img) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const pal = L.cbSafe ? PALETTES.safe : PALETTES.normal;
    const lw = Math.max(1.5, L.img.naturalWidth / 700);
    const trace = (n: Nucleus) => {
      ctx.beginPath();
      n.P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
    };

    ctx.drawImage(L.img, 0, 0);
    ctx.lineWidth = lw;
    for (const n of L.nuclei) {
      const c = L.clsOf(n);
      if (c === "exclude" && !L.showExc) continue;
      if (c === "exclude") {
        ctx.strokeStyle = "rgba(156,163,175,.95)";
        ctx.fillStyle = "rgba(156,163,175,.10)";
        ctx.setLineDash([lw * 1.5, lw * 1.5]);
      } else {
        ctx.strokeStyle = c === "pos" ? pal.pos : pal.neg;
        ctx.fillStyle = c === "pos" ? pal.posFill : pal.negFill;
        ctx.setLineDash(n.rescued ? [lw * 2.5, lw * 1.5] : []);
      }
      trace(n);
      ctx.fill();
      ctx.stroke();
      if (n.override && c !== "exclude") {
        // a small dot marks nuclei the user has changed or added
        ctx.setLineDash([]);
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(n.cx, n.cy, lw * 1.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.setLineDash([]);

    const h = hoverRef.current;
    if (h) {
      const n = L.nuclei.find((m) => m.id === h.id);
      if (n) {
        ctx.lineWidth = lw * 1.8;
        ctx.strokeStyle = "#facc15";
        trace(n);
        ctx.stroke();
      }
      if (L.tool === "addpos" || L.tool === "addneg") {
        ctx.lineWidth = lw;
        ctx.setLineDash([lw * 2, lw * 2]);
        ctx.strokeStyle = L.tool === "addpos" ? pal.pos : pal.neg;
        ctx.beginPath();
        ctx.arc(h.x, h.y, L.newR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }, []);

  // size the canvas when the image changes, then repaint whenever anything visible changes
  useEffect(() => {
    const cv = canvasRef.current;
    if (cv && img) {
      cv.width = img.naturalWidth;
      cv.height = img.naturalHeight;
    }
  }, [img]);
  useEffect(() => {
    draw();
  }, [draw, img, nuclei, thr, tool, cbSafe, showExc, newR]);

  const scheduleDraw = () => {
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        draw();
      });
    }
  };
  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  /* ---------- loading an image ---------- */
  const loadFile = (f: File | undefined | null) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      setStatus("Please choose an image file (JPG or PNG).");
      return;
    }
    if (f.size > MAX_BYTES) {
      setStatus("This image is larger than 15 MB. Please resize it or save it as a JPEG first.");
      return;
    }
    const url = URL.createObjectURL(f);
    const im = new Image();
    im.onload = () => {
      setFile(f);
      setImg(im);
      setMeta(null);
      dispatch({ type: "load", nuclei: [] });
      hoverRef.current = null;
      setStatus("Image loaded. Click Analyze.");
    };
    im.onerror = () => setStatus("This file could not be opened as an image.");
    im.src = url;
  };

  /* ---------- analysis ---------- */
  const analyze = async () => {
    if (!file || !img) return;
    setBusy(true);
    setStatus("Analyzing… the first request after the server has been idle can take a minute or more.");
    const fd = new FormData();
    fd.append("file", file);
    fd.append("engine", engine);
    fd.append("prob_thresh", String(prob));
    fd.append("upscale", upscale);
    fd.append("rescue", rescue ? "1" : "0");
    fd.append("min_area", String(minArea));
    fd.append("magnification", mag);
    try {
      const r = await fetch(`${API_BASE}/api/analyze`, { method: "POST", body: fd });
      if (!r.ok) {
        let msg = `The server returned an error (${r.status}).`;
        try {
          const j = await r.json();
          if (typeof j.detail === "string") msg = j.detail;
        } catch {
          /* keep the generic message */
        }
        throw new Error(msg);
      }
      const data = (await r.json()) as ApiResult;
      const sx = img.naturalWidth / data.width;
      const sy = img.naturalHeight / data.height;
      const loaded: Nucleus[] = data.nuclei.map((n, i) => {
        const P = n.poly.map(([x, y]) => [x * sx, y * sy] as Pt);
        return { id: i, score: n.score, rescued: n.rescued, manual: false, override: null, P, ...measurePolygon(P) };
      });
      const radii = loaded.map((n) => Math.sqrt(n.A / Math.PI)).sort((a, b) => a - b);
      const med = radii.length ? radii[Math.floor(radii.length / 2)] : 12;
      setMedianR(med);
      setNewR(Math.max(4, Math.min(60, Math.round(med))));
      setMeta({ engine: data.engine, rescued: data.rescued, deepliif_scoring: data.deepliif_scoring });
      dispatch({ type: "load", nuclei: loaded });
      setStatus(
        `Done (${data.engine === "deepliif" ? "DeepLIIF" : "StarDist"}${
          data.rescued ? `, rescued ${data.rescued} brown nuclei` : ""
        }). Review the result and correct it with the tools above the image.`,
      );
    } catch (err) {
      console.error(err);
      const offline = err instanceof TypeError;
      setStatus(
        offline
          ? "The analysis server could not be reached. If it has been idle it may be waking up: wait a minute and try again."
          : `Error: ${(err as Error).message}`,
      );
    } finally {
      setBusy(false);
    }
  };

  /* ---------- clicking, hovering, keyboard ---------- */
  const imgXY = (e: React.MouseEvent<HTMLCanvasElement>): [number, number] => {
    const cv = canvasRef.current!;
    const r = cv.getBoundingClientRect();
    return [((e.clientX - r.left) * cv.width) / r.width, ((e.clientY - r.top) * cv.height) / r.height];
  };

  const onMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!nuclei.length) return;
    const [x, y] = imgXY(e);
    const adding = tool === "addpos" || tool === "addneg";
    const n = adding ? null : pickNucleus(nuclei, x, y, medianR);
    hoverRef.current = { id: n ? n.id : -1, x, y };
    scheduleDraw();
  };
  const onLeave = () => {
    hoverRef.current = null;
    scheduleDraw();
  };

  const onClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!meta) return;
    const [x, y] = imgXY(e);
    if (tool === "addpos" || tool === "addneg") {
      const P = circlePolygon(x, y, newR);
      const n: Nucleus = {
        id: nuclei.length,
        score: null,
        rescued: false,
        manual: true,
        override: tool === "addpos" ? "pos" : "neg",
        P,
        ...measurePolygon(P),
      };
      dispatch({ type: "do", a: { kind: "add", n } });
      return;
    }
    const n = pickNucleus(nuclei, x, y, medianR);
    if (!n) return;
    const to: Cls | null = tool === "auto" ? null : (tool as Cls);
    if (n.manual && to === null) return; // hand-added nuclei have no AI call to go back to
    if (n.override === to) return;
    dispatch({ type: "do", a: { kind: "set", id: n.id, from: n.override, to } });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLInputElement | null;
      const typing = el && /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && !["checkbox", "range"].includes(el.type);
      if (typing) return;
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === "z") {
        e.preventDefault();
        dispatch({ type: e.shiftKey ? "redo" : "undo" });
      } else if (mod && e.key.toLowerCase() === "y") {
        e.preventDefault();
        dispatch({ type: "redo" });
      } else if (!mod) {
        const t = TOOLS.find((x) => x.key === e.key);
        if (t) setTool(t.id);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  /* ---------- export ---------- */
  const download = (blob: Blob, name: string) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const exportPng = () => {
    hoverRef.current = null;
    draw();
    canvasRef.current?.toBlob((b) => b && download(b, "ki67_annotated.png"));
  };
  const exportCsv = () => {
    const rows = [["id", "x", "y", "area_px", "ai_score", "ai_call", "final_call", "edited", "source"]];
    nuclei.forEach((n, i) =>
      rows.push([
        String(i + 1),
        n.cx.toFixed(1),
        n.cy.toFixed(1),
        String(Math.round(n.A)),
        n.manual ? "" : String(n.score),
        n.manual ? "" : autoCls(n),
        clsOf(n),
        n.override || n.manual ? "yes" : "no",
        n.manual ? "manual" : n.rescued ? "rescue" : (meta?.engine ?? ""),
      ]),
    );
    download(new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" }), "ki67_nuclei.csv");
  };

  /* ---------- view ---------- */
  const pal = cbSafe ? PALETTES.safe : PALETTES.normal;
  const dot = (kind?: "pos" | "neg" | "grey") =>
    kind ? (
      <span
        className="inline-block h-2.5 w-2.5 rounded-full"
        style={{ background: kind === "pos" ? pal.pos : kind === "neg" ? pal.neg : "#9ca3af" }}
      />
    ) : null;
  const analyzed = Boolean(meta);
  const isDeepliif = meta?.engine === "deepliif";
  const dlScore = meta?.deepliif_scoring?.percent_pos;

  const canvasStyle: React.CSSProperties =
    zoom === "fit"
      ? { maxWidth: "100%", height: "auto" }
      : { maxWidth: "none", width: img ? img.naturalWidth * Number(zoom) : undefined, height: "auto" };

  const label = "mt-4 block text-xs font-medium text-[#526780]";
  const select =
    "mt-1 w-full rounded-lg border border-[#B9C9DB] bg-white px-2 py-1.5 text-sm text-[#172B4D]";
  const check = "mt-3 flex cursor-pointer items-center gap-2 text-sm text-[#344B68]";

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
      {/* ----- image + tools ----- */}
      <section className="rounded-2xl border border-[#B9C9DB] bg-white p-4 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center gap-1.5">
          {TOOLS.map((t, i) => (
            <span key={t.id} className="contents">
              {i === 4 && <span className="mx-1 hidden h-6 w-px bg-[#D5DEE9] sm:block" />}
              <button
                type="button"
                disabled={!analyzed}
                aria-pressed={tool === t.id}
                onClick={() => setTool(t.id)}
                className={
                  "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-sm transition disabled:opacity-50 " +
                  (tool === t.id
                    ? "border-[#172B4D] bg-white text-[#172B4D] ring-2 ring-[#172B4D]/30"
                    : "border-[#D5DEE9] bg-[#F0F4F9] text-[#344B68] hover:bg-[#E9EEF5]")
                }
              >
                {dot(t.dot)}
                {t.label}
                <kbd className="font-mono text-[11px] opacity-60">{t.key}</kbd>
              </button>
            </span>
          ))}
          <span className="mx-1 hidden h-6 w-px bg-[#D5DEE9] sm:block" />
          <button
            type="button"
            disabled={!edit.past.length}
            onClick={() => dispatch({ type: "undo" })}
            title="Ctrl+Z"
            className="rounded-lg border border-[#D5DEE9] bg-[#F0F4F9] px-2.5 py-1.5 text-sm text-[#344B68] hover:bg-[#E9EEF5] disabled:opacity-40"
          >
            Undo
          </button>
          <button
            type="button"
            disabled={!edit.future.length}
            onClick={() => dispatch({ type: "redo" })}
            title="Ctrl+Y"
            className="rounded-lg border border-[#D5DEE9] bg-[#F0F4F9] px-2.5 py-1.5 text-sm text-[#344B68] hover:bg-[#E9EEF5] disabled:opacity-40"
          >
            Redo
          </button>
          <label className="ml-auto flex items-center gap-2 text-sm text-[#526780]">
            Zoom
            <select
              value={zoom}
              onChange={(e) => setZoom(e.target.value)}
              className="rounded-lg border border-[#B9C9DB] bg-white px-2 py-1 text-sm text-[#172B4D]"
            >
              <option value="fit">Fit</option>
              <option value="1">100%</option>
              <option value="2">200%</option>
              <option value="3">300%</option>
            </select>
          </label>
        </div>

        <div
          className="relative max-h-[78vh] min-h-[300px] overflow-auto rounded-lg bg-[#F0F4F9]"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            loadFile(e.dataTransfer.files[0]);
          }}
        >
          {!img && (
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="flex min-h-[300px] w-full flex-col items-center justify-center gap-1 px-4 text-center text-[#526780]"
            >
              <span className="text-base font-semibold text-[#172B4D]">Choose an image, or drop it here</span>
              <span className="text-sm">JPG or PNG, up to 15 MB. A 20× or 40× field works best.</span>
            </button>
          )}
          <canvas
            ref={canvasRef}
            role="img"
            aria-label="Ki-67 image with nuclei outlined: positive nuclei in one color, negative nuclei in another"
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            onClick={onClick}
            className={"mx-auto block flex-none " + (img ? "" : "hidden")}
            style={{ ...canvasStyle, cursor: analyzed ? "crosshair" : "default" }}
          />
        </div>
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            loadFile(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
        <p className="mt-3 text-xs leading-5 text-[#647A95]">
          After analysis, pick a tool and click a nucleus to mark it positive, negative or excluded (for example
          stromal, endothelial or inflammatory cells). “+ Positive” and “+ Negative” add a nucleus the AI missed.
          Dashed outlines were added by the brown-nuclei rescue step; a white dot marks nuclei you changed.
        </p>
      </section>

      {/* ----- results + settings ----- */}
      <section aria-label="Results and settings" className="rounded-2xl border border-[#B9C9DB] bg-white p-4 shadow-sm">
        <div className="text-5xl font-bold tracking-tight text-[#172B4D]" aria-live="polite">
          {stats.pct === null ? "–" : `${stats.pct.toFixed(1)}%`}
        </div>
        <div className="text-xs text-[#526780]">Ki-67 labeling index</div>
        <dl className="mt-3 space-y-1.5 text-sm text-[#243B5A]">
          <div className="flex justify-between">
            <dt className="flex items-center gap-2">{dot("pos")}Positive nuclei</dt>
            <dd className="font-semibold">{stats.pos}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="flex items-center gap-2">{dot("neg")}Negative nuclei</dt>
            <dd className="font-semibold">{stats.neg}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Counted</dt>
            <dd className="font-semibold">{stats.total}</dd>
          </div>
          <div className="flex justify-between text-xs text-[#647A95]">
            <dt>Excluded</dt>
            <dd>{stats.exc}</dd>
          </div>
          <div className="flex justify-between text-xs text-[#647A95]">
            <dt>Manually edited</dt>
            <dd>{stats.edited}</dd>
          </div>
        </dl>
        {dlScore !== undefined && (
          <p className="mt-2 text-xs text-[#647A95]">DeepLIIF&apos;s own score: {String(dlScore)}% positive.</p>
        )}

        <hr className="my-4 border-[#E3E8EF]" />

        <label className={label + " !mt-0"}>
          Positivity threshold (brown pixel fraction in nucleus): {thr.toFixed(2)}
          <input
            type="range" min={0.01} max={0.5} step={0.01} value={thr} disabled={isDeepliif}
            onChange={(e) => setThr(Number(e.target.value))}
            className="mt-1 w-full"
          />
        </label>
        <p className="mt-1 text-xs text-[#647A95]">
          {isDeepliif
            ? "Not used with DeepLIIF: the model labels each nucleus itself."
            : "Re-labels the AI’s calls instantly. Your manual edits are kept."}
        </p>
        <label className={check}>
          <input type="checkbox" checked={showExc} onChange={(e) => setShowExc(e.target.checked)} /> Show excluded nuclei
        </label>
        <label className={check}>
          <input type="checkbox" checked={cbSafe} onChange={(e) => setCbSafe(e.target.checked)} /> Color-blind friendly colors
        </label>

        {tool === "addpos" || tool === "addneg" ? (
          <label className={label}>
            New nucleus radius (px): {newR}
            <input
              type="range" min={4} max={60} step={1} value={newR}
              onChange={(e) => setNewR(Number(e.target.value))}
              className="mt-1 w-full"
            />
          </label>
        ) : null}

        <hr className="my-4 border-[#E3E8EF]" />

        {hasDeepliif && (
          <label className={label + " !mt-0"}>
            Segmentation engine
            <select value={engine} onChange={(e) => setEngine(e.target.value)} className={select}>
              <option value="stardist">StarDist (recommended)</option>
              <option value="deepliif">DeepLIIF (Ki-67 specific)</option>
            </select>
          </label>
        )}

        {engine === "deepliif" ? (
          <label className={label}>
            Scan magnification
            <select value={mag} onChange={(e) => setMag(e.target.value)} className={select}>
              <option value="40">40×</option>
              <option value="20">20×</option>
              <option value="10">10×</option>
            </select>
          </label>
        ) : (
          <>
            <label className={label + (hasDeepliif ? "" : " !mt-0")}>
              Detection sensitivity (lower finds more): {prob.toFixed(2)}
              <input
                type="range" min={0.1} max={0.9} step={0.05} value={prob}
                onChange={(e) => setProb(Number(e.target.value))}
                className="mt-1 w-full"
              />
            </label>
            <label className={label}>
              Upscale before detection (slower, helps small or thin nuclei)
              <select value={upscale} onChange={(e) => setUpscale(e.target.value)} className={select}>
                <option value="1">1× (fastest)</option>
                <option value="1.5">1.5×</option>
                <option value="2">2× (recommended)</option>
                <option value="3">3× (slowest)</option>
              </select>
            </label>
            <label className={check}>
              <input type="checkbox" checked={rescue} onChange={(e) => setRescue(e.target.checked)} /> Rescue dark brown
              nuclei the model missed
            </label>
          </>
        )}

        <label className={label}>
          Minimum nucleus area (pixels): {minArea}
          <input
            type="range" min={10} max={200} step={5} value={minArea}
            onChange={(e) => setMinArea(Number(e.target.value))}
            className="mt-1 w-full"
          />
        </label>

        <button
          type="button"
          onClick={analyze}
          disabled={!file || busy}
          className="mt-5 w-full rounded-lg bg-[#172B4D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#243B5A] disabled:opacity-50"
        >
          {busy ? "Analyzing…" : "Analyze"}
        </button>
        <button
          type="button"
          onClick={() => fileInput.current?.click()}
          className="mt-2 w-full rounded-lg border border-[#B9C9DB] px-4 py-2 text-sm font-medium text-[#172B4D] hover:bg-[#F0F4F9]"
        >
          {img ? "Choose a different image" : "Choose an image"}
        </button>
        <button
          type="button"
          onClick={exportPng}
          disabled={!analyzed}
          className="mt-2 w-full rounded-lg border border-[#B9C9DB] px-4 py-2 text-sm font-medium text-[#172B4D] hover:bg-[#F0F4F9] disabled:opacity-50"
        >
          Download annotated image
        </button>
        <button
          type="button"
          onClick={exportCsv}
          disabled={!analyzed}
          className="mt-2 w-full rounded-lg border border-[#B9C9DB] px-4 py-2 text-sm font-medium text-[#172B4D] hover:bg-[#F0F4F9] disabled:opacity-50"
        >
          Export nuclei (CSV)
        </button>
        <p role="status" aria-live="polite" className="mt-3 min-h-[1.25rem] text-xs leading-5 text-[#526780]">
          {status}
        </p>
      </section>
    </div>
  );
}
