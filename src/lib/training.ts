import { trainingDomains, trainings } from "@/lib/data/training/training";
import type { Training, TrainingDomain } from "@/lib/data/training/training";

/** Every training domain with its trainings, in data order. Domains with no training are left out. */
export function getTrainingGroups(): { domain: TrainingDomain; items: Training[] }[] {
  return trainingDomains
    .map((domain) => ({ domain, items: trainings.filter((t) => t.domain === domain.id) }))
    .filter((group) => group.items.length > 0);
}

export const getTrainingBySlug = (slug: string) => trainings.find((t) => t.slug === slug);
export const getTrainingsForCentre = (centreSlug: string) => trainings.filter((t) => t.centre === centreSlug);
export const getDomain = (id: string) => trainingDomains.find((d) => d.id === id);

/* ---------- Trainings, workshops and seminars already conducted (the /training page) ---------- */

export type ConductedType = "Training" | "Workshop" | "Seminar" | "FDP";

export interface ConductedItem {
  id: string;
  title: string;
  type: ConductedType;
  provider?: string;
  audience?: string;
  /** ISO date, for items that came from an event. */
  date?: string;
  endDate?: string;
  summary?: string;
  href: string;
  image?: { src: string; alt: string };
}

/** Certifications, ambassador schemes, hackathons and self-paced course catalogues are not "conducted trainings". */
const NOT_CONDUCTED = /certif|ambassador|hackathon|campus mantri|ide-based|harvard|associate/i;

export function conductedTypeOf(title: string): ConductedType {
  const t = title.toLowerCase();
  if (/\bfdp\b|faculty development|for educators/.test(t)) return "FDP";
  if (/workshop/.test(t)) return "Workshop";
  if (/seminar|session|orientation|talk|awareness|webinar|unlock your|bloomberg/.test(t)) return "Seminar";
  return "Training";
}

const EVENT_MATCH = /workshop|seminar|training|session|skill up|unlock your|fdp|faculty development|for educators|orientation/i;

/**
 * Everything already conducted: past workshop / seminar / FDP / training events (with date, photo and a link to
 * the event page), followed by the campus trainings from the training data. Certifications are left out.
 */
export function getConductedTrainings(events: { slug: string; title: string; date: string; endDate?: string; summary?: string; status: string; image?: { src: string; alt: string } }[]): ConductedItem[] {
  const fromEvents: ConductedItem[] = events
    .filter((e) => e.status === "past" && EVENT_MATCH.test(e.title))
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((e) => ({ id: `event-${e.slug}`, title: e.title, type: conductedTypeOf(e.title), date: e.date, endDate: e.endDate, summary: e.summary, href: `/events/${e.slug}`, image: e.image }));
  const fromTrainings: ConductedItem[] = trainings
    .filter((t) => t.kind === "course" && !NOT_CONDUCTED.test(t.title) && !NOT_CONDUCTED.test(t.group ?? ""))
    .map((t) => ({ id: t.id, title: t.title, type: conductedTypeOf(t.title), provider: t.provider, audience: t.audience, summary: t.summary, href: `/training/${t.slug}` }));
  const seen = new Set<string>();
  return [...fromEvents, ...fromTrainings].filter((item) => {
    const key = item.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
