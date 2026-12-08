// Echelon Scholarship Structure — shown on /admissions/scholarship.
// Each group is one table: category → rows of { criteria, scholarship } (scholarship = % of tuition fee).
export const scholarshipStructure = {
  "title": "Echelon Scholarship Structure (2026-27)",
  "intro": [
    "Echelon Institute of Technology, in alignment with the three-way partnership between institution, students, and parents, together, is committed to remember, recognize, and inspire (promote potential, performance, and possibilities) through a contributive, effective, and empowering scholarship framework.",
    "Over the years, the institute has proudly extended ₹100+ Crores in scholarships, supporting students across diverse backgrounds and varied interests, inspirations, and dreams. It is worth informing here that education at Echelon is itself subsidized to the tune of up to 50% for every student. Nonetheless, being committed to the wholesome growth and evolution of its learners, the institution provides further add-on scholarships on multiple criteria, over and above the existing academic support."
  ],
  "highlights": [
    { "value": "₹100+ Cr", "label": "scholarships extended so far" },
    { "value": "Up to 50%", "label": "education already subsidised for every student" },
    { "value": "Up to 100%", "label": "add-on scholarship on tuition fee" }
  ],
  "basis": "Scholarship on Tuition Fee",
  "groups": [
    {
      "id": "merit",
      "title": "Merit & entrance-exam scholarships",
      "categories": [
        { "category": "12th Based", "rows": [
          { "criteria": "95.01% & above", "scholarship": "50%" },
          { "criteria": "90.01% – 95%", "scholarship": "35%" },
          { "criteria": "85% – 90%", "scholarship": "25%" }
        ] },
        { "category": "JEE (Mains)", "rows": [
          { "criteria": "95.01 percentile & above", "scholarship": "50%" },
          { "criteria": "90.01 – 95 percentile", "scholarship": "35%" },
          { "criteria": "85.01 – 90 percentile", "scholarship": "25%" },
          { "criteria": "80 – 85 percentile", "scholarship": "20%" }
        ] },
        { "category": "CUET", "rows": [
          { "criteria": "95.01 percentile & above", "scholarship": "50%" },
          { "criteria": "90.01 – 95 percentile", "scholarship": "35%" },
          { "criteria": "85.01 – 90 percentile", "scholarship": "25%" },
          { "criteria": "80 – 85 percentile", "scholarship": "20%" }
        ] },
        { "category": "CAT / CMAT (Valid Score Card)", "rows": [
          { "criteria": "90.01 percentile & above", "scholarship": "50%" },
          { "criteria": "85.01 – 90 percentile", "scholarship": "35%" },
          { "criteria": "80.01 – 85 percentile", "scholarship": "25%" },
          { "criteria": "75 – 80 percentile", "scholarship": "10%" }
        ] }
      ]
    },
    {
      "id": "special",
      "title": "Special category scholarships",
      "categories": [
        { "category": "Defence", "rows": [
          { "criteria": "Child of Defence – Current service holder (proof of posting) / Ex-service (Soldier's book)", "scholarship": "15%" }
        ] },
        { "category": "Alumni", "rows": [
          { "criteria": "Alumni of EIT (Alumni status proof)", "scholarship": "10%" }
        ] },
        { "category": "Women Empowerment Scholarship", "rows": [
          { "criteria": "Applicable to eligible female candidates", "scholarship": "10%" }
        ] },
        { "category": "Siblings", "rows": [
          { "criteria": "Siblings of Echelonian (Sibling fee receipt)", "scholarship": "10%" }
        ] },
        { "category": "Domicile (Haryana)", "rows": [
          { "criteria": "Applicable to Haryana domicile students", "scholarship": "5%" }
        ] }
      ]
    },
    {
      "id": "skill",
      "title": "Skill Development Scholarship",
      "categories": [
        { "category": "Skill Development Scholarship", "rows": [
          { "criteria": "National Level (Medal)", "scholarship": "100%" },
          { "criteria": "National Level (Participation)", "scholarship": "50%" },
          { "criteria": "State Level (Medal)", "scholarship": "50%" },
          { "criteria": "State Level (Participation)", "scholarship": "25%" },
          { "criteria": "District Level (Medal)", "scholarship": "25%" },
          { "criteria": "District Level (Participation)", "scholarship": "10%" }
        ] }
      ]
    }
  ]
};
