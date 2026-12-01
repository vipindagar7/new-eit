// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.activities
// File: src/data/content/placements/activities.js

import { placements as placementsData } from "../data.js";
import type { ImageAsset } from "@/types";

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

export const placementActivities: PlacementActivity[] = placementsData.activities as PlacementActivity[];
