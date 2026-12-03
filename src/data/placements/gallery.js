// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.gallery
// File: src/data/content/placements/gallery.json
/** @typedef {import("@/types").GalleryImage} GalleryImage */

import { placements as placementsData } from "../data.js";
/**
 * @type {GalleryImage[]}
 */
export const placementGallery = placementsData.gallery;
