// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: admissions.checklist
// File: src/data/content/admissions/checklist.js

import { admissions as admissionsData } from "../data.js";
export interface ChecklistItem {
  id: string;
  label: string;
  required: boolean;
  note?: string;
}

export const documentChecklist: ChecklistItem[] = admissionsData.checklist as ChecklistItem[];
