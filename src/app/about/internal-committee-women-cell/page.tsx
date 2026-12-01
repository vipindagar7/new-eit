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

const path = "/about/internal-committee-women-cell";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const committee = await getCommittee("internal-committee-women-cell");

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Student welfare"
        title={["Internal Committee", "and Women Cell"]}
        description="A safe, confidential channel for the prevention and redressal of sexual harassment complaints."
        tone="blush"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "committee",
            node: (
              <PageSection name="default" eyebrow="Committee" title={["Purpose and", "composition"]}>
                <SectionPageShell group="about" label="About EIT sections">
                  <RichHtml html={committee?.description} className="max-w-2xl text-base leading-relaxed text-muted-foreground" />
                  {committee && committee.members.length > 0 ? (
                    <CommitteeTable members={committee.members} className="mt-8" />
                  ) : (
                    <SectionNote title="Committee details are being finalised" className="mt-8">
                      The committee&apos;s members and contact details will appear here once supplied by the institute. For an
                      urgent matter, please use the Contact page.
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
