"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent } from "react";

type ToolId = "her2-ish" | "ki67" | "mitosis";
type LocalCaseFile = {
  id: string;
  file: File;
  url: string;
  kind: "image" | "pdf";
};

const toolMeta: Record<
  ToolId,
  { name: string; subtitle: string; note: string }
> = {
  "her2-ish": {
    name: "HER2 ISH",
    subtitle: "Manual signal-count worksheet",
    note: "Enter reviewed aggregate counts. This worksheet does not detect or count signals from the image.",
  },
  ki67: {
    name: "Ki-67",
    subtitle: "Manual labeling-index worksheet",
    note: "Count tumor nuclei only according to your laboratory protocol. This worksheet does not classify nuclei in the image.",
  },
  mitosis: {
    name: "Mitosis Count",
    subtitle: "Manual mitotic-count worksheet",
    note: "Enter the reviewed mitotic count and measured area. This worksheet does not identify mitoses automatically.",
  },
};

function numberOrZero(value: string) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function Field({
  label,
  value,
  onChange,
  min = 0,
  step = 1,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min?: number;
  step?: number;
  suffix?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-[#526780]">
        {label}
      </span>
      <span className="flex items-center gap-2">
        <input
          type="number"
          min={min}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#243B5A] outline-none focus:border-[#819BB8] focus:ring-2 focus:ring-[#DCE6F1]"
        />
        {suffix && (
          <span className="whitespace-nowrap text-xs text-slate-500">
            {suffix}
          </span>
        )}
      </span>
    </label>
  );
}

function QuantitativeTool({ toolId }: { toolId: ToolId }) {
  const [her2Red, setHer2Red] = useState("0");
  const [cepBlue, setCepBlue] = useState("0");
  const [cells, setCells] = useState("20");
  const [kiPositive, setKiPositive] = useState("0");
  const [kiTotal, setKiTotal] = useState("100");
  const [mitoses, setMitoses] = useState("0");
  const [area, setArea] = useState("1");

  const her2Ratio = useMemo(() => {
    const blue = numberOrZero(cepBlue);
    return blue > 0 ? numberOrZero(her2Red) / blue : null;
  }, [her2Red, cepBlue]);
  const kiPercent = useMemo(() => {
    const total = numberOrZero(kiTotal);
    return total > 0 ? (numberOrZero(kiPositive) / total) * 100 : null;
  }, [kiPositive, kiTotal]);
  const mitosesPerArea = useMemo(() => {
    const a = numberOrZero(area);
    return a > 0 ? numberOrZero(mitoses) / a : null;
  }, [mitoses, area]);

  return (
    <div className="mt-4 rounded-xl border border-slate-200 bg-[#FBFCFE] p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-[#243B5A]">
            {toolMeta[toolId].subtitle}
          </h4>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500">
            {toolMeta[toolId].note}
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
          Local calculator
        </span>
      </div>

      {toolId === "her2-ish" && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field
            label="HER2 signals (red), total"
            value={her2Red}
            onChange={setHer2Red}
          />
          <Field
            label="CEP17 signals (blue), total"
            value={cepBlue}
            onChange={setCepBlue}
          />
          <Field label="Nuclei reviewed" value={cells} onChange={setCells} />
          <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
            <p className="text-xs font-semibold text-slate-500">
              HER2 / CEP17 ratio
            </p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-[#172B4D]">
              {her2Ratio === null ? "—" : her2Ratio.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {numberOrZero(cells)} nuclei entered
            </p>
          </div>
        </div>
      )}

      {toolId === "ki67" && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field
            label="Positive tumor nuclei"
            value={kiPositive}
            onChange={setKiPositive}
          />
          <Field
            label="Total tumor nuclei counted"
            value={kiTotal}
            onChange={setKiTotal}
          />
          <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
            <p className="text-xs font-semibold text-slate-500">
              Ki-67 labeling index
            </p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-[#172B4D]">
              {kiPercent === null ? "—" : `${kiPercent.toFixed(1)}%`}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {Math.max(0, numberOrZero(kiTotal) - numberOrZero(kiPositive))}{" "}
              negative nuclei (calculated)
            </p>
          </div>
        </div>
      )}

      {toolId === "mitosis" && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field
            label="Mitoses reviewed"
            value={mitoses}
            onChange={setMitoses}
          />
          <Field
            label="Area reviewed"
            value={area}
            onChange={setArea}
            step={0.01}
            suffix="mm²"
          />
          <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
            <p className="text-xs font-semibold text-slate-500">
              Mitoses per mm²
            </p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-[#172B4D]">
              {mitosesPerArea === null ? "—" : mitosesPerArea.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Based on entered count and area
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AIAssistantPage() {
  const [caseContext, setCaseContext] = useState("");
  const [caseFiles, setCaseFiles] = useState<LocalCaseFile[]>([]);
  const [activePdfId, setActivePdfId] = useState<string | null>(null);
  const [activeImageId, setActiveImageId] = useState<string | null>(null);
  const [imageZoom, setImageZoom] = useState(1);
  const [activeTool, setActiveTool] = useState<ToolId | null>(null);
  const [draftStatus, setDraftStatus] = useState("Local workspace ready");
  const objectUrls = useRef<string[]>([]);
  const [extractedPdfText, setExtractedPdfText] = useState("");
  const [redactedPdfText, setRedactedPdfText] = useState("");
  const [phiReview, setPhiReview] = useState("PDF text has not been extracted.");
  const [microscopicDescription, setMicroscopicDescription] = useState("");
  const [diagnosisSuggestion, setDiagnosisSuggestion] = useState("");
  const [draftBusy, setDraftBusy] = useState(false);
  const [privacyApproved, setPrivacyApproved] = useState(false);

  function redactPhiText(input: string) {
    let text = input;
    // Label-based PHI masking. This is a safety aid, not a guaranteed de-identification system.
    const patterns: RegExp[] = [
      /((?:patient\s*name|name\s*of\s*patient|患者姓名)\s*[:#\-]?\s*)([^\r\n]+)/gi,
      /((?:date\s*of\s*birth|dob|出生日期)\s*[:#\-]?\s*)([^\r\n]+)/gi,
      /((?:medical\s*record(?:\s*number)?|mrn|患者病历号)\s*[:#\-]?\s*)([^\r\n]+)/gi,
      /((?:accession(?:\s*(?:number|no\.?))?|case\s*(?:number|no\.?)|病理号)\s*[:#\-]?\s*)([A-Z0-9][A-Z0-9\-./ ]{2,})/gi,
      /\b\d{1,2}[/-]\d{1,2}[/-](?:19|20)\d{2}\b/g,
    ];
    text = text.replace(patterns[0], "$1[REDACTED]");
    text = text.replace(patterns[1], "$1[REDACTED]");
    text = text.replace(patterns[2], "$1[REDACTED]");
    text = text.replace(patterns[3], "$1[REDACTED]");
    text = text.replace(patterns[4], "[POSSIBLE DATE REDACTED]");
    return text;
  }

  async function extractPdfLocally(item: LocalCaseFile) {
    setPhiReview(`Extracting text locally from ${item.file.name}…`);
    setDraftStatus("Extracting PDF text in browser memory…");
    try {
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
      const bytes = await item.file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: bytes }).promise;
      const pages: string[] = [];
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();
        const pageText = content.items
          .map((entry: any) => ("str" in entry ? entry.str : ""))
          .filter(Boolean)
          .join(" ");
        pages.push(`--- Page ${pageNumber} ---\n${pageText}`);
      }
      const raw = pages.join("\n\n").trim();
      setPrivacyApproved(false);
      setExtractedPdfText(raw);
      const masked = redactPhiText(raw);
      setRedactedPdfText(masked);
      if (!raw || raw.replace(/--- Page \d+ ---/g, "").trim().length < 30) {
        setPhiReview("No meaningful selectable text found. This may be a scanned PDF; OCR is not implemented. Do not send this PDF to AI until it has been reviewed and safely de-identified.");
        setDraftStatus("PDF text extraction found little/no text; scanned PDF requires OCR and manual review.");
      } else {
        setPhiReview("Local extraction complete. Automatic label-based masking was applied. Carefully review the entire text for remaining identifiers before enabling AI submission.");
        setDraftStatus(`Extracted ${pdf.numPages} page(s) locally; review redacted text before AI.`);
      }
    } catch (error) {
      console.error("Local PDF extraction failed", error);
      setPhiReview("PDF extraction failed. No file was uploaded. Please check the PDF or try another file.");
      setDraftStatus("PDF extraction failed");
    }
  }

  async function generateDraft(mode: "description" | "diagnosis") {
    const safeNotes = redactPhiText(caseContext);
    if (!privacyApproved) {
      setDraftStatus("Review the notes and extracted text, then confirm privacy review before sending.");
      return;
    }
    if (!caseContext.trim() && !redactedPdfText.trim() && !microscopicDescription.trim()) {
      setDraftStatus("Add case notes or extract reviewed PDF text first.");
      return;
    }
    if (mode === "diagnosis" && !microscopicDescription.trim()) {
      setDraftStatus("Generate and review the Microscopic Description before requesting a Diagnosis Suggestion.");
      return;
    }
    if (redactedPdfText.trim() && extractedPdfText.trim().length < 30) {
      setDraftStatus("PDF text is not sufficiently extractable. Scanned PDFs are not OCR-processed.");
      return;
    }
    setDraftBusy(true);
    setDraftStatus(mode === "description"
      ? "Sending reviewed text to AI to draft Microscopic Description…"
      : "Sending reviewed text and approved Microscopic Description for diagnosis suggestion…");
    try {
      const response = await fetch("/api/ai-assistant/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          caseNotes: safeNotes,
          reportText: redactedPdfText,
          microscopicDescription: mode === "diagnosis" ? microscopicDescription : "",
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Draft generation failed");
      if (mode === "description") {
        setMicroscopicDescription(result.draft || "");
        setDiagnosisSuggestion("");
        setDraftStatus("Microscopic Description generated. Edit and review it before requesting a diagnosis suggestion.");
      } else {
        setDiagnosisSuggestion(result.draft || "");
        setDraftStatus("Diagnosis Suggestion generated. Pathologist review required; this is not a final diagnosis.");
      }
    } catch (error) {
      setDraftStatus(error instanceof Error ? error.message : "Draft generation failed");
    } finally {
      setDraftBusy(false);
    }
  }

  useEffect(() => {
    return () => objectUrls.current.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  function handleFileSelection(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    const isPdf = (file: File) =>
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");
    const isImage = (file: File) =>
      file.type.startsWith("image/") ||
      /\.(jpe?g|png|webp|tif|tiff)$/i.test(file.name);
    const valid = selected.filter((file) => isPdf(file) || isImage(file));
    const rejected = selected.length - valid.length;
    const next: LocalCaseFile[] = valid.map((file) => {
      const url = URL.createObjectURL(file);
      objectUrls.current.push(url);
      return {
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2)}`,
        file,
        url,
        kind: isPdf(file) ? "pdf" : "image",
      };
    });
    setCaseFiles((current) => [...current, ...next]);
    const firstPdf = next.find((item) => item.kind === "pdf");
    if (firstPdf) setActivePdfId(firstPdf.id);
    setDraftStatus(
      rejected
        ? `${next.length} file(s) added · ${rejected} unsupported file(s) skipped`
        : `${next.length} file(s) added locally`,
    );
    event.target.value = "";
  }

  function removeCaseFile(id: string) {
    const removed = caseFiles.find((item) => item.id === id);
    if (removed) {
      URL.revokeObjectURL(removed.url);
      objectUrls.current = objectUrls.current.filter(
        (url) => url !== removed.url,
      );
    }
    setCaseFiles((current) => current.filter((item) => item.id !== id));
    if (activeImageId === id) setActiveImageId(null);
    if (activePdfId === id) {
      setActivePdfId(
        caseFiles.find((item) => item.kind === "pdf" && item.id !== id)?.id ??
          null,
      );
    }
  }

  function clearWorkspace() {
    objectUrls.current.forEach((url) => URL.revokeObjectURL(url));
    objectUrls.current = [];
    setCaseFiles([]);
    setActivePdfId(null);
    setActiveImageId(null);
    setImageZoom(1);
    setCaseContext("");
    setActiveTool(null);
    setExtractedPdfText("");
    setRedactedPdfText("");
    setPhiReview("PDF text has not been extracted.");
    setMicroscopicDescription("");
    setDiagnosisSuggestion("");
    setPrivacyApproved(false);
    setDraftStatus("Workspace cleared");
  }

  function prepareLocalDraft() {
    const hasContent = caseContext.trim().length > 0 || caseFiles.length > 0;
    setDraftStatus(
      hasContent
        ? "Local draft prepared · no content sent"
        : "Add case context or a case file first",
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F9FC] text-[#243B5A]">
      <section className="bg-[#E9EEF5] px-5 py-8 md:px-8 md:py-10">
        <div className="mx-auto max-w-7xl">
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#425873]">
            PathologyGPS AI · Prototype
          </p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-[#172B4D] md:text-4xl">
                Diagnosis Assistant
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-[#526780]">
                A local-first workspace for case context, multiple images, PDFs,
                and pathologist-controlled diagnostic support.
              </p>
            </div>
            <button
              type="button"
              onClick={clearWorkspace}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#526780] hover:bg-slate-50"
            >
              Clear workspace
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-7 px-5 py-7 md:px-8 md:py-9">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#647A95]">
                01 · Case workspace
              </p>
              <h2 className="mt-2 text-xl font-bold text-[#172B4D]">
                Case context and case files
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-[#5A6F87]">
                Use free-form clinical history, specimen information,
                morphology, IHC, molecular findings, or a diagnostic question.
                Missing information is allowed.
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
              Files stay local · reviewed text sent only on request
            </span>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
            <div>
              <label
                htmlFor="case-context"
                className="block text-sm font-semibold text-[#344B68]"
              >
                Case notes
              </label>
              <textarea
                id="case-context"
                rows={9}
                value={caseContext}
                onChange={(e) => setCaseContext(e.target.value)}
                placeholder="Example: Breast core biopsy, 2 o'clock, 1.5 cm mass. Histology shows... IHC: ER..., PR..., HER2... Question: ..."
                className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-[#FBFCFE] px-4 py-3 text-sm leading-6 text-[#243B5A] outline-none transition placeholder:text-slate-400 focus:border-[#819BB8] focus:ring-2 focus:ring-[#DCE6F1]"
              />
              <p className="mt-2 text-xs text-slate-500">
                Case notes stay in page memory until you explicitly request AI generation. Only reviewed text is sent; selected images are not sent.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="case-files"
                  className="text-sm font-semibold text-[#344B68]"
                >
                  Select local images and PDFs
                </label>
                <span className="text-xs text-slate-500">
                  {caseFiles.length} file(s)
                </span>
              </div>
              <label
                htmlFor="case-files"
                className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-[#FBFCFE] px-4 py-8 text-center transition hover:border-[#819BB8] hover:bg-[#F4F7FB]"
              >
                <span className="text-sm font-semibold text-[#526780]">
                  Choose multiple images or PDFs
                </span>
                <span className="mt-1 text-xs leading-5 text-slate-500">
                  JPEG, PNG, WebP, TIFF, PDF · local browser memory only
                </span>
              </label>
              <input
                id="case-files"
                type="file"
                accept="image/*,.pdf,application/pdf"
                multiple
                onChange={handleFileSelection}
                className="sr-only"
              />
              {caseFiles.length > 0 && (
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {caseFiles.map((item) => (
                    <div
                      key={item.id}
                      className="overflow-hidden rounded-lg border border-slate-200 bg-white"
                    >
                      {item.kind === "pdf" ? (
                        <div className="flex h-28 flex-col items-center justify-center bg-rose-50 px-2 text-center">
                          <span className="text-lg font-bold text-rose-700">
                            PDF
                          </span>
                          <span className="mt-1 text-[10px] text-rose-600">
                            Document · {(item.file.size / 1024).toFixed(0)} KB
                          </span>
                        </div>
                      ) : item.file.type === "image/tiff" ||
                        /\.tiff?$/i.test(item.file.name) ? (
                        <div className="flex h-28 items-center justify-center bg-slate-50 px-2 text-center text-xs text-slate-500">
                          TIFF selected
                          <br />
                          Preview depends on browser support
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveImageId(item.id);
                            setImageZoom(1);
                          }}
                          className="block w-full cursor-zoom-in"
                          aria-label={`Open image viewer for ${item.file.name}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.url}
                            alt={`Local preview: ${item.file.name}`}
                            className="h-28 w-full bg-slate-50 object-contain"
                          />
                        </button>
                      )}
                      <div className="p-2">
                        <p
                          className="truncate text-[11px] font-medium text-slate-600"
                          title={item.file.name}
                        >
                          {item.file.name}
                        </p>
                        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                          {item.kind === "pdf" && (
                            <button
                              type="button"
                              onClick={() => void extractPdfLocally(item)}
                              className="text-xs font-semibold text-emerald-700 hover:underline"
                            >
                              Extract text locally
                            </button>
                          )}
                          {item.kind === "pdf" && (
                            <button
                              type="button"
                              onClick={() => setActivePdfId(item.id)}
                              className="text-xs font-semibold text-[#315A88] hover:underline"
                            >
                              Preview PDF
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => removeCaseFile(item.id)}
                            className="text-xs font-semibold text-rose-600 hover:text-rose-700"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {caseFiles.some((item) => item.kind === "pdf") && activePdfId && (
                <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-3 py-2">
                    <p className="text-xs font-semibold text-[#344B68]">
                      PDF preview ·{" "}
                      {
                        caseFiles.find((item) => item.id === activePdfId)?.file
                          .name
                      }
                    </p>
                    <button
                      type="button"
                      onClick={() => setActivePdfId(null)}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                    >
                      Close preview
                    </button>
                  </div>
                  <iframe
                    title="Local PDF preview"
                    src={caseFiles.find((item) => item.id === activePdfId)?.url}
                    className="h-[560px] w-full bg-slate-100"
                  />
                  <p className="px-3 py-2 text-[11px] leading-5 text-slate-500">
                    Rendered by your browser’s built-in PDF viewer. The PDF is
                    not uploaded. Text extraction and AI flow-cytometry
                    interpretation are not connected yet.
                  </p>
                </div>
              )}
            </div>
          </div>

          {activeImageId &&
            (() => {
              const images = caseFiles.filter(
                (item) =>
                  item.kind === "image" &&
                  !/\\.tiff?$/i.test(item.file.name) &&
                  !item.file.type.includes("tiff"),
              );
              const currentIndex = images.findIndex(
                (item) => item.id === activeImageId,
              );
              const current = images[currentIndex];
              if (!current) return null;
              const goTo = (index: number) => {
                const target = images[index];
                if (target) {
                  setActiveImageId(target.id);
                  setImageZoom(1);
                }
              };
              return (
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Local image viewer"
                  className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 p-4 text-white md:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {current.file.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-300">
                        Local image viewer · {currentIndex + 1} of{" "}
                        {images.length}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 text-xs text-slate-200">
                        Zoom
                        <input
                          aria-label="Image zoom"
                          type="range"
                          min="0.5"
                          max="4"
                          step="0.1"
                          value={imageZoom}
                          onChange={(e) => setImageZoom(Number(e.target.value))}
                        />
                        <span className="w-10 tabular-nums">
                          {Math.round(imageZoom * 100)}%
                        </span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setActiveImageId(null)}
                        className="rounded-lg border border-white/25 px-3 py-2 text-sm hover:bg-white/10"
                      >
                        Close ✕
                      </button>
                    </div>
                  </div>
                  <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto py-4">
                    <img
                      src={current.url}
                      alt={`Expanded local preview: ${current.file.name}`}
                      style={{
                        transform: `scale(${imageZoom})`,
                        transformOrigin: "center center",
                      }}
                      className="max-h-full max-w-full object-contain transition-transform"
                    />
                  </div>
                  <div className="flex items-center justify-center gap-4 border-t border-white/15 pt-3">
                    <button
                      type="button"
                      disabled={currentIndex <= 0}
                      onClick={() => goTo(currentIndex - 1)}
                      className="rounded-lg border border-white/25 px-4 py-2 text-sm disabled:opacity-30"
                    >
                      ← Previous image
                    </button>
                    <button
                      type="button"
                      disabled={currentIndex >= images.length - 1}
                      onClick={() => goTo(currentIndex + 1)}
                      className="rounded-lg border border-white/25 px-4 py-2 text-sm disabled:opacity-30"
                    >
                      Next image →
                    </button>
                  </div>
                </div>
              );
            })()}

          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <h3 className="text-sm font-bold text-amber-900">
              Privacy status — prototype
            </h3>
            <p className="mt-1 text-xs leading-5 text-amber-800">
              Selected images, PDFs, and notes remain in this page’s browser
              memory and are not uploaded by this prototype. No automatic PHI
              detection or redaction is implemented yet. Do not select or enter
              PHI. If you clear the workspace or close/refresh this page, the
              current case content is discarded.
            </p>
          </div>


          <section className="mt-5 rounded-xl border border-slate-200 bg-[#FBFCFE] p-4">
            <h3 className="text-sm font-bold text-[#344B68]">Local PDF text extraction & PHI review</h3>
            <p className="mt-1 text-xs leading-5 text-slate-600">{phiReview}</p>
            {extractedPdfText && (
              <>
                <label className="mt-3 block text-xs font-semibold text-[#344B68]" htmlFor="redacted-pdf-text">
                  Review/edit masked report text before AI submission
                </label>
                <textarea
                  id="redacted-pdf-text"
                  rows={10}
                  value={redactedPdfText}
                  onChange={(e) => { setPrivacyApproved(false); setRedactedPdfText(e.target.value); }}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs leading-5 text-slate-700"
                />
                <p className="mt-2 text-[11px] text-amber-800">
                  Automated masking is not guaranteed to remove every identifier. Inspect all pages and remove any remaining PHI manually. Scanned image text is not detected by this extraction.
                </p>
              </>
            )}
            <label className="mt-3 flex items-start gap-2 text-xs leading-5 text-slate-700">
              <input
                type="checkbox"
                checked={privacyApproved}
                onChange={(e) => setPrivacyApproved(e.target.checked)}
                className="mt-1"
              />
              I reviewed the case notes and any extracted text, removed patient identifiers to the best of my ability, and approve sending this text to the configured AI provider. This is not a guarantee of de-identification.
            </label>
          </section>
          <section className="mt-5 rounded-xl border border-indigo-200 bg-indigo-50/40 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#243B5A]">Step 1 · Microscopic Description</h3>
                <p className="mt-1 text-xs text-slate-600">Draft from text observations only. AI has not viewed the selected images.</p>
              </div>
              <button
                type="button"
                onClick={() => void generateDraft("description")}
                disabled={draftBusy || !privacyApproved}
                className="rounded-lg bg-[#1D3155] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                {draftBusy ? "Generating…" : "Generate Microscopic Description"}
              </button>
            </div>
            <textarea
              aria-label="Editable Microscopic Description"
              rows={8}
              value={microscopicDescription}
              onChange={(e) => { setMicroscopicDescription(e.target.value); setDiagnosisSuggestion(""); }}
              placeholder="AI-generated microscopic description will appear here. Review and edit before proceeding."
              className="mt-3 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm leading-6 text-slate-700"
            />
          </section>

          <section className="mt-4 rounded-xl border border-blue-200 bg-blue-50/40 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#243B5A]">Step 2 · Diagnosis Suggestion</h3>
                <p className="mt-1 text-xs text-slate-600">Available after Microscopic Description is present. Review the suggested diagnosis and differential; do not treat as final.</p>
              </div>
              <button
                type="button"
                onClick={() => void generateDraft("diagnosis")}
                disabled={draftBusy || !privacyApproved || !microscopicDescription.trim()}
                className="rounded-lg border border-[#1D3155] bg-white px-4 py-2.5 text-sm font-semibold text-[#1D3155] disabled:opacity-50"
              >
                {draftBusy ? "Generating…" : "Generate Diagnosis Suggestion"}
              </button>
            </div>
            <textarea
              aria-label="Editable Diagnosis Suggestion"
              rows={10}
              value={diagnosisSuggestion}
              onChange={(e) => setDiagnosisSuggestion(e.target.value)}
              placeholder="Diagnosis suggestion, differential diagnosis, supporting features, caveats, and missing information will appear here."
              className="mt-3 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm leading-6 text-slate-700"
            />
            <p className="mt-2 text-xs text-slate-500">Final Diagnosis / Comment remains a separate future step and should be generated only after the pathologist confirms the diagnosis.</p>
          </section>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span role="status" className="text-xs font-medium text-[#647A95]">{draftStatus}</span>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#647A95]">
            02 · Diagnosis support
          </p>
          <h2 className="mt-2 text-xl font-bold text-[#172B4D]">
            Diagnostic review panel
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#5A6F87]">
            The active workflow is sequential: Microscopic Description first, then a Diagnosis Suggestion after pathologist review. Image interpretation is not connected; the model uses only submitted text.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Morphologic analysis",
              "Suggested diagnosis",
              "Differential diagnosis",
              "Supporting / opposing features",
            ].map((label) => (
              <div key={label} className="rounded-lg bg-[#F2F5F9] p-4">
                <p className="text-xs font-semibold text-[#526780]">{label}</p>
                <p className="mt-2 text-xs text-slate-400">
                  Generated in the workflow above
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-slate-200 p-4">
            <h3 className="text-sm font-bold text-[#344B68]">
              Report draft — locked until diagnosis confirmation
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Final Diagnosis and Comment will be drafted only after the
              pathologist confirms the diagnosis. No report is generated in this
              prototype.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#647A95]">
            03 · Quantification
          </p>
          <h2 className="mt-2 text-xl font-bold text-[#172B4D]">
            Quantitative tools
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#5A6F87]">
            The calculators below are functional for manual data entry. Image
            segmentation, signal detection, and cell-level overlays are not
            implemented yet.
          </p>
          <div className="mt-5 space-y-4">
            {(["her2-ish", "ki67", "mitosis"] as ToolId[]).map((toolId) => (
              <article
                key={toolId}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-[#172B4D]">
                      {toolMeta[toolId].name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Manual worksheet · no image analysis
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-expanded={activeTool === toolId}
                    onClick={() =>
                      setActiveTool(activeTool === toolId ? null : toolId)
                    }
                    className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-[#526780] hover:bg-slate-50"
                  >
                    {activeTool === toolId ? "Close tool" : "Open calculator"}
                  </button>
                </div>
                {activeTool === toolId && <QuantitativeTool toolId={toolId} />}
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 md:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#647A95]">
            04 · Review workflow
          </p>
          <h2 className="mt-2 text-xl font-bold text-[#172B4D]">
            Pathologist remains in control
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Enter case context and add images / PDFs locally",
              "Review privacy and remove identifiers",
              "Run a future AI or quantitative analysis",
              "Review, edit, and confirm before reporting",
            ].map((step, index) => (
              <div key={step} className="rounded-xl bg-[#F2F5F9] p-4">
                <p className="text-xs font-bold text-[#819BB8]">
                  STEP 0{index + 1}
                </p>
                <p className="mt-2 text-sm font-medium leading-6 text-[#344B68]">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-slate-200 pt-5 text-xs leading-5 text-slate-500">
          PathologyGPS AI · Text-only AI drafting prototype. No image interpretation or comprehensive PHI detection is connected.
          Quantitative worksheets are manual calculations and require
          verification against laboratory SOPs.
        </footer>
      </div>
    </main>
  );
}
