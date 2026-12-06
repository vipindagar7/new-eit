// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
//
// Institutional milestones for the About page's history timeline, 2007 to present.
// One entry per milestone, in any order — getHistory() in lib/content.ts sorts by year.
import { history as historySource } from "../../../data/about/history.js";

export interface HistoryMilestone {
  id: string;
  /** e.g. "2007". A range like "2007–08" is also fine. */
  year: string;
  title: string;
  description?: string;
}

export const history: HistoryMilestone[] = historySource as HistoryMilestone[];
