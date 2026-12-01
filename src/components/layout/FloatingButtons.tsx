import { getFloatingButtons } from "@/lib/content";
import FloatingButtonsRail from "./FloatingButtonsRail";

/** Server wrapper — fetches the CMS-managed "floating-buttons" module and renders nothing when
 *  there are no visible rows (no CMS configured, none created yet, or all hidden), exactly like
 *  every other optional CMS-fed section on this site. See FloatingButtonsRail.tsx for the actual
 *  fixed-position rendering and app/layout.tsx for why this replaces the old hardcoded rail. */
export async function FloatingButtons() {
  const buttons = await getFloatingButtons();
  if (buttons.length === 0) return null;
  return <FloatingButtonsRail buttons={buttons} />;
}
