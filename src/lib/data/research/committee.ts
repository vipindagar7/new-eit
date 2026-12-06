// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { CommitteeMember } from "@/types";
import { committee as committeeSource } from "../../../data/research/committee.js";
import { rdAbout as rdAboutSource } from "../../../data/research/rd-about.js";

const researchData = { committee: committeeSource, rdAbout: rdAboutSource };

export const rdCommittee: CommitteeMember[] = committeeSource as CommitteeMember[];

/** R&D Committee overview text and goals (src/data/research/. */
export const rdAbout: { intro?: string; goals?: string[] } = (researchData as { rdAbout?: { intro?: string; goals?: string[] } }).rdAbout ?? {};
