import { cmsFetch } from "@/lib/cms";
import { workflowSteps as workflowStepsData } from "@/data/home/workflow-steps";
import { whyEitPoints as localWhyEitPoints } from "@/lib/data/home/whyEit";
import type { WhyEitPoint } from "@/lib/data/home/whyEit";

/**
 * Content for the Why EIT cards and the workflow strip, CMS-managed from Site Builder -> Why EIT
 * Cards and Workflow Steps. Both fail open: a CMS that is down or has no rows falls back to the
 * content that used to live in the code, so the site never shows an empty section.
 */

type Row = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

const HEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const FALLBACK_ACCENTS = ["#CFE7EC", "#D3E9DC", "#F3C4AA", "#F5ED8F", "#C8A5C9", "#E79BB2"];

export async function getWhyEitPoints(): Promise<WhyEitPoint[]> {
  const rows = await cmsFetch<Row>("why-eit-points");
  const real = rows
    .filter((r) => r.visible !== false && typeof r.title === "string" && typeof r.body === "string")
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((r, i) => ({
      id: String(r.id ?? i),
      title: r.title as string,
      body: r.body as string,
      href: typeof r.href === "string" && r.href ? r.href : "",
      accent: typeof r.accent === "string" && HEX.test(r.accent) ? r.accent : FALLBACK_ACCENTS[i % FALLBACK_ACCENTS.length],
    }));
  return real.length > 0 ? real : localWhyEitPoints;
}

export type WorkflowIcon = "search" | "atom" | "cpu" | "wrench" | "network" | "globe" | "lightbulb" | "rocket" | "award" | "users" | "book" | "briefcase";

export interface WorkflowStep {
  id: string;
  label: string;
  icon: WorkflowIcon;
  highlight: boolean;
}

const ICONS: readonly WorkflowIcon[] = ["search", "atom", "cpu", "wrench", "network", "globe", "lightbulb", "rocket", "award", "users", "book", "briefcase"];

// The steps are listed in src/data/src/data (home.workflowSteps).
const DEFAULT_STEPS = workflowStepsData as WorkflowStep[];

export async function getWorkflowSteps(): Promise<WorkflowStep[]> {
  const rows = await cmsFetch<Row>("workflow-steps");
  const real = rows
    .filter((r) => r.visible !== false && typeof r.label === "string" && r.label)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((r, i) => ({
      id: String(r.id ?? i),
      label: r.label as string,
      icon: ICONS.includes(r.icon) ? (r.icon as WorkflowIcon) : "lightbulb",
      highlight: r.highlight === true,
    }));
  return real.length > 0 ? real : DEFAULT_STEPS;
}

export interface InfoTable {
  slug: string;
  title: string;
  caption?: string;
  columns: string[];
  rows: string[][];
}

/** One editable table by its key (CMS: Site Builder -> Tables). null when it does not exist, is hidden, or the CMS is unreachable. */
export async function getInfoTable(slug: string): Promise<InfoTable | null> {
  const rows = await cmsFetch<Row>("info-tables", { slug });
  const r = rows.find((x) => x.slug === slug && x.visible !== false);
  const data = r?.data as { columns?: unknown; rows?: unknown } | null | undefined;
  if (!r || !data || !Array.isArray(data.columns) || !Array.isArray(data.rows) || data.columns.length === 0) return null;
  return {
    slug,
    title: typeof r.title === "string" ? r.title : "",
    caption: typeof r.caption === "string" && r.caption ? r.caption : undefined,
    columns: data.columns.map(String),
    rows: data.rows.filter(Array.isArray).map((row) => (row as unknown[]).map(String)),
  };
}
