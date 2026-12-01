// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: events.announcements
// File: src/data/content/events/announcements.js

import { events as eventsData } from "../data.js";
export interface Announcement {
  id: string;
  title: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  href?: string;
  important?: boolean;
  /**
   * Department slugs this notice belongs to (see data/departments/departments.ts).
   * Omitted or empty = institute-wide: the notice shows on the homepage, /events, and
   * every department's own notice board. One or more slugs scopes it to just those
   * departments — it will only appear on those departments' pages, not the homepage,
   * /events, or any other department.
   */
  departmentSlugs?: string[];
}

/** Newest first. The first entry feeds the announcement bar in the site layout. */
export const announcements: Announcement[] = eventsData.announcements as Announcement[];
