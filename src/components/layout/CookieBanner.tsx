"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

const KEY = "eit-cookie-notice";
const noop = () => () => {};
// "ssr" on the server and during hydration, so the banner never flashes into the server HTML.
const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};

/** A one-line notice at the bottom of the screen. Remembers the answer in this browser only. */
export function CookieBanner({ text, href }: { text: string; href?: string }) {
  const stored = useSyncExternalStore(noop, read, () => "ssr");
  const [closed, setClosed] = useState(false);
  if (stored !== "" || closed) return null;
  const answer = (v: string) => {
    try { localStorage.setItem(KEY, v); } catch { /* the banner just shows again next visit */ }
    setClosed(true);
  };
  return (
    <div role="region" aria-label="Cookie notice" className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/15 bg-card p-4 text-sm text-primary shadow-2xl">
      <p className="min-w-0 flex-1">
        {text}{" "}
        {href && <Link href={href} className="font-semibold underline underline-offset-4">Read more</Link>}
      </p>
      <div className="flex gap-2">
        <button type="button" onClick={() => answer("declined")} className="rounded-full border border-primary/25 px-4 py-2 font-semibold hover:bg-primary/5">Decline</button>
        <button type="button" onClick={() => answer("accepted")} className="rounded-full bg-primary px-4 py-2 font-semibold text-white">Accept</button>
      </div>
    </div>
  );
}
