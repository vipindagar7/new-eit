// HAS department — every field of the department data set (see ./_fields.js).
// null = not available yet: the page shows "Not available yet" and `npm run check:data` lists it.
// HoD photo: put the file at public/images/hod/has.png (initials are shown until it exists).

import { NBA_PO_TITLES, HOD_PHONE, facultyList, issues } from "./_fields.js";

export const department = {
  "slug": "has",
  "hod": {
    "name": "Dr. Anupama Jain",
    "designation": "Professor & Head, Humanities and Applied Sciences",
    "phone": HOD_PHONE,
    "email": null,
    "photo": {
      "src": "/images/hod/has.png",
      "alt": "Dr. Anupama Jain"
    },
    "message": null
  },
  "vision": null,
  "peo": null,
  "pos": NBA_PO_TITLES,
  "psos": null,
  "facultySession": "2026-27",
  "faculty": facultyList([
  "Anupama Jain|Professor & HoD|Ph.D",
  "Md. Faiyazur Rahman Faizi|Professor|Ph.D",
  "Kailash Narayan|Professor|Ph.D",
  "Shital Prasad|Professor|Ph.D",
  "Pankaj Srivastva|Professor|Ph.D",
  "Sunil Verma|Professor|Ph.D",
  "Vandana Agrawal|Professor|Ph.D",
  "Harish Srivastava|Professor|Ph.D",
  "Poonam Rani|Associate Professor|Ph.D",
  "Arti Kadam|Assistant Professor|M.Sc",
  "Karishma Hanotiya|Assistant Professor|M.Sc",
  "Meenu|Assistant Professor|M.Sc",
  "Moulima Das|Assistant Professor|M.A",
  "Naveen Kumar|Assistant Professor|M.A",
  "Sagardeep Thakuria|Assistant Professor|M.A",
  "Saif Abbas|Assistant Professor|M.Sc",
  "Alka|Assistant Professor|M.Sc",
  "Shiva Verma|Assistant Professor|M.Sc",
  "Shweta Singh|Assistant Professor|M.Sc",
  "Vikas Kumar|Assistant Professor|M.Sc",
  "Shaswita|Assistant Professor|M.Sc",
  "Muskaan Kapur|Assistant Professor|M.A",
  "Bharti Yadav|Assistant Professor|Ph.D",
  "Radha|Assistant Professor|M.A",
  "Pushplata|Assistant Professor|M.Sc",
  "Amita|Assistant Professor|M.Sc",
  "Harsh Saxena|Assistant Professor|M.Sc",
  "Faizan Ul Haque|Assistant Professor|M.Sc",
  "Pinki Devi|Assistant Professor|M.Sc",
  "Sakshi Gandhi|Assistant Professor|Ph.D",
  "Brijesh Sahani|Assistant Professor|M.Sc, M.Tech"
]),
  "dqac": {
    "intro": "2026–27 Odd Semester DQAC of the Department of Humanities and Applied Sciences.",
    "members": [
      {
        "name": "Prof. Anupama Jain",
        "role": "Chairperson (HOD)"
      },
      {
        "name": "Prof. Sunil Verma",
        "role": "Member DQAC and Head IQAC"
      },
      {
        "name": "Prof. Shital Prasad",
        "role": "Member"
      },
      {
        "name": "Prof. Vandana Agrawal",
        "role": "Member"
      },
      {
        "name": "Prof. Arti Saxena",
        "role": "Member"
      },
      {
        "name": "Dr. Poonam Rani",
        "role": "Member"
      }
    ],
    "activities": [
      "Review of course files and lesson plans each semester",
      "Collection and analysis of student feedback",
      "Mapping of course outcomes to program outcomes",
      "Preparation of reports for accreditation visits"
    ]
  },
  "labs": [
    {
      "name": "Engineering Physics Lab",
      "description": "Electromagnetic Theory, Semiconductor, Mechanics and Optics labs; groups of 30 students.",
      "equipment": [
        "Hall Effect experiment",
        "Dielectric constant experiment",
        "PN diode kit",
        "Zener diode kit with voltage regulator",
        "Planck's constant apparatus",
        "Solar cell apparatus",
        "Newton's ring experiment",
        "Diffraction grating",
        "Michelson interferometer",
        "He-Ne laser",
        "Air track experiments",
        "Bar pendulum",
        "Spring constant experiment",
        "Maxwell's needle",
        "Torsion pendulum",
        "Sextant"
      ]
    },
    {
      "name": "Engineering Chemistry Lab",
      "description": "Capacity: 30 students.",
      "equipment": [
        "UV-Spectrophotometer",
        "Digital conductivity meters",
        "Flame photometer",
        "Redwood viscometers",
        "Pensky Marten's flash & fire point apparatus",
        "Electrical balance",
        "Distillation unit",
        "Digital pH meters",
        "Oven"
      ]
    },
    {
      "name": "Language Lab",
      "equipment": [
        "SANAKO software"
      ]
    },
    {
      "name": "Mathematics Lab",
      "description": "Up to 30 students per session.",
      "equipment": [
        "Graph plotters",
        "Curve fitting tools",
        "Probability and statistics tools"
      ]
    }
  ],
  "magazines": null,
  "newsletter": [
  ...[
  {
    "id": "has-nl-2026-q2",
    "title": "ECHAS Tech Journal",
    "issue": "April–June 2026",
    "summary": "Thanksgiving, Cisco by NIIT guest lecture, Climate Satyagraha, TECHELON 2026, Aarohan 2026, ICASTSD-2026, Drone and IBM lab inaugurations.",
    "file": "/documents/newsletters/has-echas-tech-journal-apr-jun-2026.pdf"
  }
],
  ...issues("has-nl", [
  "HAS Newsletter|Oct-Dec 2025|https://eitfaridabad.com/pdf/has-newsletter/HAS-Newletter-Oct-Dec-2025.pdf",
  "HAS Newsletter|Jul-Sep 2025|https://eitfaridabad.com/pdf/has-newsletter/Jul-Sep 2025 HAS Newsletter Final.pdf",
  "HAS Newsletter|Apr-Jun 2025|https://eitfaridabad.com/pdf/has-newsletter/Apr-Jun 2025 HAS Newsletter Final.pdf",
  "HAS Newsletter|Jan-Mar 2025|https://eitfaridabad.com/pdf/has-newsletter/Jan-Mar 2025 HAS Newsletter Final.pdf",
  "HAS Newsletter|Oct-Dec 2024|https://eitfaridabad.com/pdf/has-newsletter/Oct-Dec 2024 HAS Newsletter Final.pdf",
  "HAS Newsletter|Jul-Sep 2024|https://eitfaridabad.com/pdf/has-newsletter/Jul-Sep 2024 HAS Newsletter Final.pdf",
  "HAS Newsletter|Apr-Jun 2024|https://eitfaridabad.com/pdf/has-newsletter/Apr-Jun 2024 HAS Newsletter Final.pdf",
  "HAS Newsletter|Jan-Mar 2024|https://eitfaridabad.com/pdf/has-newsletter/Jan-Mar 2024 HAS Newsletter Final.pdf",
  "HAS Newsletter|Oct-Dec 2023|https://eitfaridabad.com/pdf/has-newsletter/Oct-Dec 2023 HAS Newsletter Final.pdf",
  "HAS Newsletter|Jul-Sep 2023|https://eitfaridabad.com/pdf/has-newsletter/Jul-Sep 2023 HAS Newsletter Final.pdf",
  "HAS Newsletter|Jan-Mar 2023|https://eitfaridabad.com/pdf/has-newsletter/Jan-Mar 2023 HAS Newsletter Final.pdf",
  "HAS Newsletter|Oct-Dec 2022|https://eitfaridabad.com/pdf/has-newsletter/Oct-Dec 2022 HAS Newsletter Final.pdf",
  "HAS Newsletter|Jul-Sep 2022|https://eitfaridabad.com/pdf/has-newsletter/Jul-Sep 2022 HAS Newsletter Final.pdf",
  "HAS Newsletter|Jan-Jun 2022|https://eitfaridabad.com/pdf/has-newsletter/Jan-Jun 2022 HAS Newsletter Final.pdf"
]),
],
  "teachingLearning": null,
  "innovation": null,
  "placement": null
};
