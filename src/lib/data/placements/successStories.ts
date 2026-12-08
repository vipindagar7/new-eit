// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ImageAsset } from "@/types";
import { successStories as successStoriesSource } from "../../../data/placements/success-stories.js";

export interface SuccessStory {
  id: string;
  /** Serial number in PLACED_STUDENTS_DATA — also the photo's file name (public/images/placements/placed-students/<srNo>.webp). */
  srNo?: number;
  studentName: string;
  batch?: string;
  company: string;
  role?: string;
  story?: string;
  photo?: ImageAsset;
}

export const successStories: SuccessStory[] = successStoriesSource as SuccessStory[];
