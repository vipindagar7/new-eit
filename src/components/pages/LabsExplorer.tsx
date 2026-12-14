"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { SmartImage } from "@/components/home/SmartImage";
import type { CentreView } from "@/types/sections";
import { cn } from "@/lib/utils";

interface LabsExplorerProps {
  labs: CentreView[];
  domains: { id: string; name: string; accent: string }[];
  /** Number of trainings per lab slug. */
  trainingCounts: Record<string, number>;
  /** Labs that list a certification (shown instead of "0 trainings" when a lab has no training yet). */
  certified?: string[];
}

/**
 * "Explore all labs": a search box, a row of domain filters and a grid of lab cards that rearranges as you filter.
 * Every card is a link to that lab's own page. The filters and search work without any server round trip.
 */
export function LabsExplorer({ labs, domains, trainingCounts, certified = [] }: LabsExplorerProps) {
  const [domain, setDomain] = useState<string>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return labs.filter(
      (lab) => (domain === "all" || lab.domain === domain) && (!q || `${lab.name} ${lab.tagline ?? ""} ${lab.summary ?? ""}`.toLowerCase().includes(q)),
    );
  }, [labs, domain, query]);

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

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((lab) => (
          <li key={lab.id} className="animate-in fade-in duration-300">
            <LabCard lab={lab} count={lab.slug ? (trainingCounts[lab.slug] ?? 0) : 0} certified={!!lab.slug && certified.includes(lab.slug)} />
          </li>
        ))}
      </ul>

      {visible.length === 0 && <p className="mt-10 rounded-2xl border border-dashed border-primary/25 p-8 text-center text-muted-foreground">No lab matches. Try another word or domain.</p>}
    </div>
  );
}

/** One lab: its logo on white at the top, then the name and summary on the lab's colour. Labs without details say so and are not links. */
function LabCard({ lab, count, certified }: { lab: CentreView; count: number; certified: boolean }) {
  const body = (
    <>
      <div className="relative h-32 bg-white px-8 py-5 [container-type:inline-size]">
        {lab.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={lab.logo} alt={`${lab.partner ?? lab.name} logo`} className="size-full object-contain" loading="lazy" />
        ) : lab.image ? (
          <div className="relative size-full overflow-hidden rounded-xl">
            <SmartImage image={lab.image} accent={lab.accent} label={lab.name.slice(0, 2).toUpperCase()} sizes="30vw" />
          </div>
        ) : (
          <span className="grid size-full place-items-center text-2xl font-black tracking-tight text-primary">{lab.partner ?? lab.name}</span>
        )}
      </div>
      <div className="light-ctx flex flex-1 flex-col p-5 text-primary" style={{ backgroundColor: lab.accent }}>
        <h4 className="text-lg leading-snug font-extrabold">{lab.name}</h4>
        {lab.summary && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-primary/80">{lab.summary}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm font-bold">
          {lab.comingSoon ? (
            <span className="rounded-full bg-white/70 px-3 py-1">Details coming soon</span>
          ) : (
            <>
              <span className="rounded-full bg-white/70 px-3 py-1 tabular-nums">
                {count === 0 && certified ? "Certification" : `${count} ${count === 1 ? "training" : "trainings"}`}
              </span>
              <span className="inline-flex items-center gap-1.5 underline decoration-primary/40 decoration-2 underline-offset-4">
                Open lab
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:rotate-45" />
              </span>
            </>
          )}
        </div>
      </div>
    </>
  );
  const shell = "group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-primary/10 shadow-[0_24px_44px_-34px_rgba(23,50,77,0.7)]";
  return lab.comingSoon || !(lab.href || lab.slug) ? (
    <div className={shell}>{body}</div>
  ) : (
    <Link href={lab.href || `/centres/${lab.slug}`} className={cn(shell, "transition-transform duration-300 hover:-translate-y-1.5")}>
      {body}
    </Link>
  );
}
