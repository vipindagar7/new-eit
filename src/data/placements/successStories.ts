// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.successStories
// File: src/data/content/placements/success-stories.js

import { placements as placementsData } from "../data.js";
import type { ImageAsset } from "@/types";

export interface SuccessStory {
  id: string;
  studentName: string;
  batch?: string;
  company: string;
  role?: string;
  story?: string;
  photo?: ImageAsset;
}

export const successStories: SuccessStory[] = placementsData.successStories as SuccessStory[];
