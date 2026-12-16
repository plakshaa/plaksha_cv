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
  figmaProfile: "https://www.figma.com/@designershefi",

  heroHeadlinePre: "I engineer systems & craft experiences that feel ",
  heroHeadlineHighlight: "effortless.",
  heroSub:
    "CS & AI/ML (8.2 CGPA) · Full-Stack & Web3 Builder · UI/UX @ Sphere3Verse · Founder @ NAT · IEEE Xplore Author",

  // Skill banknotes / confetti tossed on stamp entry & skill clicks
  skillBills: [
    { label: "C++", code: "CPP-99", value: "1000", bg: "#E9F8F0", border: "#10B981", ink: "#065F46" },
    { label: "REACT.JS", code: "RCT-19", value: "1000", bg: "#F2ECFF", border: "#8B5CF6", ink: "#4C1D95" },
    { label: "NODE.JS", code: "NOD-22", value: "1000", bg: "#E9F8F0", border: "#059669", ink: "#064E3B" },
    { label: "SOLIDITY", code: "SOL-01", value: "1000", bg: "#FFF6DB", border: "#D97706", ink: "#78350F" },
    { label: "XRPL", code: "XRP-88", value: "1000", bg: "#FFEBF3", border: "#EC4899", ink: "#831843" },
    { label: "DSA & OS", code: "CS-101", value: "1000", bg: "#EAF4FF", border: "#2563EB", ink: "#1E40AF" },
    { label: "FIGMA & UI/UX", code: "UX-24", value: "500", bg: "#FFEBF3", border: "#DB2777", ink: "#831843" },
    { label: "LEADERSHIP", code: "LDR-01", value: "1000", bg: "#FFF6DB", border: "#B45309", ink: "#78350F" },
    { label: "COMMUNICATION", code: "COM-50", value: "500", bg: "#F2ECFF", border: "#9333EA", ink: "#581C87" },
  ],

  // Tactile Desk Props around the Hero (Chaos vs Clean mode!)
  deskProps: [
    { id: "nat", emoji: "🌿", title: "NAT Nonprofit", note: "+30% project success · Founder & CEO", posChaos: [8, 22], posClean: [4, 24], action: "case", target: "exp-nat" },
    { id: "github", emoji: "G", isLetter: true, color: "#10B981", title: "GitHub", note: "Hi! Peek at TrustPay, CharmCaster & APIs", posChaos: [15, 72], posClean: [4, 62], action: "friend", target: "github" },
    { id: "figma", emoji: "🎨", title: "Figma & UI/UX", note: "Sphere3Verse FST design & Figma systems", posChaos: [82, 20], posClean: [88, 24], action: "journal" },
    { id: "linkedin", emoji: "in", isLetter: true, color: "#3B82F6", title: "LinkedIn", note: "Tell me more about yourself — let's connect!", posChaos: [85, 68], posClean: [88, 62], action: "friend", target: "linkedin" },
    { id: "ieee", emoji: "📄", title: "IEEE Xplore", note: "Published AI accessibility research (Feb 2025)", posChaos: [22, 84], posClean: [12, 78], action: "case", target: "edu-ieee-paper" },
    { id: "mail", emoji: "@", isLetter: true, color: "#EC4899", title: "Email Sprite", note: "learnwithplaksha@gmail.com", posChaos: [75, 84], posClean: [84, 78], action: "friend", target: "email" },
    { id: "coffee", emoji: "☕", title: "Fuel", note: "UI/UX storytelling, design systems & Spanish", posChaos: [11, 46], posClean: [5, 43], action: "journal" },
    { id: "bills", emoji: "💧", title: "Skill Rain", note: "Click to rain sunlit skill droplets!", posChaos: [86, 44], posClean: [88, 43], action: "rain" },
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
      title: "Intern (UI & Full Stack MERN) — Programming Pathshala",
      org: "Noida, Uttar Pradesh",
      metricHero: "MERN + UI",
      summary:
        "Developed a responsive web application emphasizing intuitive user interaction, clean interface design, visual clarity, and improved information flow across web pages while collaborating with peers and deploying on GitHub.",
      highlights: [
        "Implemented UI components enhancing visual clarity, accessibility, and front-end consistency",
        "Improved information flow and layout coherence across pages, translating user needs into structured components",
        "Engineered RESTful Node.js/Express APIs with MongoDB and maintained the codebase on GitHub",
      ],
      stats: [
        { k: "Frontend", v: "React + UI" },
        { k: "Backend", v: "Node / Express" },
        { k: "DB", v: "MongoDB" },
      ],
      tags: ["React.js", "JavaScript (ES6+)", "Node.js", "Express.js", "MongoDB", "HTML5", "CSS3", "Git"],
      link: "https://github.com/plakshaa/Website-MERN",
      linkLabel: "View Website-MERN Repo",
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

  // Narrative Storyline from Resume (Inside Journal Page 01)
  journalStoryline: [
    {
      chapter: "Ch. 01 · Systems & User Flow",
      period: "2022 – Aug 2024",
      title: "Engineering Roots to Human-Centered UI",
      story:
        "Began in B.Tech CSE (AI/ML, 8.2 CGPA) at MIET Jammu. During my Jul–Aug 2024 internship at Programming Pathshala (Noida), I turned user needs into structured React components, refined layout coherence, and shipped a responsive MERN app on GitHub.",
      linkLabel: "Website-MERN Repo",
      linkUrl: "https://github.com/plakshaa/Website-MERN",
    },
    {
      chapter: "Ch. 02 · Leadership & Empathy",
      period: "2023 – 2025",
      title: "Community Storytelling, Research & NAT",
      story:
        "As IEEE SB MIET Secretary & Treasurer and Founder @ NAT, I saw how design builds trust—shipping a Figma-to-web MVP (+30% program success), publishing assistive AI research on IEEE Xplore, and crafting empathy-driven personas like Solene.",
      linkLabel: "Solene Empathy Map",
      linkUrl: "https://www.figma.com/board/OIotBABwx5F9lFVYRi4AQ7/Solene-User-Persona?node-id=0-1&t=qawlYPamPKcDMuXZ-1",
    },
    {
      chapter: "Ch. 03 · UI/UX Craft @ Sphere3Verse",
      period: "Dec 2025 – Present",
      title: "Client Websites, Design Systems & Brand Voice",
      story:
        "As Creative Intern at Sphere3Verse (Remote, UK), I led UI/UX for internal and client websites—taking the FST client website from wireframes and flows to high-fidelity Figma prototypes, building reusable UI systems, and designing X brand visuals while iterating my 2026 portfolio case study.",
      linkLabel: "FST Client Figma",
      linkUrl: "https://www.figma.com/design/JjnHgUBo9UN2GKXorNjLpj/FST-Design?node-id=0-1&t=eGYPUeyDUCvlyb3T-1",
    },
  ],

  // Detailed Journal UI/UX Case Studies (Opened via Modal without crowding Hero Grid)
  journalCaseDetails: [
    {
      id: "story-sphere3verse",
      badge: "Creative & UI/UX Internship · Dec 2025 – Mar 2026",
      title: "Sphere3Verse — Creative & UI/UX Design Intern",
      org: "Remote, United Kingdom · Figma & Notion",
      metricHero: "FST + System",
      summary:
        "Led UI/UX design initiatives for internal and client-facing websites while crafting X (Twitter) brand visuals, scalable design systems, and the complete end-to-end FST client website experience.",
      highlights: [
        "Designed the major client website for FST from initial wireframing and user flows through high-fidelity Figma prototypes and final developer handoff",
        "Built scalable design systems and reusable UI components to maintain visual and interaction consistency across multiple web projects",
        "Collaborated closely with cross-functional teams in Notion to turn business objectives into conversion-oriented, responsive digital experiences",
        "Designed and managed visual brand content for Sphere3Verse's X (Twitter) presence to drive audience alignment and community growth",
      ],
      stats: [
        { k: "Client Build", v: "FST Website" },
        { k: "Location", v: "Remote · UK" },
        { k: "Toolkit", v: "Figma · Notion" },
      ],
      tags: ["Figma", "Notion", "Design Systems", "Wireframing", "Prototyping", "Brand Storytelling", "Responsive UI"],
      link: "https://www.figma.com/design/JjnHgUBo9UN2GKXorNjLpj/FST-Design?node-id=0-1&t=eGYPUeyDUCvlyb3T-1",
      linkLabel: "Open FST in Figma",
    },
    {
      id: "story-portfolio-ux",
      badge: "UI/UX Case Study · May 2026 – Present",
      title: "Personal Portfolio — UI/UX Design Case Study",
      org: "Figma · Grid Systems · Color Psychology",
      metricHero: "Visual Story",
      summary:
        "Crafted a personal portfolio system around clean grid discipline, accessible typography, interactive component prototypes, and intentional color psychology across desktop and mobile.",
      highlights: [
        "Built modular grid layouts and accessible type hierarchy focused on scannable visual storytelling",
        "Prototyped interactive components and navigation flows in Figma with cross-device visual cohesion",
      ],
      stats: [
        { k: "Tool", v: "Figma" },
        { k: "Focus", v: "Color + Grid" },
        { k: "Status", v: "Iterating" },
      ],
      tags: ["Figma", "Information Architecture", "Color Psychology", "Responsive Design", "Prototyping"],
      link: "https://www.figma.com/design/i8nTUJ8OYRVRgglo8ExpIJ/Untitled?node-id=0-1&t=3eLQT1UIBk49ST8w-1",
      linkLabel: "Open Portfolio Figma",
    },
    {
      id: "story-empathy",
      badge: "UX Research · Feb 2026",
      title: "Personality & Empathy Mapping — Solene Persona",
      org: "FigJam · User Interviews & Journey Maps",
      metricHero: "Empathy First",
      summary:
        "Conducted qualitative interviews and observation to uncover user behaviors, motivations, and friction points—synthesizing personas, empathy maps, and journey maps in FigJam.",
      highlights: [
        "Mapped user emotions, motivations, and pain points into an actionable Solene persona & journey map",
        "Identified inclusive, user-centered design opportunities grounded in emotional resonance",
      ],
      stats: [
        { k: "Board", v: "FigJam" },
        { k: "Method", v: "Interviews" },
        { k: "Focus", v: "Inclusivity" },
      ],
      tags: ["User Research", "Empathy Mapping", "Personas", "User Journey Maps", "Figma"],
      link: "https://www.figma.com/board/OIotBABwx5F9lFVYRi4AQ7/Solene-User-Persona?node-id=0-1&t=qawlYPamPKcDMuXZ-1",
      linkLabel: "Open Solene FigJam",
    },
  ],

  // Sphere3Verse FST Spotlight + Creation Storyline (Journal Page 02)
  designSpotlight: {
    badge: "FEATURED UI/UX INTERNSHIP · REMOTE, UK",
    title: "Sphere3Verse × FST Client Website",
    period: "Dec 2025 – Mar 2026 · Tools: Figma & Notion",
    summary:
      "How I took FST from business brief to interactive Figma handoff while building reusable UI components & Sphere3Verse brand visuals:",
    steps: [
      { n: "01", title: "Brief & Strategy", desc: "Turned client goals in Notion into user journeys & brand messaging." },
      { n: "02", title: "Wireframes & Flow", desc: "Mapped intuitive navigation & responsive layout structure." },
      { n: "03", title: "Design System", desc: "Built scalable Figma components for consistent web delivery." },
      { n: "04", title: "High-Fi & Handoff", desc: "Prototyped conversion-ready UI & delivered final dev specs." },
    ],
    figmaUrl: "https://www.figma.com/design/JjnHgUBo9UN2GKXorNjLpj/FST-Design?node-id=0-1&t=eGYPUeyDUCvlyb3T-1",
    modalId: "story-sphere3verse",
  },

  // Direct UI/UX & Engineering Artifact Links (Journal Page 02)
  journalLinks: [
    {
      badge: "FIGMA DESIGN",
      title: "FST Client Website — End-to-End UI/UX",
      meta: "Sphere3Verse (UK) · Wireframes, UI system & high-fi prototype",
      url: "https://www.figma.com/design/JjnHgUBo9UN2GKXorNjLpj/FST-Design?node-id=0-1&t=eGYPUeyDUCvlyb3T-1",
      modalId: "story-sphere3verse",
    },
    {
      badge: "FIGMA CASE STUDY",
      title: "Personal Portfolio — UI/UX Exploration",
      meta: "May 2026 – Present · Clean grid, typography & interactive flows",
      url: "https://www.figma.com/design/i8nTUJ8OYRVRgglo8ExpIJ/Untitled?node-id=0-1&t=3eLQT1UIBk49ST8w-1",
      modalId: "story-portfolio-ux",
    },
    {
      badge: "FIGJAM BOARD",
      title: "Personality & Empathy Mapping (Solene)",
      meta: "Feb 2026 · User interviews, empathy map & emotional journey",
      url: "https://www.figma.com/board/OIotBABwx5F9lFVYRi4AQ7/Solene-User-Persona?node-id=0-1&t=qawlYPamPKcDMuXZ-1",
      modalId: "story-empathy",
    },
    {
      badge: "GITHUB REPO",
      title: "Programming Pathshala — Responsive UI & MERN App",
      meta: "Jul – Aug 2024 · Accessible React UI components & layout flow",
      url: "https://github.com/plakshaa/Website-MERN",
      modalId: "exp-internship",
    },
    {
      badge: "FIGMA PROFILE",
      title: "More UI/UX Explorations (@designershefi)",
      meta: "Full Figma creator workspace & visual storytelling snapshots",
      url: "https://www.figma.com/@designershefi",
    },
  ],

  // Path / Timeline Table (Pranav style + Intern & UI/UX Links)
  path: [
    {
      role: "Creative Intern (UI/UX & Brand)",
      org: "Sphere3Verse · Remote, UK",
      period: "Dec 2025 – Mar 2026",
      highlight: "FST client UI/UX, Figma design systems & X visuals",
      link: "https://www.figma.com/design/JjnHgUBo9UN2GKXorNjLpj/FST-Design?node-id=0-1&t=eGYPUeyDUCvlyb3T-1",
      linkLabel: "FST Figma",
      modalId: "story-sphere3verse",
    },
    {
      role: "Intern (UI & Full Stack MERN)",
      org: "Programming Pathshala · Noida",
      period: "Jul – Aug 2024",
      highlight: "Intuitive UI flow, React components & Node/MongoDB",
      link: "https://github.com/plakshaa/Website-MERN",
      linkLabel: "GitHub Repo",
      modalId: "exp-internship",
    },
    {
      role: "Founder & CEO (Product & UX)",
      org: "NAT (Tech Nonprofit)",
      period: "Jul 2023 – Present",
      highlight: "+30% project success · personas & Figma MVP",
      modalId: "exp-nat",
    },
    {
      role: "Secretary & Public Rep / Treasurer",
      org: "IEEE SB MIET · Jammu",
      period: "Jan 2023 – Dec 2024",
      highlight: "-65% conflicts · +35% efficiency · +40% engagement",
      modalId: "exp-ieee-sec",
    },
    {
      role: "SheFi Scholar (S13) & Dev3Pack",
      org: "Ethereum Ecosystem",
      period: "Feb 2025 – Present",
      highlight: "Web3 · DeFi · Smart contracts & workshops",
    },
    {
      role: "B.Tech CSE (AI/ML Specialization)",
      org: "MIET Jammu",
      period: "Nov 2022 – Present",
      highlight: "8.2 CGPA · Published IEEE Xplore AI Paper",
    },
    {
      role: "Senior Secondary & Class 10 Distinction",
      org: "Wazir Janki Nath HSS",
      period: "Apr 2018 – Apr 2021",
      highlight: "95.8% (12th) · 92.8% (10th)",
    },
  ],

  // Certifications (UI/UX Design, Brand & Technical Credentials)
  certifications: [
    {
      title: "GenAI For UX Designers",
      issuer: "Coursera",
      tag: "UX Strategy · Generative AI Workflows",
      url: "https://coursera.org/share/f82f83a27a0fab7589b20f96311c764d",
    },
    {
      title: "User Interface Design: Principles, Prototyping, Practices",
      issuer: "Coursera",
      tag: "UI Principles · Interactive Prototyping",
      url: "https://coursera.org/share/16e422738000600c9e31f033770ccfb8",
    },
    {
      title: "UI Design using Figma: Create a Weather App Interface",
      issuer: "Coursera",
      tag: "Figma · Mobile Interface Systems",
      url: "https://coursera.org/share/f3014431edb35f3721c386b6e3abbda9",
    },
    {
      title: "UI/UX Design with Sketch: Travel Booking App",
      issuer: "Coursera",
      tag: "Sketch · User Flows & Wireframes",
      url: "https://coursera.org/share/e3d5e8f91fdd4dceeeb9c0fafbd574ff",
    },
    {
      title: "Master The Art of Digital Marketing with Canva",
      issuer: "Coursera",
      tag: "Canva · Visual Brand Storytelling",
      url: "https://coursera.org/share/4ec3d64fa2a56b9c711edd253ba7cf54",
    },
    { title: "SheFi Scholar — Season 13", issuer: "SheFi Fellowship", tag: "Web3 · DeFi · DAOs" },
    { title: "IEEE Xplore Research Publication", issuer: "IEEE", tag: "AI in Educational Accessibility" },
    { title: "Google Data Analytics & Tableau BI Analyst", issuer: "Google & Tableau", tag: "SQL · KPIs · Visual Storytelling" },
  ],

  // In-Page Interactive Bound Journal (Opens right in #journalSection with themed flowing pages)
  journalWorld: {
    videoSrc: "assets/plaksha-journey.mp4",
    ownershipLine: "This journal is the property of Plaksha and her adventures throughout her journey.",
    pages: [
      {
        id: "intro",
        code: "01",
        theme: "theme-intro",
        label: "Property of Plaksha",
        dateTag: "Journal Flyleaf · 2022–2026",
        org: "Plaksha Sharma · Clear Specs · CS × Design × Leadership",
        headline: "Welcome inside my adventures.",
        hasVideo: true,
        summary:
          "Engineering precision, community impact, accessible AI research, and human-first UI/UX design—collected page by page inside one personal notebook.",
        highlights: [
          "Wearing clear specs and blending code, storytelling & audience insights across projects from Jammu and Noida to Remote UK.",
          "Flip smoothly across the pages to explore my development stack, people climbing together in IEEE & NAT leadership, IEEE Xplore research, and colorful UI/UX design craft.",
        ],
        metrics: [
          { v: "07 Pages", k: "Curated Story" },
          { v: "8.2 CGPA", k: "B.Tech AI/ML" },
          { v: "Sphere3Verse", k: "Creative Intern" },
        ],
        links: [],
      },
      {
        id: "development",
        code: "02",
        theme: "theme-code",
        label: "Development & Code",
        dateTag: "2022 – Aug 2024",
        org: "MIET Jammu · Programming Pathshala (Noida)",
        headline: "Development Experience & Building Clean Interfaces",
        summary:
          "Started with C++, DSA, Linux OS internals, DBMS & Computer Networks in B.Tech CSE (AI/ML, 8.2 CGPA) after 95.8% Class 12—then stepped into industry as an Intern at Programming Pathshala (Jul–Aug 2024).",
        highlights: [
          "Developed a responsive MERN web application emphasizing intuitive user interaction, clean interface design, and visual clarity.",
          "Improved information flow and layout coherence across web pages, translating real user needs into modular React UI components.",
          "Engineered RESTful Node.js/Express & MySQL APIs with JWT + RBAC authentication, bcrypt security & Git/Vercel shipping workflows.",
        ],
        metrics: [
          { v: "Jul–Aug '24", k: "MERN Intern" },
          { v: "JWT + RBAC", k: "REST Security" },
          { v: "Website-MERN", k: "GitHub Repo" },
        ],
        links: [
          { label: "Open Website-MERN Repo", url: "https://github.com/plakshaa/Website-MERN", primary: true },
        ],
        modalId: "exp-internship",
      },
      {
        id: "leadership",
        code: "03",
        theme: "theme-staircase",
        label: "Community & Leadership",
        dateTag: "Jan 2023 – Dec 2024",
        org: "Secretary & Treasurer @ IEEE SB MIET · Founder @ NAT",
        headline: "Community Management Journey: Lifting Teams Step by Step",
        summary:
          "Two transformative years scaling member trust, structured governance, financial transparency & shared momentum at IEEE SB MIET—alongside founding NAT nonprofit from 0 to launch.",
        highlights: [
          "Secretary, IEEE SB MIET (Jan–Dec 2024): Coordinated stakeholders & conferences (-65% scheduling conflicts), wrote structured agendas (+35% meeting efficiency) & decision reports (+50% decision speed).",
          "Public Rep & Treasurer (Jan–Dec 2023): Strengthened member community (+40% engagement), tightened financial compliance (-15% discrepancies) & boosted completion rates by +50%.",
          "Founder & CEO, NAT (Jul 2023–Present): Built user personas & Figma MVP -> live site (+30% program success), plus SheFi S13 & Dev3Pack Web3 community onboarding.",
        ],
        metrics: [
          { v: "-65%", k: "Conflicts" },
          { v: "+40%", k: "Engagement" },
          { v: "+50%", k: "Completion" },
        ],
        links: [],
        modalId: "exp-ieee-sec",
      },
      {
        id: "research",
        code: "04",
        theme: "theme-research",
        label: "Research Paper",
        dateTag: "Feb 2025 – Present",
        org: "Published on IEEE Xplore · MIET Accessibility & Web3 R&D",
        headline: "Research Paper Journey: AI for Accessible Education",
        summary:
          "Turning AI/ML specialization into human impact by authoring a peer-reviewed IEEE Xplore paper while researching decentralized architectures.",
        highlights: [
          "Published on IEEE Xplore (Feb 2025): 'Empowering Education: AI in Supporting Students with Disabilities'.",
          "Evaluated assistive AI pipelines—speech-to-text, intelligent tutoring systems & personalized learning tools—supporting learners with mental, visual & hearing impairments.",
          "Continuing R&D in blockchain multitenancy, programmable XRPL Hooks smart contracts (TrustPay), and Farcaster Frames decentralized identity (CharmCaster).",
        ],
        metrics: [
          { v: "IEEE Xplore", k: "Published Feb '25" },
          { v: "Assistive AI", k: "Accessibility" },
          { v: "Multitenancy", k: "Ongoing R&D" },
        ],
        links: [
          { label: "View Research & Builds on GitHub", url: "https://github.com/plakshaa", primary: false },
        ],
        modalId: "edu-ieee-paper",
      },
      {
        id: "uiux",
        code: "05",
        theme: "theme-uiux",
        label: "UI/UX & Sphere3Verse",
        dateTag: "Dec 2025 – Mar 2026",
        org: "Creative Intern · Sphere3Verse (Remote, United Kingdom)",
        headline: "UI/UX Designing Journey: Color, Systems & Client FST",
        summary:
          "Led UI/UX design initiatives for internal and client-facing websites in Figma & Notion—taking the major FST client website end-to-end while shaping Sphere3Verse's X brand visuals.",
        processSteps: [
          { n: "01", title: "Brief & Goals", desc: "Translated business needs with cross-functional teams in Notion." },
          { n: "02", title: "Flows & Wireframes", desc: "Mapped intuitive navigation & responsive desktop/mobile layouts." },
          { n: "03", title: "Design System", desc: "Built reusable Figma components for consistent multi-site UI." },
          { n: "04", title: "High-Fi Handoff", desc: "Delivered interactive prototypes & specs for the FST website." },
        ],
        highlights: [
          "Designed the major client website for FST from wireframing and user flows through high-fidelity Figma prototypes and final developer handoff.",
          "Built scalable design systems & reusable UI components so internal and client web builds stay visually cohesive.",
          "Created brand storytelling graphics and posts for Sphere3Verse's X (Twitter) presence.",
        ],
        metrics: [
          { v: "Client FST", k: "End-to-End UI/UX" },
          { v: "Remote · UK", k: "Sphere3Verse" },
          { v: "Figma + Notion", k: "Design Systems" },
        ],
        links: [
          {
            label: "Open FST Client Website in Figma",
            url: "https://www.figma.com/design/JjnHgUBo9UN2GKXorNjLpj/FST-Design?node-id=0-1&t=eGYPUeyDUCvlyb3T-1",
            primary: true,
          },
          { label: "Figma Profile (@designershefi)", url: "https://www.figma.com/@designershefi", primary: false },
        ],
        modalId: "story-sphere3verse",
      },
      {
        id: "empathy",
        code: "06",
        theme: "theme-empathy",
        label: "Empathy & Portfolio",
        dateTag: "Feb 2026 – Present",
        org: "Solene User Persona (FigJam) · Personal Portfolio Case Study",
        headline: "Empathy Mapping & Designing With Heart",
        summary:
          "Grounding interface decisions in real emotions, user observation, inclusive design thinking, and intentional color psychology.",
        highlights: [
          "Personality & Empathy Mapping (Feb 2026): Conducted qualitative user interviews & observation to create the Solene User Persona, empathy map & journey map in FigJam.",
          "Personal Portfolio UI/UX Case Study (May 2026–Present): Iterating clean modular grids, accessible typography, color psychology & interactive motion in Figma.",
          "Always exploring creativity, wellness, human behavior & learning Spanish while scaling NAT.",
        ],
        metrics: [
          { v: "Solene", k: "FigJam Empathy" },
          { v: "May 2026+", k: "Portfolio Study" },
          { v: "Inclusive", k: "Design Thinking" },
        ],
        links: [
          {
            label: "Open Portfolio Figma Case Study",
            url: "https://www.figma.com/design/i8nTUJ8OYRVRgglo8ExpIJ/Untitled?node-id=0-1&t=3eLQT1UIBk49ST8w-1",
            primary: true,
          },
          {
            label: "Open Solene Empathy Map (FigJam)",
            url: "https://www.figma.com/board/OIotBABwx5F9lFVYRi4AQ7/Solene-User-Persona?node-id=0-1&t=qawlYPamPKcDMuXZ-1",
            primary: false,
          },
        ],
        modalId: "story-portfolio-ux",
      },
      {
        id: "keepsake",
        code: "07",
        theme: "theme-keepsake",
        label: "Certs & Bookmarks",
        dateTag: "Credentials Vault",
        org: "Coursera UX · SheFi S13 · IEEE Xplore · Google & Tableau",
        headline: "Bookmarks, Verified Certificates & Sketch Links",
        summary:
          "Every verified Coursera UX & marketing credential, Figma workspace, and code repository tucked safely into the back pocket of this journal.",
        highlights: [
          "5 Coursera UI/UX & Brand Certificates: GenAI For UX Designers, UI Design Principles, Figma Weather App, Sketch Travel Booking App & Canva Digital Marketing.",
          "Honors & Technical Credentials: SheFi Scholar Season 13 Fellowship, IEEE Xplore Research Author & Google / Tableau Analytics.",
          "Direct Figma, FigJam & GitHub workspace links preserved for instant exploration.",
        ],
        metrics: [
          { v: "5 Certs", k: "Coursera UX" },
          { v: "SheFi S13", k: "Fellowship" },
          { v: "5 Links", k: "Figma + Git" },
        ],
        links: (DATA_KEEP => [
          { label: "Figma Profile (@designershefi)", url: "https://www.figma.com/@designershefi", primary: true },
        ])(),
        isVault: true,
      },
    ],
  },

  // Curated Master Skill Matrix
  skillGroups: [
    {
      group: "Languages",
      accent: "#059669",
      items: ["C++", "JavaScript (ES6+)", "SQL", "Solidity", "HTML5", "CSS3"],
    },
    {
      group: "CS Fundamentals",
      accent: "#2563EB",
      items: ["Data Structures & Algorithms (DSA)", "Operating Systems (Linux/Unix Internals)", "DBMS", "Computer Networks", "OOP", "Blockchain Multitenancy Research"],
    },
    {
      group: "Full-Stack & Security",
      accent: "#7C3AED",
      items: ["React.js (Hooks & State)", "Tailwind CSS", "Node.js", "WebSockets", "bcrypt", "SQL Injection Prevention"],
    },
    {
      group: "Databases & DevOps",
      accent: "#0284C7",
      items: ["MySQL", "Git", "GitHub", "Vercel"],
    },
    {
      group: "Web3 & Blockchain",
      accent: "#D97706",
      items: ["Ethereum", "Smart Contracts", "XRPL (XRP Ledger)", "Decentralized Identity"],
    },
    {
      group: "AI/ML & Data BI",
      accent: "#EA580C",
      items: ["Foundational AI/ML", "Tableau", "Microsoft Excel", "PowerPoint", "Google Sheets"],
    },
    {
      group: "Product & UI/UX",
      accent: "#DB2777",
      items: ["Figma", "Notion", "User Research", "Prototyping", "User-Centered Design", "Usability Testing", "A/B Testing Concepts"],
    },
    {
      group: "Strategy, Ops & Leadership",
      accent: "#6D28D9",
      items: ["Nonprofit Management", "Budget Management", "Grant Research", "Strategic Planning", "Go-to-Market (GTM) Strategy", "Strategic Partnerships", "Market Research", "Storytelling", "Project Management", "Event Planning", "Stakeholder Relations", "Technical Writing", "Public Speaking", "Team Leadership", "Time Management", "Communication"],
    },
  ],
};
