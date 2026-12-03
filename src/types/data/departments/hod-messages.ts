// Types for @/data/departments/hod-messages (moved out of the data folder; the data itself is plain JS/JSON).
import type { LeadershipMessage } from "@/types";

export interface DepartmentMessage extends LeadershipMessage {
  /** Which department this message belongs to (see data/departments/departments.ts). */
  departmentSlug: string;
  phone?: string;
  email?: string | null;
}
