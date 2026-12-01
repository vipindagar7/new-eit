"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface WordRotateProps {
  words: string[];
  /** Milliseconds each word stays. */
  interval?: number;
  className?: string;
}

/**
 * Cycles through a list of words in the same spot ("Engineering", "Management", ...). The first
 * word is what is rendered for search engines and with reduced motion; the others fade past it.
 * The width is held at the longest word, so nothing around it jumps.
 */
export function WordRotate({ words, interval = 2400, className }: WordRotateProps) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || words.length < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(timer);
  }, [reduce, words.length, interval]);

  if (words.length === 0) return null;
  return (
    <span className={cn("relative inline-grid overflow-hidden align-bottom", className)}>
      {/* Invisible copies reserve the width of the longest word. */}
      {words.map((w) => (
        <span key={w} aria-hidden className="invisible col-start-1 row-start-1">
          {w}
        </span>
      ))}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          className="col-start-1 row-start-1"
          initial={reduce ? false : { opacity: 0, y: "60%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: "-60%" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
