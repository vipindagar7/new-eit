// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: students.projects
// File: src/data/content/students/projects.json
/** @typedef {import("@/types/data/students/projects").StudentProject} StudentProject */

import { students as studentsData } from "../data.js";
/**
 * @type {StudentProject[]}
 */
export const studentProjects = studentsData.projects;
/** Intro to innovation at Echelon (data.js students.innovationIntro). */
export const innovationIntro = studentsData.innovationIntro;
