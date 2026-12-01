// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.studentsSpeak, placements.recruitersSpeak, placements.messages
// File: src/data/content/placements/students-speak.js, src/data/content/placements/recruiters-speak.js, src/data/content/placements/messages.js

import { placements as placementsData } from "../data.js";
import type { LeadershipMessage, Testimonial } from "@/types";

/** "Students Speak" */
export const studentsSpeak: Testimonial[] = placementsData.studentsSpeak as Testimonial[];

/** "Recruiters Speak" */
export const recruitersSpeak: Testimonial[] = placementsData.recruitersSpeak as Testimonial[];

/** Message from HoD and Career Development and Outreach Division. */
export const placementMessages: LeadershipMessage[] = placementsData.messages as LeadershipMessage[];
