// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: students.achievements
// File: src/data/content/students/achievements.json
/** @typedef {import("@/types/data/students/achievements").StudentAchievement} StudentAchievement */

import { students as studentsData } from "../data.js";
/**
 * @type {StudentAchievement[]}
 */
export const studentAchievements = studentsData.achievements;
