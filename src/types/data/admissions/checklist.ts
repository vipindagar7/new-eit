// Types for @/data/admissions/checklist (moved out of the data folder; the data itself is plain JS/JSON).

export interface ChecklistItem {
  id: string;
  label: string;
  required: boolean;
  note?: string;
}
