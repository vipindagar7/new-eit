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

const path = "/placements/job-fair";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const fairs = await getPlacementActivities("job-fair");

  return (
    <>
      <PageHero path={path} eyebrow="Placements" title={["Job", "Fair"]} description="Multiple recruiters on campus in a single day for students to meet directly." tone="sand" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  {fairs.length > 0 ? (
                    <ul className="grid gap-6 sm:grid-cols-2">
                      {fairs.map((fair) => (
                        <li key={fair.id} data-anim="card" className="overflow-hidden rounded-2xl border border-primary/10 bg-card">
                          {fair.images?.[0] && (
                            <div className="relative aspect-[16/9] overflow-hidden [container-type:inline-size]">
                              <Lens className="absolute inset-0"><SmartImage image={fair.images[0]} accent="#DDAFBD" sizes="(min-width: 1024px) 45vw, 90vw" /></Lens>
                            </div>
                          )}
                          <div className="p-6">
                            <p className="text-base font-semibold text-primary">{fair.title}</p>
                            {fair.date && <p className="mt-1 text-xs text-muted-foreground">{fair.date}</p>}
                            <RichHtml html={fair.description} className="mt-2 text-sm leading-relaxed text-muted-foreground" />
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="Job fair coverage is being compiled">
                      Reports and photographs from job fairs will appear here once compiled.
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
