// ME department — every field of the department data set (see ./_fields.js).
// null = not available yet: the page shows "Not available yet" and `npm run check:data` lists it.
// HoD photo: put the file at public/images/hod/me.png (initials are shown until it exists).

import { NBA_PO_TITLES, HOD_PHONE, facultyList, issues } from "./_fields.js";

export const department = {
  "slug": "mechanical-engineering",
  "hod": {
    "name": "Dr. Sindhu Kumar",
    "designation": "Professor & Head, Mechanical Engineering",
    "phone": HOD_PHONE,
    "email": null,
    "photo": {
      "src": "/images/hod/me.png",
      "alt": "Dr. Sindhu Kumar"
    },
    "message": [
      "Our mission is to enhance knowledge, foster critical thinking, and champion the implementation of Project-Based Learning (PBL) to prepare students for the dynamic needs of society. We strive to make our students not only skilled and competent but also equipped to contribute meaningfully to the ever-evolving world.",
      "The Department is committed to adopting the best Teaching-Learning Practices, with a strong emphasis on effective Project-Based Learning. We take pride in our state-of-the-art laboratories, which are designed to provide hands-on learning and practical exposure. To align with industry demands, the Department offers training in advanced technologies and software through a Value Addition Programme from Semester III to Semester VI, and facilitates Industry-Sponsored Projects for final-year students."
    ]
  },
  "vision": {
    "vision": "To cultivate mechanical engineers who embody technical excellence, innovative leadership, and ethical consciousness, contributing to sustainable technological advancements while being inspired by self-reflection, societal needs, and environmental harmony.",
    "mission": [
      "To foster a culture of experiential and applied learning, enabling students to develop advanced technical skills, creativity, and problem-solving abilities in mechanical engineering.",
      "To inspire students to pursue innovative research and sustainable engineering solutions while nurturing leadership and entrepreneurial potential.",
      "To instill ethical values and a sense of responsibility, encouraging students to engage in self-reflective practices, contribute to societal well-being, and uphold the principles of environmental stewardship."
    ]
  },
  "peo": null,
  "pos": NBA_PO_TITLES,
  "psos": null,
  "facultySession": "2026-27",
  "faculty": facultyList([
  "Ashish Kumar Thakur|Professor|Ph.D",
  "Jitendra Kumar Yadav|Professor|Ph.D",
  "Sindhu Kumar|Professor & HoD|Ph.D",
  "Dhirendra Pratap Singh|Associate Professor|Ph.D",
  "Jaivir Singh|Associate Professor|Ph.D",
  "Amarendra Uttam|Assistant Professor|M.Tech",
  "Anshuman Agarwal|Assistant Professor|M.Tech",
  "Manish Kumar|Assistant Professor|M.Tech",
  "Manjeet Singh|Assistant Professor|M.Tech",
  "Mohd Irfan Khan|Assistant Professor|M.Tech",
  "Niranjan Kumar|Assistant Professor|M.Tech",
  "Prathvi Singh|Assistant Professor|M.Tech",
  "Ravinder Singh|Assistant Professor|M.Tech",
  "Rone|Assistant Professor|M.Tech",
  "Sachin|Assistant Professor|M.Tech",
  "Sunder Sharma|Assistant Professor|M.Tech",
  "Vivek Madhav Rao|Assistant Professor|M.Tech"
]),
  "dqac": null,
  "labs": [
    {
      "name": "Material Science Lab",
      "equipment": [
        "Micro-structural microscope (600×200)",
        "Polishing machine",
        "Muffle furnace",
        "Fatigue test machine",
        "Cold setting moulding",
        "Etching agents",
        "Models of crystal structure and imperfections"
      ]
    },
    {
      "name": "Strength of Materials Lab",
      "equipment": [
        "Universal testing machine",
        "Brinell, Rockwell & Vickers hardness testers",
        "Impact tests (Izod & Charpy)",
        "Torsion testing machine",
        "Worm & worm wheel",
        "Screw jack",
        "Double purchase winch crab",
        "Fatigue testing machine"
      ]
    },
    {
      "name": "Fluid Mechanics and Machines Lab",
      "equipment": [
        "Impact of jet apparatus",
        "Orifice meter & venturimeter",
        "Notch apparatus",
        "Pipe friction apparatus",
        "Minor losses apparatus",
        "Reynolds number apparatus",
        "Bernoulli's theorem apparatus",
        "Centrifugal pump",
        "Pelton wheel",
        "Francis turbine",
        "Kaplan turbine",
        "Hydraulic ram",
        "Reciprocating pump",
        "Gear pump test rig"
      ]
    },
    {
      "name": "Dynamics of Machines Lab",
      "equipment": [
        "Balancing of rotary mass",
        "Epicyclic gear train",
        "Universal governor",
        "Motorized gyroscope",
        "Whirling of shaft",
        "Flywheel",
        "Bifilar suspension",
        "Types of brakes"
      ]
    },
    {
      "name": "Production Technology & AMT Lab",
      "equipment": [
        "Milling machine",
        "Surface grinder",
        "CNC lathe trainer",
        "TIG/MIG welding set",
        "Lathe machines",
        "Shaper machine",
        "Drilling machines",
        "Electric discharge machine",
        "Arc welding"
      ]
    },
    {
      "name": "Internal Combustion Engine Lab",
      "equipment": [
        "Single-cylinder 4-stroke diesel engine test rig",
        "Morse test multi-cylinder petrol engine rig",
        "Two-stage air compressor rig",
        "Battery and magneto ignition systems",
        "Cut sections of pumps, master cylinder and rear axle",
        "Steering and differential models",
        "Centrifugal blower test rig"
      ]
    },
    {
      "name": "Heat Transfer Lab",
      "equipment": [
        "Composite wall apparatus",
        "Thermal conductivity of insulating material",
        "Stefan-Boltzmann constant apparatus",
        "Pin fin free & forced convection",
        "Heat exchanger",
        "Forced convection (cylindrical surface)",
        "Thermal conductivity of insulating powder",
        "Emissivity measurement"
      ]
    },
    {
      "name": "Refrigeration & Air Conditioning Lab",
      "equipment": [
        "Electrolux refrigerator test rig",
        "Compressor models (semi-sealed, open, hermetic, rotary, automobile A/C)",
        "Vacuum pump model",
        "Refrigeration test rig",
        "Ice plant trainer",
        "Water cooling tower"
      ]
    },
    {
      "name": "Computer Aided Design Lab",
      "equipment": [
        "Computers with design software"
      ]
    }
  ],
  "magazines": null,
  "newsletter": [
  ...[],
  ...issues("me-nl", [
  "ME Newsletter|Jul-Sep 2025|https://eitfaridabad.com/newsletter/ME.pdf",
  "ME Newsletter|Apr-Jun 2024|https://eitfaridabad.com/pdf/me-newsletter/Newsletter-ME Apr-Jun 2024.pdf",
  "ME Newsletter|Jan-Mar 2024|https://eitfaridabad.com/pdf/me-newsletter/Newsletter-ME Jan-Mar 2024.pdf",
  "ME Newsletter|Oct-Dec 2023|https://eitfaridabad.com/pdf/me-newsletter/Newsletter-ME Oct-Dec 2023.pdf",
  "ME Newsletter|Jul-Sep 2023|https://eitfaridabad.com/pdf/me-newsletter/Newsletter-ME Jul-Sep 2023.pdf",
  "ME Newsletter|Jul-Dec 2022|https://eitfaridabad.com/pdf/me-newsletter/Newsletter-ME Jul-Dec 2022.pdf"
]),
],
  "teachingLearning": null,
  "innovation": null,
  "placement": null
};
