// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
//
// The full list of reasons shown on the Why EIT page. (The six on the home page are separate: home.whyEitPoints.)

import type { WhyEitPoint } from "@/lib/data/home/whyEit";
import { whyEit as whyEitSource } from "../../../data/about/why-eit.js";

export const allWhyEitPoints: WhyEitPoint[] = whyEitSource as WhyEitPoint[];
