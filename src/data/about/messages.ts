// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.leadershipMessages
// File: src/data/content/about/leadership-messages.js

import { about as aboutData } from "../data.js";
import type { LeadershipMessage } from "@/types";

/** Chairman's and Director's messages. */
export const leadershipMessages: LeadershipMessage[] = aboutData.leadershipMessages as LeadershipMessage[];
