import Link from "next/link";
import { RichHtml } from "@/components/ui/RichHtml";
import type { WhyEitPoint } from "@/types/data/home/whyEit";

/** The plain alternative to the accordion cards: every point open at once, each with a colour bar. Same data. */
export function WhyEitList({ points }: { points: WhyEitPoint[] }) {
  return (
    <ul className="mx-auto grid max-w-4xl gap-4">
      {points.map((p) => (
        <li key={p.id} data-anim="row" className="flex overflow-hidden rounded-2xl bg-card shadow-[0_14px_30px_-24px_rgba(23,50,77,0.5)]">
          <span aria-hidden className="w-2.5 shrink-0" style={{ backgroundColor: p.accent }} />
          <div className="px-6 py-5">
            <h3 className="text-lg font-extrabold tracking-tight text-primary">{p.title}</h3>
            <RichHtml html={p.body} className="mt-1.5 text-base leading-relaxed text-primary/80" />
            {p.href && (
              <Link href={p.href} className="mt-2 inline-block text-sm font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
                Learn more
              </Link>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
