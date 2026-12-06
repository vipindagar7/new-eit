import type { Metadata } from "next";
import { Lens } from "@/components/ui/Lens";
import { notFound } from "next/navigation";
import { CalendarPlus, FileText, MapPin } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SmartImage, initials } from "@/components/home/SmartImage";
import { SiteForm } from "@/components/forms/SiteForm";
import { Countdown } from "@/components/pages/Countdown";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { PdfViewer } from "@/components/ui/PdfViewer";
import { RichHtml } from "@/components/ui/RichHtml";
import { SITE_URL } from "@/lib/constants";
import { formatDay, formatRange, todayIso } from "@/lib/dates";
import { getAllEvents, getEventBySlug, googleCalendarUrl, registrationOpen, toResolved } from "@/lib/events";
import { getSeoMetadata } from "@/lib/seo";

// Events added in the CMS appear on first visit.
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getAllEvents()).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params;
  const e = await getEventBySlug(slug);
  if (!e) return {};
  const path = `/events/${slug}`;
  return getSeoMetadata(path, {
    title: e.title.length > 45 ? `${e.title.slice(0, 42)}...` : e.title,
    description: e.summary ?? `${e.title} at EIT Faridabad on ${formatRange(e.date, e.endDate)}.`,
    alternates: { canonical: path },
    openGraph: e.image ? { images: [{ url: e.image.src }] } : undefined,
  });
}

/** Only Google Maps embed addresses are put in an iframe; anything else is shown as a plain link. */
const isMapEmbed = (u?: string) => !!u && /^https:\/\/(www\.)?google\.[a-z.]+\/maps\/embed/i.test(u);

export default async function Page(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();
  const path = `/events/${slug}`;
  const url = new URL(path, SITE_URL).toString();
  const open = registrationOpen(event);
  const upcoming = event.status === "upcoming";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: event.date,
    endDate: event.endDate ?? event.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    description: event.summary,
    image: event.image ? [event.image.src] : undefined,
    url,
    location: { "@type": "Place", name: event.venue ?? "EIT Faridabad", address: "Echelon Institute of Technology, Faridabad, Haryana" },
    organizer: { "@type": "EducationalOrganization", name: "Echelon Institute of Technology", url: SITE_URL },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        path={path}
        eyebrow={event.eventType ?? "Event"}
        title={[event.title]}
        description={[formatRange(event.date, event.endDate), event.venue].filter(Boolean).join(" · ")}
        primaryAction={event.registrationMode === "link" && open ? { label: "Register", href: event.registrationUrl! } : event.registrationMode === "form" && open ? { label: "Register", href: "#register" } : undefined}
        secondaryAction={{ label: upcoming ? "All events" : "Past events", href: upcoming ? "/events/upcoming" : "/events/archive" }}
        tone="mist"
      />
      <PageSections
        path={path}
        sections={[
          {
            slug: "about-event",
            node: (
              <PageSection name="default" eyebrow="About" title={["About this", "event"]}>
                <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
                  <div data-anim="panel-left">
                    {event.image && (
                      <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl [container-type:inline-size]">
                        <Lens className="absolute inset-0"><SmartImage image={toResolved(event.image)} accent="#CFE7EC" sizes="(min-width: 1024px) 55vw, 95vw" /></Lens>
                      </div>
                    )}
                    {event.description ? <RichHtml html={event.description} className="text-base leading-relaxed text-primary/85" /> : event.summary ? <p className="text-base leading-relaxed text-primary/85">{event.summary}</p> : null}
                  </div>
                  <aside data-anim="panel-right" className="space-y-5 self-start rounded-2xl border border-primary/10 bg-eit-surface p-6">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">When</p>
                      <p className="text-base font-semibold text-primary">{formatRange(event.date, event.endDate)}</p>
                    </div>
                    {event.venue && (
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Where</p>
                        <p className="flex items-start gap-2 text-base font-semibold text-primary"><MapPin aria-hidden className="mt-1 size-4 shrink-0" />{event.venue}</p>
                      </div>
                    )}
                    {event.registrationDeadline && (
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Register by</p>
                        <p className="text-base font-semibold text-primary">{formatDay(event.registrationDeadline)}</p>
                      </div>
                    )}
                    {upcoming && event.date >= todayIso() && (
                      <div className="rounded-xl bg-primary p-4 text-white"><Countdown date={event.date} endDate={event.endDate} /></div>
                    )}
                    {upcoming && (
                      <div className="flex flex-wrap gap-3 text-sm font-semibold text-primary">
                        <a href={googleCalendarUrl(event, url)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline underline-offset-4"><CalendarPlus aria-hidden className="size-4" />Google Calendar</a>
                        <a href={`${path}/calendar.ics`} className="inline-flex items-center gap-2 underline underline-offset-4"><CalendarPlus aria-hidden className="size-4" />Apple / Outlook (.ics)</a>
                      </div>
                    )}
                  </aside>
                </div>
              </PageSection>
            ),
          },
          {
            slug: "schedule",
            node: event.schedule && (
              <PageSection name="default" bg="surface" eyebrow="Schedule" title={["Programme", "schedule"]}>
                <RichHtml html={event.schedule} className="text-base leading-relaxed text-primary/85" />
              </PageSection>
            ),
          },
          {
            slug: "speakers",
            node: event.speakers.length > 0 && (
              <PageSection name="default" eyebrow="Speakers" title={["Who will", "be there"]}>
                <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
                  {event.speakers.map((s, i) => (
                    <li key={i} data-anim="card" className="text-center">
                      <div className="relative mx-auto aspect-square w-full max-w-32 overflow-hidden rounded-full [container-type:inline-size]">
                        <SmartImage image={toResolved(s.photo)} accent="#E6D9F2" label={initials(s.name)} sizes="128px" />
                      </div>
                      <p className="mt-3 text-sm font-semibold text-primary">{s.name}</p>
                      {s.designation && <p className="text-xs text-muted-foreground">{s.designation}</p>}
                    </li>
                  ))}
                </ul>
              </PageSection>
            ),
          },
          {
            slug: "venue-map",
            node: event.venueMapUrl && (
              <PageSection name="default" bg="surface" eyebrow="Venue" title={["Find", "the venue"]}>
                {isMapEmbed(event.venueMapUrl) ? (
                  <iframe src={event.venueMapUrl} title={`Map to ${event.venue ?? event.title}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[16/7] w-full rounded-2xl border border-primary/10" />
                ) : (
                  <a href={event.venueMapUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">Open the venue on a map</a>
                )}
              </PageSection>
            ),
          },
          {
            slug: "documents",
            node: event.files.length > 0 && (
              <PageSection name="default" eyebrow="Documents" title={["Brochures and", "documents"]}>
                <ul className="divide-y divide-primary/10 border-y border-primary/10">
                  {event.files.map((f) => (
                    <li key={f.src} className="flex items-center justify-between gap-4 py-4">
                      <p className="flex items-center gap-3 text-base font-medium text-primary"><FileText aria-hidden className="size-5" />{f.title}</p>
                      <PdfViewer file={f.src} title={f.title} />
                    </li>
                  ))}
                </ul>
              </PageSection>
            ),
          },
          {
            slug: "gallery",
            node: (event.photos.length > 0 || event.albumUrl) && (
              <PageSection name="default" bg="surface" eyebrow="Gallery" title={["Photos from", "the event"]}>
                {event.albumUrl && (
                  <a href={event.albumUrl} target="_blank" rel="noopener noreferrer" className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                    View the full photo album (Google Photos)
                  </a>
                )}
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {event.photos.map((p, i) => (
                    <li key={i} data-anim="card" className="relative aspect-[4/3] overflow-hidden rounded-xl [container-type:inline-size]">
                      <Lens className="absolute inset-0"><SmartImage image={toResolved(p)} accent="#CFE7EC" sizes="(min-width: 1024px) 24vw, 45vw" /></Lens>
                      {p.caption && <p className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-primary/80 to-transparent p-3 text-xs font-medium text-white">{p.caption}</p>}
                    </li>
                  ))}
                </ul>
              </PageSection>
            ),
          },
          {
            slug: "registration",
            node: upcoming && event.registrationMode !== "none" && (
              <PageSection name="default" eyebrow="Registration" title={["Register for", "this event"]}>
                {!open ? (
                  <p className="rounded-2xl border border-primary/15 bg-eit-surface p-6 text-base font-semibold text-primary">Registration for this event has closed.</p>
                ) : event.registrationMode === "link" ? (
                  <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-primary px-7 py-3 text-base font-semibold text-white">Register on the organiser&apos;s page</a>
                ) : (
                  <div className="max-w-2xl">
                    <SiteForm
                      id="register"
                      type="registration"
                      title={`Register for ${event.title}`}
                      hidden={{ ref: event.id }}
                      submitLabel="Register"
                      successTitle="You are registered"
                      successText="We have received your registration. You will hear from us if anything changes."
                      fields={[
                        { name: "name", label: "Full name", kind: "text", required: true },
                        { name: "email", label: "Email", kind: "email", required: true },
                        { name: "phone", label: "Phone", kind: "tel", required: true },
                        { name: "organisation", label: "College or organisation", kind: "text", wide: true },
                        { name: "rollNo", label: "Roll number", kind: "text", hint: "EIT students" },
                        { name: "course", label: "Course", kind: "text" },
                        { name: "year", label: "Year", kind: "select", options: ["1st", "2nd", "3rd", "4th", "Other"] },
                      ]}
                    />
                  </div>
                )}
              </PageSection>
            ),
          },
          { slug: "extra-content", node: <PageContentSection path={path} /> },
        ]}
      />
      <ScrollAnimator />
    </>
  );
}
