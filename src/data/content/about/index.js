// ABOUT: About pages: history (also the homepage Journey section), governing body, approvals, Chairman and Director messages, mandatory disclosure, committees.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import whyEit from "./why-eit.json" with { type: "json" };
import visionMission from "./vision-mission.json" with { type: "json" };
import history from "./history.json" with { type: "json" };
import governingBody from "./governing-body.json" with { type: "json" };
import approvals from "./approvals.json" with { type: "json" };
import leadershipMessages from "./leadership-messages.json" with { type: "json" };
import mandatoryDisclosure from "./mandatory-disclosure.json" with { type: "json" };
import committees from "./committees.json" with { type: "json" };

export const about = {
  whyEit,
  visionMission,
  history,
  governingBody,
  approvals,
  leadershipMessages,
  mandatoryDisclosure,
  committees,
};
