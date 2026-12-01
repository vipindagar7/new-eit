import { Children, type CSSProperties, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface OrbitingCirclesProps extends HTMLAttributes<HTMLDivElement> {
  /** Spin the other way. */
  reverse?: boolean;
  /** Seconds for one full turn. */
  duration?: number;
  /** Distance of the ring from the centre, in px. */
  radius?: number;
  /** Draw the thin guide ring. */
  path?: boolean;
  /** Size of each orbiting item, in px. */
  iconSize?: number;
  /** Multiplies the speed (2 = twice as fast). */
  speed?: number;
}

/**
 * Children travel round a circle at even spacing, staying upright. Put two of these (different
 * radius, one reversed) inside a relatively positioned box, with a logo or title in the middle,
 * for the classic "orbit" graphic. The item size, radius and speed are plain props; the motion is
 * pure CSS (see globals.css) and stops under prefers-reduced-motion, leaving the items on the ring.
 */
export function OrbitingCircles({ className, children, reverse, duration = 20, radius = 160, path = true, iconSize = 30, speed = 1, ...props }: OrbitingCirclesProps) {
  const items = Children.toArray(children);
  const seconds = duration / speed;
  const box = radius * 2 + iconSize;

  return (
    <div className={cn("pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2", className)} style={{ width: box, height: box }} {...props}>
      {path && (
        <svg aria-hidden className="absolute inset-0 size-full" viewBox={`0 0 ${box} ${box}`} fill="none">
          <circle cx={box / 2} cy={box / 2} r={radius} stroke="currentColor" strokeOpacity={0.12} strokeDasharray="4 6" />
        </svg>
      )}
      {items.map((child, index) => (
        <div
          key={index}
          style={
            {
              "--duration": seconds,
              "--radius": radius,
              "--angle": (360 / items.length) * index,
              "--delay": 0,
              width: iconSize,
              height: iconSize,
              marginLeft: -iconSize / 2,
              marginTop: -iconSize / 2,
            } as CSSProperties
          }
          className={cn("magic-orbit-item pointer-events-auto absolute top-1/2 left-1/2 grid place-items-center rounded-full", reverse && "magic-orbit-reverse")}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
