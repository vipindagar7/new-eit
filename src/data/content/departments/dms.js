// DMS department — every field of the department data set (see ./_fields.js).
// null = not available yet: the page shows "Not available yet" and `npm run check:data` lists it.
// HoD photo: put the file at public/images/hod/dms.png (initials are shown until it exists).

import { NBA_PO_TITLES, HOD_PHONE, facultyList, issues } from "./_fields.js";

export const department = {
  "slug": "dms",
  "hod": {
    "name": "Dr. Irfanullah Khan",
    "designation": "Professor & Head, Department of Management Studies",
    "phone": HOD_PHONE,
    "email": null,
    "photo": {
      "src": "/images/hod/dms.png",
      "alt": "Dr. Irfanullah Khan"
    },
    "message": null
  },
  "vision": null,
  "peo": null,
  "pos": [
    "BBA: Develop conceptual knowledge and understanding of management theories and practices.",
    "BBA: Apply critical thinking and analytical skills for effective business decision making.",
    "BBA: Develop communication and leadership abilities to steer through the dynamic and global business environment.",
    "BBA: Demonstrate business intelligence and foster research to find innovative solutions for diverse business situations.",
    "BBA: Imbibe responsible citizenship, promoting sustainability, and embrace diverse cultures with universal values."
  ],
  "psos": [
    "BBA: Apply reflective thinking and research skills using latest technological tools",
    "BBA: Assimilate technical functional knowledge of operations in business organization",
    "BBA: Demonstrate strategic and proactive thinking towards business decision making",
    "MBA: Ability to develop the managerial skills to work effectively in the team-based environment.",
    "MBA: Ability to apply knowledge and skills maintaining high standard of social well being and ethical values."
  ],
  "facultySession": "2026-27",
  "faculty": facultyList([
  "Abhinav Kumar Srivastava|Professor",
  "Irfanullah Khan|Professor & HoD",
  "Sima Kumari|Professor",
  "Amit Singh|Associate Professor",
  "Bajrang Lal|Associate Professor",
  "Jaswant Kumar Kaushik|Associate Professor",
  "Neha Mittal|Associate Professor",
  "Pratap Singh|Associate Professor",
  "Priyanka Sisodia|Associate Professor",
  "Tarun Khichi|Associate Professor",
  "Abhilasha Singh|Assistant Professor",
  "Ajay Pal|Assistant Professor",
  "Ajeet Yadav|Assistant Professor",
  "Bhumika Maan|Assistant Professor",
  "Khushi Singh|Assistant Professor",
  "Mamta|Assistant Professor",
  "Pinky Sharma|Assistant Professor",
  "Preeti Arora|Assistant Professor",
  "Priyanka (DMS)|Assistant Professor",
  "Raman Gupta|Assistant Professor",
  "Richa Saini|Assistant Professor",
  "Ruby Jain|Assistant Professor",
  "Ruhi Saxena|Assistant Professor",
  "Saroj|Assistant Professor",
  "Sonam|Assistant Professor",
  "Sourav|Assistant Professor",
  "Srishti|Assistant Professor",
  "Vinita Singh|Assistant Professor",
  "Kajal Kaushik|Assistant Professor cum Admission Counsellor",
  "Bhavana Mehra|Psychologist / Admission Counsellor"
]),
  "dqac": {
    "intro": "DQAC composition, 2025-26 Even Semester.",
    "members": [
      {
        "name": "Dr. Irfanullah Khan",
        "role": "Chairperson"
      },
      {
        "name": "Dr. Neha Mittal",
        "role": "Member"
      },
      {
        "name": "Ms. Rakshita Verma",
        "role": "Member"
      },
      {
        "name": "Mr. Shalabh Saxena",
        "role": "Member"
      }
    ],
    "activities": []
  },
  "labs": [
    {
      "name": "Business Simulation Lab",
      "equipment": [
        "SAP ERP",
        "BizCafe",
        "CAPSIM"
      ]
    },
    {
      "name": "Financial Analytics Lab",
      "equipment": [
        "Bloomberg Terminals",
        "Excel Solver",
        "SPSS",
        "Tableau"
      ]
    },
    {
      "name": "Marketing and Consumer Behavior Lab",
      "equipment": [
        "Eye-tracking devices",
        "Google Analytics",
        "HubSpot CRM"
      ]
    },
    {
      "name": "Data Analytics and Decision Support Lab",
      "equipment": [
        "R",
        "Python",
        "Power BI",
        "SAS"
      ]
    },
    {
      "name": "Entrepreneurship Development Lab",
      "equipment": [
        "Ideation and prototyping tools",
        "Incubation resources and mentorship"
      ]
    },
    {
      "name": "Communication and Personality Development Lab",
      "equipment": [
        "Audio-visual aids",
        "Psychometric and behavioural assessment tools",
        "Group discussion and interview simulation"
      ]
    },
    {
      "name": "Operations and Supply Chain Lab",
      "equipment": [
        "Oracle SCM",
        "SAP SCM",
        "Production planning and inventory tools"
      ]
    }
  ],
  "magazines": null,
  "newsletter": [
  ...[],
  ...issues("dms-nl", [
  "DMS Newsletter|Jul-Sep 2024|https://eitfaridabad.com/pdf/dms-newsletter/Newsletter Jul-Sep 2024.pdf",
  "DMS Newsletter|Apr-Jun 2024|https://eitfaridabad.com/pdf/dms-newsletter/Newsletter Apr-Jun 2024.pdf",
  "DMS Newsletter|Jan-Mar 2024|https://eitfaridabad.com/pdf/dms-newsletter/Newsletter Jan-Mar 2024.pdf",
  "DMS Newsletter|Oct-Dec 2023|https://eitfaridabad.com/pdf/dms-newsletter/Newsletter Oct-Dec 2023.pdf",
  "DMS Newsletter|Jul-Sep 2023|https://eitfaridabad.com/pdf/dms-newsletter/Newsletter Jul-Sep 2023.pdf",
  "DMS Newsletter|Apr-Jun 2023|https://eitfaridabad.com/pdf/dms-newsletter/Newsletter Apr-Jun 2023.pdf",
  "DMS Newsletter|Jan-Mar 2023|https://eitfaridabad.com/pdf/dms-newsletter/Newsletter Jan-Mar 2023.pdf",
  "DMS Newsletter|Oct-Dec 2022|https://eitfaridabad.com/pdf/dms-newsletter/Newsletter Oct-Dec 2022.pdf",
  "DMS Newsletter|Jul-Sep 2022|https://eitfaridabad.com/pdf/dms-newsletter/Newsletter Jul-Sep 2022.pdf",
  "DMS Newsletter|Apr-Jun 2022|https://eitfaridabad.com/pdf/dms-newsletter/Newsletter Apr-Jun 2022.pdf"
]),
],
  "teachingLearning": null,
  "innovation": null,
  "placement": null
};
