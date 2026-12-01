import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/** A small, fixed pseudo-random number from an index, so server and browser draw the same meteors. */
const seeded = (n: number) => {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

interface MeteorsProps {
  number?: number;
  className?: string;
}

/** Streaks falling across a box. Put it in a `relative overflow-hidden` parent; the colour is the parent's text colour. */
export function Meteors({ number = 18, className }: MeteorsProps) {
  return (
    <>
      {Array.from({ length: number }, (_, i) => (
        <span
          key={i}
          aria-hidden
          className={cn("magic-meteor", className)}
          style={
            {
              top: "-5px",
              left: `${Math.floor(seeded(i + 1) * 100)}%`,
              "--meteor-delay": `${(seeded(i + 7) * 5).toFixed(2)}s`,
              "--meteor-duration": `${(2 + seeded(i + 13) * 6).toFixed(2)}s`,
            } as CSSProperties
          }
        />
      ))}
    </>
  );
}
