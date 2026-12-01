// CSE department — every field of the department data set (see ./_fields.js).
// null = not available yet: the page shows "Not available yet" and `npm run check:data` lists it.
// HoD photo: put the file at public/images/hod/cse.png (initials are shown until it exists).

import { NBA_PO_TITLES, HOD_PHONE, facultyList, issues } from "./_fields.js";

export const department = {
  "slug": "computer-science-engineering",
  "hod": {
    "name": "Ms. Shifali Madan",
    "designation": "Head of Department, CSE",
    "phone": HOD_PHONE,
    "email": null,
    "photo": {
      "src": "/images/hod/cse.png",
      "alt": "Ms. Shifali Madan"
    },
    "message": [
      "Success is the result of dedication, teamwork, and the pursuit of excellence. On behalf of the entire Computer Science and Engineering (CSE) department, I warmly welcome you to Echelon Institute of Technology, Faridabad. It is both an honour and a privilege to lead the CSE department into a new era of innovation, excellence, and global opportunities.",
      "Echelon Institute of Technology, established in 2007, stands as a beacon of quality education and innovation. With its Centre of Excellence for multidisciplinary research and a Centre of Entrepreneurship, the institute is dedicated to fostering an ecosystem where ideas thrive, innovation flourishes, and future leaders are nurtured.",
      "At the CSE department, our focus is on preparing students for real-world success by providing industry-oriented education, hands-on training, and opportunities to collaborate with leaders in the tech space. Through internships, industry partnerships, state-of-the-art laboratories, and innovative projects, we ensure that our students are not only job-ready but also equipped to become trailblazers in their chosen fields.",
      "To our students: dream big, embrace challenges, and never lose sight of your goals. Believe in your abilities, take bold steps, and let your ambitions pave the path to a meaningful and successful career. The journey begins here, and the possibilities are limitless."
    ]
  },
  "vision": null,
  "peo": null,
  "pos": NBA_PO_TITLES,
  "psos": null,
  "facultySession": "2026-27",
  "faculty": [
  {
    "name": "Ms. Shifali Madan",
    "designation": "Head of Department",
    "qualification": ""
  },
  {
    "name": "Dr. Amit Asthana",
    "designation": "Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Rajeev Yadav",
    "designation": "Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Rajesh Kumar Singh",
    "designation": "Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Sheetal Chaudhary",
    "designation": "Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Vikesh Kumar",
    "designation": "Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Mukesh Kumar Saini",
    "designation": "Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Pramod Singh",
    "designation": "Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Kailash Narayan",
    "designation": "Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Sunil Verma",
    "designation": "Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Anupama Jain",
    "designation": "Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Md. Faiyazur Rahman Faizi",
    "designation": "Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Shital Prasad",
    "designation": "Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Vandana Agrawal",
    "designation": "Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Mahima Magon",
    "designation": "Associate Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Mohammad Danish",
    "designation": "Associate Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Ravinder Singh Madhan",
    "designation": "Associate Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Sneha Sehrawat",
    "designation": "Associate Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Dr. Stuti Saxena",
    "designation": "Associate Professor",
    "qualification": "Ph.D"
  },
  {
    "name": "Sufia Parween",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Anita Chauhan",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Charu Rohilla",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Darshana",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Divya",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Garima Kanaujia",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Izhar Ahmad Khan",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Lavali",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Mohammad Aamir",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Mohd Bilal Khan",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Neha Gupta",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Nikul Kumar",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Preeti",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Priya Shukla",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Priyanka (Rajesh)",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Priyanka Sharma",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Rahul Sharma",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Sandeep Mittal",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Sankeeta Jha",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Satyam Mishra",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Shikha Taneja",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Sunita Kumari",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Suresh Kumari",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Varsha",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Vikalendu",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Vishakha Yadav",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Arti Kardam",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Meenu",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Moulima Das",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Radha",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Saif Abbas",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Shweta Singh",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Amita",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Pinki Devi (Rawat)",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  },
  {
    "name": "Sakshi Gandhi",
    "designation": "Assistant Professor",
    "qualification": "M.Tech"
  }
],
  "dqac": {
    "intro": "DQAC composition, 2025-26 Even Semester.",
    "members": [
      {
        "name": "Dr. Manisha Vashisht",
        "role": "Chairman"
      },
      {
        "name": "Dr. Stuti Saxena",
        "role": "Member"
      },
      {
        "name": "Ms. Ruchika Aggarwal",
        "role": "Member"
      },
      {
        "name": "Ms. Anita Chauhan",
        "role": "Member"
      },
      {
        "name": "Ms. Shefali Madan",
        "role": "Member"
      }
    ],
    "activities": []
  },
  "labs": [
    {
      "name": "Design and Algorithm Lab",
      "description": "35 systems per group",
      "equipment": []
    },
    {
      "name": "Network Lab and IT Workshop",
      "description": "35 systems per group",
      "equipment": []
    },
    {
      "name": "Programming Lab - I",
      "description": "35 systems per group",
      "equipment": []
    },
    {
      "name": "Programming Lab - II",
      "description": "35 systems per group",
      "equipment": []
    },
    {
      "name": "DBMS Lab",
      "description": "35 systems per group",
      "equipment": []
    },
    {
      "name": "Project Lab",
      "description": "50 systems",
      "equipment": []
    },
    {
      "name": "Research Lab",
      "description": "20 systems",
      "equipment": []
    }
  ],
  "magazines": issues("cse-mag", [
  "Techpulse|2024-25|https://eitfaridabad.com/pdf/cse-magazines/cse-magazines-2024-25.pdf",
  "Techpulse|2023-24|https://eitfaridabad.com/pdf/cse-magazines/cse-magazines-2023-24.pdf",
  "Techpulse|2022-23|https://eitfaridabad.com/pdf/cse-magazines/cse-magazines-2022-23.pdf",
  "Techpulse|2021-22|https://eitfaridabad.com/pdf/cse-magazines/cse-magazines-2021-22.pdf"
]),
  "newsletter": [
  ...[],
  ...issues("cse-nl", [
  "CSE Newsletter|Oct-Dec 2025|https://eitfaridabad.com/newsletter/CSE.pdf",
  "AIML, CS and DS Newsletters|2025|https://eitfaridabad.com/pdf/cse-newsletter/AIML-CS-and-DS-Newsletters.pdf",
  "Technopedia|Oct-Dec 2024|https://eitfaridabad.com/pdf/cse-newsletter/Technopedia-Oct-Dec-2024.pdf",
  "Technopedia|Jul-Sep 2024|https://eitfaridabad.com/pdf/cse-newsletter/Technopedia-Jul-Sep-2024.pdf",
  "Technopedia|Apr-Jun 2024|https://eitfaridabad.com/pdf/cse-newsletter/Technopedia-Apr-Jun-2024.pdf",
  "Technopedia|Jan-Mar 2024|https://eitfaridabad.com/pdf/cse-newsletter/Technopedia-Jan-Mar-2024.pdf",
  "Technopedia|Oct-Dec 2023|https://eitfaridabad.com/pdf/cse-newsletter/Technopedia-Oct-Dec-2023.pdf",
  "Technopedia|Apr-Jun 2023|https://eitfaridabad.com/pdf/cse-newsletter/Technopedia-Apr-Jun-2023.pdf",
  "Technopedia|Jan-Mar 2023|https://eitfaridabad.com/pdf/cse-newsletter/Technopedia-Jan-Mar-2023.pdf",
  "Technopedia|Oct-Dec 2022|https://eitfaridabad.com/pdf/cse-newsletter/Technopedia-Oct-Dec-2022.pdf",
  "Technopedia|Jul-Sep 2022|https://eitfaridabad.com/pdf/cse-newsletter/Technopedia-Jul-Sep-2022.pdf",
  "Technopedia|Apr-Jun 2022|https://eitfaridabad.com/pdf/cse-newsletter/Technopedia-Apr-Jun-2022.pdf",
  "Technopedia|Jan-Mar 2022|https://eitfaridabad.com/pdf/cse-newsletter/Technopedia-Jan-Mar-2022.pdf"
]),
],
  "teachingLearning": null,
  "innovation": {
    "intro": "Key practices in learning enhancement and innovative teaching techniques used in the CSE department.",
    "points": [
      {
        "title": "Group Assignments",
        "text": ""
      },
      {
        "title": "Technology-Assisted Learning",
        "text": ""
      },
      {
        "title": "Beyond-Curriculum Content",
        "text": ""
      },
      {
        "title": "Digital Learning Portals",
        "text": ""
      },
      {
        "title": "Smart Classroom Technology",
        "text": ""
      },
      {
        "title": "Flipped Learning",
        "text": ""
      },
      {
        "title": "Virtual Classroom Teaching",
        "text": ""
      },
      {
        "title": "Research-Based Learning",
        "text": ""
      },
      {
        "title": "Innovative Idea Pitching",
        "text": ""
      },
      {
        "title": "Case Study-Based Learning",
        "text": ""
      },
      {
        "title": "Problem-Based Learning",
        "text": ""
      },
      {
        "title": "Collaborative Learning",
        "text": ""
      },
      {
        "title": "Peer-to-Peer Learning",
        "text": ""
      },
      {
        "title": "Learning By Doing",
        "text": ""
      }
    ]
  },
  "placement": {
    "intro": "Batch-wise placement data for B.Tech CSE.",
    "stats": [],
    "table": {
      "columns": [
        "Batch",
        "Total students",
        "Placed",
        "Higher studies",
        "Entrepreneurship"
      ],
      "rows": [
        [
          "2018-2022",
          "114",
          "68",
          "2",
          "1"
        ],
        [
          "2019-2023",
          "72",
          "44",
          "2",
          "3"
        ],
        [
          "2020-2024",
          "56",
          "37",
          "0",
          "2"
        ]
      ]
    }
  }
};
