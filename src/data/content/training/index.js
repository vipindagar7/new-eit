// TRAINING: the Training page (/training), its detail pages (/training/<slug>) and the trainings listed on every lab page (/centres/<slug>).
// Each training belongs to ONE domain (the group on the Training page) and ONE centre/lab (its own page).
// The trainings come from the labs PDF (each lab's programme and the certification/course tables). `kind` is "program" (the lab's
// flagship programme), "certification" or "course". Optional fields: `topics`, `outcomes`, `group`, `link` (external course page), `order`.
// To add a training, copy an entry in `trainings`, change `slug`/`title` and pick a `domain` id and a `centre` slug.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import page from "./page.json" with { type: "json" };
import domains from "./domains.json" with { type: "json" };
import trainings from "./trainings.json" with { type: "json" };
import pathways from "./pathways.json" with { type: "json" };
import partners from "./partners.json" with { type: "json" };

export const training = {
  page,
  domains,
  trainings,
  pathways,
  partners,
};
