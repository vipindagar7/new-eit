// STUDENTS: Student work, achievements and testimonials ("Voices of EIT").
// Each key of this area lives in its own file next to this one; this index puts them back together.

import projects from "./projects.json" with { type: "json" };
import testimonials from "./testimonials.json" with { type: "json" };
import achievements from "./achievements.json" with { type: "json" };
import innovationIntro from "./innovation-intro.json" with { type: "json" };
import videoTestimonials from "./video-testimonials.json" with { type: "json" };
import academicDistinctions from "./academic-distinctions.json" with { type: "json" };
import prashasti2026 from "./prashasti-2026.json" with { type: "json" };

export const students = {
  projects,
  testimonials,
  achievements,
  innovationIntro,
  videoTestimonials,
  academicDistinctions,
  prashasti2026,
};
