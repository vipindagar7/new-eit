// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { journalPapers as journalPapersSource } from "../../../data/research/journal-papers.js";
import { conferencePapers as conferencePapersSource } from "../../../data/research/conference-papers.js";
import { booksAndChapters as booksAndChaptersSource } from "../../../data/research/books-and-chapters.js";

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

export const journalPapers: Publication[] = journalPapersSource as Publication[];
export const conferencePapers: Publication[] = conferencePapersSource as Publication[];
export const booksAndChapters: Publication[] = booksAndChaptersSource as Publication[];
