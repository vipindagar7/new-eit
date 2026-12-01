"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { RichHtml } from "@/components/ui/RichHtml";
import { pageMatches } from "@/lib/promo-match";
import type { PopupItem } from "@/lib/promos";

/**
 * The entry popup (CMS: Site Builder -> Popups). The server hands over the popups that are on and
 * inside their dates; this picks the first one set for the current page (a popup with no pages
 * listed shows on the home page only), then applies its frequency from what this browser
 * remembers: every page load, again after N hours, or once. A browser that refuses storage
 * simply sees the popup every time. It opens a moment after the page loads, in the browser's
 * own <dialog>, so Escape closes it and keyboard focus stays inside until it does.
 */
export function SitePopup({ items }: { items: PopupItem[] }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDialogElement>(null);
  const [popup, setPopup] = useState<PopupItem | null>(null);

  useEffect(() => {
    const candidate = items.find((p) => pageMatches(p.pages, pathname, pathname === "/"));
    if (!candidate) return;
    let seenAt: number | null = null;
    try {
      const raw = localStorage.getItem(`eit-popup-${candidate.id}`);
      seenAt = raw ? Number(raw) : null;
    } catch {
      /* storage unavailable: treat as never seen */
    }
    const due =
      candidate.frequency === "every-visit" ||
      seenAt === null ||
      (candidate.frequency === "hours" && Date.now() - seenAt >= candidate.repeatHours * 3_600_000);
    if (!due) return;
    const timer = window.setTimeout(() => setPopup(candidate), 900);
    return () => window.clearTimeout(timer);
  }, [items, pathname]);

  useEffect(() => {
    const dialog = ref.current;
    if (popup && dialog && !dialog.open) dialog.showModal();
  }, [popup]);

  function remember() {
    if (!popup) return;
    try {
      localStorage.setItem(`eit-popup-${popup.id}`, String(Date.now()));
    } catch {
      /* ignore */
    }
  }

  if (!popup) return null;
  const external = popup.buttonHref && /^https?:\/\//i.test(popup.buttonHref);

  return (
    <dialog
      ref={ref}
      aria-label={popup.title}
      onClose={() => {
        remember();
        setPopup(null);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current?.close();
      }}
      className="m-auto w-[min(34rem,92vw)] overflow-hidden rounded-2xl border-0 bg-card p-0 text-primary shadow-2xl backdrop:bg-black/60 print:hidden"
    >
      <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-card/90 shadow hover:bg-card">
        <X aria-hidden className="size-5" />
      </button>
      {popup.image && (
        // eslint-disable-next-line @next/next/no-img-element -- CMS uploads come from another origin; sized by the dialog, not the optimiser
        <img src={popup.image.src} alt={popup.image.alt} className="max-h-[45dvh] w-full object-cover" />
      )}
      <div className="space-y-3 px-6 py-6">
        <h2 className="text-2xl leading-tight font-extrabold tracking-tight">{popup.title}</h2>
        <RichHtml html={popup.bodyHtml} className="text-base leading-relaxed text-primary/80" />
        {popup.buttonHref && popup.buttonLabel && (
          <Link
            href={popup.buttonHref}
            onClick={() => ref.current?.close()}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="mt-2 inline-flex items-center rounded-full bg-primary px-6 py-3 text-base font-semibold text-white"
            style={popup.buttonColor ? { backgroundColor: popup.buttonColor } : undefined}
          >
            {popup.buttonLabel}
          </Link>
        )}
      </div>
    </dialog>
  );
}
