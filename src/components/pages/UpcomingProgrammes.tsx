import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { upcomingProgrammes } from "@/data/programs/upcoming";

/** "Upcoming programmes": the new courses announced in "Courses @ Echelon", grouped by stream. Data: src/data/programs/upcoming.js */
export function UpcomingProgrammes({ compact = false }: { compact?: boolean }) {
  const u = upcomingProgrammes;
  const total = u.streams.reduce((n, s) => n + s.courses.length, 0);
  return (
    <div>
      {!compact && (
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">{u.description}</p>
          <span className="inline-flex items-center gap-2 rounded-full bg-eit-butter px-4 py-1.5 text-sm font-extrabold text-primary">
            <Sparkles aria-hidden className="size-4" /> {total} new courses
          </span>
        </div>
      )}
      <div className="grid gap-5 md:grid-cols-2">
        {u.streams.map((stream) => (
          <section key={stream.id} data-anim="card" aria-labelledby={`up-${stream.id}`} className="relative overflow-hidden rounded-[1.5rem] border border-primary/10 bg-card">
            <div className="flex items-center justify-between gap-3 px-5 py-4" style={{ backgroundColor: stream.accent }}>
              <h3 id={`up-${stream.id}`} className="text-lg font-extrabold tracking-tight text-primary">
                {stream.name}
              </h3>
              <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-bold text-primary tabular-nums">{stream.courses.length}</span>
            </div>
            <ul className="divide-y divide-primary/10">
              {stream.courses.map((c) => (
                <li key={c.name} className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <span className="text-sm font-semibold text-primary sm:text-[0.95rem]">{c.name}</span>
                  <span className="flex shrink-0 items-center gap-1.5">
                    <span className="rounded-full border border-primary/15 px-2 py-0.5 text-[0.7rem] font-bold text-primary/70">{c.level}</span>
                    <span className="rounded-full bg-primary px-2 py-0.5 text-[0.7rem] font-bold tracking-wide text-primary-foreground uppercase">Upcoming</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <Link href={u.action.href} className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
        {u.action.label}
        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}
