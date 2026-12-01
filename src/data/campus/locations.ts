// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: campus.locations
// File: src/data/content/campus/locations.js

import { campus as campusData } from "../data.js";
import type { ImageAsset } from "@/types";

export interface CampusLocation {
  id: string;
  name: string;
  description?: string;
  image?: ImageAsset;
}

export const locations: CampusLocation[] = campusData.locations as CampusLocation[];
