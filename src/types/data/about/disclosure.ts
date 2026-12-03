// Types for @/data/about/disclosure (moved out of the data folder; the data itself is plain JS/JSON).
import type { CommitteeSlug } from "@/types/data/about/committees";
import type { CommitteeMember } from "@/types";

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
 * - programmes / fees / board: built from programs.details, admissions.fees and about.governingBody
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

// ---- Derived tables (programmes and intake, fees) built from the programme and fee data ----
export type ProgramDetailsRaw = Record<string, { fullName?: string; name?: string; duration?: string; specialisations?: string[] }>;

export type FeeRaw = { programSlug: string; academicYear: string; lines: { label: string; amount?: string }[] };
