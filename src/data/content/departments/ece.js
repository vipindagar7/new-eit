// ECE department — every field of the department data set (see ./_fields.js).
// null = not available yet: the page shows "Not available yet" and `npm run check:data` lists it.
// HoD photo: put the file at public/images/hod/ece.png (initials are shown until it exists).

import { NBA_PO_TITLES, HOD_PHONE, facultyList, issues } from "./_fields.js";

export const department = {
  "slug": "electronics-communication-engineering",
  "hod": {
    "name": "Prof. (Dr.) Pramod Singh",
    "designation": "Head of Department, ECE and Dean R&D",
    "phone": HOD_PHONE,
    "email": null,
    "photo": {
      "src": "/images/hod/ece.png",
      "alt": "Prof. (Dr.) Pramod Singh"
    },
    "message": [
      "Electronics & Communication Engineering continues to be a growing industry as indicated by the current demand for Graduates. The Electronics & Communication Department was set up with the aim of nourishing the students into highly skilled engineers possessing extensive knowledge in the field of Electronics & Communication. We aid to prepare students for careers as professional engineers through an education in fundamental principles presented in the context of real application and design.",
      "A palpable excitement surrounds the Department of ECE, the enthusiasm pervades in every classroom and lab, invigorating our students and spurring our faculty on to adapt and innovate and ensure success in a growing market. In an age when electronics plays a major role in daily life and the promise of nano technology is coming to fruition, it truly is a great time to be a part of ECE. Liaison with industry, major research establishments, and learned societies ensures that courses continue to meet the emerging needs of the profession."
    ]
  },
  "vision": {
    "vision": "To be a leading center of excellence in Electronics and Communication Engineering, fostering innovation, research, and leadership through reflective and conscious learning while exploring self, society, and nature.",
    "mission": [
      "To promote inspiration, innovation, and hands-on learning in Electronics and Communication Engineering for advancing knowledge, technology, and experiential education.",
      "To develop self-motivated students with strong technical, creative, and leadership skills through continuous learning and professional skill enhancement.",
      "To nurture responsible engineers committed to integrity, lifelong learning, reflective practice, and contributing to society through shared human values."
    ]
  },
  "peo": [
    "Graduates will be able to apply foundational knowledge in electronics, communication systems, signal processing, and embedded technologies to design, analyze, and develop reliable engineering solutions.",
    "Graduates will be able to design and integrate electronic, communication, computing, and control systems using modern tools and technologies to develop innovative solutions for industrial and societal applications.",
    "Graduates will demonstrate professional ethics, effective communication, teamwork, and leadership, pursue higher education or entrepreneurial ventures, and engage in lifelong learning to adapt to emerging technologies."
  ],
  "pos": NBA_PO_TITLES,
  "psos": [
    "Graduates will be able to analyze, design, and evaluate communication and signal processing systems using appropriate modern tools for real-world engineering applications.",
    "Graduates will be able to design, implement, and integrate embedded, control, and sensor-based systems to address industrial and societal needs."
  ],
  "facultySession": "2026-27",
  "faculty": facultyList([
  "Arvind Kumar Pandey|Professor & Director|Ph.D",
  "Pramod Singh|Professor & HoD|Ph.D",
  "Rajiv Kumar Anand|Professor|Ph.D",
  "Ravinder Kumar|Professor|Ph.D",
  "Mukesh Kumar Saini|Professor|Ph.D",
  "Isha Gautam|Assistant Professor|M.Tech",
  "Jitendra Ahirwar|Assistant Professor|M.Tech",
  "Kundan Agrawal|Assistant Professor|M.Tech",
  "Mahaveer Prashad Sharma|Assistant Professor|M.Tech",
  "Mittar Pal|Assistant Professor|M.Tech",
  "Neeraj Joshi|Assistant Professor|M.Tech",
  "Pankaj Kumar Singh|Assistant Professor|M.Tech",
  "Pooja Sharma|Assistant Professor|M.Tech",
  "Rohan Rakheja|Assistant Professor|M.Tech",
  "Shashee Lata Rajput|Assistant Professor|M.Tech",
  "Bikrant Kumar|Assistant Professor|M.Tech",
  "Vikalendu|Assistant Professor|M.Tech",
  "Vishakha Yadav|Assistant Professor|M.Tech"
]),
  "dqac": {
    "intro": "The Department Quality Assurance Cell (DQAC) of Electronics and Communication Engineering monitors teaching quality, course delivery and student outcomes, and prepares the documentation for accreditation.",
    "members": [
      {
        "name": "Dr. Pramod Singh",
        "role": "Member"
      },
      {
        "name": "Mr. Neeraj Joshi",
        "role": "Member"
      },
      {
        "name": "Ms. Isha Gautam",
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
      "name": "First year (Semesters 1–2)",
      "equipment": [
        "Basic Electrical Engineering Lab",
        "Workshop-I"
      ]
    },
    {
      "name": "Semester 3",
      "equipment": [
        "Electronic Devices Lab",
        "Digital System Design Lab",
        "Network Theory Lab",
        "Electronics Project Workshop-I"
      ]
    },
    {
      "name": "Semester 4",
      "equipment": [
        "Analog and Digital Communication Lab",
        "Analog Circuits Lab",
        "Microprocessors & Microcontrollers Lab",
        "Electronics Project Workshop-II"
      ]
    },
    {
      "name": "Semester 5",
      "equipment": [
        "Digital Signal Processing Lab",
        "Electromagnetic Waves Lab",
        "Electronics Project Workshop-III"
      ]
    },
    {
      "name": "Semester 6",
      "equipment": [
        "Computer Networks Lab",
        "Electronics Measurement Lab",
        "Digital Image Processing Lab",
        "Electronics Project Workshop-IV"
      ]
    },
    {
      "name": "Final year",
      "equipment": [
        "Major Project",
        "Electronics Workshop-V"
      ]
    },
    {
      "name": "Licensed software",
      "equipment": [
        "Xilinx",
        "MATLAB"
      ]
    }
  ],
  "magazines": null,
  "newsletter": [
  ...[
  {
    "id": "ece-nl-2025-1",
    "title": "ECE Department Newsletter",
    "issue": "July–December 2025 (Issue 1)",
    "summary": "FDP on AI, Independence Day, BRIDGE '25 award, Coden'Circuitz, UDGHOSH gold, Zinnovation 3.0, EPL and the drone workshop.",
    "file": "/documents/newsletters/ece-newsletter-jul-dec-2025.pdf"
  },
  {
    "id": "ece-nl-2026-2",
    "title": "ECE Department Newsletter",
    "issue": "January–June 2026 (Issue 2)",
    "summary": "ATAL FDP, 3D printing workshop, HackIndia 2026, ICASTSD-2026, Technico placement drive and CircuitCrate.",
    "file": "/documents/newsletters/ece-newsletter-jan-jun-2026.pdf"
  }
],
  ...issues("ece-nl", [
  "ECE Newsletter|2026|https://eitfaridabad.com/newsletter/ECE.pdf",
  "Elecomm|Jan-Mar 2025|https://eitfaridabad.com/pdf/ece-newsletter/Elecomm-Jan-Mar-2025.pdf",
  "Elecomm|Jul-Oct 2024|https://eitfaridabad.com/pdf/ece-newsletter/Elecomm-Jul-Oct-2024.pdf",
  "Elecomm|Apr-Jul 2024|https://eitfaridabad.com/pdf/ece-newsletter/Elecomm-Apr-Jul-2024.pdf",
  "Elecomm|Jan-Mar 2024|https://eitfaridabad.com/pdf/ece-newsletter/Elecomm-Jan-Mar-2024.pdf",
  "Elecomm|Oct-Dec 2023|https://eitfaridabad.com/pdf/ece-newsletter/Elecomm-Oct-Dec-2023.pdf",
  "Elecomm|Jul-Sep 2023|https://eitfaridabad.com/pdf/ece-newsletter/Elecomm-Jul-Sep-2023.pdf",
  "Elecomm|Jan-Mar 2023|https://eitfaridabad.com/pdf/ece-newsletter/Elecomm-Jan-Mar-2023.pdf",
  "Elecomm|Oct-Dec 2022|https://eitfaridabad.com/pdf/ece-newsletter/Elecomm-Oct-Dec-2022.pdf",
  "Elecomm|Jul-Sep 2022|https://eitfaridabad.com/pdf/ece-newsletter/Elecomm-Jul-Sep-2022.pdf",
  "Elecomm|Jan-Jun 2022|https://eitfaridabad.com/pdf/ece-newsletter/Elecomm-Jan-Jun-2022.pdf"
]),
],
  "teachingLearning": null,
  "innovation": null,
  "placement": null
};
