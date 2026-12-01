"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import { SmartImage } from "@/components/home/SmartImage";
import type { CentreView } from "@/types/sections";
import { cn } from "@/lib/utils";

interface LabsExplorerProps {
  labs: CentreView[];
  domains: { id: string; name: string; accent: string }[];
  /** Number of trainings per lab slug. */
  trainingCounts: Record<string, number>;
}

/**
 * "Explore all labs": a search box, a row of domain filters and a grid of lab cards that rearranges as you filter.
 * Every card is a link to that lab's own page. The filters and search work without any server round trip.
 */
export function LabsExplorer({ labs, domains, trainingCounts }: LabsExplorerProps) {
  const [domain, setDomain] = useState<string>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return labs.filter(
      (lab) => (domain === "all" || lab.domain === domain) && (!q || `${lab.name} ${lab.tagline ?? ""} ${lab.summary ?? ""}`.toLowerCase().includes(q)),
    );
  }, [labs, domain, query]);

  const partnerLabs = visible.filter((lab) => lab.sections?.length);
  const otherLabs = visible.filter((lab) => !lab.sections?.length);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: labs.length };
    for (const lab of labs) if (lab.domain) map[lab.domain] = (map[lab.domain] ?? 0) + 1;
    return map;
  }, [labs]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter labs by domain" className="flex flex-wrap gap-2">
          {[{ id: "all", name: "All labs", accent: "#17324D" }, ...domains.filter((d) => (counts[d.id] ?? 0) > 0)].map((item) => {
            const active = domain === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setDomain(item.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                  active ? "border-primary bg-primary text-white" : "border-primary/15 bg-card text-primary hover:bg-eit-surface",
                )}
              >
                <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: item.accent }} />
                {item.name}
                <span className={cn("text-xs font-medium", active ? "text-white/70" : "text-primary/50")}>{counts[item.id] ?? 0}</span>
              </button>
            );
          })}
        </div>
        <label className="relative block w-full lg:w-72">
          <span className="sr-only">Search labs</span>
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-primary/50" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search labs"
            className="h-11 w-full rounded-full border border-primary/15 bg-card pr-4 pl-11 text-sm text-primary outline-none placeholder:text-primary/45 focus:border-primary/50"
          />
        </label>
      </div>

      <p aria-live="polite" className="mt-5 text-sm text-muted-foreground">
        Showing {visible.length} of {labs.length} labs
      </p>

      {partnerLabs.length > 0 && (
        <section aria-labelledby="partner-labs" className="mt-8">
          <div className="mb-5 flex items-end justify-between gap-3">
            <h3 id="partner-labs" className="text-2xl font-extrabold tracking-tight text-primary">
              Industry partner labs
            </h3>
            <p className="text-sm text-muted-foreground">With Intel, Microsoft, Cisco, IBM, NASSCOM, Salesforce, Orangewood and Pearson</p>
          </div>
          <motion.ul layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {partnerLabs.map((lab, index) => {
                const count = lab.slug ? (trainingCounts[lab.slug] ?? 0) : 0;
                return (
                  <motion.li
                    key={lab.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 220, damping: 26, delay: Math.min(index, 8) * 0.04 }}
                  >
                    <Link
                      href={lab.href || `/centres/${lab.slug}`}
                      className="light-ctx group relative flex h-full min-h-[19rem] flex-col overflow-hidden rounded-[1.75rem] p-6 text-primary transition-transform duration-300 hover:-translate-y-1.5 sm:p-7"
                      style={{ backgroundColor: lab.accent }}
                    >
                      <span aria-hidden className="pointer-events-none absolute -right-10 -bottom-10 size-48 rounded-full bg-white/35 transition-transform duration-500 group-hover:scale-125" />
                      <div className="relative flex items-start justify-between gap-3">
                        <span className="rounded-full bg-white/70 px-3 py-1 text-[0.6875rem] font-bold tracking-[0.14em] uppercase">Industry lab</span>
                        <span aria-hidden className="grid size-10 place-items-center rounded-full bg-primary text-white transition-transform group-hover:rotate-45">
                          <ArrowUpRight className="size-4" />
                        </span>
                      </div>
                      <p className="relative mt-6 text-[clamp(2.4rem,4.2vw,3.4rem)] leading-none font-black tracking-tight">{lab.partner ?? lab.name}</p>
                      <h4 className="relative mt-3 text-lg leading-snug font-extrabold">{lab.name}</h4>
                      {lab.summary && <p className="relative mt-2 text-sm leading-relaxed text-primary/80">{lab.summary}</p>}
                      <div className="relative mt-auto flex items-center justify-between gap-3 pt-6 text-sm font-bold">
                        <span className="rounded-full bg-white/70 px-3 py-1 tabular-nums">
                          {count} {count === 1 ? "training" : "trainings"}
                        </span>
                        <span className="inline-flex items-center gap-1.5 underline decoration-primary/40 decoration-2 underline-offset-4">Open lab</span>
                      </div>
                    </Link>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
        </section>
      )}

      {otherLabs.length > 0 && (
        <section aria-labelledby="more-labs" className="mt-12">
          <h3 id="more-labs" className="mb-5 text-2xl font-extrabold tracking-tight text-primary">
            More labs
          </h3>
          <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {otherLabs.map((lab, index) => (
                <motion.li
                  key={lab.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 220, damping: 26, delay: Math.min(index, 8) * 0.03 }}
                >
                  <Link
                    href={lab.href || `/centres/${lab.slug}`}
                    className="group relative block overflow-hidden rounded-[1.5rem] bg-primary text-white shadow-[0_24px_44px_-30px_rgba(23,50,77,0.7)] transition-transform duration-300 hover:-translate-y-1.5"
                  >
                    <div className="relative aspect-[5/4] [container-type:inline-size]">
                      <SmartImage image={lab.image} accent={lab.accent} label={String(index + 1).padStart(2, "0")} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" imageClassName="transition-transform duration-700 group-hover:scale-105" />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
                      <span aria-hidden className="absolute top-3.5 right-3.5 grid size-8 place-items-center rounded-full bg-card/90 text-primary transition-transform group-hover:rotate-45">
                        <ArrowUpRight className="size-4" />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 p-4">
                        <h4 className="text-base leading-tight font-extrabold tracking-tight">{lab.name}</h4>
                        {lab.tagline && <p className="mt-1 line-clamp-2 text-xs text-white/80">{lab.tagline}</p>}
                      </div>
                    </div>
                    <span aria-hidden className="block h-1.5" style={{ backgroundColor: lab.accent }} />
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </section>
      )}

      {visible.length === 0 && <p className="mt-10 rounded-2xl border border-dashed border-primary/25 p-8 text-center text-muted-foreground">No lab matches. Try another word or domain.</p>}
    </div>
  );
}
