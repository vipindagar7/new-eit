import { CalendarDays, Sparkles, Trophy } from "lucide-react";
import { clubActivities } from "@/lib/data/clubs/activities";
import { clubs, clubsUpcoming } from "@/lib/data/clubs/clubs";
import { formatDay } from "@/lib/dates";

const ACCENTS = ["#CFE7EC", "#E6D9F2", "#F6E0C8", "#D9EBDD", "#F4D4D4", "#F3E7B5", "#D6E4F5"];

/** Each society in full: tagline, about, sub-societies, activities and achievements, from src/data clubs. */
export function ClubsDetail() {
  return (
    <div className="space-y-8">
      {clubs.map((club, index) => {
        const acts = clubActivities.filter((a) => a.clubId === club.id);
        const upcoming = clubsUpcoming.find((u) => u.clubId === club.id);
        return (
          <article key={club.id} id={club.id} data-anim="card" className="scroll-mt-28 overflow-hidden rounded-3xl border border-primary/10 bg-card">
            <header className="light-ctx flex flex-wrap items-end justify-between gap-3 px-7 py-6 text-primary sm:px-9" style={{ backgroundColor: ACCENTS[index % ACCENTS.length] }}>
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight">{club.name}</h3>
                {club.tagline && <p className="mt-1 text-sm font-semibold tracking-wide uppercase opacity-75">{club.tagline}</p>}
              </div>
            </header>
            <div className="grid gap-8 px-7 py-7 sm:px-9 lg:grid-cols-[1.2fr_1fr]">
              <div>
                {club.summary && <p className="text-base leading-relaxed text-primary/85">{club.summary}</p>}
                {club.subSocieties && club.subSocieties.length > 0 && (
                  <>
                    <h4 className="mt-6 text-sm font-bold tracking-wide text-muted-foreground uppercase">Sub-societies</h4>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {club.subSocieties.map((sub) => (
                        <li key={sub.name} className="rounded-xl bg-primary/5 px-3.5 py-2.5">
                          <p className="text-sm font-semibold text-primary">{sub.name}</p>
                          <p className="text-xs text-muted-foreground">{sub.tagline}</p>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {club.achievements && club.achievements.length > 0 && (
                  <>
                    <h4 className="mt-6 flex items-center gap-2 text-sm font-bold tracking-wide text-muted-foreground uppercase"><Trophy aria-hidden className="size-4" /> Achievements</h4>
                    <ul className="mt-3 space-y-2">
                      {club.achievements.map((a) => (
                        <li key={a} className="text-sm leading-relaxed text-primary/80">{a}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
              <div>
                {acts.length > 0 && (
                  <>
                    <h4 className="flex items-center gap-2 text-sm font-bold tracking-wide text-muted-foreground uppercase"><CalendarDays aria-hidden className="size-4" /> Activities and initiatives</h4>
                    <ul className="mt-3 space-y-4">
                      {acts.map((act) => (
                        <li key={act.id} className="border-l-2 border-primary/15 pl-4">
                          <p className="text-sm font-semibold text-primary">
                            {act.title}
                            {act.date && <span className="ml-2 font-medium text-muted-foreground">{formatDay(act.date)}</span>}
                          </p>
                          {act.description && <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{act.description}</p>}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {upcoming && (
                  <p className="mt-6 flex gap-2 rounded-xl bg-eit-mist/60 p-4 text-sm text-primary">
                    <Sparkles aria-hidden className="mt-0.5 size-4 shrink-0" />
                    <span><span className="font-semibold">Upcoming: </span>{upcoming.items}</span>
                  </p>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
