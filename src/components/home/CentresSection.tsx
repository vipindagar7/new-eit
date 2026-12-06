"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { RichHtml } from "@/components/ui/RichHtml";
import { centresSection } from "@/lib/data/home/centres";
import { cn } from "@/lib/utils";
import type { CentreView } from "@/types/sections";
import { SectionHeading } from "./SectionHeading";
import { SmartImage } from "./SmartImage";

const pad = (value: number) => String(value).padStart(2, "0");

/** Where badge `index` of `total` sits on a ring of the given radius (percent of the stage), from 12 o'clock, clockwise. */
function ringPosition(index: number, total: number, radius: number) {
  const angle = (-90 + (360 / total) * index) * (Math.PI / 180);
  return { left: `${50 + radius * Math.cos(angle)}%`, top: `${50 + radius * Math.sin(angle)}%` };
}

const SPIN_SECONDS = 56;

/**
 * Centres of Excellence as an orbit ("The Magnificent 07"). Every centre starts out on the OUTER ring,
 * flies in to the INNER orbit and then keeps circling the middle circle, each badge staying upright as the
 * whole ring turns. Hovering or focusing the stage pauses the motion so a badge can be read and clicked;
 * the middle circle then shows that centre's name, summary and link. Every badge is a real link.
 *
 * With reduced motion the badges are placed on the inner orbit and do not move. Below the `md` breakpoint
 * the orbit becomes a two-column grid of the same badges.
 */
export function CentresSection({ centres, variant = "ring" }: { centres: CentreView[]; variant?: "ring" | "grid" }) {
  const { eyebrow, title, description, lead, action } = centresSection;
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const total = centres.length;
  if (total === 0) return null;
  if (variant === "grid") return <CentresGrid centres={centres} />;

  const current = active !== null ? centres[active] : null;
  const crowded = total > 8;
  const outer = 47;
  const inner = crowded ? 37 : 35;
  const badgeWidth = crowded ? "w-[15%]" : "w-[19%]";

  return (
    <section data-scroll-section="centres" aria-label="Centres of Excellence" className="overflow-hidden bg-eit-wash-mint py-12 text-primary lg:py-16">
      <Container className="grid items-center gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="max-w-xl">
          <SectionHeading eyebrow={eyebrow} title={title} lead={lead} description={description} />
          <ul className="mt-6 hidden flex-wrap gap-2 md:flex">
            {centres.map((centre, index) => (
              <li key={centre.id}>
                <Link
                  href={centre.href || "/centres"}
                  onMouseEnter={() => setActive(index)}
                  onMouseLeave={() => setActive(null)}
                  className="inline-flex items-center gap-2 rounded-full border bg-card/80 px-3 py-1.5 text-sm font-semibold transition-colors hover:bg-card"
                  style={{ borderColor: centre.accent }}
                >
                  <span className="text-xs tabular-nums text-primary/55">{pad(index + 1)}</span>
                  {centre.name}
                </Link>
              </li>
            ))}
          </ul>
          {action && (
            <Link href={action.href} className="group mt-6 hidden items-center gap-2 text-base font-semibold md:inline-flex">
              {action.label}
              <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>

        <div
          className="group/stage relative mx-auto aspect-square w-full max-w-[44rem] md:max-h-[calc(100dvh-9rem)]"
          onMouseLeave={() => setActive(null)}
        >
          {/* The two orbit guides and the middle circle (wide screens only). */}
          <span aria-hidden className="absolute inset-[3%] hidden rounded-full border border-dashed border-primary/20 md:block" />
          <span aria-hidden className="absolute inset-[15%] hidden rounded-full border border-primary/10 md:block" />
          <div
            className="absolute top-1/2 left-1/2 hidden aspect-square w-[36%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-card p-[3%] text-center shadow-[0_22px_50px_-28px_rgba(23,50,77,0.6)] ring-[10px] ring-eit-accent/25 md:grid"
            aria-live="polite"
          >
            {current ? (
              <div className="flex flex-col items-center gap-1.5">
                <p className="text-[clamp(0.95rem,1.6vw,1.3rem)] leading-tight font-extrabold tracking-tight">{current.name}</p>
                <RichHtml html={current.summary} className="line-clamp-3 text-xs leading-snug text-primary/70 lg:text-sm" />
                {current.href && (
                  <Link href={current.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
                    Explore
                    <ArrowRight aria-hidden className="size-4" />
                  </Link>
                )}
              </div>
            ) : (
              <p className="text-[clamp(1rem,2.2vw,1.8rem)] leading-[0.95] font-extrabold tracking-tight uppercase">
                The
                <span className="block">Magnificent</span>
                <span className="block text-[1.6em] text-primary">{pad(total)}</span>
              </p>
            )}
          </div>

          <div
            className="absolute inset-0 hidden md:block group-hover/stage:[animation-play-state:paused] group-focus-within/stage:[animation-play-state:paused]"
            style={reduce ? undefined : { animation: `orbit-spin ${SPIN_SECONDS}s linear infinite` }}
          >
            {centres.map((centre, index) => {
              const start = ringPosition(index, total, outer);
              const end = ringPosition(index, total, inner);
              const isActive = active === index;
              return (
                <motion.div
                  key={centre.id}
                  className={cn("absolute -translate-x-1/2 -translate-y-1/2", badgeWidth)}
                  initial={reduce ? end : { ...start, opacity: 0, scale: 0.4 }}
                  animate={{ ...end, opacity: 1, scale: 1 }}
                  transition={reduce ? { duration: 0 } : { duration: 1.5, delay: 0.15 + index * 0.13, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div
                    className="group/badge group-hover/stage:[animation-play-state:paused] group-focus-within/stage:[animation-play-state:paused]"
                    style={reduce ? undefined : { animation: `orbit-spin ${SPIN_SECONDS}s linear infinite reverse` }}
                  >
                    <Link
                      href={centre.href || "/centres"}
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      onBlur={() => setActive(null)}
                      aria-label={centre.name}
                      className={cn(
                        "relative block aspect-square w-full rounded-[30%] border-[3px] bg-card p-1.5 outline-none transition-all duration-300 ease-out motion-reduce:transition-none",
                        "hover:z-10 hover:scale-110 focus-visible:z-10 focus-visible:scale-110 focus-visible:ring-4 focus-visible:ring-primary/30",
                        "shadow-[0_14px_30px_-20px_rgba(23,50,77,0.6)] hover:shadow-[0_22px_40px_-18px_rgba(23,50,77,0.65)]",
                        isActive && "z-10 scale-110",
                      )}
                      style={{ borderColor: centre.accent }}
                    >
                      <span className="relative block size-full overflow-hidden rounded-[26%] [container-type:inline-size]">
                        <CentreArt centre={centre} label={pad(index + 1)} sizes="12rem" />
                      </span>
                      <span
                        aria-hidden
                        className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full border-2 bg-card text-[0.7rem] font-extrabold tabular-nums"
                        style={{ borderColor: centre.accent }}
                      >
                        {pad(index + 1)}
                      </span>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Small screens: a plain grid. */}
          <ol className="grid grid-cols-2 gap-4 md:hidden">
            {centres.map((centre, index) => (
              <li key={centre.id}>
                <Link href={centre.href || "/centres"} className="group block">
                  <span
                    className="relative block aspect-square w-full rounded-[30%] border-[3px] bg-card p-1.5 shadow-[0_14px_30px_-20px_rgba(23,50,77,0.6)]"
                    style={{ borderColor: centre.accent }}
                  >
                    <span className="relative block size-full overflow-hidden rounded-[26%] [container-type:inline-size]">
                      <CentreArt centre={centre} label={pad(index + 1)} sizes="45vw" />
                    </span>
                  </span>
                  {/* The name sits under the picture, not on it, so it stays readable on small screens. */}
                  <span className="mt-2.5 block text-center text-sm leading-snug font-bold text-primary">{centre.partner ?? centre.name}</span>
                  <span className="block text-center text-xs leading-snug text-muted-foreground">{centre.partner ? centre.name.replace(/^.*?\((.*)\)$/, "$1") : ""}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/** The plain alternative to the ring: a responsive grid of cards, each with the centre's picture, name, summary and link. */
function CentresGrid({ centres }: { centres: CentreView[] }) {
  const { eyebrow, title, description, lead } = centresSection;
  return (
    <section data-scroll-section="centres" aria-label="Centres of Excellence" className="overflow-hidden bg-eit-wash-mint py-12 text-primary lg:py-16">
      <Container>
        <div className="max-w-2xl">
          <SectionHeading eyebrow={eyebrow} title={title} lead={lead} description={description} />
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {centres.map((centre, index) => (
            <li key={centre.id}>
              <Link
                href={centre.href || "/centres"}
                className="group block h-full overflow-hidden rounded-2xl border-t-4 bg-card shadow-[0_14px_30px_-22px_rgba(23,50,77,0.55)] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none"
                style={{ borderColor: centre.accent }}
              >
                <span className="relative block aspect-[16/10] overflow-hidden">
                  <SmartImage image={centre.image} accent={centre.accent} label={pad(index + 1)} sizes="(min-width: 1024px) 24rem, 90vw" />
                </span>
                <span className="block p-5">
                  <span className="block text-lg font-extrabold tracking-tight">{centre.name}</span>
                  <RichHtml html={centre.summary} className="mt-1 line-clamp-3 text-sm text-primary/70" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** A lab's logo on white when it has one, otherwise its photo. */
function CentreArt({ centre, label, sizes }: { centre: CentreView; label: string; sizes: string }) {
  if (centre.logo) {
    return (
      <span className="grid size-full place-items-center bg-white p-[14%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={centre.logo} alt={`${centre.partner ?? centre.name} logo`} className="size-full object-contain" loading="lazy" />
      </span>
    );
  }
  return <SmartImage image={centre.image} accent={centre.accent} label={label} sizes={sizes} />;
}
