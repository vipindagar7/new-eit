// Types for @/data/placements/activities (moved out of the data folder; the data itself is plain JS/JSON).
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
