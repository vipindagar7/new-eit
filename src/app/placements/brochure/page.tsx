import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getSeoMetadata } from "@/lib/seo";

const path = "/placements/brochure";

export const generateMetadata = () => getSeoMetadata(path);

export default function Page() {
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
                  <SectionNote title="The placement brochure is being finalised">
                    A downloadable PDF will appear here once the placement cell publishes it. In the meantime, browse the
                    placement process, policy and recruiters below.
                  </SectionNote>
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
