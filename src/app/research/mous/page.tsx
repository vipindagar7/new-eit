import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PdfViewer } from "@/components/ui/PdfViewer";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getResearchMous } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/research/mous";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const mous = await getResearchMous();
  const links: QuickLink[] = getRoutesInGroup("research", [path]).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero path={path} eyebrow="Research & Innovation" title={["MoUs"]} description="Memoranda of understanding signed with industry for training, certification and collaboration." tone="sand" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
              <SectionPageShell group="research" label="Research sections">
                  {mous.length > 0 ? (
                    <><h2 className="mb-6 text-xl font-bold text-primary">MoUs signed with industries</h2>
                    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      {mous.map((mou, index) => (
                        <li key={mou.id} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-5">
                          <p className="flex items-center gap-3 text-base font-semibold text-primary"><span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-eit-accent/15 text-xs font-bold">{index + 1}</span>{mou.organisation}</p>
                          {mou.purpose && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{mou.purpose}</p>}
                          {mou.signedOn && <p className="mt-2 text-xs text-muted-foreground">Signed {mou.signedOn}</p>}
                          {"fileUrl" in mou && mou.fileUrl && <PdfViewer file={mou.fileUrl as string} title={`MoU: ${mou.organisation}`} label="View MoU" className="mt-3" />}
                        </li>
                      ))}
                    </ul></>
                  ) : (
                    <SectionNote title="Research MOUs are being compiled">
                      Collaborations signed for research and academics will appear here once compiled.
                    </SectionNote>
                  )}
              <PageContentBlocks path={path} className="mt-14" />
              </SectionPageShell>
              </PageSection>
            ),
          },
          {
            slug: "explore",
            node: (
              <PageSection name="default" bg="surface" eyebrow="More" title={["Explore", "research"]}>
                <QuickLinksGrid links={links} columns={3} />
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
