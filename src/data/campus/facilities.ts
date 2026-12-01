// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: campus.facilities
// File: src/data/content/campus/facilities.js

import { campus as campusData } from "../data.js";
import type { ImageAsset } from "@/types";

export interface Facility {
  id: string;
  name: string;
  description?: string;
  image?: ImageAsset;
}

export const facilities: Facility[] = campusData.facilities as Facility[];
