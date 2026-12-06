import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { Lens } from "@/components/ui/Lens";
import { SmartImage, initials } from "@/components/home/SmartImage";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getHighestPerformers } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/placements/highest-performers";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const performers = await getHighestPerformers();

  return (
    <>
      <PageHero path={path} eyebrow="Placements" title={["Highest", "Performers"]} description="Students leading each placement season by package and offer." tone="lilac" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  {performers.length > 0 ? (
                    <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
                      {performers.map((performer) => (
                        <li key={performer.id} data-anim="card" className="text-center">
                          <div className="relative mx-auto aspect-square w-full max-w-28 overflow-hidden rounded-full [container-type:inline-size]">
                            <Lens className="absolute inset-0" lensSize={64} zoomFactor={2.2}><SmartImage image={performer.photo} accent={performer.accent} label={initials(performer.name)} sizes="112px" /></Lens>
                          </div>
                          <p className="mt-3 text-sm font-semibold text-primary">{performer.name}</p>
                          <p className="text-xs text-muted-foreground">{performer.company}</p>
                          {performer.batch && <p className="text-xs text-muted-foreground">{performer.batch}</p>}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="Highest performers are being finalised">
                      Top offers and the students behind them will appear here once the placement season is complete.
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
