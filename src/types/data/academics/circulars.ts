// Types for @/data/academics/circulars (moved out of the data folder; the data itself is plain JS/JSON).

export interface Circular {
  id: string;
  title: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  documentId?: string;
  href?: string;
}
