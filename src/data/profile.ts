export interface ArchitectureNode {
  id: string;
  label: string;
  layer: "input" | "core" | "ai" | "output";
  tech: string;
  description: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  timeframe: string;
  role: string;
  accent: "amber" | "purple" | "blue";
  summary: string;
  resumeSummary?: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  tldr: {
    problem: string;
    solution: string;
    impact: string;
  };
  productContext: string;
  tradeoffs: { title: string; detail: string }[];
  outcomes: string[];
  architecture: ArchitectureNode[];
}

export interface LabItem {
  id: string;
  title: string;
  tag: "Agentic AI" | "Hackathon" | "Automation" | "Community";
  status: string;
  summary: string;
  backTitle: string;
  backDetails: string[];
  workflow: string[];
  tools: string[];
  accent: "amber" | "purple" | "blue";
}

export const PROFILE = {
  name: "Pingaksh Gaur",
  initials: "PG",
  handle: "@PingakshGaur",
  location: "Bengaluru, India",
  availability: "Open to AI, Product & SWE Roles",
  headline: "Building AI-native products, agentic workflows, and expressive interfaces.",
  intro: {
    who: "I'm a Data Science undergraduate at Presidency University, Bengaluru, building across AI/ML engineering, AI architecture, software development, and product thinking.",
    what: "I combine full-stack fundamentals (Python, React, FastAPI) with high-velocity AI-assisted engineering and agentic automation to turn messy operational problems into fast, usable software.",
    aim: "My aim is to bridge deep technical systems with sharp product intuition—shipping intelligent tools that feel effortless to use and reliable under the hood.",
  },
  resumeCopy: {
    subtitle: "Data Science Undergrad · AI Systems, Software Dev & Process Automation",
    summary:
      "Data Science undergraduate with practical experience in software development, debugging, and process automation. Proficient in Python, React, Django, PostgreSQL, and Git, with internship experience collaborating across HR, operations, and engineering teams to deliver technical solutions.",
    experienceSummary:
      "Assisted in developing, enhancing, and maintaining the internal Applicant Tracking System (ATS) to automate recruitment operations. Collaborated across HR, Operations, and Engineering teams to ship workspace features, resolve root-cause bugs through system testing, and author technical documentation and operational workflow playbooks.",
    extraCurriculars:
      "Actively coordinate and host technical competitions within the Presidency University tech club, strengthening event operations and team communication. Cleared internal qualification for Smart India Hackathon (SIH'25) and built working solutions on real problem statements to win university hackathons with cash prizes.",
  },
  photo: {
    src: "/profile.jpg",
    alt: "Pingaksh Gaur portrait",
  },
  links: {
    email: "pingakshgaur@gmail.com",
    github: "https://github.com/PingakshGaur",
    linkedin: "https://linkedin.com/in/PingakshGaur",
    cvPath: "/Pingaksh_Gaur_CV.pdf",
  },
  education: [
    {
      degree: "BCA, Data Science (2nd Year)",
      institution: "Presidency University, Bengaluru",
      period: "2025 – 2028",
      focus: "Data Science, AI/ML Foundations, Software Engineering & University Tech Club",
    },
    {
      degree: "Grade XII (Senior Secondary)",
      institution: "Chitransh Convent Sec. High School (MPBSE)",
      period: "2025",
      focus: "Science & Mathematics",
    },
    {
      degree: "Grade X (Secondary)",
      institution: "PM Shri Kendriya Vidyalaya CRPF (CBSE)",
      period: "2023",
      focus: "Foundational STEM",
    },
  ],
  experience: [
    {
      company: "Elecbits | AzooX Technologies Pvt. Ltd.",
      role: "Operations Intern",
      location: "Bengaluru",
      period: "July 2026 (Full Month)",
      highlights: [
        "Assisted in developing, enhancing, and maintaining the internal Applicant Tracking System (ATS) to automate and optimize recruitment operations.",
        "Bridged HR, Operations, and Engineering teams to translate business bottlenecks into shipped workspace features.",
        "Executed coding, system testing, root-cause debugging, and deployment across the unified ATS workspace.",
        "Authored technical documentation, user guides, and operational workflow playbooks for internal teams.",
      ],
    },
  ],
  capabilities: [
    {
      title: "AI Systems & Agentic Workflows",
      accent: "purple" as const,
      summary: "Designing resilient AI pipelines, fallback architectures, and personal agentic automations.",
      skills: [
        "Agentic AI",
        "Vibe Coding",
        "Antigravity",
        "Claude",
        "Codex",
        "Perplexity",
        "Emergent",
        "NLP Pipelines",
      ],
    },
    {
      title: "Frontend & Interactive UI",
      accent: "blue" as const,
      summary: "Crafting responsive, tactile web applications with clean visual hierarchy and smooth motion.",
      skills: ["ReactJS", "Next.js", "TypeScript", "Tailwind CSS", "HTML5 / CSS3", "Interactive UX"],
    },
    {
      title: "Backend, Data & Architecture",
      accent: "amber" as const,
      summary: "Building structured APIs, relational data models, and analytical foundations in Python.",
      skills: [
        "Python",
        "Java",
        "FastAPI",
        "Django",
        "Flask",
        "PostgreSQL",
        "MySQL",
        "Docker",
        "Pandas & NumPy",
        "Anaconda",
      ],
    },
    {
      title: "Product & Process Automation",
      accent: "purple" as const,
      summary: "Connecting stakeholder needs to automated workflows, documentation, and reliable QA.",
      skills: ["Software Automation", "ATS Workflows", "Root-Cause Debugging", "Git & GitHub", "Technical Docs"],
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "tatvax",
    title: "TatvaX Platform",
    shortTitle: "TatvaX",
    subtitle: "Multilingual AI Learning Platform & School Companion (v2.8)",
    category: "AI Architecture · EdTech",
    timeframe: "2025 – 2026",
    role: "Creator & Full-Stack AI Engineer",
    accent: "purple",
    summary:
      "An offline-resilient, multilingual AI learning platform helping students learn from their school's study notes in 16 Indian languages while giving teachers and principals AI tools for lesson planning, assessments, and progress tracking.",
    resumeSummary:
      "Offline-resilient AI learning platform supporting 16 Indian languages (text, voice, and photo Q&A) grounded in school notes, powered by 12 AI providers plus a free offline study mode. Features role-based dashboards for students, teachers, and principals, a 62% lighter mobile PWA, and 210 automated tests.",
    highlights: [
      "Supports 16 Indian languages (LTR + Urdu RTL) with typing, voice, and photo-based Q&A grounded in school notes.",
      "Connects 12 major AI providers (Gemini, OpenAI, Claude, NVIDIA, Ollama, etc.) alongside a free offline study mode.",
      "Role-based dashboards for students, teachers, and principals with smart quizzes, flashcards, lesson plans, and PDF reports.",
      "62% lighter mobile web app (703 KB → 268 KB) with QR-code classroom LAN setup and 210 automated pytest tests.",
    ],
    metrics: [
      { label: "Languages", value: "16 Indian" },
      { label: "AI Providers", value: "12 + Offline" },
      { label: "Automated Tests", value: "210 Pytest" },
    ],
    stack: ["Python", "Flask 3.1", "React 18", "Vite 6", "SQLite (WAL)", "BM25", "PWA", "Pytest"],
    githubUrl: "https://github.com/pingakshgaur/TatvaX-Platform",
    liveUrl: "https://tatvax.vercel.app",
    tldr: {
      problem:
        "Students across Indian schools face steep language barriers, unreliable internet, and high AI costs, while teachers spend hours manually creating worksheets, lesson plans, and reports.",
      solution:
        "Built TatvaX v2.8—a self-contained Flask + React 18 PWA with 16-language support, 12 switchable AI providers + offline BM25 Notes Mode, and role-based workflows for students, teachers, and principals.",
      impact:
        "Delivers accessible voice/text/photo learning in 16 languages, cuts mobile bundle size by 62%, and backs reliability with 210 automated tests in GitHub Actions CI.",
    },
    productContext:
      "TatvaX grew from an 8-language v1 chatbot into a complete school companion designed around real Indian classroom constraints: phones first, intermittent internet, zero-cost offline fallback, and distinct workflows for students, teachers, and school leaders.",
    tradeoffs: [
      {
        title: "Offline Resilience & Multi-Provider Freedom",
        detail:
          "Instead of locking schools into one paid LLM API, TatvaX supports 12 AI providers plus a zero-cost offline Notes Mode powered by Indic-safe BM25 search over local study materials.",
      },
      {
        title: "Single-Server Simplicity with SQLite WAL",
        detail:
          "Using SQLite in Write-Ahead Logging mode with 18 structured tables lets a school run the entire platform locally over LAN with QR onboarding and zero cloud database overhead.",
      },
    ],
    outcomes: [
      "Shipped 16-language support (including Urdu RTL and 14-language Roman transliteration) with voice and photo Q&A.",
      "Reduced frontend bundle size by 62% (703 KB → 268 KB) via lazy code splitting in React 18 + Vite 6.",
      "Hardened production security (CSP, CSRF, SSRF) and verified stability with 210 automated pytest tests across 14 suites.",
    ],
    architecture: [
      {
        id: "pwa-client",
        label: "Phone-First React PWA",
        layer: "input",
        tech: "React 18 · Vite 6 · Web Speech · Vision",
        description:
          "Captures typed, spoken, or photographed questions on desktop or mobile with a 62% lighter lazy-split bundle and QR-code LAN onboarding.",
      },
      {
        id: "rbac-api",
        label: "Role-Aware Flask API & RBAC",
        layer: "core",
        tech: "Python · Flask 3.1 · 12 Permissions",
        description:
          "Enforces hierarchical RBAC (Owner, Admin, Teacher, Student) to serve tailored tutoring, curriculum CMS, assignments, and PDF reports.",
      },
      {
        id: "ai-mesh",
        label: "12-Provider AI + Offline BM25",
        layer: "ai",
        tech: "NVIDIA · Gemini · Claude · Ollama · BM25",
        description:
          "Streams answers via NDJSON across 12 configurable AI providers or falls back seamlessly to zero-cost offline study-note search.",
      },
      {
        id: "sqlite-wal",
        label: "SQLite WAL & Automated QA",
        layer: "output",
        tech: "SQLite (18 Tables) · 210 Pytest · CI",
        description:
          "Persists student progress, spaced-repetition decks, and school analytics concurrently while 210 automated tests guard every release.",
      },
    ],
  },
  {
    slug: "virpn",
    title: "Virpn",
    shortTitle: "Virpn",
    subtitle: "Zero-Budget Personal Onion VPN for Windows & Android (v0.4)",
    category: "Networking · Privacy · Cross-Platform",
    timeframe: "2026",
    role: "Creator & Systems Engineer",
    accent: "blue",
    summary:
      "A zero-budget personal Onion VPN that wraps Windows PC and Android traffic in a real 3-hop Tor circuit (Guard → Middle → Exit) with one switch—zero servers, zero subscriptions, and zero extra hardware.",
    resumeSummary:
      "Zero-budget cross-platform Onion VPN for Windows and Android (API 29–35) routing traffic through real 3-hop Tor circuits via sing-box/Wintun, native Android VpnService (hev-socks5-tunnel + libtor.so), and a Python FastAPI + React/WebView2 desktop control plane with Split Mode and PC-to-Phone Wi-Fi Hub sharing.",
    highlights: [
      "Full Onion Mode routes all Windows and Android traffic & DNS through 3 encrypted Tor relays while automatically blocking IPv6 and raw UDP leaks.",
      "Split Mode keeps browsers private behind Tor while letting trusted apps and sites (UPI, Banking, Calls, Games) use fast direct internet.",
      "Wi-Fi Hub (Virpn Link Protocol v1) shares a laptop's live Tor tunnel with an Android phone over home Wi-Fi (:10808) with fail-closed PAC and real-time WebSocket telemetry.",
      "Honest 15-second health watchdog verifies real Tor exit IPs over zero-leak SOCKS5h, supports instant circuit rotation (SIGNAL NEWNYM), and ships Windows installers & Android APKs.",
    ],
    metrics: [
      { label: "Platforms", value: "Windows + Android" },
      { label: "Routing", value: "3-Hop Tor Onion" },
      { label: "Infra Cost", value: "$0 Local Engine" },
    ],
    stack: ["Python", "FastAPI", "React", "TypeScript", "Kotlin", "Tor", "sing-box", "Wintun"],
    githubUrl: "https://github.com/pingakshgaur/Virpn",
    tldr: {
      problem:
        "Commercial VPNs require paid subscriptions and force you to trust a central server with your browsing logs, while browser-only Tor leaves desktop apps and phone traffic completely unprotected.",
      solution:
        "Engineered Virpn v0.4.0—a unified Windows desktop app (Python FastAPI + React/WebView2 + sing-box/Wintun) and native Kotlin Android app (VpnService + libtor.so + hev-socks5-tunnel) featuring Full Onion, Split Mode, and PC-to-Phone Wi-Fi Hub sharing.",
      impact:
        "Delivers real 3-hop Tor onion privacy across laptop and phone at $0 infrastructure cost, prevents DNS/IPv6/UDP leaks with live exit-IP verification, and packages standalone Windows installers and universal Android APKs.",
    },
    productContext:
      "Virpn started from a simple goal: get real multi-hop onion IP privacy across both laptop and phone with a single toggle switch and $0 budget—orchestrating official Tor, sing-box, and Android VpnService behind a clean Nothing-OS glass-box interface.",
    tradeoffs: [
      {
        title: "Local 3-Hop Tor Orchestration vs. Central VPS",
        detail:
          "Orchestrating official tor.exe on Windows and bundled libtor.so on Android eliminates monthly cloud VPS costs and single-server trust while still supporting instant circuit rotation and country pinning.",
      },
      {
        title: "Dual-Mode Packet Tunneling & Honest Watchdog",
        detail:
          "Pairs sing-box (Wintun TUN or zero-UAC System Proxy) on Windows with native VpnService + hev-socks5-tunnel on Android, backed by a 15-second SOCKS5h exit-IP watchdog that never fakes a protected state.",
      },
    ],
    outcomes: [
      "Shipped cross-platform v0.4.0 releases including an Inno Setup Windows installer, portable ZIP, and universal Android 10–15 APKs (arm64, armv7, x86, x64).",
      "Built Virpn Link Protocol v1 (/api/virpn/link & :10808 mixed SOCKS5/HTTP hub) enabling 1-tap PC-to-Phone tunnel sharing across home Wi-Fi.",
      "Eliminated DNS, IPv6, and raw UDP leaks via tor-dns/mapdns while keeping LAN subnets and 1-tap Split Mode exceptions (UPI, Banking, Calls) seamlessly reachable.",
    ],
    architecture: [
      {
        id: "virpn-ui",
        label: "Glass-Box PC & Android UI",
        layer: "input",
        tech: "React · WebView2 · Kotlin · Android 10–15",
        description:
          "One-switch monochrome client on Windows (System Tray + Edge WebView2) and Android with Full Onion, Split Mode exceptions, and 1-tap Wi-Fi Hub pairing.",
      },
      {
        id: "virpn-control",
        label: "FastAPI Control & Link v1",
        layer: "core",
        tech: "Python · FastAPI · WebSocket · PAC",
        description:
          "Streams live circuit telemetry over /ws/live, coordinates cross-version PC-to-Phone linking via /api/virpn/link, and runs a 15-second SOCKS5h exit-IP health watchdog.",
      },
      {
        id: "virpn-tunnel",
        label: "Packet & DNS Tunnel Engine",
        layer: "core",
        tech: "sing-box · Wintun · VpnService · hev-socks5",
        description:
          "Captures device IP traffic via Wintun TUN / System Proxy on Windows and native Android VpnService, forcing DNS through tor-dns/mapdns while blocking IPv6 & raw UDP leaks.",
      },
      {
        id: "virpn-tor",
        label: "3-Hop Tor Onion Network",
        layer: "output",
        tech: "tor.exe · libtor.so · ControlPort · GeoIP",
        description:
          "Builds 3-hop Guard → Middle → Exit circuits locally with offline GeoIP country resolution, instant SIGNAL NEWNYM identity rotation, and automatic stale-cache healing.",
      },
    ],
  },
  {
    slug: "scai-assistant",
    title: "SCAI Desktop Assistant",
    shortTitle: "SCAI",
    subtitle: "Hands-Free Voice OS Automation Engine",
    category: "Desktop Automation · Voice AI",
    timeframe: "2025",
    role: "Creator & Systems Developer",
    accent: "blue",
    summary:
      "A voice-controlled Python desktop assistant that automates everyday Windows tasks—launching applications, running web searches, managing system files, and controlling Spotify playback completely hands-free.",
    resumeSummary:
      "Voice-controlled Python desktop assistant that automates everyday Windows tasks—launching apps, running web searches, managing system files, and controlling Spotify via natural speech. Uses offline-first pyttsx3 voice synthesis with configurable profiles and deterministic command guardrails.",
    highlights: [
      "Automates app launching, web search, local file navigation, and Spotify media control via natural spoken commands.",
      "Uses offline-first pyttsx3 text-to-speech with configurable voice profiles for instant audio responses.",
      "Built deterministic intent routing and command guardrails before executing OS-level PyAutoGUI actions.",
      "Lightweight local Python architecture with zero dependency on bloated cloud-only assistant suites.",
    ],
    metrics: [
      { label: "Interface", value: "100% Voice" },
      { label: "Platform", value: "Windows OS" },
      { label: "Execution", value: "Local Python" },
    ],
    stack: ["Python", "Speech Recognition", "PyTTSx3", "PyAutoGUI", "OS Automation"],
    githubUrl: "https://github.com/pingakshgaur/Desktop-Assistant-SCAI",
    tldr: {
      problem:
        "Repetitive desktop context-switching—launching tools, searching the web, navigating files, and controlling media—breaks deep focus.",
      solution:
        "Engineered a local Python voice assistant combining speech recognition, intent routing, PyAutoGUI system automation, and configurable pyttsx3 voice synthesis.",
      impact:
        "Enables low-latency, hands-free desktop control without relying on bloated cloud-only assistant suites.",
    },
    productContext:
      "SCAI was my entry point into personal AI automation: proving that lightweight local scripts paired with voice interaction can orchestrate real OS actions reliably. It directly sparked my current focus on modern Agentic AI and personal automation workflows.",
    tradeoffs: [
      {
        title: "Offline-First TTS via PyTTSx3",
        detail:
          "Used local pyttsx3 synthesis with configurable voice profiles to guarantee instant audio feedback and zero API latency on Windows.",
      },
      {
        title: "Deterministic Command Guardrails",
        detail:
          "Structured explicit intent matching before triggering PyAutoGUI file/app commands to avoid unintended desktop actions from misheard audio.",
      },
    ],
    outcomes: [
      "Automated app launching, web search, system file management, and Spotify control via speech.",
      "Delivered customizable voice feedback profiles for a responsive hands-free experience.",
      "Laid the architectural foundation for my current agentic automation experiments.",
    ],
    architecture: [
      {
        id: "speech-in",
        label: "Speech Capture",
        layer: "input",
        tech: "Python · SpeechRecognition",
        description:
          "Listens for natural spoken commands and transcribes audio into structured text triggers.",
      },
      {
        id: "intent-router",
        label: "Command & Intent Parser",
        layer: "ai",
        tech: "Rule + Keyword Routing",
        description:
          "Classifies user intent into desktop automation categories: apps, web search, files, or media control.",
      },
      {
        id: "os-executor",
        label: "Windows Automation Layer",
        layer: "core",
        tech: "PyAutoGUI · OS Modules",
        description:
          "Executes local OS actions—launching applications, managing files, opening queries, and controlling Spotify.",
      },
      {
        id: "voice-out",
        label: "Configurable Voice Engine",
        layer: "output",
        tech: "PyTTSx3 (Local TTS)",
        description:
          "Provides immediate spoken confirmation with customizable voice rate, volume, and tone settings.",
      },
    ],
  },
];

export const LAB_ITEMS: LabItem[] = [
  {
    id: "agentic-personal-ops",
    title: "Personal Agentic Automation Suite",
    tag: "Agentic AI",
    status: "Active Exploration",
    summary:
      "Designing personal AI workflows that chain research, note synthesis, and daily task automation using modern coding & reasoning agents.",
    backTitle: "Inside the Agentic Workflow",
    backDetails: [
      "Explores multi-step tool calling, context retrieval, and structured handoffs between reasoning models.",
      "Automates repetitive personal research, repo exploration, and note organization to free up focus time.",
      "Built around clear specs and human-in-the-loop checkpoints so outputs stay reliable and predictable.",
    ],
    workflow: ["Trigger / Goal", "Context Retrieval", "Agent Execution", "Structured Output"],
    tools: ["Antigravity", "Claude", "Codex", "Perplexity", "Python"],
    accent: "purple",
  },
  {
    id: "sih-25",
    title: "Hackathons & SIH '25",
    tag: "Hackathon",
    status: "Cash Prize Winner · SIH Qualifier",
    summary:
      "Won university hackathons with cash prizes and cleared Smart India Hackathon (SIH '25) internal qualification under tight build constraints.",
    backTitle: "Hackathon Execution Breakdown",
    backDetails: [
      "Built working solutions on real-world problem statements and won university hackathons with cash prizes.",
      "Cleared Presidency University's Smart India Hackathon (SIH '25) internal qualification round.",
      "Balanced product storytelling, architecture feasibility, and rapid full-stack prototyping under strict deadlines.",
    ],
    workflow: ["Problem Framing", "Rapid Spec", "System Architecture", "Pitch & Prototype"],
    tools: ["Product Strategy", "Full-Stack Prototyping", "Team Execution"],
    accent: "amber",
  },
  {
    id: "vibe-coded-microtools",
    title: "High-Velocity Vibe-Coded Micro-Tools",
    tag: "Automation",
    status: "Iterative Lab",
    summary:
      "Rapidly shipping focused utilities and UI experiments by pairing clear product specs with AI-assisted development and architectural review.",
    backTitle: "How I Ship Fast Without Breaking Quality",
    backDetails: [
      "Starts with a crisp 1-page product & UX spec before letting AI assistants generate scaffolding.",
      "Iterates tightly on interactive UI polish, edge cases, and manual verification before shipping.",
      "Turns weekend ideas into usable browser utilities and experimental interfaces in hours instead of weeks.",
    ],
    workflow: ["Product Spec", "AI-Assisted Build", "Manual Review & QA", "Ship"],
    tools: ["Vibe Coding", "Antigravity", "Next.js", "TypeScript", "FastAPI"],
    accent: "blue",
  },
  {
    id: "tech-club-ops",
    title: "University Tech Competitions",
    tag: "Community",
    status: "Coordinator & Host",
    summary:
      "Coordinating and hosting technical competitions in the Presidency University club—sharpening product communication, event ops, and leadership.",
    backTitle: "Leadership & Operations Impact",
    backDetails: [
      "Co-designed competition formats, technical prompts, and smooth judging logistics for student events.",
      "Hosted live technical sessions on stage, bridging organizers, participants, and faculty mentors.",
      "Strengthened cross-functional execution, clear communication, and community building on campus.",
    ],
    workflow: ["Challenge Design", "Operations", "Live Hosting", "Community Growth"],
    tools: ["Leadership", "Event Ops", "Technical Communication"],
    accent: "amber",
  },
];
