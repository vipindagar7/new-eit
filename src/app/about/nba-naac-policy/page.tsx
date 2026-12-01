import { CommitteeTable } from "@/components/pages/CommitteeTable";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { RichHtml } from "@/components/ui/RichHtml";
import { getCommittee, getDocumentsByCategory } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";
import { DocumentList } from "@/components/pages/DocumentList";

const path = "/about/nba-naac-policy";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const committee = await getCommittee("nba-naac");
  const approvalDocuments = (await getDocumentsByCategory("approvals")).filter((document) => document.id.includes("nba"));

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Quality assurance"
        title={["NBA and NAAC", "Policy"]}
        description="The institute's accreditation policy and committee for NBA and NAAC processes."
        tone="sage"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "committee",
            node: (
              <PageSection name="default" eyebrow="Accreditation" title={["Policy", "overview"]}>
                <SectionPageShell group="about" label="About EIT sections">
                  <div className="space-y-16">
                    <div>
                      <RichHtml html={committee?.description} className="max-w-2xl text-base leading-relaxed text-muted-foreground" />
                      {committee && committee.members.length > 0 ? (
                        <CommitteeTable members={committee.members} className="mt-8" />
                      ) : (
                        <SectionNote title="The NBA/NAAC policy is being finalised" className="mt-8">
                          The committee&apos;s charter and members will appear here once supplied by the institute.
                        </SectionNote>
                      )}
                    </div>

                    {approvalDocuments.length > 0 && (
                      <div>
                        <h3 className="text-lg font-bold text-primary">Accreditation letters</h3>
                        <div className="mt-6">
                          <DocumentList documents={approvalDocuments} />
                        </div>
                      </div>
                    )}
                  </div>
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
