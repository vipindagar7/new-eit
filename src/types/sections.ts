/**
 * View models for the homepage sections: plain, serialisable shapes the server hands to Client Components.
 * Images arrive already checked against /public, so components never request a file that does not exist.
 */
import type { ResolvedImage } from "./index";

export interface CentreView {
  id: string;
  name: string;
  /** URL key of the centre's own page: /centres/<slug>. */
  slug?: string;
  tagline?: string;
  /** Training domain id, e.g. "ai-data". */
  domain?: string;
  /** Part of the home page's Magnificent 07. */
  featured?: boolean;
  /** Small label on the card, e.g. "Centre of Excellence". */
  badge?: string;
  summary?: string;
  description?: string;
  href?: string;
  accent: string;
  image?: ResolvedImage;
  /** Partner/lab logo (path under /public), shown on white. */
  logo?: string;
  /** No details yet: the card says "Details coming soon" and there is no lab page. */
  comingSoon?: boolean;
  /** Real lab content (industry labs): partner, vision, closing line and the page sections. */
  partner?: string;
  vision?: string;
  closing?: string;
  sections?: import("@/lib/data/centres/centres").LabSection[];
}

export interface StoryView {
  id: string;
  name: string;
  batch?: string;
  company: string;
  role?: string;
  story?: string;
  photo?: ResolvedImage;
  accent: string;
}

export interface StatView {
  id: string;
  label: string;
  value: string;
  note?: string;
}

export interface RecruiterView {
  id: string;
  name: string;
  logo?: ResolvedImage;
}

export interface ProjectView {
  id: string;
  title: string;
  team: string[];
  year?: number;
  summary?: string;
  image?: ResolvedImage;
  url?: string;
  accent: string;
}

export interface EventView {
  id: string;
  title: string;
  day: string;
  month: string;
  year: string;
  venue?: string;
  summary?: string;
  image?: ResolvedImage;
  accent: string;
}

export interface NoticeView {
  id: string;
  title: string;
  dateLabel: string;
  href?: string;
  important?: boolean;
  /** Present only where it matters (department notice boards): the departments this notice is
   *  scoped to. Omitted/empty means institute-wide — shown alongside the department's own notices. */
  departmentSlugs?: string[];
}

export interface ClubView {
  id: string;
  name: string;
  summary?: string;
  logo?: ResolvedImage;
  href?: string;
  photo?: ResolvedImage;
  /** e.g. "Since 2018". */
  sinceLabel?: string;
  /** Short line, e.g. "Serve with Heart" (shown on the home page instead of the summary). */
  tagline?: string;
  /** Faculty coordinator's name (shown on the home clubs panel). */
  coordinator?: string;
  accent: string;
}

export interface EpisodeView {
  id: string;
  title: string;
  speakers: string[];
  dateLabel?: string;
  duration?: string;
  summary?: string;
  cover?: ResolvedImage;
  url?: string;
  accent: string;
}

export interface MomentView {
  id: string;
  title: string;
  caption?: string;
  image: ResolvedImage;
  accent: string;
}

export interface VoiceView {
  id: string;
  name: string;
  designation?: string;
  quote: string;
  photo?: ResolvedImage;
  accent: string;
}

export interface CelebrityView {
  id: string;
  name: string;
  role: string;
  category?: string;
  bio?: string;
  href?: string;
  photo?: ResolvedImage;
  /** e.g. "Visited March 2026". */
  visitLabel?: string;
  accent: string;
}
