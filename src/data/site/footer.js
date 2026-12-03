/** @typedef {import("@/types/data/site/footer").FooterColumn} FooterColumn */
/** @typedef {import("@/types").NavLink} NavLink */

import { getRoute } from "./routes.js";
/**
 * @param {string} href
 * @param {string=} label
 * @returns {NavLink}
 */
const link = (href, label) => {
    const route = getRoute(href);
    if (!route) {
        throw new Error(`footer: "${href}" is not in the route registry (data/site/routes.js)`);
    }
    return { href, label: label ?? route.title };
};
/**
 * @type {FooterColumn[]}
 */
export const footerColumns = [
    {
        title: "Academics",
        links: [
            link("/programs"),
            link("/departments"),
            link("/centres"),
            link("/training"),
            link("/research"),
            link("/academics/calendar"),
            link("/academics/circulars"),
        ],
    },
    {
        title: "Admissions",
        links: [
            link("/admissions", "Admissions overview"),
            link("/admissions/procedure"),
            link("/admissions/fees-structure"),
            link("/admissions/scholarship"),
            link("/admissions/ipu-cet"),
            link("/admissions/brochure"),
        ],
    },
    {
        title: "Placements",
        links: [
            link("/placements", "Placements overview"),
            link("/placements/recruiters"),
            link("/placements/process"),
            link("/placements/brochure"),
            link("/placements/skill-development"),
        ],
    },
    {
        title: "Institute",
        links: [
            link("/about"),
            link("/about/why-eit"),
            link("/about/governing-body"),
            link("/about/approvals"),
            link("/about/iqac"),
            link("/about/mandatory-disclosure"),
            link("/careers"),
            link("/development-team"),
        ],
    },
    {
        title: "Student life",
        links: [
            link("/campus-life"),
            link("/clubs"),
            link("/events"),
            link("/student-work"),
            link("/achievements"),
            link("/podcasts"),
            link("/celebrities"),
            link("/alumni"),
        ],
    },
];
/** Compliance links shown in the bottom bar. */
/**
 * @type {NavLink[]}
 */
export const legalLinks = [
    link("/about/mandatory-disclosure"),
    link("/admissions/refund-policy"),
    link("/campus-life/anti-ragging"),
    link("/about/grievance-redressal"),
    link("/contact"),
    link("/development-team"),
];
/**
 * @param {number} year
 */
export const getCopyright = (year) => `© ${year} Echelon Institute of Technology, Faridabad. All rights reserved.`;
