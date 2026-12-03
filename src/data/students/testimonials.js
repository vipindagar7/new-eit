// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: students.testimonials
// File: src/data/content/students/testimonials.json
/** @typedef {import("@/types").Testimonial} Testimonial */
/** @typedef {import("@/types/data/students/testimonials").VideoTestimonial} VideoTestimonial */

import { students as studentsData } from "../data.js";
/**
 * @type {Testimonial[]}
 */
export const studentTestimonials = studentsData.testimonials;
/** Video testimonials (data.js students.videoTestimonials): YouTube Shorts are embedded, Instagram reels are linked. */
/** @type {{ title: string; intro: string; videos: VideoTestimonial[] } | undefined} */
export const videoTestimonials = /** @type {any} */ (studentsData).videoTestimonials;
