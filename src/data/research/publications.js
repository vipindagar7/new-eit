// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: research.journalPapers, research.conferencePapers, research.booksAndChapters
// File: src/data/content/research/journal-papers.json, src/data/content/research/conference-papers.json, src/data/content/research/books-and-chapters.json
/** @typedef {import("@/types/data/research/publications").Publication} Publication */

import { research as researchData } from "../data.js";
/**
 * @type {Publication[]}
 */
export const journalPapers = researchData.journalPapers;
/**
 * @type {Publication[]}
 */
export const conferencePapers = researchData.conferencePapers;
/**
 * @type {Publication[]}
 */
export const booksAndChapters = researchData.booksAndChapters;
