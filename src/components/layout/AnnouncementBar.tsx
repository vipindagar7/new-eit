"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { pageMatches } from "@/lib/promo-match";
import type { AnnouncementItem } from "@/lib/promos";

/**
 * The thin bar above the header (CMS: Site Builder -> Announcement Bar). The server hands over the
 * bars that are on and inside their dates; this picks the first one set for the current page.
 * Closing it is remembered for the rest of the visit (sessionStorage; if the browser refuses
 * storage the bar simply comes back on the next page).
 */
const KEY = "eit-bar-dismissed";
const EVENT = "eit-bar-dismissed-change";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

function snapshot(): string {
  try {
    return sessionStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]"; // storage unavailable: nothing remembered
  }
}

export function AnnouncementBar({ items }: { items: AnnouncementItem[] }) {
  const pathname = usePathname();
  // The server renders every bar; the browser then hides the ones this visitor has closed.
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]");
  let dismissed: number[] = [];
  try {
    dismissed = JSON.parse(raw);
  } catch {
    /* ignore a corrupted value */
  }

  const bar = items.find((i) => pageMatches(i.pages, pathname, true) && !dismissed.includes(i.id));
  if (!bar) return null;

  const close = () => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify([...dismissed, bar.id]));
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(EVENT));
  };
  const external = bar.linkHref && /^https?:\/\//i.test(bar.linkHref);

  return (
    <div
      role="region"
      aria-label="Announcement"
      className="relative flex items-center justify-center gap-3 bg-primary px-10 py-2 text-center text-sm text-white print:hidden"
      style={{ backgroundColor: bar.bgColor, color: bar.textColor }}
    >
      <p className="min-w-0">
        {bar.message}
        {bar.linkHref && bar.linkLabel && (
          <>
            {" "}
            <Link href={bar.linkHref} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-semibold underline underline-offset-4">
              {bar.linkLabel}
            </Link>
          </>
        )}
      </p>
      {bar.dismissible && (
        <button type="button" onClick={close} aria-label="Close announcement" className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full hover:bg-white/15">
          <X aria-hidden className="size-4" />
        </button>
      )}
    </div>
  );
}
