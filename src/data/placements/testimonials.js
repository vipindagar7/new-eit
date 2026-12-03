// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.studentsSpeak, placements.recruitersSpeak, placements.messages
// File: src/data/content/placements/students-speak.json, src/data/content/placements/recruiters-speak.json, src/data/content/placements/messages.json
/** @typedef {import("@/types").LeadershipMessage} LeadershipMessage */
/** @typedef {import("@/types").Testimonial} Testimonial */

import { placements as placementsData } from "../data.js";
/** "Students Speak" */
/**
 * @type {Testimonial[]}
 */
export const studentsSpeak = placementsData.studentsSpeak;
/** "Recruiters Speak" */
/**
 * @type {Testimonial[]}
 */
export const recruitersSpeak = placementsData.recruitersSpeak;
/** Message from HoD and Career Development and Outreach Division. */
/**
 * @type {LeadershipMessage[]}
 */
export const placementMessages = placementsData.messages;
