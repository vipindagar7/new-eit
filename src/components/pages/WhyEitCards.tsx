"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { RichHtml } from "@/components/ui/RichHtml";
import type { WhyEitPoint } from "@/types/data/home/whyEit";
import { cn } from "@/lib/utils";

const pad = (value: number) => String(value).padStart(2, "0");

interface WhyEitCardsProps {
  points: WhyEitPoint[];
  /** How many cards show before the "Show all" button. Defaults to 6. */
  initialVisible?: number;
  /** Cards per row on wide screens. */
  columns?: 2 | 3;
  className?: string;
}

/**
 * The "Why EIT" cards: a grid of pastel cards. Each card's colour is its own `accent`; everything is readable
 * at once (a big number, the title, the text and a "Read more" link), so nothing is hidden behind a click.
 * Only the first `initialVisible` cards show at first and the rest sit behind "Show all" (they stay in the page's HTML).
 */
export function WhyEitCards({ points, initialVisible = 6, columns = 3, className }: WhyEitCardsProps) {
  const [showAll, setShowAll] = useState(false);
  const hiddenCount = Math.max(points.length - initialVisible, 0);

  return (
    <div className={className}>
      <ol className={cn("grid gap-4 sm:grid-cols-2", columns === 3 && "lg:grid-cols-3")}>
        {points.map((point, index) => {
          const extra = index >= initialVisible;
          return (
            <li key={point.id} hidden={extra && !showAll} data-anim="card" className="flex">
              <article
                className="light-ctx group relative flex w-full flex-col overflow-hidden rounded-3xl p-6 text-primary shadow-[0_1px_0_rgba(23,50,77,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(23,50,77,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                style={{ backgroundColor: point.accent }}
              >
                <span aria-hidden className="pointer-events-none absolute -top-3 -right-1 text-[6.5rem] leading-none font-black tracking-tighter text-white/40 tabular-nums select-none">
                  {pad(index + 1)}
                </span>
                <span aria-hidden className="relative grid size-10 place-items-center rounded-full bg-white/70 text-sm font-extrabold tabular-nums">
                  {pad(index + 1)}
                </span>
                <h3 className="relative mt-5 text-xl leading-snug font-extrabold tracking-tight">{point.title}</h3>
                <RichHtml html={point.body} className="relative mt-2 text-[0.9375rem] leading-relaxed text-primary/80" />
                {point.href && (
                  <Link href={point.href} className="relative mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold underline decoration-primary/40 decoration-2 underline-offset-4">
                    Read more
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
              </article>
            </li>
          );
        })}
      </ol>

      {hiddenCount > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-primary/25 px-7 text-[0.9375rem] font-semibold text-primary transition-colors hover:bg-primary/5"
          >
            {showAll ? "Show fewer" : `Show all (${points.length})`}
            <ChevronDown aria-hidden className={cn("size-4 transition-transform", showAll && "rotate-180")} />
          </button>
        </div>
      )}
    </div>
  );
}
