// Types for @/data/students/testimonials (moved out of the data folder; the data itself is plain JS/JSON).

export interface VideoTestimonial {
  id: string;
  platform: "youtube" | "instagram";
  /** Page to open. */
  url: string;
  /** Embeddable player address (YouTube only). */
  embed?: string;
}
