// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.history
// File: src/data/content/about/history.json
//
// Institutional milestones for the About page's history timeline, 2007 to present.
// One entry per milestone, in any order — getHistory() in lib/content.ts sorts by year.
/** @typedef {import("@/types/data/about/history").HistoryMilestone} HistoryMilestone */

import { about as aboutData } from "../data.js";
/**
 * @type {HistoryMilestone[]}
 */
export const history = aboutData.history;
