import { getActiveAnnouncements } from "@/lib/promos";
import { AnnouncementBar } from "./AnnouncementBar";

/** Server wrapper for the announcement bar: nothing renders when there is none (no CMS, no rows, all off or out of date). */
export async function SiteAnnouncement() {
  const items = await getActiveAnnouncements();
  return items.length > 0 ? <AnnouncementBar items={items} /> : null;
}
