// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { LeadershipMessage, Testimonial } from "@/types";
import { studentsSpeak as studentsSpeakSource } from "../../../data/placements/students-speak.js";
import { recruitersSpeak as recruitersSpeakSource } from "../../../data/placements/recruiters-speak.js";
import { messages as messagesSource } from "../../../data/placements/messages.js";

/** "Students Speak" */
export const studentsSpeak: Testimonial[] = studentsSpeakSource as Testimonial[];

/** "Recruiters Speak" */
export const recruitersSpeak: Testimonial[] = recruitersSpeakSource as Testimonial[];

/** Message from HoD and Career Development and Outreach Division. */
export const placementMessages: LeadershipMessage[] = messagesSource as LeadershipMessage[];
