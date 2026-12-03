// Types for @/data/students/achievements (moved out of the data folder; the data itself is plain JS/JSON).

export interface StudentAchievement {
  id: string;
  title: string;
  students: string[];
  date?: string;
  description?: string;
}
