// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: departments.messages
// Files: the `hod` block of each src/data/content/departments/<dept>.js

import { departments as departmentsData } from "../data.js";
import type { LeadershipMessage } from "@/types";

export interface DepartmentMessage extends LeadershipMessage {
  /** Which department this message belongs to (see data/departments/departments.ts). */
  departmentSlug: string;
  phone?: string;
  email?: string | null;
}

/** One HoD's message per department, keyed by departmentSlug. */
export const departmentMessages: DepartmentMessage[] = departmentsData.messages as DepartmentMessage[];
