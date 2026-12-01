// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: academics.academicCalendar
// File: src/data/content/academics/academic-calendar.js
//
// Each session (semester) has dated entries shown as a month calendar on /academics/calendar and
// downloadable as a PDF with the institute letterhead (/academics/calendar/pdf?session=<id>).

import { academics as academicsData } from "../data.js";

export type CalendarEntryType = "academic" | "exam" | "holiday" | "event" | "break";

export interface CalendarEntry {
  /** ISO date (YYYY-MM-DD). */
  date: string;
  /** Last day, for multi-day entries. */
  endDate?: string;
  title: string;
  type: CalendarEntryType;
}

export interface CalendarSession {
  id: string;
  title: string;
  /** e.g. "1st, 3rd, 5th and 7th semesters". */
  semesters?: string;
  startDate: string;
  endDate: string;
  /** Shows a "Provisional" badge until the official dates are entered. */
  provisional?: boolean;
  /** The university's / institute's official PDF, when there is one. */
  pdf?: { title: string; href: string };
  entries: CalendarEntry[];
}

export interface AcademicCalendar {
  note?: string;
  sessions: CalendarSession[];
}

export const academicCalendar: AcademicCalendar = ((academicsData as unknown as { academicCalendar?: AcademicCalendar }).academicCalendar ?? { sessions: [] });

export const entryTypes: { id: CalendarEntryType; label: string }[] = [
  { id: "academic", label: "Academic" },
  { id: "exam", label: "Examinations" },
  { id: "holiday", label: "Holidays" },
  { id: "break", label: "Breaks" },
  { id: "event", label: "Events" },
];

/** The session running today, else the next one to start, else the most recent. */
export function currentSessionId(sessions: CalendarSession[], today = new Date().toISOString().slice(0, 10)): string | undefined {
  const withEntries = sessions.filter((s) => s.entries.length > 0);
  return (
    withEntries.find((s) => s.startDate <= today && today <= s.endDate)?.id ??
    [...withEntries].filter((s) => s.startDate > today).sort((a, b) => a.startDate.localeCompare(b.startDate))[0]?.id ??
    withEntries[0]?.id ??
    sessions[0]?.id
  );
}
