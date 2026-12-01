"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ParticlesProps {
  /** How many dots. */
  quantity?: number;
  /** Dot colour as a hex code. */
  color?: string;
  size?: number;
  /** Drift speed (1 = gentle). */
  speed?: number;
  /** Dots lean away from the pointer by this much (0 = off). */
  pointer?: number;
  className?: string;
}

/**
 * Floating dots on a canvas that fill their parent (`relative`). Dots drift slowly and shy away
 * from the pointer. Pauses when scrolled out of view and when the tab is hidden; with reduced
 * motion it draws one still frame.
 */
export function Particles({ quantity = 70, color = "#52BCBD", size = 1.6, speed = 1, pointer = 12, className }: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const mouse = { x: -9999, y: -9999 };
    type Dot = { x: number; y: number; vx: number; vy: number; r: number; a: number };
    let dots: Dot[] = [];
    let raf = 0;
    let visible = true;

    const rgb = (() => {
      const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color);
      return m ? `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}` : "82, 188, 189";
    })();

    const resize = () => {
      const r = parent.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = Array.from({ length: quantity }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25 * speed,
        vy: (Math.random() - 0.5) * 0.25 * speed,
        r: size * (0.6 + Math.random() * 0.8),
        a: 0.25 + Math.random() * 0.6,
      }));
    };

    const draw = (move: boolean) => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        if (move) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0) d.x = w;
          if (d.x > w) d.x = 0;
          if (d.y < 0) d.y = h;
          if (d.y > h) d.y = 0;
        }
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const push = pointer > 0 && dist < 90 ? ((90 - dist) / 90) * pointer : 0;
        const px = dist > 0 ? d.x + (dx / dist) * push : d.x;
        const py = dist > 0 ? d.y + (dy / dist) * push : d.y;
        ctx.beginPath();
        ctx.arc(px, py, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${d.a})`;
        ctx.fill();
      }
    };

    const loop = () => {
      if (visible && !document.hidden) draw(true);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    intersection.observe(parent);

    if (reduce) {
      draw(false);
    } else {
      raf = requestAnimationFrame(loop);
      parent.addEventListener("pointermove", onMove);
      parent.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, [quantity, color, size, speed, pointer, reduce]);

  return <canvas ref={canvasRef} aria-hidden className={cn("pointer-events-none absolute inset-0 size-full", className)} />;
}
