"use client";

import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Download, ExternalLink, LayoutGrid, List } from "lucide-react";
import { entryTypes } from "@/lib/data/academics/academic-calendar";
import type { CalendarEntry, CalendarEntryType, CalendarSession } from "@/lib/data/academics/academic-calendar";
import { cn } from "@/lib/utils";

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Solid pastels (navy text stays readable on them in both themes). */
const typeStyle: Record<CalendarEntryType, { chip: string; dot: string }> = {
  academic: { chip: "bg-eit-mist", dot: "bg-[#52bcbd]" },
  exam: { chip: "bg-eit-peach", dot: "bg-[#e07a4f]" },
  holiday: { chip: "bg-eit-rose", dot: "bg-[#d4557c]" },
  break: { chip: "bg-eit-sand", dot: "bg-[#b08a5a]" },
  event: { chip: "bg-eit-sage", dot: "bg-[#4f9a6a]" },
};

const ym = (iso: string) => ({ y: Number(iso.slice(0, 4)), m: Number(iso.slice(5, 7)) - 1 });
const isoOf = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const monthTitle = (y: number, m: number) => new Date(Date.UTC(y, m, 1)).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
const weekday = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" });
const covers = (e: CalendarEntry, iso: string) => e.date <= iso && iso <= (e.endDate ?? e.date);

/**
 * The academic calendar: one tab per session (semester), a month grid or a list, a colour legend that doubles as a
 * filter, and a Download PDF button (server-generated, with the institute letterhead).
 */
export function AcademicCalendarView({ sessions, initialId, note }: { sessions: CalendarSession[]; initialId?: string; note?: string }) {
  const [sessionId, setSessionId] = useState(initialId ?? sessions[0]?.id);
  const session = sessions.find((s) => s.id === sessionId) ?? sessions[0];
  const today = new Date().toISOString().slice(0, 10);
  const startCursor = (s?: CalendarSession) => {
    if (!s) return ym(today);
    return s.startDate <= today && today <= s.endDate ? ym(today) : ym(s.entries[0]?.date ?? s.startDate);
  };
  const [cursor, setCursor] = useState(() => startCursor(session));
  const [view, setView] = useState<"month" | "list">("month");
  const [hidden, setHidden] = useState<CalendarEntryType[]>([]);

  const entries = useMemo(() => (session?.entries ?? []).filter((e) => !hidden.includes(e.type)).sort((a, b) => a.date.localeCompare(b.date)), [session, hidden]);

  const cells = useMemo(() => {
    const lead = (new Date(Date.UTC(cursor.y, cursor.m, 1)).getUTCDay() + 6) % 7;
    const days = new Date(Date.UTC(cursor.y, cursor.m + 1, 0)).getUTCDate();
    return Array.from({ length: Math.ceil((lead + days) / 7) * 7 }, (_, i) => {
      const day = i - lead + 1;
      if (day < 1 || day > days) return null;
      const iso = isoOf(cursor.y, cursor.m, day);
      return { day, iso, sunday: i % 7 === 6, items: entries.filter((e) => covers(e, iso)) };
    });
  }, [cursor, entries]);

  const monthEntries = entries.filter((e) => {
    const first = isoOf(cursor.y, cursor.m, 1);
    const last = isoOf(cursor.y, cursor.m, new Date(Date.UTC(cursor.y, cursor.m + 1, 0)).getUTCDate());
    return e.date <= last && (e.endDate ?? e.date) >= first;
  });

  const byMonth = useMemo(() => {
    const groups = new Map<string, CalendarEntry[]>();
    for (const e of entries) {
      const key = e.date.slice(0, 7);
      groups.set(key, [...(groups.get(key) ?? []), e]);
    }
    return [...groups.entries()];
  }, [entries]);

  if (!session) return null;

  const move = (delta: number) => setCursor((c) => ({ y: c.y + Math.floor((c.m + delta) / 12), m: (((c.m + delta) % 12) + 12) % 12 }));
  const pick = (id: string) => {
    setSessionId(id);
    setCursor(startCursor(sessions.find((s) => s.id === id)));
  };
  const toggle = (t: CalendarEntryType) => setHidden((h) => (h.includes(t) ? h.filter((x) => x !== t) : [...h, t]));
  const hasEntries = session.entries.length > 0;

  return (
    <div className="space-y-6">
      {/* Session tabs */}
      <div role="tablist" aria-label="Semester" className="flex flex-wrap gap-2">
        {sessions.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={s.id === session.id}
            onClick={() => pick(s.id)}
            className={cn("rounded-full border px-4 py-2 text-sm font-semibold transition-colors", s.id === session.id ? "border-primary bg-primary text-white" : "border-primary/15 bg-card text-primary hover:bg-eit-surface")}
          >
            {s.title}
          </button>
        ))}
      </div>

      {/* Header card */}
      <div className="flex flex-col gap-4 rounded-2xl border border-primary/10 bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 text-xl font-extrabold text-primary">
            {session.title}
            {session.provisional && <span className="rounded-full bg-eit-butter px-2.5 py-0.5 text-xs font-bold text-primary">Provisional</span>}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {[session.semesters, hasEntries ? `${fmt(session.startDate)} ${session.startDate.slice(0, 4)} – ${fmt(session.endDate)} ${session.endDate.slice(0, 4)}` : undefined].filter(Boolean).join(" · ")}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {hasEntries && (
            <a
              href={`/academics/calendar/pdf?session=${encodeURIComponent(session.id)}`}
              download={`EIT-Academic-Calendar-${session.id}.pdf`}
              data-no-transition
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Download aria-hidden className="size-4" />
              Download PDF
            </a>
          )}
          {session.pdf && (
            <a href={session.pdf.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-primary/20 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-eit-surface">
              <ExternalLink aria-hidden className="size-4" />
              Official PDF
            </a>
          )}
        </div>
      </div>

      {hasEntries ? (
        <>
          {/* Legend (filter) + view toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ul className="flex flex-wrap gap-2" aria-label="Show or hide entry types">
              {entryTypes.map((t) => {
                const off = hidden.includes(t.id);
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      aria-pressed={!off}
                      onClick={() => toggle(t.id)}
                      className={cn("inline-flex items-center gap-2 rounded-full border border-primary/15 px-3 py-1.5 text-xs font-semibold text-primary transition-opacity", off && "opacity-40")}
                    >
                      <span aria-hidden className={cn("size-2.5 rounded-full", typeStyle[t.id].dot)} />
                      {t.label}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="inline-flex rounded-full border border-primary/15 p-1" role="group" aria-label="View">
              {(
                [
                  ["month", "Month", LayoutGrid],
                  ["list", "List", List],
                ] as const
              ).map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={view === id}
                  onClick={() => setView(id)}
                  className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold", view === id ? "bg-primary text-white" : "text-primary")}
                >
                  <Icon aria-hidden className="size-3.5" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {view === "month" ? (
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <button type="button" onClick={() => move(-1)} aria-label="Previous month" className="grid size-9 place-items-center rounded-full border border-primary/20 text-primary hover:bg-primary/5">
                    <ChevronLeft aria-hidden className="size-5" />
                  </button>
                  <p className="text-lg font-bold text-primary" aria-live="polite">
                    {monthTitle(cursor.y, cursor.m)}
                  </p>
                  <button type="button" onClick={() => move(1)} aria-label="Next month" className="grid size-9 place-items-center rounded-full border border-primary/20 text-primary hover:bg-primary/5">
                    <ChevronRight aria-hidden className="size-5" />
                  </button>
                </div>
                <div className="grid grid-cols-7 gap-px overflow-hidden rounded-xl border border-primary/10 bg-primary/10 text-sm">
                  {WEEK.map((d) => (
                    <div key={d} className="bg-eit-surface px-1 py-2 text-center text-xs font-semibold text-muted-foreground">
                      {d}
                    </div>
                  ))}
                  {cells.map((cell, i) => (
                    <div key={i} className={cn("min-h-16 bg-card p-1 sm:min-h-24 sm:p-1.5", cell?.iso === today && "ring-2 ring-eit-accent ring-inset")}>
                      {cell && (
                        <>
                          <p className={cn("text-xs font-semibold", cell.sunday ? "text-[#d4557c]" : "text-muted-foreground")}>{cell.day}</p>
                          <ul className="mt-1 space-y-1">
                            {cell.items.slice(0, 2).map((e) => (
                              <li key={e.title + e.date} title={e.title} className={cn("light-ctx truncate rounded px-1 py-0.5 text-[0.625rem] leading-tight font-semibold text-primary sm:px-1.5 sm:text-[0.6875rem]", typeStyle[e.type].chip)}>
                                <span className="hidden sm:inline">{e.title}</span>
                                <span aria-hidden className={cn("inline-block size-1.5 rounded-full sm:hidden", typeStyle[e.type].dot)} />
                              </li>
                            ))}
                            {cell.items.length > 2 && <li className="text-[0.625rem] text-muted-foreground">+{cell.items.length - 2}</li>}
                          </ul>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-4 flex items-center gap-2 text-sm font-bold tracking-wide text-muted-foreground uppercase">
                  <CalendarDays aria-hidden className="size-4" />
                  This month
                </p>
                {monthEntries.length > 0 ? <EntryList entries={monthEntries} /> : <p className="text-sm text-muted-foreground">Nothing scheduled this month.</p>}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {byMonth.map(([key, list]) => (
                <section key={key}>
                  <h3 className="mb-3 text-base font-extrabold text-primary">{monthTitle(Number(key.slice(0, 4)), Number(key.slice(5, 7)) - 1)}</h3>
                  <EntryList entries={list} />
                </section>
              ))}
            </div>
          )}
          {note && <p className="text-xs text-muted-foreground">{note}</p>}
          {session.notes && session.notes.length > 0 && (
            <div className="rounded-2xl bg-eit-surface p-5">
              <h3 className="text-base font-bold text-primary">Important notes</h3>
              <ol className="mt-2 list-[lower-alpha] space-y-1.5 pl-5 text-sm leading-relaxed text-foreground/85">
                {session.notes.map((n) => <li key={n}>{n}</li>)}
              </ol>
            </div>
          )}
          {session.weeks && session.weeks.length > 0 && (
            <div>
              <h3 className="text-base font-bold text-primary">Week by week</h3>
              <div className="mt-3 overflow-x-auto rounded-2xl border border-primary/10 bg-card">
                <table className="w-full min-w-[44rem] text-left text-sm">
                  <thead className="bg-primary text-primary-foreground">
                    <tr>
                      <th scope="col" className="px-3 py-2.5 font-semibold">Week</th>
                      <th scope="col" className="px-3 py-2.5 font-semibold">Month</th>
                      <th scope="col" className="px-3 py-2.5 font-semibold">Dates (Mon–Sun)</th>
                      <th scope="col" className="px-3 py-2.5 font-semibold">Working days</th>
                      <th scope="col" className="px-3 py-2.5 font-semibold">Academic days</th>
                      <th scope="col" className="px-3 py-2.5 font-semibold">Activities / holidays</th>
                    </tr>
                  </thead>
                  <tbody>
                    {session.weeks.map((w) => (
                      <tr key={w.week} className="border-t border-primary/10 align-top even:bg-eit-surface/50">
                        <td className="px-3 py-2 tabular-nums">{w.week}</td>
                        <td className="px-3 py-2">{w.month}</td>
                        <td className="px-3 py-2 tabular-nums">{w.dates}</td>
                        <td className="px-3 py-2 tabular-nums">{w.working}</td>
                        <td className="px-3 py-2 tabular-nums">{w.academic}</td>
                        <td className="px-3 py-2">{w.activities}</td>
                      </tr>
                    ))}
                  </tbody>
                  {session.totals && (
                    <tfoot>
                      <tr className="border-t-2 border-primary/20 font-bold text-primary">
                        <td className="px-3 py-2" colSpan={3}>Total days</td>
                        <td className="px-3 py-2 tabular-nums">{session.totals.working}</td>
                        <td className="px-3 py-2 tabular-nums">{session.totals.academic}</td>
                        <td />
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>
            </div>
          )}
        </>
      ) : (
        <p className="rounded-2xl border border-dashed border-primary/20 p-6 text-sm text-muted-foreground">
          Dated entries for this session are not on the website. {session.pdf ? "Open the official PDF above for the full schedule." : ""}
        </p>
      )}
    </div>
  );
}

function EntryList({ entries }: { entries: CalendarEntry[] }) {
  return (
    <ul className="divide-y divide-primary/10 overflow-hidden rounded-xl border border-primary/10 bg-card">
      {entries.map((e) => (
        <li key={e.title + e.date} className="flex items-start gap-3 px-4 py-3">
          <div className="w-16 shrink-0 text-center">
            <p className="text-sm font-extrabold text-primary">{fmt(e.date)}</p>
            <p className="text-[0.6875rem] text-muted-foreground">{weekday(e.date)}</p>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-primary">{e.title}</p>
            <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className={cn("light-ctx rounded-full px-2 py-0.5 font-semibold text-primary", typeStyle[e.type].chip)}>{entryTypes.find((t) => t.id === e.type)?.label}</span>
              {e.endDate && e.endDate !== e.date && <span>until {fmt(e.endDate)}</span>}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
