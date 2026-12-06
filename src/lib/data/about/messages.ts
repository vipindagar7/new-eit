// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { LeadershipMessage } from "@/types";
import { leadershipMessages as leadershipMessagesSource } from "../../../data/about/leadership-messages.js";

/** Chairman's and Director's messages. */
export const leadershipMessages: LeadershipMessage[] = leadershipMessagesSource as LeadershipMessage[];
