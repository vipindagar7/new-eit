"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { BrandMark } from "@/components/layout/BrandMark";
import { useMediaQuery } from "@/hooks/use-media-query";

/** Seconds each half of the effect takes: the doors closing over the old page, then opening on the new one.
 *  Phones get a quicker version. The next page starts loading the moment the link is clicked (or hovered), so the
 *  doors normally open on a page that is already there. */
const TIMING = { desktop: { close: 0.3, open: 0.42 }, phone: { close: 0.22, open: 0.32 } };
/** If the new page has not arrived by now (slow network), open the doors anyway. */
const GIVE_UP_MS = 3500;

type Phase = "idle" | "closing" | "opening";

const door = (side: "left" | "right") => ({
  position: "absolute" as const,
  top: 0,
  bottom: 0,
  [side]: 0,
  width: "50.2%", // a hair of overlap so no seam shows while closed
  transformOrigin: side === "left" ? "0% 50%" : "100% 50%",
  background: "linear-gradient(135deg, #1d3d5f 0%, #17324d 55%, #112741 100%)",
  backfaceVisibility: "hidden" as const,
});

/**
 * 3D "double door" page transition. Clicking an internal link swings two doors shut over the current page (real 3D:
 * each door turns on its outer hinge under CSS perspective, with a shading that deepens as it turns), the route
 * changes behind them, and the doors swing open on the new page. Browser back / forward only plays the opening half.
 *
 * It is an overlay, a sibling of the page in the root layout, never a wrapper: no transform is ever applied to the
 * page or to any ancestor of it, so scroll animations and measurements on the page are untouched. When nothing is
 * playing it renders nothing.
 *
 * Plain navigation (no effect) for reduced motion, and for links that open a new tab, download,
 * point to another site, only change the #hash, or carry `data-no-transition`.
 */
export function PageCurlTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const phone = useMediaQuery("(max-width: 639px)");
  const enabled = !reduce;
  const { close: CLOSE, open: OPEN } = phone ? TIMING.phone : TIMING.desktop;

  const [phase, setPhase] = useState<Phase>("idle");
  const [trackedPath, setTrackedPath] = useState(pathname);
  const phaseRef = useRef<Phase>("idle");
  const timers = useRef<number[]>([]);
  const setBoth = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);
  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);
  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  // The route changed: if the doors are shut (or the user used back / forward) open them on the new page.
  if (pathname !== trackedPath) {
    setTrackedPath(pathname);
    if (enabled) {
      clearTimers();
      setBoth("opening");
    }
  }

  useEffect(() => {
    if (phase !== "opening") return;
    const t = window.setTimeout(() => setBoth("idle"), OPEN * 1000 + 120);
    return () => window.clearTimeout(t);
  }, [phase, setBoth, OPEN]);

  // Warm the next page as soon as the pointer rests on (or a finger touches) an internal link.
  useEffect(() => {
    const warmed = new Set<string>();
    const warm = (event: Event) => {
      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (/\.(pdf|ics|zip|docx?|xlsx?)$/i.test(url.pathname) || url.pathname.endsWith("/pdf")) return;
      const key = url.pathname + url.search;
      if (warmed.has(key)) return;
      warmed.add(key);
      router.prefetch(key);
    };
    document.addEventListener("pointerover", warm, { passive: true });
    document.addEventListener("touchstart", warm, { passive: true });
    document.addEventListener("focusin", warm);
    return () => {
      document.removeEventListener("pointerover", warm);
      document.removeEventListener("touchstart", warm);
      document.removeEventListener("focusin", warm);
    };
  }, [router]);

  // Intercept internal link clicks so the doors can close first.
  useEffect(() => {
    if (!enabled) return;
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (phaseRef.current !== "idle") return;
      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download") || anchor.hasAttribute("data-no-transition")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page, or a #hash / ?query on it
      event.preventDefault();
      const target = url.pathname + url.search + url.hash;
      router.prefetch(url.pathname + url.search);
      setBoth("closing");
      later(() => router.push(target), CLOSE * 1000);
      later(() => phaseRef.current === "closing" && setBoth("opening"), GIVE_UP_MS);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [enabled, router, later, setBoth, CLOSE]);

  useEffect(() => clearTimers, [clearTimers]);

  if (!enabled || phase === "idle") return null;

  const closing = phase === "closing";
  const ease: [number, number, number, number] = closing ? [0.5, 0, 0.75, 0.4] : [0.2, 0.7, 0.2, 1];
  const duration = closing ? CLOSE : OPEN;
  const from = closing ? 92 : 0;
  const to = closing ? 0 : 92;

  return (
    <div aria-hidden className="light-ctx pointer-events-auto fixed inset-0 z-[70] overflow-hidden" style={{ perspective: "1600px", perspectiveOrigin: "50% 50%" }}>
      <motion.div
        key={`left-${phase}`}
        style={door("left")}
        initial={{ rotateY: -from }}
        animate={{ rotateY: -to }}
        transition={{ duration, ease }}
      >
        <DoorShade side="left" closing={closing} duration={duration} />
      </motion.div>
      <motion.div
        key={`right-${phase}`}
        style={door("right")}
        initial={{ rotateY: from }}
        animate={{ rotateY: to }}
        transition={{ duration, ease }}
      >
        <DoorShade side="right" closing={closing} duration={duration} />
      </motion.div>
      {/* Brand mark sitting on the seam while the doors are shut */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-card p-4 shadow-2xl"
        initial={{ opacity: closing ? 0 : 1, scale: closing ? 0.8 : 1 }}
        animate={{ opacity: closing ? 1 : 0, scale: closing ? 1 : 1.15 }}
        transition={{ duration: closing ? CLOSE * 0.7 : OPEN * 0.45, delay: closing ? CLOSE * 0.3 : 0 }}
      >
        <BrandMark className="size-16" />
      </motion.div>
    </div>
  );
}

/** Light and shadow across a door: darkens near its free edge as it turns edge-on, so the turn reads as depth. */
function DoorShade({ side, closing, duration }: { side: "left" | "right"; closing: boolean; duration: number }) {
  return (
    <>
      <motion.span
        className="absolute inset-0"
        style={{ background: `linear-gradient(${side === "left" ? "270deg" : "90deg"}, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 70%)` }}
        initial={{ opacity: closing ? 1 : 0 }}
        animate={{ opacity: closing ? 0 : 1 }}
        transition={{ duration }}
      />
      <span
        className="absolute inset-y-0 w-px bg-white/30"
        style={{ [side === "left" ? "right" : "left"]: 0 }}
      />
    </>
  );
}
