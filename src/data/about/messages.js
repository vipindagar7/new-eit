// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.leadershipMessages
// File: src/data/content/about/leadership-messages.json
/** @typedef {import("@/types").LeadershipMessage} LeadershipMessage */

import { about as aboutData } from "../data.js";
/** Chairman's and Director's messages. */
/**
 * @type {LeadershipMessage[]}
 */
export const leadershipMessages = aboutData.leadershipMessages;
