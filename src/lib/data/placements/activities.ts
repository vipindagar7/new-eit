// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ImageAsset } from "@/types";
import { activities as activitiesSource } from "../../../data/placements/activities.js";

export type PlacementActivityKind =
  | "industrial-visit"
  | "expert-lecture"
  | "hr-conclave"
  | "job-fair"
  | "skill-development";

export interface PlacementActivity {
  id: string;
  kind: PlacementActivityKind;
  title: string;
  date?: string;
  description?: string;
  images?: ImageAsset[];
}

export const placementActivities: PlacementActivity[] = activitiesSource as PlacementActivity[];
