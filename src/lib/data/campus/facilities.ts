// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ImageAsset } from "@/types";
import { facilities as facilitiesSource } from "../../../data/campus/facilities.js";

export interface Facility {
  id: string;
  name: string;
  description?: string;
  image?: ImageAsset;
}

export const facilities: Facility[] = facilitiesSource as Facility[];
