// PODCASTS: Podcast speakers and episodes.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import speakers from "./speakers.json" with { type: "json" };
import episodes from "./episodes.json" with { type: "json" };

export const podcasts = {
  speakers,
  episodes,
};
