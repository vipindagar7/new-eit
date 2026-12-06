import { CommitteeTable } from "@/components/pages/CommitteeTable";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { SiteForm } from "@/components/forms/SiteForm";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getAntiRaggingPolicy, getCommittee } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/campus-life/anti-ragging";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const policy = await getAntiRaggingPolicy();
  const committee = await getCommittee("anti-ragging");
  const links: QuickLink[] = getRoutesInGroup("campus", [path]).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero path={path} eyebrow="Campus Life" title={["Anti-Ragging", "Policy"]} description="EIT's zero-tolerance policy on ragging, and who to contact if you need help." tone="blush" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "policy",
            node: (
              <PageSection name="default" eyebrow="Policy" title={["Policy", "guidelines"]} shell={{ group: "campus", label: "Campus Life sections" }}>
                {policy.length > 0 ? (
                  <div className="grid gap-10 sm:grid-cols-2">
                    {policy.map((section) => (
                      <div key={section.heading} data-anim="card">
                        <p className="text-lg font-semibold text-primary">{section.heading}</p>
                        {section.body.map((paragraph, index) => (
                          <p key={index} className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : (
                  <SectionNote title="The anti-ragging policy is being finalised">
                    The institute&apos;s anti-ragging guidelines will appear here once published.
                  </SectionNote>
                )}
              </PageSection>
            ),
          },
          {
            slug: "committee",
            node: (
              <PageSection name="default" bg="surface" eyebrow="Committee" title={["Anti-Ragging", "Committee"]}>
                {committee && committee.members.length > 0 ? (
                  <CommitteeTable members={committee.members} />
                ) : (
                  <SectionNote title="Committee composition is being finalised">
                    The committee&apos;s member list will appear here once supplied by the institute.
                  </SectionNote>
                )}
              </PageSection>
            ),
          },
          { slug: "extra-content", node: <PageContentSection path={path} /> },
          {
            slug: "complaint-form",
            node: (
              <PageSection name="default" eyebrow="Report ragging" title={["Make a", "complaint"]} description="Your complaint goes straight to the anti-ragging committee. You can send it without your name.">
                <div className="max-w-3xl">
                  <SiteForm
                    id="complaint"
                    type="complaint"
                    anonymousOption
                    title="Online complaint form"
                    submitLabel="Send complaint"
                    successTitle="Your complaint has been received"
                    successText="The anti-ragging committee has been told and will act on it. If you gave contact details, we will get in touch."
                    fields={[
                      { name: "name", label: "Your name", kind: "text", required: true },
                      { name: "phone", label: "Phone", kind: "tel", required: true },
                      { name: "email", label: "Email", kind: "email", wide: true },
                      { name: "incidentDate", label: "Date of the incident", kind: "date" },
                      { name: "location", label: "Where it happened", kind: "text" },
                      { name: "accused", label: "Who was involved", kind: "text", hint: "if you know", wide: true },
                      { name: "message", label: "What happened", kind: "textarea", required: true, rows: 6, maxLength: 4000 },
                    ]}
                  />
                </div>
              </PageSection>
            ),
          },
          {
            slug: "explore",
            node: (
              <PageSection name="default" bg="surface" eyebrow="More" title={["Explore", "campus life"]}>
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
