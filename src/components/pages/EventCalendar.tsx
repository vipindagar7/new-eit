"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CalendarEvent { slug: string; title: string; date: string; endDate?: string }

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** A month grid of events. Opens on the month of the next event; arrows move between months. */
export function EventCalendar({ events }: { events: CalendarEvent[] }) {
  const first = events[0]?.date ?? new Date().toISOString().slice(0, 10);
  const [cursor, setCursor] = useState({ y: Number(first.slice(0, 4)), m: Number(first.slice(5, 7)) - 1 });

  const cells = useMemo(() => {
    const lead = (new Date(Date.UTC(cursor.y, cursor.m, 1)).getUTCDay() + 6) % 7;
    const days = new Date(Date.UTC(cursor.y, cursor.m + 1, 0)).getUTCDate();
    return Array.from({ length: Math.ceil((lead + days) / 7) * 7 }, (_, i) => {
      const day = i - lead + 1;
      if (day < 1 || day > days) return null;
      const iso = `${cursor.y}-${String(cursor.m + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      return { day, iso, events: events.filter((e) => e.date <= iso && iso <= (e.endDate ?? e.date)) };
    });
  }, [cursor, events]);

  const move = (delta: number) => setCursor((c) => ({ y: c.y + Math.floor((c.m + delta) / 12), m: (((c.m + delta) % 12) + 12) % 12 }));
  const title = new Date(Date.UTC(cursor.y, cursor.m, 1)).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <button type="button" onClick={() => move(-1)} aria-label="Previous month" className="grid size-9 place-items-center rounded-full border border-primary/20 text-primary hover:bg-primary/5">
          <ChevronLeft aria-hidden className="size-5" />
        </button>
        <p className="text-lg font-bold text-primary" aria-live="polite">{title}</p>
        <button type="button" onClick={() => move(1)} aria-label="Next month" className="grid size-9 place-items-center rounded-full border border-primary/20 text-primary hover:bg-primary/5">
          <ChevronRight aria-hidden className="size-5" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-px overflow-hidden rounded-xl border border-primary/10 bg-primary/10 text-sm">
        {WEEK.map((d) => (
          <div key={d} className="bg-eit-surface px-1 py-2 text-center text-xs font-semibold text-muted-foreground">{d}</div>
        ))}
        {cells.map((cell, i) => (
          <div key={i} className="min-h-16 bg-card p-1 sm:min-h-24 sm:p-2">
            {cell && (
              <>
                <p className="text-xs font-semibold text-muted-foreground">{cell.day}</p>
                <ul className="mt-1 space-y-1">
                  {cell.events.slice(0, 2).map((e) => (
                    <li key={e.slug}>
                      <Link href={`/events/${e.slug}`} className="block truncate rounded bg-primary/10 px-1.5 py-0.5 text-[0.6875rem] font-semibold text-primary hover:bg-primary/20" title={e.title}>
                        {e.title}
                      </Link>
                    </li>
                  ))}
                  {cell.events.length > 2 && <li className="text-[0.6875rem] text-muted-foreground">+{cell.events.length - 2} more</li>}
                </ul>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
