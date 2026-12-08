import Link from "next/link";
import { ArrowUpRight, CalendarDays, Images, MapPin } from "lucide-react";
import { dayOf, formatRange, monthShort } from "@/lib/dates";
import type { EventFull } from "@/lib/events";

const ACCENTS = ["#CFE7EC", "#E6D9F2", "#F6E0C8", "#D9EBDD", "#F4D4D4"];

/**
 * One event as a card, without a photo: a coloured date block, type, title, date and venue, and a short summary.
 * The card links to the event's own page (photos live there); "View photos" opens the Google Photos album.
 */
export function EventCard({ event, index = 0 }: { event: EventFull; index?: number }) {
  const accent = ACCENTS[index % ACCENTS.length];
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-primary/10 bg-card transition-all duration-300 focus-within:shadow-lg hover:-translate-y-1 hover:shadow-[0_24px_44px_-28px_rgba(23,50,77,0.55)]">
      <div className="flex items-stretch gap-4 p-5 pb-0">
        <div className="grid w-16 shrink-0 place-items-center rounded-2xl py-2 text-center leading-tight" style={{ backgroundColor: accent }}>
          <span>
            <span className="block text-2xl font-extrabold tracking-tight text-primary">{dayOf(event.date)}</span>
            <span className="block text-[0.6875rem] font-bold tracking-wide text-primary/70 uppercase">{monthShort(event.date)}</span>
          </span>
        </div>
        <div className="min-w-0 flex-1 pt-0.5">
          {event.eventType && <p className="w-fit rounded-full bg-primary/5 px-2.5 py-0.5 text-xs font-bold text-primary">{event.eventType}</p>}
          <h3 className="mt-2 text-lg leading-snug font-extrabold tracking-tight text-primary">
            <Link href={`/events/${event.slug}`} className="after:absolute after:inset-0">
              {event.title}
            </Link>
          </h3>
        </div>
        <ArrowUpRight aria-hidden className="size-5 shrink-0 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><CalendarDays aria-hidden className="size-4" />{formatRange(event.date, event.endDate)}</span>
          {event.venue && <span className="inline-flex items-center gap-1.5"><MapPin aria-hidden className="size-4" />{event.venue}</span>}
        </p>
        {event.summary && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{event.summary}</p>}
        {event.albumUrl && (
          <a href={event.albumUrl} target="_blank" rel="noopener noreferrer" className="relative z-10 mt-auto inline-flex w-fit items-center gap-2 self-start rounded-full border border-primary/20 px-4 py-2 text-sm font-semibold text-primary hover:bg-eit-surface [&:not(:first-child)]:mt-4">
            <Images aria-hidden className="size-4" />
            View photos
            <span className="sr-only">(Google Photos, opens in a new tab)</span>
          </a>
        )}
      </div>
    </li>
  );
}
