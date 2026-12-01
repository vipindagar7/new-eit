"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Accessibility, Contrast, RotateCcw, Type, X } from "lucide-react";

const KEY = "eit-a11y";
type Prefs = { size: number; contrast: boolean };
const SIZES = [100, 112, 125, 150];

function apply({ size, contrast }: Prefs) {
  const root = document.documentElement;
  root.style.fontSize = size === 100 ? "" : `${size}%`;
  root.classList.toggle("high-contrast", contrast);
}

const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const readRaw = () => {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};
const DEFAULT: Prefs = { size: 100, contrast: false };
function parse(raw: string): Prefs {
  try {
    const saved = JSON.parse(raw) as Prefs | null;
    if (saved && SIZES.includes(saved.size)) return { size: saved.size, contrast: saved.contrast === true };
  } catch { /* no saved choice */ }
  return DEFAULT;
}

/** Text size and high-contrast buttons. The choice is kept in this browser and applied to every page. */
export function AccessibilityBar() {
  const [open, setOpen] = useState(false);
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  const prefs = parse(raw);

  // Put the saved choice on the page (this only changes the <html> element, no React state).
  useEffect(() => {
    apply(parse(raw));
  }, [raw]);

  const update = (next: Prefs) => {
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* not saved, still applied */ }
    apply(next);
    listeners.forEach((l) => l());
  };
  const step = (d: number) => update({ ...prefs, size: SIZES[Math.min(SIZES.length - 1, Math.max(0, SIZES.indexOf(prefs.size) + d))] });
  const btn = "inline-flex items-center gap-2 rounded-full border border-primary/25 px-3 py-2 text-sm font-semibold text-primary hover:bg-primary/5 disabled:opacity-40";

  return (
    <div className="fixed bottom-4 left-4 z-[55]">
      {open ? (
        <div role="group" aria-label="Accessibility options" className="w-64 rounded-2xl border border-primary/15 bg-card p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-bold text-primary">Accessibility</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close accessibility options" className="grid size-8 place-items-center rounded-full hover:bg-primary/5"><X aria-hidden className="size-4" /></button>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btn} onClick={() => step(-1)} disabled={prefs.size === SIZES[0]} aria-label="Smaller text"><Type aria-hidden className="size-3.5" />A-</button>
            <button type="button" className={btn} onClick={() => step(1)} disabled={prefs.size === SIZES[SIZES.length - 1]} aria-label="Larger text"><Type aria-hidden className="size-5" />A+</button>
            <button type="button" className={btn} onClick={() => update({ ...prefs, contrast: !prefs.contrast })} aria-pressed={prefs.contrast}><Contrast aria-hidden className="size-4" />High contrast</button>
            <button type="button" className={btn} onClick={() => update({ size: 100, contrast: false })}><RotateCcw aria-hidden className="size-4" />Reset</button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)} aria-label="Accessibility options" className="grid size-12 place-items-center rounded-full bg-primary text-white shadow-lg"><Accessibility aria-hidden className="size-6" /></button>
      )}
    </div>
  );
}
