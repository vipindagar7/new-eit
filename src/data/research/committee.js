// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: research.committee
// File: src/data/content/research/committee.json
/** @typedef {import("@/types").CommitteeMember} CommitteeMember */

import { research as researchData } from "../data.js";
/**
 * @type {CommitteeMember[]}
 */
export const rdCommittee = researchData.committee;
/** R&D Committee overview text and goals (data.js: research.rdAbout). */
/**
 * @type {{ intro?: string; goals?: string[] }}
 */
export const rdAbout = researchData.rdAbout ?? {};
