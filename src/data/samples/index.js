/** @typedef {import("@/types/data/samples/index").ProgramSampleDetail} ProgramSampleDetail */
/** @typedef {import("@/types/data/centres/centres").Centre} Centre */
/** @typedef {import("@/types/data/placements/statistics").PlacementStatistic} PlacementStatistic */
/** @typedef {import("@/types/data/placements/recruiters").Recruiter} Recruiter */
/** @typedef {import("@/types/data/placements/successStories").SuccessStory} SuccessStory */
/** @typedef {import("@/types/data/students/projects").StudentProject} StudentProject */
/** @typedef {import("@/types/data/events/events").EitEvent} EitEvent */
/** @typedef {import("@/types/data/events/announcements").Announcement} Announcement */
/** @typedef {import("@/types/data/clubs/clubs").Club} Club */
/** @typedef {import("@/types/data/podcasts/episodes").PodcastEpisode} PodcastEpisode */
/** @typedef {import("@/types/data/podcasts/speakers").PodcastSpeaker} PodcastSpeaker */
/** @typedef {import("@/types/data/home/campusLife").CampusMoment} CampusMoment */
/** @typedef {import("@/types").CommitteeMember} CommitteeMember */
/** @typedef {import("@/types").GalleryImage} GalleryImage */
/** @typedef {import("@/types").LeadershipMessage} LeadershipMessage */
/** @typedef {import("@/types").Mou} Mou */
/** @typedef {import("@/types").Testimonial} Testimonial */
/** @typedef {import("@/types/data/site/social").SocialLink} SocialLink */
/** @typedef {import("@/types/data/celebrities/celebrities").Celebrity} Celebrity */
/** @typedef {import("@/types/data/placements/process").PlacementStep} PlacementStep */
/** @typedef {import("@/types/data/placements/policy").PolicySection} PolicySection */
/** @typedef {import("@/types/data/placements/achievements").HighestPerformer} HighestPerformer */
/** @typedef {import("@/types/data/clubs/societies").ProfessionalSociety} ProfessionalSociety */
/** @typedef {import("@/types/data/about/history").HistoryMilestone} HistoryMilestone */
/** @typedef {import("@/types/data/about/governance").GoverningBodyMember} GoverningBodyMember */
/** @typedef {import("@/types/data/about/approvals").Approval} Approval */
/** @typedef {import("@/types/data/about/committees").Committee} Committee */
/** @typedef {import("@/types/data/about/disclosure").DisclosureItem} DisclosureItem */
/** @typedef {import("@/types/data/placements/activities").PlacementActivity} PlacementActivity */
/** @typedef {import("@/types/data/programs/programs").ProgramDetail} ProgramDetail */
/** @typedef {import("@/types/data/programs/programs").ProgramSlug} ProgramSlug */
/** @typedef {import("@/types/data/departments/hod-messages").DepartmentMessage} DepartmentMessage */
/** @typedef {import("@/types/data/admissions/checklist").ChecklistItem} ChecklistItem */
/** @typedef {import("@/types/data/admissions/entranceExams").EntranceExam} EntranceExam */
/** @typedef {import("@/types/data/admissions/fees").FeeStructure} FeeStructure */
/** @typedef {import("@/types/data/admissions/policies").AdmissionPolicy} AdmissionPolicy */
/** @typedef {import("@/types/data/admissions/procedure").AdmissionStep} AdmissionStep */
/** @typedef {import("@/types/data/admissions/scholarships").Scholarship} Scholarship */
/** @typedef {import("@/types/data/academics/calendar").AcademicCalendarEntry} AcademicCalendarEntry */
/** @typedef {import("@/types/data/academics/circulars").Circular} Circular */
/** @typedef {import("@/types/data/campus/library").LibraryResource} LibraryResource */
/** @typedef {import("@/types/data/careers/openings").JobOpening} JobOpening */
/** @typedef {import("@/types/data/research/cells").ResearchCell} ResearchCell */
/** @typedef {import("@/types/data/research/fdp").FacultyDevelopmentProgram} FacultyDevelopmentProgram */
/** @typedef {import("@/types/data/research/patents").Patent} Patent */
/** @typedef {import("@/types/data/research/publications").Publication} Publication */

import { departments } from "../departments/departments.js";
const note = "Sample entry: replace it by filling the real data file.";
/**
 * @type {Centre[]}
 */
export const sampleCentres = [
    { id: "sample-centre-1", name: "Sample Centre One", summary: "Sample summary line", description: note, href: "/centres", accent: "#CFE7EC" },
    { id: "sample-centre-2", name: "Sample Centre Two", summary: "Sample summary line", description: note, href: "/centres", accent: "#D3E9DC" },
    { id: "sample-centre-3", name: "Sample Centre Three", summary: "Sample summary line", description: note, href: "/centres", accent: "#F3C4AA" },
    { id: "sample-centre-4", name: "Sample Centre Four", summary: "Sample summary line", description: note, href: "/centres", accent: "#C8A5C9" },
    { id: "sample-centre-5", name: "Sample Centre Five", summary: "Sample summary line", description: note, href: "/centres", accent: "#F5ED8F" },
];
/**
 * @type {PlacementStatistic[]}
 */
export const sampleStatistics = [
    { id: "sample-stat-1", label: "Sample statistic", value: "00" },
    { id: "sample-stat-2", label: "Sample statistic", value: "00" },
    { id: "sample-stat-3", label: "Sample statistic", value: "00" },
    { id: "sample-stat-4", label: "Sample statistic", value: "00" },
];
/**
 * @type {Recruiter[]}
 */
export const sampleRecruiters = Array.from({ length: 8 }, (_, index) => ({
    id: `sample-recruiter-${index + 1}`,
    name: `Sample Recruiter ${index + 1}`,
}));
/**
 * @type {SuccessStory[]}
 */
export const sampleStories = [
    { id: "sample-story-1", studentName: "Sample Student One", batch: "B.Tech, Sample year", company: "Sample Company", role: "Sample role", story: note },
    { id: "sample-story-2", studentName: "Sample Student Two", batch: "BCA, Sample year", company: "Sample Company", role: "Sample role", story: note },
    { id: "sample-story-3", studentName: "Sample Student Three", batch: "MBA, Sample year", company: "Sample Company", role: "Sample role", story: note },
    { id: "sample-story-4", studentName: "Sample Student Four", batch: "MCA, Sample year", company: "Sample Company", role: "Sample role", story: note },
    { id: "sample-story-5", studentName: "Sample Student Five", batch: "BBA, Sample year", company: "Sample Company", role: "Sample role", story: note },
];
/**
 * @type {StudentProject[]}
 */
export const sampleProjects = Array.from({ length: 6 }, (_, index) => ({
    id: `sample-project-${index + 1}`,
    title: `Sample Project ${index + 1}`,
    team: ["Sample Student", "Sample Student"],
    year: 2026,
    summary: note,
}));
/**
 * @type {EitEvent[]}
 */
export const sampleEvents = [
    { id: "sample-event-1", title: "Sample Event One", date: "2026-10-12", venue: "Sample venue", summary: note, status: "upcoming" },
    { id: "sample-event-2", title: "Sample Event Two", date: "2026-10-26", venue: "Sample venue", summary: note, status: "upcoming" },
    { id: "sample-event-3", title: "Sample Event Three", date: "2026-11-09", venue: "Sample venue", summary: note, status: "upcoming" },
    { id: "sample-event-4", title: "Sample Event Four", date: "2026-11-21", venue: "Sample venue", summary: note, status: "upcoming" },
];
// A mix of institute-wide and department-scoped notices, so reviewing a department page and the
// homepage/[events] feed at the same time shows all three cases: no departmentSlugs (institute-wide,
// appears everywhere), one slug (a single department's page only), and several slugs (just those
// departments' pages).
/**
 * @type {Announcement[]}
 */
export const sampleAnnouncements = [
    { id: "sample-notice-1", title: "Sample notice 1: replace with a real circular", date: "2026-09-18", href: "/academics/circulars", important: true },
    { id: "sample-notice-2", title: "Sample notice 2: replace with a real circular", date: "2026-09-16", href: "/academics/circulars" },
    {
        id: "sample-notice-3",
        title: "Sample notice 3: CSE department-only circular",
        date: "2026-09-14",
        href: "/academics/circulars",
        departmentSlugs: ["computer-science-engineering"],
    },
    {
        id: "sample-notice-4",
        title: "Sample notice 4: joint circular for CSE and ECE",
        date: "2026-09-12",
        href: "/academics/circulars",
        important: true,
        departmentSlugs: ["computer-science-engineering", "electronics-communication-engineering"],
    },
    {
        id: "sample-notice-5",
        title: "Sample notice 5: Mechanical Engineering department-only circular",
        date: "2026-09-10",
        href: "/academics/circulars",
        departmentSlugs: ["mechanical-engineering"],
    },
    { id: "sample-notice-6", title: "Sample notice 6: replace with a real circular", date: "2026-09-08", href: "/academics/circulars" },
];
/**
 * @type {Club[]}
 */
export const sampleClubs = [
    "Coding Club", "Robotics Club", "Cultural Club", "Sports Club", "Photography Club",
    "Literary Club", "Entrepreneurship Club", "Music Club", "Dance Club", "Social Service Club",
].map((name, index) => ({ id: `sample-club-${index + 1}`, name: `Sample ${name}`, summary: "Sample activity line" }));
/**
 * @type {PodcastSpeaker[]}
 */
export const sampleSpeakers = [
    { id: "sample-speaker-1", name: "Sample Speaker One", designation: "Sample designation" },
    { id: "sample-speaker-2", name: "Sample Speaker Two", designation: "Sample designation" },
    { id: "sample-speaker-3", name: "Sample Speaker Three", designation: "Sample designation" },
];
/**
 * @type {PodcastEpisode[]}
 */
export const sampleEpisodes = [
    { id: "sample-episode-1", title: "Sample Episode One", speakerIds: ["sample-speaker-1"], date: "2026-09-10", duration: "00 min", summary: note },
    { id: "sample-episode-2", title: "Sample Episode Two", speakerIds: ["sample-speaker-2"], date: "2026-08-27", duration: "00 min", summary: note },
    { id: "sample-episode-3", title: "Sample Episode Three", speakerIds: ["sample-speaker-3"], date: "2026-08-13", duration: "00 min", summary: note },
    { id: "sample-episode-4", title: "Sample Episode Four", speakerIds: ["sample-speaker-1", "sample-speaker-2"], date: "2026-07-30", duration: "00 min", summary: note },
];
/**
 * @type {CampusMoment[]}
 */
export const sampleMoments = Array.from({ length: 8 }, (_, index) => ({
    id: `sample-moment-${index + 1}`,
    title: `Sample moment ${index + 1}`,
    caption: "Sample caption",
    image: { src: `/images/campus/campus-moment-${index + 1}.webp`, alt: `Sample campus moment ${index + 1}` },
}));
/**
 * @type {Testimonial[]}
 */
export const sampleTestimonials = [
    { id: "sample-voice-1", name: "Sample Student One", designation: "B.Tech, Sample year", quote: "Sample quote. Replace it with a real student's words in src/data/students/testimonials.js." },
    { id: "sample-voice-2", name: "Sample Student Two", designation: "MBA, Sample year", quote: "Sample quote. Replace it with a real student's words in src/data/students/testimonials.js." },
    { id: "sample-voice-3", name: "Sample Student Three", designation: "BCA, Sample year", quote: "Sample quote. Replace it with a real student's words in src/data/students/testimonials.js." },
    { id: "sample-voice-4", name: "Sample Student Four", designation: "MCA, Sample year", quote: "Sample quote. Replace it with a real student's words in src/data/students/testimonials.js." },
];
/** Sample social links (href "#"): they show the icons but go nowhere. Fill data/site/social.js with real URLs. */
/**
 * @type {SocialLink[]}
 */
export const sampleSocial = [
    { platform: "facebook", href: "#" },
    { platform: "instagram", href: "#" },
    { platform: "linkedin", href: "#" },
    { platform: "youtube", href: "#" },
    { platform: "x", href: "#" },
];
/**
 * @type {Celebrity[]}
 */
export const sampleCelebrities = [
    { id: "sample-celebrity-1", name: "Sample Celebrity One", role: "Sample role, Alumnus", category: "Alumni", bio: "Sample entry: replace it by filling data/celebrities/celebrities.js." },
    { id: "sample-celebrity-2", name: "Sample Celebrity Two", role: "Sample role, Chief Guest", category: "Chief Guest", bio: "Sample entry: replace it by filling data/celebrities/celebrities.js." },
    { id: "sample-celebrity-3", name: "Sample Celebrity Three", role: "Sample role, Speaker", category: "Speaker", bio: "Sample entry: replace it by filling data/celebrities/celebrities.js." },
    { id: "sample-celebrity-4", name: "Sample Celebrity Four", role: "Sample role, Alumnus", category: "Alumni", bio: "Sample entry: replace it by filling data/celebrities/celebrities.js." },
    { id: "sample-celebrity-5", name: "Sample Celebrity Five", role: "Sample role, Chief Guest", category: "Chief Guest", bio: "Sample entry: replace it by filling data/celebrities/celebrities.js." },
    { id: "sample-celebrity-6", name: "Sample Celebrity Six", role: "Sample role, Speaker", category: "Speaker", bio: "Sample entry: replace it by filling data/celebrities/celebrities.js." },
    { id: "sample-celebrity-7", name: "Sample Celebrity Seven", role: "Sample role, Alumnus", category: "Alumni", bio: "Sample entry: replace it by filling data/celebrities/celebrities.js." },
    { id: "sample-celebrity-8", name: "Sample Celebrity Eight", role: "Sample role, Speaker", category: "Speaker", bio: "Sample entry: replace it by filling data/celebrities/celebrities.js." },
];
/**
 * @type {LeadershipMessage[]}
 */
export const sampleLeadership = [
    { id: "sample-chairman", name: "Sample Chairman Name", designation: "Chairman", message: [note] },
    { id: "sample-director", name: "Sample Director Name", designation: "Director", message: [note] },
];
/** One sample HoD message per department, so every department's overview can be reviewed with the same layout. */
/**
 * @type {DepartmentMessage[]}
 */
export const sampleDepartmentMessages = departments.map((department) => ({
    id: `sample-hod-${department.slug}`,
    departmentSlug: department.slug,
    name: "Sample HoD Name",
    designation: `Head of Department, ${department.shortName}`,
    message: [note, note],
}));
/**
 * @type {PlacementStep[]}
 */
export const samplePlacementProcess = [
    { id: "sample-step-1", title: "Sample step one", description: note },
    { id: "sample-step-2", title: "Sample step two", description: note },
    { id: "sample-step-3", title: "Sample step three", description: note },
    { id: "sample-step-4", title: "Sample step four", description: note },
];
/**
 * @type {PolicySection[]}
 */
export const samplePlacementPolicy = [
    { heading: "Sample policy heading", body: [note] },
    { heading: "Sample eligibility heading", body: [note] },
];
/**
 * @type {HighestPerformer[]}
 */
export const sampleHighestPerformers = Array.from({ length: 6 }, (_, index) => ({
    id: `sample-performer-${index + 1}`,
    name: `Sample Performer ${index + 1}`,
    company: "Sample Company",
    batch: "Sample batch",
}));
/**
 * @type {GalleryImage[]}
 */
export const samplePlacementGallery = Array.from({ length: 8 }, (_, index) => ({
    image: { src: `/images/placements/placement-gallery-${index + 1}.webp`, alt: `Sample placement gallery photo ${index + 1}` },
    caption: "Sample caption",
}));
/**
 * @type {ProfessionalSociety[]}
 */
export const sampleSocieties = [
    { id: "sample-society-1", name: "Sample Professional Society One", summary: "Sample summary line" },
    { id: "sample-society-2", name: "Sample Professional Society Two", summary: "Sample summary line" },
    { id: "sample-society-3", name: "Sample Professional Society Three", summary: "Sample summary line" },
];
/**
 * @type {HistoryMilestone[]}
 */
export const sampleHistory = [
    { id: "sample-history-2007", year: "2007", title: "Sample milestone: institute founded", description: note },
    { id: "sample-history-2012", year: "2012", title: "Sample milestone: new program launched", description: note },
    { id: "sample-history-2017", year: "2017", title: "Sample milestone: accreditation received", description: note },
    { id: "sample-history-2021", year: "2021", title: "Sample milestone: campus expansion", description: note },
    { id: "sample-history-2025", year: "2025", title: "Sample milestone: recent achievement", description: note },
];
/**
 * @type {GoverningBodyMember[]}
 */
export const sampleGoverningBody = [
    { id: "sample-gb-1", name: "Sample Member One", role: "Sample role, Chairperson" },
    { id: "sample-gb-2", name: "Sample Member Two", role: "Sample role, Member" },
    { id: "sample-gb-3", name: "Sample Member Three", role: "Sample role, Member" },
    { id: "sample-gb-4", name: "Sample Member Four", role: "Sample role, Member Secretary" },
];
/**
 * @type {Approval[]}
 */
export const sampleApprovals = [
    { id: "sample-approval-1", authority: "Sample Authority (e.g. AICTE)", title: "Sample Approval Title", academicYear: "2025-26" },
    { id: "sample-approval-2", authority: "Sample Authority (e.g. GGSIPU)", title: "Sample Affiliation Title", academicYear: "2025-26" },
];
/**
 * @type {CommitteeMember[]}
 */
const sampleMembers = [
    { name: "Sample Member One", role: "Chairperson" },
    { name: "Sample Member Two", role: "Member" },
    { name: "Sample Member Three", role: "Member" },
];
/**
 * @type {Committee[]}
 */
export const sampleCommittees = [
    { slug: "iqac", name: "Internal Quality Assurance Cell", description: note, members: sampleMembers },
    { slug: "grievance-redressal", name: "Grievance Redressal Committee", description: note, members: sampleMembers },
    { slug: "internal-committee-women-cell", name: "Internal Committee and Women Cell", description: note, members: sampleMembers },
    { slug: "sc-st-cell", name: "SC/ST Cell", description: note, members: sampleMembers },
    { slug: "nba-naac", name: "NBA and NAAC Policy Committee", description: note, members: sampleMembers },
    { slug: "anti-ragging", name: "Anti-Ragging Committee", description: note, members: sampleMembers },
];
/**
 * @type {DisclosureItem[]}
 */
export const sampleMandatoryDisclosure = [
    { id: "sample-disclosure-1", title: "Sample disclosure item one" },
    { id: "sample-disclosure-2", title: "Sample disclosure item two" },
    { id: "sample-disclosure-3", title: "Sample disclosure item three" },
];
/**
 * @type {LeadershipMessage[]}
 */
export const samplePlacementMessages = [
    { id: "sample-hod-tp", name: "Sample HoD, Career Development and Outreach Division", designation: "HoD, Career Development and Outreach Division", message: [note] },
];
/**
 * @type {Testimonial[]}
 */
export const sampleStudentsSpeak = [
    { id: "sample-student-speak-1", name: "Sample Student One", designation: "Placed, Sample Company", batch: "B.Tech, Sample year", quote: note },
    { id: "sample-student-speak-2", name: "Sample Student Two", designation: "Placed, Sample Company", batch: "MBA, Sample year", quote: note },
    { id: "sample-student-speak-3", name: "Sample Student Three", designation: "Placed, Sample Company", batch: "BCA, Sample year", quote: note },
];
/**
 * @type {Testimonial[]}
 */
export const sampleRecruitersSpeak = [
    { id: "sample-recruiter-speak-1", name: "Sample Recruiter Contact One", designation: "Sample designation", organisation: "Sample Company", quote: note },
    { id: "sample-recruiter-speak-2", name: "Sample Recruiter Contact Two", designation: "Sample designation", organisation: "Sample Company", quote: note },
    { id: "sample-recruiter-speak-3", name: "Sample Recruiter Contact Three", designation: "Sample designation", organisation: "Sample Company", quote: note },
];
/**
 * @type {Mou[]}
 */
export const samplePlacementMous = [
    { id: "sample-mou-1", organisation: "Sample Company One", purpose: note, signedOn: "2025" },
    { id: "sample-mou-2", organisation: "Sample Company Two", purpose: note, signedOn: "2025" },
    { id: "sample-mou-3", organisation: "Sample Company Three", purpose: note, signedOn: "2024" },
];
/**
 * @type {PlacementActivity[]}
 */
export const samplePlacementActivities = (
/** @type {const} */ ([
    ["industrial-visit", "Industrial Visit"],
    ["expert-lecture", "Expert Lecture"],
    ["hr-conclave", "HR Conclave"],
    ["job-fair", "Job Fair"],
    ["skill-development", "Skill Development Session"],
])).flatMap(([kind, label], groupIndex) => Array.from({ length: 2 }, (_, index) => ({
    id: `sample-${kind}-${index + 1}`,
    kind,
    title: `Sample ${label} ${index + 1}`,
    date: `2025-${String(9 - groupIndex).padStart(2, "0")}-${String(10 + index).padStart(2, "0")}`,
    description: note,
})));
/**
 * @type {Record<ProgramSlug, ProgramSampleDetail>}
 */
export const sampleProgramDetails = {
    btech: {
        duration: "Sample: 4 years (8 semesters)",
        summary: note,
        eligibility: ["Sample eligibility line one", "Sample eligibility line two"],
        specialisations: ["Sample specialisation One", "Sample specialisation Two", "Sample specialisation Three"],
        careerPaths: ["Sample career path One", "Sample career path Two"],
    },
    mtech: {
        duration: "Sample: 2 years (4 semesters)",
        summary: note,
        eligibility: ["Sample eligibility line one"],
        specialisations: ["Sample specialisation One", "Sample specialisation Two"],
        careerPaths: ["Sample career path One", "Sample career path Two"],
    },
    bca: {
        duration: "Sample: 3 years (6 semesters)",
        summary: note,
        eligibility: ["Sample eligibility line one"],
        specialisations: ["Sample specialisation One"],
        careerPaths: ["Sample career path One", "Sample career path Two"],
    },
    mca: {
        duration: "Sample: 2 years (4 semesters)",
        summary: note,
        eligibility: ["Sample eligibility line one"],
        specialisations: ["Sample specialisation One"],
        careerPaths: ["Sample career path One", "Sample career path Two"],
    },
    bba: {
        duration: "Sample: 3 years (6 semesters)",
        summary: note,
        eligibility: ["Sample eligibility line one"],
        specialisations: ["Sample specialisation One", "Sample specialisation Two"],
        careerPaths: ["Sample career path One", "Sample career path Two"],
    },
    mba: {
        duration: "Sample: 2 years (4 semesters)",
        summary: note,
        eligibility: ["Sample eligibility line one"],
        specialisations: ["Sample specialisation One", "Sample specialisation Two"],
        careerPaths: ["Sample career path One", "Sample career path Two"],
    },
};
/**
 * @type {ChecklistItem[]}
 */
export const sampleDocumentChecklist = [
    { id: "sample-doc-1", label: "Sample document: 10th & 12th mark sheets", required: true },
    { id: "sample-doc-2", label: "Sample document: transfer certificate", required: true },
    { id: "sample-doc-3", label: "Sample document: character certificate", required: true },
    { id: "sample-doc-4", label: "Sample document: entrance exam scorecard", required: true, note: "Sample note" },
    { id: "sample-doc-5", label: "Sample document: passport-size photographs", required: true },
    { id: "sample-doc-6", label: "Sample document: category certificate", required: false, note: "Sample: if applicable" },
];
/**
 * @type {EntranceExam[]}
 */
export const sampleEntranceExams = [
    { id: "ipu-cet", name: "Sample: IPU CET", description: note, href: "/admissions/ipu-cet" },
];
/**
 * @type {FeeStructure[]}
 */
export const sampleFeeStructures = [
    { id: "sample-fee-btech", programSlug: "btech", academicYear: "2025-26", lines: [{ label: "Sample tuition fee", amount: "Sample amount" }, { label: "Sample development fee", amount: "Sample amount" }] },
    { id: "sample-fee-mtech", programSlug: "mtech", academicYear: "2025-26", lines: [{ label: "Sample tuition fee", amount: "Sample amount" }] },
    { id: "sample-fee-bca", programSlug: "bca", academicYear: "2025-26", lines: [{ label: "Sample tuition fee", amount: "Sample amount" }] },
];
/**
 * @type {AdmissionPolicy[]}
 */
export const sampleAdmissionPolicies = [
    { slug: "refund-policy", title: "Refund Policy", sections: [{ heading: "Sample refund heading", body: [note] }] },
    { slug: "fee-reimbursement", title: "Fee Reimbursement", sections: [{ heading: "Sample reimbursement heading", body: [note] }] },
];
/**
 * @type {AdmissionStep[]}
 */
export const sampleAdmissionProcedure = [
    { id: "sample-admission-step-1", title: "Sample step one: apply online", description: note },
    { id: "sample-admission-step-2", title: "Sample step two: document verification", description: note },
    { id: "sample-admission-step-3", title: "Sample step three: counselling", description: note },
    { id: "sample-admission-step-4", title: "Sample step four: fee payment & confirmation", description: note },
];
/**
 * @type {Scholarship[]}
 */
export const sampleScholarships = [
    { id: "sample-scholarship-1", name: "Sample Merit Scholarship", provider: "Sample provider", eligibility: "Sample eligibility line", description: note },
    { id: "sample-scholarship-2", name: "Sample Sports Scholarship", provider: "Sample provider", eligibility: "Sample eligibility line", description: note },
    { id: "sample-scholarship-3", name: "Sample Government Scholarship", provider: "Sample provider", eligibility: "Sample eligibility line", description: note },
];
/**
 * @type {AcademicCalendarEntry[]}
 */
export const sampleAcademicCalendars = [
    { id: "sample-calendar-odd", title: "Sample: Odd Semester Calendar", term: "Sample: Odd Semester 2025-26" },
    { id: "sample-calendar-even", title: "Sample: Even Semester Calendar", term: "Sample: Even Semester 2025-26" },
];
/**
 * @type {Circular[]}
 */
export const sampleCirculars = [
    { id: "sample-circular-1", title: "Sample circular one", date: "2026-09-20" },
    { id: "sample-circular-2", title: "Sample circular two", date: "2026-09-12" },
    { id: "sample-circular-3", title: "Sample circular three", date: "2026-08-30" },
];
/**
 * @type {LibraryResource[]}
 */
export const sampleLibraryResources = [
    { id: "sample-library-1", title: "Sample: Reading Hall", description: note },
    { id: "sample-library-2", title: "Sample: Digital Library / e-resources", description: note },
    { id: "sample-library-3", title: "Sample: Book Bank Scheme", description: note },
    { id: "sample-library-4", title: "Sample: Inter-Library Loan", description: note },
];
/**
 * @type {JobOpening[]}
 */
export const sampleJobOpenings = [
    { id: "sample-opening-1", title: "Sample: Assistant Professor, CSE", departmentSlug: "computer-science-engineering", employmentType: "Full-time", postedOn: "2026-09-01", description: note },
    { id: "sample-opening-2", title: "Sample: Assistant Professor, ECE", departmentSlug: "electronics-communication-engineering", employmentType: "Full-time", postedOn: "2026-08-20", description: note },
    { id: "sample-opening-3", title: "Sample: Lab Assistant", employmentType: "Full-time", postedOn: "2026-08-10", description: note },
];
/**
 * @type {CommitteeMember[]}
 */
const sampleCellMembers = [
    { name: "Sample Member One", role: "Convener" },
    { name: "Sample Member Two", role: "Member" },
];
/**
 * @type {ResearchCell[]}
 */
export const sampleResearchCells = [
    { slug: "iic", name: "Institution's Innovation Council", about: note, members: sampleCellMembers },
    { slug: "edc", name: "Entrepreneurship Development Cell", about: note, members: sampleCellMembers },
    { slug: "ipr", name: "IPR Cell", about: note, members: sampleCellMembers },
];
/**
 * @type {CommitteeMember[]}
 */
export const sampleRdCommittee = [
    { name: "Sample Member One", role: "Chairperson" },
    { name: "Sample Member Two", role: "Member" },
    { name: "Sample Member Three", role: "Member" },
];
/**
 * @type {FacultyDevelopmentProgram[]}
 */
export const sampleFacultyDevelopmentPrograms = [
    { id: "sample-fdp-1", title: "Sample FDP: Outcome-Based Education", date: "2026-06-15", organiser: "Sample organiser", description: note },
    { id: "sample-fdp-2", title: "Sample FDP: AI in Engineering Education", date: "2026-05-20", organiser: "Sample organiser", description: note },
];
/**
 * @type {Mou[]}
 */
export const sampleResearchMous = [
    { id: "sample-research-mou-1", organisation: "Sample University One", purpose: note, signedOn: "2025" },
    { id: "sample-research-mou-2", organisation: "Sample Research Lab Two", purpose: note, signedOn: "2024" },
];
/**
 * @type {Patent[]}
 */
export const samplePatents = [
    { id: "sample-patent-1", title: "Sample Patent Title One", inventors: ["Sample Inventor One", "Sample Inventor Two"], status: "Sample: Published", year: 2025 },
    { id: "sample-patent-2", title: "Sample Patent Title Two", inventors: ["Sample Inventor Three"], status: "Sample: Filed", year: 2026 },
];
/**
 * @type {Publication[]}
 */
export const sampleJournalPapers = [
    { id: "sample-journal-1", kind: "journal", title: "Sample Journal Paper Title One", authors: ["Sample Author One", "Sample Author Two"], venue: "Sample Journal Name", year: 2025, departmentSlug: "computer-science-engineering" },
    { id: "sample-journal-2", kind: "journal", title: "Sample Journal Paper Title Two", authors: ["Sample Author Three"], venue: "Sample Journal Name", year: 2025, departmentSlug: "electronics-communication-engineering" },
    { id: "sample-journal-3", kind: "journal", title: "Sample Journal Paper Title Three", authors: ["Sample Author Four"], venue: "Sample Journal Name", year: 2024, departmentSlug: "mechanical-engineering" },
];
/**
 * @type {Publication[]}
 */
export const sampleConferencePapers = [
    { id: "sample-conference-1", kind: "conference", title: "Sample Conference Paper Title One", authors: ["Sample Author One"], venue: "Sample Conference Name", year: 2025 },
    { id: "sample-conference-2", kind: "conference", title: "Sample Conference Paper Title Two", authors: ["Sample Author Two"], venue: "Sample Conference Name", year: 2024 },
];
/**
 * @type {Publication[]}
 */
export const sampleBooksAndChapters = [
    { id: "sample-book-1", kind: "book", title: "Sample Book Title One", authors: ["Sample Author One"], venue: "Sample Publisher", year: 2025 },
    { id: "sample-book-2", kind: "book-chapter", title: "Sample Book Chapter Title Two", authors: ["Sample Author Two"], venue: "Sample Publisher", year: 2024 },
];
/**
 * @type {PolicySection[]}
 */
export const sampleAntiRaggingPolicy = [
    { heading: "Sample policy heading: what constitutes ragging", body: [note] },
    { heading: "Sample heading: reporting & helpline", body: [note] },
];
