// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: events.events
// File: src/data/content/events/events.json
/** @typedef {import("@/types/data/events/events").EitEvent} EitEvent */

import { events as eventsData } from "../data.js";
/**
 * @type {EitEvent[]}
 */
export const events = eventsData.events;
