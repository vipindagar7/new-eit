// Civil department — every field of the department data set (see ./_fields.js).
// null = not available yet: the page shows "Not available yet" and `npm run check:data` lists it.
// HoD photo: put the file at public/images/hod/civil.png (initials are shown until it exists).

import { NBA_PO_TITLES, HOD_PHONE, facultyList, issues } from "./_fields.js";

export const department = {
  "slug": "civil-engineering",
  "hod": {
    "name": "Dr. Sindhu Kumar",
    "designation": "Head of Department, Civil Engineering",
    "phone": HOD_PHONE,
    "email": null,
    "photo": {
      "src": "/images/hod/civil.png",
      "alt": "Dr. Sindhu Kumar"
    },
    "message": [
      "Our mission is to enhance knowledge, foster critical thinking, and champion the implementation of Project-Based Learning (PBL) to prepare students for the dynamic needs of society. We strive to make our students not only skilled and competent but also equipped to contribute meaningfully to the ever-evolving world."
    ]
  },
  "vision": null,
  "peo": null,
  "pos": NBA_PO_TITLES,
  "psos": null,
  "facultySession": "2026-27",
  "faculty": facultyList([
  "Bhartesh|Associate Professor|Ph.D",
  "Rambha|Associate Professor|Ph.D",
  "Dharamaraj J. Patil|Assistant Professor|M.Tech",
  "Ramu Kumar Yadav|Assistant Professor|M.Tech",
  "Rohit Shukla|Assistant Professor|M.Tech",
  "Saurav Raj|Assistant Professor|M.Tech",
  "Vivek Sharma|Assistant Professor|M.Tech",
  "Pushplata|Assistant Professor|M.Tech"
]),
  "dqac": null,
  "labs": [
    {
      "name": "Surveying Lab",
      "description": "Each group (typically three students) has its own set of instruments.",
      "equipment": [
        "Auto level",
        "Theodolite",
        "Total station",
        "Level rods",
        "Tripods",
        "Tape measures",
        "Chaining pins"
      ]
    },
    {
      "name": "Concrete Lab",
      "equipment": [
        "Sieve shaker",
        "Compression testing machine",
        "Flexure testing machine",
        "Compaction factor apparatus",
        "Heat of hydration apparatus",
        "Permeability apparatus",
        "Rebound hammer",
        "Ultrasonic pulse velocity",
        "Vee-bee consistometer",
        "Slump cone apparatus"
      ]
    },
    {
      "name": "Transportation Lab",
      "equipment": []
    },
    {
      "name": "Soil Mechanics / Geotechnical Lab",
      "equipment": []
    },
    {
      "name": "Environmental Engineering Lab",
      "equipment": [
        "Turbidity meter",
        "BOD incubators",
        "pH meters",
        "Conductivity meters"
      ]
    }
  ],
  "magazines": null,
  "newsletter": [
  ...[],
  ...issues("ce-nl", [
  "Civil Newsletter|Apr-Jun 2026|https://eitfaridabad.com/newsletter/Civil.pdf",
  "Civil Newsletter|Apr-Jun 2024|https://eitfaridabad.com/pdf/civil-newsletter/Newsletter-CE Apr-Jun 2024.pdf",
  "Civil Newsletter|Jan-Mar 2024|https://eitfaridabad.com/pdf/civil-newsletter/Newsletter-CE Jan-Mar 2024.pdf",
  "Civil Newsletter|Jul-Sep 2023|https://eitfaridabad.com/pdf/civil-newsletter/Newsletter-CE Jul-Sep 2023.pdf",
  "Civil Newsletter|Jul-Dec 2022|https://eitfaridabad.com/pdf/civil-newsletter/Newsletter-CE Jul-Dec 2022.pdf"
]),
],
  "teachingLearning": null,
  "innovation": null,
  "placement": null
};
