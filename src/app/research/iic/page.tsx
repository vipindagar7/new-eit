import { ResearchCellDetails } from "@/components/pages/ResearchCellDetails";
import { CommitteeTable } from "@/components/pages/CommitteeTable";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getResearchCell } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/research/iic";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const cell = await getResearchCell("iic");
  const links: QuickLink[] = getRoutesInGroup("research", [path]).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Research & Innovation"
        title={["Institution's Innovation", "Council"]}
        description="The IIC drives a culture of innovation, entrepreneurship and start-ups at EIT."
        tone="sage"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "iic",
            node: (
              <PageSection name="default" eyebrow="IIC" title={["Council", "overview"]}>
              <SectionPageShell group="research" label="Research sections">
                  {cell?.about && <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">{cell.about}</p>}
                  <ResearchCellDetails cell={cell} />
                  {cell && cell.members.length > 0 ? (
                    <div className="mt-12"><h3 className="mb-4 text-lg font-bold text-primary">Members</h3><CommitteeTable members={cell.members} /></div>
                  ) : (
                    <SectionNote title="IIC composition is being finalised" className="mt-8">
                      The council&apos;s charter and member list will appear here once supplied by the institute.
                    </SectionNote>
                  )}
              <PageContentBlocks path={path} className="mt-14" />
              </SectionPageShell>
              </PageSection>
            ),
          },
          {
            slug: "explore",
            node: (
              <PageSection name="default" bg="surface" eyebrow="More" title={["Explore", "research"]}>
                <QuickLinksGrid links={links} columns={3} />
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
