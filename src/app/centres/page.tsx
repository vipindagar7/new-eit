import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SmartImage } from "@/components/home/SmartImage";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionNote } from "@/components/pages/SectionNote";
import { RichHtml } from "@/components/ui/RichHtml";
import { centresSection } from "@/lib/data/home/centres";
import { getCentres } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";
import { getCentreTrainingCount, getCertifiedCentreSlugs } from "@/lib/training";
import { LabsExplorer } from "@/components/pages/LabsExplorer";
import { trainingDomains } from "@/lib/data/training/training";
import { cn } from "@/lib/utils";

const path = "/centres";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const centres = await getCentres();
  const counts = Object.fromEntries(centres.map((c) => [c.slug ?? "", getCentreTrainingCount(c.slug ?? "")]));

  return (
    <>
      <PageHero path={path} eyebrow={centresSection.eyebrow} title={centresSection.title} description={`<strong>${centresSection.lead ?? ""}</strong><br />${centresSection.description}`} tone="sage" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "centres",
            node: (
              <PageSection name="default" className="!py-12 lg:!py-16">
                {centres.length > 0 ? (
                  <LabsExplorer labs={centres} domains={trainingDomains} trainingCounts={counts} certified={getCertifiedCentreSlugs()} />
                ) : (
                  <SectionNote title="Labs are being added">Details for each lab will appear here once supplied.</SectionNote>
                )}
                <PageContentBlocks path={path} className="mt-14" />
                <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
                  <Link href="/centres/pdd" className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
                    Professional Development Division (PDD)
                    <ArrowRight aria-hidden className="size-4" />
                  </Link>
                  <Link href="/training" className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
                    Trainings, workshops and seminars conducted
                    <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </div>
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
