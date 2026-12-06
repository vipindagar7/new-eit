import Link from "next/link";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getResearchGrants, getResearchProjects, getResearchTotals } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";
import { consultancy as consultancyData } from "@/data/research/consultancy";
import { departmentPublications as departmentPublicationsData } from "@/data/research/department-publications";
import { publicationSummary as publicationSummaryData } from "@/data/research/publication-summary";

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
            slug: "publication-summary",
            node: (
              <PageSection name="default" eyebrow="Publications" title={["Research publication", "summary"]}>
                <YearTable years={publicationSummaryData.years} rows={publicationSummaryData.rows} total={{ category: "Grand Total", ...publicationSummaryData.grandTotal }} />
                <h3 className="mt-12 text-xl font-extrabold tracking-tight text-primary">Department-wise publications</h3>
                <div className="mt-4 space-y-3">
                  {departmentPublicationsData.departments.map((d, i) => (
                    <details key={d.department} open={i === 0} className="group rounded-2xl border border-primary/10 bg-card">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-bold text-primary [&::-webkit-details-marker]:hidden">
                        {d.department}
                        <span aria-hidden className="text-xl leading-none transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <div className="border-t border-primary/10 p-4">
                        <YearTable years={departmentPublicationsData.years} rows={d.rows} />
                      </div>
                    </details>
                  ))}
                </div>
              </PageSection>
            ),
          },
          {
            slug: "consultancy",
            node: (
              <PageSection name="default" bg="surface" eyebrow="Consultancy" title={["Consultancy", "projects"]}>
                <div className="overflow-x-auto rounded-2xl border border-primary/10 bg-card">
                  <table className="w-full min-w-[34rem] text-left text-sm">
                    <thead className="bg-primary text-primary-foreground">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">Financial year</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Consultancy projects</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Client organisations</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Amount received</th>
                      </tr>
                    </thead>
                    <tbody>
                      {consultancyData.rows.map((r) => (
                        <tr key={r.year} className="border-t border-primary/10">
                          <td className="px-4 py-2.5 font-semibold text-primary">{r.year}</td>
                          <td className="px-4 py-2.5 tabular-nums">{r.projects}</td>
                          <td className="px-4 py-2.5 tabular-nums">{r.clients}</td>
                          <td className="px-4 py-2.5 tabular-nums">{inr(r.amount)} <span className="text-xs text-muted-foreground">({r.amountInWords})</span></td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2 border-primary/20 font-bold text-primary">
                        <td className="px-4 py-2.5" colSpan={3}>Total</td>
                        <td className="px-4 py-2.5 tabular-nums">{inr(consultancyData.total)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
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

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** A category-by-year table with a total column (and an optional total row). */
function YearTable({ years, rows, total }: { years: string[]; rows: { category: string; values: number[]; total: number }[]; total?: { category: string; values: number[]; total: number } }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-primary/10 bg-card">
      <table className="w-full min-w-[40rem] text-left text-sm">
        <thead className="bg-eit-surface text-primary">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Category</th>
            {years.map((y) => <th key={y} scope="col" className="px-4 py-3 text-right font-semibold tabular-nums">{y}</th>)}
            <th scope="col" className="px-4 py-3 text-right font-semibold">Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.category} className="border-t border-primary/10">
              <th scope="row" className="px-4 py-2.5 font-medium text-foreground/85">{r.category}</th>
              {r.values.map((v, i) => <td key={i} className="px-4 py-2.5 text-right tabular-nums">{v}</td>)}
              <td className="px-4 py-2.5 text-right font-bold tabular-nums text-primary">{r.total}</td>
            </tr>
          ))}
        </tbody>
        {total && (
          <tfoot>
            <tr className="border-t-2 border-primary/20 font-bold text-primary">
              <th scope="row" className="px-4 py-2.5">{total.category}</th>
              {total.values.map((v, i) => <td key={i} className="px-4 py-2.5 text-right tabular-nums">{v}</td>)}
              <td className="px-4 py-2.5 text-right tabular-nums">{total.total}</td>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
