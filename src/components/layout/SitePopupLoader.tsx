import { getActivePopups } from "@/lib/promos";
import { SitePopup } from "./SitePopup";

/** Server wrapper for the entry popup: nothing renders when there is none. */
export async function SitePopupLoader() {
  const items = await getActivePopups();
  return items.length > 0 ? <SitePopup items={items} /> : null;
}
