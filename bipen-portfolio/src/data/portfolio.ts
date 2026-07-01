// portfolio.ts — All content sourced from Bipen Khanal's CV, Medium, and GitHub
// No invented achievements. Placeholders used where data is unavailable.

export const personal = {
  name: "Bipen Khanal",
  headline: "IT Student · Cybersecurity Learner · GRC Enthusiast",
  tagline: "Building a foundation in security, one layer at a time.",
  location: "Chabahil, Kathmandu, Nepal",
  email: "khanalbipen2005@gmail.com",
  phone: "+977-9823579871",
  github: "https://github.com/Xoiklo443",
  linkedin: "https://www.linkedin.com/in/bipen-khanal-661701328/",
  medium: "https://medium.com/@woopsiee",
  bio: [
    "I'm currently in my second year of a Bachelor's in Information Technology at Model Institute of Technology, Kathmandu. Before IT, I spent two years in biology at Global School of Science — a detour that taught me I genuinely wanted to understand systems, not just memorize them.",
    "My interest in cybersecurity started with curiosity about how networks actually work and what can go wrong inside them. That led me to Linux, then to writing about it on Medium, then to a short internship at SecurityPal where I got my first real look at Governance, Risk, and Compliance work — security questionnaires, vendor assessments, compliance workflows.",
    "Right now I'm working through Linux server administration hands-on, studying for formal security certifications, and building the kind of documented learning trail that shows what I can actually do rather than just what I've taken courses on.",
  ],
};

export const education = [
  {
    institution: "Model Institute of Technology",
    degree: "Bachelor in Information Technology",
    period: "2024 – Present",
    gpa: "3.50",
    note: "Currently enrolled. Coursework includes Operating Systems, Networking, and system administration labs.",
  },
  {
    institution: "Global School of Science",
    degree: "Higher Secondary School (Biology)",
    period: "2023 – 2024",
    gpa: "3.27",
    note: null,
  },
  {
    institution: "St. Xavier's School",
    degree: "Schooling",
    period: "2012 – 2022",
    gpa: null,
    note: null,
  },
];

export const experience = [
  {
    company: "SecurityPal",
    role: "Security Analyst Intern",
    period: "Feb 2026 – Apr 2026",
    type: "Internship",
    highlights: [
      "Gained foundational knowledge of Governance, Risk, and Compliance (GRC) in cybersecurity contexts",
      "Studied industry security frameworks and organizational security posture management",
      "Developed understanding of Third-Party Risk Assessments (TPRA) and vendor security review processes",
      "Became familiar with security questionnaires, compliance workflows, and risk evaluation practices",
    ],
  },
  {
    company: "RB Travels and Tours",
    role: "Administrative Assistant",
    period: "Feb 2023 – Present",
    type: "Part-Time, Remote",
    highlights: [
      "Managed and updated client records using structured Excel-based CRM systems, maintaining data accuracy across 200+ client records",
      "Handled customer bookings, follow-ups, and communication",
      "Streamlined workflow processes by optimizing data entry methods and improving CRM usability",
    ],
  },
];

export const skills = {
  "Cybersecurity & GRC": [
    "Governance, Risk & Compliance (GRC)",
    "Third-Party Risk Assessments",
    "Security Questionnaires",
    "Compliance Workflows",
    "Security Frameworks (foundational)",
  ],
  "Linux & Networking": [
    "Linux CLI",
    "Ubuntu Server",
    "BIND9 DNS",
    "Nginx",
    "Networking Fundamentals",
    "Wi-Fi Configuration",
    "Cisco Linux Essentials",
  ],
  "Data & Productivity": [
    "Microsoft Excel (Basic to Expert)",
    "Data Entry & Cleaning",
    "Google Sheets",
    "CRM Systems",
    "Data Analysis",
    "Typing (70 WPM)",
  ],
  "Professional Skills": [
    "Technical Writing",
    "Agile Project Management",
    "Business English",
    "Communication & Presentation",
    "Time Management",
    "Critical Thinking",
  ],
  Languages: ["English (Fluent)", "Nepali (Fluent)"],
};

export const certifications = [
  { name: "Linux Essentials", issuer: "Cisco Networking Academy", year: "2024" },
  { name: "Excel Basic to Expert", issuer: "Cursa / Learnit Training", year: "2024" },
  { name: "Excel Data Analysis Complete Course", issuer: "Udemy", year: "2024" },
  { name: "Data Entry – Basic to Advanced", issuer: "Udemy", year: "2025" },
  { name: "Professional Diploma in Business English and Communications", issuer: "Udemy / MTF Institute", year: "2025" },
  { name: "Agile Project Management", issuer: "HP Life", year: "2024" },
  { name: "Effective Presentations", issuer: "HP Life", year: "2024" },
  { name: "Effective Leadership", issuer: "HP Life", year: "2024" },
  { name: "Customer Relationship Management", issuer: "HP Life", year: "2024" },
  { name: "CloudFactory Communication Essentials", issuer: "Skill Lab Pvt. Ltd", year: "2025" },
  { name: "CloudFactory Critical Thinking and Problem Solving", issuer: "Skill Lab Pvt. Ltd", year: "2025" },
  { name: "CloudFactory Communication and Collaboration", issuer: "Skill Lab Pvt. Ltd", year: "2025" },
  { name: "CloudFactory Professionalism and Work Ethics", issuer: "Skill Lab Pvt. Ltd", year: "2025" },
  { name: "CloudFactory Computer Skills for Remote Workers", issuer: "Skill Lab Pvt. Ltd", year: "2025" },
  { name: "CloudFactory Emotional Intelligence Introduction", issuer: "Skill Lab Pvt. Ltd", year: "2025" },
  { name: "Master Your Voice: Public Speaking Made Easy", issuer: "Udemy", year: "2025" },
];

export const articles = [
  {
    title: "Full Walkthrough: Setting up BIND9 DNS Server and Redirecting Client Requests On the Ubuntu Server",
    date: "Dec 14, 2025",
    url: "https://woopsiee.medium.com/full-walkthrough-setting-up-bind9-dns-server-and-redirecting-client-requests-72a974e53267",
    preview:
      "A complete hands-on guide to configuring BIND9 on Ubuntu Server, setting up forward and reverse DNS zones, and redirecting client DNS queries through a self-managed server.",
    readTime: "~8 min",
  },
  {
    title: "How I Installed Nginx and Hosted My First Website on Ubuntu: A Beginner-Friendly Guide",
    date: "Dec 7, 2025",
    url: "https://woopsiee.medium.com/how-i-installed-nginx-and-hosted-my-first-website-on-ubuntu-a-beginner-friendly-guide-414043cd6461",
    preview:
      "Step-by-step walkthrough of installing Nginx on Ubuntu, configuring server blocks, and hosting a local website — written from the perspective of someone doing it for the first time.",
    readTime: "~6 min",
  },
  {
    title: "How to Connect Ubuntu Server to Wi-Fi (Complete Step-by-Step Guide)",
    date: "Dec 6, 2025",
    url: "https://woopsiee.medium.com/how-to-connect-ubuntu-server-to-wi-fi-complete-step-by-fi-step-guide-2bbf11661020",
    preview:
      "Ubuntu Server ships without a graphical interface, which means connecting to Wi-Fi requires manual CLI configuration. This guide covers the complete process using Netplan.",
    readTime: "~5 min",
  },
  {
    title: "Learning Linux Fundamentals",
    date: "Jul 15, 2025",
    url: "https://woopsiee.medium.com/learning-linux-fundamentals-410cbe3c6d1b",
    preview:
      "Notes from the beginning of a Linux learning journey — written for anyone else starting from scratch and heading toward cybersecurity and ethical hacking.",
    readTime: "~4 min",
  },
];
