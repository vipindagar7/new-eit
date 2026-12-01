// Admissions call-to-action band at the end of the homepage.
// Every link goes to a page that already exists. No dates or fees are stated here.

import type { CallToAction } from "@/types";
import { home as homeData } from "../data.js";

// The copy is in src/data/data.js (home.admissionsCta).
export const admissionsCta = homeData.admissionsCta as {
  eyebrow: string;
  title: string[];
  description: string;
  primaryAction: CallToAction;
  secondaryAction: CallToAction;
  links: CallToAction[];
  contactAction: CallToAction;
};
