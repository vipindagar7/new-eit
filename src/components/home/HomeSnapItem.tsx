"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

/** Big screens only: one section per screen. Smaller screens and reduced motion keep normal scrolling. */
export const SNAP_QUERY = "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

const MIN_FIT = 0.8;
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Turns on the snap-scrolling mode for the homepage (and off again when you leave it). */
export function HomeSnapMode() {
  const on = useMediaQuery(SNAP_QUERY);
  useEffect(() => {
    if (!on) return;
    document.documentElement.classList.add("home-snap");
    return () => document.documentElement.classList.remove("home-snap");
  }, [on]);
  return null;
}

/**
 * One homepage section, exactly one screen tall. As you scroll, the section you leave slides up and dims
 * slightly while the next one scales up from 90% into place; the scroll itself snaps from one section to
 * the next (see `.home-snap` in globals.css). If a section's content is taller than the screen it is
 * shrunk a little to fit (never below 80%).
 */
export function HomeSnapItem({ children, first = false, className }: { children: ReactNode; first?: boolean; className?: string }) {
  const snap = useMediaQuery(SNAP_QUERY);
  const outerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(1);
  const [avail, setAvail] = useState(0);

  const { scrollYProgress: enter } = useScroll({ target: outerRef, offset: ["start end", "start start"] });
  const { scrollYProgress: leave } = useScroll({ target: outerRef, offset: ["start start", "end start"] });
  const scale = useTransform(enter, [0, 1], [0.9, 1]);
  const radius = useTransform(enter, [0, 0.9], [36, 0]);
  const opacity = useTransform([enter, leave], ([e, l]) => (0.4 + 0.6 * (e as number)) * (1 - 0.55 * (l as number)));
  // Phones and tablets: no snapping, but each section still rises into place like a card (lighter than desktop).
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const softScale = useTransform(enter, [0, 0.85], [0.93, 1]);
  const softRadius = useTransform(enter, [0, 0.85], [28, 0]);
  const softOpacity = useTransform(enter, [0, 0.7], [0.45, 1]);

  useIsoLayoutEffect(() => {
    if (!snap) return;
    const measure = () => {
      const content = contentRef.current;
      if (!content) return;
      const nav = first ? 0 : parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) * 16 || 56;
      const room = window.innerHeight - nav;
      // The unscaled height is read from the content's natural (un-stretched) size.
      const natural = Number(content.dataset.natural) || 0;
      setAvail(room);
      setFit(natural > 0 ? Math.max(MIN_FIT, Math.min(1, room / natural)) : 1);
    };
    const content = contentRef.current;
    if (!content) return;
    // Measure the content's natural height (the sum of the section's children plus its padding) once
    // fonts and images have settled, and again whenever its size changes.
    const natural = () => {
      const inner = content.firstElementChild as HTMLElement | null;
      const section = inner?.querySelector<HTMLElement>(":scope > section, :scope > .sec-bg > section, :scope > div > section") ?? inner;
      let height = 0;
      if (section) {
        const cs = getComputedStyle(section);
        const flow = Array.from(section.children).filter((c) => getComputedStyle(c).position !== "absolute");
        height = flow.reduce((sum, c) => sum + (c as HTMLElement).offsetHeight, 0) + 2 * Math.max(12, window.innerHeight * 0.024) + (parseFloat(cs.rowGap) || 0);
      }
      content.dataset.natural = String(first ? 0 : height);
      measure();
    };
    natural();
    const ro = new ResizeObserver(natural);
    const section = content.firstElementChild?.querySelector("section");
    if (section) ro.observe(section);
    Array.from(section?.children ?? []).forEach((c) => ro.observe(c));
    window.addEventListener("resize", natural);
    document.fonts?.ready.then(natural);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", natural);
    };
  }, [snap, first]);

  if (!snap) {
    if (first || reduce) return <div className={className}>{children}</div>;
    return (
      <div ref={outerRef} className={cn("relative", className)}>
        <motion.div style={{ scale: softScale, opacity: softOpacity, borderRadius: softRadius }} className="origin-top overflow-hidden">
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div ref={outerRef} data-home-section className={cn("home-snap-item relative", className)}>
      <motion.div
        style={first ? undefined : { scale, opacity, borderRadius: radius }}
        className={cn("home-snap-inner h-full origin-center overflow-hidden", first ? "" : "pt-(--nav-h)")}
      >
        <div
          ref={contentRef}
          className="home-fit flex flex-col"
          style={{
            width: `${100 / fit}%`,
            minHeight: avail && fit < 1 ? avail / fit : avail || undefined,
            transform: fit < 1 ? `scale(${fit})` : undefined,
            transformOrigin: "top left",
            // Lets .site-container widen by 1/fit, so after scaling the content is exactly as wide as on every other section.
            ["--fit" as string]: fit,
          }}
        >
          <div className="home-fit-inner flex min-h-full flex-1 flex-col">{children}</div>
        </div>
      </motion.div>
    </div>
  );
}
