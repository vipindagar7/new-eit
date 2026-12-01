"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { placementsSection } from "@/data/home/placements";
import { useCarousel } from "@/hooks/use-carousel";
import { useMediaQuery } from "@/hooks/use-media-query";
import { easing } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { RecruiterView, StatView, StoryView } from "@/types/sections";
import { CarouselControls, SlideProgress } from "./CarouselControls";
import { Marquee } from "./Marquee";
import { SectionHeading } from "./SectionHeading";
import { SmartImage, initials } from "./SmartImage";

const pad = (value: number) => String(value).padStart(2, "0");

interface PlacementsSectionProps {
  stories: StoryView[];
  stats: StatView[];
  recruiters: RecruiterView[];
}

/**
 * Placements & Achievements, built to sit on one screen.
 * Left: heading and the big placement figures. Right: one student's story (portrait, name, company) that moves
 * on by itself, with a thumbnail strip, arrows and pause. Bottom: a ticker of recruiters. Empty parts do not render.
 */
export function PlacementsSection({ stories, stats, recruiters }: PlacementsSectionProps) {
  const { eyebrow, title, description, intervalMs, action, secondaryAction } = placementsSection;
  const total = stories.length;
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [tickerPaused, setTickerPaused] = useState(false);
  const { rootRef, bind, ...carousel } = useCarousel<HTMLElement>({ count: Math.max(total, 1), intervalMs });

  if (total === 0) return null;
  const current = stories[carousel.index];

  return (
    <section ref={rootRef} {...bind} aria-roledescription="carousel" aria-label="Placement stories" data-scroll-section="placements" className="overflow-x-clip bg-card py-12 lg:py-8">
      <Container className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        {/* Figures */}
        <div className="flex flex-col justify-center">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          {stats.length > 0 && (
            <dl className="mt-7 grid grid-cols-2 gap-3">
              {stats.slice(0, 4).map((stat, index) => (
                <div
                  key={stat.id}
                  className={cn(
                    "rounded-2xl p-5 text-primary",
                    ["bg-eit-mist", "bg-[#F6EBD7]", "bg-[#E4EFE6]", "bg-[#EADFF0]"][index % 4],
                  )}
                >
                  <dd className="text-[clamp(2.25rem,4.4vw,4rem)] leading-none font-extrabold tracking-[-0.05em]">{stat.value}</dd>
                  <dt className="mt-2 text-sm font-semibold">
                    {stat.label}
                    {stat.note && <span className="block text-xs font-normal text-primary/60">{stat.note}</span>}
                  </dt>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            {action && (
              <Button asChild className="rounded-full">
                <Link href={action.href}>
                  {action.label}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            )}
            <Button asChild variant="ghost" className="rounded-full border border-primary/25 hover:bg-primary/5">
              <Link href={secondaryAction.href}>{secondaryAction.label}</Link>
            </Button>
          </div>
        </div>

        {/* Story card */}
        <div className="relative flex min-h-[22rem] overflow-hidden rounded-[2rem] bg-primary text-white lg:min-h-[26rem]">
          <AnimatePresence initial={false}>
            <motion.div
              key={current.id}
              className="absolute inset-0 [container-type:inline-size]"
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.9, ease: easing.out }}
            >
              <SmartImage image={current.photo} accent={current.accent} label={initials(current.name)} sizes="(min-width: 1024px) 45vw, 100vw" />
            </motion.div>
          </AnimatePresence>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-primary via-primary/55 to-primary/5" />

          <div className="relative z-10 flex w-full flex-col justify-between p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold tabular-nums text-white/80">
                {pad(carousel.index + 1)} / {pad(total)}
              </p>
              <CarouselControls
                label="story"
                onPrev={carousel.prev}
                onNext={carousel.next}
                onTogglePause={carousel.togglePause}
                userPaused={carousel.userPaused}
                timed={carousel.timed}
              />
            </div>

            <div>
              <div aria-live={carousel.running ? "off" : "polite"} className="min-h-[8.5rem]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
                    transition={{ duration: reduceMotion ? 0.01 : 0.45, ease: easing.out }}
                  >
                    <p className="inline-flex items-center gap-2 rounded-full bg-card px-3.5 py-1 text-sm font-bold text-primary">
                      <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: current.accent }} />
                      {current.company}
                    </p>
                    <h3 className="mt-3 text-[clamp(1.8rem,3.2vw,2.8rem)] leading-none font-extrabold tracking-[-0.04em]">{current.name}</h3>
                    <p className="mt-2 text-base font-medium text-white/85">{[current.role, current.batch].filter(Boolean).join(" · ")}</p>
                    {current.story && <p className="mt-2 line-clamp-2 max-w-md text-sm text-white/75">{current.story}</p>}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <ol aria-label="Choose a student" className="-my-1 flex min-w-0 gap-2 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {stories.map((story, index) => {
                    const isActive = index === carousel.index;
                    return (
                      <li key={story.id} className="shrink-0">
                        <button
                          type="button"
                          onClick={() => carousel.goTo(index)}
                          aria-label={`Show ${story.name}, ${story.company}`}
                          aria-current={isActive ? "true" : undefined}
                          className={cn(
                            "relative block h-12 w-10 overflow-hidden rounded-lg border-2 transition-all [container-type:inline-size]",
                            isActive ? "scale-105 border-white" : "border-transparent opacity-65 hover:opacity-100",
                          )}
                        >
                          <SmartImage image={story.photo} accent={story.accent} label={initials(story.name)} sizes="48px" />
                        </button>
                      </li>
                    );
                  })}
                </ol>
                <SlideProgress className="max-w-[9rem]" />
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Recruiters */}
      {recruiters.length > 0 && (
        <div className="mt-8 lg:mt-6">
          <Container className="mb-3 flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-muted-foreground">Our recruiters</p>
            <button
              type="button"
              onClick={() => setTickerPaused((value) => !value)}
              aria-pressed={tickerPaused}
              className="text-xs font-medium text-muted-foreground hover:text-primary"
            >
              {tickerPaused ? "Play ticker" : "Pause ticker"}
            </button>
          </Container>
          <Marquee seconds={38} paused={tickerPaused}>
            {recruiters.map((recruiter) => (
              <span
                key={recruiter.id}
                className="mr-3 grid h-12 w-40 shrink-0 place-items-center rounded-xl border border-primary/10 bg-eit-surface px-4 text-sm font-semibold text-primary/70"
              >
                {recruiter.logo?.ready ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={recruiter.logo.src} alt={recruiter.logo.alt} className="max-h-8 w-auto object-contain" loading="lazy" />
                ) : (
                  recruiter.name
                )}
              </span>
            ))}
          </Marquee>
        </div>
      )}
    </section>
  );
}
