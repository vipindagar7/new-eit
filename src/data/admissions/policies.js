// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: admissions.policies
// File: src/data/content/admissions/policies.json
/** @typedef {import("@/types/data/admissions/policies").AdmissionPolicy} AdmissionPolicy */

import { admissions as admissionsData } from "../data.js";
/**
 * @type {AdmissionPolicy[]}
 */
export const admissionPolicies = admissionsData.policies;
