import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { termsAndConditions } from "@/data/legal/terms-and-conditions";
import { getSeoMetadata } from "@/lib/seo";

const path = "/terms-and-conditions";

export const generateMetadata = () =>
  getSeoMetadata(path, {
    title: "Terms & Conditions",
    description: "Terms and conditions for using the website of Echelon Institute of Technology, Faridabad.",
    alternates: { canonical: path },
  });

export default function Page() {
  return (
    <>
      <PageHero path={path} eyebrow="Legal" title={[termsAndConditions.title]} description="The rules for using this website." tone="mist" />
      <PageSection name="default">
        <LegalDocument doc={termsAndConditions} />
      </PageSection>
      <ScrollAnimator />
    </>
  );
}
