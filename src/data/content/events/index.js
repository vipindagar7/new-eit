// EVENTS: Events and notices (the homepage events block, the /events pages and the announcement bar).
// Each key of this area lives in its own file next to this one; this index puts them back together.

import eventsList from "./events.json" with { type: "json" };
import announcements from "./announcements.json" with { type: "json" };

export const events = {
  events: eventsList,
  announcements,
};
