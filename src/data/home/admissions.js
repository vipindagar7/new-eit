// Admissions call-to-action band at the end of the homepage.
// Every link goes to a page that already exists. No dates or fees are stated here.
/** @typedef {import("@/types").CallToAction} CallToAction */
import { home as homeData } from "../data.js";
// The copy is in src/data/data.js (home.admissionsCta).
/** @type {{
  eyebrow: string;
  title: string[];
  description: string;
  primaryAction: CallToAction;
  secondaryAction: CallToAction;
  links: CallToAction[];
  contactAction: CallToAction;
}} */
export const admissionsCta = homeData.admissionsCta;
