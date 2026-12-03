// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: admissions.checklist
// File: src/data/content/admissions/checklist.json
/** @typedef {import("@/types/data/admissions/checklist").ChecklistItem} ChecklistItem */

import { admissions as admissionsData } from "../data.js";
/**
 * @type {ChecklistItem[]}
 */
export const documentChecklist = admissionsData.checklist;
