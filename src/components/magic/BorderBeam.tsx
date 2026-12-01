import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface BorderBeamProps {
  /** Length of the streak, in px. */
  size?: number;
  /** Seconds for one lap. */
  duration?: number;
  /** Starts the lap part-way round, in seconds, so several beams can be staggered. */
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  /** Thickness of the lit border, in px. */
  borderWidth?: number;
  className?: string;
}

/**
 * A light streak that runs round the edge of its parent. The parent needs `relative` and a border
 * radius (the beam copies it). Drop it inside a card, button or image.
 */
export function BorderBeam({ size = 60, duration = 8, delay = 0, colorFrom = "#52BCBD", colorTo = "#17324D", borderWidth = 1.5, className }: BorderBeamProps) {
  return (
    <div
      aria-hidden
      className={cn("magic-beam", className)}
      style={
        {
          "--beam-size": size,
          "--beam-duration": duration,
          "--beam-delay": delay,
          "--beam-from": colorFrom,
          "--beam-to": colorTo,
          "--beam-width": borderWidth,
          "--beam-anchor": 90,
        } as CSSProperties
      }
    />
  );
}
