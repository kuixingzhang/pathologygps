import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";
  if (!apiKey) {
    return NextResponse.json({ error: "OPENAI_API_KEY is not configured in the server environment." }, { status: 503 });
  }

  let body: { mode?: unknown; caseNotes?: unknown; reportText?: unknown; microscopicDescription?: unknown };
  try { body = await request.json(); } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const mode = body.mode === "diagnosis" ? "diagnosis" : body.mode === "description" ? "description" : null;
  const caseNotes = typeof body.caseNotes === "string" ? body.caseNotes.slice(0, 30000) : "";
  const reportText = typeof body.reportText === "string" ? body.reportText.slice(0, 50000) : "";
  const microscopicDescription = typeof body.microscopicDescription === "string" ? body.microscopicDescription.slice(0, 20000) : "";
  if (!mode) return NextResponse.json({ error: "mode must be 'description' or 'diagnosis'." }, { status: 400 });
  if (!caseNotes.trim() && !reportText.trim() && !(mode === "diagnosis" && microscopicDescription.trim())) {
    return NextResponse.json({ error: "Provide case notes or reviewed report text." }, { status: 400 });
  }
  if (mode === "diagnosis" && !microscopicDescription.trim()) {
    return NextResponse.json({ error: "A reviewed Microscopic Description is required before diagnosis suggestion." }, { status: 400 });
  }

  const prompt = mode === "description"
    ? `Draft a concise, editable Microscopic Description for a pathology case using ONLY the supplied observations and reviewed text. Do not infer findings from images; no images were provided. Do not add unsupported morphology, diagnosis, immunostains, or negative findings. If source text is clinical history/report text rather than microscopic observations, organize only what is explicitly present and identify that the microscopic findings are not supplied. Avoid making a diagnosis in this step. Return only the proposed Microscopic Description, with a brief bracketed note if essential information is missing.

CASE NOTES:
${caseNotes || "[No case notes supplied]"}

REVIEWED REPORT TEXT:
${reportText || "[No report text supplied]"}`
    : `You are assisting a practicing pathologist. Based ONLY on the pathologist-reviewed Microscopic Description and supplied case context, provide a cautious Diagnosis Suggestion, not a final diagnosis. Do not claim to have reviewed images. Do not invent findings, IHC, molecular results, or clinical facts. Clearly separate suggested diagnosis, differential diagnosis, supporting features, discordant features, caveats, and missing information. If evidence is insufficient, state that and avoid overconfident ranking.

PATHOLOGIST-REVIEWED MICROSCOPIC DESCRIPTION:
${microscopicDescription}

CASE NOTES:
${caseNotes || "[No case notes supplied]"}

REVIEWED REPORT TEXT:
${reportText || "[No report text supplied]"}`;

  try {
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({
        model,
        temperature: 0.2,
        messages: [
          { role: "system", content: "You provide text-only pathology decision support. You have not received histology images. Never state or imply that you examined images. This is an editable draft for pathologist review, not a final diagnosis." },
          { role: "user", content: prompt },
        ],
      }),
    });
    const data = await upstream.json();
    if (!upstream.ok) return NextResponse.json({ error: data?.error?.message || "AI provider request failed." }, { status: upstream.status });
    const draft = data?.choices?.[0]?.message?.content;
    if (typeof draft !== "string" || !draft.trim()) return NextResponse.json({ error: "AI response did not contain draft text." }, { status: 502 });
    return NextResponse.json({ draft });
  } catch {
    return NextResponse.json({ error: "Unable to reach AI provider." }, { status: 502 });
  }
}
