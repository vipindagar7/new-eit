import type { HistoryMilestone } from "@/types/data/about/history";
import { RichHtml } from "@/components/ui/RichHtml";

/**
 * The plain alternative to the pinned-card timeline: one vertical line with a dot and the year for
 * each milestone. Quieter and denser, suited to long histories. Same data, same order.
 */
export function HistoryLine({ milestones }: { milestones: HistoryMilestone[] }) {
  if (milestones.length === 0) return null;
  return (
    <ol className="relative mx-auto max-w-3xl border-l-2 border-primary/20 pl-8">
      {milestones.map((m) => (
        <li key={m.id} data-anim="row" className="relative pb-10 last:pb-0">
          <span aria-hidden className="absolute top-1.5 -left-[2.6rem] size-4 rounded-full bg-eit-accent ring-4 ring-white" />
          <p className="text-sm font-semibold tracking-[0.1em] text-eit-accent uppercase tabular-nums">{m.year}</p>
          <h3 className="mt-1 text-xl font-extrabold tracking-tight text-primary">{m.title}</h3>
          {m.description && <RichHtml html={m.description} className="mt-2 text-base leading-relaxed text-muted-foreground" />}
        </li>
      ))}
    </ol>
  );
}
