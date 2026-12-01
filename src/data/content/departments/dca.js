// DCA department — every field of the department data set (see ./_fields.js).
// null = not available yet: the page shows "Not available yet" and `npm run check:data` lists it.
// HoD photo: put the file at public/images/hod/dca.png (initials are shown until it exists).

import { NBA_PO_TITLES, HOD_PHONE, facultyList, issues } from "./_fields.js";

export const department = {
  "slug": "dca",
  "hod": {
    "name": "Ms. Shallu Hassija",
    "designation": "Head of Department, DCA",
    "phone": HOD_PHONE,
    "email": null,
    "photo": {
      "src": "/images/hod/dca.png",
      "alt": "Ms. Shallu Hassija"
    },
    "message": [
      "The Department of Computer Applications of the Echelon Institute of Technology offers BCA and MCA courses. We endeavour to impart the curriculum for each of the courses to nurture our students into market-ready trained manpower through a well designed curriculum inculcated with the right blend of Seminars, Technical quizzes, Project displays, Paper presentations, Industrial Visits etc.",
      "The students can pursue their industrial or research career in fields like Information Technology, Project management, Information systems, ERP, System & Application Programming, Web Development, Cyber Security, System Analysis & Design, E-Business, Data Science and Machine Learning."
    ]
  },
  "vision": {
    "vision": "To develop innovative technical leaders at the forefront of technological advancements. Committed to lifelong learning and self-reflection, the department fosters creativity, growth, and transformative solutions to shape the future of technology and its societal impact.",
    "mission": [
      "To cultivate a culture of innovation, exploration, and experiential learning in computer applications, fostering the growth of knowledge, skills, and wisdom.",
      "To inspire students to continuously enhance their computational, creative, and leadership abilities, driving them toward excellence and innovation.",
      "To nurture self-reflective professionals who uphold personal and societal integrity, engage in meaningful inquiry, and contribute to shared human values through technology and collaboration."
    ]
  },
  "peo": null,
  "pos": null,
  "psos": null,
  "facultySession": "2026-27",
  "faculty": facultyList([
  "Jitender Singh Brar|Professor",
  "Lalit Kumar Khatri|Professor",
  "Sunil Khullar|Professor",
  "Vishal Soni|Professor",
  "Harish Srivastava|Professor",
  "Geetu Soni|Associate Professor",
  "Gurdeep Singh|Associate Professor",
  "Parvej Aalam|Associate Professor",
  "Prerna Nagpal|Associate Professor",
  "Rajpreet Singh|Associate Professor",
  "Poonam Rani|Associate Professor",
  "Shallu Hassija|Assistant Professor & HoD",
  "Aarti Sharma|Assistant Professor",
  "Abhilasha Vimal Singh|Assistant Professor",
  "Akash Vashisth|Assistant Professor",
  "Anirudh Chaturvedi|Assistant Professor",
  "Ashish|Assistant Professor",
  "Jawed|Assistant Professor",
  "Kavita (BCA)|Assistant Professor",
  "Madhu Rani|Assistant Professor",
  "Mahender Singh|Assistant Professor",
  "Manju|Assistant Professor",
  "Parvesh|Assistant Professor",
  "Pooja (Rawat)|Assistant Professor",
  "Rajeev Sharma|Assistant Professor",
  "Ranjeet Kumar Roy|Assistant Professor",
  "Raza Mehdi|Assistant Professor",
  "Ritik Verma|Assistant Professor",
  "Saransh Prakash|Assistant Professor",
  "Shabih Zehra|Assistant Professor",
  "Shahina Nasreen|Assistant Professor",
  "Sunita|Assistant Professor",
  "Surendra Kumar Goyal|Assistant Professor",
  "Suruchi Aggarwal|Assistant Professor",
  "Yashi Sharma|Assistant Professor"
]),
  "dqac": null,
  "labs": [
    {
      "name": "BCA – Semester 1",
      "equipment": [
        "C Programming Lab",
        "Digital Electronics Lab",
        "Workshop I (Hardware)"
      ]
    },
    {
      "name": "BCA – Semester 2",
      "equipment": [
        "OS Lab",
        "Digital Electronics Lab II",
        "Workshop II (Networking)"
      ]
    },
    {
      "name": "BCA – Semester 3",
      "equipment": [
        "Data Structures Lab",
        "Object-oriented Programming Using C++ Lab",
        "Internet and Web Technology Lab"
      ]
    },
    {
      "name": "BCA – Semester 5",
      "equipment": [
        "Java Lab",
        "VB.NET",
        "Big Data I",
        "Machine Learning I"
      ]
    },
    {
      "name": "BCA – Semester 6",
      "equipment": [
        "Machine Learning II",
        "Big Data II"
      ]
    },
    {
      "name": "MCA – Semester 1",
      "equipment": [
        "DBMS Lab",
        "OOPS Lab",
        "Operating System Lab",
        "Data Structure Lab using C/C++"
      ]
    },
    {
      "name": "MCA – Semester 2",
      "equipment": [
        "ADA Lab",
        "AIML Lab",
        "Software Engineering Lab",
        "Java Lab"
      ]
    },
    {
      "name": "MCA – Semester 3",
      "equipment": [
        "Hadoop Lab",
        "Dot Net Programming (C# / VB.NET)",
        "Soft Computing Lab",
        "Minor Project"
      ]
    },
    {
      "name": "MCA – Semester 4",
      "equipment": [
        "Major Project"
      ]
    }
  ],
  "magazines": null,
  "newsletter": [
  ...[
  {
    "id": "dca-nl-2025-q3",
    "title": "The Digital Kaleidoscope",
    "issue": "July–September 2025",
    "summary": "FDP on AI, Cisco workshop, Dandiya Utsav 2025, placement drives and faculty achievements.",
    "file": "/documents/newsletters/dca-digital-kaleidoscope-jul-sep-2025.pdf"
  },
  {
    "id": "dca-nl-2025-q4",
    "title": "The Digital Kaleidoscope",
    "issue": "October–December 2025",
    "summary": "Ideathon, Workshop on Drone Technology, Blood Donation Camp and student achievements.",
    "file": "/documents/newsletters/dca-digital-kaleidoscope-oct-dec-2025.pdf"
  },
  {
    "id": "dca-nl-2026-q1",
    "title": "The Digital Kaleidoscope",
    "issue": "January–March 2026",
    "summary": "Alumni Homecoming, Ranbhumi 2K26, HackIndia 2026, Mega Job Fair, career workshop and Echiesta 2K26.",
    "file": "/documents/newsletters/dca-digital-kaleidoscope-jan-mar-2026.pdf"
  }
],
  ...issues("dca-nl", [
  "DCA Newsletter|Jul-Sep 2025|https://eitfaridabad.com/newsletter/DCA.pdf",
  "DCA Newsletter|Jan-Mar 2025|https://eitfaridabad.com/pdf/dca-newsletter/Newsletter Jan-Mar 2025.pdf",
  "DCA Newsletter|Oct-Dec 2024|https://eitfaridabad.com/pdf/dca-newsletter/Newsletter Oct-Dec 2024.pdf",
  "DCA Newsletter|Jul-Sep 2024|https://eitfaridabad.com/pdf/dca-newsletter/Newsletter Jul-Sep 2024.pdf",
  "DCA Newsletter|Apr-Jun 2024|https://eitfaridabad.com/pdf/dca-newsletter/Newsletter Apr-Jun 2024.pdf",
  "DCA Newsletter|Jan-Mar 2024|https://eitfaridabad.com/pdf/dca-newsletter/Newsletter Jan-Mar 2024.pdf",
  "DCA Newsletter|Oct-Dec 2023|https://eitfaridabad.com/pdf/dca-newsletter/Newsletter Oct-Dec 2023.pdf",
  "DCA Newsletter|Jul-Sep 2023|https://eitfaridabad.com/pdf/dca-newsletter/Newsletter Jul-Sep 2023.pdf",
  "DCA Newsletter|Sep-Dec 2022|https://eitfaridabad.com/pdf/dca-newsletter/Newsletter Sep-Dec 2022.pdf",
  "DCA Newsletter|May-Aug 2022|https://eitfaridabad.com/pdf/dca-newsletter/Newsletter May-Aug 2022.pdf"
]),
],
  "teachingLearning": null,
  "innovation": null,
  "placement": null
};
