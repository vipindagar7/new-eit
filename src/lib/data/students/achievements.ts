// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { achievements as achievementsSource } from "../../../data/students/achievements.js";

export interface StudentAchievement {
  id: string;
  title: string;
  students: string[];
  date?: string;
  description?: string;
}

export const studentAchievements: StudentAchievement[] = achievementsSource as StudentAchievement[];
