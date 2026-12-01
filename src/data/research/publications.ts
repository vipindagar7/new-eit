// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: research.journalPapers, research.conferencePapers, research.booksAndChapters
// File: src/data/content/research/journal-papers.js, src/data/content/research/conference-papers.js, src/data/content/research/books-and-chapters.js

import { research as researchData } from "../data.js";
export type PublicationKind = "journal" | "conference" | "book" | "book-chapter";

export interface Publication {
  id: string;
  kind: PublicationKind;
  title: string;
  authors: string[];
  venue?: string;
  year?: number;
  /** Department slug from data/departments/departments.ts. */
  departmentSlug?: string;
  url?: string;
  /** Digital Object Identifier, e.g. "10.1000/xyz123". */
  doi?: string;
  /** Link to the paper's PDF when one is uploaded in the CMS. */
  fileUrl?: string;
  /** Academic-year label when the source gives one, e.g. "2021–22" (year keeps the first year). */
  yearLabel?: string;
  issn?: string;
  isbn?: string;
  /** UGC CARE listing status, e.g. "Yes". */
  ugcCare?: string;
}

export const journalPapers: Publication[] = researchData.journalPapers as Publication[];
export const conferencePapers: Publication[] = researchData.conferencePapers as Publication[];
export const booksAndChapters: Publication[] = researchData.booksAndChapters as Publication[];
