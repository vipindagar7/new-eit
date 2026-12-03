// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: admissions.scholarships
// File: src/data/content/admissions/scholarships.json
/** @typedef {import("@/types/data/admissions/scholarships").Scholarship} Scholarship */

import { admissions as admissionsData } from "../data.js";
/**
 * @type {Scholarship[]}
 */
export const scholarships = admissionsData.scholarships;
