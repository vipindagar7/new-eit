// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { GalleryImage } from "@/types";
import { galleries as galleriesSource } from "../../../data/campus/galleries.js";

export interface Gallery {
  id: string;
  title: string;
  images: GalleryImage[];
}

export const galleries: Gallery[] = galleriesSource as Gallery[];
