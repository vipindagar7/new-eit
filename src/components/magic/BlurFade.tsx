"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before it plays, to stagger a row. */
  delay?: number;
  duration?: number;
  /** Rise distance in px. */
  offset?: number;
  blur?: string;
}

/** Fades in from a blur, rising slightly, once it scrolls into view. With reduced motion it simply appears. */
export function BlurFade({ children, className, delay = 0, duration = 0.5, offset = 10, blur = "6px" }: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: offset, filter: `blur(${blur})` }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      transition={{ delay: 0.04 + delay, duration, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
