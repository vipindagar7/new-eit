// HOME: Homepage: hero slides, About block, Why EIT cards, the Breaking News step strip, campus photo collage and the admissions band.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import { heroSlides } from "./hero-slides.js";
import { about } from "./about.js";
import { whyEitPoints } from "./why-eit-points.js";
import { workflowSteps } from "./workflow-steps.js";
import { campusMoments } from "./campus-moments.js";
import { admissionsCta } from "./admissions-cta.js";

export const home = {
  heroSlides,
  about,
  whyEitPoints,
  workflowSteps,
  campusMoments,
  admissionsCta,
};
