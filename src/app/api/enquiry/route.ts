import { NextResponse } from "next/server";
import { saveSubmission } from "@/lib/submissions";

/**
 * Receives the admission enquiry form and saves it to ./submissions/admission.jsonl (see
 * lib/submissions.ts). Bots are dropped: the honeypot field, a form sent faster than a person can
 * type, and oversized or non-JSON requests.
 */
const MAX_BODY = 8_000;

export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > MAX_BODY) return NextResponse.json({ error: "That is too long." }, { status: 413 });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in, or sent faster than a person could fill the form: pretend it worked.
  const elapsed = Number(body.elapsedMs);
  if (body.website || !Number.isFinite(elapsed) || elapsed < 2500) return NextResponse.json({ ok: true });

  const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const name = text(body.name, 120);
  const email = text(body.email, 160);
  const phone = text(body.phone, 30);
  if (!name || (!email && !phone)) return NextResponse.json({ error: "Please give your name and an email or phone number." }, { status: 400 });

  try {
    await saveSubmission("admission", { name, email, phone, topic: text(body.topic, 120), message: text(body.message, 2000), sessionKey: text(body.sessionKey, 60) });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "We could not save your enquiry. Please try again." }, { status: 500 });
  }
}
