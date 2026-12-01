// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: campus.antiRagging
// File: src/data/content/campus/anti-ragging.js

import { campus as campusData } from "../data.js";
import type { PolicySection } from "../placements/policy";

export const antiRaggingPolicy: PolicySection[] = campusData.antiRagging as PolicySection[];
