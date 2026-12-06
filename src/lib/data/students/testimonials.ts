// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { Testimonial } from "@/types";
import { testimonials as testimonialsSource } from "../../../data/students/testimonials.js";
import { videoTestimonials as videoTestimonialsSource } from "../../../data/students/video-testimonials.js";

const studentsData = { testimonials: testimonialsSource, videoTestimonials: videoTestimonialsSource };

export const studentTestimonials: Testimonial[] = testimonialsSource as Testimonial[];

export interface VideoTestimonial {
  id: string;
  platform: "youtube" | "instagram";
  /** Page to open. */
  url: string;
  /** Embeddable player address (YouTube only). */
  embed?: string;
}
/** Video testimonials (src/data/students/: YouTube Shorts are embedded, Instagram reels are linked. */
export const videoTestimonials = (studentsData as unknown as { videoTestimonials?: { title: string; intro: string; videos: VideoTestimonial[] } }).videoTestimonials;
