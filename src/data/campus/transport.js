// Transport & bus routes — /campus-life/transport.
// Source: "BUS ROUTE August 2026 (class start, revised route)". One entry per bus; fields left null are skipped on the page (and logged as missing).
// To add or change a route, edit the matching entry below (same shape).
export const transport = {
  "intro": "EIT's buses bring students and staff to campus every morning from Delhi, Faridabad, Ballabgarh and Palwal. Find your route, pick-up point and timing below.",
  "areas": ["Delhi", "Faridabad", "Ballabgarh", "Palwal"],
  "highlights": [
    { "title": "9 routes across NCR", "text": "Delhi (D-1 to D-3), Faridabad (F-1 to F-3), Palwal (P-1) and Ballabgarh (B-1, B-2)." },
    { "title": "Reach campus by 8:30 AM", "text": "Every route arrives at Echelon Institute at 8:30 AM. Be at your stop 5 minutes before the listed time." },
    { "title": "A contact for every route", "text": "Each bus has a faculty coordinator and a driver whose numbers are listed on the route card." }
  ],
  "routes": [
    {
      "id": "route-d-1",
      "number": "D-1",
      "busNumber": "HR-38, S-9819",
      "name": "Uttam Nagar Terminal to EIT",
      "area": "Delhi / Faridabad",
      "coordinator": {
        "name": "Ms. Priyanka",
        "phone": "+91-9899168009"
      },
      "driver": {
        "name": "Ramesh",
        "phone": "+91-8690923557"
      },
      "departure": "6:00 AM",
      "stops": [
        {
          "stop": "Uttam Nagar Terminal",
          "time": "6:00 AM"
        },
        {
          "stop": "Dabri Mod",
          "time": "6:03 AM"
        },
        {
          "stop": "Sagarpur",
          "time": "6:07 AM"
        },
        {
          "stop": "Jankpuri Pankha Road Red Light",
          "time": "6:10 AM"
        },
        {
          "stop": "Delhi Cantt",
          "time": "6:15 AM"
        },
        {
          "stop": "Flyover Mahipal Pur Red Light",
          "time": "6:35 AM"
        },
        {
          "stop": "Chhatarpur Andheria Mod Red Light",
          "time": "6:40 AM"
        },
        {
          "stop": "Lado Sarai",
          "time": "6:42 AM"
        },
        {
          "stop": "Saket",
          "time": "6:45 AM"
        },
        {
          "stop": "T Devli Mod",
          "time": "6:50 AM"
        },
        {
          "stop": "Tigri",
          "time": "6:55 AM"
        },
        {
          "stop": "Batra Hospital",
          "time": "7:00 AM"
        },
        {
          "stop": "Sangam Vihar",
          "time": "7:05 AM"
        },
        {
          "stop": "Tugalkabad Mod",
          "time": "7:10 AM"
        },
        {
          "stop": "Lal Kuan",
          "time": "7:15 AM"
        },
        {
          "stop": "Pahladpur Mod",
          "time": "7:20 AM"
        },
        {
          "stop": "Surajkund Gol Chakkar",
          "time": "7:25 AM"
        },
        {
          "stop": "Ankhir Gol Chakkar",
          "time": "7:45 AM"
        },
        {
          "stop": "Asian Hospital Sec-21 A",
          "time": "7:50 AM"
        },
        {
          "stop": "Badkal Red Light Chowk (Mathura Road)",
          "time": "7:52 AM"
        },
        {
          "stop": "Sec-28 Metro Station",
          "time": "7:54 AM"
        },
        {
          "stop": "Rama Sweets Sec-29",
          "time": "7:55 AM"
        },
        {
          "stop": "Amrita Hospital Gate No-1",
          "time": "8:05 AM"
        },
        {
          "stop": "Echelon Institute",
          "time": "8:30 AM"
        }
      ],
      "arrival": "8:30 AM"
    },
    {
      "id": "route-d-2",
      "number": "D-2",
      "busNumber": "HR-55, AW-6008",
      "name": "Dilshad Garden Metro Station to EIT",
      "area": "Delhi / Faridabad",
      "coordinator": {
        "name": "Dr. Irfan Ullah",
        "phone": "+91-9871094753"
      },
      "driver": {
        "name": "Mr. Denial",
        "phone": "+91-9650796799"
      },
      "departure": "6:15 AM",
      "stops": [
        {
          "stop": "Dilshad Garden Metro Station",
          "time": "6:15 AM"
        },
        {
          "stop": "Shahdra Metro Station",
          "time": "6:25 AM"
        },
        {
          "stop": "East Azad Nagar Metro Station",
          "time": "6:35 AM"
        },
        {
          "stop": "Laxmi Nagar Metro Station",
          "time": "6:45 AM"
        },
        {
          "stop": "Mother Dairy",
          "time": "6:50 AM"
        },
        {
          "stop": "Mangalam Hospital",
          "time": "6:52 AM"
        },
        {
          "stop": "Akshar Dham Mandir Main Road",
          "time": "6:55 AM"
        },
        {
          "stop": "Sarai Kale Khan Bus Stand",
          "time": "6:58 AM"
        },
        {
          "stop": "Ashram Chowk",
          "time": "7:00 AM"
        },
        {
          "stop": "Sarita Vihar",
          "time": "7:10 AM"
        },
        {
          "stop": "Village Aali Mod",
          "time": "7:15 AM"
        },
        {
          "stop": "Badarpur Border",
          "time": "7:20 AM"
        },
        {
          "stop": "Badarpur By-Pass",
          "time": "7:22 AM"
        },
        {
          "stop": "Naya Bridge",
          "time": "7:25 AM"
        },
        {
          "stop": "Palla Bridge",
          "time": "7:30 AM"
        },
        {
          "stop": "Village Atmadpur",
          "time": "7:35 AM"
        },
        {
          "stop": "Sec-29 Bridge",
          "time": "7:45 AM"
        },
        {
          "stop": "Amrita Hospital Gate No-1",
          "time": "7:55 AM"
        },
        {
          "stop": "Bhupani Public School",
          "time": "8:00 AM"
        },
        {
          "stop": "Echelon Institute",
          "time": "8:30 AM"
        }
      ],
      "arrival": "8:30 AM"
    },
    {
      "id": "route-d-3",
      "number": "D-3",
      "busNumber": "HR-69, D-4704",
      "name": "Naya Pul to EIT",
      "area": "Delhi / Faridabad",
      "coordinator": {
        "name": "Mr. Ritik Verma",
        "phone": "+91-8130427972"
      },
      "driver": {
        "name": "Mr. Ishlam",
        "phone": null
      },
      "departure": "7:12 AM",
      "stops": [
        {
          "stop": "Naya Pul",
          "time": "7:12 AM"
        },
        {
          "stop": "Badarpur Border By-Pass",
          "time": "7:15 AM"
        },
        {
          "stop": "Sec-37 Market Cut (By-Pass)",
          "time": "7:20 AM"
        },
        {
          "stop": "NHPC Chowk",
          "time": "7:25 AM"
        },
        {
          "stop": "Mewla Metro Station",
          "time": "7:30 AM"
        },
        {
          "stop": "Sec-28 Metro Station",
          "time": "7:35 AM"
        },
        {
          "stop": "Badkal Red Light Chowk",
          "time": "7:40 AM"
        },
        {
          "stop": "Sec-19-28 Red Light Chowk",
          "time": "7:45 AM"
        },
        {
          "stop": "Rama Sweets Sec-29",
          "time": "7:46 AM"
        },
        {
          "stop": "Sec-29 Bridge",
          "time": "7:47 AM"
        },
        {
          "stop": "Kheri Bridge",
          "time": "7:50 AM"
        },
        {
          "stop": "Sec-17 CNG Pump By-Pass",
          "time": "7:52 AM"
        },
        {
          "stop": "Narayana E-Techno School",
          "time": "7:57 AM"
        },
        {
          "stop": "Amolik Chowk",
          "time": "8:00 AM"
        },
        {
          "stop": "Jaat Chowk",
          "time": "8:02 AM"
        },
        {
          "stop": "Bhupani Public School",
          "time": "8:05 AM"
        },
        {
          "stop": "Echelon Institute",
          "time": "8:30 AM"
        }
      ],
      "arrival": "8:30 AM"
    },
    {
      "id": "route-f-1",
      "number": "F-1",
      "busNumber": "HR-55, AW-7773",
      "name": "Nangla Dharam Kanta Chowk to EIT",
      "area": "Faridabad",
      "coordinator": {
        "name": "Mr. Dharmender",
        "phone": "+91-9911445066"
      },
      "driver": {
        "name": "Yunus",
        "phone": "+91-9266451478"
      },
      "departure": "6:55 AM",
      "stops": [
        {
          "stop": "Nangla Dharam Kanta Chowk",
          "time": "6:55 AM"
        },
        {
          "stop": "Lal Kothi",
          "time": "7:00 AM"
        },
        {
          "stop": "Gonchi Police Chowki",
          "time": "7:05 AM"
        },
        {
          "stop": "Sohna Road T-Point (Sec-55)",
          "time": "7:06 AM"
        },
        {
          "stop": "Sec-22/23 Mod",
          "time": "7:10 AM"
        },
        {
          "stop": "Mini Sweets Sec-23",
          "time": "7:12 AM"
        },
        {
          "stop": "Saran Chowk",
          "time": "7:18 AM"
        },
        {
          "stop": "Pyali Chowk",
          "time": "7:20 AM"
        },
        {
          "stop": "Hardware Chowk",
          "time": "7:22 AM"
        },
        {
          "stop": "Bata Chowk (Mathura Road)",
          "time": "7:25 AM"
        },
        {
          "stop": "Milan Vatika Sec-11",
          "time": "7:28 AM"
        },
        {
          "stop": "Sec-12 Court",
          "time": "7:35 AM"
        },
        {
          "stop": "BPTP Bridge",
          "time": "7:45 AM"
        },
        {
          "stop": "Vipul Plaza Sec-81",
          "time": "7:47 AM"
        },
        {
          "stop": "Accord Hospital",
          "time": "7:50 AM"
        },
        {
          "stop": "Amolik Chowk",
          "time": "7:55 AM"
        },
        {
          "stop": "Jaat Chowk",
          "time": "7:58 AM"
        },
        {
          "stop": "Bhupani Public School",
          "time": "8:05 AM"
        },
        {
          "stop": "Echelon Institute",
          "time": "8:30 AM"
        }
      ],
      "arrival": "8:30 AM"
    },
    {
      "id": "route-f-2",
      "number": "F-2",
      "busNumber": "HR-55, AW-3487",
      "name": "Airforce Road to EIT",
      "area": "Faridabad",
      "coordinator": {
        "name": "Ms. Meenu",
        "phone": "+91-9718322493"
      },
      "driver": {
        "name": "Mr. Sanju",
        "phone": "+91-9999243345"
      },
      "departure": "7:00 AM",
      "stops": [
        {
          "stop": "Airforce Road",
          "time": "7:00 AM"
        },
        {
          "stop": "Dabua Fruit Market",
          "time": "7:03 AM"
        },
        {
          "stop": "Saran Chowk",
          "time": "7:04 AM"
        },
        {
          "stop": "Piyali Chowk",
          "time": "7:05 AM"
        },
        {
          "stop": "3 No. Puliya",
          "time": "7:10 AM"
        },
        {
          "stop": "Masjid Chowk",
          "time": "7:15 AM"
        },
        {
          "stop": "Mullah Hotel",
          "time": "7:20 AM"
        },
        {
          "stop": "Chimney By-Dharamshala",
          "time": "7:22 AM"
        },
        {
          "stop": "K.L Mehta College",
          "time": "7:25 AM"
        },
        {
          "stop": "B.K Chowk",
          "time": "7:30 AM"
        },
        {
          "stop": "Neelam Gol Chhakar",
          "time": "7:33 AM"
        },
        {
          "stop": "PF Office Sec-15",
          "time": "7:40 AM"
        },
        {
          "stop": "Metro Heart Hospital Sec-16",
          "time": "7:45 AM"
        },
        {
          "stop": "Sec-17 Market",
          "time": "7:48 AM"
        },
        {
          "stop": "Kheri Bridge",
          "time": "7:50 AM"
        },
        {
          "stop": "Bharat Colony",
          "time": "7:52 AM"
        },
        {
          "stop": "Chandiwala Bagh",
          "time": "7:55 AM"
        },
        {
          "stop": "RPS Savana Apartment",
          "time": "7:56 AM"
        },
        {
          "stop": "Piyush Height",
          "time": "7:58 AM"
        },
        {
          "stop": "Echelon Institute",
          "time": "8:30 AM"
        }
      ],
      "arrival": "8:30 AM"
    },
    {
      "id": "route-f-3",
      "number": "F-3",
      "busNumber": "HR-55, AW-6192",
      "name": "Sec-48 to EIT",
      "area": "Faridabad",
      "coordinator": {
        "name": "Ms. Pooja",
        "phone": "+91-9217435068"
      },
      "driver": {
        "name": "Mr. Hrveer",
        "phone": "+91-9891254905"
      },
      "departure": "7:00 AM",
      "stops": [
        {
          "stop": "Sec-48",
          "time": "7:00 AM"
        },
        {
          "stop": "Sainik Colony Gate No-1",
          "time": "7:05 AM"
        },
        {
          "stop": "Sainik Colony Market",
          "time": "7:10 AM"
        },
        {
          "stop": "Bhakari Village",
          "time": "7:15 AM"
        },
        {
          "stop": "Pali Village",
          "time": "7:20 AM"
        },
        {
          "stop": "Ganga Ram Petrol Pump",
          "time": "7:25 AM"
        },
        {
          "stop": "3 No. Puliya",
          "time": "7:27 AM"
        },
        {
          "stop": "Mullah Hotel",
          "time": "7:30 AM"
        },
        {
          "stop": "Patel Chowk",
          "time": "7:35 AM"
        },
        {
          "stop": "Sec-21 D",
          "time": "7:38 AM"
        },
        {
          "stop": "Commissioner Office Sec-21C",
          "time": "7:40 AM"
        },
        {
          "stop": "Marval Patthar Market",
          "time": "7:42 AM"
        },
        {
          "stop": "Badkal Red Light Chowk",
          "time": "7:45 AM"
        },
        {
          "stop": "Old FBD Red Light Chowk",
          "time": "7:47 AM"
        },
        {
          "stop": "QRG Hospital Sec-16",
          "time": "7:50 AM"
        },
        {
          "stop": "Goyal Nursing Home Sec-18",
          "time": "7:52 AM"
        },
        {
          "stop": "Kheri Bridge",
          "time": "7:55 AM"
        },
        {
          "stop": "Amolik Chowk",
          "time": "7:57 AM"
        },
        {
          "stop": "Jaat Chowk",
          "time": "8:00 AM"
        },
        {
          "stop": "Echelon Institute",
          "time": "8:30 AM"
        }
      ],
      "arrival": "8:30 AM"
    },
    {
      "id": "route-p-1",
      "number": "P-1",
      "busNumber": "HR-55, AW-5442",
      "name": "Agra Chowk to EIT",
      "area": "Palwal / Faridabad",
      "coordinator": {
        "name": "Ms. Rajni",
        "phone": "+91-8053904061"
      },
      "driver": {
        "name": "Singh Raj",
        "phone": "+91-9050450079"
      },
      "departure": "6:35 AM",
      "stops": [
        {
          "stop": "Agra Chowk",
          "time": "6:35 AM"
        },
        {
          "stop": "Bus Stand Palwal",
          "time": "6:40 AM"
        },
        {
          "stop": "Bhagola",
          "time": "6:50 AM"
        },
        {
          "stop": "Prithala",
          "time": "6:55 AM"
        },
        {
          "stop": "Jhadsetali",
          "time": "7:00 AM"
        },
        {
          "stop": "Jcb Chowk",
          "time": "7:05 AM"
        },
        {
          "stop": "Rajiv Colony Chowk",
          "time": "7:10 AM"
        },
        {
          "stop": "Ballabgarh Bus Stand",
          "time": "7:13 AM"
        },
        {
          "stop": "Govt Girls School Ballabgarh",
          "time": "7:15 AM"
        },
        {
          "stop": "Jaat Bhawan Sec-3",
          "time": "7:17 AM"
        },
        {
          "stop": "Hanuman Mandir Sec-8",
          "time": "7:20 AM"
        },
        {
          "stop": "Milan Sweets Sec-10",
          "time": "7:21 AM"
        },
        {
          "stop": "Sec-8/75 Bridge",
          "time": "7:30 AM"
        },
        {
          "stop": "Neemka Chowk (PETROL Pump)",
          "time": "7:35 AM"
        },
        {
          "stop": "Chandila Chowk",
          "time": "7:45 AM"
        },
        {
          "stop": "Puri Pratham Apartment",
          "time": "7:50 AM"
        },
        {
          "stop": "Jaat Chowk",
          "time": "7:52 AM"
        },
        {
          "stop": "Bhupani Public School",
          "time": "7:55 AM"
        },
        {
          "stop": "Echelon Institute",
          "time": "8:30 AM"
        }
      ],
      "arrival": "8:30 AM"
    },
    {
      "id": "route-b-1",
      "number": "B-1",
      "busNumber": "HR-55, AW-6276",
      "name": "Gupta Hotel to EIT",
      "area": "Ballabgarh / Faridabad",
      "coordinator": {
        "name": "Mr. Naresh",
        "phone": "+91-9813409611"
      },
      "driver": {
        "name": "Kapil Dev",
        "phone": "+91-9910161510"
      },
      "departure": "7:05 AM",
      "stops": [
        {
          "stop": "Gupta Hotel",
          "time": "7:05 AM"
        },
        {
          "stop": "Yadav Dairy",
          "time": "7:06 AM"
        },
        {
          "stop": "Chungi No-5",
          "time": "7:07 AM"
        },
        {
          "stop": "Sec-62/63/64/65 Chowk",
          "time": "7:10 AM"
        },
        {
          "stop": "Chandawali Bridge",
          "time": "7:15 AM"
        },
        {
          "stop": "Imt/sec-02 Chowk",
          "time": "7:20 AM"
        },
        {
          "stop": "Aagman Society Sec-70",
          "time": "7:22 AM"
        },
        {
          "stop": "Tigaon Bridge",
          "time": "7:25 AM"
        },
        {
          "stop": "Sec-08 Market",
          "time": "7:30 AM"
        },
        {
          "stop": "Women Polytechnic Sec-8",
          "time": "7:35 AM"
        },
        {
          "stop": "Govt. ESI Hospital Sec-8",
          "time": "7:40 AM"
        },
        {
          "stop": "BPTP Bridge",
          "time": "7:45 AM"
        },
        {
          "stop": "Omexe Height Sec-86",
          "time": "7:47 AM"
        },
        {
          "stop": "Amolik Chowk",
          "time": "7:50 AM"
        },
        {
          "stop": "Jaat Chowk (KHERI)",
          "time": "7:52 AM"
        },
        {
          "stop": "Piyush Height",
          "time": "7:55 AM"
        },
        {
          "stop": "Echelon Institute",
          "time": "8:30 AM"
        }
      ],
      "arrival": "8:30 AM"
    },
    {
      "id": "route-b-2",
      "number": "B-2",
      "busNumber": "HR-55, AW-5002",
      "name": "Bus Stand Ballabgarh to EIT",
      "area": "Ballabgarh / Faridabad",
      "coordinator": {
        "name": "Ms. Pinky Sharma",
        "phone": "+91-9354106244"
      },
      "driver": {
        "name": "Mr. Raju",
        "phone": null
      },
      "departure": "7:00 AM",
      "stops": [
        {
          "stop": "Bus Stand Ballabgarh",
          "time": "7:00 AM"
        },
        {
          "stop": "Govt Girls School",
          "time": "7:05 AM"
        },
        {
          "stop": "Sec-3 Petrol Pump",
          "time": "7:10 AM"
        },
        {
          "stop": "Nahar Singh Place",
          "time": "7:12 AM"
        },
        {
          "stop": "Sec-3 Naya Bridge",
          "time": "7:15 AM"
        },
        {
          "stop": "Sec-08 Hanuman Mandir",
          "time": "7:20 AM"
        },
        {
          "stop": "Sec-10 Milan Sweets",
          "time": "7:22 AM"
        },
        {
          "stop": "Women Polytechnic Sec-8",
          "time": "7:25 AM"
        },
        {
          "stop": "Sec-08 Market",
          "time": "7:27 AM"
        },
        {
          "stop": "BPTP Bridge",
          "time": "7:35 AM"
        },
        {
          "stop": "Omexe Height Sec-86",
          "time": "7:40 AM"
        },
        {
          "stop": "Amolik Chowk",
          "time": "7:45 AM"
        },
        {
          "stop": "Jaat Chowk (KHERI)",
          "time": "7:50 AM"
        },
        {
          "stop": "Piyush Height",
          "time": "7:55 AM"
        },
        {
          "stop": "Echelon Institute",
          "time": "8:30 AM"
        }
      ],
      "arrival": "8:30 AM"
    }
  ],
  "fee": null,
  "contact": null,
  "note": "Timings are as per the revised route chart for the August 2026 session and may change. Reach your bus stop 5 minutes before the listed time."
};
