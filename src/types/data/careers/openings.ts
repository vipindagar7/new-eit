// Types for @/data/careers/openings (moved out of the data folder; the data itself is plain JS/JSON).

export interface JobOpening {
  id: string;
  title: string;
  departmentSlug?: string;
  employmentType?: string;
  postedOn?: string;
  description?: string;
  applyUrl?: string;
}
