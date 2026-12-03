// Types for @/data/events/announcements (moved out of the data folder; the data itself is plain JS/JSON).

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
