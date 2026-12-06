// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { calendars as calendarsSource } from "../../../data/academics/calendars.js";

export interface AcademicCalendarEntry {
  id: string;
  title: string;
  term: string;
  /** id from data/site/documents.ts. */
  documentId?: string;
}

export const academicCalendars: AcademicCalendarEntry[] = calendarsSource as AcademicCalendarEntry[];
