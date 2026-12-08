import Link from "next/link";
import { getEmptyPages } from "@/lib/empty-pages";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSections } from "@/components/pages/PageSections";
import { programs } from "@/lib/data/programs/programs";
import { getCmsOnlyPrograms } from "@/lib/content";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { UpcomingProgrammes } from "@/components/pages/UpcomingProgrammes";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { admissionsCta } from "@/lib/data/home/admissions";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { AdmissionStatus } from "@/components/pages/AdmissionStatus";
import { getSeoMetadata } from "@/lib/seo";
import { getAdmissionsStatus } from "@/lib/promos";

const path = "/admissions";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const empty = await getEmptyPages();
  const status = await getAdmissionsStatus();
  const sessionKey = (status.live ?? status.next ?? status.past[0])?.key;
  const programNames = [...programs.map((p) => p.fullName), ...(await getCmsOnlyPrograms()).map((p) => p.fullName)];
  const links: QuickLink[] = getRoutesInGroup("admissions", [path]).filter((route) => !empty.has(route.path)).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero
        path={path}
        eyebrow={admissionsCta.eyebrow}
        title={admissionsCta.title}
        description={admissionsCta.description}
        primaryAction={admissionsCta.primaryAction}
        secondaryAction={admissionsCta.secondaryAction}
        tone="mist"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "overview",
            node: (
              <PageSection name="default" eyebrow="Admissions" title={["Everything you", "need to apply"]}>
                <SectionPageShell group="admissions" label="Admissions sections">
                  <div className="space-y-10">
                    <AdmissionStatus status={status} />
                    {status.live?.applyMode === "form" && <EnquiryForm sessionKey={status.live.key} programs={programNames} />}
                    <QuickLinksGrid links={links} columns={2} />
                    <PageContentBlocks path={path} sessionKey={sessionKey} />
                  </div>
                </SectionPageShell>
              </PageSection>
            ),
          },
          {
            slug: "upcoming",
            node: (
              <PageSection name="default" bg="surface" eyebrow="Coming soon" title={["Upcoming", "programmes"]}>
                <UpcomingProgrammes />
              </PageSection>
            ),
          },
          {
            slug: "contact",
            node: (
              <PageSection name="default" bg="surface">
                <p data-anim="row" className="text-base text-muted-foreground">
                  Have a question the pages above don&apos;t answer?{" "}
                  <Link href="/contact" className="font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
                    {admissionsCta.contactAction.label}
                  </Link>
                  .
                </p>
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
