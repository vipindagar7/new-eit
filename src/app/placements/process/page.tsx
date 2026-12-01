import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { RichHtml } from "@/components/ui/RichHtml";
import { getPlacementProcess } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/placements/process";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const steps = await getPlacementProcess();

  return (
    <>
      <PageHero path={path} eyebrow="Placements" title={["Placement", "Process"]} description="How students move from registration to a confirmed offer." tone="lilac" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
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
                    <SectionNote title="The placement process is being finalised">
                      The step-by-step process, from registration through offer, will appear here once published.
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
