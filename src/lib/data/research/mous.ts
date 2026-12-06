// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { Mou } from "@/types";
import { mous as mousSource } from "../../../data/research/mous.js";

export const researchMous: Mou[] = mousSource as Mou[];
