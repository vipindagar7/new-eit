// centres.centres All 27 labs, in the brochure's order. `logo` is cut from the brochure. `comingSoon: true` = no details yet (the card says so; no page). `featured: true` = the Magnificent 07 on the home page (Apple, Google, Meta, Microsoft, AWS, Tesla, NVIDIA). `sections` are { id, title, nav, kind?, blocks?: [{p} | {ul: []} | {h} | {links: []}], groups?: [{title, items: []}] }.
// Edit the values below (JSON format). The site picks up changes automatically.
export const centres = [
  {
    "id": "lab-apple",
    "slug": "apple",
    "name": "Apple Lab",
    "partner": "Apple",
    "domain": "software",
    "accent": "#CFE7EC",
    "comingSoon": true,
    "logo": "/images/partners/apple.webp",
    "featured": true
  },
  {
    "id": "lab-google",
    "slug": "google",
    "name": "Google Lab",
    "partner": "Google",
    "domain": "cloud",
    "accent": "#D9EBDD",
    "comingSoon": true,
    "logo": "/images/partners/google.webp",
    "featured": true
  },
  {
    "id": "lab-meta",
    "slug": "meta",
    "name": "Meta Lab",
    "partner": "Meta",
    "domain": "software",
    "accent": "#E6D9F2",
    "comingSoon": true,
    "logo": "/images/partners/meta.webp",
    "featured": true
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
    "name": "AWS Lab",
    "partner": "AWS",
    "domain": "cloud",
    "accent": "#F4D4D4",
    "comingSoon": true,
    "logo": "/images/partners/aws.webp",
    "featured": true
  },
  {
    "id": "lab-tesla",
    "slug": "tesla",
    "name": "Tesla Lab",
    "partner": "Tesla",
    "domain": "core-engineering",
    "accent": "#CFE7EC",
    "comingSoon": true,
    "logo": "/images/partners/tesla.webp",
    "featured": true
  },
  {
    "id": "lab-nvidia",
    "slug": "nvidia",
    "name": "NVIDIA Lab",
    "partner": "NVIDIA",
    "domain": "ai-data",
    "accent": "#D9EBDD",
    "comingSoon": true,
    "logo": "/images/partners/nvidia.webp",
    "featured": true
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
    "tagline": "Explore. Develop. Achieve.",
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
    "name": "Oracle Lab",
    "partner": "Oracle",
    "domain": "software",
    "accent": "#CFE7EC",
    "comingSoon": true,
    "logo": "/images/partners/oracle.webp",
    "featured": false
  },
  {
    "id": "lab-texas-instruments",
    "slug": "texas-instruments",
    "name": "Texas Instruments Lab",
    "partner": "Texas Instruments",
    "domain": "embedded-iot",
    "accent": "#D9EBDD",
    "comingSoon": true,
    "logo": "/images/partners/texas-instruments.webp",
    "featured": false
  },
  {
    "id": "lab-kpmg",
    "slug": "kpmg",
    "name": "KPMG Lab",
    "partner": "KPMG",
    "domain": "business-finance",
    "accent": "#E6D9F2",
    "comingSoon": true,
    "logo": "/images/partners/kpmg.webp",
    "featured": false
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
    "tagline": "Design. Fly. Explore.",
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
    "tagline": "Connect. Automate. Succeed.",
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
    "tagline": "Design. Model. Simulate.",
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
    "name": "Global Investment (Banking & Trading) Lab",
    "domain": "business-finance",
    "accent": "#F6E0C8",
    "comingSoon": true,
    "logo": "/images/partners/global-investment-lab.webp",
    "featured": false
  },
  {
    "id": "lab-ai-business-analytics",
    "slug": "ai-business-analytics",
    "name": "AI Powered Business Analytics Lab",
    "domain": "ai-data",
    "accent": "#F4D4D4",
    "comingSoon": true,
    "logo": "/images/partners/ai-business-analytics-lab.webp",
    "featured": false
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
    "name": "Digital Marketing & Media Studio",
    "domain": "business-finance",
    "accent": "#D9EBDD",
    "comingSoon": true,
    "logo": "/images/partners/digital-marketing-studio.webp",
    "featured": false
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
    "name": "Corporate Board Room (Leadership Studio)",
    "domain": "business-finance",
    "accent": "#F6E0C8",
    "comingSoon": true,
    "logo": "/images/partners/corporate-board-room.webp",
    "featured": false
  },
  {
    "id": "lab-startup-hub",
    "slug": "startup-hub",
    "name": "Startup & Entrepreneurship Innovation Hub",
    "domain": "future-skills",
    "accent": "#F4D4D4",
    "comingSoon": true,
    "logo": "/images/partners/startup-hub.webp",
    "featured": false
  },
  {
    "id": "lab-corporate-evolve",
    "slug": "corporate-evolve",
    "name": "Corporate Evolve (Communication & Personality Development)",
    "domain": "communication",
    "accent": "#CFE7EC",
    "comingSoon": true,
    "logo": "/images/partners/corporate-evolve.webp",
    "featured": false
  },
  {
    "id": "lab-fintech-banking",
    "slug": "fintech-banking",
    "name": "Fintech & Digital Banking Innovation Center",
    "domain": "business-finance",
    "accent": "#D9EBDD",
    "comingSoon": true,
    "logo": "/images/partners/fintech-banking-centre.webp",
    "featured": false
  }
];
