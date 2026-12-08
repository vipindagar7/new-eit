// centres.centres All 27 labs, in the brochure's order. `logo` is cut from the brochure. `comingSoon: true` = no details yet (the card says so; no page). `featured: true` = the Magnificent 07 on the home page (Apple, Google, Meta, Microsoft, AWS, Tesla, NVIDIA). `sections` are { id, title, nav, kind?, blocks?: [{p} | {ul: []} | {h} | {links: []}], groups?: [{title, items: []}] }.
// Edit the values below (JSON format). The site picks up changes automatically.
export const centres = [
  {
    "id": "lab-apple",
    "slug": "apple",
    "tagline": "Learn. Create. Innovate.",
    "domain": "software",
    "name": "Apple Centre of Excellence (iOS Development Lab)",
    "partner": "Apple",
    "summary": "At Echelon Institute of Technology, we are committed to providing students with an industry-oriented learning environment that prepares them for the technologies of tomorrow.",
    "description": "At Echelon Institute of Technology, we are committed to providing students with an industry-oriented learning environment that prepares them for the technologies of tomorrow. Our Apple Centre of Excellence (Apple Lab) is a state-of-the-art facility established to bridge the gap between classroom learning and real-world application development. Designed in collaboration with Apple's learning ecosystem, the lab provides students with hands-on experience using Apple iMac systems, Xcode, Swif, and SwiftUI-the same technologies used by professional iOS developers worldwide. Whether you are taking your first step into programming or aspiring to become an iOS Application Developer, the Apple Lab offers the perfect platform to learn, innovate, and build.",
    "href": "/centres/apple",
    "accent": "#CFE7EC",
    "image": {
      "src": "/images/centres/apple.webp",
      "alt": "Apple Centre of Excellence (iOS Development Lab)"
    },
    "featured": true,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "At Echelon Institute of Technology, we are committed to providing students with an industry-oriented learning environment that prepares them for the technologies of tomorrow. Our Apple Centre of Excellence (Apple Lab) is a state-of-the-art facility established to bridge the gap between classroom learning and real-world application development."
          },
          {
            "p": "Designed in collaboration with Apple's learning ecosystem, the lab provides students with hands-on experience using Apple iMac systems, Xcode, Swif, and SwiftUI-the same technologies used by professional iOS developers worldwide."
          },
          {
            "p": "Whether you are taking your first step into programming or aspiring to become an iOS Application Developer, the Apple Lab offers the perfect platform to learn, innovate, and build."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why Apple Lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "p": "The Apple Lab is more than just a computer laboratory-it's an innovation hub where students transform ideas into real applications. Our students learn by doing through:"
          },
          {
            "ul": [
              "Premium Apple iMac Workstations",
              "Official Apple Development Tools (Xcode & Swift)",
              "iOS Application Development",
              "Hands-on Practical Sessions",
              "Project-Based Learning",
              "Expert Faculty & Mentorship",
              "High-Speed Internet Connectivity",
              "Modern Air-Conditioned Learning Environment",
              "Collaborative Learning & Team Projects",
              "Innovation, Creativity & Problem Solving"
            ]
          },
          {
            "p": "Students work on real-world applications while gaining practical exposure to the Apple development ecosystem."
          }
        ]
      },
      {
        "id": "programme",
        "title": "Apple Training Program",
        "nav": "Training programme",
        "blocks": [
          {
            "p": "Our Apple Training Program is designed to provide students with comprehensive knowledge of iOS application development using Apple's official learning resources. The curriculum focuses on developing both technical expertise and problem-solving skills through practical implementation."
          },
          {
            "p": "Students receive structured training on:"
          },
          {
            "ul": [
              "Swift Programming Language",
              "SwiftUI Framework",
              "Xcode Development Environment",
              "iOS App Development Fundamentals",
              "UI/UX Design Principles",
              "App Architecture",
              "Debugging & Testing",
              "Data Management",
              "API Integration",
              "Project Development",
              "App Deployment Basics",
              "Industry Best Practices"
            ]
          },
          {
            "p": "The training follows a step-by-step approach that enables beginners to gradually develop into confident application developers."
          }
        ]
      },
      {
        "id": "curriculum",
        "title": "Official Apple Learning Curriculum",
        "nav": "Curriculum",
        "blocks": [
          {
            "p": "Our training is based on Apple's official \"Development in Swift Tutorials\", one of the most recognized learning pathways for beginners."
          },
          {
            "p": "**Course Includes**"
          },
          {
            "ul": [
              "Introduction to Swift Programming",
              "Variables, Functions & Control Flow",
              "Object-Oriented Programming",
              "SwiftUI Interface Development",
              "Navigation & User Experience",
              "Data Persistence",
              "Debugging Techniques",
              "Building Complete iOS Applications",
              "Capstone Projects"
            ]
          }
        ]
      },
      {
        "id": "skills",
        "title": "Skills You Will Gain",
        "nav": "Skills",
        "blocks": [
          {
            "p": "After completing the Apple Training Program, students will be able to:"
          },
          {
            "ul": [
              "Develop native iOS applications",
              "Write efficient Swift code",
              "Design responsive user interfaces using SwiftUI",
              "Work with Apple's development ecosystem",
              "Debug and optimize applications",
              "Build real-world software projects",
              "Collaborate in development teams",
              "Apply industry-standard development practices",
              "Create a professional project portfolio"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "p": "The skills acquired through the Apple Lab open doors to a wide range of career opportunities, including:"
          },
          {
            "ul": [
              "iOS Application Developer",
              "Swift Developer",
              "Mobile Application Developer",
              "UI/UX Developer",
              "Software Engineer",
              "App Development Intern",
              "Product Developer",
              "Startup Founder"
            ]
          },
          {
            "p": "Students also build a strong foundation for advanced certifications, internships, and entrepreneurship."
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Other Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "**Development in Swift Explorations**: Learn Swift basics, Xcode, app logic and problem solving.",
              "**Development in Swift Fundamentals**: Build complete iOS apps using SwiftUI and Xcode.",
              "**Development in Swift Data Collections**: Create data-driven iOS applications using advanced Swift.",
              "**Development in Swift AP CS Principles**: Programming, algorithms and computational thinking.",
              "**App Development with SwiftUI**: Modern UI development for iPhone and iPad apps.",
              "**Xcode Essentials**: Debugging, testing and project management in Xcode.",
              "**SwiftUI Essentials**: Responsive UI, navigation and state management."
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/apple.webp"
  },
  {
    "id": "lab-google",
    "slug": "google",
    "tagline": "Learn. Build. Innovate.",
    "domain": "cloud",
    "name": "Google Centre of Excellence (Google Cloud Lab)",
    "partner": "Google",
    "summary": "At Echelon Institute of Technology, we are committed to preparing students with industry-relevant skills that meet the demands of today's digital world.",
    "description": "At Echelon Institute of Technology, we are committed to preparing students with industry-relevant skills that meet the demands of today's digital world. Our Google Centre of Excellence (Google Cloud Lab) is a state-of-the-art learning facility designed to bridge the gap between academic knowledge and real-world cloud computing, artificial intelligence, cybersecurity, and software engineering. Built around Google's official learning ecosystem, the lab provides students with hands-on experience using Google Cloud Platform (GCP), Google Cloud Skills Boost, Vertex AI, BigQuery, Kubernetes, and modern cloud technologies used by leading technology companies across the globe. Whether you are beginning your journey into cloud computing or aspiring to become a Cloud Engineer, Data Analyst, AI Engineer, or DevOps Professional, the Google Centre of Excellence provides the ideal environment to learn, innovate, and build.",
    "href": "/centres/google",
    "accent": "#D9EBDD",
    "image": {
      "src": "/images/centres/google.webp",
      "alt": "Google Centre of Excellence (Google Cloud Lab)"
    },
    "featured": true,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "At Echelon Institute of Technology, we are committed to preparing students with industry-relevant skills that meet the demands of today's digital world. Our Google Centre of Excellence (Google Cloud Lab) is a state-of-the-art learning facility designed to bridge the gap between academic knowledge and real-world cloud computing, artificial intelligence, cybersecurity, and software engineering."
          },
          {
            "p": "Built around Google's official learning ecosystem, the lab provides students with hands-on experience using Google Cloud Platform (GCP), Google Cloud Skills Boost, Vertex AI, BigQuery, Kubernetes, and modern cloud technologies used by leading technology companies across the globe."
          },
          {
            "p": "Whether you are beginning your journey into cloud computing or aspiring to become a Cloud Engineer, Data Analyst, AI Engineer, or DevOps Professional, the Google Centre of Excellence provides the ideal environment to learn, innovate, and build."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why Google Cloud Lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "p": "The Google Cloud Lab is more than just a computer laboratory-it's an innovation hub where students gain practical experience by solving real-world business challenges using Google's cloud technologies."
          },
          {
            "p": "Our students learn by doing through:"
          },
          {
            "ul": [
              "High-Performance Cloud-Enabled Workstations",
              "Official Google Cloud Skills Boost Platform",
              "Hands-on Google Cloud Labs",
              "Artificial Intelligence & Machine Learning Projects",
              "Cloud Computing & Infrastructure Management",
              "Data Analytics using BigQuery",
              "Cybersecurity Fundamentals",
              "DevOps & Kubernetes",
              "Software Engineering Best Practices",
              "Project-Based Learning",
              "Expert Faculty & Industry Mentorship",
              "High-Speed Internet Connectivity",
              "Modern Air-Conditioned Learning Environment",
              "Collaborative Learning & Team Projects"
            ]
          },
          {
            "p": "Students gain practical exposure to enterprise cloud technologies while developing industry-ready skills demanded by top technology companies."
          }
        ]
      },
      {
        "id": "programme",
        "title": "Google Training Program",
        "nav": "Training programme",
        "blocks": [
          {
            "p": "Our Google Training Program is designed to provide students with comprehensive knowledge of cloud technologies using Google's official Google Cloud Skills Boost platform."
          },
          {
            "p": "The curriculum focuses on developing technical expertise through hands-on labs, guided learning paths, and real-world projects."
          },
          {
            "p": "Students receive structured training on:"
          },
          {
            "ul": [
              "Google Cloud Platform (GCP)",
              "Cloud Computing Fundamentals",
              "Compute Engine",
              "Cloud Storage",
              "Virtual Private Cloud (VPC)",
              "Identity & Access Management (IAM)",
              "BigQuery & Data Analytics",
              "Vertex AI & Generative AI",
              "Kubernetes Engine (GKE)",
              "DevOps Fundamentals",
              "Docker & Containers",
              "Cloud Security",
              "API Development & Integration",
              "Software Engineering Practices",
              "Industry Best Practices"
            ]
          },
          {
            "p": "The program follows a step-by-step learning approach that enables beginners to become confident cloud professionals."
          }
        ]
      },
      {
        "id": "curriculum",
        "title": "Official Google Learning Curriculum",
        "nav": "Curriculum",
        "blocks": [
          {
            "p": "Our training is based on Google Cloud Skills Boost, Google's official learning platform offering interactive labs, skill badges, and role-based learning paths."
          },
          {
            "p": "**Course includes**"
          },
          {
            "ul": [
              "Cloud Computing Fundamentals",
              "Google Cloud Essentials",
              "Compute Engine",
              "Cloud Storage Services",
              "Networking & VPC",
              "Identity & Access Management",
              "BigQuery for Data Analytics",
              "Artificial Intelligence & Vertex AI",
              "Machine Learning Fundamentals",
              "Docker & Kubernetes",
              "DevOps Practices",
              "Cloud Security",
              "Software Engineering Fundamentals",
              "Real-World Cloud Projects",
              "Skill Badges & Hands-on Labs",
              "Capstone Projects"
            ]
          }
        ]
      },
      {
        "id": "skills",
        "title": "Skills You Will Gain",
        "nav": "Skills",
        "blocks": [
          {
            "p": "After completing the Google Training Program, students will be able to:"
          },
          {
            "ul": [
              "Deploy applications on Google Cloud Platform",
              "Design scalable cloud architectures",
              "Manage cloud infrastructure securely",
              "Work with Kubernetes and Docker",
              "Automate deployments using DevOps practices",
              "Develop cloud-native applications",
              "Analyze data using BigQuery",
              "Build AI and Machine Learning solutions",
              "Solve real-world business problems",
              "Collaborate in professional development teams",
              "Build an industry-ready project portfolio"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "p": "The skills acquired through the Google Centre of Excellence prepare students for high-demand career roles, including:"
          },
          {
            "ul": [
              "Cloud Engineer",
              "Associate Cloud Engineer",
              "Cloud Architect",
              "DevOps Engineer",
              "Site Reliability Engineer (SRE)",
              "Data Analyst",
              "Data Engineer",
              "AI/ML Engineer",
              "Cybersecurity Analyst",
              "Software Engineer",
              "Cloud Consultant",
              "Cloud Support Engineer",
              "Application Developer",
              "Technology Consultant"
            ]
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Other Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "**Google Cloud Digital Leader**: Cloud concepts & Google Cloud services.",
              "**Associate Cloud Engineer**: Deploy and manage workloads on Google Cloud.",
              "**Professional Cloud Architect**: Design enterprise cloud solutions.",
              "**Professional Data Engineer**: Build modern data pipelines & analytics.",
              "**Professional Machine Learning Engineer**: Develop and deploy ML solutions.",
              "**Google AI Essentials**: Generative AI and responsible AI.",
              "**Google Prompting Essentials**: Prompt engineering for AI tools.",
              "**Generative AI Learning Path**: Hands-on GenAI applications.",
              "**Google Data Analytics Professional Certificate**: SQL, Sheets, Tableau and analytics.",
              "**Google Cybersecurity Professional Certificate**: SOC, security operations and networking."
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/google.webp"
  },
  {
    "id": "lab-meta",
    "slug": "meta",
    "tagline": "Connect. Create. Build the Metaverse.",
    "domain": "software",
    "name": "Meta Immersive Technology & AI Lab",
    "partner": "Meta",
    "summary": "A cutting-edge lab exploring Augmented Reality (AR), Virtual Reality (VR), the Metaverse, Social AI, and immersive computing — equippingstudents with skills to design, develop, and deploy next-generation digital…",
    "description": "A cutting-edge lab exploring Augmented Reality (AR), Virtual Reality (VR), the Metaverse, Social AI, and immersive computing — equippingstudents with skills to design, develop, and deploy next-generation digital experiences.",
    "href": "/centres/meta",
    "accent": "#E6D9F2",
    "image": {
      "src": "/images/centres/meta.webp",
      "alt": "Meta Immersive Technology & AI Lab"
    },
    "featured": true,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "A cutting-edge lab exploring Augmented Reality (AR), Virtual Reality (VR), the Metaverse, Social AI, and immersive computing — equippingstudents with skills to design, develop, and deploy next-generation digital experiences."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why Meta lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Augmented Reality (AR) & Virtual Reality (VR) development",
              "Metaverse concepts and spatial computing",
              "Autonomous driving and AI integration",
              "3D content creation and immersive design",
              "AI-powered media and content generation",
              "Industry use cases across education, healthcare, and retail"
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student Benefits",
        "nav": "Student benefits",
        "blocks": [
          {
            "ul": [
              "**AR/VR Skills**: Hands-on immersive technology development.",
              "**AI Integration**: Social AI, generative models, and smart assistants.",
              "**Metaverse Concepts**: Spatial computing and digital world building.",
              "**Creative Edge**: 3D design, content creation, and interactive media."
            ]
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "Intro to AR/VR Development",
              "Metaverse Concepts & Architecture",
              "3D Content Creation",
              "Social AI & Conversational Platforms",
              "Immersive UX/UI Design",
              "AI for Media & Entertainment",
              "Meta Developer Fundamentals"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "ul": [
              "AR/VR Developer",
              "AI/ML Engineer",
              "Social Platform Developer",
              "Metaverse Designer",
              "3D Content Creator",
              "Immersive UX Designer",
              "XR Engineer"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/meta.webp"
  },
  {
    "id": "lab-microsoft",
    "slug": "microsoft",
    "tagline": "Empower. Transform. Excel.",
    "domain": "cloud",
    "name": "Microsoft Centre of Excellence (Microsoft Azure Lab)",
    "partner": "Microsoft",
    "summary": "Cloud Computing (Microsoft Azure). Flagship programme: Azure Fundamentals (AZ-900).",
    "description": "At Echelon Institute of Technology, we believe that digital transformation begins with the right skills and practical experience. The Microsoft Centre of Excellence (Microsoft Azure Lab) has been established to equip students with globally recognized cloud computing knowledge using Microsoft's enterprise technologies. Powered by Microsoft's learning ecosystem, the lab enables students to understand modern cloud infrastructure, virtualization, networking, security, and Azure services through practical exercises guided by a Certified Microsoft Trainer (CMT).",
    "href": "/centres/microsoft",
    "accent": "#D9EBDD",
    "image": {
      "src": "/images/centres/microsoft.webp",
      "alt": "Microsoft Centre of Excellence"
    },
    "featured": true,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "At Echelon Institute of Technology, we believe that digital transformation begins with the right skills and practical experience. The Microsoft Centre of Excellence (Microsoft Azure Lab) has been established to equip students with globally recognized cloud computing knowledge using Microsoft's enterprise technologies."
          },
          {
            "p": "Powered by Microsoft's learning ecosystem, the lab enables students to understand modern cloud infrastructure, virtualization, networking, security, and Azure services through practical exercises guided by a Certified Microsoft Trainer (CMT)."
          },
          {
            "p": "Whether you are preparing for your first cloud certification or planning a career in cloud computing, system administration, cybersecurity, or IT infrastructure, the Microsoft Centre of Excellence provides the ideal platform to build professional expertise."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why Microsoft Azure Lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "p": "Our Microsoft Azure Lab provides students with an immersive learning environment where concepts are reinforced through practical implementation and industry-oriented activities. Students benefit from:"
          },
          {
            "ul": [
              "Microsoft Azure Cloud Environment",
              "Instructor-Led Training by Certified Microsoft Trainer (CMT)",
              "Official Microsoft Learning Resources",
              "Practical Azure Portal Experience",
              "Cloud Infrastructure Management",
              "Virtual Machine Deployment",
              "Identity & Access Management",
              "Networking and Storage Configuration",
              "Cloud Security Best Practices",
              "Interactive Learning Sessions",
              "Enterprise-Level Case Studies",
              "Dedicated Faculty Guidance",
              "High-Speed Internet Access",
              "Modern Computing Infrastructure",
              "Collaborative Team Learning"
            ]
          },
          {
            "p": "The program focuses on developing technical confidence while helping students understand how enterprises build, manage, and secure cloud environments."
          }
        ]
      },
      {
        "id": "programme",
        "title": "Microsoft Azure Fundamentals Training",
        "nav": "Training programme",
        "kind": "program",
        "blocks": [
          {
            "p": "Our training program is based on Microsoft Azure Fundamentals (AZ-900) and is specially designed for students, beginners, and aspiring cloud professionals who want to build a strong foundation in Microsoft Azure. Delivered by a Certified Microsoft Trainer (CMT), the course combines theoretical concepts with practical demonstrations. The training covers:"
          },
          {
            "ul": [
              "Introduction to Cloud Computing",
              "Microsoft Azure Fundamentals",
              "Core Azure Services",
              "Azure Regions & Availability Zones",
              "Azure Compute Solutions",
              "Azure Networking",
              "Azure Storage Solutions",
              "Resource Management",
              "Azure Identity Services",
              "Security & Compliance",
              "Cost Management",
              "Monitoring & Governance",
              "Cloud Architecture Concepts",
              "Microsoft Best Practices",
              "Certification Preparation"
            ]
          },
          {
            "p": "The curriculum follows Microsoft's recommended learning path and prepares students for both certification and real-world cloud environments."
          }
        ]
      },
      {
        "id": "curriculum",
        "title": "Official Microsoft Certification Path",
        "nav": "Curriculum",
        "blocks": [
          {
            "p": "The Microsoft Centre of Excellence offers structured preparation for Microsoft Certified: Azure Fundamentals (AZ-900). The course includes:"
          },
          {
            "ul": [
              "Cloud Computing Principles",
              "Azure Architecture Components",
              "Compute and Virtual Machines",
              "Azure Networking Services",
              "Storage & Database Fundamentals",
              "Identity, Authentication & Authorization",
              "Azure Resource Management",
              "Governance & Compliance",
              "Pricing, SLA & Cost Optimization",
              "Monitoring & Support Services",
              "Live Azure Demonstrations",
              "Practice Assessments",
              "Certification-Oriented Learning",
              "Capstone Activities"
            ]
          },
          {
            "p": "Students gain practical exposure using the Microsoft Azure Portal while preparing confidently for the AZ-900 certification examination."
          }
        ]
      },
      {
        "id": "skills",
        "title": "Skills you will develop",
        "nav": "Skills",
        "blocks": [
          {
            "p": "Upon successful completion of the program, students will be able to:"
          },
          {
            "ul": [
              "Understand cloud computing models and deployment strategies",
              "Navigate and utilize Microsoft Azure services effectively",
              "Create and manage cloud resources",
              "Configure virtual machines and storage services",
              "Implement basic networking concepts within Azure",
              "Apply identity and access management principles",
              "Understand cloud security and governance",
              "Monitor Azure resources and optimize costs",
              "Prepare confidently for the Microsoft AZ-900 Certification",
              "Build a strong foundation for advanced Azure certifications"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "p": "Completing the Microsoft Azure Fundamentals program opens pathways to various technology careers, including:"
          },
          {
            "ul": [
              "Cloud Support Associate",
              "Azure Administrator",
              "Infrastructure Engineer",
              "Technical Support Engineer",
              "System Administrator",
              "Cloud Operations Associate",
              "Network Support Engineer",
              "IT Operations Executive",
              "Cloud Consultant",
              "DevOps Associate",
              "Cybersecurity Associate",
              "Solutions Engineer",
              "Software Engineer"
            ]
          },
          {
            "p": "The program also serves as the first step toward advanced Microsoft certifications such as Azure Administrator, Azure Developer, Azure Security Engineer, and Azure Solutions Architect."
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Other certification programmes offered",
        "nav": "Certifications",
        "blocks": [
          {
            "ul": [
              "**AZ-900 – Azure Fundamentals**: Azure cloud fundamentals.",
              "**AI-900 – Azure AI Fundamentals**: Artificial Intelligence fundamentals.",
              "**DP-900 – Azure Data Fundamentals**: Data fundamentals.",
              "**SC-900 – Security, Compliance and Identity**: Security, Compliance and Identity.",
              "**PL-900 – Power Platform Fundamentals**: Power Platform fundamentals.",
              "**MS-900 – Microsoft 365 Fundamentals**: Microsoft 365 fundamentals.",
              "**GitHub Foundations**: Git, GitHub and collaboration.",
              "**GitHub Copilot Fundamentals**: AI-assisted software development.",
              "**AZ-104 – Azure Administrator**: Azure administration and deployment.",
              "**PL-300 – Power BI Data Analyst**: Dashboards, reports and BI."
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/microsoft.webp"
  },
  {
    "id": "lab-aws",
    "slug": "aws",
    "tagline": "Learn. Deploy. Grow.",
    "domain": "cloud",
    "name": "AWS Centre of Excellence (Amazon Cloud Lab)",
    "partner": "AWS",
    "summary": "At Echelon Institute of Technology, the Amazon Centre of Excellence is dedicated to preparing students for careers in cloud computing by providing industry-relevant education through Amazon Web Services (AWS).",
    "description": "At Echelon Institute of Technology, the Amazon Centre of Excellence is dedicated to preparing students for careers in cloud computing by providing industry-relevant education through Amazon Web Services (AWS). The centre is designed to introduce learners to the principles of cloud technology and help them understand how organizations build reliable, secure, and scalable digital solutions using AWS. Through structured training, practical demonstrations, and certification-focused learning, students gain valuable insights into the world's leading cloud platform while developing skills that are highly sought after across industries. Whether you're an aspiring Cloud Engineer, DevOps Professional, System Administrator, or Software Developer, the Amazon Centre of Excellence provides the knowledge and experience needed to begin your cloud journey.",
    "href": "/centres/aws",
    "accent": "#F4D4D4",
    "image": {
      "src": "/images/centres/aws.webp",
      "alt": "AWS Centre of Excellence (Amazon Cloud Lab)"
    },
    "featured": true,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "At Echelon Institute of Technology, the Amazon Centre of Excellence is dedicated to preparing students for careers in cloud computing by providing industry-relevant education through Amazon Web Services (AWS). The centre is designed to introduce learners to the principles of cloud technology and help them understand how organizations build reliable, secure, and scalable digital solutions using AWS."
          },
          {
            "p": "Through structured training, practical demonstrations, and certification-focused learning, students gain valuable insights into the world's leading cloud platform while developing skills that are highly sought after across industries."
          },
          {
            "p": "Whether you're an aspiring Cloud Engineer, DevOps Professional, System Administrator, or Software Developer, the Amazon Centre of Excellence provides the knowledge and experience needed to begin your cloud journey."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why Amazon Centre of Excellence at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "p": "The Amazon Centre of Excellence provides a modern learning ecosystem where students explore cloud technologies through practical experiences and real-world business scenarios."
          },
          {
            "p": "Students benefit from:"
          },
          {
            "ul": [
              "AWS Cloud Learning Environment",
              "Interactive Cloud Computing Sessions",
              "Practical Service Demonstrations",
              "Enterprise Cloud Architecture Concepts",
              "Cloud Security & Compliance Fundamentals",
              "Virtual Networking Essentials",
              "Identity & Access Management (IAM)",
              "Cost Management & Billing Concepts",
              "Cloud Adoption Strategies",
              "Industry-Oriented Learning Activities",
              "Expert Faculty Support",
              "High-Speed Computing Infrastructure",
              "Collaborative Project-Based Learning",
              "Certification Preparation Resources"
            ]
          },
          {
            "p": "Students develop a clear understanding of cloud technologies while gaining confidence in using AWS services."
          }
        ]
      },
      {
        "id": "programme",
        "title": "AWS Certified Cloud Practitioner Training",
        "nav": "Training programme",
        "blocks": [
          {
            "p": "The training program is based on the globally recognized AWS Certified Cloud Practitioner certification and is designed for beginners who want to establish a strong foundation in cloud computing."
          },
          {
            "p": "The curriculum introduces learners to essential AWS concepts while helping them understand how cloud technologies are implemented across modern enterprises."
          },
          {
            "p": "Students receive training in:"
          },
          {
            "ul": [
              "Cloud Computing Fundamentals",
              "AWS Global Infrastructure",
              "Core AWS Services",
              "Compute & Storage Solutions",
              "Networking Fundamentals",
              "Identity & Access Management (IAM)",
              "Cloud Security Principles",
              "Pricing Models & Billing",
              "Shared Responsibility Model",
              "AWS Architectural Concepts",
              "Business Value of Cloud",
              "Cloud Migration Basics",
              "Industry Best Practices",
              "Certification Readiness"
            ]
          },
          {
            "p": "The program combines conceptual learning with practical examples to simplify cloud technologies for beginners."
          }
        ]
      },
      {
        "id": "curriculum",
        "title": "Official AWS Learning Program",
        "nav": "Curriculum",
        "blocks": [
          {
            "p": "The Amazon Centre of Excellence prepares students for: AWS Certified Cloud Practitioner"
          },
          {
            "p": "**Course includes**"
          },
          {
            "ul": [
              "Introduction to Cloud Computing",
              "AWS Global Infrastructure",
              "Compute Services",
              "Storage Services",
              "Networking Services",
              "Database Fundamentals",
              "Cloud Security Essentials",
              "Identity & Access Management",
              "Monitoring & Management Tools",
              "AWS Pricing & Cost Optimization",
              "Reliability & Performance Concepts",
              "Cloud Deployment Models",
              "Practice Assessments",
              "Certification Preparation"
            ]
          },
          {
            "p": "Students build a strong understanding of AWS services and cloud best practices while preparing for certification."
          }
        ]
      },
      {
        "id": "skills",
        "title": "Skills You Will Gain",
        "nav": "Skills",
        "blocks": [
          {
            "p": "After completing the program, students will be able to:"
          },
          {
            "ul": [
              "Explain cloud computing concepts confidently",
              "Navigate the AWS Management Console",
              "Understand networking and security fundamentals",
              "Apply identity and access management concepts",
              "Evaluate AWS pricing and billing models",
              "Identify and understand core AWS services",
              "Describe cloud architecture principles",
              "Understand business use cases for cloud adoption",
              "Prepare for the AWS Certified Cloud Practitioner certification",
              "Build a strong foundation for advanced AWS learning"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "p": "The Amazon Centre of Excellence prepares students for roles such as:"
          },
          {
            "ul": [
              "Cloud Support Associate",
              "Junior Cloud Engineer",
              "AWS Cloud Practitioner",
              "Technical Support Engineer",
              "Infrastructure Support Executive",
              "Cloud Operations Associate",
              "DevOps Trainee",
              "IT Support Engineer",
              "Cloud Solutions Associate",
              "Systems Administrator",
              "Technology Consultant",
              "Software Engineer",
              "Innovation Associate"
            ]
          },
          {
            "p": "Students also establish the foundation required for advanced AWS certifications, internships, and cloud-focused career opportunities."
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Other Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "**AWS Cloud Practitioner**: AWS cloud fundamentals.",
              "**AWS AI Practitioner**: AWS AI services.",
              "**AWS Machine Learning Engineer Associate**: ML on AWS.",
              "**AWS Developer Associate**: Build cloud applications.",
              "**AWS Solutions Architect Associate**: Cloud architecture.",
              "**AWS SysOps Administrator**: AWS operations.",
              "**AWS Data Engineer Associate**: Data pipelines.",
              "**AWS Security Specialty**: Cloud security.",
              "**AWS DevOps Engineer Professional**: CI/CD and automation.",
              "**AWS Generative AI Learning Plan**: Generative AI on AWS."
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/aws.webp"
  },
  {
    "id": "lab-tesla",
    "slug": "tesla",
    "tagline": "Drive the Future. Engineer Tomorrow.",
    "domain": "core-engineering",
    "name": "Tesla Innovation & EV Technology Lab",
    "partner": "Tesla",
    "summary": "An advanced learning lab exploring the intersection of electric mobility, battery technology, autonomous driving, and sustainable energy systems — inspired by Tesla's ecosystem of engineering and innovation.",
    "description": "An advanced learning lab exploring the intersection of electric mobility, battery technology, autonomous driving, and sustainable energy systems — inspired by Tesla's ecosystem of engineering and innovation.",
    "href": "/centres/tesla",
    "accent": "#CFE7EC",
    "image": {
      "src": "/images/centres/tesla.webp",
      "alt": "Tesla Innovation & EV Technology Lab"
    },
    "featured": true,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "An advanced learning lab exploring the intersection of electric mobility, battery technology, autonomous driving, and sustainable energy systems — inspired by Tesla's ecosystem of engineering and innovation."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why Tesla innovation & EV technology lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Electric Vehicle (EV) systems and architecture",
              "Battery technology and energy storage concepts",
              "Autonomous driving and AI integration",
              "Sustainable engineering and clean energy",
              "Motor control and power electronics",
              "Industry case studies from Tesla's ecosystem"
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student Benefits",
        "nav": "Student benefits",
        "blocks": [
          {
            "ul": [
              "**EV Technology**: In-depth understanding of EV architecture and components.",
              "**Autonomous AI**: Concepts in self-driving and AI-controlled systems.",
              "**Energy Systems**: Practical exposure to battery management and storage.",
              "**Career Edge**: Skills aligned with the growing EV and clean-tech sector."
            ]
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "Introduction to Electric Vehicles",
              "Battery Technology & Management",
              "Autonomous Driving Concepts",
              "Power Electronics for EVs",
              "Sustainable Energy Systems",
              "EV Industry Case Studies",
              "Future Mobility Trends"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "ul": [
              "EV Engineer",
              "Power Electronics Engineer",
              "Sustainable Energy Analyst",
              "Automotive Engineer",
              "Battery Engineer",
              "Embedded Systems Developer",
              "R&D Engineer"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/tesla.webp"
  },
  {
    "id": "lab-nvidia",
    "slug": "nvidia",
    "tagline": "Learn AI. Innovate with NVIDIA. Build the Future.",
    "domain": "ai-data",
    "name": "NVIDIA Industry Support Lab",
    "partner": "NVIDIA",
    "summary": "The NVIDIA Industry Support Lab is an advanced learning and innovation center that equips students with practical skills in Artificial Intelligence (AI), Machine Learning (ML), Deep Learning, Data Science, Computer…",
    "description": "The NVIDIA Industry Support Lab is an advanced learning and innovation center that equips students with practical skills in Artificial Intelligence (AI), Machine Learning (ML), Deep Learning, Data Science, Computer Vision, Robotics, Generative AI, and High-Performance Computing (HPC). The lab bridges the gap between academia and industry through hands-on learning, industry projects, certifications, and research opportunities.",
    "href": "/centres/nvidia",
    "accent": "#D9EBDD",
    "image": {
      "src": "/images/centres/nvidia.webp",
      "alt": "NVIDIA Industry Support Lab"
    },
    "featured": true,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "The NVIDIA Industry Support Lab is an advanced learning and innovation center that equips students with practical skills in Artificial Intelligence (AI), Machine Learning (ML), Deep Learning, Data Science, Computer Vision, Robotics, Generative AI, and High-Performance Computing (HPC). The lab bridges the gap between academia and industry through hands-on learning, industry projects, certifications, and research opportunities."
          }
        ]
      },
      {
        "id": "why",
        "title": "Objectives",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Promote practical learning in AI and emerging technologies.",
              "Develop industry-relevant technical skills.",
              "Encourage innovation, research, and project development.",
              "Support participation in hackathons and competitions.",
              "Facilitate internships and industry collaborations.",
              "Enhance employability and career readiness."
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Benefits for Students",
        "nav": "Student benefits",
        "blocks": [
          {
            "p": "**Skill Development**"
          },
          {
            "ul": [
              "Hands-on training in AI, ML, Deep Learning, and Data Science.",
              "Exposure to industry-standard tools and technologies.",
              "Experience with GPU-accelerated computing."
            ]
          },
          {
            "p": "**Career Readiness**"
          },
          {
            "ul": [
              "Industry-oriented projects and case studies.",
              "Better internship and placement opportunities.",
              "Access to certifications and professional learning resources."
            ]
          },
          {
            "p": "**Research & Innovation**"
          },
          {
            "ul": [
              "Opportunities for research and product development.",
              "Support for startups and innovative projects.",
              "Access to advanced computing technologies."
            ]
          }
        ]
      },
      {
        "id": "advantage",
        "title": "Competitive Advantage",
        "nav": "Competitive advantage",
        "blocks": [
          {
            "ul": [
              "Participation in hackathons and AI competitions.",
              "Real-world project experience and portfolio building.",
              "Enhanced analytical and problem-solving skills.",
              "NVIDIA Deep Learning Institute (DLI)",
              "NVIDIA Learn Platform",
              "NVIDIA Developer Program"
            ]
          },
          {
            "p": "Free Online Learning Resources Students can access free learning content through:"
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Courses",
        "nav": "Courses",
        "blocks": [
          {
            "links": [
              {
                "title": "Generative AI Explained",
                "href": "https://learn.nvidia.com/courses/course-detail?"
              },
              {
                "title": "Building a Brain in 10 Minutes",
                "href": "https://learn.nvidia.com/courses/course-detail?"
              },
              {
                "title": "Building RAG Agents with LLMs",
                "href": "https://learn.nvidia.com/courses/course-detail?"
              },
              {
                "title": "Accelerate Data Science Workflows with Zero Code Changes",
                "href": "https://learn.nvidia.com"
              },
              {
                "title": "NVIDIA Developer Program",
                "href": "https://developer.nvidia.com"
              }
            ]
          },
          {
            "ul": [
              "course_id=course-v1%3ADLI+S-FX-07+V1&utm_source=chatgpt.com",
              "course_id=course-v1%3ADLI+T-FX-01+V1&utm_source=chatgpt.com",
              "course_id=course-v1%3ADLI+S-FX-15+V1&utm_source=chatgpt.com"
            ]
          },
          {
            "p": "**Free NVIDIA Learning Resources**"
          },
          {
            "ul": [
              "Students can access globally recognized free online courses through NVIDIA Deep"
            ]
          },
          {
            "p": "Learning Institute (DLI). These courses cover Artificial Intelligence, Machine Learning, Deep Learning, Generative AI, Computer Vision, Robotics, Data Science, and Accelerated Computing. Learners gain hands-on experience, industry-relevant skills, and certificates for selected courses, helping them prepare for internships, research, and future careers in emerging technologies."
          }
        ]
      }
    ],
    "logo": "/images/partners/nvidia.webp"
  },
  {
    "id": "lab-intel",
    "slug": "intel",
    "tagline": "Imagine. Innovate. Lead.",
    "domain": "ai-data",
    "name": "Intel Centre of Excellence (AI Innovation Lab)",
    "partner": "Intel",
    "summary": "Artificial Intelligence & Machine Learning. Flagship programme: Intel® AI for Future Workforce.",
    "description": "At Echelon Institute of Technology, we recognize that Artificial Intelligence is reshaping every industry, from healthcare and finance to manufacturing and smart cities. The Intel Centre of Excellence (AI Innovation Lab) has been established to prepare students for the future by providing practical exposure to Artificial Intelligence, Machine Learning, and intelligent computing technologies. Built around the Intel® AI for Future Workforce program, the centre empowers students with industry-relevant AI knowledge through interactive learning, hands-on activities, and real-world applications.",
    "href": "/centres/intel",
    "accent": "#CFE7EC",
    "image": {
      "src": "/images/centres/intel.webp",
      "alt": "Intel Centre of Excellence"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "At Echelon Institute of Technology, we recognize that Artificial Intelligence is reshaping every industry, from healthcare and finance to manufacturing and smart cities. The Intel Centre of Excellence (AI Innovation Lab) has been established to prepare students for the future by providing practical exposure to Artificial Intelligence, Machine Learning, and intelligent computing technologies."
          },
          {
            "p": "Built around the Intel® AI for Future Workforce program, the centre empowers students with industry-relevant AI knowledge through interactive learning, hands-on activities, and real-world applications."
          },
          {
            "p": "Students develop the skills required to understand how AI systems are designed, trained, and deployed to solve modern challenges."
          },
          {
            "p": "Whether you are exploring Artificial Intelligence for the first time or planning a career in AI, Machine Learning, Data Science, or Intelligent Automation, the Intel Centre of Excellence offers the perfect launchpad for your professional journey."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why Intel AI Lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "p": "The Intel AI Lab provides an immersive ecosystem where students move beyond theory and experience how Artificial Intelligence is transforming businesses and society. Students gain access to:"
          },
          {
            "ul": [
              "Intel® AI for Future Workforce Curriculum",
              "AI-Focused Learning Environment",
              "Practical Machine Learning Activities",
              "Interactive AI Demonstrations",
              "Real-World AI Problem Solving",
              "Intelligent Data Exploration",
              "Computer Vision Fundamentals",
              "AI Ethics & Responsible Innovation",
              "Industry-Inspired Case Studies",
              "Faculty Mentorship & Technical Guidance",
              "Collaborative Innovation Projects",
              "Modern Computing Infrastructure",
              "High-Speed Internet Connectivity",
              "Continuous Performance Evaluation"
            ]
          },
          {
            "p": "The centre encourages curiosity, creativity, and innovation while helping students understand the real-world impact of Artificial Intelligence."
          }
        ]
      },
      {
        "id": "programme",
        "title": "Intel AI Learning Program",
        "nav": "Training programme",
        "kind": "program",
        "blocks": [
          {
            "p": "The Intel AI Learning Program introduces students to the core principles of Artificial Intelligence through a structured and beginner-friendly curriculum. The training focuses on conceptual understanding as well as practical implementation using modern AI tools and methodologies. Students receive comprehensive training in:"
          },
          {
            "ul": [
              "Artificial Intelligence Fundamentals",
              "Introduction to Machine Learning",
              "AI Problem-Solving Techniques",
              "Data Preparation & Exploration",
              "Machine Learning Workflows",
              "AI Applications Across Industries",
              "Computer Vision Concepts",
              "Natural Language Processing Basics",
              "AI Decision-Making Models",
              "Ethical AI & Responsible Technology",
              "Emerging AI Trends",
              "Intelligent Automation",
              "Project-Based Learning",
              "Industry Best Practices"
            ]
          },
          {
            "p": "The curriculum is designed to simplify complex AI concepts while enabling students to develop confidence through practical experimentation."
          }
        ]
      },
      {
        "id": "curriculum",
        "title": "Official Intel AI for Future Workforce Curriculum",
        "nav": "Curriculum",
        "blocks": [
          {
            "p": "The training is based on Intel® AI for Future Workforce, an industry-recognized program that introduces students to Artificial Intelligence through experiential learning and practical application. The course includes:"
          },
          {
            "ul": [
              "Foundations of Artificial Intelligence",
              "Machine Learning Essentials",
              "Data and AI Concepts",
              "AI in Everyday Life",
              "AI in Business & Industry",
              "Computer Vision Basics",
              "Introduction to Neural Networks",
              "AI Model Development Process",
              "Responsible AI Practices",
              "Emerging Technologies",
              "Hands-on AI Activities",
              "Industry Case Studies",
              "Innovation Challenges",
              "Capstone Project"
            ]
          },
          {
            "p": "Students build practical understanding through guided exercises, interactive labs, and AI-driven projects that simulate real-world applications."
          }
        ]
      },
      {
        "id": "skills",
        "title": "Skills you will develop",
        "nav": "Skills",
        "blocks": [
          {
            "p": "Upon successful completion of the Intel AI Program, students will be able to:"
          },
          {
            "ul": [
              "Understand the principles of Artificial Intelligence",
              "Explain fundamental Machine Learning concepts",
              "Analyze real-world AI applications across industries",
              "Identify business problems suitable for AI solutions",
              "Work with AI datasets and basic model workflows",
              "Apply ethical considerations in AI development",
              "Think critically about intelligent systems",
              "Collaborate on AI-based projects",
              "Build a portfolio showcasing AI concepts and applications",
              "Prepare for advanced learning in AI and Data Science"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "p": "The Intel Centre of Excellence lays the foundation for a wide range of technology careers, including:"
          },
          {
            "ul": [
              "AI Engineer (Entry Level)",
              "Machine Learning Associate",
              "Data Science Trainee",
              "AI Research Intern",
              "Business Intelligence Analyst",
              "Data Analyst",
              "Automation Specialist",
              "Intelligent Systems Developer",
              "Innovation Consultant",
              "Technology Associate",
              "Software Engineer",
              "Emerging Technology Specialist"
            ]
          },
          {
            "p": "The program also prepares students for advanced studies, internships, AI certifications, research opportunities, and careers in next-generation technologies."
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Other certification programmes offered",
        "nav": "Certifications",
        "blocks": [
          {
            "ul": [
              "**Intel AI for Future Workforce**: AI and ML basics.",
              "**Intel Edge AI**: Edge AI deployment.",
              "**AI PC Developer Program**: AI PCs and optimization.",
              "**OpenVINO Toolkit**: Computer vision optimization.",
              "**oneAPI Programming**: Parallel programming.",
              "**Computer Vision with Intel AI**: Vision AI applications.",
              "**AI for Manufacturing**: Industrial AI."
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/intel.webp"
  },
  {
    "id": "lab-ibm",
    "slug": "ibm",
    "tagline": "Learn. Build. Innovate.",
    "domain": "software",
    "name": "IBM Centre of Excellence (IBM SkillsBuild Lab)",
    "partner": "IBM",
    "summary": "Web Development, Data Analytics & Employability. Flagship programme: IBM SkillsBuild Professional Development.",
    "description": "At Echelon Institute of Technology, we are dedicated to nurturing future-ready professionals by combining academic excellence with globally recognized industry training. The IBM Centre of Excellence is designed to provide students with practical exposure to emerging technologies, workplace competencies, and digital career skills through the IBM SkillsBuild learning platform. The centre creates an engaging environment where students strengthen their technical knowledge while developing critical thinking, communication, and professional skills required in today's rapidly evolving technology landscape.",
    "href": "/centres/ibm",
    "accent": "#F6E0C8",
    "image": {
      "src": "/images/centres/ibm.webp",
      "alt": "IBM Centre of Excellence"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "At Echelon Institute of Technology, we are dedicated to nurturing future-ready professionals by combining academic excellence with globally recognized industry training. The IBM Centre of Excellence is designed to provide students with practical exposure to emerging technologies, workplace competencies, and digital career skills through the IBM SkillsBuild learning platform."
          },
          {
            "p": "The centre creates an engaging environment where students strengthen their technical knowledge while developing critical thinking, communication, and professional skills required in today's rapidly evolving technology landscape."
          },
          {
            "p": "Whether your goal is to become a Web Developer, Data Analyst, IT Professional, or a future technology leader, the IBM Centre of Excellence provides the resources and mentorship to help you succeed."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why IBM Centre of Excellence at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "p": "The IBM Centre of Excellence blends technology education with career development, enabling students to learn through practical application and industry-inspired experiences. Students receive access to:"
          },
          {
            "ul": [
              "IBM SkillsBuild Learning Platform",
              "Interactive Digital Learning Modules",
              "Guided Technical Workshops",
              "Web Development Practice Sessions",
              "Data Analytics Learning Paths",
              "Professional Communication Training",
              "Career Readiness Programs",
              "Problem-Solving Activities",
              "Collaborative Team Projects",
              "Industry Case Studies",
              "Faculty Mentoring & Career Guidance",
              "Modern Computing Infrastructure",
              "High-Speed Internet Connectivity",
              "Continuous Skill Assessments"
            ]
          },
          {
            "p": "Our objective is to help students become confident professionals equipped with both technical expertise and workplace competencies."
          }
        ]
      },
      {
        "id": "programme",
        "title": "IBM Professional Development Program",
        "nav": "Training programme",
        "kind": "program",
        "blocks": [
          {
            "p": "The IBM Professional Development Program introduces students to essential digital technologies while strengthening the practical and interpersonal skills expected by modern employers. The curriculum balances technical learning with career preparation. Students receive training in:"
          },
          {
            "ul": [
              "Web Development Fundamentals",
              "HTML, CSS & JavaScript Basics",
              "Responsive Website Design",
              "Data Analytics Fundamentals",
              "Data Visualization Concepts",
              "Spreadsheet & Data Handling",
              "Communication Skills",
              "Business Communication",
              "Workplace Ethics",
              "Critical Thinking",
              "Professional Problem Solving",
              "Career Development Skills",
              "Digital Productivity Tools",
              "Team Collaboration",
              "Industry Best Practices"
            ]
          },
          {
            "p": "The program is suitable for beginners and progressively builds confidence through hands-on activities and real-world assignments."
          }
        ]
      },
      {
        "id": "curriculum",
        "title": "Official IBM SkillsBuild Learning Path",
        "nav": "Curriculum",
        "blocks": [
          {
            "p": "Training is delivered using IBM SkillsBuild, IBM's official digital learning platform that prepares learners with both technical knowledge and employability skills. The course includes:"
          },
          {
            "ul": [
              "Fundamentals of Web Development",
              "Website Structure & Styling",
              "JavaScript Essentials",
              "User Experience Basics",
              "Introduction to Data Analytics",
              "Data Interpretation Techniques",
              "Visualization Fundamentals",
              "Business Communication Skills",
              "Presentation & Public Speaking",
              "Workplace Collaboration",
              "Professional Ethics",
              "Time Management",
              "Resume & Interview Preparation",
              "Practical Assignments",
              "Capstone Project"
            ]
          },
          {
            "p": "Students complete guided learning modules while building projects that demonstrate their newly acquired skills."
          }
        ]
      },
      {
        "id": "skills",
        "title": "Skills you will develop",
        "nav": "Skills",
        "blocks": [
          {
            "p": "By completing the IBM Professional Development Program, students will be able to:"
          },
          {
            "ul": [
              "Design responsive and interactive websites",
              "Apply front-end web technologies effectively",
              "Understand fundamental concepts of data analysis",
              "Organize and interpret business data",
              "Present information professionally",
              "Communicate effectively in corporate environments",
              "Collaborate successfully within teams",
              "Demonstrate analytical and logical thinking",
              "Build a professional portfolio showcasing practical projects",
              "Enhance overall employability for technology-driven careers"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "p": "The IBM Centre of Excellence prepares students for a variety of entry-level technology and business roles, including:"
          },
          {
            "ul": [
              "Web Developer",
              "Front-End Developer",
              "Data Analyst",
              "Business Analyst",
              "Digital Support Executive",
              "Technical Associate",
              "IT Support Specialist",
              "Software Support Engineer",
              "Operations Executive",
              "Customer Success Associate",
              "Quality Analyst",
              "Technology Consultant",
              "Graduate Trainee"
            ]
          },
          {
            "p": "The knowledge gained also serves as a strong foundation for advanced certifications, internships, higher education, and future specialization in technology domains."
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Other certification programmes offered",
        "nav": "Certifications",
        "blocks": [
          {
            "ul": [
              "**Web Development Fundamentals**: Frontend web development.",
              "**IBM AI Fundamentals**: AI basics.",
              "**IBM Data Science Professional Certificate**: Python, ML and analytics.",
              "**IBM Data Analyst**: Data analysis and visualization.",
              "**IBM Full Stack Software Developer**: MERN, Git and DevOps.",
              "**IBM Cybersecurity Analyst**: Cyber defense.",
              "**IBM DevOps and Software Engineering**: CI/CD and DevOps.",
              "**IBM Machine Learning**: ML models.",
              "**IBM Generative AI Engineering**: GenAI development.",
              "**IBM Prompt Engineering**: Prompt design."
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/ibm.webp"
  },
  {
    "id": "lab-cisco",
    "slug": "cisco",
    "tagline": "Secure. Connect. Evolve.",
    "domain": "cyber-security",
    "name": "Cisco Centre of Excellence (Cybersecurity & Networking Lab)",
    "partner": "Cisco",
    "summary": "Cybersecurity & Networking. Flagship programme: Cisco NetAcad Cybersecurity Essentials.",
    "description": "At Echelon Institute of Technology, we believe that a secure digital future begins with strong technical foundations. The Cisco Centre of Excellence (Cybersecurity & Networking Lab) is established to prepare students for the ever-growing demand for cybersecurity professionals, network engineers, and IT security specialists. Built around Cisco Networking Academy's Cybersecurity Essentials curriculum, the centre provides students with a comprehensive understanding of cyber threats, secure networking, digital defense strategies, and emerging technologies such as Artificial Intelligence in cybersecurity. Through practical learning and industry-oriented training, students develop the knowledge required to protect digital systems in today's interconnected world.",
    "href": "/centres/cisco",
    "accent": "#E6D9F2",
    "image": {
      "src": "/images/centres/cisco.webp",
      "alt": "Cisco Centre of Excellence"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "At Echelon Institute of Technology, we believe that a secure digital future begins with strong technical foundations. The Cisco Centre of Excellence (Cybersecurity & Networking Lab) is established to prepare students for the ever-growing demand for cybersecurity professionals, network engineers, and IT security specialists."
          },
          {
            "p": "Built around Cisco Networking Academy's Cybersecurity Essentials curriculum, the centre provides students with a comprehensive understanding of cyber threats, secure networking, digital defense strategies, and emerging technologies such as Artificial Intelligence in cybersecurity. Through practical learning and industry-oriented training, students develop the knowledge required to protect digital systems in today's interconnected world."
          },
          {
            "p": "Whether you aspire to become a Cybersecurity Analyst, Network Engineer, Information Security Professional, or AI Security Specialist, the Cisco Centre of Excellence offers the perfect environment to build your technical expertise."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why Cisco Centre of Excellence at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "p": "The Cisco Centre of Excellence creates a hands-on learning environment where students understand how modern networks operate and how organizations defend their digital infrastructure against evolving cyber threats. Students gain access to:"
          },
          {
            "ul": [
              "Cisco Networking Academy Curriculum",
              "Cybersecurity & Networking Labs",
              "Interactive Security Simulations",
              "Network Infrastructure Concepts",
              "Digital Threat Analysis",
              "Ethical Hacking Awareness",
              "Information Security Practices",
              "AI in Cybersecurity",
              "Security Operations Fundamentals",
              "Incident Response Techniques",
              "Industry-Based Case Studies",
              "Expert Faculty Mentorship",
              "Modern Networking Infrastructure",
              "Collaborative Technical Learning"
            ]
          },
          {
            "p": "The centre emphasizes practical knowledge, analytical thinking, and industry readiness to help students excel in the cybersecurity domain."
          }
        ]
      },
      {
        "id": "programme",
        "title": "Cybersecurity Essentials Training Program",
        "nav": "Training programme",
        "kind": "program",
        "blocks": [
          {
            "p": "The Cybersecurity Essentials program introduces students to the principles of digital security and prepares them to identify, analyze, and respond to cybersecurity risks in modern IT environments. Students receive structured training in:"
          },
          {
            "ul": [
              "Cybersecurity Fundamentals",
              "Network Security Concepts",
              "Information Security Principles",
              "Cyber Threat Landscape",
              "Malware & Ransomware Protection",
              "Secure Network Design",
              "Data Privacy & Protection",
              "Identity & Access Management",
              "Security Risk Assessment",
              "Ethical Hacking Concepts",
              "AI & Data Science in Cybersecurity",
              "Security Monitoring",
              "Incident Response",
              "Security Policies & Compliance",
              "Industry Best Practices"
            ]
          },
          {
            "p": "The curriculum combines conceptual learning with practical activities, enabling students to understand how cybersecurity protects businesses and individuals from digital attacks."
          }
        ]
      },
      {
        "id": "curriculum",
        "title": "Official Cisco Networking Academy Curriculum",
        "nav": "Curriculum",
        "blocks": [
          {
            "p": "The training follows the globally recognized Cisco Networking Academy – Cybersecurity Essentials program. The course includes:"
          },
          {
            "ul": [
              "Introduction to Cybersecurity",
              "Networking Fundamentals",
              "Cyber Threat Intelligence",
              "Malware & Attack Vectors",
              "Security Technologies",
              "Information Security Management",
              "Data Protection Techniques",
              "Ethical Hacking Awareness",
              "Artificial Intelligence in Cybersecurity",
              "Security Operations Center (SOC) Basics",
              "Digital Forensics Overview",
              "Practical Security Exercises",
              "Real-World Security Scenarios",
              "Capstone Project"
            ]
          },
          {
            "p": "Students gain practical knowledge through guided activities that simulate real-world cybersecurity challenges."
          }
        ]
      },
      {
        "id": "skills",
        "title": "Skills you will develop",
        "nav": "Skills",
        "blocks": [
          {
            "p": "Upon completing the Cisco Cybersecurity Essentials program, students will be able to:"
          },
          {
            "ul": [
              "Understand modern cybersecurity principles",
              "Identify common cyber threats and vulnerabilities",
              "Apply network security best practices",
              "Protect digital systems and sensitive information",
              "Analyze security incidents and recommend solutions",
              "Understand the role of Artificial Intelligence in cybersecurity",
              "Apply information security frameworks",
              "Strengthen critical thinking and risk analysis skills",
              "Collaborate on security-focused projects",
              "Build a solid foundation for advanced cybersecurity certifications"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "p": "The Cisco Centre of Excellence prepares students for diverse roles in cybersecurity and networking, including:"
          },
          {
            "ul": [
              "Cybersecurity Analyst",
              "Network Engineer",
              "Information Security Analyst",
              "SOC Analyst",
              "Security Operations Associate",
              "Network Support Engineer",
              "IT Security Administrator",
              "Infrastructure Engineer",
              "Security Consultant",
              "Systems Administrator",
              "Cloud Security Associate",
              "Cyber Defense Specialist"
            ]
          },
          {
            "p": "The program also serves as an excellent foundation for advanced Cisco certifications, cybersecurity specializations, internships, and careers in information technology."
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Other certification programmes offered",
        "nav": "Certifications",
        "blocks": [
          {
            "ul": [
              "**Introduction to Cybersecurity**: Cybersecurity basics.",
              "**Cybersecurity Essentials**: Threats, malware and defense.",
              "**Networking Basics**: Networking fundamentals.",
              "**Network Technician**: LAN/WAN installation.",
              "**CCNA**: Routing and switching.",
              "**Python Essentials**: Python programming.",
              "**JavaScript Essentials**: JavaScript fundamentals.",
              "**Linux Essentials**: Linux administration.",
              "**Ethical Hacker**: Ethical hacking concepts.",
              "**Endpoint Security**: Device protection.",
              "**Network Security**: Secure enterprise networks.",
              "**IoT Fundamentals**: Internet of Things.",
              "**DevNet Associate**: Network automation APIs."
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/cisco.webp"
  },
  {
    "id": "lab-oracle",
    "slug": "oracle",
    "tagline": "Discover. Transform. Accelerate.",
    "domain": "software",
    "name": "Oracle Centre of Excellence (Oracle Cloud AI Lab)",
    "partner": "Oracle",
    "summary": "At Echelon Institute of Technology, we are committed to preparing students for the next era of intelligent computing by integrating cutting-edge technologies into the learning experience.",
    "description": "At Echelon Institute of Technology, we are committed to preparing students for the next era of intelligent computing by integrating cutting-edge technologies into the learning experience. The Oracle Centre of Excellence (Oracle Cloud AI Lab) is designed to help students understand the transformative power of Artificial Intelligence and Cloud Computing through Oracle's enterprise-grade technologies. Built around the Oracle Cloud Infrastructure (OCI) AI Foundations Associate program, the centre provides students with the knowledge and practical exposure needed to explore AI, Machine Learning, Deep Learning, and Generative AI while understanding how these technologies are implemented within Oracle Cloud Infrastructure (OCI). Whether you aspire to become a Cloud AI Engineer, Data Professional, AI Developer, or Cloud Solutions Architect, the Oracle Centre of Excellence provides a strong foundation for building future-ready skills.",
    "href": "/centres/oracle",
    "accent": "#CFE7EC",
    "image": {
      "src": "/images/centres/oracle.webp",
      "alt": "Oracle Centre of Excellence (Oracle Cloud AI Lab)"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "At Echelon Institute of Technology, we are committed to preparing students for the next era of intelligent computing by integrating cutting-edge technologies into the learning experience. The Oracle Centre of Excellence (Oracle Cloud AI Lab) is designed to help students understand the transformative power of Artificial Intelligence and Cloud Computing through Oracle's enterprise-grade technologies."
          },
          {
            "p": "Built around the Oracle Cloud Infrastructure (OCI) AI Foundations Associate program, the centre provides students with the knowledge and practical exposure needed to explore AI, Machine Learning, Deep Learning, and Generative AI while understanding how these technologies are implemented within Oracle Cloud Infrastructure (OCI)."
          },
          {
            "p": "Whether you aspire to become a Cloud AI Engineer, Data Professional, AI Developer, or Cloud Solutions Architect, the Oracle Centre of Excellence provides a strong foundation for building future-ready skills."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why Oracle Centre of Excellence at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "p": "The Oracle Cloud AI Lab combines enterprise cloud technologies with intelligent computing, enabling students to develop practical skills through real-world scenarios and cloud-based learning experiences."
          },
          {
            "p": "Students benefit from:"
          },
          {
            "ul": [
              "Oracle Cloud Infrastructure (OCI) Learning Platform",
              "AI & Cloud Computing Training",
              "Hands-on Oracle Cloud Demonstrations",
              "Machine Learning Workflows",
              "Deep Learning Concepts",
              "Generative AI Fundamentals",
              "Enterprise AI Use Cases",
              "Cloud-Based AI Solutions",
              "Guided Practical Sessions",
              "Industry-Oriented Learning Activities",
              "Expert Faculty Support",
              "Modern Computing Infrastructure",
              "High-Speed Internet Connectivity",
              "Collaborative Learning Environment"
            ]
          },
          {
            "p": "The centre equips students with the technical understanding required to leverage AI within modern cloud ecosystems."
          }
        ]
      },
      {
        "id": "programme",
        "title": "Oracle AI Foundations Training Program",
        "nav": "Training programme",
        "blocks": [
          {
            "p": "The Oracle AI Foundations Training Program introduces learners to the rapidly evolving world of Artificial Intelligence while emphasizing its implementation within Oracle Cloud Infrastructure."
          },
          {
            "p": "The curriculum is carefully designed for beginners and aspiring cloud professionals who want to understand both AI concepts and enterprise cloud services."
          },
          {
            "p": "Students receive structured training in:"
          },
          {
            "ul": [
              "Artificial Intelligence Fundamentals",
              "Machine Learning Essentials",
              "Deep Learning Concepts",
              "Generative AI Technologies",
              "Oracle Cloud Infrastructure (OCI)",
              "AI Services on OCI",
              "Large Language Models (LLMs)",
              "AI-Powered Business Applications",
              "Data Preparation & AI Pipelines",
              "Responsible AI Practices",
              "Cloud-Based AI Deployment",
              "Emerging AI Technologies",
              "Industry Best Practices",
              "Certification Preparation"
            ]
          },
          {
            "p": "The learning journey combines conceptual understanding with practical examples to help students confidently apply AI in enterprise environments."
          }
        ]
      },
      {
        "id": "curriculum",
        "title": "Official Oracle Learning Path",
        "nav": "Curriculum",
        "blocks": [
          {
            "p": "The program prepares students for the globally recognized: Oracle Cloud Infrastructure AI Foundations Associate"
          },
          {
            "p": "**Course includes**"
          },
          {
            "ul": [
              "Introduction to Artificial Intelligence",
              "Fundamentals of Machine Learning",
              "Deep Learning Basics",
              "Generative AI Overview",
              "Oracle Cloud Infrastructure Essentials",
              "OCI AI Services",
              "Large Language Models & AI Applications",
              "Cloud-Based AI Solutions",
              "Responsible AI & Governance",
              "AI Business Use Cases",
              "Interactive Learning Modules",
              "Practical Demonstrations",
              "Knowledge Assessments",
              "Certification Readiness"
            ]
          },
          {
            "p": "Students gain valuable insights into how Oracle Cloud enables organizations to build, deploy, and manage AI-powered solutions efficiently and securely."
          }
        ]
      },
      {
        "id": "skills",
        "title": "Skills You Will Master",
        "nav": "Skills",
        "blocks": [
          {
            "p": "Upon completing the Oracle AI Foundations Program, students will be able to:"
          },
          {
            "ul": [
              "Understand the core concepts of Artificial Intelligence",
              "Differentiate Machine Learning, Deep Learning, and Generative AI",
              "Explain how AI services operate within Oracle Cloud Infrastructure",
              "Identify enterprise use cases for AI technologies",
              "Understand Large Language Models and Generative AI applications",
              "Navigate Oracle Cloud AI services confidently",
              "Apply responsible AI principles",
              "Build a strong foundation for advanced Oracle Cloud certifications",
              "Develop industry-relevant AI and cloud computing knowledge",
              "Strengthen analytical and problem-solving abilities"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "p": "The Oracle Centre of Excellence prepares students for emerging careers in Artificial Intelligence and Cloud Computing, including:"
          },
          {
            "ul": [
              "Oracle Cloud Associate",
              "AI Solutions Associate",
              "Cloud Engineer",
              "AI & Machine Learning Associate",
              "Cloud Support Engineer",
              "Data Analyst",
              "Cloud Operations Associate",
              "AI Consultant",
              "Technology Analyst",
              "Software Engineer",
              "Cloud Application Developer",
              "Digital Transformation Associate"
            ]
          },
          {
            "p": "The program also provides an excellent starting point for advanced Oracle Cloud certifications, internships, enterprise technology roles, and higher studies in AI and Cloud Computing."
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Other Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "**OCI Foundations Associate**: Oracle Cloud basics.",
              "**OCI AI Foundations Associate**: AI and GenAI on OCI.",
              "**OCI Generative AI Professional**: Enterprise GenAI solutions.",
              "**Oracle SQL Certified Associate**: SQL querying and database skills.",
              "**Oracle Database Foundations**: Database concepts.",
              "**Java Foundations**: Core Java programming.",
              "**Java SE Associate**: Object-oriented Java development.",
              "**Oracle APEX Developer**: Low-code web app development.",
              "**Oracle Database Administration**: Database management."
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/oracle.webp"
  },
  {
    "id": "lab-texas-instruments",
    "slug": "texas-instruments",
    "tagline": "Think Small. Build Powerful.",
    "domain": "embedded-iot",
    "name": "Texas Instruments Embedded Electronics Lab",
    "partner": "Texas Instruments",
    "summary": "A specialized lab for embedded electronics, microcontroller programming, analog and digital circuit design, and real-time systems — using Texas Instruments platforms and tools used by engineers worldwide.",
    "description": "A specialized lab for embedded electronics, microcontroller programming, analog and digital circuit design, and real-time systems — using Texas Instruments platforms and tools used by engineers worldwide.",
    "href": "/centres/texas-instruments",
    "accent": "#D9EBDD",
    "image": {
      "src": "/images/centres/texas-instruments.webp",
      "alt": "Texas Instruments Embedded Electronics Lab"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "A specialized lab for embedded electronics, microcontroller programming, analog and digital circuit design, and real-time systems — using Texas Instruments platforms and tools used by engineers worldwide."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why this lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Texas Instruments LaunchPad development boards",
              "Embedded C programming and real-time OS",
              "Analog circuit design and simulation",
              "Digital signal processing (DSP) fundamentals",
              "Low-power embedded system design",
              "Industry-grade lab equipment and tools"
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student Benefits",
        "nav": "Student benefits",
        "blocks": [
          {
            "ul": [
              "**Embedded Programming**: Real-time systems, RTOS, and firmware.",
              "**TI Ecosystem**: Hands-on with TI microcontrollers and tools.",
              "**Circuit Design**: Analog, digital, and mixed-signal systems.",
              "**Industry Readiness**: Skills aligned with semiconductor industry."
            ]
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "Embedded C Programming",
              "Microcontroller Architecture (MSP430/TM4C)",
              "Analog Circuit Design",
              "Digital Signal Processing",
              "Real-Time Operating Systems",
              "PCB Design Fundamentals"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "ul": [
              "Embedded Systems Engineer",
              "Hardware Design Engineer",
              "VLSI Design Engineer",
              "Firmware Developer",
              "DSP Engineer",
              "Systems Integration Engineer",
              "Electronics Engineer"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/texas-instruments.webp"
  },
  {
    "id": "lab-kpmg",
    "slug": "kpmg",
    "tagline": "Learn Business. Analyze Data. Lead the Future.",
    "domain": "business-finance",
    "name": "KPMG Learning & Professional Excellence Lab",
    "partner": "KPMG",
    "summary": "The KPMG Learning & Professional Excellence Lab is an industry-oriented skill development center designed to prepare students for careers in Business Analytics, Finance, Consulting, Audit, Risk Management, Data…",
    "description": "The KPMG Learning & Professional Excellence Lab is an industry-oriented skill development center designed to prepare students for careers in Business Analytics, Finance, Consulting, Audit, Risk Management, Data Analytics, Digital Transformation, and Emerging Technologies. The lab combines academic learning with industry practices to develop future-ready professionals equipped with technical, analytical, and business skills.",
    "href": "/centres/kpmg",
    "accent": "#E6D9F2",
    "image": {
      "src": "/images/centres/kpmg.webp",
      "alt": "KPMG Learning & Professional Excellence Lab"
    },
    "featured": false,
    "sections": [
      {
        "id": "vision",
        "title": "Vision",
        "nav": "Vision",
        "blocks": [
          {
            "p": "To develop industry-ready professionals with strong analytical, business, and leadership capabilities through experiential learning and industry collaboration."
          }
        ]
      },
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "The KPMG Learning & Professional Excellence Lab is an industry-oriented skill development center designed to prepare students for careers in Business Analytics, Finance, Consulting, Audit, Risk Management, Data Analytics, Digital Transformation, and Emerging Technologies. The lab combines academic learning with industry practices to develop future-ready professionals equipped with technical, analytical, and business skills."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why Students Need This Lab?",
        "nav": "Why this lab",
        "blocks": [
          {
            "p": "In today's competitive job market, organizations seek professionals who possess both technical expertise and business acumen. The KPMG Lab helps students:"
          },
          {
            "ul": [
              "Gain industry-relevant knowledge and practical skills.",
              "Understand real-world business processes and challenges.",
              "Develop analytical and problem-solving abilities.",
              "Enhance employability through industry-aligned training.",
              "Prepare for consulting, finance, analytics, and corporate careers.",
              "Earn industry-recognized certifications and credentials."
            ]
          }
        ]
      },
      {
        "id": "outcomes",
        "title": "Learning Outcomes",
        "nav": "Outcomes",
        "blocks": [
          {
            "p": "Upon successful completion of training, students will be able to:"
          },
          {
            "ul": [
              "Apply business and analytical concepts to solve real-world problems.",
              "Interpret and analyze data for decision-making.",
              "Understand risk management, audit, and compliance processes.",
              "Use business intelligence and analytics tools effectively.",
              "Demonstrate professional communication and consulting skills.",
              "Develop industry-ready competencies for corporate environments."
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student Benefits",
        "nav": "Student benefits",
        "blocks": [
          {
            "p": "**Industry Exposure**"
          },
          {
            "ul": [
              "Learning aligned with current industry practices.",
              "Exposure to real-world business case studies.",
              "Insights from industry experts and professionals."
            ]
          },
          {
            "p": "**Career Readiness**"
          },
          {
            "ul": [
              "Enhanced employability and placement opportunities.",
              "Development of consulting and analytical skills.",
              "Preparation for corporate roles and internships."
            ]
          },
          {
            "p": "**Professional Development**"
          },
          {
            "ul": [
              "Industry-recognized certifications.",
              "Leadership, communication, and teamwork skills.",
              "Exposure to business problem-solving frameworks."
            ]
          },
          {
            "p": "**Practical Learning**"
          },
          {
            "ul": [
              "Hands-on projects and case-based learning.",
              "Data-driven decision-making experience.",
              "Experience with modern business and analytics tools."
            ]
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "p": "**Business & Management**"
          },
          {
            "ul": [
              "Business Analytics",
              "Strategic Management",
              "Project Management",
              "Business Consulting Fundamentals"
            ]
          },
          {
            "p": "**Data & Analytics**"
          },
          {
            "ul": [
              "Data Analytics using Excel",
              "Power BI & Data Visualization",
              "Business Intelligence",
              "Data-Driven Decision Making"
            ]
          },
          {
            "p": "**Finance & Accounting**"
          },
          {
            "ul": [
              "Financial Analysis",
              "Audit & Assurance",
              "Risk Management",
              "Corporate Finance"
            ]
          },
          {
            "p": "**Professional Skills**"
          },
          {
            "ul": [
              "Corporate Communication",
              "Presentation & Consulting Skills",
              "Leadership Development",
              "Interview & Employability Skills"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Impact",
        "nav": "Careers",
        "blocks": [
          {
            "p": "Students can pursue careers as:"
          },
          {
            "ul": [
              "Business Analyst",
              "Data Analyst",
              "Financial Analyst",
              "Risk & Compliance Associate",
              "Audit Associate",
              "Management Consultant",
              "Business Intelligence Analyst",
              "Project Coordinator"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/kpmg.webp"
  },
  {
    "id": "lab-pearson",
    "slug": "pearson",
    "tagline": "Communicate with Confidence. Lead with Impact.",
    "domain": "communication",
    "name": "Pearson Communication Lab",
    "partner": "Pearson",
    "summary": "Communication & Professional Skills. Flagship programme: Communication & Placement Readiness.",
    "description": "The Pearson Communication Lab is a dedicated skill development centre designed to enhance students' communication, personality, and professional skills. The lab provides an interactive learning environment where students develop the confidence and competencies required for academic success, career growth, and professional excellence.",
    "href": "/centres/pearson",
    "accent": "#F6E0C8",
    "image": {
      "src": "/images/centres/pearson.webp",
      "alt": "Pearson Communication Lab"
    },
    "featured": false,
    "vision": "To empower students with communication excellence, professional confidence, and interpersonal skills essential for success in the global workplace.",
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "The Pearson Communication Lab is a dedicated skill development centre designed to enhance students' communication, personality, and professional skills. The lab provides an interactive learning environment where students develop the confidence and competencies required for academic success, career growth, and professional excellence."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why students need this lab",
        "nav": "Why this lab",
        "blocks": [
          {
            "p": "Effective communication is one of the most sought-after skills in today's professional world. The Pearson Communication Lab helps students:"
          },
          {
            "ul": [
              "Improve verbal and written communication skills",
              "Build confidence in public speaking and presentations",
              "Enhance interpersonal and teamwork abilities",
              "Prepare for interviews, group discussions, and placements",
              "Develop professional etiquette and workplace communication skills",
              "Strengthen leadership and personality development",
              "Communicate effectively in personal and professional settings"
            ]
          }
        ]
      },
      {
        "id": "outcomes",
        "title": "Learning outcomes",
        "nav": "Outcomes",
        "blocks": [
          {
            "p": "After completing training in the lab, students will be able to:"
          },
          {
            "ul": [
              "Deliver presentations with confidence and clarity",
              "Participate successfully in group discussions and interviews",
              "Demonstrate professional etiquette and workplace behavior",
              "Improve listening, speaking, reading, and writing skills",
              "Develop leadership, teamwork, and problem-solving abilities"
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student benefits",
        "nav": "Benefits",
        "blocks": [
          {
            "ul": [
              "Improved spoken and written English",
              "Better presentation and public speaking skills",
              "Increased confidence in professional interactions",
              "Placement-focused training",
              "Interview and group discussion preparation",
              "Resume building and professional communication skills",
              "Leadership and teamwork development",
              "Time management and interpersonal skills",
              "Positive attitude and professional grooming",
              "Enhanced employability and workplace readiness",
              "Improved networking and collaboration abilities",
              "Greater confidence in academic and professional environments"
            ]
          }
        ]
      },
      {
        "id": "programme",
        "title": "Courses offered",
        "nav": "Courses",
        "kind": "program",
        "groups": [
          {
            "title": "Communication Skills",
            "items": [
              "Spoken English",
              "Business Communication",
              "Professional Writing Skills",
              "Email and Workplace Communication"
            ]
          },
          {
            "title": "Personality Development",
            "items": [
              "Soft Skills Training",
              "Leadership Development",
              "Time Management",
              "Emotional Intelligence"
            ]
          },
          {
            "title": "Placement Preparation",
            "items": [
              "Group Discussion (GD) Skills",
              "Personal Interview (PI) Preparation",
              "Resume & LinkedIn Profile Building",
              "Aptitude and Employability Skills"
            ]
          },
          {
            "title": "Professional Excellence",
            "items": [
              "Presentation Skills",
              "Public Speaking",
              "Corporate Etiquette",
              "Team Building and Collaboration"
            ]
          }
        ]
      },
      {
        "id": "impact",
        "title": "Career impact",
        "nav": "Career impact",
        "blocks": [
          {
            "p": "The Pearson Communication Lab helps students become:"
          },
          {
            "ul": [
              "Confident Communicators",
              "Effective Team Members",
              "Future Leaders",
              "Industry-Ready Professionals"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/pearson.webp"
  },
  {
    "id": "lab-drone",
    "slug": "drone",
    "tagline": "Train. Research. Take Flight.",
    "domain": "robotics-automation",
    "name": "Advanced Drone Lab (Training & Research)",
    "partner": "EIT",
    "summary": "Drone design, flight simulation and autonomous operations, set up in collaboration with DGCA.",
    "description": "A dedicated training and research facility for drone design, development, flight simulation and autonomous operations. The lab provides hands-on experience with multi-rotor and fixed-wing drones, flight controllers, autonomous navigation, payload integration and virtual flying simulators for real-world application-oriented learning.",
    "href": "/centres/drone",
    "accent": "#F4D4D4",
    "image": {
      "src": "/images/centres/drone.webp",
      "alt": "Inauguration of the Advanced Drone Lab at EIT"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "A dedicated training and research facility for drone design, development, flight simulation and autonomous operations. The lab provides hands-on experience with multi-rotor and fixed-wing drones, flight controllers, autonomous navigation, payload integration and virtual flying simulators for real-world application-oriented learning."
          },
          {
            "p": "The Advanced Drone Lab (Training & Research) was inaugurated on 23 June 2026. It was established in collaboration with the Directorate General of Civil Aviation (DGCA)."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why this lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Multi-rotor and fixed-wing drone systems.",
              "Flight controller programming using ArduPilot and PX4.",
              "Virtual drone flight simulators for realistic flying experience.",
              "Autonomous navigation and mission planning.",
              "Drone payload, camera and sensor integration.",
              "FPV, GPS and telemetry systems.",
              "Drone regulations, safety and DGCA compliance."
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student benefits",
        "nav": "Benefits",
        "groups": [
          {
            "title": "Flight Systems",
            "items": [
              "Drone assembly, hardware configuration, calibration and flight control."
            ]
          },
          {
            "title": "Virtual Flight Experience",
            "items": [
              "Simulator-based flying practice, flight training and mission familiarisation."
            ]
          },
          {
            "title": "Autonomous Control",
            "items": [
              "Mission planning, GPS-based navigation and autonomous flight operations."
            ]
          },
          {
            "title": "Real-World Applications",
            "items": [
              "Practical exposure to agriculture, surveying, inspection and logistics."
            ]
          }
        ]
      },
      {
        "id": "programme",
        "title": "Courses offered",
        "nav": "Courses",
        "kind": "program",
        "blocks": [
          {
            "ul": [
              "Drone Design, Components & Assembly",
              "Flight Controller Programming (ArduPilot/PX4)",
              "Virtual Drone Flight Simulation",
              "Autonomous Navigation & Mission Planning",
              "FPV, GPS & Telemetry Systems",
              "Computer Vision and Object Detection",
              "Payload, Camera, Gimbal & Sensor Integration",
              "DGCA Regulations, Safety & Compliance",
              "Drone Applications in Agriculture and Inspection"
            ]
          }
        ]
      },
      {
        "id": "platforms",
        "title": "Technologies & platforms",
        "nav": "Platforms",
        "blocks": [
          {
            "ul": [
              "Hardware: Multi-rotor and Fixed-wing Drones | Motors | ESCs | Flight Controllers | GPS | Cameras | Sensors | Gimbals",
              "Software & Simulation: ArduPilot | PX4 | Drone Flight Simulators | Mission Planning Tools | Computer Vision Tools"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "ul": [
              "Drone Design and Development Engineer",
              "UAV Pilot and Flight Operations Specialist",
              "Drone Application and Surveying Specialist",
              "UAV Research and Development",
              "Autonomous Systems Engineer",
              "Drone Maintenance and Testing Technician",
              "GIS, Mapping and Aerial Survey Professional",
              "Precision Agriculture and Industrial Inspection Specialist"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/drone-lab.webp"
  },
  {
    "id": "lab-nasscom",
    "slug": "nasscom",
    "tagline": "Learn. Upskill. Transform.",
    "domain": "future-skills",
    "name": "NASSCOM Centre of Excellence (FutureSkills Prime Lab)",
    "partner": "NASSCOM",
    "summary": "Emerging Digital Technologies. Flagship programme: FutureSkills Prime (NASSCOM–MeitY).",
    "description": "At Echelon Institute of Technology, we are committed to preparing students for the evolving demands of the digital economy. The NASSCOM Centre of Excellence serves as a gateway to industry-recognized digital learning, enabling students to develop future-ready skills through FutureSkills Prime, India's premier technology skilling initiative. The centre bridges the gap between academic education and industry expectations by offering structured learning in emerging technologies such as Artificial Intelligence, Cloud Computing, Cybersecurity, Data Science, and Software Development. Through an industry-aligned curriculum and practical exposure, students gain the competencies required to thrive in today's technology-driven workplace.",
    "href": "/centres/nasscom",
    "accent": "#F4D4D4",
    "image": {
      "src": "/images/centres/nasscom.webp",
      "alt": "NASSCOM Centre of Excellence"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "At Echelon Institute of Technology, we are committed to preparing students for the evolving demands of the digital economy. The NASSCOM Centre of Excellence serves as a gateway to industry-recognized digital learning, enabling students to develop future-ready skills through FutureSkills Prime, India's premier technology skilling initiative."
          },
          {
            "p": "The centre bridges the gap between academic education and industry expectations by offering structured learning in emerging technologies such as Artificial Intelligence, Cloud Computing, Cybersecurity, Data Science, and Software Development. Through an industry-aligned curriculum and practical exposure, students gain the competencies required to thrive in today's technology-driven workplace."
          },
          {
            "p": "Whether your ambition is to become a Software Developer, Data Scientist, Cloud Professional, AI Engineer, or Cybersecurity Expert, the NASSCOM Centre of Excellence provides the knowledge and guidance to accelerate your career."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why NASSCOM Centre of Excellence at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "p": "The NASSCOM Centre of Excellence is designed to create an industry-focused learning ecosystem where students continuously enhance their technical capabilities while developing problem-solving and innovation skills. Students benefit from:"
          },
          {
            "ul": [
              "FutureSkills Prime Learning Platform",
              "Industry-Aligned Learning Paths",
              "Emerging Technology Training",
              "Interactive Digital Learning Modules",
              "Hands-on Technical Assignments",
              "AI & Data Science Fundamentals",
              "Cloud Technology Exposure",
              "Cybersecurity Awareness Programs",
              "Software Development Practices",
              "Innovation Challenges",
              "Faculty & Industry Mentorship",
              "Collaborative Learning Environment",
              "Modern Computing Infrastructure",
              "Career Readiness Support"
            ]
          },
          {
            "p": "The centre enables students to stay ahead of technological advancements while preparing for highly competitive careers."
          }
        ]
      },
      {
        "id": "programme",
        "title": "FutureSkills Prime Training Program",
        "nav": "Training programme",
        "kind": "program",
        "blocks": [
          {
            "p": "The FutureSkills Prime Program is designed to equip students with multidisciplinary digital skills that are in high demand across industries. The curriculum emphasizes practical understanding, industry relevance, and continuous skill enhancement. Students receive training in:"
          },
          {
            "ul": [
              "Artificial Intelligence Fundamentals",
              "Cloud Computing Concepts",
              "Cybersecurity Essentials",
              "Data Science & Analytics",
              "Software Development Fundamentals",
              "Programming Principles",
              "Data Visualization",
              "Digital Transformation",
              "Automation Concepts",
              "Emerging Technology Trends",
              "Professional Problem Solving",
              "Innovation & Design Thinking",
              "Agile Development Basics",
              "Industry Best Practices",
              "Career Development Skills"
            ]
          },
          {
            "p": "The program provides learners with a comprehensive understanding of modern technologies through guided learning and practical implementation."
          }
        ]
      },
      {
        "id": "curriculum",
        "title": "Official FutureSkills Prime Learning Path",
        "nav": "Curriculum",
        "blocks": [
          {
            "p": "The training follows FutureSkills Prime, India's flagship digital skilling initiative jointly supported by NASSCOM and the Ministry of Electronics & Information Technology (MeitY). The course includes:"
          },
          {
            "ul": [
              "Artificial Intelligence",
              "Cloud Computing",
              "Cybersecurity",
              "Data Science",
              "Software Development",
              "Programming Fundamentals",
              "Data Analytics",
              "Emerging Digital Technologies",
              "Innovation & Design Thinking",
              "Professional Skill Development",
              "Practical Assessments",
              "Industry-Oriented Projects",
              "Digital Skill Badges",
              "Capstone Project"
            ]
          },
          {
            "p": "Students build technical expertise through structured learning pathways while applying concepts to real-world scenarios."
          }
        ]
      },
      {
        "id": "skills",
        "title": "Skills you will develop",
        "nav": "Skills",
        "blocks": [
          {
            "p": "Upon successful completion of the program, students will be able to:"
          },
          {
            "ul": [
              "Understand emerging digital technologies",
              "Apply AI and Data Science concepts to practical problems",
              "Explain cloud computing architecture and services",
              "Recognize cybersecurity risks and mitigation techniques",
              "Develop software using modern programming practices",
              "Analyze and interpret data effectively",
              "Think critically and solve business challenges",
              "Collaborate in multidisciplinary technology teams",
              "Build an industry-ready project portfolio",
              "Enhance employability with future-ready digital skills"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "p": "The NASSCOM Centre of Excellence prepares students for a broad range of technology careers, including:"
          },
          {
            "ul": [
              "Software Developer",
              "AI Associate",
              "Data Analyst",
              "Data Science Associate",
              "Cloud Support Engineer",
              "Cybersecurity Analyst",
              "Technology Consultant",
              "Full Stack Developer",
              "Business Intelligence Associate",
              "Digital Transformation Executive",
              "IT Operations Engineer",
              "Innovation Associate"
            ]
          },
          {
            "p": "The program also provides a strong foundation for advanced certifications, internships, higher education, and careers in emerging technologies."
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Other certification programmes offered",
        "nav": "Certifications",
        "blocks": [
          {
            "ul": [
              "**Artificial Intelligence**: AI foundations.",
              "**Cloud Computing**: Cloud technologies.",
              "**Cybersecurity**: Cyber defense.",
              "**Data Science**: Analytics and ML.",
              "**Software Development**: Programming practices.",
              "**Generative AI**: LLMs and GenAI.",
              "**Prompt Engineering**: Effective prompting.",
              "**Python Programming**: Python development.",
              "**Machine Learning**: ML algorithms.",
              "**Full Stack Development**: Frontend and backend.",
              "**Java Programming**: Core Java.",
              "**Salesforce**: CRM platform.",
              "**RPA**: Automation.",
              "**UI/UX Design**: User experience.",
              "**Blockchain**: Distributed ledger.",
              "**IoT**: Connected devices.",
              "**DevOps**: Automation and CI/CD.",
              "**Digital Marketing**: SEO and marketing."
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/nasscom.webp"
  },
  {
    "id": "lab-salesforce",
    "slug": "salesforce",
    "tagline": "Humans & Agents Drive Customer Success Together",
    "domain": "business-finance",
    "name": "Salesforce Centre of Excellence (CRM & Cloud Innovation Lab)",
    "partner": "Salesforce",
    "summary": "CRM, Cloud & Business Automation. Flagship programme: Salesforce Trailhead – Admin & Platform.",
    "description": "At Echelon Institute of Technology, we understand that every successful business today runs on customer relationships, connected data, and intelligent automation. The Salesforce Centre of Excellence (CRM & Cloud Innovation Lab) has been established to equip students with practical knowledge of the world's leading Customer Relationship Management (CRM) platform and the cloud technologies that power modern enterprises. Built around Salesforce Trailhead, Salesforce's official free learning platform, the centre introduces students to CRM fundamentals, platform administration, low-code app building, business process automation, and AI-powered customer experiences. Through guided modules, hands-on Trailhead Playgrounds, and real-world business scenarios, students learn how organizations use Salesforce to manage sales, service, and marketing at scale.",
    "href": "/centres/salesforce",
    "accent": "#CFE7EC",
    "image": {
      "src": "/images/centres/salesforce.webp",
      "alt": "Salesforce Centre of Excellence"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "At Echelon Institute of Technology, we understand that every successful business today runs on customer relationships, connected data, and intelligent automation. The Salesforce Centre of Excellence (CRM & Cloud Innovation Lab) has been established to equip students with practical knowledge of the world's leading Customer Relationship Management (CRM) platform and the cloud technologies that power modern enterprises."
          },
          {
            "p": "Built around Salesforce Trailhead, Salesforce's official free learning platform, the centre introduces students to CRM fundamentals, platform administration, low-code app building, business process automation, and AI-powered customer experiences. Through guided modules, hands-on Trailhead Playgrounds, and real-world business scenarios, students learn how organizations use Salesforce to manage sales, service, and marketing at scale."
          },
          {
            "p": "Whether you aspire to become a Salesforce Administrator, Developer, Business Analyst, or CRM Consultant, the Salesforce Centre of Excellence provides the ideal platform to launch a career in one of the fastest-growing technology ecosystems."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why Salesforce Lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "p": "The Salesforce Centre of Excellence provides an industry-oriented learning environment where students experience how global businesses manage customers, automate processes, and make data-driven decisions on the cloud. Students gain access to:"
          },
          {
            "ul": [
              "Salesforce Trailhead Learning Platform",
              "Hands-on Trailhead Playgrounds & Developer Orgs",
              "CRM Fundamentals & Business Processes",
              "Sales Cloud and Service Cloud Exposure",
              "Low-Code App Building",
              "Business Process Automation with Flow",
              "Reports & Dashboards",
              "Data Security & Access Control",
              "AI-Powered CRM & Agentforce Awareness",
              "Industry-Based Case Studies",
              "Superbadge & Project-Based Learning",
              "Faculty Mentorship & Career Guidance",
              "Modern Computing Infrastructure",
              "High-Speed Internet Connectivity"
            ]
          },
          {
            "p": "The centre emphasizes business understanding alongside technical skill, helping students see how technology directly drives customer success and business growth."
          }
        ]
      },
      {
        "id": "programme",
        "title": "Salesforce Platform Training Program",
        "nav": "Training programme",
        "kind": "program",
        "blocks": [
          {
            "p": "The Salesforce Platform Training Program introduces students to CRM concepts and the Salesforce platform through a structured, beginner-friendly curriculum. The training balances conceptual understanding with practical configuration and development. Students receive comprehensive training in:"
          },
          {
            "ul": [
              "Introduction to CRM & Cloud Computing",
              "Salesforce Platform Fundamentals",
              "Navigating the Salesforce Ecosystem",
              "Objects, Fields & Relationships",
              "Data Modeling & Data Management",
              "User Management & Security Model",
              "Business Process Automation with Flow",
              "Reports, Dashboards & Analytics",
              "Sales Cloud Fundamentals",
              "Service Cloud Fundamentals",
              "Lightning App Builder",
              "Apex & Lightning Web Components (Introduction)",
              "AI in CRM & Agentforce Basics",
              "Salesforce Best Practices",
              "Certification Preparation"
            ]
          },
          {
            "p": "The curriculum follows Salesforce's recommended Trailhead learning paths and prepares students for both certification and real-world CRM projects."
          }
        ]
      },
      {
        "id": "curriculum",
        "title": "Official Salesforce Trailhead Learning Path",
        "nav": "Curriculum",
        "blocks": [
          {
            "p": "Training is delivered using Salesforce Trailhead, the official learning platform where students earn badges, complete trails and superbadges, and prepare for globally recognized Salesforce certifications. The course includes:"
          },
          {
            "ul": [
              "Salesforce Platform Basics",
              "CRM Essentials",
              "Admin Beginner & Intermediate Trails",
              "Data Security & Sharing",
              "Flow Builder & Process Automation",
              "Lightning Experience Customization",
              "Reports & Dashboards for Business Insight",
              "App Customization & Deployment",
              "Developer Beginner Trail",
              "AI Fundamentals & Agentforce",
              "Trailhead Badges & Superbadges",
              "Mock Certification Assessments",
              "Real-World Business Scenarios",
              "Capstone Project"
            ]
          },
          {
            "p": "Students build a verified Trailhead profile of badges and projects that showcases their skills to recruiters and employers."
          }
        ]
      },
      {
        "id": "skills",
        "title": "Skills you will develop",
        "nav": "Skills",
        "blocks": [
          {
            "p": "Upon successful completion of the Salesforce program, students will be able to:"
          },
          {
            "ul": [
              "Understand CRM principles and how businesses manage customer relationships",
              "Navigate and configure the Salesforce platform confidently",
              "Design data models using objects, fields, and relationships",
              "Manage users, profiles, permissions, and data security",
              "Automate business processes using Salesforce Flow",
              "Build reports and dashboards for data-driven decisions",
              "Create custom apps using low-code tools",
              "Understand the role of AI and Agentforce in modern CRM",
              "Apply Salesforce best practices to real business scenarios",
              "Prepare confidently for Salesforce certification examinations"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "p": "The Salesforce Centre of Excellence opens pathways to a wide range of roles in the global Salesforce ecosystem, including:"
          },
          {
            "ul": [
              "Salesforce Administrator",
              "Salesforce Developer",
              "CRM Consultant",
              "Salesforce Business Analyst",
              "Platform App Builder",
              "Salesforce Functional Consultant",
              "CRM Analyst",
              "Business Process Automation Specialist",
              "Customer Success Associate",
              "Salesforce Support Engineer",
              "Technology Consultant",
              "Software Engineer"
            ]
          },
          {
            "p": "The program also serves as the first step toward advanced Salesforce certifications, internships with Salesforce partner companies, and long-term careers as Salesforce Consultants and Architects."
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Other certification programmes offered",
        "nav": "Certifications",
        "blocks": [
          {
            "ul": [
              "**Salesforce Certified Administrator**: Platform configuration and management.",
              "**Salesforce Platform App Builder**: Low-code custom app development.",
              "**Salesforce Platform Developer I**: Apex and Lightning Web Components.",
              "**Salesforce AI Associate**: AI fundamentals in CRM.",
              "**Salesforce Agentforce Specialist**: Building AI agents with Agentforce.",
              "**Salesforce Business Analyst**: Requirements and process design.",
              "**Sales Cloud Consultant**: Sales automation solutions.",
              "**Service Cloud Consultant**: Customer service solutions.",
              "**Marketing Cloud Email Specialist**: Email marketing and journeys.",
              "**Data Cloud Consultant**: Unified customer data."
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/salesforce.webp"
  },
  {
    "id": "lab-embedded-systems",
    "slug": "embedded-systems",
    "tagline": "Design. Simulate. Deploy.",
    "domain": "embedded-iot",
    "name": "Embedded System Design & Simulation Lab",
    "partner": "EIT",
    "summary": "Embedded hardware-software design with VHDL, open-source EDA tools, MATLAB/Simulink and Texas Instruments kits.",
    "description": "A dedicated laboratory for designing, modelling and simulating embedded hardware-software systems using VHDL, open-source circuit design tools, MATLAB/Simulink and Texas Instruments development kits.",
    "href": "/centres/embedded-systems",
    "accent": "#CFE7EC",
    "image": {
      "src": "/images/centres/embedded-systems.webp",
      "alt": "Embedded System Design & Simulation Lab"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "A dedicated laboratory for designing, modelling and simulating embedded hardware-software systems using VHDL, open-source circuit design tools, MATLAB/Simulink and Texas Instruments development kits."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why this lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Electronic circuit design and simulation.",
              "VHDL programming and digital logic design.",
              "FPGA-based system development.",
              "MATLAB/Simulink system modelling.",
              "Hands-on experimentation with Texas Instruments development kits.",
              "Hardware-software integration and testing."
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student benefits",
        "nav": "Benefits",
        "groups": [
          {
            "title": "Simulation Tools",
            "items": [
              "Practical experience with KiCad, LTspice and other open-source EDA tools."
            ]
          },
          {
            "title": "VHDL & FPGA Design",
            "items": [
              "Digital logic design, hardware description and FPGA fundamentals."
            ]
          },
          {
            "title": "MATLAB & Simulink",
            "items": [
              "Mathematical modelling, system analysis and simulation."
            ]
          },
          {
            "title": "Hardware Development",
            "items": [
              "Hands-on experimentation using Texas Instruments development kits."
            ]
          }
        ]
      },
      {
        "id": "platforms",
        "title": "Software & hardware platforms",
        "nav": "Platforms",
        "blocks": [
          {
            "ul": [
              "Software: KiCad | LTspice | Qucs-S | MATLAB | Simulink | VHDL",
              "Hardware: Texas Instruments Development Kits | FPGA Platforms | Electronic Prototyping Kits"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/embedded-systems-lab.webp"
  },
  {
    "id": "lab-global-investment",
    "slug": "global-investment",
    "tagline": "Simulate Markets. Master Finance. Lead Corporations.",
    "domain": "business-finance",
    "name": "Global Investment Banking & Trading Lab",
    "summary": "A simulated trading floor delivering hands-on exposure to investment banking, capital markets, corporate finance, equity research, and portfolio strategy — enhanced with MBA/BBA Finance and Strategic Management…",
    "description": "A simulated trading floor delivering hands-on exposure to investment banking, capital markets, corporate finance, equity research, and portfolio strategy — enhanced with MBA/BBA Finance and Strategic Management curriculum to prepare students for leadership roles in global financial institutions.",
    "href": "/centres/global-investment",
    "accent": "#F6E0C8",
    "image": {
      "src": "/images/centres/global-investment.webp",
      "alt": "Global Investment Banking & Trading Lab"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "A simulated trading floor delivering hands-on exposure to investment banking, capital markets, corporate finance, equity research, and portfolio strategy — enhanced with MBA/BBA Finance and Strategic Management curriculum to prepare students for leadership roles in global financial institutions."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why this lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Simulated trading floor with live market data feeds",
              "Investment banking deal structuring (M&A, IPOs)",
              "Equity research and 3-statement financial modelling",
              "MBA-integrated: Financial Management, Corporate Finance, Strategy",
              "BBA-integrated: Financial Management, Business Strategy, Operations",
              "Portfolio management and performance analysis"
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student Benefits",
        "nav": "Student benefits",
        "blocks": [
          {
            "ul": [
              "**Investment Banking**: M&A, IPOs, deal structuring, and capital markets.",
              "**MBA/BBA Finance**: Corporate Finance, Financial Management, Strategy.",
              "**Financial Modelling**: DCF, LBO, comparable company analysis, Excel.",
              "**Career Readiness**: Resume, interviews, and placement for finance roles."
            ]
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "Investment Banking Fundamentals",
              "Financial Management & Corporate Finance",
              "Equity Research & Valuation",
              "Strategic Management",
              "Capital Markets & Portfolio Management",
              "Financial Modelling with Excel",
              "Compliance & Regulatory Framework"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "ul": [
              "Investment Banker",
              "Equity Research Analyst",
              "Credit Analyst",
              "Financial Analyst",
              "Corporate Finance Executive",
              "Portfolio Manager",
              "Financial Advisor"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/global-investment-lab.webp"
  },
  {
    "id": "lab-ai-business-analytics",
    "slug": "ai-business-analytics",
    "tagline": "Powered by JP Morgan & Bloomberg | MBA & BBA Integrated",
    "domain": "ai-data",
    "name": "AI-Powered Business Analytics Lab",
    "summary": "A finance-technology lab applying AI and advanced analytics to financial markets, business intelligence, and data-driven decision-making — powered by JP Morgan and Bloomberg frameworks, with the MBA/BBA curriculum…",
    "description": "A finance-technology lab applying AI and advanced analytics to financial markets, business intelligence, and data-driven decision-making — powered by JP Morgan and Bloomberg frameworks, with the MBA/BBA curriculum fully integrated to develop analytically strong, business-ready professionals.",
    "href": "/centres/ai-business-analytics",
    "accent": "#F4D4D4",
    "image": {
      "src": "/images/centres/ai-business-analytics.webp",
      "alt": "AI-Powered Business Analytics Lab"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "A finance-technology lab applying AI and advanced analytics to financial markets, business intelligence, and data-driven decision-making — powered by JP Morgan and Bloomberg frameworks, with the MBA/BBA curriculum fully integrated to develop analytically strong, business-ready professionals."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why this lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Bloomberg terminal concepts and financial data analysis",
              "AI/ML models for business forecasting and valuation",
              "Power BI, Tableau, and business intelligence dashboards",
              "MBA-integrated Business Analytics and Data Science curriculum",
              "BBA-integrated Data Visualization and Digital Workplace tools",
              "Real-time market data interpretation and quantitative modelling"
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student Benefits",
        "nav": "Student benefits",
        "blocks": [
          {
            "ul": [
              "**Business Analytics**: Data analytics, BI tools, Power BI, and AI for managers.",
              "**MBA/BBA Curriculum**: Business Analytics, AI for Business, Data Science, Cloud.",
              "**Financial Analytics**: Bloomberg data, financial APIs, and market analysis.",
              "**Certifications**: Business Analytics, Power BI, Data Analytics, AI, Cloud."
            ]
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "Business Analytics Fundamentals",
              "AI & ML for Business",
              "Bloomberg Data & Market Analytics",
              "Power BI & Data Visualization",
              "Business Intelligence & Reporting",
              "Financial Analytics with Python",
              "Cloud Computing for Business"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "ul": [
              "Business Analyst",
              "BI Analyst",
              "FinTech Product Manager",
              "Data Analyst",
              "Quantitative Analyst",
              "Financial Analyst",
              "Risk Analyst"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/ai-business-analytics-lab.webp"
  },
  {
    "id": "lab-robotics-iot",
    "slug": "robotics-iot",
    "tagline": "Connect Devices. Automate the World.",
    "domain": "embedded-iot",
    "name": "Robotics & IoT Innovation Lab",
    "partner": "EIT",
    "summary": "Robotics, IoT, embedded systems and automation for intelligent, connected devices.",
    "description": "A hands-on lab combining Robotics, Internet of Things (IoT), embedded systems, and automation — enabling students to build intelligent,connected devices and robotic systems for real-world applications.",
    "href": "/centres/robotics-iot",
    "accent": "#D9EBDD",
    "image": {
      "src": "/images/centres/robotics-iot.webp",
      "alt": "Robotics & IoT Innovation Lab"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "A hands-on lab combining Robotics, Internet of Things (IoT), embedded systems, and automation — enabling students to build intelligent,connected devices and robotic systems for real-world applications."
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student benefits",
        "nav": "Benefits",
        "groups": [
          {
            "title": "Hardware Skills",
            "items": [
              "Microcontrollers, sensors, and circuit design."
            ]
          },
          {
            "title": "Robotics Fundamentals",
            "items": [
              "Motor control, kinematics, and automation."
            ]
          },
          {
            "title": "IoT Development",
            "items": [
              "Connected devices and cloud-integrated systems."
            ]
          },
          {
            "title": "Project Portfolio",
            "items": [
              "Build real smart-systems and robotics projects."
            ]
          }
        ]
      },
      {
        "id": "programme",
        "title": "Courses offered",
        "nav": "Courses",
        "kind": "program",
        "blocks": [
          {
            "ul": [
              "**Microcontroller Programming (Arduino)**: Embedded basics.",
              "**Raspberry Pi & Linux for IoT**: Linux-based IoT systems.",
              "**Sensor Integration & Interfacing**: Hardware-software integration.",
              "**IoT Cloud Platforms**: AWS IoT, Azure IoT, Thingspeak.",
              "**Robotic Systems Design**: Mechanical + electrical + software.",
              "**Industrial IoT & Automation**: SCADA, PLC, factory automation.",
              "**IoT Security Fundamentals**: Secure device communication."
            ]
          }
        ]
      },
      {
        "id": "why",
        "title": "Why this lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Microcontroller and microprocessor programming",
              "IoT sensor networks and smart device design",
              "Robotic arm and mobile robot prototyping",
              "MQTT, Node-RED, and IoT cloud platforms",
              "Embedded C/C++ and Python for hardware",
              "Real-world automation and smart systems projects"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "ul": [
              "IoT Developer",
              "Automation Engineer",
              "Systems Integration Engineer",
              "Embedded Systems Engineer",
              "Hardware Developer",
              "Smart Device Developer",
              "Robotics Engineer"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/robotics-iot-lab.webp"
  },
  {
    "id": "lab-digital-marketing-studio",
    "slug": "digital-marketing-studio",
    "tagline": "Create. Publish. Amplify. Grow.",
    "domain": "business-finance",
    "name": "Digital Marketing & Media Studio",
    "summary": "A professional studio for content creation, social media strategy, digital campaigns, SEO, and performance marketing — fully integrated with MBA/BBA Marketing Management, Digital Marketing, and Business Communication…",
    "description": "A professional studio for content creation, social media strategy, digital campaigns, SEO, and performance marketing — fully integrated with MBA/BBA Marketing Management, Digital Marketing, and Business Communication curriculum to develop industry-ready marketing professionals.",
    "href": "/centres/digital-marketing-studio",
    "accent": "#D9EBDD",
    "image": {
      "src": "/images/centres/digital-marketing-studio.webp",
      "alt": "Digital Marketing & Media Studio"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "A professional studio for content creation, social media strategy, digital campaigns, SEO, and performance marketing — fully integrated with MBA/BBA Marketing Management, Digital Marketing, and Business Communication curriculum to develop industry-ready marketing professionals."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why this lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Professional content creation and media production studio",
              "Social media management: LinkedIn, Instagram, YouTube, X",
              "SEO, SEM, Google Ads, and performance marketing",
              "MBA-integrated: Marketing Management, Brand Strategy, Product Management",
              "BBA-integrated: Digital Marketing, Business Communication, Marketing",
              "Analytics, GA4, Meta Pixel, and campaign reporting"
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student Benefits",
        "nav": "Student benefits",
        "blocks": [
          {
            "ul": [
              "**Digital Marketing**: SEO, social media, paid ads, email, and analytics.",
              "**MBA/BBA Marketing**: Marketing Management, Brand, Product, and Strategy.",
              "**Content & Media**: Photo, video, copywriting, and brand storytelling.",
              "**Certifications**: Digital Marketing, Google Ads, Meta, SEO, Content."
            ]
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "Marketing Management",
              "Digital Marketing Fundamentals",
              "Social Media Marketing",
              "Google Ads & Performance Marketing",
              "SEO & Content Marketing",
              "Brand Management & Product Marketing",
              "Analytics & Reporting (GA4, Meta)"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "ul": [
              "Digital Marketing Manager",
              "Content Creator",
              "Business Development Manager",
              "Brand Manager",
              "SEO Specialist",
              "Marketing Manager",
              "Product Manager"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/digital-marketing-studio.webp"
  },
  {
    "id": "lab-orangewood",
    "slug": "orangewood",
    "tagline": "Empowering Future Innovators in Robotics, AI, and Intelligent Automation.",
    "domain": "robotics-automation",
    "name": "Orangewood Robotics & AI Innovation Lab",
    "partner": "Orangewood",
    "summary": "Robotics & Intelligent Automation. Flagship programme: Robotics, ROS & Computer Vision.",
    "description": "The Orangewood Robotics & AI Innovation Lab provides students with hands-on experience in Robotics, Artificial Intelligence (AI), Machine Learning, Computer Vision, Robot Operating System (ROS), and Industrial Automation. Equipped with advanced robotic platforms and industry-oriented training, the lab bridges the gap between academic learning and real-world applications.",
    "href": "/centres/orangewood",
    "accent": "#E6D9F2",
    "image": {
      "src": "/images/centres/orangewood.webp",
      "alt": "Orangewood Robotics & AI Innovation Lab"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "The Orangewood Robotics & AI Innovation Lab provides students with hands-on experience in Robotics, Artificial Intelligence (AI), Machine Learning, Computer Vision, Robot Operating System (ROS), and Industrial Automation. Equipped with advanced robotic platforms and industry-oriented training, the lab bridges the gap between academic learning and real-world applications."
          }
        ]
      },
      {
        "id": "features",
        "title": "Key features",
        "nav": "Key features",
        "blocks": [
          {
            "ul": [
              "Humanoid Robots and Mobile AI Robots",
              "NVIDIA Jetson-based AI Platforms",
              "Quadruped and Collaborative Robotic Systems",
              "Robot Operating System (ROS) Training",
              "AI, Computer Vision, and Automation Projects",
              "Industry-Aligned Curriculum and Workshops",
              "AI-Powered Robotics Projects"
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student benefits",
        "nav": "Benefits",
        "blocks": [
          {
            "ul": [
              "Hands-on learning with advanced robotic systems",
              "Exposure to industry-standard AI and automation technologies",
              "Opportunities for live projects, internships, and research",
              "Industry-recognized training and certifications",
              "Enhanced employability in Robotics, AI, and Automation domains"
            ]
          }
        ]
      },
      {
        "id": "outcomes",
        "title": "Learning outcomes",
        "nav": "Outcomes",
        "blocks": [
          {
            "p": "Students will be able to:"
          },
          {
            "ul": [
              "Program and control robotic systems",
              "Develop AI and Computer Vision applications",
              "Work with ROS and autonomous robotic platforms",
              "Build real-world automation and intelligent system projects",
              "Apply robotics and AI concepts to solve practical problems"
            ]
          }
        ]
      },
      {
        "id": "programme",
        "title": "Courses offered",
        "nav": "Courses",
        "kind": "program",
        "blocks": [
          {
            "ul": [
              "Introduction to Robotics",
              "Robot Operating System (ROS)",
              "Artificial Intelligence & Machine Learning",
              "Computer Vision",
              "Autonomous Navigation",
              "Industrial Robotics & Automation"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "ul": [
              "Robotics Engineer",
              "AI/ML Engineer",
              "Automation Engineer",
              "Computer Vision Developer",
              "ROS Developer",
              "Embedded Systems Engineer"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/robotics-ai-lab.webp"
  },
  {
    "id": "lab-corporate-board-room",
    "slug": "corporate-board-room",
    "tagline": "Think Strategically. Negotiate Powerfully. Lead Decisively.",
    "domain": "business-finance",
    "name": "Corporate Boardroom & Leadership Studio",
    "summary": "A simulated boardroom for executive communication, strategic decision-making, negotiation, and leadership — fully integrated with MBA/BBA curriculum in Organizational Behaviour, Strategic Management, HRM, and…",
    "description": "A simulated boardroom for executive communication, strategic decision-making, negotiation, and leadership — fully integrated with MBA/BBA curriculum in Organizational Behaviour, Strategic Management, HRM, and Operations to develop well-rounded corporate leaders.",
    "href": "/centres/corporate-board-room",
    "accent": "#F6E0C8",
    "image": {
      "src": "/images/centres/corporate-board-room.webp",
      "alt": "Corporate Boardroom & Leadership Studio"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "A simulated boardroom for executive communication, strategic decision-making, negotiation, and leadership — fully integrated with MBA/BBA curriculum in Organizational Behaviour, Strategic Management, HRM, and Operations to develop well-rounded corporate leaders."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why this lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Simulated boardroom for realistic corporate practice",
              "Corporate negotiation, conflict resolution, and deal-making",
              "MBA-integrated: Organizational Behaviour, HRM, Strategic Management",
              "BBA-integrated: Management Principles, Operations, Business Strategy",
              "Leadership development, design thinking, and innovation management",
              "Crisis management and scenario-based decision-making"
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student Benefits",
        "nav": "Student benefits",
        "blocks": [
          {
            "ul": [
              "**Leadership Skills**: Executive presence, influence, and authority.",
              "**Negotiation**: Tactics, BATNA, conflict resolution, deal-closing.",
              "**MBA/BBA Management**: Org Behaviour, HRM, Operations, Strategy.",
              "**Certifications**: Leadership, Business Strategy, Management, Consulting."
            ]
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "Organizational Behaviour & HRM",
              "Strategic Management & Business Consulting",
              "Operations Management & Project Management",
              "Corporate Negotiation & Communication",
              "Leadership Development Programme",
              "Design Thinking & Innovation Management",
              "Crisis Management & Decision Making"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "ul": [
              "Operations Manager",
              "Strategy Analyst",
              "Management Trainee",
              "HR Manager",
              "Project Coordinator",
              "Corporate Affairs Executive",
              "Business Consultant"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/corporate-board-room.webp"
  },
  {
    "id": "lab-startup-hub",
    "slug": "startup-hub",
    "tagline": "Ideate. Build. Launch. Grow.",
    "domain": "future-skills",
    "name": "Startup & Entrepreneurship Innovation Hub",
    "summary": "An incubation hub for aspiring entrepreneurs to ideate, validate, prototype, and launch real ventures — integrated with MBA/BBA curriculumin Entrepreneurship, Business Strategy, Innovation Management, and Business…",
    "description": "An incubation hub for aspiring entrepreneurs to ideate, validate, prototype, and launch real ventures — integrated with MBA/BBA curriculumin Entrepreneurship, Business Strategy, Innovation Management, and Business Economics to build both startup founders and intrapreneurs.",
    "href": "/centres/startup-hub",
    "accent": "#F4D4D4",
    "image": {
      "src": "/images/centres/startup-hub.webp",
      "alt": "Startup & Entrepreneurship Innovation Hub"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "An incubation hub for aspiring entrepreneurs to ideate, validate, prototype, and launch real ventures — integrated with MBA/BBA curriculumin Entrepreneurship, Business Strategy, Innovation Management, and Business Economics to build both startup founders and intrapreneurs."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why this lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Structured startup ideation and lean validation framework",
              "Business Model Canvas, MVP, and prototype development",
              "MBA-integrated: Business Economics, Strategic Management, Innovation",
              "BBA-integrated: Entrepreneurship, Business Systems, Business Strategy",
              "Pitch deck creation and Shark Tank-style investor presentations",
              "Mentorship from entrepreneurs, advisors, and incubation support"
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student Benefits",
        "nav": "Student benefits",
        "blocks": [
          {
            "ul": [
              "**Entrepreneurship Curriculum**: MBA/BBA Entrepreneurship and Innovation.",
              "**Build & Launch**: Prototyping, MVP, lean startup, go-to-market.",
              "**Business Strategy**: MBA: Business Economics, Strategy, Consulting.",
              "**Certifications**: Entrepreneurship, Business Strategy, Leadership."
            ]
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "Entrepreneurship & Business Systems",
              "Business Strategy & Economics",
              "Business Model Design (BMC)",
              "Innovation Management & Design Thinking",
              "Product Development & MVP",
              "Pitch Deck & Investor Communication",
              "Growth Strategy & Funding Basics"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "ul": [
              "Entrepreneur",
              "Product Manager",
              "VC Analyst",
              "Startup Founder",
              "Management Trainee",
              "Innovation Consultant",
              "Business Development Manager"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/startup-hub.webp"
  },
  {
    "id": "lab-corporate-evolve",
    "slug": "corporate-evolve",
    "tagline": "Speak Well. Present Brilliantly. Lead Confidently.",
    "domain": "communication",
    "name": "Corporate Communication & Personality Development Studio",
    "summary": "A professional studio for communication excellence, public speaking, and career readiness — with the full MBA/BBA curriculum in Business Communication, Corporate Etiquette, Presentation Skills, and Placement…",
    "description": "A professional studio for communication excellence, public speaking, and career readiness — with the full MBA/BBA curriculum in Business Communication, Corporate Etiquette, Presentation Skills, and Placement Preparation integrated to make every student interview-ready and workplace-confident from day one.",
    "href": "/centres/corporate-evolve",
    "accent": "#CFE7EC",
    "image": {
      "src": "/images/centres/corporate-evolve.webp",
      "alt": "Corporate Communication & Personality Development Studio"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "A professional studio for communication excellence, public speaking, and career readiness — with the full MBA/BBA curriculum in Business Communication, Corporate Etiquette, Presentation Skills, and Placement Preparation integrated to make every student interview-ready and workplace-confident from day one."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why this lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Spoken English, business writing, and email etiquette",
              "Public speaking, presentations, and debate skills",
              "MBA-integrated: Business Communication, Corporate Etiquette, Presentation",
              "BBA-integrated: Professional Communication, Soft Skills, Personality Development",
              "Interview preparation, aptitude training, and GD practice",
              "Resume building, LinkedIn profile, and personal branding"
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student Benefits",
        "nav": "Student benefits",
        "blocks": [
          {
            "ul": [
              "**MBA/BBA Communication**: Business Communication, Corporate Etiquette.",
              "**Public Speaking & Confidence**: Presentations, debate, and executive presence.",
              "**Placement Preparation**: Resume, interview, GD, aptitude, and career counselling.",
              "**Certifications**: Professional Communication, Leadership, Soft Skills."
            ]
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "Business Communication",
              "Corporate Etiquette & Professional Grooming",
              "Presentation & Public Speaking Skills",
              "Career Readiness: Resume & LinkedIn",
              "Group Discussion & Interview Preparation",
              "Critical Thinking & Problem Solving"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "ul": [
              "Corporate Communicator",
              "Training & Development Specialist",
              "PR Executive",
              "Business Development Executive",
              "HR Executive",
              "Brand Ambassador",
              "Customer Success Manager"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/corporate-evolve.webp"
  },
  {
    "id": "lab-fintech-banking",
    "slug": "fintech-banking",
    "tagline": "Reimagine Finance. Digitise Banking. Build FinTech.",
    "domain": "business-finance",
    "name": "FinTech & Digital Banking Innovation Center",
    "summary": "An innovation center for digital payments, blockchain, neobanking, open banking APIs, and digital transformation of financial services — integrated with MBA/BBA curriculum in Digital Business, FinTech Fundamentals,…",
    "description": "An innovation center for digital payments, blockchain, neobanking, open banking APIs, and digital transformation of financial services — integrated with MBA/BBA curriculum in Digital Business, FinTech Fundamentals, and Business Automation to create well-rounded FinTech-ready professionals.",
    "href": "/centres/fintech-banking",
    "accent": "#D9EBDD",
    "image": {
      "src": "/images/centres/fintech-banking.webp",
      "alt": "FinTech & Digital Banking Innovation Center"
    },
    "featured": false,
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "nav": "Overview",
        "blocks": [
          {
            "p": "An innovation center for digital payments, blockchain, neobanking, open banking APIs, and digital transformation of financial services — integrated with MBA/BBA curriculum in Digital Business, FinTech Fundamentals, and Business Automation to create well-rounded FinTech-ready professionals."
          }
        ]
      },
      {
        "id": "why",
        "title": "Why this lab at Echelon?",
        "nav": "Why this lab",
        "blocks": [
          {
            "ul": [
              "Digital payments, UPI ecosystem and payment gateways",
              "Blockchain, cryptocurrency, and DeFi fundamentals",
              "Open banking APIs, PSD2, and account aggregation",
              "MBA-integrated: Digital Transformation, Business Automation",
              "BBA-integrated: IT Essentials, Digital Workplace, Cloud Computing",
              "RegTech, KYC, AML, and compliance automation"
            ]
          }
        ]
      },
      {
        "id": "benefits",
        "title": "Student Benefits",
        "nav": "Student benefits",
        "blocks": [
          {
            "ul": [
              "**FinTech Ecosystem**: Payments, lending, InsurTech, WealthTech, RegTech.",
              "**MBA/BBA Digital Business**: Digital Transformation, Cloud, Automation.",
              "**Blockchain & Digital Assets**: DLT, smart contracts, tokenisation.",
              "**Certifications**: FinTech, Cloud Computing, Digital Banking, Blockchain."
            ]
          }
        ]
      },
      {
        "id": "certifications",
        "title": "Courses Offered",
        "nav": "Courses",
        "blocks": [
          {
            "ul": [
              "FinTech Fundamentals",
              "Digital Payments & UPI Ecosystem",
              "Blockchain & Cryptocurrency",
              "Cloud Computing for Banking",
              "Business Automation & Digital Transformation",
              "Open Banking & API Finance",
              "RegTech & Compliance Automation",
              "PSD2, OAuth, financial data"
            ]
          }
        ]
      },
      {
        "id": "careers",
        "title": "Career Opportunities",
        "nav": "Careers",
        "blocks": [
          {
            "ul": [
              "FinTech Analyst",
              "Blockchain Developer",
              "Product Manager (FinTech)",
              "Business Analyst",
              "Digital Banking Executive",
              "Digital Transformation Executive",
              "RegTech Consultant"
            ]
          }
        ]
      }
    ],
    "logo": "/images/partners/fintech-banking-centre.webp"
  }
];
