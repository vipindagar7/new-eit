"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, UserRound } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { clubsSection } from "@/lib/data/home/clubs";
import { cn } from "@/lib/utils";
import type { ClubView } from "@/types/sections";
import { SectionHeading } from "./SectionHeading";
import { SmartImage, initials } from "./SmartImage";

const short = (name: string) => name.replace(/\s*\(.*?\)/g, "");

/** The club's logo in a white tile; initials until a logo file is added. */
function ClubLogo({ club, className }: { club: ClubView; className?: string }) {
  return (
    <span className={cn("relative shrink-0 overflow-hidden rounded-2xl bg-white [container-type:inline-size]", className)}>
      <SmartImage image={club.logo} accent={club.accent} label={initials(short(club.name))} sizes="64px" imageClassName="object-contain p-1.5" />
    </span>
  );
}

/**
 * Clubs & Activities.
 * Large screens: photo panels side by side — the one under the pointer (or keyboard focus) opens wide and shows the
 * club's logo, line, summary and faculty coordinator; the others stay as slim photo strips with the club name.
 * Phones and tablets: the same clubs as photo cards in a swipeable row.
 */
export function ClubsSection({ clubs }: { clubs: ClubView[] }) {
  const { eyebrow, title, description, action, secondaryAction } = clubsSection;
  const [active, setActive] = useState(0);

  if (clubs.length === 0) return null;

  return (
    <section aria-label="Clubs and activities" data-scroll-section="clubs" className="overflow-x-clip bg-eit-surface py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="rounded-full">
              <Link href={action.href}>
                {action.label}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full border border-primary/25 hover:bg-primary/5">
              <Link href={secondaryAction.href}>{secondaryAction.label}</Link>
            </Button>
          </div>
        </div>

        {/* Large screens: expanding panels */}
        <ul className="mt-12 hidden h-[30rem] gap-3 lg:flex">
          {clubs.map((club, index) => {
            const open = index === active;
            return (
              <li
                key={club.id}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className={cn(
                  "relative min-w-0 overflow-hidden rounded-[1.75rem] transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none",
                  open ? "flex-[5_1_0%]" : "flex-[1_1_0%]",
                )}
              >
                <Link href={club.href ?? "/clubs"} className="group absolute inset-0 block text-white focus-visible:outline-none" aria-label={`${club.name} — view club`}>
                  <SmartImage image={club.photo} accent={club.accent} label={initials(short(club.name))} sizes="(min-width: 1024px) 50vw, 100vw" imageClassName={cn("transition-transform duration-700", open && "scale-105")} />
                  <span aria-hidden className={cn("absolute inset-0 transition-colors duration-500", open ? "bg-gradient-to-t from-black/85 via-black/35 to-transparent" : "bg-black/45 group-hover:bg-black/35")} />
                  <span aria-hidden className="absolute inset-0 rounded-[1.75rem] ring-4 ring-transparent ring-inset group-focus-visible:ring-eit-accent" />

                  {/* Closed: number and the name written upwards */}
                  <span className={cn("absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 pb-6 transition-opacity duration-300", open ? "opacity-0" : "opacity-100")}>
                    <span className="[writing-mode:vertical-rl] rotate-180 text-lg font-bold tracking-tight whitespace-nowrap">{short(club.name)}</span>
                    <span className="text-xs font-bold text-white/70 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  </span>

                  {/* Open: full details */}
                  <span className={cn("absolute inset-x-0 bottom-0 p-7 transition-[opacity,transform] duration-500", open ? "translate-y-0 opacity-100 delay-150" : "pointer-events-none translate-y-4 opacity-0")}>
                    <span className="flex items-center gap-4">
                      <ClubLogo club={club} className="size-16" />
                      <span className="min-w-0">
                        <span className="block text-2xl leading-tight font-extrabold tracking-tight">{club.name}</span>
                        {club.tagline && <span className="mt-1 block text-xs font-bold tracking-[0.16em] text-eit-accent uppercase">{club.tagline}</span>}
                      </span>
                    </span>
                    {club.summary && <span className="mt-4 line-clamp-2 max-w-xl text-sm leading-relaxed text-white/85">{club.summary}</span>}
                    <span className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      {club.coordinator ? (
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                          <UserRound aria-hidden className="size-3.5" /> Faculty coordinator: {club.coordinator}
                        </span>
                      ) : (
                        <span />
                      )}
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-eit-accent px-4 py-2 text-sm font-bold text-primary">
                        View club <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>

      {/* Phones and tablets: swipeable photo cards */}
      <ul className="mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:hidden">
        {clubs.map((club) => (
          <li key={club.id} className="w-[78%] max-w-sm shrink-0 snap-start">
            <Link href={club.href ?? "/clubs"} className="group block overflow-hidden rounded-[1.5rem] bg-card ring-1 ring-primary/10">
              <span className="relative block aspect-[4/3]">
                <SmartImage image={club.photo} accent={club.accent} label={initials(short(club.name))} sizes="80vw" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <ClubLogo club={club} className="absolute bottom-3 left-3 size-12 ring-2 ring-white" />
              </span>
              <span className="block p-5">
                <span className="block text-lg leading-snug font-bold text-primary">{club.name}</span>
                {club.tagline && <span className="mt-0.5 block text-xs font-bold tracking-wide text-primary/60 uppercase">{club.tagline}</span>}
                {club.coordinator && <span className="mt-3 block text-sm text-muted-foreground">Coordinator: {club.coordinator}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
