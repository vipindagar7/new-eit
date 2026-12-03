// Types for @/data/campus/locations (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset } from "@/types";

export interface CampusLocation {
  id: string;
  name: string;
  description?: string;
  image?: ImageAsset;
}
