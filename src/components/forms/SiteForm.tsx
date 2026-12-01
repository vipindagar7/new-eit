"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

export type FormField =
  | { name: string; label: string; kind: "text" | "email" | "tel" | "date"; required?: boolean; hint?: string; wide?: boolean; maxLength?: number }
  | { name: string; label: string; kind: "textarea"; required?: boolean; hint?: string; rows?: number; maxLength?: number }
  | { name: string; label: string; kind: "select"; options: string[]; required?: boolean; hint?: string; wide?: boolean }
  | { name: string; label: string; kind: "file"; required?: boolean; hint?: string; accept?: string }
  | { name: string; label: string; kind: "checkbox"; hint?: string };

interface SiteFormProps {
  /** Which CMS form this is: contact, careers, alumni, complaint or registration. */
  type: "contact" | "careers" | "alumni" | "complaint" | "registration";
  title: string;
  intro?: string;
  fields: FormField[];
  submitLabel: string;
  successTitle: string;
  successText: string;
  /** Fixed values sent with the form (an event or opening reference, a topic...). */
  hidden?: Record<string, string>;
  id?: string;
  /** For the anti-ragging form: lets the person hide their name and contact details. */
  anonymousOption?: boolean;
}

type State = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string };

const input = "mt-1.5 block w-full rounded-lg border border-primary/20 bg-card px-4 py-3 text-base text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

/**
 * One form component for every visitor form. It posts to this site's own /api/forms/<type> route
 * (never to the CMS directly), with a hidden honeypot and the time the form was shown so instant
 * bot submissions are dropped. Files make it a multipart request.
 */
export function SiteForm({ type, title, intro, fields, submitLabel, successTitle, successText, hidden, id, anonymousOption }: SiteFormProps) {
  const [state, setState] = useState<State>({ kind: "idle" });
  const [anonymous, setAnonymous] = useState(false);
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);
  const hasFile = fields.some((f) => f.kind === "file");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.kind === "sending") return;
    const form = new FormData(e.currentTarget);
    setState({ kind: "sending" });
    try {
      let res: Response;
      if (hasFile) {
        for (const [k, v] of Object.entries(hidden ?? {})) form.set(k, v);
        form.set("elapsedMs", String(Date.now() - shownAt.current));
        if (anonymous) form.set("anonymous", "true");
        res = await fetch(`/api/forms/${type}`, { method: "POST", body: form });
      } else {
        const data: Record<string, unknown> = { ...Object.fromEntries(form.entries()), ...(hidden ?? {}), elapsedMs: Date.now() - shownAt.current };
        if (anonymous) data.anonymous = "true";
        res = await fetch(`/api/forms/${type}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      }
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error ?? "We could not send that. Please try again.");
      setState({ kind: "done" });
    } catch (err) {
      setState({ kind: "error", message: err instanceof Error ? err.message : "We could not send that. Please try again." });
    }
  }

  if (state.kind === "done") {
    return (
      <div id={id} role="status" className="rounded-2xl border border-emerald-300 bg-emerald-50 p-6 sm:p-8">
        <CheckCircle2 aria-hidden className="size-8 text-emerald-700" />
        <h3 className="mt-3 text-xl font-bold text-primary">{successTitle}</h3>
        <p className="mt-1 text-base text-primary/80">{successText}</p>
      </div>
    );
  }

  const hideIdentity = (name: string) => anonymous && ["name", "email", "phone"].includes(name);

  return (
    <form id={id} onSubmit={onSubmit} className="rounded-2xl border border-primary/15 bg-card p-6 sm:p-8" noValidate={false} encType={hasFile ? "multipart/form-data" : undefined}>
      <h3 className="text-xl font-bold text-primary">{title}</h3>
      {intro && <p className="mt-1 text-sm text-muted-foreground">{intro}</p>}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {anonymousOption && (
          <label className="flex items-start gap-3 text-sm font-semibold text-primary sm:col-span-2">
            <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} className="mt-1 size-4" />
            <span>
              Send this without my name or contact details
              <span className="block font-normal text-muted-foreground">We will not be able to reply to you, but the complaint is still investigated.</span>
            </span>
          </label>
        )}
        {fields.map((f) => {
          if (hideIdentity(f.name)) return null;
          const wide = f.kind === "textarea" || f.kind === "file" || f.kind === "checkbox" || ("wide" in f && f.wide);
          const cls = wide ? "sm:col-span-2" : "";
          const label = (
            <>
              {f.label}
              {"required" in f && f.required && <span aria-hidden> *</span>}
              {f.hint && <span className="ml-1 font-normal text-muted-foreground">({f.hint})</span>}
            </>
          );
          if (f.kind === "textarea")
            return (
              <label key={f.name} className={`block text-sm font-semibold text-primary ${cls}`}>
                {label}
                <textarea name={f.name} rows={f.rows ?? 4} required={f.required} maxLength={f.maxLength ?? 2000} className={input} />
              </label>
            );
          if (f.kind === "select")
            return (
              <label key={f.name} className={`block text-sm font-semibold text-primary ${cls}`}>
                {label}
                <select name={f.name} required={f.required} defaultValue="" className={input}>
                  <option value="" disabled={f.required}>
                    {f.required ? "Choose…" : "Not sure yet"}
                  </option>
                  {f.options.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
            );
          if (f.kind === "file")
            return (
              <label key={f.name} className={`block text-sm font-semibold text-primary ${cls}`}>
                {label}
                <input name={f.name} type="file" required={f.required} accept={f.accept} className={`${input} file:mr-4 file:rounded-full file:border-0 file:bg-primary file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-white`} />
              </label>
            );
          if (f.kind === "checkbox")
            return (
              <label key={f.name} className={`flex items-start gap-3 text-sm text-primary ${cls}`}>
                <input type="checkbox" name={f.name} value="yes" className="mt-1 size-4" />
                <span>{f.label}</span>
              </label>
            );
          return (
            <label key={f.name} className={`block text-sm font-semibold text-primary ${cls}`}>
              {label}
              <input name={f.name} type={f.kind} required={f.required} maxLength={f.maxLength ?? 160} autoComplete={f.kind === "email" ? "email" : f.kind === "tel" ? "tel" : f.name === "name" ? "name" : undefined} className={input} />
            </label>
          );
        })}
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
        {state.kind === "sending" ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
