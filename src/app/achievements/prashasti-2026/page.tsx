import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { RecognitionExplorer, type RecognitionCategory } from "@/components/pages/RecognitionExplorer";
import { prashasti2026 as prashasti2026Data } from "@/data/students/prashasti-2026";
import { getSeoMetadata } from "@/lib/seo";

const path = "/achievements/prashasti-2026";

export const generateMetadata = () => getSeoMetadata(path);

export default function Page() {
  const p = prashasti2026Data;
  const total = p.categories.reduce((n, c) => n + c.awards.length, 0);
  return (
    <>
      <PageHero
        path={path}
        eyebrow="Students · Recognition"
        title={[p.title, p.subtitle]}
        description={`${total} awards in ${p.categories.length} categories, presented at Prashasti 2K26.`}
        secondaryAction={{ label: "All achievements", href: "/achievements" }}
        tone="butter"
      />
      <PageSections
        path={path}
        sections={[
          {
            slug: "awards",
            node: (
              <PageSection name="default">
                <RecognitionExplorer categories={p.categories as RecognitionCategory[]} />
              </PageSection>
            ),
          },
        ]}
      />
      <ScrollAnimator />
    </>
  );
}
