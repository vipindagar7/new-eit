// Types for @/data/campus/galleries (moved out of the data folder; the data itself is plain JS/JSON).
import type { GalleryImage } from "@/types";

export interface Gallery {
  id: string;
  title: string;
  images: GalleryImage[];
}
