"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { HistoryMilestone } from "@/types/data/about/history";
import { RichHtml } from "@/components/ui/RichHtml";
import { cn } from "@/lib/utils";

const pad = (value: number) => String(value).padStart(2, "0");

/** Tilt of each card, in degrees. The pattern repeats, so neighbouring cards never lean the same way by the same amount. */
const TILT = [-4, 3.5, -2.5, 4, -3.5, 2.5];

/**
 * The dashed curve that joins one card to the next. On wide screens it swings from the centre of the card on one
 * side to the pin of the card on the other side; on phones the cards are stacked, so it is a short straight dash.
 */
function Connector({ fromLeft }: { fromLeft: boolean }) {
  const [a, b] = fromLeft ? [27, 73] : [73, 27];
  return (
    <div aria-hidden className="relative h-10 md:-my-10 md:h-36">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 hidden size-full overflow-visible md:block">
        <path
          d={`M${a} 0 C ${a} 55, ${b} 45, ${b} 100`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="6 7"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="text-primary/35"
        />
      </svg>
      <span className="absolute inset-y-0 left-1/2 border-l-[1.6px] border-dashed border-primary/35 md:hidden" />
    </div>
  );
}

/**
 * The history timeline as pinned cards: each milestone is a numbered card pinned to the page at a slight tilt,
 * alternating left and right and joined to the next one by a dashed curved line, oldest first. As each card comes
 * into view it drops onto its pin and settles at its tilt. On phones the cards stack in one column.
 * The cards are a real ordered list in chronological order.
 */
export function HistoryTimeline({ milestones }: { milestones: HistoryMilestone[] }) {
  const reduce = useReducedMotion();
  if (milestones.length === 0) return null;

  return (
    <ol aria-label="History timeline" className="relative mx-auto max-w-5xl py-4">
      {milestones.map((milestone, index) => {
        const left = index % 2 === 0;
        const tilt = TILT[index % TILT.length];
        return (
          <li key={milestone.id} className="relative">
            <div className={cn("flex", left ? "md:justify-start" : "md:justify-end", "justify-center")}>
              <motion.article
                tabIndex={0}
                className="relative z-10 w-full max-w-[26rem] rounded-[1.75rem] bg-card p-3 shadow-[0_28px_60px_-28px_rgba(23,50,77,0.45)] outline-none focus-visible:ring-2 focus-visible:ring-primary/40 md:w-[54%] md:max-w-none"
                style={{ transformOrigin: "50% 0.9rem" }}
                initial={reduce ? { rotate: tilt * 0.5 } : { rotate: tilt * 3, y: -36, opacity: 0 }}
                whileInView={reduce ? undefined : { rotate: tilt, y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ type: "spring", stiffness: 70, damping: 9 }}
              >
                {/* The pin */}
                <span aria-hidden className="absolute top-2.5 left-1/2 z-10 grid size-6 -translate-x-1/2 place-items-center rounded-full bg-card shadow-[0_2px_6px_rgba(0,0,0,0.25)]">
                  <span className="size-4 rounded-full bg-primary/75 shadow-[inset_-2px_-2px_3px_rgba(0,0,0,0.3)]" />
                </span>
                <div className="rounded-[1.25rem] bg-eit-surface px-6 pt-10 pb-7 sm:px-8">
                  <p className="text-lg font-medium text-primary/70 italic tabular-nums">{pad(index + 1)}</p>
                  <h3 className="mt-2 text-2xl leading-tight font-bold tracking-tight text-primary sm:text-[1.7rem]">{milestone.title}</h3>
                  <p className="mt-2 text-sm font-semibold tracking-[0.12em] text-eit-accent uppercase tabular-nums">{milestone.year}</p>
                  {milestone.description && (
                    <RichHtml
                      html={milestone.description}
                      className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground [&_li]:ml-4 [&_li]:list-disc [&_li]:marker:text-primary/30"
                    />
                  )}
                </div>
              </motion.article>
            </div>
            {index < milestones.length - 1 && <Connector fromLeft={left} />}
          </li>
        );
      })}
    </ol>
  );
}
