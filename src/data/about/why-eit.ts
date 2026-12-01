// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.whyEit
// File: src/data/content/about/why-eit.js
//
// The full list of reasons shown on the Why EIT page. (The six on the home page are separate: home.whyEitPoints.)

import { about as aboutData } from "../data.js";
import type { WhyEitPoint } from "@/data/home/whyEit";

export const allWhyEitPoints: WhyEitPoint[] = aboutData.whyEit as WhyEitPoint[];
