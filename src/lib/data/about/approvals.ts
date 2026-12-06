// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { approvals as approvalsSource } from "../../../data/about/approvals.js";

export interface Approval {
  id: string;
  authority: string;
  title: string;
  academicYear?: string;
  /** id from data/site/documents.ts. */
  documentId?: string;
}

export const approvals: Approval[] = approvalsSource as Approval[];
