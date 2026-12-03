// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: alumni (records = Alumni Placement Record 2026, batches 2011–2023; spotlight = alumni poster images)
/** @typedef {import("@/types/data/alumni/alumni").AlumniRecord} AlumniRecord */
/** @typedef {import("@/types/data/alumni/alumni").AlumniProfile} AlumniProfile */
/** @typedef {import("@/types/data/alumni/alumni").AlumniSummary} AlumniSummary */
/** @typedef {import("@/types").ImageAsset} ImageAsset */

import { alumni as alumniData } from "../data.js";
/**
 * @type {AlumniRecord[]}
 */
export const alumniRecords = alumniData.records;
/**
 * @type {AlumniSummary}
 */
export const alumniSummary = alumniData.summary;
/**
 * @type {ImageAsset[]}
 */
export const alumniSpotlight = alumniData.spotlight;
/**
 * @type {AlumniProfile[]}
 */
export const alumniThroughTheYears = alumniData.throughTheYears;
/** "60 LPA" -> 60 */
/**
 * @param {string} value
 */
export const packageLpa = (value) => {
    const n = Number.parseFloat(value);
    if (!Number.isFinite(n))
        return undefined;
    return /\bcr/i.test(value) ? n * 100 : n; // "1.5 Cr" -> 150 LPA; ranges ("30-50 LPA") count from the lower figure
};
