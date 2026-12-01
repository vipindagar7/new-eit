import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { DepartmentMessageCard } from "@/components/pages/DepartmentMessageCard";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getPlacementMessages } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/placements/message-hod-tp";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const messages = await getPlacementMessages();

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Placements"
        title={["Message from the", "Career Development and Outreach Division"]}
        description="A message from the Head of the Career Development and Outreach Division (CDOD)."
        tone="mist"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  {messages.length > 0 ? (
                    <div className="space-y-8">
                      {messages.map((person) => (
                        <DepartmentMessageCard key={person.id} name={person.name} designation={person.designation} message={person.message} photo={person.photo} variant="full" />
                      ))}
                    </div>
                  ) : (
                    <SectionNote title="This message is being finalised">
                      A message from the Career Development and Outreach Division will appear here once supplied.
                    </SectionNote>
                  )}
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
