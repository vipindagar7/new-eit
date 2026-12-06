import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { WhyEitCards } from "@/components/pages/WhyEitCards";
import { WhyEitList } from "@/components/pages/WhyEitList";
import { whyEitSection } from "@/lib/data/home/whyEit";
import { allWhyEitPoints } from "@/lib/data/about/why-eit";
import { getSeoMetadata } from "@/lib/seo";

const path = "/about/why-eit";

export const generateMetadata = () => getSeoMetadata(path);

export default function Page() {
  const points = allWhyEitPoints;

  return (
    <>
      <PageHero
        path={path}
        eyebrow={whyEitSection.eyebrow}
        title={whyEitSection.title}
        description={whyEitSection.description}
        tone="sage"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "why-eit-cards",
            // The CMS "Layout" of this section: empty = accordion cards, "list" = plain list with every point open.
            node: (variant?: string) => (
              <PageSection name="default">
                <SectionPageShell group="about" label="About EIT sections">
                  {variant === "list" ? <WhyEitList points={points} /> : <WhyEitCards points={points} initialVisible={12} />}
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
