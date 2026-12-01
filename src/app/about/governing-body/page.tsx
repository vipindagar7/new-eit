import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SmartImage, initials } from "@/components/home/SmartImage";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getGoverningBody } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/about/governing-body";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const members = await getGoverningBody();

  return (
    <>
      <PageHero path={path} eyebrow="Governance" title={["Governing", "Body"]} description="The Governing Body overseeing Echelon Institute of Technology." tone="lilac" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "members",
            node: (
              <PageSection name="default" eyebrow="Governance" title={["Governing body", "members"]}>
                <SectionPageShell group="about" label="About EIT sections">
                  {members.length > 0 ? (
                    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {members.map((member) => (
                        <li key={member.id} data-anim="card" className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-card p-6">
                          <div className="relative aspect-square w-14 shrink-0 overflow-hidden rounded-full [container-type:inline-size]">
                            <SmartImage image={member.photo} accent="#C8A5C9" label={initials(member.name)} sizes="56px" />
                          </div>
                          <div>
                            <p className="text-base font-semibold text-primary">{member.name}</p>
                            <p className="text-sm text-muted-foreground">{member.role}</p>
                            {member.organisation && <p className="text-xs text-muted-foreground">{member.organisation}</p>}
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="The Governing Body list is being finalised">
                      Names and roles of the Governing Body members will appear here once supplied by the institute.
                    </SectionNote>
                  )}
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
