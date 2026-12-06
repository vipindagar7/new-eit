// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { checklist as checklistSource } from "../../../data/admissions/checklist.js";

export interface ChecklistItem {
  id: string;
  label: string;
  required: boolean;
  note?: string;
}

export const documentChecklist: ChecklistItem[] = checklistSource as ChecklistItem[];
