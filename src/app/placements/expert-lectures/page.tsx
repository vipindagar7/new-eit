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

const path = "/placements/expert-lectures";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const lectures = await getPlacementActivities("expert-lecture");

  return (
    <>
      <PageHero path={path} eyebrow="Placements" title={["Industry Expert", "Lectures"]} description="Sessions by industry professionals to prepare students for the workplace." tone="lilac" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  {lectures.length > 0 ? (
                    <ul className="grid gap-6 sm:grid-cols-2">
                      {lectures.map((lecture) => (
                        <li key={lecture.id} data-anim="card" className="overflow-hidden rounded-2xl border border-primary/10 bg-card">
                          {lecture.images?.[0] && (
                            <div className="relative aspect-[16/9] overflow-hidden [container-type:inline-size]">
                              <Lens className="absolute inset-0"><SmartImage image={lecture.images[0]} accent="#C8A5C9" sizes="(min-width: 1024px) 45vw, 90vw" /></Lens>
                            </div>
                          )}
                          <div className="p-6">
                            <p className="text-base font-semibold text-primary">{lecture.title}</p>
                            {lecture.date && <p className="mt-1 text-xs text-muted-foreground">{lecture.date}</p>}
                            <RichHtml html={lecture.description} className="mt-2 text-sm leading-relaxed text-muted-foreground" />
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="Expert lectures are being compiled">
                      Reports and photographs from industry expert lectures will appear here once compiled.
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
