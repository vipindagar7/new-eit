// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: academics.calendars
// File: src/data/content/academics/calendars.json
/** @typedef {import("@/types/data/academics/calendar").AcademicCalendarEntry} AcademicCalendarEntry */

import { academics as academicsData } from "../data.js";
/**
 * @type {AcademicCalendarEntry[]}
 */
export const academicCalendars = academicsData.calendars;
