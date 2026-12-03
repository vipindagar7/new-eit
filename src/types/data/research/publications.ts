// Types for @/data/research/publications (moved out of the data folder; the data itself is plain JS/JSON).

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
