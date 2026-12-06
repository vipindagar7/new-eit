import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { Lens } from "@/components/ui/Lens";
import { SmartImage } from "@/components/home/SmartImage";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { RichHtml } from "@/components/ui/RichHtml";
import { getPlacementActivities } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/placements/hr-conclave";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const editions = await getPlacementActivities("hr-conclave");

  return (
    <>
      <PageHero path={path} eyebrow="Placements" title={["HR", "Conclave"]} description="Bringing HR leaders from industry onto campus to meet the placement cell." tone="rose" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  {editions.length > 0 ? (
                    <ul className="grid gap-6 sm:grid-cols-2">
                      {editions.map((edition) => (
                        <li key={edition.id} data-anim="card" className="overflow-hidden rounded-2xl border border-primary/10 bg-card">
                          {edition.images?.[0] && (
                            <div className="relative aspect-[16/9] overflow-hidden [container-type:inline-size]">
                              <Lens className="absolute inset-0"><SmartImage image={edition.images[0]} accent="#E79BB2" sizes="(min-width: 1024px) 45vw, 90vw" /></Lens>
                            </div>
                          )}
                          <div className="p-6">
                            <p className="text-base font-semibold text-primary">{edition.title}</p>
                            {edition.date && <p className="mt-1 text-xs text-muted-foreground">{edition.date}</p>}
                            <RichHtml html={edition.description} className="mt-2 text-sm leading-relaxed text-muted-foreground" />
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="HR Conclave coverage is being compiled">
                      Reports and photographs from the HR Conclave will appear here once compiled.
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
