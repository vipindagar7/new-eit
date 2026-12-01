// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: academics.calendars
// File: src/data/content/academics/calendars.js

import { academics as academicsData } from "../data.js";
export interface AcademicCalendarEntry {
  id: string;
  title: string;
  term: string;
  /** id from data/site/documents.ts. */
  documentId?: string;
}

export const academicCalendars: AcademicCalendarEntry[] = academicsData.calendars as AcademicCalendarEntry[];
