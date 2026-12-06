// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ImageAsset } from "@/types";
import { achievements as achievementsSource } from "../../../data/placements/achievements.js";
import { highestPerformers as highestPerformersSource } from "../../../data/placements/highest-performers.js";

export interface PlacementAchievement {
  id: string;
  title: string;
  description?: string;
  academicYear?: string;
}

export const placementAchievements: PlacementAchievement[] = achievementsSource as PlacementAchievement[];

/** Old "highest performers" page. */
export interface HighestPerformer {
  id: string;
  name: string;
  company: string;
  batch?: string;
  department?: string;
  photo?: ImageAsset;
}

export const highestPerformers: HighestPerformer[] = highestPerformersSource as HighestPerformer[];
