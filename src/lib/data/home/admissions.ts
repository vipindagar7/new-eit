// Admissions call-to-action band at the end of the homepage.
// Every link goes to a page that already exists. No dates or fees are stated here.

import type { CallToAction } from "@/types";
import { admissionsCta as admissionsCtaSource } from "../../../data/home/admissions-cta.js";

// The copy is in src/data/home/.
export const admissionsCta = admissionsCtaSource as {
  eyebrow: string;
  title: string[];
  description: string;
  primaryAction: CallToAction;
  secondaryAction: CallToAction;
  links: CallToAction[];
  contactAction: CallToAction;
};
