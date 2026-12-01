import type { ReactNode } from "react";
import { CentresSection } from "@/components/home/CentresSection";
import { HistoryTimeline } from "@/components/pages/HistoryTimeline";
import { HistoryLine } from "@/components/pages/HistoryLine";
import { WhyEitList } from "@/components/pages/WhyEitList";
import { PageSection } from "@/components/pages/PageSection";
import { WhyEitCards } from "@/components/pages/WhyEitCards";
import { WorkflowStrip } from "@/components/pages/WorkflowStrip";
import { DataTable } from "@/components/pages/DataTable";
import { getCentres, getHistory } from "@/lib/content";
import { getInfoTable, getWhyEitPoints } from "@/lib/design-content";

/**
 * The Section Library: every reusable section the website's code offers, listed once here. The CMS
 * reads this list (GET /api/section-library) and shows each entry as a visual card with a live
 * preview (/section-preview/<key>), so Root can see exactly what a section looks like before
 * placing it on a page (Site Builder -> Page Sections, with the key "lib:<key>").
 *
 * To add a section: write the component, add one entry below that renders it with its own data,
 * and redeploy. It then shows up in the CMS library on its own; nothing else has to change. A
 * section is a fixed layout: its content comes from the CMS content it already reads, never from
 * code typed into the CMS.
 *
 * `render` receives `preview: true` for the CMS gallery, where an entry with no content yet should
 * fall back to a few sample items so the card is never blank.
 */
export interface LibrarySection {
  key: string;
  name: string;
  category: "Cards" | "Timelines" | "Navigation" | "Stats and journeys" | "Tables";
  description: string;
  /** Height in px the CMS gallery draws this section's preview at (the page is 1280px wide). Defaults to 760. */
  previewHeight?: number;
  /** `arg` is the part after the key in a Page Sections row, e.g. "btech-fees-2026" for "lib:data-table:btech-fees-2026". */
  /** Layouts this section offers besides its default; Root picks one in Page Sections ("Layout"). */
  variants?: { key: string; name: string }[];
  render: (ctx: { preview: boolean; arg?: string; variant?: string }) => Promise<ReactNode> | ReactNode;
}

const SAMPLE_HISTORY = [
  { id: "s1", year: "2007", title: "Institute founded", description: "<ul><li>First campus opened in Faridabad</li><li>AICTE approval received</li></ul>" },
  { id: "s2", year: "2014", title: "NBA accreditation", description: "<ul><li>Programs accredited</li></ul>" },
  { id: "s3", year: "2019", title: "Centres of Excellence launched", description: "<ul><li>Industry labs inaugurated</li></ul>" },
];

const SAMPLE_TABLE = {
  title: "Sample fee structure",
  caption: undefined as string | undefined,
  columns: ["Program", "Year 1", "Year 2"],
  rows: [
    ["B.Tech CSE", "Sample", "Sample"],
    ["B.Tech ECE", "Sample", "Sample"],
  ],
};

export const librarySections: LibrarySection[] = [
  {
    key: "why-eit-cards",
    name: "Why EIT cards",
    category: "Cards",
    description: "Colourful accordion cards: the first six show, the rest sit behind a Show all button. Content: Why EIT Cards.",
    variants: [{ key: "list", name: "Plain list, all open" }],
    render: async ({ variant }) => {
      const points = await getWhyEitPoints();
      return <PageSection name="default">{variant === "list" ? <WhyEitList points={points} /> : <WhyEitCards points={points} />}</PageSection>;
    },
  },
  {
    key: "workflow-strip",
    name: "Workflow strip",
    category: "Stats and journeys",
    description: "Icon steps joined by arrows, ending in an emphasised final step. Content: Workflow Steps.",
    render: () => (
      <PageSection name="default">
        <WorkflowStrip />
      </PageSection>
    ),
  },
  {
    key: "centres-ring",
    name: "Magnificent Seven ring",
    category: "Cards",
    description: "Centres as numbered badges around a central circle, with a hover effect. Content: Centres.",
    previewHeight: 1180,
    variants: [{ key: "grid", name: "Card grid" }],
    render: async ({ variant }) => <CentresSection centres={await getCentres()} variant={variant === "grid" ? "grid" : "ring"} />,
  },
  {
    key: "history-timeline",
    name: "Pinned-card timeline",
    category: "Timelines",
    description: "Tilted numbered cards with a pin, joined by a dashed curved path. Content: History.",
    previewHeight: 1100,
    variants: [{ key: "line", name: "Plain vertical line" }],
    render: async ({ preview, variant }) => {
      const real = await getHistory();
      const milestones = real.length > 0 ? real : preview ? SAMPLE_HISTORY : [];
      return (
        <PageSection name="history" bg="parchment" eyebrow="Our journey" title={["2007 to", "the present"]}>
          {variant === "line" ? <HistoryLine milestones={milestones} /> : <HistoryTimeline milestones={milestones} />}
        </PageSection>
      );
    },
  },
  {
    key: "data-table",
    name: "Table",
    category: "Tables",
    description: 'A table built in Site Builder -> Tables (fees, calendars, rules). Place it with the key "lib:data-table:" plus the table\'s key.',
    previewHeight: 520,
    render: async ({ preview, arg }) => {
      const table = arg ? await getInfoTable(arg) : null;
      const shown = table ?? (preview ? SAMPLE_TABLE : null);
      if (!shown) return null;
      return (
        <PageSection name="default">
          <DataTable title={shown.title} captionHtml={shown.caption} columns={shown.columns} rows={shown.rows} />
        </PageSection>
      );
    },
  },
];

export function getLibrarySection(key: string): LibrarySection | undefined {
  return librarySections.find((s) => s.key === key);
}
