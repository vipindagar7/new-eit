// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.achievements, placements.highestPerformers
// File: src/data/content/placements/achievements.js, src/data/content/placements/highest-performers.js

import { placements as placementsData } from "../data.js";
import type { ImageAsset } from "@/types";

export interface PlacementAchievement {
  id: string;
  title: string;
  description?: string;
  academicYear?: string;
}

export const placementAchievements: PlacementAchievement[] = placementsData.achievements as PlacementAchievement[];

/** Old "highest performers" page. */
export interface HighestPerformer {
  id: string;
  name: string;
  company: string;
  batch?: string;
  department?: string;
  photo?: ImageAsset;
}

export const highestPerformers: HighestPerformer[] = placementsData.highestPerformers as HighestPerformer[];
