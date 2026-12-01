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

const sectionMeta = {
  "hod-message": {
    title: "HoD's Message",
    description: "A welcome note from the department's Head.",
    icon: "message",
  },
  vision: {
    title: "Vision",
    description: "The department's vision and mission statements.",
    icon: "vision",
  },
  peo: {
    title: "PEO, PO and PSO",
    description: "Program educational objectives, program outcomes and program-specific outcomes.",
    icon: "target",
  },
  pos: {
    title: "Program Outcomes (PO)",
    description: "The skills and knowledge graduates carry out of this program.",
    icon: "check",
  },
  faculty: {
    title: "Faculty",
    description: "Meet the faculty members teaching in this department.",
    icon: "faculty",
  },
  dqac: {
    title: "DQAC",
    description: "The Department Quality Assurance Cell's activities and reports.",
    icon: "dqac",
  },
  labs: {
    title: "Laboratories",
    description: "Laboratories and equipment available to students.",
    icon: "labs",
  },
  magazines: {
    title: "Magazines",
    description: "Department magazines and student publications.",
    icon: "magazines",
  },
  newsletter: {
    title: "Newsletter",
    description: "Newsletters covering department news and updates.",
    icon: "newsletter",
  },
  "teaching-learning-process": {
    title: "Teaching-Learning Process",
    description: "How teaching and learning is structured in this department.",
    icon: "teaching",
  },
  "innovation-in-teaching-learning": {
    title: "Innovation in Teaching and Learning",
    description: "Innovative teaching practices adopted by the department.",
    icon: "innovation",
  },
  "placement-data": {
    title: "Placement Data",
    description: "Placement statistics and outcomes for this department's graduates.",
    icon: "placement",
  },
} as const satisfies Record<string, { title: string; description: string; icon: SectionIconKey }>;

type SectionSlug = keyof typeof sectionMeta;

const section = (slug: SectionSlug, legacyFile?: string): DepartmentSection => ({
  slug,
  title: sectionMeta[slug].title,
  description: sectionMeta[slug].description,
  icon: sectionMeta[slug].icon,
  ...(legacyFile ? { legacyPath: `/${legacyFile}` } : {}),
});

/** Every department gets the same sub-pages, in the same order. Old-site files (for redirects) where they existed. */
const STANDARD_SECTIONS: SectionSlug[] = ["hod-message", "vision", "peo", "faculty", "dqac", "labs", "magazines", "newsletter", "teaching-learning-process", "innovation-in-teaching-learning", "placement-data"];
const standardSections = (legacy: Partial<Record<SectionSlug, string>>): DepartmentSection[] => STANDARD_SECTIONS.map((slug) => section(slug, legacy[slug]));

export const departments: Department[] = [
  {
    slug: "computer-science-engineering",
    name: "Computer Science and Engineering",
    shortName: "CSE",
    legacyPath: "/computer-science-engineering.php",
    journalPapersLegacyPath: "/csjp.php",
    sections: standardSections({ "hod-message": "cse-hod-messege.php", "peo": "cse-peo.php", "faculty": "cse-faculty.php", "dqac": "cse-dqac.php", "labs": "cse-department-lab.php", "magazines": "cse-magazines.php", "newsletter": "cse-newsletter.php", "teaching-learning-process": "cse-teaching-learning-process.php", "innovation-in-teaching-learning": "cse-innovation-teaching-learning.php", "placement-data": "cse-placement-data.php" }),
  },
  {
    slug: "dca",
    name: "Department of Computer Applications",
    shortName: "DCA",
    legacyPath: "/dca-department.php",
    journalPapersLegacyPath: "/dcajp.php",
    sections: standardSections({ "peo": "dca-peo.php", "faculty": "dca-faculty.php", "labs": "dca-department-lab.php", "newsletter": "dca-newsletter.php" }),
  },
  {
    slug: "has",
    name: "Humanities and Applied Sciences",
    shortName: "HAS",
    legacyPath: "/has-department.php",
    sections: standardSections({ "peo": "has-pos.php", "faculty": "has-faculty.php", "dqac": "has-dqac.php", "labs": "has-department-lab.php", "newsletter": "has-newsletter.php" }),
  },
  {
    slug: "dms",
    name: "Department of Management Studies",
    shortName: "DMS",
    legacyPath: "/dms-department.php",
    sections: standardSections({ "vision": "dms-vision.php", "peo": "dms-peo.php", "faculty": "dms-faculty.php", "dqac": "dms-dqac.php", "labs": "dms-department-lab.php", "newsletter": "dms-newsletter.php" }),
  },
  {
    slug: "mechanical-engineering",
    name: "Mechanical Engineering",
    shortName: "ME",
    legacyPath: "/mechanical-engineering.php",
    journalPapersLegacyPath: "/mejp.php",
    sections: standardSections({ "peo": "me-peo.php", "faculty": "me-faculty.php", "labs": "me-department-lab.php", "newsletter": "me-newsletter.php" }),
  },
  {
    slug: "electronics-communication-engineering",
    name: "Electronics and Communication Engineering",
    shortName: "ECE",
    legacyPath: "/electronics-communication-engineering.php",
    journalPapersLegacyPath: "/ecjp.php",
    sections: standardSections({ "peo": "ece-peo.php", "faculty": "ece-faculty.php", "dqac": "ece-dqac.php", "labs": "ece-department-lab.php", "newsletter": "ece-newsletter.php" }),
  },
  {
    slug: "civil-engineering",
    name: "Civil Engineering",
    shortName: "CE",
    legacyPath: "/civil-engineering.php",
    journalPapersLegacyPath: "/cejp.php",
    sections: standardSections({ "peo": "ce-peo.php", "faculty": "ce-faculty.php", "labs": "ce-department-lab.php", "newsletter": "ce-newsletter.php" }),
  },
];

export const getDepartment = (slug: string) => departments.find((d) => d.slug === slug);

export const journalPaperDepartments = departments.filter((d) => d.journalPapersLegacyPath);
