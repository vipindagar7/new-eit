// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: events.announcements
// File: src/data/content/events/announcements.json
/** @typedef {import("@/types/data/events/announcements").Announcement} Announcement */

import { events as eventsData } from "../data.js";
/** Newest first. The first entry feeds the announcement bar in the site layout. */
/**
 * @type {Announcement[]}
 */
export const announcements = eventsData.announcements;
