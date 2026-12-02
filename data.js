/**
 * plaksha.cv — Editorial Portfolio Data (Plaksha Sharma)
 * --------------------------------------------------------
 * Deduplicated from all resumes. Structured for:
 * - Tactile Stamp Entry & Skill Confetti Notes
 * - Interactive Desk Objects & Chaos/Clean Hero
 * - 2x2 Pastel Case-Study Grid (Metrics + Visual Previews)
 * - 2-Page Interactive Journal (Path, Research, Certs & All Skills)
 */

window.PORTFOLIO_DATA = {
  domain: "plaksha.cv",
  name: "Plaksha Sharma",
  shortName: "Plaksha",
  monogram: "PS",
  roleLine: "CS (AI/ML) Engineer · Full-Stack & Web3 · Founder @ NAT",
  location: "Jammu, India",
  email: "learnwithplaksha@gmail.com",
  github: "https://github.com/plakshaa",
  linkedin: "https://www.linkedin.com/in/plaksha",

  heroHeadlinePre: "I engineer systems & craft experiences that feel ",
  heroHeadlineHighlight: "effortless.",
  heroSub:
    "CS & AI/ML (8.1 CGPA) · Full-Stack & Web3 Builder · Founder @ NAT · IEEE Xplore Author · SheFi Scholar (S13)",

  // Skill banknotes / confetti tossed on stamp entry & skill clicks
  skillBills: [
    { label: "C++", code: "CPP-99", value: "1000", bg: "#E9F8F0", border: "#10B981", ink: "#065F46" },
    { label: "PYTHON", code: "PYT-31", value: "500", bg: "#EAF4FF", border: "#3B82F6", ink: "#1E3A8A" },
    { label: "REACT.JS", code: "RCT-19", value: "1000", bg: "#F2ECFF", border: "#8B5CF6", ink: "#4C1D95" },
    { label: "NEXT.JS", code: "NXT-15", value: "1000", bg: "#F2ECFF", border: "#7C3AED", ink: "#3B0764" },
    { label: "NODE.JS", code: "NOD-22", value: "1000", bg: "#E9F8F0", border: "#059669", ink: "#064E3B" },
    { label: "SOLIDITY", code: "SOL-01", value: "1000", bg: "#FFF6DB", border: "#D97706", ink: "#78350F" },
    { label: "XRPL", code: "XRP-88", value: "1000", bg: "#FFEBF3", border: "#EC4899", ink: "#831843" },
    { label: "DSA & OS", code: "CS-101", value: "1000", bg: "#EAF4FF", border: "#2563EB", ink: "#1E40AF" },
    { label: "FIGMA & UI/UX", code: "UX-24", value: "500", bg: "#FFEBF3", border: "#DB2777", ink: "#831843" },
    { label: "LEADERSHIP", code: "LDR-01", value: "1000", bg: "#FFF6DB", border: "#B45309", ink: "#78350F" },
    { label: "DATA ANALYTICS", code: "DAT-90", value: "500", bg: "#FFF1E6", border: "#EA580C", ink: "#7C2D12" },
    { label: "COMMUNICATION", code: "COM-50", value: "500", bg: "#F2ECFF", border: "#9333EA", ink: "#581C87" },
  ],

  // Tactile Desk Props around the Hero (Chaos vs Clean mode!)
  deskProps: [
    { id: "nat", emoji: "🌿", title: "NAT Nonprofit", note: "+30% project success · Founder & CEO", posChaos: [8, 22], posClean: [4, 24], action: "case", target: "exp-nat" },
    { id: "github", emoji: "G", isLetter: true, color: "#10B981", title: "GitHub", note: "Hi! Peek at TrustPay, CharmCaster & APIs", posChaos: [15, 72], posClean: [4, 62], action: "friend", target: "github" },
    { id: "figma", emoji: "🎨", title: "Figma & UI/UX", note: "Wireframes, prototypes & user flows", posChaos: [82, 20], posClean: [88, 24], action: "skills" },
    { id: "linkedin", emoji: "in", isLetter: true, color: "#3B82F6", title: "LinkedIn", note: "Tell me more about yourself — let's connect!", posChaos: [85, 68], posClean: [88, 62], action: "friend", target: "linkedin" },
    { id: "ieee", emoji: "📄", title: "IEEE Xplore", note: "Published AI accessibility research (Feb 2025)", posChaos: [22, 84], posClean: [12, 78], action: "case", target: "edu-ieee-paper" },
    { id: "mail", emoji: "@", isLetter: true, color: "#EC4899", title: "Email Sprite", note: "learnwithplaksha@gmail.com", posChaos: [75, 84], posClean: [84, 78], action: "friend", target: "email" },
    { id: "coffee", emoji: "☕", title: "Fuel", note: "Researching blockchain multitenancy & Spanish", posChaos: [11, 46], posClean: [5, 43], action: "journal" },
    { id: "bills", emoji: "💸", title: "Skill Currency", note: "Click to toss skill banknotes!", posChaos: [86, 44], posClean: [88, 43], action: "rain" },
  ],

  friends: {
    github: {
      glyph: "G",
      name: "GitHub",
      handle: "github.com/plakshaa",
      url: "https://github.com/plakshaa",
      color: "#10B981",
      greeting: "Hi! I'm GitHub — want to explore Plaksha's TrustPay, CharmCaster, and RBAC backend code?",
      cta: "Open github.com/plakshaa",
    },
    linkedin: {
      glyph: "in",
      name: "LinkedIn",
      handle: "linkedin.com/in/plaksha",
      url: "https://www.linkedin.com/in/plaksha",
      color: "#2563EB",
      greeting: "Hey! Tell me more about yourself — or connect with Plaksha on LinkedIn!",
      cta: "Open linkedin.com/in/plaksha",
    },
    email: {
      glyph: "@",
      name: "Email",
      handle: "learnwithplaksha@gmail.com",
      url: "mailto:learnwithplaksha@gmail.com",
      copy: "learnwithplaksha@gmail.com",
      color: "#DB2777",
      greeting: "Hi! Drop a hello directly to learnwithplaksha@gmail.com.",
      cta: "Copy & Email",
    },
  },

  // 2x2 Featured Case Studies (Pranav metric numbers + Smriti pastel cards + Konica editorial craft)
  caseStudies: [
    {
      id: "proj-trustpay",
      index: "01 / 04",
      cardTheme: "theme-lavender",
      accent: "#7C3AED",
      metricHero: "Days → Sec",
      title: "TrustPay — Blockchain Payment Platform",
      org: "XRPL · Next.js · GTM Strategy · Mar 2025",
      summary:
        "Architected an instant cross-border Web3 payment platform integrating XRP Ledger (XRPL) and XRPL Hooks smart contracts, paired with multi-crypto wallet custody and merchant go-to-market execution.",
      highlights: [
        "Integrated XRPL Hooks (smart contracts) for automated transaction validation and asset tokenization",
        "Built a responsive Next.js & Tailwind CSS financial dashboard with JWT auth supporting XRP, ETH, BTC, USDT & USDC",
        "Designed Figma user flows and qualified 20+ e-commerce merchants plus 3 digital wallet partner discussions",
      ],
      stats: [
        { k: "Settlement", v: "Seconds" },
        { k: "GTM Pipeline", v: "20+ Merch" },
        { k: "Wallets", v: "3 Leads" },
      ],
      tags: ["Next.js", "TypeScript", "XRPL", "XRPL Hooks", "Node.js", "Express.js", "MongoDB", "JWT", "GTM Strategy"],
      link: "https://github.com/plakshaa",
      previewType: "fintech",
    },
    {
      id: "proj-charmcaster",
      index: "02 / 04",
      cardTheme: "theme-rose",
      accent: "#DB2777",
      metricHero: "On-Chain ID",
      title: "CharmCaster — Farcaster Dating Mini App",
      org: "Farcaster Frames · WalletConnect · 2025",
      summary:
        "Pioneered a privacy-preserving decentralized dating mini app inside Farcaster Frames with passwordless WalletConnect login, stateless Node.js + TypeScript frame APIs, and social-graph matchmaking.",
      highlights: [
        "Integrated WalletConnect for decentralized identity & session security without traditional credentials",
        "Engineered a stateless Node.js & TypeScript backend powering interactive Next.js + Tailwind frames on Vercel",
        "Leveraged Farcaster's social graph for organic viral discovery and intent-based matchmaking",
      ],
      stats: [
        { k: "Login", v: "Walletless" },
        { k: "Runtime", v: "Frames" },
        { k: "Backend", v: "Stateless TS" },
      ],
      tags: ["Farcaster Frames", "WalletConnect", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Vercel"],
      link: "https://github.com/plakshaa",
      previewType: "social",
    },
    {
      id: "proj-backend-platform",
      index: "03 / 04",
      cardTheme: "theme-sky",
      accent: "#2563EB",
      metricHero: "JWT + RBAC",
      title: "Scalable Backend for Online Course Platform",
      org: "Node.js · Express.js · MySQL · Apr 2025",
      summary:
        "Engineered a security-first REST API suite powering course management, user enrollment, progress tracking, and role-based access control for admin and learner accounts.",
      highlights: [
        "Implemented JWT authentication and Role-Based Access Control (RBAC) across admin & learner endpoints",
        "Hardened endpoints with bcrypt password hashing, SQL injection prevention, and strict input validation",
        "Structured SQL schemas, .env config, and API token management for clean production deployment",
      ],
      stats: [
        { k: "Auth", v: "JWT + RBAC" },
        { k: "Hashing", v: "bcrypt" },
        { k: "Database", v: "MySQL" },
      ],
      tags: ["Node.js", "Express.js", "MySQL", "RESTful APIs", "JWT", "bcrypt", "SQLi Defense", "RBAC"],
      link: "https://github.com/plakshaa",
      previewType: "code",
    },
    {
      id: "exp-nat",
      index: "04 / 04",
      cardTheme: "theme-mint",
      accent: "#059669",
      metricHero: "+30% Impact",
      title: "NAT — Wildlife & Environmental Tech Nonprofit",
      org: "Founder & CEO · Jul 2023 – Present",
      summary:
        "Founded and scaled a tech-driven public goods nonprofit from 0 to launch—combining community user research, Figma MVP prototyping, website launch, budget management, and brand strategy.",
      highlights: [
        "Increased project success rates by 30% through program evaluations, resource allocation & budget management",
        "Led end-to-end UX/Product lifecycle: user personas, wireframes, interactive Figma prototypes & MVP web launch",
        "Directed brand strategy, content campaigns, and multi-channel community outreach",
      ],
      stats: [
        { k: "Success Rate", v: "+30%" },
        { k: "Product", v: "Figma -> Live" },
        { k: "Focus", v: "Public Goods" },
      ],
      tags: ["Leadership", "Nonprofit Mgmt", "Budgeting", "Figma", "User Research", "Product Roadmap", "Creative Strategy"],
      previewType: "nature",
    },
  ],

  // Compact Archive / Additional Highlights (MERN Internship, IEEE Leadership, Bits of Tomorrow, IEEE Paper)
  archiveHighlights: [
    {
      id: "exp-internship",
      badge: "Internship · Jul–Aug 2024",
      title: "Full Stack MERN Developer Intern — Programming Pathshala",
      org: "Noida, UP",
      metricHero: "MERN Stack",
      summary:
        "Designed and developed a responsive, scalable MERN web app using React Hooks, component architecture, state management, RESTful Node/Express APIs, MongoDB, and Git workflows.",
      highlights: [
        "Built accessible, modern UI components with React.js and CSS frameworks",
        "Engineered and consumed RESTful APIs with Node.js, Express.js & MongoDB",
      ],
      stats: [
        { k: "Frontend", v: "React.js" },
        { k: "Backend", v: "Node / Express" },
        { k: "DB", v: "MongoDB" },
      ],
      tags: ["React.js", "JavaScript (ES6+)", "Node.js", "Express.js", "MongoDB", "HTML5", "CSS3", "Git"],
    },
    {
      id: "exp-ieee-sec",
      badge: "Leadership · Jan 2023 – Dec 2024",
      title: "Secretary (2024) & Public Rep / Treasurer (2023) — IEEE SB MIET",
      org: "IEEE Student Branch, Jammu",
      metricHero: "-65% Conflicts",
      summary:
        "Progression from Public Representative & Treasurer to Secretary—cutting scheduling conflicts by 65%, improving meeting efficiency by 35%, boosting decision speed by 50%, lifting community engagement by 40%, lifting completion by 50%, and reducing financial discrepancies by 15%.",
      highlights: [
        "Secretary (2024): Stakeholder & conference ops (-65% conflicts, +35% efficiency, +50% faster decisions)",
        "Treasurer & Public Rep (2023): Transparent finances (-15% discrepancies, +40% engagement, +50% project completion)",
      ],
      stats: [
        { k: "Conflicts", v: "-65%" },
        { k: "Engagement", v: "+40%" },
        { k: "Completion", v: "+50%" },
      ],
      tags: ["Project Management", "Vendor Coordination", "Financial Reporting", "Budgeting", "PRDs & Agendas", "Stakeholder Ops"],
    },
    {
      id: "edu-ieee-paper",
      badge: "IEEE Xplore · Feb 2025",
      title: "Empowering Education: AI in Supporting Students with Disabilities",
      org: "Published on IEEE Xplore",
      metricHero: "Published",
      summary:
        "Peer-reviewed IEEE research paper exploring how Artificial Intelligence enhances educational accessibility via speech-to-text, intelligent tutoring systems, and personalized learning platforms.",
      highlights: [
        "Evaluated assistive AI solutions for learners with mental, visual, and hearing impairments",
      ],
      stats: [
        { k: "Publisher", v: "IEEE Xplore" },
        { k: "Topic", v: "Assistive AI" },
        { k: "Year", v: "2025" },
      ],
      tags: ["Foundational AI/ML", "Technical Writing", "User-Centered Design", "Data Analytics"],
    },
    {
      id: "proj-bits-of-tomorrow",
      badge: "Content & Web3 · Ongoing",
      title: "\"Bits of Tomorrow\" Series & Web3 Ecosystem Contributor",
      org: "SheFi S13 · Dev3Pack · ETHGlobal · Devconnect",
      metricHero: "Story + Web3",
      summary:
        "Creator of 'Bits of Tomorrow' simplifying emerging tech via audience-tested scripts & storytelling, alongside active SheFi Season 13 scholarship and Dev3Pack/ETHGlobal/Devconnect workshops.",
      highlights: [
        "Scriptwriting, content marketing, and engagement-driven iteration on complex tech",
        "Facilitating technical developer onboarding & founder/VC research in Web3",
      ],
      stats: [
        { k: "Fellowship", v: "SheFi S13" },
        { k: "Series", v: "Bits of Tomorrow" },
        { k: "Events", v: "ETHGlobal" },
      ],
      tags: ["Creative Strategy", "Scriptwriting", "Storytelling", "Content Marketing", "Ethereum", "Public Speaking"],
    },
  ],

  // Path / Timeline Table (Pranav style)
  path: [
    { role: "Founder & CEO", org: "NAT (Tech Nonprofit)", period: "Jul 2023 – Present", highlight: "+30% project success · Figma MVP" },
    { role: "Full Stack MERN Intern", org: "Programming Pathshala", period: "Jul – Aug 2024", highlight: "React.js · Node.js · MongoDB" },
    { role: "Secretary", org: "IEEE SB MIET", period: "Jan – Dec 2024", highlight: "-65% conflicts · +35% efficiency" },
    { role: "Public Rep & Treasurer", org: "IEEE SB MIET", period: "Jan – Dec 2023", highlight: "+40% engagement · -15% discrepancies" },
    { role: "SheFi Scholar (S13) & Dev3Pack", org: "Ethereum Ecosystem", period: "Feb 2025 – Present", highlight: "DeFi · Smart Contracts · Workshops" },
    { role: "B.E. CSE (AI/ML Specialization)", org: "MIET Jammu", period: "Nov 2022 – Jun 2026", highlight: "8.1 / 10 CGPA · IEEE Paper" },
    { role: "Class 12 & 10 Distinction", org: "Wazir Janki Nath HSS", period: "Apr 2018 – May 2021", highlight: "95.8% (12th) · 92.8% (10th)" },
  ],

  // Certifications
  certifications: [
    { title: "SheFi Scholar — Season 13", issuer: "SheFi Web3 & DeFi Fellowship", tag: "Web3 · DeFi · DAOs" },
    { title: "Google Data Analytics Professional Certificate", issuer: "Google", tag: "SQL · R · Data Cleaning · Spreadsheets" },
    { title: "Tableau Business Intelligence Analyst", issuer: "Tableau", tag: "BI Dashboards · KPIs · Visual Storytelling" },
    { title: "IEEE Xplore Research Publication", issuer: "IEEE", tag: "AI in Educational Accessibility" },
  ],

  // Complete Deduplicated Master Skill Matrix (every single skill from all resumes)
  skillGroups: [
    {
      group: "Languages",
      accent: "#059669",
      items: ["C++", "Python", "Java", "JavaScript (ES6+)", "TypeScript", "SQL", "Solidity", "R", "HTML5", "CSS3"],
    },
    {
      group: "CS Fundamentals",
      accent: "#2563EB",
      items: ["Data Structures & Algorithms (DSA)", "Operating Systems (Linux/Unix Internals)", "DBMS", "Computer Networks", "OOP", "Blockchain Multitenancy Research"],
    },
    {
      group: "Full-Stack & Security",
      accent: "#7C3AED",
      items: ["React.js (Hooks & State)", "Next.js", "Tailwind CSS", "Node.js", "Express.js", "Django", "RESTful APIs", "WebSockets", "JWT Authentication", "bcrypt", "SQL Injection Prevention", "RBAC"],
    },
    {
      group: "Databases & DevOps",
      accent: "#0284C7",
      items: ["MongoDB", "MySQL", "PostgreSQL", "Prisma", "Git", "GitHub", "Vercel", "Docker"],
    },
    {
      group: "Web3 & Blockchain",
      accent: "#D97706",
      items: ["Ethereum", "Smart Contracts", "XRPL (XRP Ledger)", "XRPL Hooks", "Farcaster Frames", "WalletConnect", "Ethers.js", "Web3.js", "IPFS", "Decentralized Identity"],
    },
    {
      group: "AI/ML & Data BI",
      accent: "#EA580C",
      items: ["Foundational AI/ML", "Data Analytics", "Tableau", "Microsoft Excel", "PowerPoint", "Google Sheets"],
    },
    {
      group: "Product & UI/UX",
      accent: "#DB2777",
      items: ["Figma", "Notion", "User Research", "Wireframing", "Prototyping", "User Flows & Journey Maps", "Information Architecture", "User-Centered Design", "Usability Testing", "Product Roadmap", "PRD & User Stories", "Backlog Management", "MVP Development", "A/B Testing Concepts", "User Feedback Synthesis"],
    },
    {
      group: "Strategy, Ops & Leadership",
      accent: "#6D28D9",
      items: ["Nonprofit Management", "Budget Management", "Financial Reporting", "Grant Research", "Strategic Planning", "Go-to-Market (GTM) Strategy", "Strategic Partnerships", "Lead Generation & Pitching", "Ecosystem Growth & Community", "Market Research", "Trend & Ecosystem Analysis", "Public Policy Awareness", "Creative Strategy", "Content Marketing", "Scriptwriting", "Storytelling", "Campaign Management", "Performance Marketing", "Google/Meta Ads", "Project Management", "Vendor Coordination", "Event Planning", "Stakeholder Relations", "Technical Writing", "Public Speaking", "Team Leadership", "Cross-Functional Collaboration", "Time Management", "Communication", "Adaptability"],
    },
  ],
};
