import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { currentSessionKey } from "@/lib/promos";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getAdmissionPolicy } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/admissions/refund-policy";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const policy = await getAdmissionPolicy("refund-policy");

  return (
    <>
      <PageHero path={path} eyebrow="Admissions" title={["Refund", "Policy"]} description="Terms under which admission fees may be refunded." tone="blush" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="admissions" label="Admissions sections">
                  {policy && policy.sections.length > 0 ? (
                    <div className="grid gap-10 sm:grid-cols-2">
                      {policy.sections.map((section) => (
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
                    <SectionNote title="The refund policy is being finalised">
                      Terms and timelines for admission fee refunds will appear here once published.
                    </SectionNote>
                  )}
                  <PageContentBlocks path={path} sessionKey={await currentSessionKey()} className="mt-14" />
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
