"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Dialog } from "radix-ui";
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { celebritiesSection } from "@/lib/data/home/celebrities";
import { useCarousel } from "@/hooks/use-carousel";
import { useMediaQuery } from "@/hooks/use-media-query";
import { easing } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { CelebrityView } from "@/types/sections";
import { SectionHeading } from "./SectionHeading";
import { SmartImage, initials } from "./SmartImage";

const pad = (value: number) => String(value).padStart(2, "0");

const glassButton =
  "grid size-12 place-items-center rounded-full border border-white/40 bg-white/25 text-white backdrop-blur-xl transition-colors hover:bg-card/45 sm:size-14";

/**
 * Celebrity Corner. One person fills the whole stage (portrait behind, name in large capitals, role in italics) and a
 * strip of portraits along the bottom lets you pick anyone. It moves on by itself; the arrows, the play / pause button
 * and the strip also drive it, and the expand button opens the full profile.
 */
export function CelebritySection({ people }: { people: CelebrityView[] }) {
  const { eyebrow, title, description, intervalMs } = celebritiesSection;
  const total = people.length;
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [openId, setOpenId] = useState<string | null>(null);
  const { rootRef, bind, ...carousel } = useCarousel<HTMLElement>({ count: Math.max(total, 1), intervalMs });

  const index = carousel.index;

  if (total === 0) return null;
  const current = people[index];
  const opened = people.find((person) => person.id === openId);

  // The side stack: everyone, starting after the featured person, at most five at a time.
  const others = people.map((person, personIndex) => ({ person, personIndex })).filter(({ personIndex }) => personIndex !== index);
  const stack = [...others.filter(({ personIndex }) => personIndex > index), ...others.filter(({ personIndex }) => personIndex < index)].slice(0, 5);

  return (
    <section
      ref={rootRef}
      {...bind}
      aria-roledescription="carousel"
      aria-label="Celebrity corner"
      data-scroll-section="celebrities"
      className="overflow-x-clip bg-card py-12 lg:py-8"
    >
      <Container className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
        {/* Featured portrait */}
        <div
          data-anim="stage"
          className="on-dark relative min-h-[26rem] overflow-hidden rounded-[2rem] bg-eit-slate/30 lg:order-1 lg:min-h-[30rem]"
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={current.id}
              className="absolute inset-0 [container-type:inline-size]"
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 1.1, ease: easing.out }}
            >
              <SmartImage image={current.photo} accent={current.accent} sizes="(min-width: 1024px) 700px, 100vw" eager={index === 0} />
            </motion.div>
          </AnimatePresence>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/25 to-primary/5" />

          <div className="absolute top-0 right-0 left-0 flex items-center justify-between gap-4 p-5 text-white">
            <p aria-hidden className="text-sm font-semibold tabular-nums tracking-widest text-white/85">
              {pad(index + 1)} / {pad(total)}
            </p>
            <div className="flex gap-2">
              {carousel.timed && (
                <button
                  type="button"
                  onClick={carousel.togglePause}
                  aria-pressed={carousel.userPaused}
                  aria-label={carousel.userPaused ? "Play celebrity slideshow" : "Pause celebrity slideshow"}
                  className={glassButton}
                >
                  {carousel.userPaused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
                </button>
              )}
              <button type="button" onClick={carousel.prev} aria-label="Previous person" className={glassButton}>
                <ChevronLeft aria-hidden className="size-4" />
              </button>
              <button type="button" onClick={carousel.next} aria-label="Next person" className={glassButton}>
                <ChevronRight aria-hidden className="size-4" />
              </button>
              <button type="button" onClick={() => setOpenId(current.id)} aria-label={`Open profile of ${current.name}`} data-cursor="Open" className={glassButton}>
                <Maximize2 aria-hidden className="size-4" />
              </button>
            </div>
          </div>

          <div className="absolute right-5 bottom-5 left-5 text-white sm:right-7 sm:bottom-7 sm:left-7" aria-live={carousel.running ? "off" : "polite"}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -14 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.55, ease: easing.out }}
              >
                {current.category && <p className="mb-2 text-xs font-bold tracking-[0.2em] text-eit-accent uppercase">{current.category}</p>}
                <h3 className="text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.02] font-extrabold tracking-[-0.03em]">{current.name}</h3>
                <p className="mt-2 text-base text-white/85 italic">{current.role}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Heading + the rest of the people as small cards */}
        <div className="flex flex-col justify-center lg:order-2">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          <ol aria-label="Choose a person" className="mt-6 grid gap-2.5">
            {stack.map(({ person, personIndex }) => (
              <li key={person.id}>
                <button
                  type="button"
                  onClick={() => carousel.goTo(personIndex)}
                  aria-label={`Show ${person.name}`}
                  className="group flex w-full items-center gap-4 rounded-2xl border border-primary/10 bg-eit-surface p-2.5 pr-4 text-left transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:bg-card hover:shadow-md"
                >
                  <span className="relative block size-14 shrink-0 overflow-hidden rounded-xl [container-type:inline-size]">
                    <SmartImage image={person.photo} accent={person.accent} label={initials(person.name)} sizes="64px" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-base font-bold text-primary">{person.name}</span>
                    <span className="block truncate text-sm text-muted-foreground italic">{person.role}</span>
                  </span>
                  <ChevronRight aria-hidden className="size-4 shrink-0 text-primary/40 transition-transform group-hover:translate-x-1" />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </Container>

      {/* Full profile */}
      <Dialog.Root open={opened !== undefined} onOpenChange={(open) => !open && setOpenId(null)}>
        <AnimatePresence>
          {opened && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  className="fixed inset-0 z-[60] bg-primary/50 backdrop-blur-md"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.3 }}
                />
              </Dialog.Overlay>
              <Dialog.Content asChild forceMount aria-describedby={undefined}>
                <motion.div
                  className="fixed inset-x-4 top-1/2 z-[61] mx-auto grid max-h-[88vh] max-w-4xl -translate-y-1/2 overflow-hidden rounded-[2rem] bg-card text-primary shadow-2xl sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 40, scale: reduceMotion ? 1 : 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : 20, scale: reduceMotion ? 1 : 0.98 }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.4, ease: easing.out }}
                >
                  <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[26rem] [container-type:inline-size]">
                    <SmartImage image={opened.photo} accent={opened.accent} label={initials(opened.name)} sizes="(min-width: 640px) 420px, 90vw" />
                  </div>
                  <div className="flex flex-col justify-center gap-4 p-7 sm:p-10">
                    {opened.category && <p className="text-xs font-bold tracking-[0.2em] text-eit-slate uppercase">{opened.category}</p>}
                    <Dialog.Title className="text-3xl font-extrabold tracking-tight sm:text-4xl">{opened.name}</Dialog.Title>
                    <p className="text-base font-medium text-eit-slate italic">{opened.role}</p>
                    {opened.bio && <p className="text-base leading-relaxed text-primary/80">{opened.bio}</p>}
                    {opened.href && (
                      <Link href={opened.href} className="inline-flex items-center gap-2 text-sm font-semibold underline decoration-eit-accent decoration-2 underline-offset-4">
                        Read more
                        <ArrowUpRight aria-hidden className="size-4" />
                      </Link>
                    )}
                  </div>
                  <Dialog.Close aria-label="Close profile" className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-card/90 text-primary shadow hover:bg-card">
                    <X aria-hidden className="size-5" />
                  </Dialog.Close>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </section>
  );
}
