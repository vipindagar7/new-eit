import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { centres } from "@/lib/data/centres/centres";
import type { Training } from "@/lib/data/training/training";
import { cn } from "@/lib/utils";

const kindLabel: Record<Training["kind"], string> = {
  program: "Flagship programme",
  certification: "Certification",
  course: "Course",
};

/** Solid pastels, so navy text stays readable on them in both themes. */
const kindStyle: Record<Training["kind"], string> = {
  program: "bg-eit-butter",
  certification: "bg-eit-mist",
  course: "bg-eit-sage",
};

/** One training as a card: type, title, summary, the lab that runs it and a link to its page. */
export function TrainingCard({ training, accent, compact, className }: { training: Training; accent?: string; compact?: boolean; className?: string }) {
  const lab = centres.find((c) => c.slug === training.centre);
  return (
    <li data-anim="card" className={cn("group relative flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-card transition-shadow hover:shadow-[0_24px_44px_-28px_rgba(23,50,77,0.55)]", className)}>
      <span aria-hidden className="h-1.5 w-full" style={{ backgroundColor: accent ?? "#CFE7EC" }} />
      <div className={cn("flex flex-1 flex-col", compact ? "p-5" : "p-6")}>
        <span className={cn("inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-bold text-primary", kindStyle[training.kind])}>{training.group ?? kindLabel[training.kind]}</span>
        <h3 className={cn("mt-3.5 leading-tight font-extrabold tracking-tight text-primary", compact ? "text-lg" : "text-xl")}>
          <Link href={`/training/${training.slug}`} className="after:absolute after:inset-0">
            {training.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{training.summary}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-sm">
          <span className="truncate font-medium text-primary/70">{training.provider ?? lab?.partner ?? lab?.name}</span>
          {training.link ? <ExternalLink aria-hidden className="size-4 shrink-0 text-primary" /> : <ArrowRight aria-hidden className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />}
        </div>
      </div>
    </li>
  );
}
