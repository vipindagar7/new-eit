import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getPlacementMous } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/placements/mous";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const mous = await getPlacementMous();

  return (
    <>
      <PageHero path={path} eyebrow="Placements" title={["Placement", "MOUs"]} description="Memoranda of understanding signed with industry partners for placements and training." tone="sage" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  {mous.length > 0 ? (
                    <ul className="grid gap-5 sm:grid-cols-2">
                      {mous.map((mou) => (
                        <li key={mou.id} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6">
                          <p className="text-base font-semibold text-primary">{mou.organisation}</p>
                          {mou.purpose && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{mou.purpose}</p>}
                          {mou.signedOn && <p className="mt-2 text-xs text-muted-foreground">Signed {mou.signedOn}</p>}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="Placement MOUs are being compiled">
                      Industry partnerships signed for placements and training will appear here once compiled.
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
