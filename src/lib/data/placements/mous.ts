// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { Mou } from "@/types";
import { mous as mousSource } from "../../../data/placements/mous.js";

export const placementMous: Mou[] = mousSource as Mou[];
