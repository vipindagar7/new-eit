import Link from "next/link";
import { Images } from "lucide-react";
import { SmartImage } from "@/components/home/SmartImage";
import { dayOf, formatRange, monthShort } from "@/lib/dates";
import { toResolved, type EventFull } from "@/lib/events";

const ACCENTS = ["#CFE7EC", "#E6D9F2", "#F6E0C8", "#D9EBDD", "#F4D4D4"];

/** One event as a card: date badge, type, venue, short summary. The whole card is one link to the event's own page. */
export function EventCard({ event, index = 0 }: { event: EventFull; index?: number }) {
  return (
    <li data-anim="card" className="overflow-hidden rounded-2xl border border-primary/10 bg-card transition-shadow focus-within:shadow-lg hover:shadow-lg">
      <Link href={`/events/${event.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden [container-type:inline-size]">
          <SmartImage image={toResolved(event.image)} accent={ACCENTS[index % ACCENTS.length]} sizes="(min-width: 1024px) 30vw, 90vw" />
          <div className="absolute top-3 left-3 rounded-lg bg-card/95 px-3 py-1.5 text-center leading-tight shadow-sm">
            <p className="text-lg font-extrabold text-primary">{dayOf(event.date)}</p>
            <p className="text-[0.6875rem] font-semibold tracking-wide text-eit-slate uppercase">{monthShort(event.date)}</p>
          </div>
          {event.eventType && <p className="absolute top-3 right-3 rounded-full bg-primary/85 px-3 py-1 text-xs font-semibold text-white">{event.eventType}</p>}
        </div>
        <div className="p-6">
          <p className="text-lg font-semibold text-primary">{event.title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{[formatRange(event.date, event.endDate), event.venue].filter(Boolean).join(" · ")}</p>
          {event.summary && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{event.summary}</p>}
        </div>
      </Link>
      {event.albumUrl && (
        <a href={event.albumUrl} target="_blank" rel="noopener noreferrer" className="mx-6 mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 px-4 py-2 text-sm font-semibold text-primary hover:bg-eit-surface">
          <Images aria-hidden className="size-4" />
          View photos
          <span className="sr-only">(Google Photos, opens in a new tab)</span>
        </a>
      )}
    </li>
  );
}
