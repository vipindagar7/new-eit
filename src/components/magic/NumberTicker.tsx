"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface NumberTickerProps {
  /** The number to count up to. */
  value: number;
  /** Start from here (default 0). */
  startValue?: number;
  /** Seconds the count takes. */
  duration?: number;
  decimalPlaces?: number;
  /** Text shown after the number, e.g. "+" or "%". */
  suffix?: string;
  prefix?: string;
  className?: string;
}

/**
 * Counts up to `value` the first time it scrolls into view. The final number is in the page from
 * the start (search engines and screen readers read it, and it is what shows with reduced motion
 * or no JavaScript); the browser then plays the count on top.
 */
export function NumberTicker({ value, startValue = 0, duration = 1.8, decimalPlaces = 0, suffix = "", prefix = "", className }: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const format = (n: number) => `${prefix}${Intl.NumberFormat("en-IN", { minimumFractionDigits: decimalPlaces, maximumFractionDigits: decimalPlaces }).format(n)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduce) return;
    const controls = animate(startValue, value, {
      duration,
      ease: "easeOut",
      onUpdate: (n) => {
        el.textContent = format(n);
      },
      onComplete: () => {
        el.textContent = format(value);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- format only depends on the props listed here
  }, [inView, reduce, value, startValue, duration, decimalPlaces, suffix, prefix]);

  return (
    <span ref={ref} className={cn("inline-block tabular-nums", className)}>
      {format(value)}
    </span>
  );
}
