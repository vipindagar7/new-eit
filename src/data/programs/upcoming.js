// programs.upcoming — upcoming programmes (from "Courses @ Echelon"). Shown on /programs and /admissions with an "Upcoming" badge.
// Add a course to a stream's "courses" list; "level" is "UG" or "PG".
// Edit the values below (JSON format). The site picks up changes automatically.
export const upcomingProgrammes = {
  "title": "Upcoming programmes",
  "description": "Highly specialised new courses launching at Echelon. Enquire now to be the first to know when admissions open.",
  "streams": [
    {
      "id": "engineering",
      "name": "Engineering",
      "accent": "#CFE7EC",
      "courses": [
        { "name": "Mechatronics Engineering", "level": "UG" },
        { "name": "Artificial Intelligence & Robotics", "level": "UG" },
        { "name": "B.Tech CSE (AI & Extended Reality)", "level": "UG" },
        { "name": "B.Tech ECE – VLSI", "level": "UG" },
        { "name": "B.Tech CSE & Electronics", "level": "UG" }
      ]
    },
    {
      "id": "law",
      "name": "Law",
      "accent": "#E6D9F2",
      "courses": [
        { "name": "BA LL.B.", "level": "UG" },
        { "name": "BBA LL.B.", "level": "UG" }
      ]
    },
    {
      "id": "computer-applications",
      "name": "Computer Applications",
      "accent": "#D9EBDD",
      "courses": [
        { "name": "BCA in Artificial Intelligence & Machine Learning (AI/ML)", "level": "UG" },
        { "name": "BCA in Cyber Security & Digital Forensics", "level": "UG" },
        { "name": "BCA in Data Science & Analytics", "level": "UG" }
      ]
    },
    {
      "id": "management",
      "name": "Management",
      "accent": "#F6E0C8",
      "courses": [
        { "name": "BBA in AI & Digital Marketing", "level": "UG" },
        { "name": "BBA in Entrepreneurship & Startup Management", "level": "UG" },
        { "name": "BBA in FinTech", "level": "UG" },
        { "name": "MBA (Dual Specialisation)", "level": "PG" }
      ]
    }
  ],
  "action": { "label": "Enquire about upcoming programmes", "href": "/contact" }
};
