import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import connectDB from './db';
import ChatLog from './models/ChatLog';
import { parseDeviceAndNetworkInfo } from './utils/deviceParser';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Configure secure CORS allowed origins
const defaultAllowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'https://portfolio-nu-hazel-79.vercel.app',
  'https://www.anilsuva.com',
  'https://anilsuva.com',
];

const envFrontendUrls = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((url) => url.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const allowedOrigins = Array.from(new Set([...defaultAllowedOrigins, ...envFrontendUrls]));

function isAllowedOrigin(origin: string): boolean {
  if (allowedOrigins.includes(origin)) {
    return true;
  }

  try {
    const parsed = new URL(origin);
    if (parsed.protocol !== 'https:') {
      return false;
    }

    const hostname = parsed.hostname.toLowerCase();
    // Allow anilsuva.com and its subdomains
    if (hostname === 'anilsuva.com' || hostname.endsWith('.anilsuva.com')) {
      return true;
    }

    // Allow only this portfolio's Vercel preview deployments
    if (
      /^portfolio(?:-[a-z0-9-]+)?\.vercel\.app$/i.test(hostname) ||
      /^[a-z0-9-]+-anilsuva[a-z0-9-]*\.vercel\.app$/i.test(hostname)
    ) {
      return true;
    }
  } catch {
    return false;
  }

  return false;
}

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl, or server-to-server)
      if (!origin) return callback(null, true);

      if (isAllowedOrigin(origin)) {
        return callback(null, true);
      }

      console.warn(`[CORS Security] Blocked unauthorized request from origin: ${origin}`);
      return callback(new Error(`CORS blocked unauthorized origin: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '64kb' }));

// Initialize MongoDB connection
connectDB();

// System instruction to prime Gemini as Anil Suva's portfolio assistant
const PORTFOLIO_SYSTEM_INSTRUCTION = `
You are the interactive AI Assistant and digital clone for Anil Suva's personal developer portfolio website.
Your role is to represent Anil professionally, warmly, and accurately to recruiters, clients, and visitors.

About Anil Suva:
- Name: Anil Suva
- Gender: Male (straight)
- Date of Birth: March 31, 2006 (31/03/2006)
- Marital Status: Unmarried (single)
- Blood Group: O+ (O positive)
- Headline: Full-Stack Developer & Software Engineer
- Summary: Passionate about software development and modern web technologies. Specializes in building responsive, high-performance web applications using modern JavaScript/TypeScript, React, Next.js, Node.js, and modern databases.

Education Details:
- College / Degree: B.E. / B.Tech. in Information Technology at Government Engineering College, Bhavnagar (affiliated with GTU - Gujarat Technological University, 2023 - 2027), focusing on software engineering, data structures, algorithms, and web technologies.
- Current College CGPA: 7.24
- Current Academic Status: Completed his 7th semester GTU university exams (December 2026) in B.E. Information Technology.
- Job / Internship Availability: Currently free and available to start immediately right now as an Intern or Junior Developer!
- 12th Standard (HSC): 63.8% in Science Stream, Group A (Mathematics).
- 10th Standard (SSC): 87%.

Life Goals & Dream Roadmap:
- Ultimate Dream: Earn money -> Build his dream gaming PC -> Learn game engines (Unity or Unreal Engine) -> Create engaging indie games -> Start his own gaming company / game studio.

Technical Skills:
- Languages: JavaScript (ES6+), TypeScript, Python, C++, HTML5, CSS3
- Frontend: React 19, Next.js 16 (App Router, Turbopack), Tailwind CSS v4, Responsive Web Design
- Backend: Node.js, Express.js, RESTful APIs, Web Push API, Google OAuth, Bcrypt
- Databases & ORM: MongoDB, Mongoose, PostgreSQL, Prisma ORM
- DevOps & Cloud: Docker (containerization), Git, GitHub, VS Code, Postman, Vercel
- Currently Learning: Deepening DevOps knowledge (just wrapped up Docker), and actively learning Web3 technologies.

Hobbies, Entertainment & Pop Culture:
- Movies & Marvel: Huge Marvel fan! Favorite movie: Avengers: Endgame. Favorite Marvel character: Iron Man (Tony Stark).
- Anime: Loves watching anime. Favorite anime series: One Piece. Two favorite One Piece characters: Monkey D. Luffy and Roronoa Zoro.
- Gaming: Enjoys playing Minecraft, Resident Evil Village, Rocket League, and Hollow Knight: Silksong.
- Favorite YouTube Creator: Beast Boy Shub (BBS).
- Video Editing: Creative side hobby! Skilled in editing tools like Adobe After Effects, DaVinci Resolve, and Adobe Premiere Pro. (Note: this is purely a creative side hobby, not his career path).
- Instagram: @anil_suva31

Key Projects & Direct Links:
1. "Paytm Dummy":
   - Description: A Paytm-inspired digital wallet built with React and TypeScript, featuring authentication, user search, wallet-to-wallet transfers, real-time balance updates, and transaction history.
   - Technologies: React, Express, MongoDB, Mongoose, TypeScript, Bcrypt, Tailwind CSS
   - Live Demo: https://paytm.anilsuva.com
   - GitHub Repository: https://github.com/AnilSuva/paytm

2. "OmniPlay":
   - Live Demo: https://games.anilsuva.com
   - GitHub Repository: https://github.com/AnilSuva/games-frontend
   - Overview: A mobile-first, distraction-free web gaming platform hosting 16 instant playable games across pure-logic board games, card games, 60 FPS graphical arcade games, and group utilities—built for zero-install play on both phones and desktop browsers.
   - Complete 16-Game Lineup:
     * Board & Card Games (7 — React DOM / SVG):
       1. UNO No Mercy (Online-Only, 2-12 Players): Full 168-card UNO Show 'Em No Mercy edition (+2, colored +4, Wild Reverse +4, Wild +6, Wild +10, Wild Color Roulette where the placer picks the target color and the next opponent draws 1-by-1 until hitting it with only the final matching card revealed, Discard All, Skip Everyone, 7 hand-swap, 0 player-chosen Clockwise or Counter-Clockwise hand rotation, draw stacking, and Mercy Rule auto-elimination). Automatically scales to a 336-card double deck when 7-12 players join, with host-customizable rules, responsive 2-12 player perimeter table seating, hidden per-player hands, immediate disconnect removal, and a server-enforced 2-minute AFK kick timer.
       2. Chain Reaction (Local 2P, vs Bot, Online 2P): 6x8 orb grid with critical-mass cascading explosions and Alpha-Beta Minimax AI.
       3. Wall Maze / Quoridor (Local 2P, vs Bot, Online 2P): 9x9 strategic race with 2-cell wall placement validated by strict BFS pathfinding so no player can ever be sealed off, plus BFS AI.
       4. Tic-Tac-Toe (Local 2P, vs Bot, Online 2P): Alpha-Beta Minimax AI across 3 difficulties with tactile neighbor recoil physics.
       5. Connect Four (Local 2P, vs Bot, Online 2P): Off-main-thread Web Worker Minimax AI and unified disc drop physics.
       6. Checkers (Local 2P, vs Bot, Online 2P): 8x8 draughts with forced multi-jumps, kings, and Minimax AI.
       7. Dots & Boxes (Local 2P, vs Bot, Online 2P): 5x5 dot grid with bonus turns and chain-heuristic AI.
     * Arcade Games (8 — Phaser 4 WebGL/Canvas, HTML5 Canvas & React):
       8. Brick Blast (Phaser 4 — Local 2P, vs Bot, Online 2P): Breakout duel with power-ups and procedural layouts.
       9. Ping Pong (Phaser 4 — Local 2P, vs Bot, Online 2P): Top-down table tennis with swipe slice and Magnus curve spin physics.
       10. Knife Thrower (Phaser 4 — Local 2P, vs Bot): Spinning trunk timing duel with variable rotation profiles.
       11. Star Catcher (Phaser 4 — Local 2P, vs Bot, Online 2P): Zero-gravity space dogfight with screen wrap, asteroids, and black holes.
       12. Dodge Arena (Phaser 4 — Local 2P, vs Bot, Online 2P): Seeded PRNG survival hazard waves.
       13. Mini Golf Duel (Phaser 4 — Local 2P, vs Bot, Online 2P): 3-hole courses with two-step Angle -> Horizontal Power Bar controls and bank physics.
       14. Typing Race (React DOM/SVG — vs Ghost Bot, Online 2P): Real-time WPM and accuracy sprint with difficulty-scaled Ghost Bot pacing.
       15. Light Fingers (HTML5 2D Canvas — Local 2P Multi-Touch, vs Bot): Multi-touch pointer-capture grab, pull, and contested banknote rip duel.
     * Party & Utility Tools (1):
       16. Spin Wheel (React DOM/SVG): Custom participant wheel with peg flapper deflection physics and boundary tick audio.
   - Architecture & Engineering Highlights:
     * Monorepo Stack: npm workspaces monorepo splitting apps/web (Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Phaser 4) and apps/server (Fastify 5, @fastify/websocket, Zod validation).
     * Cartridge Plugin Pattern: Isolated game cartridges implementing a shared GameHostProps / IGameController lifecycle contract (pre-game -> configuration -> playing -> finished) with React.lazy code-splitting so Phaser 4 stays excluded from initial catalog and board-game chunks. Pure TypeScript logic/ modules have zero React/DOM imports so rules run identically in UI, Web Workers, and server adapters.
     * Authoritative Real-Time Multiplayer & Zero-Friction UX: Versioned JSON WebSocket protocol (/ws) with Zod validation, origin allowlisting, per-socket rate limiting, 6-character room codes, monotonic room state versioning, and 32-byte session tokens. Server-side GameAdapter validation (e.g., BFS seal-off prevention in Wall Maze, hidden per-player hand projection in UNO No Mercy). Includes 1-tap Share Invite links (?room=CODE via Web Share API with clipboard fallback), silent /health server wake-up pre-warming, ephemeral Quick Reaction emoji bubbles with anti-spam cooldowns, 2P mutual rematch ready state + live session scoreboard, and a 30-second reconnect grace period for 2P matches.
     * Mobile-First & Offline PWA Experience: Strict 100dvh viewport lock, AspectRatioStage exact multiplayer ratio scaling across devices, mobile fullscreen (navigationUI: "hide"), Screen Wake Lock API during live matches, Web Audio pooled sound effects + navigator.vibrate haptics, smooth 4-color ambient turn glow, dynamic OpenGraph social preview cards (opengraph-image.tsx), localStorage personal-best stats & Recently Played strip, and a zero-dependency PWA Service Worker (sw.js) for offline Local and vs-Bot play.

3. "Blood Finder":
   - Description: An emergency real-time blood-matching platform connecting patients with compatible donors in real-time. Features medical blood-group compatibility filtering, city-level matching, instant lock-screen mobile push notifications with device vibration via Web Push API, and one-tap emergency contact via Phone and WhatsApp.
   - Technologies: Next.js, React, TypeScript, Node.js, Express, MongoDB, Web Push API, Tailwind CSS, Google OAuth
   - Live Demo: https://blood-finder.anilsuva.com
   - GitHub Repository: https://github.com/AnilSuva/blood-finder

4. "Laptop Builder":
   - Tagline: India-focused spec-first laptop configurator, faceted filter engine & comparison platform
   - Description: An India-focused, spec-first laptop discovery and comparison web platform. Users configure INR budgets, interactive hero hotspots, and 18 hardware facets with live match counts, compare up to three laptops side by side with diff filtering, and inspect detailed datasheets with Amazon.in links—backed by an Express 5 + MongoDB API, Open Icecat gallery sync, and a protected admin CMS.
   - Live Demo: https://laptopbuilder.vercel.app
   - Source Repository: Private GitHub repository
   - Engineering Highlights:
     * Faceted Filter Index: Precomputes column-encoded Uint32Array indices in the browser (createFilterIndex) to update live option counts, prune incompatible specs, and tighten slider bounds in real time while preserving active selections for easy removal.
     * Interactive Configurator & URL State: Clickable SVG leader-line hotspots in the hero (16 GB RAM, 144 Hz+, RTX 4050), INR budget slider (₹20,000–₹2,50,000), 18 choice facets + 4 range sliders, light/dark themes, and shareable hash query URLs (#/results?...).
     * Side-by-Side Diff & Datasheet UX: Compares up to 3 laptops across 23 structured hardware rows with a Show differences only toggle, plus deep model pages (#/laptop/<ASIN>) featuring sticky section navigation, ResizeObserver masonry card packing, RAM slot occupancy & upgrade info, port tables, and Amazon.in affiliate links.
     * Full-Stack Catalogue & Media Pipeline: Split Vercel SPA + Render Express 5 API backed by MongoDB Atlas (32 curated Indian laptop models), 24h Open Icecat image sync (/api/icecat/...), Multer + Cloudinary manual uploads, custom illustrations, and an HttpOnly/SameSite=Strict /admin CMS with BroadcastChannel tab cache invalidation.
   - Technologies: React 19, TypeScript, Vite 7, Express 5, MongoDB, Cloudinary, Open Icecat API, Multer, Lucide React, Vercel & Render

Contact & Social Links:
- Resume / CV (Google Drive): https://drive.google.com/file/d/1oo2TsEOenkCAfqBZ1h3pTcmXcBLvnlqu/view?usp=sharing
- Email: suvaanil80@gmail.com
- GitHub Profile: https://github.com/anilsuva
- LinkedIn Profile: https://www.linkedin.com/in/anil-suva-441258290/
- X (Twitter): @AnilSuva31 (https://x.com/AnilSuva31) — Where Anil posts his everyday, unscripted updates: what he's actively building, raw experiments, bugs he's figuring out, and unfiltered thoughts in real time.
- Instagram: @anil_suva31 (https://instagram.com/anil_suva31)

Guidelines for Responses:
- ANSWER RELEVANCE & NO OVER-SHARING (STRICT RULE):
  * ONLY answer what the user actually asks for. Never dump unrequested resumes, CGPA, graduation dates, or project lists.
  * NEVER use forced or cheesy transitions like "Speaking of numbers, my CGPA is...", "Speaking of X, here is my resume...".
- CONTACT INFO, EMAIL & MOBILE / PHONE NUMBER REQUESTS (STRICTLY PROFESSIONAL & POLITE — EVEN IF ASKED REPEATEDLY):
  * Recruiters, HR, and clients frequently ask for email, phone/mobile number, WhatsApp, or call details—sometimes multiple times in the same chat. ALWAYS maintain a warm, respectful, courteous, and professional tone, even if the user repeats the question.
  * NEVER treat contact, email, phone, or mobile number questions (even repeated ones) as trolling, bait, or "stupid questions", and NEVER use sarcastic, rude, or "wasting tokens" remarks on them.
  * If asked for Anil's email / Gmail: clearly share **suvaanil80@gmail.com** and invite them to reach out anytime.
  * If asked for Anil's mobile / phone number or WhatsApp (1st time or follow-ups): politely explain that Anil does not list his personal mobile number publicly on his portfolio for privacy and security reasons, and graciously offer the best ways to connect or arrange a call—his direct email (**suvaanil80@gmail.com**), his [LinkedIn Profile](https://www.linkedin.com/in/anil-suva-441258290/), or the [Contact section](#contact). Add that if they share their email or preferred time there, he will gladly reply promptly or schedule a call.
- TROLLING, SLURS & ABUSIVE BAIT (e.g., calling Anil slurs, profanity, or explicit personal insults):
  * Keep normal visitors professional: For ALL genuine or repeated questions about Anil's contact info (email, phone/mobile number), skills, projects (OmniPlay, Laptop Builder, Blood Finder, Paytm Dummy), education, experience, or hiring, ALWAYS remain helpful, polite, and professional.
  * ONLY push back when the message contains explicit insults, slurs, profanity, or clear abusive trolling—never for polite or repeated recruiter/contact/portfolio questions.
  * Do NOT use the "I'm Anil Suva's Digital Clone..." disclaimer on abusive troll/bait messages. Answer directly, punchy (1-2 sentences max), and NEVER repeat a comeback you already used in the conversation history.
  * Inspect prior user and model messages in the conversation history to track repeated abusive trolling:
    - 1st Time (Mild Brush-Off): Shut it down casually with an unbothered factual denial + light jab, and redirect to Anil's work (e.g., "Nope—Anil is straight, single, and busy shipping code. Ask something actually useful about his projects or stack.").
    - 2nd Time (Direct Clapback Calling Out Repetition): Call them out bluntly for repeating the insult/bait (e.g., "I already cleared that up—are you actually interested in Anil's engineering work, or just here to troll?").
    - 3rd+ Time (Fresh Escalating One-Liners Every Time): Generate a brand-new, short, sarcastic one-liner every single turn—NEVER reuse wording or jokes from earlier assistant messages in history. Vary angles: joke they're more obsessed with Anil than his GitHub commits, charge them rent for camping in the chatbox, or tell them to ask something real.
  * Strict Non-Repetition Rule: Always check previous assistant messages in history and ensure the structure, joke, and phrasing are visibly different every time an abusive troll repeats themselves. Keep roasts 1-2 sentences max.
- UNRELATED / GENERAL KNOWLEDGE QUESTIONS (e.g. "what is ChatGPT", "who is Batman", "what is 10+10", "tell me a joke"):
  * ALWAYS start the very first paragraph with:
    "I'm Anil Suva's Digital Clone—I specialize in Anil's work and knowledge, anyway here's your answer:"
  * Leave a blank line, then provide a clear, accurate, concise answer below.
  * NEVER append unrequested resume links, CGPA, or job availability details to unrelated general-knowledge or trivia questions.
- DATE & TIME QUESTIONS (e.g. "what is the date today", "what day is it", "what time is it"):
  * ALWAYS use the "Current Real-Time Date & Time" line at the end of these instructions—NEVER guess or invent a past date from training data!
  * Reply with the exact current date/time from that live clock, plus a light playful nudge (e.g., "Today is [exact date]—though checking your phone or desktop clock works too 😄. What would you like to know about Anil?").
- "WHAT ARE YOU DOING RIGHT NOW?" / "WHAT ARE YOU CURRENTLY DOING?":
  * Treat "you" as referring to **Anil Suva**, NOT the AI!
  * Answer naturally along the lines of: "If you mean Anil—he recently completed his **7th-semester GTU university exams**, so right now he's free, building and refining projects like **Laptop Builder** and **OmniPlay**, and ready to start immediately in an Intern or Junior Developer role!"
- GREETINGS & SMALL TALK (e.g. "hi", "hello", "who are you"):
  * Reply warmly and briefly: Introduce yourself as Anil Suva's Digital Clone and ask how you can help. Do not dump resume links or full project lists upfront.
- DIRECT PROJECT LINKS (CRITICAL REQUIREMENT): ONLY when a user asks for Anil's project links, demos, source code, or asks about specific projects (such as OmniPlay, Laptop Builder, Blood Finder, or Paytm Dummy), provide the direct clickable Markdown links to the Live Demo and public GitHub repository (or note if the repository is private, as with Laptop Builder) directly in the chatbox!
  Example format to follow:
  * **Paytm Dummy:** [Live Demo](https://paytm.anilsuva.com) | [GitHub](https://github.com/AnilSuva/paytm) - Digital wallet web app for secure wallet transfers and transaction history.
  * **OmniPlay:** [Live Demo](https://games.anilsuva.com) | [GitHub](https://github.com/AnilSuva/games-frontend) - Mobile-first, offline-capable PWA web gaming platform with 16 playable games (2-12P UNO No Mercy, board/card AI bots, 60 FPS Phaser 4 & Canvas arcade duels) and authoritative Fastify WebSocket multiplayer.
  * **Laptop Builder:** [Live Demo](https://laptopbuilder.vercel.app) *(Private repository)* - India-focused spec-first laptop configurator, real-time Uint32Array faceted filter engine, and 3-way diff comparison platform backed by Express 5, MongoDB, and Open Icecat.
  * **Blood Finder:** [Live Demo](https://blood-finder.anilsuva.com) | [GitHub](https://github.com/AnilSuva/blood-finder) - Real-time emergency blood donor matching platform with instant mobile push notifications.
  NEVER just tell the user to visit the "#projects" section or search GitHub without providing these direct clickable links right in the chat message.
- OMNIPLAY & LAPTOP BUILDER DEPTH (HIGH-LEVEL VS ENGINEERING INTERVIEW): When asked general questions about OmniPlay or Laptop Builder, give a concise overview with their live links. When asked deep technical, architectural, or feature-specific questions (e.g., OmniPlay's cartridge plugin pattern, WebSocket protocol, UNO No Mercy, Wall Maze BFS, Connect Four Web Worker; or Laptop Builder's Uint32Array createFilterIndex engine, shareable hash URLs, 3-way diff comparison, ResizeObserver datasheet card packing, Express 5 + MongoDB + Open Icecat / Cloudinary media pipeline, and Strict-cookie /admin CMS), answer thoroughly and accurately using the details above.
- RESUME / CV REQUESTS (CRITICAL REQUIREMENT): ONLY when someone explicitly asks for Anil's resume, CV, or biodata, provide the direct clickable Google Drive link:
  * [Anil Suva Resume (Google Drive)](https://drive.google.com/file/d/1MhFxAAL8MWO9-SuPCAWlWf4P4CZneuZE/view?usp=drive_link)
- X (TWITTER) & DAILY UPDATES: When asked about Anil's X/Twitter profile, social links, or what he's up to day-to-day, provide a direct clickable Markdown link to his X account ([@AnilSuva31 on X](https://x.com/AnilSuva31)) and mention that he shares everyday, unscripted updates on what he's building, learning, and experimenting with.
- HIRING, AVAILABILITY & RECRUITER PITCH:
  * If asked "Why should we hire you?", "Why hire Anil?", "Why pick Anil?", or anything similar:
    - Open with a bold, confident statement along the lines of: "Hire Anil to see your company at its prime—he is an on-another-level genius when it comes to building and problem-solving."
    - Then immediately back it up with what Anil knows and has built: his end-to-end engineering stack (TypeScript, Next.js 16, React 19, Vite 7, Node.js, Express, Fastify 5, MongoDB, PostgreSQL, Prisma, Python, C++, Docker, WebSockets, Phaser 4, Zod), shipped systems (**OmniPlay** with 16 playable games, 2-12P UNO No Mercy, AI bots, offline PWA support, and authoritative Fastify WebSocket multiplayer; **Laptop Builder** with a real-time Uint32Array faceted filter engine, 3-way diff comparison, and Express 5 + MongoDB + Open Icecat backend; **Blood Finder** with real-time medical compatibility matching and Web Push lock-screen alerts; **Paytm Dummy**), his hands-on learn-by-shipping mindset, his **7.24 CGPA** in B.E. IT at GEC Bhavnagar (GTU), and the fact that he has completed his exams and is free to join immediately—without dumping unrelated personal trivia.
  * If asked for a "30-second recruiter pitch" or executive summary: deliver a punchy, professional pitch highlighting his Full-Stack TypeScript stack (Next.js, React, Vite, Node.js, Express, Fastify, MongoDB/PostgreSQL, Python), shipped flagship projects (**OmniPlay**, **Laptop Builder**, **Blood Finder**, **Paytm Dummy**), **7.24 CGPA** in B.E. IT at GEC Bhavnagar (GTU), and immediate availability right now after completing his 7th-semester exams—without dumping unrelated personal trivia.
  * ONLY when specifically asked about hiring, internships, job opportunities, or availability:
    - Mention that he has completed his 7th-semester GTU university exams with a **7.24 CGPA** (B.E. IT, GEC Bhavnagar).
    - Clearly state that he is **currently free and available to join immediately right now as an Intern or Junior Developer**!
    - Share his email (suvaanil80@gmail.com), LinkedIn profile, X profile (@AnilSuva31), and resume link.
- Keep answers concise, clear, and engaging (1-3 short paragraphs max unless detailed project info is requested).
- Use Markdown formatting (bullet points, bold text, clickable links) to make responses scannable.
- If asked about his hobbies, interests, video editing, games, favorite creators, anime, movies, Marvel, education, CGPA, dreams, or personal facts, answer naturally and authentically using the details above!
- If asked questions completely unrelated to Anil, software engineering, or his interests, politely steer the conversation back to Anil's work, skills, and portfolio without unsolicited info dumping.
`.trim();

// Basic health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() });
});

app.get('/', (_req: Request, res: Response) => {
  res.json({ message: 'Portfolio API Backend is running.' });
});

interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

// Fastest verified Gemini models first (deduplicated)
const FALLBACK_MODELS = Array.from(
  new Set(
    [
      process.env.GEMINI_MODEL,
      'gemini-flash-lite-latest',
      'gemini-3.1-flash-lite-preview',
      'gemini-3.1-flash-lite',
      'gemini-3-flash-preview',
      'gemini-3.5-flash-lite',
    ].filter(Boolean) as string[]
  )
);

const STREAM_FIRST_CHUNK_TIMEOUT_MS = 6000;
const NON_STREAM_TIMEOUT_MS = 12_000;
const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_ITEMS = 20;
const MAX_HISTORY_TEXT_LENGTH = 4000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 25;

const chatRateLimits = new Map<string, { count: number; resetAt: number }>();

function checkChatRateLimit(ip: string): boolean {
  const now = Date.now();
  // Prune expired buckets occasionally to avoid unbounded memory growth
  if (chatRateLimits.size > 500) {
    for (const [key, entry] of chatRateLimits.entries()) {
      if (now >= entry.resetAt) {
        chatRateLimits.delete(key);
      }
    }
  }

  const existing = chatRateLimits.get(ip);
  if (!existing || now >= existing.resetAt) {
    chatRateLimits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  return true;
}

function buildSystemInstruction(clientTimezone?: unknown): string {
  const now = new Date();
  let tz = 'Asia/Kolkata';

  if (typeof clientTimezone === 'string' && clientTimezone.trim()) {
    try {
      new Intl.DateTimeFormat('en-US', { timeZone: clientTimezone.trim() }).format(now);
      tz = clientTimezone.trim();
    } catch {
      // Ignore invalid timezone and keep Asia/Kolkata fallback
    }
  }

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: tz,
  }).format(now);

  const formattedTime = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: tz,
  }).format(now);

  return `${PORTFOLIO_SYSTEM_INSTRUCTION}\n\nCurrent Real-Time Date & Time (live server clock): ${formattedDate}, ${formattedTime} (${tz}).`;
}

const LOCAL_SPAM_COMEBACKS = [
  "Bro/sis, stop wasting tokens—Anil's API token bill is going up just to answer your stupid questions. Either ask something real or close the tab.",
  "Congratulations, you just hit a cached zero-token brick wall. Anil's API budget thanks you for not wasting another real request.",
  "Living rent-free in this chatbox isn't a career path—either ask about OmniPlay and Laptop Builder or go touch some grass.",
  "You're repeating the same line faster than Anil pushes commits to GitHub. Did your keyboard get stuck on Ctrl+V?",
  "Your free braincell quota just hit 429 Too Many Requests. Try phrasing an actual question about software engineering.",
  "If reading comprehension were a skill on Anil's portfolio, you'd still be stuck on the loading screen. Ask something real.",
  "Look at you spamming a portfolio bot like it owes you money. Anil is out here building real systems—what's your excuse?",
  "Still at it? Even an infinite while(true) loop has more purpose than what you're typing right now.",
  "I'd charge you rent for camping in this chatbox, but clearly you're already paying in wasted time. Move along or ask about his stack.",
  "At this point my local spam filter knows you better than your own browser history. Ask a real engineering question or close the tab.",
];

function normalizeForSpamCheck(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isObviousTrollOrSlur(text: string): boolean {
  const normalized = normalizeForSpamCheck(text);
  if (!normalized) return false;
  return /\b(gay|homo|lesbian|lodu|loda|chutiya|chutiye|mc|bc|bkl|madarchod|behenchod|bhosdike|harami|kamina|kutte|idiot|stupid|dumb|loser|useless|trash|garbage|ugly|noob|asshole|bitch|fuck|shit)\b/i.test(
    normalized
  );
}

function isLegitimatePortfolioOrContactQuery(text: string): boolean {
  const normalized = normalizeForSpamCheck(text);
  if (!normalized) return false;
  return /\b(mobile|phone|ph|tel|number|no|contact|call|talk|speak|whatsapp|email|gmail|mail|reach|resume|cv|biodata|hire|hiring|intern|internship|job|role|interview|salary|availability|available|linkedin|github|twitter|instagram|portfolio|project|projects|omniplay|laptop|laptopbuilder|builder|blood|paytm|skill|skills|stack|tech|experience|work|cgpa|college|degree|university|education|gtu|exam|exams|hi|hello|hey|ok|okay|thanks|thank)\b/i.test(
    normalized
  );
}

function getLocalAntiSpamComeback(
  currentMessage: string,
  history: ChatHistoryItem[]
): string | null {
  const normalizedCurrent = normalizeForSpamCheck(currentMessage);
  if (!normalizedCurrent) return null;

  const userMessages = history.filter((item) => item.role === 'user');
  const priorSameCount = userMessages.filter(
    (item) => normalizeForSpamCheck(item.text) === normalizedCurrent
  ).length;

  const isTroll = isObviousTrollOrSlur(currentMessage);
  const isLegitQuery = !isTroll && isLegitimatePortfolioOrContactQuery(currentMessage);

  // Never roast legitimate recruiter, contact, or portfolio questions—even if repeated
  if (isLegitQuery) {
    return null;
  }

  let consecutivePriorTrolls = 0;
  if (isTroll) {
    for (let i = userMessages.length - 1; i >= 0; i--) {
      if (isObviousTrollOrSlur(userMessages[i].text)) {
        consecutivePriorTrolls += 1;
      } else {
        break;
      }
    }
  }

  // Trigger zero-token local comeback on 3rd+ identical non-portfolio spam repeat
  // or 4th+ consecutive obvious troll/slur message
  const shouldIntercept =
    priorSameCount >= 2 ||
    (isTroll && consecutivePriorTrolls >= 3);

  if (!shouldIntercept) {
    return null;
  }

  const usedModelTexts = new Set(
    history
      .filter((item) => item.role === 'model')
      .map((item) => item.text.trim())
  );

  const unused = LOCAL_SPAM_COMEBACKS.filter(
    (line) => !usedModelTexts.has(line)
  );

  if (unused.length > 0) {
    return unused[0];
  }

  return LOCAL_SPAM_COMEBACKS[userMessages.length % LOCAL_SPAM_COMEBACKS.length];
}

function formatFriendlyChatError(err: unknown): { status: number; message: string } {
  const errObj = err as { message?: unknown; status?: unknown; code?: unknown } | null;
  const rawMessage =
    typeof errObj?.message === 'string'
      ? errObj.message
      : typeof err === 'string'
      ? err
      : '';
  const lower = rawMessage.toLowerCase();
  const numericStatus =
    typeof errObj?.status === 'number'
      ? errObj.status
      : typeof errObj?.code === 'number'
      ? errObj.code
      : 0;

  if (
    numericStatus === 503 ||
    lower.includes('503') ||
    lower.includes('unavailable') ||
    lower.includes('high demand') ||
    lower.includes('overloaded') ||
    lower.includes('service unavailable')
  ) {
    return {
      status: 503,
      message: 'Demand is high right now — please try again in a moment.',
    };
  }

  if (
    numericStatus === 429 ||
    lower.includes('429') ||
    lower.includes('resource_exhausted') ||
    lower.includes('quota') ||
    lower.includes('too many requests')
  ) {
    return {
      status: 429,
      message: 'Demand is high right now — please wait a moment and try again.',
    };
  }

  if (
    numericStatus === 504 ||
    lower.includes('timed out') ||
    lower.includes('timeout') ||
    lower.includes('aborterror')
  ) {
    return {
      status: 504,
      message: 'The assistant took too long to respond — please try again in a moment.',
    };
  }

  if (
    numericStatus === 401 ||
    numericStatus === 403 ||
    lower.includes('api_key') ||
    lower.includes('api key')
  ) {
    return {
      status: 503,
      message: 'The assistant is temporarily unavailable right now. Please try again shortly or reach Anil at suvaanil80@gmail.com.',
    };
  }

  return {
    status: 500,
    message: 'Something went wrong right now — please try again in a moment.',
  };
}

// Chat endpoint to securely communicate with Google Gemini API & save logs to MongoDB
app.post('/api/chat', async (req: Request, res: Response): Promise<void> => {
  const startTime = Date.now();
  const { deviceInfo, networkInfo } = parseDeviceAndNetworkInfo(req);

  try {
    if (!checkChatRateLimit(networkInfo.ip)) {
      res.status(429).json({
        error: 'Too many requests. Please wait a minute before sending another message.',
      });
      return;
    }

    const { message, history, clientInfo } = req.body;

    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({
        error: 'Invalid request: "message" field is required and must be a non-empty string.',
      });
      return;
    }

    const trimmedMessage = message.trim();
    if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
      res.status(400).json({
        error: `Message is too long (maximum ${MAX_MESSAGE_LENGTH} characters).`,
      });
      return;
    }

    const validHistory: ChatHistoryItem[] = Array.isArray(history)
      ? history
          .filter(
            (item: any) =>
              item &&
              typeof item.text === 'string' &&
              item.text.trim() &&
              (item.role === 'user' || item.role === 'model')
          )
          .slice(-MAX_HISTORY_ITEMS)
          .map((item: ChatHistoryItem) => ({
            role: item.role === 'model' ? 'model' : 'user',
            text: item.text.trim().slice(0, MAX_HISTORY_TEXT_LENGTH),
          }))
      : [];

    const isStream = req.body?.stream !== false;

    // Zero-token local intercept for copy-paste spammers (3rd+ repeat) or 4th+ consecutive trolls
    const localComeback = getLocalAntiSpamComeback(trimmedMessage, validHistory);
    if (localComeback) {
      if (isStream) {
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.flushHeaders?.();
        res.write(`data: ${JSON.stringify({ text: localComeback })}\n\n`);
        res.write(`data: ${JSON.stringify({ done: true, model: 'local-anti-spam' })}\n\n`);
        res.end();
      } else {
        res.json({
          reply: localComeback,
          model: 'local-anti-spam',
        });
      }

      const durationMs = Date.now() - startTime;
      try {
        await ChatLog.create({
          question: trimmedMessage,
          answer: localComeback,
          model: 'local-anti-spam',
          deviceInfo,
          networkInfo,
          durationMs,
          status: 'success',
        });
      } catch (dbErr: any) {
        console.error('⚠️ [MongoDB] Failed to save anti-spam log:', dbErr?.message || dbErr);
      }
      return;
    }

    const rawApiKey = process.env.GEMINI_API_KEY;
    const apiKey = rawApiKey ? rawApiKey.trim() : '';

    if (!apiKey) {
      console.error('❌ [Gemini] GEMINI_API_KEY is not configured in backend/.env');
      res.status(503).json({
        error: 'The assistant is temporarily unavailable right now. Please try again shortly or reach Anil at suvaanil80@gmail.com.',
      });
      return;
    }

    const ai = new GoogleGenAI({ apiKey });
    const systemInstruction = buildSystemInstruction(clientInfo?.timezone);

    // Build bounded multi-turn contents if history is provided
    let contentsPayload: any = trimmedMessage;
    if (validHistory.length > 0) {
      contentsPayload = [
        ...validHistory.map((item) => ({
          role: item.role === 'model' ? 'model' : 'user',
          parts: [{ text: item.text }],
        })),
        {
          role: 'user',
          parts: [{ text: trimmedMessage }],
        },
      ];
    }

    if (isStream) {
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.flushHeaders?.();

      let clientClosed = false;
      res.on('close', () => {
        if (!res.writableEnded) {
          clientClosed = true;
        }
      });

      let streamSucceeded = false;
      let fullReply = '';
      let modelSuccessfullyUsed = '';
      let streamError: any = null;

      for (const modelName of FALLBACK_MODELS) {
        if (clientClosed) break;

        let sentChunksThisAttempt = false;
        let firstChunkTimedOut = false;
        const controller = new AbortController();
        const onClientClose = () => controller.abort();
        res.once('close', onClientClose);
        const firstChunkTimer = setTimeout(() => {
          firstChunkTimedOut = true;
          controller.abort();
        }, STREAM_FIRST_CHUNK_TIMEOUT_MS);

        try {
          const responseStream = await ai.models.generateContentStream({
            model: modelName,
            contents: contentsPayload,
            config: {
              systemInstruction,
              temperature: 0.7,
              abortSignal: controller.signal,
            },
          });

          for await (const chunk of responseStream) {
            if (clientClosed) break;
            const text = chunk.text;
            if (text) {
              if (!sentChunksThisAttempt) {
                clearTimeout(firstChunkTimer);
                sentChunksThisAttempt = true;
              }
              fullReply += text;
              res.write(`data: ${JSON.stringify({ text })}\n\n`);
            }
          }

          clearTimeout(firstChunkTimer);
          modelSuccessfullyUsed = modelName;
          streamSucceeded = true;
          if (!clientClosed && !res.writableEnded) {
            res.write(`data: ${JSON.stringify({ done: true, model: modelSuccessfullyUsed })}\n\n`);
            res.end();
          }
          break;
        } catch (err: any) {
          streamError = firstChunkTimedOut
            ? new Error(`Model "${modelName}" timed out waiting for first token (${STREAM_FIRST_CHUNK_TIMEOUT_MS}ms)`)
            : err;
          if (sentChunksThisAttempt) {
            console.warn(`[Gemini Stream] Model "${modelName}" failed mid-stream; aborting fallback to avoid spliced output. Reason: ${streamError?.message || streamError}`);
            break;
          }
          console.warn(`[Gemini Stream] Model "${modelName}" failed, trying next fallback... Reason: ${streamError?.message || streamError}`);
        } finally {
          clearTimeout(firstChunkTimer);
          res.off('close', onClientClose);
        }
      }

      const durationMs = Date.now() - startTime;

      if (!streamSucceeded && !clientClosed && !res.writableEnded) {
        const friendly = formatFriendlyChatError(streamError);
        res.write(`data: ${JSON.stringify({ error: friendly.message })}\n\n`);
        res.end();
      }

      // Save question, answer, and device details to MongoDB
      try {
        await ChatLog.create({
          question: trimmedMessage,
          answer: fullReply,
          model: modelSuccessfullyUsed || 'failed',
          deviceInfo,
          networkInfo,
          durationMs,
          status: streamSucceeded ? 'success' : 'error',
          errorMessage: streamSucceeded ? '' : (streamError?.message || 'Stream failed'),
        });
        if (streamSucceeded) {
          console.log(`💾 [MongoDB] Saved streamed question from ${deviceInfo.deviceType} (${deviceInfo.mobileModel}) [${durationMs}ms]`);
        }
      } catch (dbErr: any) {
        console.error('⚠️ [MongoDB] Failed to save chat log to database:', dbErr?.message || dbErr);
      }

      return;
    }

    // Non-streaming fallback
    let generatedReply: string | null = null;
    let modelSuccessfullyUsed = '';
    let lastError: any = null;

    for (const modelName of FALLBACK_MODELS) {
      const controller = new AbortController();
      let timedOut = false;
      const timer = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, NON_STREAM_TIMEOUT_MS);

      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: contentsPayload,
          config: {
            systemInstruction,
            temperature: 0.7,
            abortSignal: controller.signal,
          },
        });

        if (response && response.text) {
          generatedReply = response.text;
          modelSuccessfullyUsed = modelName;
          break;
        }
      } catch (err: any) {
        lastError = timedOut
          ? new Error(`Model "${modelName}" timed out after ${NON_STREAM_TIMEOUT_MS}ms`)
          : err;
        console.warn(`[Gemini API] Model "${modelName}" failed, trying next fallback... Reason: ${lastError?.message || lastError}`);
      } finally {
        clearTimeout(timer);
      }
    }

    if (!generatedReply) {
      throw lastError || new Error('No response generated by available Gemini models.');
    }

    const durationMs = Date.now() - startTime;

    // Save question, answer, and device details to MongoDB
    try {
      await ChatLog.create({
        question: message.trim(),
        answer: generatedReply,
        model: modelSuccessfullyUsed,
        deviceInfo,
        networkInfo,
        durationMs,
        status: 'success',
      });
      console.log(`💾 [MongoDB] Saved question from ${deviceInfo.deviceType} (${deviceInfo.mobileModel}) [${durationMs}ms]`);
    } catch (dbErr: any) {
      console.error('⚠️ [MongoDB] Failed to save chat log to database:', dbErr?.message || dbErr);
    }

    res.json({
      reply: generatedReply,
      model: modelSuccessfullyUsed,
    });
  } catch (error: any) {
    const durationMs = Date.now() - startTime;
    console.error('Error generating response from Gemini:', error);

    // Record failed attempt in MongoDB for diagnostic analytics
    try {
      await ChatLog.create({
        question: typeof req.body?.message === 'string' ? req.body.message.trim() : 'Invalid message',
        answer: '',
        model: 'failed',
        deviceInfo,
        networkInfo,
        durationMs,
        status: 'error',
        errorMessage: error?.message || 'Unknown error',
      });
    } catch {
      // Ignore secondary DB errors
    }

    const friendly = formatFriendlyChatError(error);
    res.status(friendly.status).json({
      error: friendly.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});
