import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { Lens } from "@/components/ui/Lens";
import { SmartImage } from "@/components/home/SmartImage";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getPlacementGallery } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/placements/gallery";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const gallery = await getPlacementGallery();

  return (
    <>
      <PageHero path={path} eyebrow="Placements" title={["Placement", "Gallery"]} description="Moments from placement drives, offer-letter handovers and campus visits." tone="sand" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  {gallery.length > 0 ? (
                    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                      {gallery.map((entry, index) => (
                        <li key={index} data-anim="card" className="relative aspect-[4/3] overflow-hidden rounded-xl [container-type:inline-size]">
                          <Lens className="absolute inset-0"><SmartImage image={entry.image} accent="#CFE7EC" sizes="(min-width: 1024px) 24vw, 45vw" /></Lens>
                          {entry.caption && (
                            <p className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-primary/80 to-transparent p-3 text-xs font-medium text-white">{entry.caption}</p>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="The placement gallery is being compiled">
                      Photographs from placement drives and offer handovers will appear here once uploaded.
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
