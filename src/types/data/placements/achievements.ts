// Types for @/data/placements/achievements (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset } from "@/types";

export interface PlacementAchievement {
  id: string;
  title: string;
  description?: string;
  academicYear?: string;
}

/** Old "highest performers" page. */
export interface HighestPerformer {
  id: string;
  name: string;
  company: string;
  batch?: string;
  department?: string;
  photo?: ImageAsset;
}
