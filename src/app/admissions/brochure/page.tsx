import { notFound } from "next/navigation";
import { isEmptyPage } from "@/lib/empty-pages";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { DocumentList } from "@/components/pages/DocumentList";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { currentSessionKey } from "@/lib/promos";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getDocumentsByCategory } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/admissions/brochure";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  if (await isEmptyPage(path)) notFound();
  const brochures = await getDocumentsByCategory("brochures");

  return (
    <>
      <PageHero path={path} eyebrow="Admissions" title={["Admission", "Brochure"]} description="Download the current year's admission brochures for undergraduate and postgraduate programs." tone="sand" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="admissions" label="Admissions sections">
                  {brochures.length > 0 ? (
                    <DocumentList documents={brochures} />
                  ) : (
                    <SectionNote title="The admission brochure is being uploaded">The current year&apos;s brochure PDFs will appear here once uploaded.</SectionNote>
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
