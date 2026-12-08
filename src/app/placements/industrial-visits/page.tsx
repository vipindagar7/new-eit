import { notFound } from "next/navigation";
import { isEmptyPage } from "@/lib/empty-pages";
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

const path = "/placements/industrial-visits";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  if (await isEmptyPage(path)) notFound();
  const visits = await getPlacementActivities("industrial-visit");

  return (
    <>
      <PageHero path={path} eyebrow="Placements" title={["Industrial", "Visits"]} description="Site visits that connect students with real industry environments." tone="peach" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  {visits.length > 0 ? (
                    <ul className="grid gap-6 sm:grid-cols-2">
                      {visits.map((visit) => (
                        <li key={visit.id} data-anim="card" className="overflow-hidden rounded-2xl border border-primary/10 bg-card">
                          {visit.images?.[0] && (
                            <div className="relative aspect-[16/9] overflow-hidden [container-type:inline-size]">
                              <Lens className="absolute inset-0"><SmartImage image={visit.images[0]} accent="#F3C4AA" sizes="(min-width: 1024px) 45vw, 90vw" /></Lens>
                            </div>
                          )}
                          <div className="p-6">
                            <p className="text-base font-semibold text-primary">{visit.title}</p>
                            {visit.date && <p className="mt-1 text-xs text-muted-foreground">{visit.date}</p>}
                            <RichHtml html={visit.description} className="mt-2 text-sm leading-relaxed text-muted-foreground" />
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="Industrial visits are being compiled">
                      Reports and photographs from industrial visits will appear here once compiled.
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
