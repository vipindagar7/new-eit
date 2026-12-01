import type { ButtonHTMLAttributes, CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  shimmerColor?: string;
  /** Seconds for one sweep. */
  speed?: number;
  /** Fill of the button face. */
  background?: string;
  borderRadius?: string;
  /** How far the sweep shows around the edge, in px. */
  edge?: number;
}

/** A button with a light that sweeps round its edge. Same props as a normal `<button>`. */
export function ShimmerButton({ shimmerColor = "#ffffff", speed = 3, background = "var(--primary)", borderRadius = "9999px", edge = 2, className, children, style, ...props }: ShimmerButtonProps) {
  return (
    <button
      className={cn("magic-shimmer group inline-flex cursor-pointer items-center justify-center px-6 py-3 text-base font-semibold whitespace-nowrap text-white transition-transform duration-300 ease-out hover:scale-[1.03] active:translate-y-px focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none", className)}
      style={
        {
          "--shimmer-color": shimmerColor,
          "--shimmer-speed": speed,
          "--shimmer-bg": background,
          "--shimmer-radius": borderRadius,
          "--shimmer-edge": edge,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <span aria-hidden className="magic-shimmer-track">
        <span className="magic-shimmer-slide">
          <span className="magic-shimmer-spin" />
        </span>
      </span>
      <span aria-hidden className="magic-shimmer-face" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
