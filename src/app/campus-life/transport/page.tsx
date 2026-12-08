import { Bus, Clock, MapPin, Phone, ShieldCheck, Sunrise } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { transport } from "@/data/campus/transport";
import { reportMissing } from "@/lib/missing-data";
import { getSeoMetadata } from "@/lib/seo";

const path = "/campus-life/transport";

export const generateMetadata = () =>
  getSeoMetadata(path, {
    title: "Transport & Bus Routes",
    description:
      "EIT Faridabad bus routes, pick-up points and timings across Faridabad, Delhi, Gurugram, Noida and Delhi NCR.",
    alternates: { canonical: path },
  });

interface Route {
  id: string;
  number?: string | null;
  busNumber?: string | null;
  name: string;
  area?: string | null;
  coordinator?: { name?: string | null; phone?: string | null } | null;
  driver?: { name?: string | null; phone?: string | null } | null;
  departure?: string | null;
  arrival?: string | null;
  stops?: { stop: string; time?: string | null }[] | null;
}
interface Contact {
  name?: string | null;
  phone?: string | null;
  email?: string | null;
}

const icons = [MapPin, Sunrise, ShieldCheck];

/** Transport: coverage, highlights, and one card per bus route with its stops. Anything not filled in is skipped and logged. */
export default function Page() {
  const routes = transport.routes as Route[];
  const contact = transport.contact as Contact | null;
  const fee = transport.fee as string | null;
  if (routes.length === 0)
    reportMissing(
      "Transport",
      "bus routes (src/data/campus/transport.js → routes)",
    );
  if (!contact) reportMissing("Transport", "transport office contact");
  if (!fee) reportMissing("Transport", "transport fee");
  for (const r of routes) {
    if (!r.coordinator?.phone)
      reportMissing(`Transport ${r.number ?? r.id}`, "coordinator phone");
    if (!r.driver?.name)
      reportMissing(`Transport ${r.number ?? r.id}`, "driver name");
    if (!r.driver?.phone)
      reportMissing(`Transport ${r.number ?? r.id}`, "driver phone");
  }

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Campus Life"
        title={["Transport &", "Bus Routes"]}
        description={transport.intro}
        tone="sage"
      />
      <PageSections
        path={path}
        sections={[
          {
            slug: "coverage",
            node: (
              <PageSection
                name="default"
                shell={{ group: "campus", label: "Campus Life sections" }}
              >
                <ul className="grid gap-4 sm:grid-cols-3">
                  {transport.highlights.map((h, i) => {
                    const Icon = icons[i % icons.length];
                    return (
                      <li
                        key={h.title}
                        className="rounded-2xl bg-eit-surface p-6"
                      >
                        <Icon aria-hidden className="size-6 text-primary" />
                        <p className="mt-4 font-bold text-primary">{h.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {h.text}
                        </p>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-8">
                  <p className="text-xs font-bold tracking-[0.16em] text-primary/60 uppercase">
                    Areas covered
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {transport.areas.map((a) => (
                      <li
                        key={a}
                        className="inline-flex items-center gap-1.5 rounded-full bg-eit-accent/20 px-3.5 py-1.5 text-sm font-semibold text-primary"
                      >
                        <MapPin aria-hidden className="size-3.5" /> {a}
                      </li>
                    ))}
                  </ul>
                </div>
                {(fee || contact) && (
                  <div className="mt-8 flex flex-wrap gap-4">
                    {fee && (
                      <p className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white">
                        Transport fee: {fee}
                      </p>
                    )}
                    {contact && (
                      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl bg-card px-5 py-3 text-sm text-primary ring-1 ring-primary/10">
                        <span className="font-bold">
                          Transport office
                          {contact.name ? `: ${contact.name}` : ""}
                        </span>
                        {contact.phone && (
                          <a
                            href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                            className="inline-flex items-center gap-1.5 font-semibold underline decoration-eit-accent underline-offset-4"
                          >
                            <Phone aria-hidden className="size-3.5" />{" "}
                            {contact.phone}
                          </a>
                        )}
                        {contact.email && (
                          <a
                            href={`mailto:${contact.email}`}
                            className="font-semibold underline decoration-eit-accent underline-offset-4"
                          >
                            {contact.email}
                          </a>
                        )}
                      </p>
                    )}
                  </div>
                )}
                {routes.length > 0 && (
                  <div className="mt-12">
                    <p className="text-xs font-bold tracking-[0.16em] text-primary/60 uppercase">
                      Bus routes
                    </p>
                    <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.02em] text-primary">
                      Find your pick-up point
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                      {transport.note}
                    </p>
                    <div className="mt-6">
                      <ul className="grid gap-5 lg:grid-cols-2">
                        {routes.map((r) => (
                          <li
                            key={r.id}
                            className="flex flex-col rounded-[1.5rem] bg-card p-6 ring-1 ring-primary/10"
                          >
                            <div className="flex items-start gap-3">
                              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-sm font-extrabold text-white">
                                {r.number ?? (
                                  <Bus aria-hidden className="size-5" />
                                )}
                              </span>
                              <span>
                                <span className="block text-lg leading-snug font-bold text-primary">
                                  {r.name}
                                </span>
                                {(r.area || r.busNumber) && (
                                  <span className="text-xs font-bold tracking-wide text-primary/60 uppercase">
                                    {[
                                      r.area,
                                      r.busNumber ? `Bus ${r.busNumber}` : "",
                                    ]
                                      .filter(Boolean)
                                      .join(" · ")}
                                  </span>
                                )}
                                {r.departure && (
                                  <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-primary/70">
                                    <Clock aria-hidden className="size-3" />{" "}
                                    First pick-up {r.departure}
                                    {r.arrival
                                      ? ` · Reaches EIT ${r.arrival}`
                                      : ""}
                                  </span>
                                )}
                              </span>
                            </div>
                            {r.stops && r.stops.length > 0 && (
                              <ol className="relative mt-5 space-y-3 border-l-2 border-dashed border-primary/15 pl-5">
                                {r.stops.map((s, i) => (
                                  <li
                                    key={`${s.stop}-${i}`}
                                    className="relative flex items-baseline justify-between gap-3 text-sm"
                                  >
                                    <span
                                      aria-hidden
                                      className="absolute top-1.5 -left-[1.6rem] size-2.5 rounded-full bg-primary ring-4 ring-card"
                                    />
                                    <span className="text-primary">
                                      {s.stop}
                                    </span>
                                    {s.time && (
                                      <span className="inline-flex items-center gap-1 font-semibold text-primary/70 tabular-nums">
                                        <Clock aria-hidden className="size-3" />
                                        {s.time}
                                      </span>
                                    )}
                                  </li>
                                ))}
                              </ol>
                            )}
                            {(r.coordinator?.name || r.driver?.name) && (
                              <dl className="mt-auto space-y-1.5 pt-5 text-sm text-muted-foreground">
                                {[
                                  ["Coordinator", r.coordinator],
                                  ["Driver", r.driver],
                                ].map(([label, who]) => {
                                  const person = who as
                                    | {
                                        name?: string | null;
                                        phone?: string | null;
                                      }
                                    | null
                                    | undefined;
                                  if (!person?.name) return null;
                                  return (
                                    <div
                                      key={label as string}
                                      className="flex flex-wrap items-baseline gap-x-2"
                                    >
                                      <dt className="w-24 shrink-0 text-xs font-bold tracking-wide text-primary/60 uppercase">
                                        {label as string}
                                      </dt>
                                      <dd>
                                        {person.name}
                                        {person.phone && (
                                          <a
                                            href={`tel:${person.phone.replace(/[^+\d]/g, "")}`}
                                            className="ml-2 font-semibold text-primary underline decoration-eit-accent underline-offset-4"
                                          >
                                            {person.phone}
                                          </a>
                                        )}
                                      </dd>
                                    </div>
                                  );
                                })}
                              </dl>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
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
