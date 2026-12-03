// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: clubs.societies
// File: src/data/content/clubs/societies.json
/** @typedef {import("@/types/data/clubs/societies").ProfessionalSociety} ProfessionalSociety */

import { clubs as clubsData } from "../data.js";
/**
 * @type {ProfessionalSociety[]}
 */
export const professionalSocieties = clubsData.societies;
