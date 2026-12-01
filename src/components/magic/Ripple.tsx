import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface RippleProps {
  /** Diameter of the innermost ring, in px. */
  mainCircleSize?: number;
  mainCircleOpacity?: number;
  /** How many rings. */
  numCircles?: number;
  className?: string;
}

/** Concentric rings that gently swell from the middle of the parent (`relative`, ideally `overflow-hidden`). */
export function Ripple({ mainCircleSize = 210, mainCircleOpacity = 0.22, numCircles = 7, className }: RippleProps) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 text-primary [mask-image:linear-gradient(to_bottom,white,transparent)]", className)}>
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 70;
        return (
          <span
            key={i}
            className="magic-ripple-ring"
            style={
              {
                width: size,
                height: size,
                opacity: Math.max(mainCircleOpacity - i * 0.03, 0.03),
                "--ring-delay": `${i * 0.06}s`,
                background: i === 0 ? "rgb(23 50 77 / 0.04)" : undefined,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
