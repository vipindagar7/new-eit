import Link from "next/link";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { getRoutesInGroup } from "@/data/site/routes";
import { getResearchGrants, getResearchProjects, getResearchTotals } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/research";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const [totals, grants, projects] = await Promise.all([getResearchTotals(), getResearchGrants(), getResearchProjects()]);
  const figures = [
    { label: "Journal papers", value: totals.journal, href: "/research/journal-papers" },
    { label: "Conference papers", value: totals.conference, href: "/research/conference-papers" },
    { label: "Books and chapters", value: totals.books, href: "/research/books" },
    { label: "Patents", value: totals.patents, href: "/research/patents" },
    { label: "Research MoUs", value: totals.mous, href: "/research/mous" },
    { label: "Faculty development programs", value: totals.fdp, href: "/research/fdp" },
    { label: "Funded grants", value: totals.grants },
    { label: "Research projects", value: totals.projects },
  ].filter((f) => f.value > 0);
  const links: QuickLink[] = getRoutesInGroup("research", [path])
    .filter((route) => !route.path.startsWith("/research/journal-papers/"))
    .map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Research & Innovation"
        title={["Research and", "Innovation"]}
        description="Publications, patents, collaborations and the cells driving research and innovation at EIT."
        tone="lilac"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "at-a-glance",
            node: figures.length > 0 && (
              <PageSection name="stats" bg="surface" eyebrow="At a glance" title={["Research", "in numbers"]}>
                <dl className="grid grid-cols-2 gap-y-8 border-y border-primary/15 py-8 lg:grid-cols-4">
                  {figures.map((f, index) => (
                    <div key={f.label} data-anim="stat" className={`flex flex-col-reverse justify-end px-2 lg:px-8 ${index % 4 > 0 ? "lg:border-l lg:border-primary/15" : ""}`}>
                      <dt className="mt-2 text-sm font-medium text-muted-foreground">
                        {f.href ? (
                          <Link href={f.href} className="underline-offset-4 hover:underline">
                            {f.label}
                          </Link>
                        ) : (
                          f.label
                        )}
                      </dt>
                      <dd className="text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.04em] text-primary">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </PageSection>
            ),
          },
          {
            slug: "grants",
            node: grants.length > 0 && (
              <PageSection name="default" eyebrow="Funded research" title={["Research", "grants"]}>
                <ul className="divide-y divide-primary/10 border-y border-primary/10">
                  {grants.map((g) => (
                    <li key={g.id} data-anim="row" className="py-5">
                      <p className="text-base font-semibold text-primary">{g.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{[g.agency, g.amount, g.year, g.status].filter(Boolean).join(" · ")}</p>
                      {g.investigator && <p className="mt-1 text-xs text-muted-foreground">Investigator: {g.investigator}</p>}
                      {g.summary && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.summary}</p>}
                    </li>
                  ))}
                </ul>
              </PageSection>
            ),
          },
          {
            slug: "projects",
            node: projects.length > 0 && (
              <PageSection name="default" bg="surface" eyebrow="Ongoing work" title={["Research", "projects"]}>
                <ul className="grid gap-5 sm:grid-cols-2">
                  {projects.map((p) => (
                    <li key={p.id} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6">
                      <p className="text-base font-semibold text-primary">{p.title}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{[p.startYear, p.status].filter(Boolean).join(" · ")}</p>
                      {p.investigators && <p className="mt-1 text-sm text-muted-foreground">{p.investigators}</p>}
                      {p.summary && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>}
                    </li>
                  ))}
                </ul>
              </PageSection>
            ),
          },
          {
            slug: "extra-content",
            node: (
              <PageContentSection path={path} />
            ),
          },
          {
            slug: "explore",
            node: (
              <PageSection name="default" eyebrow="Research" title={["Explore by", "area"]}>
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
