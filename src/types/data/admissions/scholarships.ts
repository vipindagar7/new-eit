// Types for @/data/admissions/scholarships (moved out of the data folder; the data itself is plain JS/JSON).

export interface Scholarship {
  id: string;
  name: string;
  provider?: string;
  eligibility?: string;
  description?: string;
  href?: string;
}
