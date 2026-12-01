"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

interface EnquiryFormProps {
  /** Admission session the enquiry is for, e.g. "2026-27". */
  sessionKey?: string;
  programs: string[];
  id?: string;
}

type State = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string };

const input = "mt-1.5 block w-full rounded-lg border border-primary/20 bg-card px-4 py-3 text-base text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

/**
 * Admission enquiry form. It posts to this site's own /api/enquiry route (never to the CMS
 * directly). A hidden "website" field is a honeypot for bots, and the time the form was shown is
 * sent along so instant submissions are dropped.
 */
export function EnquiryForm({ sessionKey, programs, id = "enquire" }: EnquiryFormProps) {
  const [state, setState] = useState<State>({ kind: "idle" });
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.kind === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, sessionKey, elapsedMs: Date.now() - shownAt.current }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error ?? "We could not send your enquiry. Please try again.");
      setState({ kind: "done" });
    } catch (err) {
      setState({ kind: "error", message: err instanceof Error ? err.message : "We could not send your enquiry. Please try again." });
    }
  }

  if (state.kind === "done") {
    return (
      <div id={id} role="status" className="rounded-2xl border border-emerald-300 bg-emerald-50 p-6 sm:p-8">
        <CheckCircle2 aria-hidden className="size-8 text-emerald-700" />
        <h3 className="mt-3 text-xl font-bold text-primary">Thank you. We have your details.</h3>
        <p className="mt-1 text-base text-primary/80">The admissions team will contact you soon.</p>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={onSubmit} className="rounded-2xl border border-primary/15 bg-card p-6 sm:p-8" noValidate>
      <h3 className="text-xl font-bold text-primary">Admission enquiry{sessionKey ? ` ${sessionKey}` : ""}</h3>
      <p className="mt-1 text-sm text-muted-foreground">Leave your details and the admissions team will call you back.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-primary">
          Your name
          <input name="name" required minLength={2} maxLength={120} autoComplete="name" className={input} />
        </label>
        <label className="block text-sm font-semibold text-primary">
          Phone number
          <input name="phone" type="tel" inputMode="tel" maxLength={20} autoComplete="tel" className={input} />
        </label>
        <label className="block text-sm font-semibold text-primary">
          Email <span className="font-normal text-muted-foreground">(optional if you gave a phone number)</span>
          <input name="email" type="email" maxLength={160} autoComplete="email" className={input} />
        </label>
        <label className="block text-sm font-semibold text-primary">
          Program you are interested in
          <select name="topic" className={input} defaultValue="">
            <option value="">Not sure yet</option>
            {programs.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold text-primary sm:col-span-2">
          Message <span className="font-normal text-muted-foreground">(optional)</span>
          <textarea name="message" rows={3} maxLength={2000} className={input} />
        </label>
        {/* Honeypot: invisible to people, tempting to bots. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      {state.kind === "error" && (
        <p role="alert" className="mt-4 text-sm font-semibold text-red-700">
          {state.message}
        </p>
      )}

      <button type="submit" disabled={state.kind === "sending"} className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-base font-semibold text-white disabled:opacity-60">
        {state.kind === "sending" && <Loader2 aria-hidden className="size-4 animate-spin" />}
        {state.kind === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
