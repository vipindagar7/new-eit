import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SiteForm } from "@/components/forms/SiteForm";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { QuickLinksGrid } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { JsonLd } from "@/components/seo/JsonLd";
import { RichHtml } from "@/components/ui/RichHtml";
import { SITE_URL } from "@/lib/constants";
import { getSocialLinks } from "@/lib/content";
import { getContactInfo, getContactSubjects, getOffices } from "@/lib/site-data";
import { getSeoMetadata } from "@/lib/seo";

const path = "/contact";

export const generateMetadata = () => getSeoMetadata(path);

const isMapEmbed = (u?: string) => !!u && /^https:\/\/(www\.)?google\.[a-z.]+\/maps\/embed/i.test(u);
const digits = (s: string) => s.replace(/[^+\d]/g, "");

export default async function Page() {
  const [info, offices, subjects, social] = await Promise.all([getContactInfo(), getOffices(), getContactSubjects(), getSocialLinks()]);
  const hasDetails = Boolean(info.address || info.phones.length || info.emails.length);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: new URL(path, SITE_URL).toString(),
          mainEntity: {
            "@type": "EducationalOrganization",
            name: "Echelon Institute of Technology",
            url: SITE_URL,
            ...(info.phone ? { telephone: info.phone } : {}),
            ...(info.email ? { email: info.email } : {}),
            ...(info.address ? { address: { "@type": "PostalAddress", streetAddress: info.address, addressCountry: "IN" } } : {}),
          },
        }}
      />
      <PageHero
        path={path}
        eyebrow="Contact"
        title={["Get in touch", "with EIT"]}
        description="Questions about admissions, placements or anything else on campus — here's how to reach us."
        tone="sand"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "contact-details",
            node: (
              <PageSection name="default" shell={{ group: "utility", label: "Contact and careers sections" }}>
                {hasDetails ? (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {info.address && (
                      <div data-anim="card" className="rounded-2xl border border-primary/10 bg-eit-surface p-6">
                        <MapPin aria-hidden className="size-6 text-eit-accent" />
                        <p className="mt-4 text-sm font-semibold text-muted-foreground">Address</p>
                        <p className="mt-1 text-base font-semibold whitespace-pre-line text-primary">{info.address}</p>
                      </div>
                    )}
                    {info.phones.length > 0 && (
                      <div data-anim="card" className="rounded-2xl border border-primary/10 bg-eit-surface p-6">
                        <Phone aria-hidden className="size-6 text-eit-accent" />
                        <p className="mt-4 text-sm font-semibold text-muted-foreground">Phone</p>
                        {info.phones.map((p) => <a key={p} href={`tel:${digits(p)}`} className="mt-1 block text-base font-semibold text-primary hover:underline">{p}</a>)}
                        {info.whatsapp && <a href={`https://wa.me/${info.whatsapp}`} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4"><MessageCircle aria-hidden className="size-4" />WhatsApp</a>}
                      </div>
                    )}
                    {info.emails.length > 0 && (
                      <div data-anim="card" className="rounded-2xl border border-primary/10 bg-eit-surface p-6">
                        <Mail aria-hidden className="size-6 text-eit-accent" />
                        <p className="mt-4 text-sm font-semibold text-muted-foreground">Email</p>
                        {info.emails.map((e) => <a key={e} href={`mailto:${e}`} className="mt-1 block text-base font-semibold break-all text-primary hover:underline">{e}</a>)}
                      </div>
                    )}
                    {info.hours && (
                      <div data-anim="card" className="rounded-2xl border border-primary/10 bg-eit-surface p-6">
                        <Clock aria-hidden className="size-6 text-eit-accent" />
                        <p className="mt-4 text-sm font-semibold text-muted-foreground">Office hours</p>
                        <p className="mt-1 text-base font-semibold whitespace-pre-line text-primary">{info.hours}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <SectionNote title="Contact details are being finalised">The institute&apos;s address, phone number and email will appear here once confirmed.</SectionNote>
                )}
                {social.length > 0 && (
                  <div data-anim="row" className="mt-10">
                    <p className="mb-4 text-sm font-semibold text-muted-foreground">Follow EIT</p>
                    <SocialLinks links={social} variant="row" />
                  </div>
                )}
              </PageSection>
            ),
          },
          {
            slug: "offices",
            node: offices.length > 0 && (
              <PageSection name="default" bg="surface" eyebrow="Offices" title={["Who to", "reach out to"]}>
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {offices.map((o) => (
                    <li key={o.id} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6">
                      <p className="text-base font-semibold text-primary">{o.name}</p>
                      {o.head && <p className="text-sm text-muted-foreground">{o.head}</p>}
                      <div className="mt-3 space-y-1 text-sm font-semibold text-primary">
                        {o.phone && <a href={`tel:${digits(o.phone)}`} className="block hover:underline">{o.phone}</a>}
                        {o.email && <a href={`mailto:${o.email}`} className="block break-all hover:underline">{o.email}</a>}
                      </div>
                      {o.hours && <p className="mt-2 text-xs text-muted-foreground">{o.hours}</p>}
                      {o.note && <p className="mt-2 text-sm text-muted-foreground">{o.note}</p>}
                    </li>
                  ))}
                </ul>
              </PageSection>
            ),
          },
          {
            slug: "contact-form",
            node: (
              <PageSection name="default" eyebrow="Write to us" title={["Send us", "a message"]}>
                <div className="max-w-3xl">
                  <SiteForm
                    id="contact-form"
                    type="contact"
                    title="Contact form"
                    submitLabel="Send message"
                    successTitle="Message sent"
                    successText="Thank you. The right office has been told and will reply soon."
                    fields={[
                      { name: "name", label: "Your name", kind: "text", required: true },
                      { name: "email", label: "Email", kind: "email", required: true },
                      { name: "phone", label: "Phone", kind: "tel" },
                      subjects.length > 0
                        ? { name: "topic", label: "Subject", kind: "select" as const, options: subjects, required: true }
                        : { name: "topic", label: "Subject", kind: "text" as const, required: true },
                      { name: "message", label: "Your message", kind: "textarea", required: true, rows: 6 },
                    ]}
                  />
                </div>
              </PageSection>
            ),
          },
          {
            slug: "map-and-directions",
            node: (info.mapEmbedUrl || info.howToReach) && (
              <PageSection name="default" bg="surface" eyebrow="Find us" title={["How to", "reach EIT"]}>
                <div className="grid gap-8 lg:grid-cols-2">
                  {isMapEmbed(info.mapEmbedUrl) && (
                    <iframe src={info.mapEmbedUrl} title="Map showing EIT Faridabad" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[4/3] w-full rounded-2xl border border-primary/10" />
                  )}
                  <div>
                    {info.howToReach && <RichHtml html={info.howToReach} className="text-base leading-relaxed text-primary/85" />}
                    {info.mapLink && <a href={info.mapLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-primary underline underline-offset-4">Open in Google Maps</a>}
                  </div>
                </div>
              </PageSection>
            ),
          },
          { slug: "faq", node: <PageContentSection path={path} /> },
          {
            slug: "more-links",
            node: (
              <PageSection name="default" bg="surface" eyebrow="More" title={["Other ways", "to get help"]}>
                <QuickLinksGrid
                  links={[
                    { href: "/admissions", label: "Admissions enquiries", description: "Programs, eligibility, fees and the application process." },
                    { href: "/placements/message-hod-tp", label: "Placement cell", description: "Message from the Career Development and Outreach Division." },
                    { href: "/about/grievance-redressal", label: "Grievance Redressal", description: "Raise a concern with the grievance redressal committee." },
                    { href: "/careers", label: "Careers at EIT", description: "Openings for faculty and staff." },
                  ]}
                  columns={2}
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
