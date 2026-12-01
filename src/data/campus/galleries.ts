// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: campus.galleries
// File: src/data/content/campus/galleries.js

import { campus as campusData } from "../data.js";
import type { GalleryImage } from "@/types";

export interface Gallery {
  id: string;
  title: string;
  images: GalleryImage[];
}

export const galleries: Gallery[] = campusData.galleries as Gallery[];
