// Types for @/data/departments/departments (moved out of the data folder; the data itself is plain JS/JSON).
import type { sectionMeta } from "@/data/departments/departments";

/**
 * Departments and their sub-pages.
 *
 * Every department on the old site had a landing page plus a set of sub-pages
 * (`cse-faculty.php`, `ece-dqac.php`, …). They now live under:
 *   /departments/<department>
 *   /departments/<department>/<section>
 *
 * `legacyPath` keeps the old URL so it can be redirected (see data/legacy/redirects.ts).
 *
 * NOTE: names for DCA, HAS and DMS are expanded from their URL codes and should be
 * confirmed by the institute before they are shown publicly.
 */

export interface DepartmentSection {
  slug: string;
  title: string;
  /** Old site URL, redirected here. Absent for sections the old site did not have. */
  legacyPath?: string;
  /** One line describing what this section holds, shown on the department overview's section grid. */
  description: string;
  /** Key into components/pages/section-icons.ts — kept as a string so this data file stays React-free. */
  icon: SectionIconKey;
}

export interface Department {
  slug: string;
  name: string;
  shortName: string;
  legacyPath: string;
  sections: DepartmentSection[];
  /** Old `csjp.php`-style page listing the department's journal papers. */
  journalPapersLegacyPath?: string;
}

export type SectionIconKey =
  | "message"
  | "vision"
  | "target"
  | "check"
  | "faculty"
  | "dqac"
  | "labs"
  | "magazines"
  | "newsletter"
  | "teaching"
  | "innovation"
  | "placement";

export type SectionSlug = keyof typeof sectionMeta;
