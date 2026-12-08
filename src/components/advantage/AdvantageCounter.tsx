"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Counts up to `value` (Indian digit grouping) the first time it scrolls into view. */
export function AdvantageCounter({ value, prefix = "", suffix = "", label }: { value: number; prefix?: string; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? value : 0);

  useEffect(() => {
    if (reduce) return setShown(value);
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1800, 1);
        setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, reduce]);

  return (
    <div ref={ref}>
      <p className="text-[clamp(3rem,9vw,6.5rem)] leading-none font-extrabold tracking-[-0.05em] tabular-nums" aria-label={`${prefix}${value.toLocaleString("en-IN")}${suffix}`}>
        <span aria-hidden>
          {prefix}
          {shown.toLocaleString("en-IN")}
          <span className="text-eit-accent">{suffix}</span>
        </span>
      </p>
      <p className="mt-3 max-w-md text-base font-medium text-white/80">{label}</p>
    </div>
  );
}
