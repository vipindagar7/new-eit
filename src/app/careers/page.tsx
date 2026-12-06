import Link from "next/link";
import { FileText } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SiteForm } from "@/components/forms/SiteForm";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionNote } from "@/components/pages/SectionNote";
import { getDepartment } from "@/lib/data/departments/departments";
import { getOpenings, type Opening } from "@/lib/campus";
import { formatDay } from "@/lib/dates";
import { getContactInfo } from "@/lib/site-data";
import { getSeoMetadata } from "@/lib/seo";

const path = "/careers";

export const generateMetadata = () => getSeoMetadata(path);

function OpeningCard({ o, archived }: { o: Opening; archived?: boolean }) {
  const dept = o.departmentSlug ? getDepartment(o.departmentSlug) : undefined;
  return (
    <li data-anim="card" className={`rounded-2xl border border-primary/10 p-6 ${archived ? "bg-eit-surface" : "bg-card"}`}>
      <p className="text-base font-semibold text-primary">
        <Link href={`/careers/${o.id}`} className="hover:underline">{o.title}</Link>
      </p>
      <p className="mt-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">{[dept?.shortName, o.employmentType].filter(Boolean).join(" · ")}</p>
      {o.qualifications && <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">{o.qualifications.replace(/<[^>]+>/g, " ")}</p>}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
        <span>{o.deadline ? `${archived ? "Closed" : "Apply by"} ${formatDay(o.deadline)}` : o.postedOn ? `Posted ${formatDay(o.postedOn)}` : ""}</span>
        <span className="flex items-center gap-4">
          {o.advert && <a href={o.advert} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-primary"><FileText aria-hidden className="size-4" />Advert</a>}
          {!archived && <Link href={`/careers/${o.id}`} className="text-sm font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">Details and apply</Link>}
        </span>
      </div>
    </li>
  );
}

export default async function Page() {
  const [all, info] = await Promise.all([getOpenings(), getContactInfo()]);
  const open = all.filter((o) => o.open);
  const archive = all.filter((o) => !o.open);

  return (
    <>
      <PageHero path={path} eyebrow="Careers" title={["Careers at", "EIT"]} description="Open teaching and non-teaching positions at Echelon Institute of Technology." primaryAction={{ label: "Send your resume", href: "#general" }} tone="sand" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "openings",
            node: (
              <PageSection name="default" shell={{ group: "utility", label: "Contact and careers sections" }}>
                {open.length > 0 ? (
                  <ul className="grid gap-5 sm:grid-cols-2">{open.map((o) => <OpeningCard key={o.id} o={o} />)}</ul>
                ) : (
                  <SectionNote title="No openings are posted right now">You can still send us your resume below and we will keep it on file.</SectionNote>
                )}
              </PageSection>
            ),
          },
          {
            slug: "general-application",
            node: (
              <PageSection name="default" bg="surface" eyebrow="Not seeing your role?" title={["Send us", "your resume"]}>
                <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
                  <SiteForm
                    id="general"
                    type="careers"
                    title="General application"
                    hidden={{ ref: "general" }}
                    submitLabel="Submit resume"
                    successTitle="Resume received"
                    successText="Thank you. HR will contact you if a suitable role opens."
                    fields={[
                      { name: "name", label: "Full name", kind: "text", required: true },
                      { name: "email", label: "Email", kind: "email", required: true },
                      { name: "phone", label: "Phone", kind: "tel", required: true },
                      { name: "qualification", label: "Highest qualification", kind: "text" },
                      { name: "experience", label: "Experience", kind: "text", hint: "years and area" },
                      { name: "message", label: "Anything you would like us to know", kind: "textarea", rows: 3 },
                      { name: "file", label: "Resume", kind: "file", required: true, accept: ".pdf,.doc,.docx", hint: "PDF or Word, up to 5 MB" },
                    ]}
                  />
                  {(info.hr.name || info.hr.email || info.hr.phone) && (
                    <aside className="self-start rounded-2xl border border-primary/10 bg-card p-6">
                      <p className="text-sm font-semibold text-muted-foreground">HR contact</p>
                      {info.hr.name && <p className="mt-1 text-lg font-semibold text-primary">{info.hr.name}</p>}
                      {info.hr.email && <a href={`mailto:${info.hr.email}`} className="mt-1 block break-all font-semibold text-primary hover:underline">{info.hr.email}</a>}
                      {info.hr.phone && <a href={`tel:${info.hr.phone.replace(/[^+\d]/g, "")}`} className="mt-1 block font-semibold text-primary hover:underline">{info.hr.phone}</a>}
                    </aside>
                  )}
                </div>
              </PageSection>
            ),
          },
          { slug: "extra-content", node: <PageContentSection path={path} /> },
          {
            slug: "past-openings",
            node: archive.length > 0 && (
              <PageSection name="default" eyebrow="Archive" title={["Closed", "openings"]}>
                <ul className="grid gap-5 sm:grid-cols-2">{archive.map((o) => <OpeningCard key={o.id} o={o} archived />)}</ul>
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
