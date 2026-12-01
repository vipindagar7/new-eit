import { useId, type SVGProps } from "react";
import { cn } from "@/lib/utils";

interface DotPatternProps extends SVGProps<SVGSVGElement> {
  /** Gap between dots (width, height), in px. */
  width?: number;
  height?: number;
  /** Dot radius, in px. */
  cr?: number;
}

/** A field of small dots. Fill a `relative` parent with it and set the colour with `text-*`. */
export function DotPattern({ width = 18, height = 18, cr = 1, className, ...props }: DotPatternProps) {
  const id = useId();
  return (
    <svg aria-hidden className={cn("pointer-events-none absolute inset-0 size-full fill-current text-primary/20", className)} {...props}>
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse" x={0} y={0}>
          <circle cx={cr + 1} cy={cr + 1} r={cr} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
