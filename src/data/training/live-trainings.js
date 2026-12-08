// training.liveTrainings — trainings and events students can enrol in now (The Complete Student Advantage 2026–27,
// sections 16 and 17). "years": who can join ("1st year" / "2nd year onwards"). "centre": the CoE lab slug it belongs to
// (see src/data/centres/centres.js) or null. "status": Upcoming, Open, Closed, Done, a month range — or null if not stated.
// Edit the values below (JSON format). The site picks up changes automatically.
export const liveTrainings = [
  {
    "id": "upcoming-ibm-artificial-intelligence",
    "title": "Artificial Intelligence",
    "company": "IBM",
    "eligibility": "BCA, B.Tech",
    "years": ["1st year", "2nd year onwards"],
    "registration": null,
    "duration": null,
    "mode": null,
    "status": "Upcoming",
    "spoc": null,
    "centre": "ibm"
  },
  {
    "id": "upcoming-aws-data-visualization",
    "title": "Data Visualization",
    "company": "AWS",
    "eligibility": "BBA, MBA",
    "years": ["1st year", "2nd year onwards"],
    "registration": null,
    "duration": null,
    "mode": null,
    "status": "Upcoming",
    "spoc": null,
    "centre": "aws"
  },
  {
    "id": "upcoming-microsoft-az-900",
    "title": "Microsoft Azure Fundamentals (AZ-900)",
    "company": "Microsoft",
    "eligibility": "All Branches",
    "years": ["1st year", "2nd year onwards"],
    "registration": null,
    "duration": null,
    "mode": null,
    "status": "Upcoming",
    "spoc": null,
    "centre": "microsoft"
  },
  {
    "id": "upcoming-salesforce",
    "title": "Salesforce Training",
    "company": "Salesforce",
    "eligibility": "All Branches",
    "years": ["1st year", "2nd year onwards"],
    "registration": null,
    "duration": null,
    "mode": null,
    "status": "Upcoming",
    "spoc": null,
    "centre": "salesforce"
  },
  {
    "id": "upcoming-aws-cloud",
    "title": "AWS Cloud Training",
    "company": "AWS",
    "eligibility": "All Branches",
    "years": ["1st year", "2nd year onwards"],
    "registration": null,
    "duration": null,
    "mode": null,
    "status": "Upcoming",
    "spoc": null,
    "centre": "aws"
  },
  {
    "id": "live-servicenow-ai-foundation-program-for-beginners",
    "title": "ServiceNow AI Foundation Program for Beginners",
    "company": "ServiceNow",
    "eligibility": "All Branches",
    "years": [
      "1st year"
    ],
    "registration": "1 May 2026",
    "duration": "Self-paced – 18 hrs",
    "mode": "Online",
    "status": "Jun–Jul",
    "spoc": null,
    "centre": null
  },
  {
    "id": "live-c-programming-training",
    "title": "C Programming Training",
    "company": "EIT (In-house)",
    "eligibility": "BBA, BCA, B.Tech (1st)",
    "years": [
      "1st year"
    ],
    "registration": null,
    "duration": "1 Month",
    "mode": "Online",
    "status": null,
    "spoc": null,
    "centre": null
  },
  {
    "id": "live-python-programming-training",
    "title": "Python Programming Training",
    "company": "EIT (In-house)",
    "eligibility": "BBA, BCA, B.Tech (1st)",
    "years": [
      "1st year"
    ],
    "registration": null,
    "duration": "1 Month",
    "mode": "Online",
    "status": null,
    "spoc": null,
    "centre": null
  },
  {
    "id": "live-machine-learning-crash-course-mlcc",
    "title": "Machine Learning Crash Course (MLCC)",
    "company": "Google",
    "eligibility": "BCA, MCA, B.Tech (1st)",
    "years": [
      "1st year"
    ],
    "registration": null,
    "duration": "Self-paced",
    "mode": "Online",
    "status": null,
    "spoc": null,
    "centre": "google"
  },
  {
    "id": "live-python-summer-training-2026",
    "title": "Python Summer Training 2026",
    "company": "IBM",
    "eligibility": "All Branches",
    "years": [
      "1st year"
    ],
    "registration": "18 Jun 2026",
    "duration": "Ongoing",
    "mode": "Online",
    "status": null,
    "spoc": null,
    "centre": "ibm"
  },
  {
    "id": "live-oci-ai-foundations-associate",
    "title": "OCI AI Foundations Associate",
    "company": "Oracle",
    "eligibility": "BBA, BCA, B.Tech (1st)",
    "years": [
      "1st year"
    ],
    "registration": null,
    "duration": "Self-learning",
    "mode": "Online",
    "status": null,
    "spoc": null,
    "centre": "oracle"
  },
  {
    "id": "live-journey-to-salesforce",
    "title": "Journey to Salesforce",
    "company": "ICT Academy",
    "eligibility": "All Branches",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "31 Jul 2026",
    "duration": "Self-paced learning",
    "mode": "Online",
    "status": null,
    "spoc": "Ms. Sunita",
    "centre": "salesforce"
  },
  {
    "id": "live-learnathon-2026",
    "title": "Learnathon 2026",
    "company": "ICT Academy",
    "eligibility": "All Branches",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "15 Aug 2026 (2nd year onwards: 31 Jul 2026)",
    "duration": "Self-learning – 1 Month",
    "mode": "Online",
    "status": null,
    "spoc": "Ms. Sunita",
    "centre": null
  },
  {
    "id": "live-mongodb-skill-a-thon-2026",
    "title": "MongoDB Skill-a-thon 2026",
    "company": "ICT Academy",
    "eligibility": "All Branches",
    "years": [
      "2nd year onwards"
    ],
    "registration": "31 Jul 2026",
    "duration": "Self-learning – 1 Month",
    "mode": "Online",
    "status": null,
    "spoc": "Ms. Sunita",
    "centre": null
  },
  {
    "id": "live-adobe-creativity-genai",
    "title": "Adobe Creativity & GenAI",
    "company": "NASSCOM (Aniruddh Chaturvedi)",
    "eligibility": "All Branches",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "Open",
    "duration": "Self-learning",
    "mode": "Online",
    "status": "Open",
    "spoc": "Mr. Aniruddh Chaturvedi",
    "centre": "nasscom"
  },
  {
    "id": "live-adobe-creativity-genai-for-modern-professionals",
    "title": "Adobe Creativity & GenAI for Modern Professionals",
    "company": "Adobe / NASSCOM FutureSkills",
    "eligibility": "All Branches",
    "years": [
      "2nd year onwards"
    ],
    "registration": "10 Aug 2026",
    "duration": "Self-paced – 12 Modules",
    "mode": "Online",
    "status": null,
    "spoc": "Mr. Aniruddh Chaturvedi",
    "centre": "nasscom"
  },
  {
    "id": "live-experiential-learning-program-smart-bridge",
    "title": "Experiential Learning Program (Smart Bridge)",
    "company": "Smart Bridge / NASSCOM",
    "eligibility": "All Branches",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "Open",
    "duration": "Self-learning",
    "mode": "Online",
    "status": "Closed",
    "spoc": null,
    "centre": "nasscom"
  },
  {
    "id": "live-learn-computer-science-from-harvard",
    "title": "Learn Computer Science from Harvard",
    "company": "Harvard",
    "eligibility": "All Branches",
    "years": [
      "1st year"
    ],
    "registration": "Open",
    "duration": null,
    "mode": "Online",
    "status": "Open",
    "spoc": null,
    "centre": null
  },
  {
    "id": "live-cisco-certificate-in-data-analytics-with-ai",
    "title": "Cisco Certificate in Data Analytics with AI",
    "company": "Anudip Foundation",
    "eligibility": "BBA, BCA, B.Tech (4th Yr / 7th Sem)",
    "years": [
      "2nd year onwards"
    ],
    "registration": "20 Jul 2026",
    "duration": "54 Hrs",
    "mode": "Offline",
    "status": null,
    "spoc": "Ms. Sufia Parween",
    "centre": "cisco"
  },
  {
    "id": "live-intel-training-programme",
    "title": "Intel Training Programme",
    "company": "Intel",
    "eligibility": "B.Tech Final Years (All Clear Students)",
    "years": [
      "2nd year onwards"
    ],
    "registration": "Closed",
    "duration": null,
    "mode": null,
    "status": "Closed",
    "spoc": null,
    "centre": "intel"
  },
  {
    "id": "live-pte-awareness-session",
    "title": "PTE Awareness Session",
    "company": "Pearson",
    "eligibility": "B.Tech, BCA (Final Yr)",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "15 Sep 2026",
    "duration": "1 Day",
    "mode": "Offline",
    "status": "Done",
    "spoc": null,
    "centre": "pearson"
  },
  {
    "id": "live-bloomberg-data-for-a-brighter-tomorrow",
    "title": "Bloomberg — Data for a Brighter Tomorrow",
    "company": "Bloomberg",
    "eligibility": "All Branches",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "17 Sep 2026",
    "duration": "1 Day",
    "mode": "Offline",
    "status": "Done",
    "spoc": null,
    "centre": null
  },
  {
    "id": "live-microsoft-student-ambassador-2026",
    "title": "Microsoft Student Ambassador 2026",
    "company": "Microsoft",
    "eligibility": "All Branches",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "15 Sep 2026",
    "duration": "3 Months",
    "mode": "Online",
    "status": "Open",
    "spoc": null,
    "centre": "microsoft"
  },
  {
    "id": "live-business-analytics-with-excel",
    "title": "Business Analytics with Excel",
    "company": "Simplilearn",
    "eligibility": "All Branches",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "15 Sep 2026",
    "duration": "4–5 Hrs",
    "mode": "Online",
    "status": "Open",
    "spoc": null,
    "centre": null
  },
  {
    "id": "live-git-and-github",
    "title": "Git and GitHub",
    "company": "EIT (In-house)",
    "eligibility": "B.Tech (1st Yr / 1st Sem)",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "16 Sep 2026",
    "duration": "1 Day",
    "mode": "Offline",
    "status": "Done",
    "spoc": null,
    "centre": null
  },
  {
    "id": "live-google-ambassador-program",
    "title": "Google Ambassador Program",
    "company": "Google",
    "eligibility": "All Branches",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "16 Sep 2026",
    "duration": null,
    "mode": "Online",
    "status": "Closed",
    "spoc": null,
    "centre": "google"
  },
  {
    "id": "live-google-gemini-student-ambassador",
    "title": "Google Gemini Student Ambassador",
    "company": "Google",
    "eligibility": "All Branches",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "18 Sep 2026",
    "duration": null,
    "mode": "Online",
    "status": "Closed",
    "spoc": null,
    "centre": "google"
  },
  {
    "id": "live-google-x-tata-1mg-build-with-ai",
    "title": "Google x TATA 1mg — Build with AI",
    "company": "TATA 1mg Healthcare Solutions",
    "eligibility": "All Branches",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "19 Sep 2026",
    "duration": null,
    "mode": "Offline",
    "status": "Open",
    "spoc": null,
    "centre": "google"
  },
  {
    "id": "live-11-new-ide-based-courses",
    "title": "11 New IDE-based Courses",
    "company": "GeeksforGeeks",
    "eligibility": "All Branches",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "18 Sep 2026",
    "duration": null,
    "mode": "Online",
    "status": "Open",
    "spoc": null,
    "centre": null
  },
  {
    "id": "live-gfg-campus-mantri",
    "title": "GFG Campus Mantri",
    "company": "GeeksforGeeks",
    "eligibility": "All Branches",
    "years": [
      "1st year",
      "2nd year onwards"
    ],
    "registration": "19 Sep 2026",
    "duration": null,
    "mode": "Online",
    "status": "Closed",
    "spoc": null,
    "centre": null
  },
  {
    "id": "live-hubspot-inbound-marketing-certification",
    "title": "HubSpot Inbound Marketing Certification",
    "company": "EIT (In-house)",
    "eligibility": "BBA, MBA",
    "years": [
      "1st year"
    ],
    "registration": "22 Sep 2026",
    "duration": "5–6 Hrs",
    "mode": "Online",
    "status": "Open",
    "spoc": null,
    "centre": null
  }
];
