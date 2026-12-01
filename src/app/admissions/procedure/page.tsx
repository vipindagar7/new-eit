import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { currentSessionKey } from "@/lib/promos";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { RichHtml } from "@/components/ui/RichHtml";
import { getAdmissionProcedure } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/admissions/procedure";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const sessionKey = await currentSessionKey();
  const steps = await getAdmissionProcedure(sessionKey);

  return (
    <>
      <PageHero path={path} eyebrow="Admissions" title={["Admission", "Procedure"]} description="How to move from application to a confirmed seat at EIT." tone="mist" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="admissions" label="Admissions sections">
                  {steps.length > 0 ? (
                    <ol className="mx-auto max-w-2xl space-y-8 border-l border-primary/15 pl-8">
                      {steps.map((step, index) => (
                        <li key={step.id} data-anim="row" className="relative">
                          <span aria-hidden className="absolute top-1 -left-[2.72rem] grid size-8 place-items-center rounded-full bg-primary text-sm font-bold text-white">
                            {index + 1}
                          </span>
                          <p className="text-lg font-semibold text-primary">{step.title}</p>
                          <RichHtml html={step.description} className="mt-1.5 text-base leading-relaxed text-muted-foreground" />
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <SectionNote title="The admission procedure is being finalised">
                      The step-by-step process, from application through enrolment, will appear here once published.
                    </SectionNote>
                  )}
                  <PageContentBlocks path={path} sessionKey={sessionKey} className="mt-14" />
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
