// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: programs.catalogue and programs.details.btech
// File: src/data/content/programs/catalogue.json, src/data/content/programs/details.json
/** @typedef {import("@/types/data/programs/programs").ProgramDetail} ProgramDetail */

import { programs as programsData } from "../data.js";
/**
 * @type {ProgramDetail | null}
 */
export const btech = {
    ...programsData.catalogue.find((p) => p.slug === "btech"),
    ...programsData.details.btech,
};
