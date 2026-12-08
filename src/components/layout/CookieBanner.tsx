"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie, X } from "lucide-react";
import { cookieConsent } from "@/data/site/cookie-consent";
import { OPEN_CONSENT_EVENT, readConsent, saveConsent, type ConsentCategory } from "@/lib/consent";
import { cn } from "@/lib/utils";

const { title, text, policyLink, rememberDays, categories } = cookieConsent;
const optional = categories.filter((c) => !c.required).map((c) => c.id as ConsentCategory);

/**
 * Cookie consent: a banner on the first visit (Accept all / Essential only / Customise), remembered for
 * `rememberDays` (src/data/site/cookie-consent.js). "Cookie settings" in the footer opens it again.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [picked, setPicked] = useState<ConsentCategory[]>([]);

  useEffect(() => {
    // Shown a moment after load (not in the server HTML), only if no choice is saved yet.
    const timer = window.setTimeout(() => {
      if (!readConsent(rememberDays)) setOpen(true);
    }, 600);
    const reopen = () => {
      setPicked((readConsent(rememberDays)?.categories ?? []).filter((c) => c !== "essential"));
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
    };
  }, []);

  if (!open) return null;

  const done = (cats: ConsentCategory[]) => {
    saveConsent(cats, rememberDays);
    setOpen(false);
    setCustom(false);
  };

  return (
    <div role="dialog" aria-modal="false" aria-labelledby="cookie-title" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-3xl border border-primary/15 bg-card p-5 text-primary shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] sm:p-6">
      <div className="flex items-start gap-4">
        <span aria-hidden className="hidden size-11 shrink-0 place-items-center rounded-2xl bg-eit-accent/20 sm:grid">
          <Cookie className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p id="cookie-title" className="text-base font-bold">{title}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {text}{" "}
            <Link href={policyLink.href} className="font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
              {policyLink.label}
            </Link>
          </p>
        </div>
        {custom && (
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-primary/5">
            <X aria-hidden className="size-4" />
          </button>
        )}
      </div>

      {custom && (
        <ul className="mt-5 space-y-2">
          {categories.map((c) => {
            const on = c.required || picked.includes(c.id as ConsentCategory);
            return (
              <li key={c.id} className="flex items-start justify-between gap-4 rounded-2xl bg-eit-surface p-4">
                <span>
                  <span className="block text-sm font-bold">{c.label}{c.required && <span className="ml-2 text-xs font-semibold text-muted-foreground">Always on</span>}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">{c.description}</span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={c.label}
                  disabled={c.required}
                  onClick={() => setPicked((p) => (p.includes(c.id as ConsentCategory) ? p.filter((x) => x !== c.id) : [...p, c.id as ConsentCategory]))}
                  className={cn("relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors disabled:opacity-60", on ? "bg-primary" : "bg-primary/20")}
                >
                  <span className={cn("absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform", on && "translate-x-5")} />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-5 flex flex-wrap justify-end gap-2">
        {custom ? (
          <button type="button" onClick={() => done(picked)} className="rounded-full border border-primary/25 px-4 py-2 text-sm font-semibold hover:bg-primary/5">
            Save my choices
          </button>
        ) : (
          <button type="button" onClick={() => setCustom(true)} className="rounded-full px-4 py-2 text-sm font-semibold underline-offset-4 hover:underline">
            Customise
          </button>
        )}
        <button type="button" onClick={() => done([])} className="rounded-full border border-primary/25 px-4 py-2 text-sm font-semibold hover:bg-primary/5">
          Essential only
        </button>
        <button type="button" onClick={() => done(optional)} className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary/90">
          Accept all
        </button>
      </div>
    </div>
  );
}

/** Footer link that re-opens the consent panel. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))} className={className}>
      Cookie settings
    </button>
  );
}
