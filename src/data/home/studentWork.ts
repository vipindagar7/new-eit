// Student Work section. Projects live in data/students/projects.ts.

import type { SlideshowSection } from "./centres";

export const studentWorkSection: SlideshowSection = {
  eyebrow: "Student Work",
  title: ["Ideas students", "have built"],
  description: "Projects from classrooms, labs and clubs, made by the people who study here.",
  intervalMs: 5500,
  action: { label: "See All Student Work", href: "/student-work" },
};

/** The best few projects shown on the home page (ids from data.js students.projects), in display order. Empty = show all. /student-work always lists every project. */
export const featuredProjectIds: string[] = [
  "startup-circuit-crate",
  "startup-deval-technologies",
  "project-third-eye-for-blind",
  "project-humanoid-robot",
  "project-medimap",
  "project-gas-leakage-detection-and-alert-system",
];
