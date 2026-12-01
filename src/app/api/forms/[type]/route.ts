import { NextResponse } from "next/server";
import { saveSubmission } from "@/lib/submissions";

/**
 * Receives the website's forms (contact, careers, alumni registration, anti-ragging complaint,
 * event sign-up) and saves them to ./submissions/<form>.jsonl (see lib/submissions.ts). Like
 * /api/enquiry, bots are dropped here: the honeypot field, a form sent faster than a person could
 * fill it, and oversized requests.
 */
const TYPES: Record<string, string> = {
  contact: "contact",
  careers: "careers",
  alumni: "alumni",
  complaint: "complaint",
  registration: "registration",
};
const MAX_JSON = 12_000;
const MAX_UPLOAD = 6 * 1024 * 1024;

export async function POST(req: Request, ctx: { params: Promise<{ type: string }> }) {
  const { type: key } = await ctx.params;
  const type = TYPES[key];
  if (!type) return NextResponse.json({ error: "Unknown form." }, { status: 404 });

  let fields: Record<string, unknown> = {};
  let file: File | undefined;

  const contentType = req.headers.get("content-type") ?? "";
  if (contentType.includes("multipart/form-data")) {
    if (Number(req.headers.get("content-length") ?? 0) > MAX_UPLOAD + 50_000) return NextResponse.json({ error: "That upload is too large." }, { status: 413 });
    const form = await req.formData();
    const elapsed = Number(form.get("elapsedMs"));
    if (form.get("website") || !Number.isFinite(elapsed) || elapsed < 2500) return NextResponse.json({ ok: true });
    for (const [k, v] of form.entries()) {
      if (k === "website" || k === "elapsedMs" || k === "type") continue;
      if (typeof v === "string") fields[k] = v.slice(0, 4000);
      else if (k === "file" && v.size > 0) {
        if (v.size > MAX_UPLOAD) return NextResponse.json({ error: "The file must be 5 MB or smaller." }, { status: 413 });
        file = v;
      }
    }
  } else {
    const raw = await req.text();
    if (raw.length > MAX_JSON) return NextResponse.json({ error: "That is too long." }, { status: 413 });
    try {
      fields = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }
    const elapsed = Number(fields.elapsedMs);
    if (fields.website || !Number.isFinite(elapsed) || elapsed < 2500) return NextResponse.json({ ok: true });
    delete fields.website;
    delete fields.elapsedMs;
    delete fields.type;
  }

  try {
    await saveSubmission(type, fields, file);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "We could not save that. Please try again." }, { status: 500 });
  }
}
