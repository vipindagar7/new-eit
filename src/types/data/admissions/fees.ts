// Types for @/data/admissions/fees (moved out of the data folder; the data itself is plain JS/JSON).

export interface FeeLine {
  label: string;
  amount?: string;
}

export interface FeeStructure {
  id: string;
  programSlug: string;
  academicYear: string;
  lines: FeeLine[];
}
