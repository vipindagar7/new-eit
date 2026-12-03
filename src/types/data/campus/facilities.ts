// Types for @/data/campus/facilities (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset } from "@/types";

export interface Facility {
  id: string;
  name: string;
  description?: string;
  image?: ImageAsset;
}
