// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: students.achievements
// File: src/data/content/students/achievements.js

import { students as studentsData } from "../data.js";
export interface StudentAchievement {
  id: string;
  title: string;
  students: string[];
  date?: string;
  description?: string;
}

export const studentAchievements: StudentAchievement[] = studentsData.achievements as StudentAchievement[];
