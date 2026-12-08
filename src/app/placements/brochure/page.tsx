import { notFound } from "next/navigation";
import { PLACEMENT_BROCHURE, isEmptyPage } from "@/lib/empty-pages";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { DocumentList } from "@/components/pages/DocumentList";
import type { SiteDocument } from "@/types";
import { getSeoMetadata } from "@/lib/seo";

const path = "/placements/brochure";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  if (await isEmptyPage(path)) notFound();
  return (
    <>
      <PageHero
        path={path}
        eyebrow="Placements"
        title={["Placement", "Brochure"]}
        description="A downloadable overview of the placement cell, its process and its recruiters."
        tone="peach"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  <DocumentList documents={[{ id: "placement-brochure", title: "Placement Brochure", file: PLACEMENT_BROCHURE, available: true } as SiteDocument]} />
                  <PageContentBlocks path={path} className="mt-14" />
              </SectionPageShell>
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
