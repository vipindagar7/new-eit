import { SITE_URL } from "@/lib/constants";
import { eventIcs, getEventBySlug } from "@/lib/events";

/** "Add to calendar" file for one event. Hidden events are not in the list, so they give 404. */
export async function GET(_req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  const event = await getEventBySlug(slug);
  if (!event) return new Response("Not found", { status: 404 });
  return new Response(eventIcs(event, new URL(`/events/${event.slug}`, SITE_URL).toString()), {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": `attachment; filename="${event.slug}.ics"` },
  });
}
