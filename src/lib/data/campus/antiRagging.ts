// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { PolicySection } from "../placements/policy";
import { antiRagging as antiRaggingSource } from "../../../data/campus/anti-ragging.js";

export const antiRaggingPolicy: PolicySection[] = antiRaggingSource as PolicySection[];
