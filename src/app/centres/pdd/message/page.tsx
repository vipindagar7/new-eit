import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { DepartmentMessageCard } from "@/components/pages/DepartmentMessageCard";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { getPddDivision } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/centres/pdd/message";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const pdd = await getPddDivision();

  return (
    <>
      <PageHero path={path} eyebrow="Professional Development Division" title={["Message from the", "Head, PDD"]} description="A message from the Head of the Professional Development Division." tone="mist" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="pdd" label="PDD sections">
                  <DepartmentMessageCard name={pdd.head.name} designation={pdd.head.designation} message={pdd.head.message} photo={pdd.head.photo} variant="full" />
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
