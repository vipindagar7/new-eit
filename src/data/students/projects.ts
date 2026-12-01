// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: students.projects
// File: src/data/content/students/projects.js

import { students as studentsData } from "../data.js";
import type { ImageAsset } from "@/types";

export interface StudentProject {
  id: string;
  title: string;
  team: string[];
  departmentSlug?: string;
  year?: number;
  summary?: string;
  images?: ImageAsset[];
  url?: string;
}

export const studentProjects: StudentProject[] = studentsData.projects as StudentProject[];

/** Intro to innovation at Echelon (data.js students.innovationIntro). */
export const innovationIntro = (studentsData as unknown as { innovationIntro?: string }).innovationIntro;
