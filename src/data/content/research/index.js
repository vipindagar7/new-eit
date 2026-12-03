// RESEARCH: Research pages: patents, papers, MoUs, R&D committee, FDPs and the IIC, EDC and IPR cells.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import patents from "./patents.json" with { type: "json" };
import journalPapers from "./journal-papers.json" with { type: "json" };
import conferencePapers from "./conference-papers.json" with { type: "json" };
import booksAndChapters from "./books-and-chapters.json" with { type: "json" };
import mous from "./mous.json" with { type: "json" };
import committee from "./committee.json" with { type: "json" };
import fdp from "./fdp.json" with { type: "json" };
import cells from "./cells.json" with { type: "json" };
import rdAbout from "./rd-about.json" with { type: "json" };
import publicationSummary from "./publication-summary.json" with { type: "json" };
import departmentPublications from "./department-publications.json" with { type: "json" };
import consultancy from "./consultancy.json" with { type: "json" };

export const research = {
  patents,
  journalPapers,
  conferencePapers,
  booksAndChapters,
  mous,
  committee,
  fdp,
  cells,
  rdAbout,
  publicationSummary,
  departmentPublications,
  consultancy,
};
