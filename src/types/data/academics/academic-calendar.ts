// Types for @/data/academics/academic-calendar (moved out of the data folder; the data itself is plain JS/JSON).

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
  /** Week-by-week table (as in the institute's PDF). */
  weeks?: { week: number; month: string; dates: string; working: number | string; academic: number | string; activities: string }[];
  totals?: { working: number; academic: number };
  /** Important notes printed with the calendar. */
  notes?: string[];
}

export interface AcademicCalendar {
  note?: string;
  sessions: CalendarSession[];
}
