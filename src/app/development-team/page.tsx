import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { teamMembers, teamPage } from "@/lib/data/team/team";
import { getSeoMetadata } from "@/lib/seo";

const path = "/development-team";

export const generateMetadata = () => getSeoMetadata(path, { title: "Development Team", description: "The people who built the EIT Faridabad website." });

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** The Development Team: name and role only. Members come from src/data (team.members). */
export default function Page() {
  return (
    <>
      <PageHero path={path} eyebrow={teamPage.eyebrow} title={teamPage.title} tone="sage" />

      <PageSection name="default" bg="white" className="!py-12 lg:!py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <li key={member.name} data-anim="card" className="flex items-center gap-5 rounded-3xl border border-primary/10 bg-eit-surface p-6">
              <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-2xl bg-primary text-xl font-extrabold tracking-wide text-white">
                {initialsOf(member.name)}
              </span>
              <span>
                <span className="block text-xl font-extrabold tracking-tight text-primary">{member.name}</span>
                <span className="mt-0.5 block text-sm font-medium text-muted-foreground">{member.role}</span>
              </span>
            </li>
          ))}
        </ul>
      </PageSection>

      <ScrollAnimator />
    </>
  );
}
