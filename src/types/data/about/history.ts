// Types for @/data/about/history (moved out of the data folder; the data itself is plain JS/JSON).

export interface HistoryMilestone {
  id: string;
  /** e.g. "2007". A range like "2007–08" is also fine. */
  year: string;
  title: string;
  description?: string;
}
