import { CommitteeTable } from "@/components/pages/CommitteeTable";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { RichHtml } from "@/components/ui/RichHtml";
import { getCommittee } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/about/iqac";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const committee = await getCommittee("iqac");

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Quality assurance"
        title={["Internal Quality", "Assurance Cell"]}
        description="The IQAC drives the institute's continuous quality-improvement processes."
        tone="mist"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "committee",
            node: (
              <PageSection name="default" eyebrow="IQAC" title={["Cell", "overview"]}>
                <SectionPageShell group="about" label="About EIT sections">
                  <RichHtml html={committee?.description} className="max-w-2xl text-base leading-relaxed text-muted-foreground" />
                  {committee && committee.members.length > 0 ? (
                    <CommitteeTable members={committee.members} className="mt-8" />
                  ) : (
                    <SectionNote title="IQAC composition is being finalised" className="mt-8">
                      The cell&apos;s charter and member list will appear here once supplied by the institute.
                    </SectionNote>
                  )}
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
