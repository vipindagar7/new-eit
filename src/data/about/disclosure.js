// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.mandatoryDisclosure
// File: src/data/content/about/mandatory-disclosure.json
/** @typedef {import("@/types/data/about/disclosure").ProgramDetailsRaw} ProgramDetailsRaw */
/** @typedef {import("@/types/data/about/disclosure").DisclosureItem} DisclosureItem */
/** @typedef {import("@/types/data/about/disclosure").MandatoryDisclosure} MandatoryDisclosure */

import { about as aboutData, programs as programsData, admissions as admissionsData } from "../data.js";
/**
 * @type {MandatoryDisclosure}
 */
export const mandatoryDisclosureDetails = aboutData.mandatoryDisclosure;
/** Document list (filled from the CMS when it has one); the page content itself is mandatoryDisclosureDetails. */
/**
 * @type {DisclosureItem[]}
 */
export const mandatoryDisclosure = [];
const order = /** @type {const} */ (["btech", "mtech", "bca", "mca", "bba", "mba"]);
/** @type {{ slug: string; name: string; fullName: string }[]} */
const catalogue = programsData.catalogue;
/** @type {ProgramDetailsRaw} */
const details = programsData.details;
/**
 * @param {string} slug
 */
const nameOf = (slug) => catalogue.find((p) => p.slug === slug)?.name ?? slug.toUpperCase();
/** Rows: Programme | Course / specialisation | Duration | Intake. Seats are read from "(60 seats)" / "(60)" in each specialisation. */
/**
 * @returns {string[][]}
 */
export function disclosureProgrammeRows() {
    const rows = [];
    for (const slug of order) {
        const d = details[slug];
        if (!d)
            continue;
        for (const spec of d.specialisations ?? []) {
            const seats = spec.match(/\((\d+)(?:\s*seats)?\)\s*$/i);
            if (!seats)
                continue;
            rows.push([nameOf(slug), spec.replace(/\s*\((\d+)(?:\s*seats)?\)\s*$/i, ""), d.duration ?? "", seats[1]]);
        }
    }
    return rows;
}
/** One fee table: Fee head | B.Tech | M.Tech | … for the latest academic year. */
/**
 * @returns {{ academicYear: string; columns: string[]; rows: string[][] }}
 */
export function disclosureFeeTable() {
    const fees = admissionsData.fees;
    const year = fees.map((f) => f.academicYear).sort().at(-1) ?? "";
    const list = order.map((slug) => fees.find((f) => f.programSlug === slug && f.academicYear === year)).filter((f) => Boolean(f));
    const labels = list[0]?.lines.map((l) => l.label) ?? [];
    return {
        academicYear: year,
        columns: ["Fee head", ...list.map((f) => nameOf(f.programSlug))],
        rows: labels.map((label) => [label, ...list.map((f) => f.lines.find((l) => l.label === label)?.amount ?? "—")]),
    };
}
