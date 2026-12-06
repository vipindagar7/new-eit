// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { GalleryImage } from "@/types";
import { gallery as gallerySource } from "../../../data/placements/gallery.js";

export const placementGallery: GalleryImage[] = gallerySource as GalleryImage[];
