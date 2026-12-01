// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.history
// File: src/data/content/about/history.js
//
// Institutional milestones for the About page's history timeline, 2007 to present.
// One entry per milestone, in any order — getHistory() in lib/content.ts sorts by year.

import { about as aboutData } from "../data.js";
export interface HistoryMilestone {
  id: string;
  /** e.g. "2007". A range like "2007–08" is also fine. */
  year: string;
  title: string;
  description?: string;
}

export const history: HistoryMilestone[] = aboutData.history as HistoryMilestone[];
