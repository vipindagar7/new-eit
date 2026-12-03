// HOME: Homepage: hero slides, About block, Why EIT cards, the Breaking News step strip, campus photo collage and the admissions band.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import heroSlides from "./hero-slides.json" with { type: "json" };
import about from "./about.json" with { type: "json" };
import whyEitPoints from "./why-eit-points.json" with { type: "json" };
import workflowSteps from "./workflow-steps.json" with { type: "json" };
import campusMoments from "./campus-moments.json" with { type: "json" };
import admissionsCta from "./admissions-cta.json" with { type: "json" };
import chairmanQuote from "./chairman-quote.json" with { type: "json" };
import placementHighlights from "./placement-highlights.json" with { type: "json" };

export const home = {
  heroSlides,
  about,
  whyEitPoints,
  workflowSteps,
  campusMoments,
  admissionsCta,
  chairmanQuote,
  placementHighlights,
};
