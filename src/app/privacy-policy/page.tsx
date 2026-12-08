import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { privacyPolicy } from "@/data/legal/privacy-policy";
import { getSeoMetadata } from "@/lib/seo";

const path = "/privacy-policy";

export const generateMetadata = () =>
  getSeoMetadata(path, {
    title: "Privacy Policy",
    description: "How Echelon Institute of Technology, Faridabad collects, uses and protects personal data shared through its website — and your rights under the DPDP Act, 2023.",
    alternates: { canonical: path },
  });

export default function Page() {
  return (
    <>
      <PageHero path={path} eyebrow="Legal" title={[privacyPolicy.title]} description="What we collect, why, and the choices you have." tone="mist" />
      <PageSection name="default">
        <LegalDocument doc={privacyPolicy} />
      </PageSection>
      <ScrollAnimator />
    </>
  );
}
