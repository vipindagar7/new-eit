import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SiteForm } from "@/components/forms/SiteForm";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { RichHtml } from "@/components/ui/RichHtml";
import { getDepartment } from "@/lib/data/departments/departments";
import { getOpenings } from "@/lib/campus";
import { SITE_URL } from "@/lib/constants";
import { formatDay } from "@/lib/dates";
import { getContactInfo } from "@/lib/site-data";
import { getSeoMetadata } from "@/lib/seo";

export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getOpenings()).map((o) => ({ id: o.id }));
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await props.params;
  const o = (await getOpenings()).find((x) => x.id === id);
  if (!o) return {};
  const path = `/careers/${id}`;
  return getSeoMetadata(path, {
    title: o.title.length > 45 ? `${o.title.slice(0, 42)}...` : o.title,
    description: `${o.title} at EIT Faridabad${o.deadline ? `. Apply by ${formatDay(o.deadline)}` : ""}.`,
    alternates: { canonical: path },
    robots: o.open ? undefined : { index: false, follow: true },
  });
}

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const [openings, info] = await Promise.all([getOpenings(), getContactInfo()]);
  const o = openings.find((x) => x.id === id);
  if (!o) notFound();
  const path = `/careers/${id}`;
  const dept = o.departmentSlug ? getDepartment(o.departmentSlug) : undefined;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "JobPosting",
          title: o.title,
          description: o.description || o.qualifications || o.title,
          datePosted: o.postedOn,
          validThrough: o.deadline,
          employmentType: o.employmentType?.toUpperCase().replace(/[\s-]+/g, "_"),
          hiringOrganization: { "@type": "EducationalOrganization", name: "Echelon Institute of Technology", sameAs: SITE_URL },
          jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Faridabad", addressRegion: "Haryana", addressCountry: "IN" } },
        }}
      />
      <PageHero path={path} eyebrow="Careers" title={[o.title]} description={[dept?.name, o.employmentType, o.deadline ? `${o.open ? "Apply by" : "Closed on"} ${formatDay(o.deadline)}` : null].filter(Boolean).join(" · ")} secondaryAction={{ label: "All openings", href: "/careers" }} tone="sand" />
      <PageSections
        path={path}
        sections={[
          {
            slug: "details",
            node: (
              <PageSection name="default" eyebrow="The role" title={["About", "this position"]}>
                <div className="max-w-3xl space-y-8">
                  {o.description && <RichHtml html={o.description} className="text-base leading-relaxed text-primary/85" />}
                  {o.qualifications && (
                    <div>
                      <h3 className="mb-2 text-lg font-bold text-primary">Qualifications</h3>
                      <RichHtml html={o.qualifications} className="text-base leading-relaxed text-primary/85" />
                    </div>
                  )}
                  {o.advert && (
                    <a href={o.advert} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4"><FileText aria-hidden className="size-5" />Download the advertisement (PDF)</a>
                  )}
                </div>
              </PageSection>
            ),
          },
          {
            slug: "apply",
            node: (
              <PageSection name="default" bg="surface" eyebrow="Apply" title={["Apply for", "this role"]}>
                {!o.open ? (
                  <p className="rounded-2xl border border-primary/15 bg-card p-6 text-base font-semibold text-primary">Applications for this position have closed. <Link href="/careers#general" className="underline">Send us your resume</Link> for future openings.</p>
                ) : o.applyMode === "link" && o.applyUrl ? (
                  <a href={o.applyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-primary px-7 py-3 text-base font-semibold text-white">Apply on the application page</a>
                ) : (
                  <div className="max-w-3xl">
                    <SiteForm
                      id="apply"
                      type="careers"
                      title={`Apply: ${o.title}`}
                      hidden={{ ref: o.id }}
                      submitLabel="Submit application"
                      successTitle="Application received"
                      successText="Thank you. HR will contact you if you are shortlisted."
                      fields={[
                        { name: "name", label: "Full name", kind: "text", required: true },
                        { name: "email", label: "Email", kind: "email", required: true },
                        { name: "phone", label: "Phone", kind: "tel", required: true },
                        { name: "qualification", label: "Highest qualification", kind: "text" },
                        { name: "experience", label: "Experience", kind: "text", hint: "years and area" },
                        { name: "message", label: "Cover note", kind: "textarea", rows: 3 },
                        { name: "file", label: "Resume", kind: "file", required: true, accept: ".pdf,.doc,.docx", hint: "PDF or Word, up to 5 MB" },
                      ]}
                    />
                  </div>
                )}
                {(info.hr.email || info.hr.phone) && (
                  <p className="mt-6 text-sm text-muted-foreground">Questions? HR: {[info.hr.name, info.hr.email, info.hr.phone].filter(Boolean).join(" · ")}</p>
                )}
              </PageSection>
            ),
          },
        ]}
      />
      <ScrollAnimator />
    </>
  );
}
