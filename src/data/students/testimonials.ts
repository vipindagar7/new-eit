// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: students.testimonials
// File: src/data/content/students/testimonials.js

import { students as studentsData } from "../data.js";
import type { Testimonial } from "@/types";

export const studentTestimonials: Testimonial[] = studentsData.testimonials as Testimonial[];

export interface VideoTestimonial {
  id: string;
  platform: "youtube" | "instagram";
  /** Page to open. */
  url: string;
  /** Embeddable player address (YouTube only). */
  embed?: string;
}
/** Video testimonials (data.js students.videoTestimonials): YouTube Shorts are embedded, Instagram reels are linked. */
export const videoTestimonials = (studentsData as unknown as { videoTestimonials?: { title: string; intro: string; videos: VideoTestimonial[] } }).videoTestimonials;
