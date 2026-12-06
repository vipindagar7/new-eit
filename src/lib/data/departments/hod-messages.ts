// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
// Files: the `hod` block of each src/data/content/departments/<dept>.js

import type { LeadershipMessage } from "@/types";
import { messages as messagesSource } from "./files";

export interface DepartmentMessage extends LeadershipMessage {
  /** Which department this message belongs to (see data/departments/departments.ts). */
  departmentSlug: string;
  phone?: string;
  email?: string | null;
}

/** One HoD's message per department, keyed by departmentSlug. */
export const departmentMessages: DepartmentMessage[] = messagesSource as DepartmentMessage[];
