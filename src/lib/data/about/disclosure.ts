// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { CommitteeMember } from "@/types";
import type { CommitteeSlug } from "./committees";
import { mandatoryDisclosure as mandatoryDisclosureSource } from "../../../data/about/mandatory-disclosure.js";
import { catalogue as catalogueSource } from "../../../data/programs/catalogue.js";
import { details as detailsSource } from "../../../data/programs/details.js";
import { fees as feesSource } from "../../../data/admissions/fees.js";

/** A downloadable disclosure document (CMS list, optional). */
export interface DisclosureItem {
  id: string;
  title: string;
  /** id from data/site/documents.ts. */
  documentId?: string;
  href?: string;
}

export interface DisclosureFact {
  label: string;
  value: string;
  href?: string;
}

/**
 * One block of the Mandatory Disclosure page, same order as eitfaridabad.com/mandatory-disclosure.php.
 * - facts: label/value table (institute, trust, head, university, ombudsperson)
 * - committee: member table read from about.committees by slug
 * - members: member table written inline here (bodies without a page of their own)
 * - programmes / fees / board: built from programs.details, admissions.fees and about/board-of-governors.js
 */
export interface DisclosureSection {
  id: string;
  title: string;
  kind: "facts" | "committee" | "members" | "programmes" | "fees" | "board";
  note?: string;
  facts?: DisclosureFact[];
  committee?: CommitteeSlug;
  members?: CommitteeMember[];
  /** Link to the committee's own page. */
  href?: string;
}

export interface MandatoryDisclosure {
  tagline?: string;
  sections: DisclosureSection[];
}

export const mandatoryDisclosureDetails: MandatoryDisclosure = mandatoryDisclosureSource as MandatoryDisclosure;

/** Document list (filled from the CMS when it has one); the page content itself is mandatoryDisclosureDetails. */
export const mandatoryDisclosure: DisclosureItem[] = [];

// ---- Derived tables (programmes and intake, fees) built from the programme and fee data ----
type ProgramDetailsRaw = Record<string, { fullName?: string; name?: string; duration?: string; specialisations?: string[] }>;
type FeeRaw = { programSlug: string; academicYear: string; lines: { label: string; amount?: string }[] };

const order = ["btech", "mtech", "bca", "mca", "bba", "mba"] as const;
const catalogue = catalogueSource as { slug: string; name: string; fullName: string }[];
const details = detailsSource as unknown as ProgramDetailsRaw;
const nameOf = (slug: string) => catalogue.find((p) => p.slug === slug)?.name ?? slug.toUpperCase();

/** Rows: Programme | Course / specialisation | Duration | Intake. Seats are read from "(60 seats)" / "(60)" in each specialisation. */
export function disclosureProgrammeRows(): string[][] {
  const rows: string[][] = [];
  for (const slug of order) {
    const d = details[slug];
    if (!d) continue;
    for (const spec of d.specialisations ?? []) {
      const seats = spec.match(/\((\d+)(?:\s*seats)?\)\s*$/i);
      if (!seats) continue;
      rows.push([nameOf(slug), spec.replace(/\s*\((\d+)(?:\s*seats)?\)\s*$/i, ""), d.duration ?? "", seats[1]]);
    }
  }
  return rows;
}

/** One fee table: Fee head | B.Tech | M.Tech | … for the latest academic year. */
export function disclosureFeeTable(): { academicYear: string; columns: string[]; rows: string[][] } {
  const fees = feesSource as FeeRaw[];
  const year = fees.map((f) => f.academicYear).sort().at(-1) ?? "";
  const list = order.map((slug) => fees.find((f) => f.programSlug === slug && f.academicYear === year)).filter((f): f is FeeRaw => Boolean(f));
  const labels = list[0]?.lines.map((l) => l.label) ?? [];
  return {
    academicYear: year,
    columns: ["Fee head", ...list.map((f) => nameOf(f.programSlug))],
    rows: labels.map((label) => [label, ...list.map((f) => f.lines.find((l) => l.label === label)?.amount ?? "—")]),
  };
}
