/**
 * Server-only: pages that have no data at all yet. They are left out of the menu, sidebars, footer, hub link lists and
 * the sitemap, open as "not found", and are written to the server log as missing ("[data-missing] Page: …").
 * As soon as their data is added they come back by themselves.
 */
import { cache } from "react";
import { getDocumentsByCategory, getEntranceExam, getPlacementActivities, getRecruitersSpeak } from "@/lib/content";
import { publicFileExists } from "@/lib/public-files";
import { reportMissing } from "@/lib/missing-data";

/** Placement brochure PDF: put the file here and the Placement Brochure page appears. */
export const PLACEMENT_BROCHURE = "/files/placements/placement-brochure.pdf";

const checks: Record<string, { what: string; empty: () => Promise<boolean> }> = {
  "/admissions/ipu-cet": { what: "IPU CET details", empty: async () => !(await getEntranceExam("ipu-cet")) },
  "/admissions/brochure": { what: "admission brochure PDFs", empty: async () => !(await getDocumentsByCategory("brochures")).some((d) => d.available) },
  "/placements/brochure": { what: `placement brochure PDF (${PLACEMENT_BROCHURE})`, empty: async () => !publicFileExists(PLACEMENT_BROCHURE) },
  "/placements/recruiters-speak": { what: "recruiter quotes", empty: async () => (await getRecruitersSpeak()).length === 0 },
  "/placements/industrial-visits": { what: "industrial visits", empty: async () => (await getPlacementActivities("industrial-visit")).length === 0 },
};

export const getEmptyPages = cache(async (): Promise<Set<string>> => {
  const out = new Set<string>();
  await Promise.all(
    Object.entries(checks).map(async ([path, c]) => {
      if (await c.empty()) {
        out.add(path);
        reportMissing(`Page ${path} (hidden)`, c.what);
      }
    }),
  );
  return out;
});

export async function isEmptyPage(path: string) {
  return (await getEmptyPages()).has(path);
}
