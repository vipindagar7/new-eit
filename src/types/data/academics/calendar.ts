// Types for @/data/academics/calendar (moved out of the data folder; the data itself is plain JS/JSON).

export interface AcademicCalendarEntry {
  id: string;
  title: string;
  term: string;
  /** id from data/site/documents.ts. */
  documentId?: string;
}
