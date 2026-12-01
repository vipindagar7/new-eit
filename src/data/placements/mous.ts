// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.mous
// File: src/data/content/placements/mous.js

import { placements as placementsData } from "../data.js";
import type { Mou } from "@/types";

export const placementMous: Mou[] = placementsData.mous as Mou[];
