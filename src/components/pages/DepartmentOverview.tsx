import { CalendarClock, GraduationCap } from "lucide-react";
import type { DepartmentContent } from "@/types/data/departments/content";

/** About the department, duration, highlights, career opportunities and programmes offered (from the institute brochure). */
export function DepartmentOverview({ content }: { content: DepartmentContent }) {
  if (!content.about && !content.highlights?.length && !content.programmesOffered?.length) return null;
  return (
    <div className="space-y-10">
      {content.about && (
        <div>
          <h3 className="text-lg font-bold text-primary">About the department</h3>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-foreground/85">{content.about}</p>
          {(content.duration || content.semesters) && (
            <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold text-primary">
              {content.duration && (
                <span className="inline-flex items-center gap-2 rounded-full bg-eit-mist px-3.5 py-1.5">
                  <CalendarClock aria-hidden className="size-4" /> Duration: {content.duration}
                </span>
              )}
              {content.semesters && <span className="inline-flex items-center gap-2 rounded-full bg-eit-mist px-3.5 py-1.5">Total semesters: {content.semesters}</span>}
            </div>
          )}
        </div>
      )}

      {content.programmesOffered && content.programmesOffered.length > 0 && (
        <div>
          <h3 className="text-lg font-bold text-primary">Programmes offered</h3>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {content.programmesOffered.map((programme, index) => (
              <li key={programme} className="flex gap-3 rounded-2xl border border-primary/10 bg-card p-4">
                <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold leading-snug text-primary">{programme}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {content.highlights && content.highlights.length > 0 && (
          <div className="rounded-2xl bg-card p-5 ring-1 ring-primary/10 sm:p-6">
            <h3 className="text-lg font-bold text-primary">Departmental highlights</h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/85">
              {content.highlights.map((h) => (
                <li key={h} className="flex gap-2.5">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-eit-accent" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        )}
        {content.careers && (
          <div className="rounded-2xl bg-primary p-5 text-primary-foreground sm:p-6">
            <h3 className="inline-flex items-center gap-2 text-lg font-bold">
              <GraduationCap aria-hidden className="size-5" /> Career opportunities
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85">{content.careers}</p>
            {content.careerPoints && content.careerPoints.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-sm text-primary-foreground/85">
                {content.careerPoints.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-eit-butter" />
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
