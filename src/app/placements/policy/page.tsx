import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getPlacementPolicy } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/placements/policy";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const policy = await getPlacementPolicy();

  return (
    <>
      <PageHero path={path} eyebrow="Placements" title={["Placement", "Policy"]} description="Eligibility rules and conduct expected during the placement season." tone="sage" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  {policy.length > 0 ? (
                    <div className="grid gap-10 sm:grid-cols-2">
                      {policy.map((section) => (
                        <div key={section.heading} data-anim="card">
                          <p className="text-lg font-semibold text-primary">{section.heading}</p>
                          {section.body.map((paragraph, index) => (
                            <p key={index} className="mt-2 text-sm leading-relaxed text-muted-foreground">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <SectionNote title="The placement policy is being finalised">
                      Eligibility criteria and conduct rules for the placement season will appear here once published.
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
