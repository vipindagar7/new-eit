// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ImageAsset } from "@/types";
import { projects as projectsSource } from "../../../data/students/projects.js";
import { innovationIntro as innovationIntroSource } from "../../../data/students/innovation-intro.js";

const studentsData = { projects: projectsSource, innovationIntro: innovationIntroSource };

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

export const studentProjects: StudentProject[] = projectsSource as StudentProject[];

/** Intro to innovation at Echelon (src/data/students/. */
export const innovationIntro = (studentsData as unknown as { innovationIntro?: string }).innovationIntro;
