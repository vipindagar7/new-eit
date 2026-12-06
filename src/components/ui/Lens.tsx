"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface LensProps {
  children: ReactNode;
  /** How much the lens magnifies. */
  zoomFactor?: number;
  /** Lens diameter in px. */
  lensSize?: number;
  className?: string;
  ariaLabel?: string;
}

/**
 * Magnifying lens (Magic UI "Lens" style): moving the mouse over a picture shows a round, zoomed-in view under the
 * pointer. On phones, touch and hold the picture. Use it on pictures that do not open anything when clicked.
 */
export function Lens({ children, zoomFactor = 1.8, lensSize = 170, className, ariaLabel = "Zoom area" }: LensProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const reduceMotion = useReducedMotion();

  const move = (clientX: number, clientY: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: clientX - rect.left, y: clientY - rect.top });
  };

  const mask = `radial-gradient(circle ${lensSize / 2}px at ${pos.x}px ${pos.y}px, black 100%, transparent 100%)`;

  return (
    <div
      ref={ref}
      aria-label={ariaLabel}
      className={cn("relative z-0 overflow-hidden", className)}
      onMouseEnter={(e) => {
        move(e.clientX, e.clientY);
        setHovering(true);
      }}
      onMouseLeave={() => setHovering(false)}
      onMouseMove={(e) => move(e.clientX, e.clientY)}
      onTouchStart={(e) => {
        const t = e.touches[0];
        move(t.clientX, t.clientY);
        setHovering(true);
      }}
      onTouchMove={(e) => {
        const t = e.touches[0];
        move(t.clientX, t.clientY);
      }}
      onTouchEnd={() => setHovering(false)}
      onTouchCancel={() => setHovering(false)}
    >
      {children}
      <AnimatePresence>
        {hovering && !reduceMotion && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 z-50 overflow-hidden"
            style={{ maskImage: mask, WebkitMaskImage: mask, transformOrigin: `${pos.x}px ${pos.y}px` }}
          >
            <div className="absolute inset-0" style={{ transform: `scale(${zoomFactor})`, transformOrigin: `${pos.x}px ${pos.y}px` }}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {hovering && !reduceMotion && (
        <span
          aria-hidden
          className="pointer-events-none absolute z-50 rounded-full ring-2 ring-white/80 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.55)]"
          style={{ width: lensSize, height: lensSize, left: pos.x - lensSize / 2, top: pos.y - lensSize / 2 }}
        />
      )}
    </div>
  );
}
