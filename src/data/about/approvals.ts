// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.approvals
// File: src/data/content/about/approvals.js

import { about as aboutData } from "../data.js";
export interface Approval {
  id: string;
  authority: string;
  title: string;
  academicYear?: string;
  /** id from data/site/documents.ts. */
  documentId?: string;
}

export const approvals: Approval[] = aboutData.approvals as Approval[];
