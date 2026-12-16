import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/Icons";

export const siteMetadata = {
  title: "Anil Suva",
  description: "Personal portfolio of Anil Suva, a Full-Stack Developer and IT Engineering student specializing in React, Next.js, Node.js, and modern web applications.",
  siteUrl: "https://www.anilsuva.com",
  author: "Anil Suva",
};

export const personalInfo = {
  name: "Anil Suva",
  headline: "Full-Stack Developer",
  about: "I am an IT Engineering student passionate about software development and modern web technologies. I specialize in building responsive, high-performance web applications using JavaScript, TypeScript, React, Next.js, and modern backend technologies. I enjoy solving complex problems and continuously learning new skills to improve my craft.",
  email: "suvaanil80@gmail.com", // Placeholder
  xAccount: {
    name: "X",
    handle: "@AnilSuva31",
    url: "https://x.com/AnilSuva31",
    heroText: "Check out my everyday, unscripted updates — what I'm building, breaking & learning",
    aboutText: "If you want the unscripted, day-to-day version—what I'm actively experimenting with, debugging, and shipping in real time—check out my updates on",
    cardTitle: "Check out my everyday, unscripted updates",
    cardDescription: "Raw build logs, side experiments, late-night bug hunts, and unfiltered thoughts as they happen.",
  },
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/anilsuva", // Placeholder
      icon: GithubIcon,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/anil-suva-441258290/", // Placeholder
      icon: LinkedinIcon,
    },
    {
      name: "X",
      url: "https://x.com/AnilSuva31",
      icon: XIcon,
    },
    {
      name: "Email",
      url: "mailto:suvaanil80@gmail.com", // Placeholder
      icon: Mail,
    },
  ],
};

export const education = [
  {
    degree: "B.E. / B.Tech. in Information Technology",
    school: "Government Engineering College, Bhavnagar",
    location: "Bhavnagar, Gujarat",
    startDate: "2023", // Placeholder
    endDate: "2027", // Placeholder
    description: "Focusing on software engineering, data structures, algorithms, and web technologies.",
  },
];

export type SkillCategory = "Languages" | "Frontend" | "Backend & DB" | "DevOps & Tools";

export interface SkillItem {
  name: string;
  icon: string;
  category: SkillCategory;
  note: string;
  invertDark?: boolean;
}

export interface ArchitectureLayer {
  layer: string;
  title: string;
  detail: string;
}

export interface CatalogGroup {
  name: string;
  items: {
    name: string;
    modes: string;
    summary: string;
  }[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  highlightBadge: string;
  tagline: string;
  description: string;
  technologies: string[];
  matchedSkills: string[];
  metrics: string[];
  architectureFlow: ArchitectureLayer[];
  engineeringHighlights: string[];
  catalogTabLabel?: string;
  catalogGroups?: CatalogGroup[];
  clonePrompt: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const skills: SkillItem[] = [
  { name: "C++", category: "Languages", note: "Core data structures, algorithms & competitive problem solving", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
  { name: "JavaScript", category: "Languages", note: "ES6+, async flows, browser APIs & full-stack scripting", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", category: "Languages", note: "Strict end-to-end typing across Next.js frontends, pure game engines & Node APIs", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "Python", category: "Languages", note: "Backend scripting, automation & algorithmic problem solving", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "HTML5", category: "Frontend", note: "Semantic markup, Canvas/WebGL hosting & accessible UI structure", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { name: "CSS3", category: "Frontend", note: "Responsive layouts, safe-area mobile viewports & hardware-accelerated animations", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { name: "Tailwind", category: "Frontend", note: "Tailwind CSS v4 utility systems and custom dark-mode design tokens", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "React", category: "Frontend", note: "React 19 interactive interfaces, custom hooks & lazy-loaded plugin components", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Next.js", category: "Frontend", note: "Next.js 16 App Router, Server/Client boundaries, Turbopack & dynamic OG metadata", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", invertDark: true },
  { name: "Node.js", category: "Backend & DB", note: "Event-driven APIs, WebSocket servers & real-time push notification services", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "Express", category: "Backend & DB", note: "RESTful API backends, auth middleware, CORS security & rate limiting", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg", invertDark: true },
  { name: "MongoDB", category: "Backend & DB", note: "Document schemas, transactional wallet records & donor geo/city queries", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
  { name: "PostgreSQL", category: "Backend & DB", note: "Relational schema design, indexing & transactional SQL data modeling", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "Prisma", category: "Backend & DB", note: "Type-safe database migrations, query building & relational modeling", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg", invertDark: true },
  { name: "Docker", category: "DevOps & Tools", note: "Containerized services, reproducible environments & deployment workflows", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "Git", category: "DevOps & Tools", note: "Branching workflows, clean commit history & monorepo collaboration", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { name: "GitHub", category: "DevOps & Tools", note: "Open-source repositories, version control & CI/deployment triggers", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg", invertDark: true },
];

export const projects: ProjectItem[] = [
  {
    slug: "omniplay",
    title: "OmniPlay",
    highlightBadge: "15 Live Games · WS",
    tagline: "Mobile-first multiplayer & 60 FPS arcade web platform",
    description: "A mobile-first web gaming platform hosting 15 live board, card, and 60 FPS arcade games. Built with a cartridge plugin engine, pure TypeScript game reducers, Alpha-Beta Minimax AI bots, and authoritative Fastify WebSocket real-time multiplayer.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Phaser 4",
      "Fastify",
      "WebSockets",
      "Zod",
      "Tailwind CSS",
      "Minimax AI",
    ],
    matchedSkills: ["JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind", "React", "Next.js", "Node.js", "Git", "GitHub"],
    metrics: ["15 Live Games", "Phaser 4 + React", "Fastify /ws", "Alpha-Beta AI"],
    architectureFlow: [
      {
        layer: "Platform Shell",
        title: "GameContainer & HUD",
        detail: "Unified lifecycle (pre-game -> config -> playing -> finished), PauseModal, turn glow & pooled Web Audio SoundManager.",
      },
      {
        layer: "Cartridge Layer",
        title: "GAME_MANIFESTS + CARTRIDGE_MAP",
        detail: "React.lazy cartridges wrapping pure framework-free TS reducers, Web Worker AI (Connect Four), and dynamic Phaser 4 engines.",
      },
      {
        layer: "Multiplayer Server",
        title: "Fastify 5 /ws + GameAdapter",
        detail: "Zod-validated (32KB cap) JSON WebSocket protocol, token-bucket rate limits, 6-char rooms, 32-byte tokens & authoritative validation.",
      },
    ],
    engineeringHighlights: [
      "Cartridge Plugin Pattern keeps the platform shell decoupled via a shared GameHostProps / IGameController contract.",
      "Board game rules live in zero-dependency TypeScript reducers reused identically across UI, Web Workers, and backend adapters.",
      "Authoritative anti-cheat: hidden per-player hand projection in UNO No Mercy and server-side BFS seal-off checks in Wall Maze.",
      "Per-game lifecycle resilience: 30s reconnect grace for 2P games; immediate disconnect removal + 2-min AFK kick timer in UNO No Mercy.",
      "Mobile-first 60 FPS execution: strict 100dvh lock, touch-action: none, DPR clamped to 2.0, and deterministic WebGL teardown.",
    ],
    catalogTabLabel: "15-Game Lineup",
    catalogGroups: [
      {
        name: "Board & Card Games (7 — React DOM / SVG)",
        items: [
          {
            name: "UNO No Mercy",
            modes: "Online-Only · 2–6 Players",
            summary: "168-card edition (+2, +4, Wild +6/+10, Color Roulette, Discard All, Skip Everyone, 7/0 swaps, Mercy Rule), custom host lobby rules, clockwise turn seating, hidden hands & 2m AFK kick.",
          },
          {
            name: "Chain Reaction",
            modes: "Local 2P · vs Bot · Online 2P",
            summary: "6x8 orb grid exploding at critical mass (2/3/4) in cascading enemy-converting waves with Alpha-Beta Minimax bot.",
          },
          {
            name: "Wall Maze (Quoridor)",
            modes: "Local 2P · vs Bot · Online 2P",
            summary: "9x9 race with 10 walls/player, strict BFS seal-off validation, BFS AI & mobile preview-to-confirm wall placement.",
          },
          {
            name: "Tic-Tac-Toe",
            modes: "Local 2P · vs Bot · Online 2P",
            summary: "Alpha-Beta Minimax AI across 3 calibrated difficulty tiers.",
          },
          {
            name: "Connect Four",
            modes: "Local 2P · vs Bot · Online 2P",
            summary: "Off-main-thread Web Worker Minimax AI paired with smooth disc drop physics.",
          },
          {
            name: "Checkers",
            modes: "Local 2P · vs Bot · Online 2P",
            summary: "8x8 draughts featuring forced multi-jumps, king promotions, and Minimax AI.",
          },
          {
            name: "Dots & Boxes",
            modes: "Local 2P · vs Bot · Online 2P",
            summary: "5x5 dot grid with bonus box-capture turns and chain-heuristic AI.",
          },
        ],
      },
      {
        name: "Arcade Games (7 — Phaser 4 WebGL/Canvas & React)",
        items: [
          {
            name: "Brick Blast",
            modes: "Phaser 4 · Local / Bot / Online 2P",
            summary: "Fast-paced breakout duel with power-ups and procedural brick layouts.",
          },
          {
            name: "Ping Pong",
            modes: "Phaser 4 · Local / Bot / Online 2P",
            summary: "Top-down table tennis featuring swipe slice shots and Magnus curve spin physics.",
          },
          {
            name: "Knife Thrower",
            modes: "Phaser 4 · Local 2P · vs Bot",
            summary: "Head-to-head spinning trunk timing duel with variable rotation speed profiles.",
          },
          {
            name: "Star Catcher",
            modes: "Phaser 4 · Local / Bot / Online 2P",
            summary: "Zero-gravity space dogfight with screen wrap, black hole gravity wells & drifting asteroids.",
          },
          {
            name: "Dodge Arena",
            modes: "Phaser 4 · Local / Bot / Online 2P",
            summary: "Seeded PRNG survival hazard waves combining lasers, falling strikes, and bouncing orbs.",
          },
          {
            name: "Mini Golf Duel",
            modes: "Phaser 4 · Local / Bot / Online 2P",
            summary: "Drag-to-aim physics across 3 distinct courses with bank shots and course hazards.",
          },
          {
            name: "Typing Race",
            modes: "React DOM/SVG · Online 2P",
            summary: "Real-time WPM and accuracy sprint rendered on a live dual-lane race track.",
          },
        ],
      },
      {
        name: "Utility & Upcoming Pipeline",
        items: [
          {
            name: "Spin Wheel (Live)",
            modes: "React DOM/SVG · Group Picker",
            summary: "Custom participant wheel with smooth deceleration physics and boundary tick audio.",
          },
          {
            name: "Staged & Planned Titles",
            modes: "Roadmap",
            summary: "Light Fingers (built HTML5 Canvas multi-touch reflex duel staged for release), plus Chess and Archery planned.",
          },
        ],
      },
    ],
    clonePrompt: "Explain OmniPlay's cartridge plugin architecture, multiplayer anti-cheat, and 15-game lineup.",
    githubUrl: "https://github.com/AnilSuva/games-frontend",
    liveUrl: "https://games.anilsuva.com",
  },
  {
    slug: "padhle",
    title: "PadhLe",
    highlightBadge: "GTU PYQ · Visualizers",
    tagline: "Multi-Subject GTU PYQ Interactive Study Platform",
    description: "An interactive, syllabus-aligned engineering exam preparation web platform for Gujarat Technological University (GTU) students, featuring topic-wise study notes, live KaTeX math rendering, interactive SVG algorithm visualizers, repeated-question analytics, and mark-calibrated previous-year model answers. Built with a modular multi-subject registry and lazy-loaded subject bundles so new subjects plug in cleanly.",
    technologies: [
      "React 19",
      "TypeScript",
      "React Router",
      "Vite 8",
      "Tailwind CSS v4",
      "KaTeX",
      "Custom SVG",
      "Lucide React",
      "Vercel",
    ],
    matchedSkills: ["JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind", "React", "Git", "GitHub"],
    metrics: ["27.8 kB Entry", "75 GTU PYQs", "11 SVG Simulators", "React.lazy + Vite 8"],
    architectureFlow: [
      {
        layer: "Registry Shell",
        title: "React 19 + React Router",
        detail: "27.8 kB entry bundle with nested deep-linkable routes, Ctrl+K quick search, Dark/Light themes & Vercel SPA rewrites.",
      },
      {
        layer: "Subject Bundles",
        title: "React.lazy + Rollup Chunks",
        detail: "Modular multi-subject registry lazy-loading topic notes, KaTeX math, multi-filter PYQ bank & Revision Hub on demand.",
      },
      {
        layer: "Simulators & State",
        title: "Custom SVG + localStorage",
        detail: "11 step-by-step algorithm visualizers, ResizeObserver sticky-header scrolling & subject-scoped persistence with key migration.",
      },
    ],
    engineeringHighlights: [
      "Multi-Subject Architecture: Scalable subject registry with React.lazy code splitting (27.8 kB entry bundle), Rollup vendor chunking, and nested deep-linkable routes with Vercel SPA fallback (vercel.json).",
      "Exam-Focused Content Engine: Mapped 75 GTU Previous Year Questions (2023–2025) across 6 chapters, 30 exam-relevant topics, and 26 repeated/similar question clusters for Data Compression (3171615).",
      "Interactive Algorithm Visualizers: Custom React + SVG step-by-step simulators for Huffman & Minimum-Variance Trees, FGK Adaptive Huffman (\"aardvark\"), Arithmetic Coding, LZ77, LZ78/LZW, BWT, MTF, CALIC GAP, JPEG-LS MED, Sardinas–Patterson UDC, and LBG.",
      "Rich Study UX: Ctrl+K quick topic search, multi-filter question bank, consolidated Revision Hub, ResizeObserver smooth section scrolling below sticky headers, and subject-scoped localStorage progress tracking.",
    ],
    catalogTabLabel: "Visualizers & Exam Bank",
    catalogGroups: [
      {
        name: "Algorithm Visualizers (React + SVG)",
        items: [
          {
            name: "Huffman & Minimum-Variance Trees",
            modes: "Step-by-Step Tree",
            summary: "Interactive prefix tree builder comparing standard Huffman and minimum-variance optimal code assignments.",
          },
          {
            name: "FGK Adaptive Huffman",
            modes: "Live \"aardvark\" Trace",
            summary: "Faller-Gallager-Knuth dynamic tree updates showing sibling swaps and NYT node splits step by step.",
          },
          {
            name: "Arithmetic Coding",
            modes: "Interval Zoom & Decoder",
            summary: "Interactive sub-interval narrowing visualization and symbol-by-symbol decoder trace.",
          },
          {
            name: "LZ77, LZ78 & LZW",
            modes: "Sliding Window & Dict",
            summary: "Visual lookahead/search-buffer sliding window plus live phrase dictionary construction.",
          },
          {
            name: "BWT & Move-to-Front",
            modes: "Transform Pipeline",
            summary: "Burrows-Wheeler block rotation sorting matrix, inverse decode, and MTF index list transformation.",
          },
          {
            name: "CALIC GAP & JPEG-LS MED",
            modes: "Image Predictors",
            summary: "Gradient-Adjusted Predictor (CALIC) and Median Edge Detection (JPEG-LS) neighborhood visualizers.",
          },
          {
            name: "Sardinas–Patterson & LBG",
            modes: "UDC & Quantization",
            summary: "Sardinas–Patterson uniquely decodable code suffix checker and LBG Vector Quantization simulator.",
          },
        ],
      },
      {
        name: "Exam Content Engine & Study UX",
        items: [
          {
            name: "Data Compression (3171615)",
            modes: "75 PYQs · 2023–2025",
            summary: "Mapped across 6 chapters, 30 exam topics, and 26 repeated/similar clusters with mark-calibrated model answers.",
          },
          {
            name: "Modular Subject Registry",
            modes: "27.8 kB Entry Bundle",
            summary: "React.lazy subject bundles and Rollup manual vendor chunk splitting let new subjects plug in without touching core UI.",
          },
          {
            name: "Navigation & Progress Sync",
            modes: "Ctrl+K · ResizeObserver",
            summary: "Quick topic search, multi-filter bank, Revision Hub, sticky-header smooth scroll, Dark/Light themes & localStorage migration.",
          },
        ],
      },
    ],
    clonePrompt: "Explain PadhLe's multi-subject React.lazy architecture, GTU PYQ analytics, and interactive SVG visualizers.",
    githubUrl: "https://github.com/AnilSuva/PadhLe",
    liveUrl: "https://padh-le.anilsuva.com/",
  },
  {
    slug: "blood-finder",
    title: "Blood Finder",
    highlightBadge: "Real-Time Web Push",
    tagline: "Emergency blood-matching platform with lock-screen mobile alerts",
    description: "An emergency blood-matching platform connecting patients with compatible donors in real-time. Features medical blood-group compatibility filtering, city-level matching, instant lock-screen mobile push alerts with device vibration, and one-tap emergency contact via Phone and WhatsApp.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Web Push API",
      "Tailwind CSS",
      "Google OAuth",
    ],
    matchedSkills: ["JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind", "React", "Next.js", "Node.js", "Express", "MongoDB", "Git", "GitHub"],
    metrics: ["Web Push API", "ABO/Rh Filter", "Google OAuth", "1-Tap Call/WA"],
    architectureFlow: [
      {
        layer: "Patient Request",
        title: "Next.js + Google OAuth",
        detail: "Verified emergency request submission with target blood group and city location.",
      },
      {
        layer: "Compatibility Engine",
        title: "Express + MongoDB",
        detail: "Filters active city donors against medical blood-group compatibility rules in real time.",
      },
      {
        layer: "Instant Alert",
        title: "Web Push + Phone / WhatsApp",
        detail: "Delivers lock-screen mobile push alerts with device vibration and one-tap emergency contact.",
      },
    ],
    engineeringHighlights: [
      "Accurate medical ABO/Rh compatibility filtering paired with city-level donor matching.",
      "Background Web Push API alerts with lock-screen delivery and device vibration for urgent requests.",
      "Zero-friction Google OAuth onboarding and direct one-tap escalation via Phone call or WhatsApp.",
    ],
    clonePrompt: "How does Blood Finder handle medical compatibility matching and Web Push notifications?",
    githubUrl: "https://github.com/AnilSuva/blood-finder",
    liveUrl: "https://blood-finder.anilsuva.com",
  },
  {
    slug: "paytm-dummy",
    title: "Paytm Dummy",
    highlightBadge: "Wallet & Ledger",
    tagline: "Digital wallet with secure auth, user search & wallet transfers",
    description: "A Paytm-inspired digital wallet built with React and TypeScript, featuring authentication, user search, wallet-to-wallet transfers, transaction history, and a clean responsive dashboard. Built with React, Express, MongoDB, Mongoose, and Tailwind CSS.",
    technologies: ["Express", "MongoDB", "TypeScript", "Bcrypt", "Tailwind"],
    matchedSkills: ["JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind", "React", "Node.js", "Express", "MongoDB", "Git", "GitHub"],
    metrics: ["Bcrypt Auth", "Wallet Transfers", "Live Ledger", "MongoDB"],
    architectureFlow: [
      {
        layer: "Client",
        title: "React + Tailwind Dashboard",
        detail: "Responsive wallet UI for user lookup, balance tracking, transfer modal, and transaction feed.",
      },
      {
        layer: "API",
        title: "Express + Bcrypt Auth",
        detail: "Protected REST endpoints with salted Bcrypt password hashing and transfer validation.",
      },
      {
        layer: "Database",
        title: "MongoDB + Mongoose",
        detail: "Stores user profiles, wallet balances, and auditable peer-to-peer transfer records.",
      },
    ],
    engineeringHighlights: [
      "Salted Bcrypt password hashing paired with authenticated session protection on transfer endpoints.",
      "Real-time user search to quickly select recipients and execute wallet-to-wallet transfers.",
      "Clean transaction history dashboard reflecting live balance updates after every transfer.",
    ],
    clonePrompt: "Walk me through Paytm Dummy's architecture, authentication, and wallet transfer flow.",
    githubUrl: "https://github.com/AnilSuva/paytm", // Placeholder
    liveUrl: "https://paytm.anilsuva.com",
  },
];

export const nowSnapshot = {
  building: [
    "Refining OmniPlay (15 live games) & staging Light Fingers (HTML5 Canvas multi-touch duel)",
    "Deepening DevOps (Docker) and exploring Web3 architectures",
  ],
  academic: {
    status: "7th Sem Exams Completed · B.E. IT (GTU)",
    cgpa: "7.24 CGPA",
    availability: "Exams completed — Free & available immediately for Intern or Junior Dev roles",
  },
  creative: {
    editing: "After Effects, DaVinci Resolve & Premiere Pro",
    favorites: "Iron Man / Endgame, One Piece, Hollow Knight: Silksong, Rocket League",
    roadmap: "Dream goal: build a gaming PC, master Unity/Unreal, and launch an indie game studio",
  },
};
