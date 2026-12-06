import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getPatents } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/research/patents";

const formatDate = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const patents = await getPatents();
  const links: QuickLink[] = getRoutesInGroup("research", [path]).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero path={path} eyebrow="Research & Innovation" title={["Patents"]} description="Patents filed and granted to EIT faculty and students." tone="rose" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
              <SectionPageShell group="research" label="Research sections">
                  {patents.length > 0 ? (
                    <ul className="grid gap-5 lg:grid-cols-2">
                      {patents.map((patent, index) => (
                        <li key={patent.id} data-anim="card" className="flex flex-col rounded-2xl border border-primary/10 bg-card p-6">
                          <div className="flex items-start justify-between gap-4">
                            <span className="text-sm font-bold tabular-nums text-eit-accent">{String(index + 1).padStart(2, "0")}</span>
                            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${patent.status === "Granted" ? "bg-eit-accent/20 text-primary" : "bg-eit-surface text-primary/80"}`}>
                              {[patent.status, patent.country].filter(Boolean).join(" · ")}
                            </span>
                          </div>
                          <p className="mt-3 text-base leading-snug font-semibold text-primary">{patent.title}</p>
                          <p className="mt-1.5 text-sm text-muted-foreground">{patent.inventors.join(", ")}</p>
                          <dl className="mt-5 sm:mt-auto grid grid-cols-3 gap-3 border-t border-primary/10 pt-4 text-xs">
                            {[
                              ["Filed", patent.filedOn],
                              ["Published", patent.publishedOn],
                              ["Granted", patent.grantedOn],
                            ].map(([label, date]) => (
                              <div key={label}>
                                <dt className="font-medium text-muted-foreground">{label}</dt>
                                <dd className="mt-0.5 font-semibold text-primary">{date ? formatDate(date) : "—"}</dd>
                              </div>
                            ))}
                          </dl>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="Patent records are being compiled">
                      Patents filed and granted to EIT faculty and students will appear here once compiled.
                    </SectionNote>
                  )}
              <PageContentBlocks path={path} className="mt-14" />
              </SectionPageShell>
              </PageSection>
            ),
          },
          {
            slug: "explore",
            node: (
              <PageSection name="default" bg="surface" eyebrow="More" title={["Explore", "research"]}>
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
