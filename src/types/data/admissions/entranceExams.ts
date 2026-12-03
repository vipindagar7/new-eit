// Types for @/data/admissions/entranceExams (moved out of the data folder; the data itself is plain JS/JSON).

export interface EntranceExam {
  id: string;
  name: string;
  description?: string;
  href?: string;
}
