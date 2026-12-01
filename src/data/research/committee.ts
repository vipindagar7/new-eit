// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: research.committee
// File: src/data/content/research/committee.js

import { research as researchData } from "../data.js";
import type { CommitteeMember } from "@/types";

export const rdCommittee: CommitteeMember[] = researchData.committee as CommitteeMember[];

/** R&D Committee overview text and goals (data.js: research.rdAbout). */
export const rdAbout: { intro?: string; goals?: string[] } = (researchData as { rdAbout?: { intro?: string; goals?: string[] } }).rdAbout ?? {};
