import { notFound } from "next/navigation";
import { isEmptyPage } from "@/lib/empty-pages";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { currentSessionKey } from "@/lib/promos";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { RichHtml } from "@/components/ui/RichHtml";
import { getEntranceExam } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/admissions/ipu-cet";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  if (await isEmptyPage(path)) notFound();
  const exam = await getEntranceExam("ipu-cet");

  return (
    <>
      <PageHero path={path} eyebrow="Admissions" title={["IPU", "CET"]} description="The entrance exam route into EIT's GGSIPU-affiliated programs." tone="mist" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="admissions" label="Admissions sections">
                  {exam ? (
                    <div data-anim="card" className="max-w-2xl rounded-2xl border border-primary/10 bg-card p-8">
                      <p className="text-lg font-semibold text-primary">{exam.name}</p>
                      <RichHtml html={exam.description} className="mt-3 text-base leading-relaxed text-muted-foreground" />
                      {exam.href && (
                        <a href={exam.href} className="mt-5 inline-block text-sm font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
                          More information
                        </a>
                      )}
                    </div>
                  ) : (
                    <SectionNote title="IPU CET details are being finalised">
                      Eligibility and the application process for IPU CET will appear here once published.
                    </SectionNote>
                  )}
                  <PageContentBlocks path={path} sessionKey={await currentSessionKey()} className="mt-14" />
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
