// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: podcasts.episodes
// File: src/data/content/podcasts/episodes.json
/** @typedef {import("@/types/data/podcasts/episodes").PodcastEpisode} PodcastEpisode */

import { podcasts as podcastsData } from "../data.js";
/**
 * @type {PodcastEpisode[]}
 */
export const episodes = podcastsData.episodes;
