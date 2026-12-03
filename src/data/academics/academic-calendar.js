// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: academics.academicCalendar
// File: src/data/content/academics/academic-calendar.json
//
// Each session (semester) has dated entries shown as a month calendar on /academics/calendar and
// downloadable as a PDF with the institute letterhead (/academics/calendar/pdf?session=<id>).
/** @typedef {import("@/types/data/academics/academic-calendar").CalendarEntryType} CalendarEntryType */
/** @typedef {import("@/types/data/academics/academic-calendar").CalendarEntry} CalendarEntry */
/** @typedef {import("@/types/data/academics/academic-calendar").CalendarSession} CalendarSession */
/** @typedef {import("@/types/data/academics/academic-calendar").AcademicCalendar} AcademicCalendar */

import { academics as academicsData } from "../data.js";
/**
 * @type {AcademicCalendar}
 */
export const academicCalendar = (academicsData.academicCalendar ?? { sessions: [] });
/**
 * @type {{ id: CalendarEntryType; label: string }[]}
 */
export const entryTypes = [
    { id: "academic", label: "Academic" },
    { id: "exam", label: "Examinations" },
    { id: "holiday", label: "Holidays" },
    { id: "break", label: "Breaks" },
    { id: "event", label: "Events" },
];
/** The session running today, else the next one to start, else the most recent. */
/**
 * @param {CalendarSession[]} sessions
 * @returns {string | undefined}
 */
export function currentSessionId(sessions, today = new Date().toISOString().slice(0, 10)) {
    const withEntries = sessions.filter((s) => s.entries.length > 0);
    return (withEntries.find((s) => s.startDate <= today && today <= s.endDate)?.id ??
        [...withEntries].filter((s) => s.startDate > today).sort((a, b) => a.startDate.localeCompare(b.startDate))[0]?.id ??
        withEntries[0]?.id ??
        sessions[0]?.id);
}
