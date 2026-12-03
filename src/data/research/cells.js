// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: research.cells
// File: src/data/content/research/cells.json
/** @typedef {import("@/types/data/research/cells").ResearchCell} ResearchCell */

import { research as researchData } from "../data.js";
/**
 * @type {ResearchCell[]}
 */
export const researchCells = researchData.cells;
