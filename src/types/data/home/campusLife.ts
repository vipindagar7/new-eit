// Types for @/data/home/campusLife (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset } from "@/types";

export interface CampusMoment {
  id: string;
  title: string;
  caption?: string;
  image: ImageAsset;
}
