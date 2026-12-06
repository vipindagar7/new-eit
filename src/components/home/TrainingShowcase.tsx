"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { centres } from "@/lib/data/centres/centres";
import type { Training, TrainingDomain } from "@/lib/data/training/training";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
import type { PartnerLogo } from "@/lib/partners";
import { SectionHeading } from "./SectionHeading";

const INTERVAL = 7000;

/**
 * Home: Training. Six domain tabs along the top; the chosen domain opens into a large coloured panel with its
 * trainings as tall cards that fly in one after another. It steps through the domains by itself (a progress bar
 * shows when the next one comes), pauses on hover or focus and with the pause button, and any tab can be picked.
 * Every card links to that training's own page, and the panel links to the lab that runs the domain.
 */
export function TrainingShowcase({ groups, logos = {} }: { groups: { domain: TrainingDomain; items: Training[] }[]; logos?: Record<string, PartnerLogo> }) {
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const running = !hovering && !userPaused && !reduce && groups.length > 1;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setIndex((value) => (value + 1) % groups.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [running, index, groups.length]);

  if (groups.length === 0) return null;
  const { domain, items } = groups[index];
  // Flagship programmes first, then the rest in data order.
  const shown = [...items].sort((a, b) => Number(b.kind === "program") - Number(a.kind === "program")).slice(0, 3);

  return (
    <section
      data-scroll-section="training"
      aria-label="Training"
      className="overflow-hidden bg-card py-12 lg:py-8"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Training" title={["“Training of the Future,", "For the Future, by the Future”"]} description="Short, hands-on trainings from our labs and industry partners, grouped by domain." />
          <div className="flex items-center gap-3">
            <Link href="/training" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white">
              All trainings
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <button
              type="button"
              onClick={() => setUserPaused((v) => !v)}
              aria-pressed={userPaused}
              aria-label={userPaused ? "Play training slideshow" : "Pause training slideshow"}
              className="grid size-10 place-items-center rounded-full border border-primary/25 text-primary hover:bg-primary/5"
            >
              {userPaused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
            </button>
          </div>
        </div>

        <div role="tablist" aria-label="Training domains" className="mt-6 flex flex-wrap gap-2">
          {groups.map((group, i) => {
            const active = i === index;
            return (
              <button
                key={group.domain.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setIndex(i)}
                className={cn(
                  "relative overflow-hidden rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                  active ? "border-primary bg-primary text-white" : "border-primary/15 bg-card text-primary hover:bg-eit-surface",
                )}
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: group.domain.accent }} />
                  {group.domain.name}
                </span>
                {active && running && (
                  <motion.span
                    key={`${index}-bar`}
                    aria-hidden
                    className="absolute bottom-0 left-0 h-0.5 bg-eit-accent"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: INTERVAL / 1000, ease: "linear" }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="light-ctx relative mt-5 overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-9" style={{ backgroundColor: domain.accent }}>
          <span aria-hidden className="absolute -top-24 -right-16 size-72 rounded-full bg-card/35" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={domain.id}
              className="relative grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2.2fr)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.3 }}
            >
              <div className="flex flex-col justify-between gap-5 text-primary">
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-primary/60 uppercase">Domain {String(index + 1).padStart(2, "0")} / {String(groups.length).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.05] font-extrabold tracking-tight">{domain.name}</h3>
                  <p className="mt-3 text-base leading-relaxed text-primary/75">{domain.blurb}</p>
                </div>
                <Link href={`/centres/${domain.centre}`} className="inline-flex w-fit items-center gap-2 text-sm font-semibold underline decoration-primary/50 decoration-2 underline-offset-4">
                  Visit the lab
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>

              <ul className="grid gap-4 sm:grid-cols-3">
                {shown.map((training, i) => (
                  <motion.li
                    key={training.id}
                    initial={reduce ? false : { opacity: 0, y: 40, rotate: i % 2 ? 3 : -3 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.1 + i * 0.1 }}
                    className="group relative flex flex-col rounded-3xl bg-card p-5 shadow-[0_20px_40px_-28px_rgba(23,50,77,0.6)] transition-transform hover:-translate-y-1.5"
                  >
                    <span className="inline-flex w-fit items-center rounded-full bg-eit-surface px-2.5 py-1 text-xs font-bold text-primary">
                      {training.kind === "program" ? "Flagship programme" : training.group ?? (training.kind === "certification" ? "Certification" : "Course")}
                    </span>
                    <h4 className="mt-4 text-lg leading-tight font-extrabold tracking-tight text-primary">
                      <Link href={`/training/${training.slug}`} className="after:absolute after:inset-0">
                        {training.title}
                      </Link>
                    </h4>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{training.summary}</p>
                    <p className="mt-auto flex items-center justify-between gap-2 pt-4 text-sm font-medium text-primary/75">
                      <ProviderMark provider={training.provider ?? centres.find((c) => c.slug === training.centre)?.partner} logos={logos} />
                      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                    </p>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}

/** The provider's logo when it is a listed partner, otherwise its name. */
function ProviderMark({ provider, logos }: { provider?: string; logos: Record<string, PartnerLogo> }) {
  if (!provider) return <span />;
  const hit = logos[provider];
  if (!hit) return <span className="truncate">{provider}</span>;
  return (
    <span className="inline-flex h-9 max-w-[9rem] items-center rounded-lg bg-white px-2 ring-1 ring-primary/10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={hit.logo} alt={`${hit.name} logo`} className="max-h-6 max-w-full object-contain" loading="lazy" />
    </span>
  );
}
