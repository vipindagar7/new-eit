// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.recruiters
// File: src/data/content/placements/recruiters.js

import { placements as placementsData } from "../data.js";
import type { ImageAsset } from "@/types";

export interface Recruiter {
  id: string;
  name: string;
  sector?: string;
  logo?: ImageAsset;
}

export const recruiters: Recruiter[] = placementsData.recruiters as Recruiter[];
