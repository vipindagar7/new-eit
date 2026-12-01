import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface AnimatedGradientTextProps extends HTMLAttributes<HTMLSpanElement> {
  /** Colours of the drifting band, repeated to loop smoothly. */
  colors?: string[];
}

/** Text whose colour band slowly drifts through the letters. Keep it short: a word or a line. */
export function AnimatedGradientText({ colors = ["#17324D", "#52BCBD", "#E79BB2"], className, style, children, ...props }: AnimatedGradientTextProps) {
  const stops = [...colors, colors[0]].join(", ");
  return (
    <span className={cn("magic-gradient-text inline", className)} style={{ backgroundImage: `linear-gradient(90deg, ${stops})`, ...style } as CSSProperties} {...props}>
      {children}
    </span>
  );
}
