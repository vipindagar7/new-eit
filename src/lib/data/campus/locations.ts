// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ImageAsset } from "@/types";
import { locations as locationsSource } from "../../../data/campus/locations.js";

export interface CampusLocation {
  id: string;
  name: string;
  description?: string;
  image?: ImageAsset;
}

export const locations: CampusLocation[] = locationsSource as CampusLocation[];
