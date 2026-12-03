/** @typedef {import("@/types").NavItem} NavItem */
/** @typedef {import("@/types").NavLink} NavLink */
/** @typedef {import("@/types").NavSection} NavSection */

import { departments } from "@/data/departments/departments";
import { getRoute } from "./routes.js";
/**
 * @param {string} href
 * @param {string=} label
 * @returns {NavLink}
 */
const link = (href, label) => {
    const route = getRoute(href);
    if (!route) {
        throw new Error(`navigation: "${href}" is not in the route registry (data/site/routes.js)`);
    }
    return { href, label: label ?? route.title };
};
/* ---------- Shared sections ---------- */
/**
 * @type {NavSection[]}
 */
const aboutSections = [
    {
        title: "Our story",
        links: [link("/about", "Timeline, Vision & Mission")],
    },
    {
        title: "Leadership",
        links: [link("/about/chairman-message"), link("/about/director-message"), link("/about/governing-body")],
    },
    {
        title: "Why EIT",
        links: [link("/about/why-eit")],
    },
    {
        title: "Recognition",
        links: [
            link("/about/approvals"),
            link("/about/iqac"),
            link("/about/nba-naac-policy"),
            link("/about/mandatory-disclosure"),
        ],
    },
    {
        title: "Committees",
        links: [
            link("/about/grievance-redressal"),
            link("/about/internal-committee-women-cell"),
            link("/about/sc-st-cell"),
        ],
    },
];
/**
 * @type {NavSection}
 */
const programsSection = {
    title: "Programs",
    links: [
        link("/programs", "All programs"),
        link("/programs/btech"),
        link("/programs/mtech"),
        link("/programs/bca"),
        link("/programs/mca"),
        link("/programs/bba"),
        link("/programs/mba"),
    ],
};
/**
 * @type {NavSection}
 */
const departmentsSection = {
    title: "Departments",
    links: departments.map((d) => link(`/departments/${d.slug}`, d.name)),
};
/**
 * @type {NavSection}
 */
const academicResources = {
    title: "Resources",
    links: [
        link("/departments", "All departments"),
        link("/academics/calendar"),
        link("/academics/circulars"),
        link("/campus-life/library"),
    ],
};
/**
 * @type {NavSection[]}
 */
const researchSections = [
    {
        title: "Innovation",
        links: [
            link("/research/r-and-d-committee"),
            link("/research/iic"),
            link("/research/edc"),
            link("/research/ipr"),
        ],
    },
    {
        title: "Publications",
        links: [
            link("/research/journal-papers"),
            link("/research/conference-papers"),
            link("/research/books"),
            link("/research/patents"),
        ],
    },
    { title: "Collaboration", links: [link("/research/mous"), link("/research/fdp")] },
];
/** Compact research column used inside the Academics dropdown. */
/**
 * @type {NavSection}
 */
const researchInAcademics = {
    title: "Research",
    links: [
        link("/research", "Research overview"),
        link("/research/journal-papers"),
        link("/research/patents"),
        link("/research/iic"),
    ],
};
/**
 * @type {NavSection[]}
 */
const admissionsSections = [
    {
        title: "How to apply",
        links: [
            link("/admissions/procedure"),
            link("/admissions/document-checklist"),
            link("/admissions/ipu-cet"),
            link("/admissions/brochure"),
        ],
    },
    {
        title: "Fees and support",
        links: [
            link("/admissions/fees-structure"),
            link("/admissions/scholarship"),
            link("/admissions/fee-reimbursement"),
            link("/admissions/refund-policy"),
        ],
    },
];
/**
 * @type {NavSection[]}
 */
const placementsSections = [
    {
        title: "Career Development & Outreach",
        links: [
            link("/placements/brochure"),
            link("/placements/process"),
            link("/placements/policy"),
            link("/placements/message-hod-tp", "Message from Head, CDOD"),
        ],
    },
    {
        title: "Recruiters and students",
        links: [
            link("/placements/recruiters"),
            link("/placements/recruiters-speak"),
            link("/placements/students-speak"),
            link("/placements/highest-performers"),
            link("/placements/mous"),
        ],
    },
    {
        title: "Training and exposure",
        links: [
            link("/placements/skill-development"),
            link("/placements/industrial-visits"),
            link("/placements/expert-lectures"),
            link("/placements/hr-conclave"),
            link("/placements/job-fair"),
            link("/placements/gallery"),
        ],
    },
];
/**
 * @type {NavSection[]}
 */
const campusSections = [
    {
        title: "Student life",
        links: [
            link("/clubs", "Student Clubs"),
            link("/student-work"),
            link("/achievements"),
            link("/podcasts"),
            link("/celebrities"),
            link("/campus-life/library"),
            link("/campus-life/anti-ragging"),
        ],
    },
    {
        title: "Alumni",
        links: [link("/alumni")],
    },
];
/**
 * @type {NavSection[]}
 */
const eventsSections = [
    {
        title: "Events",
        links: [link("/events/upcoming"), link("/events/archive"), link("/events/notices"), link("/gallery")],
    },
    {
        title: "Clubs and societies",
        links: [link("/clubs"), link("/clubs/professional-societies")],
    },
];
/**
 * @type {NavSection[]}
 */
const centresSections = [
    {
        title: "Professional Development Division",
        links: [link("/centres/pdd", "About PDD"), link("/centres/pdd/message", "Message from Head, PDD")],
    },
    {
        title: "Centres and training",
        links: [link("/centres", "Centres of Excellence"), link("/training", "Trainings, workshops and seminars")],
    },
];
/* ---------- Desktop bar ---------- */
/**
 * @type {NavItem[]}
 */
export const mainNav = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about", sections: aboutSections },
    {
        label: "Academics",
        href: "/academics",
        sections: [programsSection, departmentsSection, researchInAcademics, academicResources],
    },
    { label: "Centres", href: "/centres", sections: centresSections },
    { label: "Placements", href: "/placements", sections: placementsSections },
    { label: "Campus Life", href: "/campus-life", sections: campusSections },
    { label: "Events", href: "/events", sections: eventsSections },
];
/* ---------- Full menu (drawer) ---------- */
/**
 * @type {NavItem[]}
 */
export const menuNav = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about", sections: aboutSections },
    {
        label: "Academics",
        href: "/academics",
        sections: [programsSection, departmentsSection, academicResources],
    },
    { label: "Centres", href: "/centres", sections: centresSections },
    { label: "Admissions", href: "/admissions", sections: admissionsSections },
    { label: "Placements", href: "/placements", sections: placementsSections },
    { label: "Research", href: "/research", sections: researchSections },
    { label: "Campus Life", href: "/campus-life", sections: campusSections },
    { label: "Events", href: "/events", sections: eventsSections },
    { label: "Contact", href: "/contact" },
];
/** The call-to-action shown in the navbar and at the end of the drawer. */
/**
 * @type {NavLink}
 */
export const headerCta = link("/admissions", "Apply Now");
/** Compliance shortcuts listed at the bottom of the drawer. */
/**
 * @type {NavLink[]}
 */
export const utilityNav = [
    link("/academics/circulars"),
    link("/careers"),
    link("/about/mandatory-disclosure"),
    link("/campus-life/anti-ragging"),
];
/** Shown in the search dialog before the visitor types anything. */
/**
 * @type {NavLink[]}
 */
export const searchSuggestions = [
    link("/programs"),
    link("/admissions"),
    link("/placements"),
    link("/academics/calendar"),
    link("/academics/circulars"),
    link("/alumni"),
    link("/contact"),
];
