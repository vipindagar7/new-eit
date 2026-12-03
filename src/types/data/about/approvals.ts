// Types for @/data/about/approvals (moved out of the data folder; the data itself is plain JS/JSON).

export interface Approval {
  id: string;
  authority: string;
  title: string;
  academicYear?: string;
  /** id from data/site/documents.ts. */
  documentId?: string;
}
