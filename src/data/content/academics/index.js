// ACADEMICS: Academic calendar and circulars.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import calendars from "./calendars.json" with { type: "json" };
import circulars from "./circulars.json" with { type: "json" };
import academicCalendar from "./academic-calendar.json" with { type: "json" };

export const academics = {
  calendars,
  circulars,
  academicCalendar,
};
