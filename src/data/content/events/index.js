// EVENTS: Events and notices (the homepage events block, the /events pages and the announcement bar).
// Each key of this area lives in its own file next to this one; this index puts them back together.

import { events as eventsList } from "./events.js";
import { announcements } from "./announcements.js";

export const events = {
  events: eventsList,
  announcements,
};
