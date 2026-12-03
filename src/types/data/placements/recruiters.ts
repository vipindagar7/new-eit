// Types for @/data/placements/recruiters (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset } from "@/types";

export interface Recruiter {
  id: string;
  name: string;
  sector?: string;
  logo?: ImageAsset;
}
