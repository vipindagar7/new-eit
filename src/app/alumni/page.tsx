import Link from "next/link";
import { Lens } from "@/components/ui/Lens";
import { ArrowRight } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SmartImage, initials } from "@/components/home/SmartImage";
import { SiteForm } from "@/components/forms/SiteForm";
import { CelebrityGrid } from "@/components/pages/CelebrityGrid";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { QuickLinksGrid } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { getAlumniDirectory } from "@/lib/campus";
import { alumniSpotlight, alumniSummary, alumniThroughTheYears } from "@/lib/data/alumni/alumni";
import { AlumniSpotlight } from "@/components/pages/AlumniSpotlight";
import { getCelebrities } from "@/lib/content";
import { toResolved } from "@/lib/events";
import { getSeoMetadata } from "@/lib/seo";

const path = "/alumni";

export const generateMetadata = () => getSeoMetadata(path);

const ACCENTS = ["#CFE7EC", "#E6D9F2", "#F6E0C8", "#D9EBDD", "#F4D4D4"];

export default async function Page() {
  const directory = await getAlumniDirectory();
  const featured = (await getCelebrities()).filter((person) => person.category === "Alumni");
  const batches = [...new Set(directory.map((a) => a.batch))].sort((a, b) => b.localeCompare(a));

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Alumni Network"
        title={["EIT graduates,", "out in the world"]}
        description="Meet EIT alumni who started here and now build their careers across engineering, technology and management."
        primaryAction={{ label: "Register as an alumnus", href: "#register" }}
        tone="lilac"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "alumni-record",
            node: (
              <PageSection name="default" eyebrow="Alumni Placement Record" title={["Batches", alumniSummary.range]} description={`“${alumniSummary.quote}”`}>
                <dl className="grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Alumni placed", value: alumniSummary.alumniPlaced },
                    { label: "Companies", value: alumniSummary.companies },
                    { label: "Graduating batches", value: alumniSummary.batches },
                  ].map((stat, i) => (
                    <div key={stat.label} data-anim="card" className={`light-ctx rounded-2xl p-6 text-primary ${["bg-eit-mist", "bg-eit-sage", "bg-eit-peach"][i]}`}>
                      <dt className="text-sm font-semibold opacity-75">{stat.label}</dt>
                      <dd className="mt-1 text-4xl font-extrabold tracking-tight tabular-nums">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-10 text-sm font-bold tracking-wide text-muted-foreground uppercase">Our alumni are placed at</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {alumniSummary.placedAt.map((company) => (
                    <li key={company} className="rounded-full border border-primary/15 bg-card px-3.5 py-1.5 text-sm font-semibold text-primary">{company}</li>
                  ))}
                </ul>
                {alumniThroughTheYears.length > 0 && (
                  <div className="mt-14">
                    <h3 className="text-2xl font-extrabold tracking-tight text-primary">Alumni through the years</h3>
                    <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                      {alumniThroughTheYears.map((a, i) => (
                        <li key={a.id} data-anim="card" className="overflow-hidden rounded-2xl border border-primary/10 bg-card">
                          <div className="relative aspect-[4/5] [container-type:inline-size]">
                            <Lens className="absolute inset-0"><SmartImage image={toResolved(a.photo)} accent={ACCENTS[i % ACCENTS.length]} label={initials(a.name)} sizes="(min-width: 1024px) 18vw, 45vw" /></Lens>
                          </div>
                          <div className="p-4">
                            <p className="font-bold text-primary">{a.name}</p>
                            <p className="mt-0.5 text-xs text-muted-foreground">{[a.programme, a.role].filter(Boolean).join(" · ")}</p>
                            <p className="mt-1 text-sm font-semibold text-primary/80">{a.company}</p>
                            {a.package && a.package !== "N/A" && <p className="mt-1 text-xs font-bold text-primary">{a.package}</p>}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {alumniSpotlight.length > 0 && (
                  <div className="mt-14">
                    <h3 className="text-2xl font-extrabold tracking-tight text-primary">Alumni spotlight</h3>
                    <AlumniSpotlight images={alumniSpotlight} />
                  </div>
                )}
              </PageSection>
            ),
          },
          {
            slug: "alumni-by-batch",
            node: (
              <PageSection name="default" bg="parchment" eyebrow="Alumni" title={["Where they", "are now"]} shell={{ group: "alumni", label: "Alumni sections" }}>
                {batches.length > 0 ? (
                  <div className="space-y-4">
                    {batches.map((batch, batchIndex) => (
                      <details key={batch} open={batchIndex === 0} className="group/batch rounded-2xl border border-primary/10 bg-card/60 p-5 sm:p-6">
                        <summary className="mb-1 flex cursor-pointer list-none flex-wrap items-baseline justify-between gap-3 [&::-webkit-details-marker]:hidden">
                          <h3 className="text-2xl font-extrabold tracking-tight text-primary">
                            Batch {batch}
                            <span className="ml-3 text-sm font-semibold text-muted-foreground">{directory.filter((a) => a.batch === batch).length} alumni</span>
                          </h3>
                          <Link href={`/placements/placed-students?batch=${encodeURIComponent(batch)}`} className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
                            Students placed in this batch <ArrowRight aria-hidden className="size-4" />
                          </Link>
                        </summary>
                        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                          {directory.filter((a) => a.batch === batch).map((person, i) => (
                            <li key={person.id} data-anim="card" className="flex gap-4 rounded-2xl border border-primary/10 bg-card p-5">
                              <div className="relative size-14 shrink-0 overflow-hidden rounded-full [container-type:inline-size]">
                                <SmartImage image={toResolved(person.photo)} accent={ACCENTS[i % ACCENTS.length]} label={initials(person.name)} sizes="56px" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-base font-semibold text-primary">{person.name}</p>
                                <p className="text-sm font-medium text-muted-foreground">{[person.role, person.company].filter(Boolean).join(" · ")}</p>
                                {person.story && <p className="mt-2 text-sm leading-relaxed text-primary/80">{person.story}</p>}
                                {person.href && (
                                  <a href={person.href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-primary underline underline-offset-4">Profile</a>
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </details>
                    ))}
                  </div>
                ) : featured.length > 0 ? (
                  <CelebrityGrid people={featured} />
                ) : (
                  <SectionNote title="The alumni directory is being built">
                    Graduates and their stories will appear here batch by batch as they are added. Alumni can register below.
                  </SectionNote>
                )}
              </PageSection>
            ),
          },
          {
            slug: "alumni-register",
            node: (
              <PageSection name="default" eyebrow="Join" title={["Register as", "an alumnus"]} description="Tell us where you are now. We will add you to the alumni network after a quick check.">
                <div className="max-w-3xl">
                  <SiteForm
                    id="register"
                    type="alumni"
                    title="Alumni registration"
                    submitLabel="Register"
                    successTitle="Thank you for registering"
                    successText="We have your details. The alumni cell will review and add you to the network."
                    fields={[
                      { name: "name", label: "Full name", kind: "text", required: true },
                      { name: "email", label: "Email", kind: "email", required: true },
                      { name: "phone", label: "Phone", kind: "tel" },
                      { name: "batch", label: "Batch (year of passing out)", kind: "text", required: true },
                      { name: "program", label: "Programme", kind: "text", required: true },
                      { name: "company", label: "Company or institution", kind: "text" },
                      { name: "role", label: "Your role", kind: "text" },
                      { name: "linkedin", label: "LinkedIn profile", kind: "text", wide: true },
                      { name: "message", label: "Your story", kind: "textarea", hint: "optional", rows: 4 },
                    ]}
                  />
                </div>
              </PageSection>
            ),
          },
          { slug: "extra-content", node: <PageContentSection path={path} /> },
          {
            slug: "explore",
            node: (
              <PageSection name="default" bg="surface">
                <QuickLinksGrid
                  links={[
                    { href: "/celebrities", label: "Celebrity Corner", description: "Alumni, chief guests and speakers who have been part of the EIT story." },
                    { href: "/placements", label: "Placements", description: "Where recent graduates have started their careers." },
                    { href: "/student-work", label: "Student Work", description: "Projects built by students, some by future alumni." },
                  ]}
                  columns={3}
                />
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
