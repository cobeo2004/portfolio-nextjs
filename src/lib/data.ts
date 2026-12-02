// Everything the site says about Simon lives here, so copy changes never touch layout code.
// Numbers come from the CV. Clients are described generically unless the work is public.

import { type TGithubRepoInformations } from "@/repositories/github-repo";
import type {
  TAward,
  TCapability,
  TCaseStep,
  TFact,
  TMusic,
  TNavItem,
  TProject,
  TProjectFilter,
  TProjectList,
  TRole,
  TSideProject,
  TSkill,
  TSkillTarget,
  TStackPanel,
  TSuggestedQuestion,
} from "../types";

export const getProjectsData: () => Promise<TProjectList[]> = async () => {
  try {
    const resp = await fetch("/api/repo");
    const data = (await resp.json()) as TGithubRepoInformations;
    return data.map((repo) => ({
      id: repo.id ?? 0,
      name: repo.name ?? "",
      full_name: repo.full_name ?? "",
      description: repo.description ?? "",
      date: repo.updated_at ?? new Date().toISOString(),
      language: repo.language ?? "",
      is_template: repo.is_template ?? false,
      stargazers_count: repo.stargazers_count ?? 0,
      watchers_count: repo.watchers_count ?? 0,
      html_url: repo.html_url ?? "",
      demoLink: repo.html_url ?? "",
    })) as TProjectList[];
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const siteConfig = {
  name: "Simon Nguyen",
  url: "https://simon-nguyen.space",
  role: "Full-stack and AI engineer",
  city: "Melbourne",
  email: "nxuantuanminh@gmail.com",
  now: "Full Stack Engineer at Plus Also Studios, building Unicorn",
  description:
    "Full-stack and AI engineer in Melbourne building AI agents on solid backends.",
  // Cut-out photo for the home hero. Set it to null to show the SN mark instead.
  portrait: {
    src: "/img/simon.webp",
    alt: "Simon Nguyen",
    width: 842,
    height: 694,
  } as null | {
    src: string;
    alt: string;
    width: number;
    height: number;
  },
  links: {
    github: "https://github.com/cobeo2004",
    linkedin: "https://www.linkedin.com/in/simon-nguyen-7836822b5/",
    cv: "/assets/pdf/CV.pdf",
    collective: "https://house-of-imaginaries.com/",
  },
};

// The role on the left of the home hero, cycled in this order.
export const heroRoles = [
  "Full-stack engineer",
  "AI engineer",
  "Forward deployed engineer",
  "Software engineer",
];

// Project screenshots that show through the water behind the home hero, in this order.
export const heroRevealShots = [
  "/img/trustlane.webp",
  "/img/dailyos.webp",
  "/img/foundry.webp",
  "/img/zth.webp",
  "/img/lynn.webp",
  "/img/hoi.webp",
];

export const navItems: TNavItem[] = [
  {
    href: "/",
    key: "home",
    title: "Home",
    sub: "real builds, the numbers, how I work",
  },
  {
    href: "/work",
    key: "work",
    title: "Work",
    sub: "twelve projects, filter by what you need",
  },
  {
    href: "/work/syncnapse",
    key: "case",
    title: "Syncnapse",
    sub: "case study: the Founder Mode winner",
  },
  {
    href: "/about",
    key: "about",
    title: "About",
    sub: "experience, awards, what I reach for",
  },
  {
    href: "/contact",
    key: "contact",
    title: "Contact",
    sub: "email, a form, or ask my CV",
  },
];

export const factsData: TFact[] = [
  {
    count: null,
    pre: "",
    suf: "",
    label: "1st",
    text: "Founder Mode track at Agentic AI Build Week 2026, out of 300+ teams",
  },
  {
    count: 10,
    pre: "",
    suf: "+ h",
    label: "10+ h",
    text: "of manual reporting saved per client at Arcadian Digital",
  },
  {
    count: 90,
    pre: "",
    suf: "%",
    label: "90%",
    text: "document autofill with under 2% audited error, on-prem",
  },
  {
    count: null,
    pre: "",
    suf: "",
    label: "0.1 ms",
    text: "repeat answers from my Rust inference cache, down from 590 ms",
  },
];

export const stackPanels: TStackPanel[] = [
  {
    slug: "syncnapse",
    meta: "2026 / Voice agent / Hackathon win",
    title: "Sync",
    hl: "napse",
    desc: "An AI teammate that joins live calls, knows when it is spoken to, and turns meetings into company memory a person approves.",
    tags: ["Speech to text", "Turn detection", "Monorepo"],
    nums: [
      { big: "1st", small: "Founder Mode track, 300+ teams" },
      { big: "3", small: "call platforms: Meet, Teams, Zoom" },
    ],
    cta: { href: "/work/syncnapse", label: "Read case study" },
  },
  {
    slug: "trustlane",
    meta: "2026 / Agent workflows / House of Imaginaries",
    title: "Trust",
    hl: "lane",
    desc: "An AI warranty coordinator for EV dealers. Two bounded agents, compliance checks in plain code, voice calls to technicians, and a person signs every claim.",
    tags: ["Bounded agents", "ElevenLabs", "Source-linked facts"],
    nums: [
      { big: "33", small: "behavioural scenarios passed" },
      { big: "9/9", small: "checks on the final walkthrough" },
    ],
    cta: {
      href: "https://trustlane.house-of-imaginaries.com/",
      label: "Visit the site",
      external: true,
    },
  },
  {
    slug: "document-ai",
    meta: "2025-2026 / On-prem RAG / Mizco",
    title: "Doc",
    hl: "ument",
    after: " AI",
    desc: "A privacy-first multi-agent assistant that reads PDFs, Word files and spreadsheets and fills in technical outcome documents, with every filled field traced back to its source.",
    tags: ["Llama 3.1", "olmOCR", "FAISS", "FastAPI"],
    nums: [
      { big: "80 h", small: "of manual assembly cut to minutes" },
      { big: "<2%", small: "audited error at 90% autofill" },
    ],
  },
  {
    slug: "edge",
    meta: "2026 / Agentic platform / Arcadian Digital",
    title: "",
    hl: "Edge",
    desc: "An AI marketing operations platform joining 10+ platforms for 20+ client accounts, used daily by a 15-person team, with agents that research content, forecast campaigns and write the reports.",
    tags: ["AI agents", "Python", "Integrations", "Forecasting"],
    nums: [
      { big: "10+ h", small: "of manual reporting saved per client" },
      { big: "10+", small: "platforms behind one layer" },
    ],
  },
  {
    slug: "rsdecider",
    meta: "2026 / Inference server / Rust",
    title: "RS",
    hl: "Decider",
    desc: "A Rust inference server for decision models on ONNX Runtime. It coalesces duplicate requests, caches in two tiers, and sheds load before latency climbs.",
    tags: ["Rust", "tokio", "axum", "ONNX Runtime", "Redis"],
    nums: [
      { big: "0.1 ms", small: "repeat answers, from about 590 ms" },
      { big: "100 → 1", small: "identical requests, one model run" },
    ],
  },
  {
    slug: "zero-to-hero",
    meta: "2026 / Product design and build / IBM SkillsBuild concept",
    title: "Zero to ",
    hl: "hero",
    desc: "A manager-first way for teams to learn AI at work: one protected hour a week for four weeks, plus private crews for people changing careers.",
    tags: ["Next.js", "Convex", "IBM Carbon"],
    nums: [
      { big: "1 h", small: "protected each week, set by the manager" },
      { big: "2", small: "tracks: grow in role, change careers" },
    ],
  },
];

export const marqueeIcons = [
  "rust",
  "go",
  "typescript",
  "python",
  "postgresql",
  "redis",
  "openai",
  "anthropic",
  "googlegemini",
  "elevenlabs",
  "onnx",
  "fastapi",
  "nextdotjs",
  "supabase",
  "docker",
  "kubernetes",
] as const;

export const projectsData: TProject[] = [
  {
    slug: "syncnapse",
    title: "Sync",
    hl: "napse",
    meta: "2026 / Voice agent / Hackathon win",
    desc: "An AI teammate that joins live calls, knows when it is spoken to, and turns meetings into company memory a person approves.",
    cats: ["ai"],
    size: "wide",
    thumb: {
      kind: "tile",
      tone: "cobalt",
      big: "1st",
      small: "Founder Mode track, Agentic AI Build Week 2026",
    },
    link: { href: "/work/syncnapse", label: "Read case study" },
  },
  {
    slug: "trustlane",
    title: "Trust",
    hl: "lane",
    meta: "2026 / House of Imaginaries",
    desc: "An AI warranty coordinator for EV dealers: bounded agents, plain-code compliance checks, and a person signs every claim.",
    cats: ["ai", "design"],
    size: "half",
    thumb: {
      kind: "image",
      src: "/img/trustlane.webp",
      alt: "TrustLane landing page and claims dashboard",
    },
    link: {
      href: "https://trustlane.house-of-imaginaries.com/",
      label: "Visit the site",
      external: true,
    },
  },
  {
    slug: "zero-to-hero",
    title: "Zero to ",
    hl: "hero",
    meta: "2026 / Product design / IBM SkillsBuild concept",
    desc: "A manager-first way for teams to learn AI at work, one protected hour a week, plus private crews for career changers.",
    cats: ["design", "ai"],
    size: "half",
    thumb: {
      kind: "image",
      src: "/img/zth.webp",
      alt: "From Zero to Hero landing page",
    },
  },
  {
    slug: "document-ai",
    title: "Document AI",
    meta: "2025-2026 / On-prem RAG",
    desc: "Multi-agent document assembly for Mizco, on-prem, every field traced to its source.",
    cats: ["ai", "backend"],
    size: "third",
    thumb: {
      kind: "tile",
      tone: "ink",
      big: "90%",
      small: "autofill, under 2% audited error, 80 h cut to minutes",
    },
  },
  {
    slug: "edge",
    title: "Edge",
    meta: "2026 / Arcadian Digital",
    desc: "One platform over 10+ marketing tools, with agents that research, forecast and report.",
    cats: ["ai", "backend"],
    size: "third",
    thumb: {
      kind: "tile",
      tone: "soft",
      big: "10+ h",
      small: "of manual reporting saved per client",
    },
  },
  {
    slug: "rsdecider",
    title: "RSDecider",
    meta: "2026 / House of Imaginaries / Rust",
    desc: "An ONNX inference server with request coalescing, a two-tier cache and load shedding.",
    cats: ["backend"],
    size: "third",
    thumb: {
      kind: "tile",
      tone: "ink",
      big: "0.1 ms",
      small: "repeat answers, from about 590 ms",
    },
  },
  {
    slug: "dailyos",
    title: "DailyOS",
    meta: "2026 / My own app / Tauri 2",
    desc: "Calendar, tasks, focus and reflection in one place, with a timer in the MacBook notch.",
    cats: ["design"],
    size: "half",
    thumb: {
      kind: "image",
      src: "/img/dailyos.webp",
      alt: "DailyOS Today view",
    },
  },
  {
    slug: "software-factory",
    title: "Software factory",
    meta: "In design / Self-hosted",
    desc: "A board where coding agents plan, build and wait for your approval, on any harness.",
    cats: ["ai", "design"],
    size: "half",
    thumb: {
      kind: "image",
      src: "/img/foundry.webp",
      alt: "Software Factory board",
    },
  },
  {
    slug: "kitsune",
    title: "Kitsune",
    meta: "2026 / Go",
    desc: "Distributed full-text search with gossip membership and checksum-verified S3 snapshots.",
    cats: ["backend"],
    size: "third",
    thumb: {
      kind: "tile",
      tone: "cobalt",
      big: "Search",
      small: "gRPC over Bleve shards, NATS JetStream writes",
    },
    link: {
      href: "https://github.com/cobeo2004",
      label: "On GitHub",
      external: true,
    },
  },
  {
    slug: "scope-eattt",
    title: "Scope Eattt",
    meta: "2026 / House of Imaginaries",
    desc: "Share a code, swipe nearby places together, and the winning lunch spot lands on every screen at once.",
    cats: ["backend"],
    size: "third",
    thumb: {
      kind: "tile",
      tone: "soft",
      big: "Outbox",
      small: "no event lost: Redis and BullMQ relay",
    },
    link: {
      href: "https://github.com/cobeo2004",
      label: "On GitHub",
      external: true,
    },
  },
  {
    slug: "unibuz",
    title: "Unibuz",
    meta: "2025-2026 / Founding engineer",
    desc: "An AI social platform for students across web, mobile and Supabase.",
    cats: ["ai", "backend"],
    size: "third",
    thumb: {
      kind: "tile",
      tone: "ink",
      big: "40+",
      small: "Edge Functions run the platform; AI translation costs down 85%",
    },
  },
  {
    slug: "lynn-le",
    title: "Lynn Le",
    meta: "Design and build / Astro, GSAP",
    desc: "A playful portfolio for a business analytics student, folders and all.",
    cats: ["design"],
    size: "wide",
    thumb: {
      kind: "image",
      src: "/img/lynn.webp",
      alt: "Lynn Le portfolio home page",
    },
    link: {
      href: "https://lynnle.vercel.app/",
      label: "Visit the site",
      external: true,
    },
  },
];

export const projectFilters: TProjectFilter[] = [
  { key: "all", label: "All" },
  { key: "ai", label: "AI systems" },
  { key: "backend", label: "Backend" },
  { key: "design", label: "Product and design" },
];

export const experienceData: TRole[] = [
  {
    logo: {
      src: "/img/logo-plus-also-studios.png",
      alt: "Plus Also Studios logo",
      fill: true,
    },
    mono: "PA",
    title: "Full Stack Engineer",
    org: "Plus Also Studios (Howatson+Company), Melbourne",
    when: "Nov 2026 - Now",
    points: [
      "Engineering Unicorn (unicornapp.io), the studio's AI campaign production platform for on-brand assets, personalisation at scale and attribution.",
    ],
  },
  {
    logo: {
      src: "/img/logo-blank-theory.png",
      alt: "Blank Theory logo",
      fill: true,
    },
    mono: "BT",
    title: "AI Product Engineer",
    org: "Blank Theory, Mount Waverley (part-time)",
    when: "Oct 2026 - Nov 2026",
    points: [
      "Crafting agents into the product, from first prototype to release.",
    ],
  },
  {
    logo: { src: "/img/logo-unibuz.svg", alt: "Unibuz logo", fill: true },
    mono: "UB",
    title: "Founding Software Engineer",
    org: "Unibuz, South Yarra (contract)",
    when: "Feb 2025 - Nov 2026",
    points: [
      "Built the production backend of a social platform for Australian university students: 40+ Supabase Edge Functions for auth, AI, Stripe payments, anomaly detection and notifications.",
      "Built AI moderation with Gemini 2.5 Flash across text, images and media, triggered from the database on every submission, cutting manual review and lifting production by up to 40%.",
      "Added a wellbeing pipeline that scores posts and comments, tracks 7-day averages and alerts counsellors when community wellbeing drops.",
      "Shipped people and tribe recommendations on pgvector embeddings blended with social-graph overlap, and an AI translation CLI that cut translation cost by up to 85%.",
    ],
  },
  {
    logo: { src: "/img/logo-arcadian-mark.png", alt: "Arcadian Digital logo" },
    mono: "AD",
    title: "Junior AI Developer",
    org: "Arcadian Digital, Melbourne",
    when: "Mar 2026 - Oct 2026",
    points: [
      "Built Edge from scratch to production as the primary developer: an AI marketing operations platform in Python joining 10+ platforms (Meta Ads, Google Ads, GA4, Search Console, Harvest, ClickUp), used daily by a 15-person team across 20+ client accounts.",
      "Automated the marketing workflow with agents that research content, forecast performance and publish to LinkedIn, saving 10+ hours of manual reporting per client.",
      "Hardened RAG chatbots against prompt injection until successful attacks dropped to near zero across client deployments.",
      "Delivered full-stack features across 8+ client sites, including CitiPower, Deutscher and Hackett, Luna Park and Goulburn Region Tourism, with Playwright tests and Core Web Vitals tuning.",
    ],
  },
  {
    logo: { src: "/img/logo-mizco.png", alt: "Mizco logo" },
    mono: "MZ",
    title: "AI Engineer",
    org: "Mizco, Melbourne (contract, remote)",
    when: "Nov 2025 - Oct 2026",
    points: [
      "Built a privacy-first multi-agent assistant that ingests PDF, DOCX and XLSX files, chunks them for RAG and fills in technical outcome documents with grounded, auditable facts.",
      "Cut about 80 hours of manual document assembly to minutes, at 90%+ autofill with under 2% error in audits.",
      "Ran it on the client's own hardware: Llama 3.1, olmOCR, EmbeddingGemma, FAISS and FastAPI, with agent tools that edit tables and sections on request.",
    ],
  },
  {
    mono: "AQ",
    title: "Lead Engineer",
    org: "Aqius Enterprises Atlantis, Melbourne",
    when: "Feb 2025 - Nov 2025",
    points: [
      "Technical lead for a concurrent audio-logging and AI threat-detection system for vulnerable people, guiding the team through the whole lifecycle.",
      "Designed a Bun and Fastify monorepo in Docker for on-prem deployment, with end-to-end types over tRPC to the Next.js dashboard and Expo apps.",
      "Wrote a Go package for real-time tRPC and PostgreSQL messaging, RSA-encrypted the audio, and ran the Whisper threat-detection pipeline.",
    ],
  },
  {
    logo: {
      src: "/img/logo-victory-minerals.png",
      alt: "Victory Minerals logo",
      fill: true,
    },
    mono: "VM",
    title: "Full-Stack Engineer",
    org: "Victory Minerals, Ballarat Gold Mine (contract)",
    when: "Mar 2024 - Dec 2024",
    points: [
      "Built a management information system for daily mine operations with Next.js, tRPC and PostgreSQL.",
      "Digitised legacy paper shift logs with OCR and added Gemini summaries that surface the day's operational trends.",
    ],
  },
];

export const moreProjectsData: TSideProject[] = [
  {
    year: "2026",
    name: "GSC Explorer",
    desc: "Agentic analytics over 431K rows of Search Console data; a durable workflow loads only the days each question needs.",
  },
  {
    year: "2026",
    name: "Trend Analysis RAG",
    desc: "RAG over 27K+ search trends in 84 countries, mixing vector search with structured filters.",
  },
  {
    year: "2026",
    name: "Edge Runtime",
    desc: "A Supabase-style edge-function runtime that spawns sandboxed Deno workers from Node, Bun or Deno, published on npm.",
  },
  {
    year: "2026",
    name: "Alya",
    desc: "An LLM localisation CLI for .po files in 11 languages, with a React and Ink terminal UI.",
  },
  {
    year: "2026",
    name: "ProofVault.Tech",
    desc: "Backend and streaming: Redis migration, Go event listeners and LiveKit audio.",
  },
  {
    year: "2025",
    name: "pg-rmq-publisher",
    desc: "Bridges Postgres LISTEN/NOTIFY into RabbitMQ with CPU-aware worker pools.",
  },
  {
    year: "2025",
    name: "MedViệtAI",
    desc: "Solution architecture for a sovereign Vietnamese healthcare LLM. Top 2 of 48+ teams.",
  },
  {
    year: "2026",
    name: "SolarCycleAI",
    desc: "Built in 8 hours at Watt The Hack: forecasts which solar assets fail next and plans the cheapest route to recover them. Top 10.",
  },
  {
    year: "2025",
    name: "Botanic Nail Bar",
    desc: "Booking, rostering and staff management for a Cheltenham salon, built with Next.js and Convex.",
  },
  {
    year: "2025",
    name: "YouTube Jam",
    desc: "A watch-together app with sub-second sync of playback, queue and presence over Firebase.",
  },
];

export const awardsData: TAward[] = [
  {
    big: "1st",
    title: "Agentic AI Build Week 2026, Founder Mode track",
    text: "Southeast Asia's largest AI hackathon, with 3,000+ builders and 300+ teams. Won with Syncnapse; pitched to the judges and led full-stack and AI development.",
    link: "/work/syncnapse",
  },
  {
    big: "Top 2",
    title: "Vietnamese Startup Challenge 2025",
    text: "Of 48+ teams, with MedViệtAI. Solution architect for a sovereign healthcare LLM.",
  },
  {
    big: "Top 10",
    title: "Watt The Hack 2026",
    text: "Of 32 teams, with SolarCycleAI, at MLAI and Monash DeepNeuron's hackathon. Built and pitched in 8 hours.",
  },
  {
    big: "4",
    title: "Anthropic Academy certificates",
    text: "Claude Code in Action, Claude with the Anthropic API, Model Context Protocol, and agent skills, 2026.",
  },
  {
    big: "BCS",
    title: "Swinburne University of Technology",
    text: "Bachelor of Computer Science, Feb 2023 - Oct 2025.",
  },
];

export const capabilitiesData: TCapability[] = [
  {
    title: "AI and ML",
    text: "Agents and tool use, multi-agent systems, RAG, FAISS and pgvector, OCR pipelines, voice agents, prompt-injection guardrails, ONNX Runtime.",
  },
  {
    title: "Backend",
    text: "TypeScript, Python, Go, Rust. NestJS, FastAPI, Hono, Fastify, Gin, tRPC, oRPC. RabbitMQ, NATS, BullMQ.",
  },
  {
    title: "Data and infra",
    text: "PostgreSQL, Redis, Prisma, Drizzle, Supabase. Docker, Kubernetes, AWS, Cloudflare, Vercel.",
  },
  {
    title: "Delivery",
    text: "Requirements, live demos, stakeholder updates, Playwright tests, on-prem deployment.",
  },
];

export const skillsData: TSkill[] = [
  {
    label: "LLM agents and tool use",
    to: ["syncnapse", "trustlane", "docai", "edge"],
  },
  { label: "RAG and vector search", to: ["docai", "edge", "unibuz"] },
  { label: "Voice: STT and turn-taking", to: ["syncnapse", "trustlane"] },
  { label: "Go and Rust services", to: ["rsdecider", "kitsune"] },
  { label: "Postgres, Redis, queues", to: ["rsdecider", "kitsune", "unibuz"] },
  { label: "Next.js and Expo", to: ["edge", "unibuz"] },
];

export const skillTargets: TSkillTarget[] = [
  { id: "syncnapse", label: "Syncnapse" },
  { id: "trustlane", label: "TrustLane" },
  { id: "docai", label: "Document AI" },
  { id: "edge", label: "Edge" },
  { id: "rsdecider", label: "RSDecider" },
  { id: "kitsune", label: "Kitsune" },
  { id: "unibuz", label: "Unibuz" },
];

export const suggestedQuestions: TSuggestedQuestion[] = [
  {
    question: "What did you build at Arcadian Digital?",
    fallback:
      "Edge: an AI marketing operations platform I built from scratch to production as the primary developer. It joins 10+ platforms (Meta Ads, Google Ads, GA4, Search Console, Harvest, ClickUp), is used daily by a 15-person team across 20+ client accounts, and its agents save 10+ hours of manual reporting per client.",
  },
  {
    question: "What is your strongest backend work?",
    fallback:
      "RSDecider, a Rust inference server on ONNX Runtime. Request coalescing runs 100 identical in-flight questions through the model once, a two-tier cache answers repeats in 0.1 ms instead of about 590 ms, and deadline-aware load shedding keeps latency flat when the machine is full.",
  },
  {
    question: "How do you make agents safe for a business?",
    fallback:
      "Models reason, plain code checks the rules, and a person signs off. In TrustLane that meant two bounded agents, deterministic compliance checks and human sign-off on every claim. At Arcadian I hardened RAG chatbots until successful prompt injections dropped to near zero.",
  },
  {
    question: "What are you working on now?",
    fallback:
      "I'm a full-stack engineer at Plus Also Studios, part of Howatson+Company, building Unicorn: an AI campaign production platform for on-brand assets, personalisation and attribution. For anything else, email me from the contact page.",
  },
];

export const collectiveData = {
  name: "House of Imaginaries",
  url: "https://house-of-imaginaries.com/",
  blurb:
    "A small collective of curious makers who turn half-asleep what-ifs into things you can hold, click and keep. Everything ships on GitHub first.",
  projects: [
    { name: "TrustLane", stack: "Next.js, Convex, Agents SDK, ElevenLabs" },
    { name: "RSDecider", stack: "Rust, tokio, axum, ONNX Runtime" },
    { name: "Scope Eattt", stack: "SvelteKit, SSE, Postgres, Redis" },
  ],
};

export const caseStudySteps: TCaseStep[] = [
  {
    rail: "Joins",
    title: "Joins the call",
    text: "A meeting bot joins Google Meet, Teams or Zoom like any participant and streams the audio in.",
    log: { who: "bot", line: "Joined Google Meet, streaming audio" },
  },
  {
    rail: "Hears",
    title: "Hears every turn",
    text: "Speech to text and turn detection split the conversation into who said what, and when they finished.",
    log: { who: "NV", line: "Can we merge the router fix before Friday?" },
  },
  {
    rail: "Addressed?",
    title: "Was it spoken to?",
    text: "An addressing router decides whether a turn is meant for the agent. Most of my week went into tuning this one file.",
    log: {
      who: "router",
      line: "Not for the agent, staying quiet",
      tone: "no",
    },
  },
  {
    rail: "My turn?",
    title: "Is it a good moment?",
    text: "A floor controller holds the reply until speaking would not cut anyone off.",
    log: {
      who: "SN",
      line: "Syncnapse, what did we decide about memory? Addressed, waiting for a pause",
      tone: "yes",
    },
  },
  {
    rail: "Answers",
    title: "Answers out loud",
    text: "The reply is spoken back into the call. Task routing suggests whether follow-up work goes to a person, an agent or both, with its reasoning.",
    log: {
      who: "AI",
      line: "Memory stays proposed until someone approves it.",
      tone: "ai",
    },
  },
  {
    rail: "Remembers",
    title: "Remembers, with approval",
    text: "A slower worker proposes what should become company memory. A person approves it, and permission layers decide who can read it.",
    log: {
      who: "memory",
      line: "Proposed: router fix due Friday. Waiting for approval",
    },
  },
];

export const musicDb = (): TMusic[] => {
  return [
    {
      id: 1,
      name: "Zenzenzense",
      description: "OST of Kimi no Nawa (Your Name)",
      artist: "Radwimps",
      musicUrl: "/assets/music/song/zenzenzense.mp3",
      coverUrl: "/assets/music/cover/your-name.jpg",
    },
    {
      id: 2,
      name: "Nandemonaiya",
      description: "OST of Kimi no Nawa (Your Name)",
      artist: "Radwimps",
      musicUrl: "/assets/music/song/nandemonaiya.mp3",
      coverUrl: "/assets/music/cover/your-name.jpg",
    },
    {
      id: 3,
      name: "Dream Lantern",
      description: "OST of Kimi no Nawa (Your Name)",
      artist: "Radwimps",
      musicUrl: "/assets/music/song/dream-lantern.mp3",
      coverUrl: "/assets/music/cover/your-name.jpg",
    },
    {
      id: 4,
      name: "Sparkle",
      description: "OST of Kimi no Nawa (Your Name)",
      artist: "Radwimps",
      musicUrl: "/assets/music/song/sparkle.mp3",
      coverUrl: "/assets/music/cover/your-name.jpg",
    },
    {
      id: 5,
      name: "Suzume",
      description: "OST of Suzume",
      artist: "Radwimps",
      musicUrl: "/assets/music/song/suzume.mp3",
      coverUrl: "/assets/music/cover/suzume.jpg",
    },
    {
      id: 6,
      name: "Grand Escape",
      description: "OST of Weathering with You",
      artist: "Radwimps",
      musicUrl: "/assets/music/song/grand-escape.mp3",
      coverUrl: "/assets/music/cover/weathering-with-you.jpg",
    },
    {
      id: 7,
      name: "Saraba",
      description: "Opening of Blue Box Season 1",
      artist: "Macaroni Empitsu",
      musicUrl: "/assets/music/song/saraba.mp3",
      coverUrl: "/assets/music/cover/blue-box.jpg",
    },
    {
      id: 8,
      name: "Same blue",
      description: "Opening of Blue Box Season 1",
      artist: "Hige Dandism",
      musicUrl: "/assets/music/song/same-blue.mp3",
      coverUrl: "/assets/music/cover/blue-box.jpg",
    },
    {
      id: 9,
      name: "Pretender",
      description: "Famous song from Hige Dandism",
      artist: "Hige Dandism",
      musicUrl: "/assets/music/song/pretender.mp3",
      coverUrl: "/assets/music/cover/pretender.jpg",
    },
    {
      id: 10,
      name: "Fiction",
      description: "Opening of Wotakoi Season 1",
      artist: "sumika",
      musicUrl: "/assets/music/song/fiction.mp3",
      coverUrl: "/assets/music/cover/wotakoi.jpg",
    },
    {
      id: 11,
      name: "Tracing that dream",
      description: "Another famous song from Yoasobi",
      artist: "Yoasobi",
      musicUrl: "/assets/music/song/tracing-that-dream.mp3",
      coverUrl: "/assets/music/cover/yoasobi.jpg",
    },
    {
      id: 12,
      name: "Fireworks",
      description:
        "Famous song from DAOKO x Kenshi Yonezu, opening of Fireworks, and it’s even more famous than the film itself :)",
      artist: "DAOKO x Kenshi Yonezu",
      musicUrl: "/assets/music/song/fireworks.mp3",
      coverUrl: "/assets/music/cover/fireworks.jpg",
    },
    {
      id: 13,
      name: "Racing into the night",
      description:
        "Most famous song of Yoasobi, if you have not heard it then you don’t know nothing about Japan",
      artist: "Yoasobi",
      musicUrl: "/assets/music/song/racing-into-the-night.mp3",
      coverUrl: "/assets/music/cover/yoasobi.jpg",
    },
    {
      id: 14,
      name: "Setting sun",
      description:
        "Opening of Boku no Kokoro no Yabai Yatsu (The Dangers in My Heart) Season 1",
      artist: "Yorushika",
      musicUrl: "/assets/music/song/setting-sun.mp3",
      coverUrl: "/assets/music/cover/boku-no-yabai-1.jpg",
    },
    {
      id: 15,
      name: "I am",
      description:
        "Opening of Boku no Kokoro no Yabai Yatsu (The Dangers in My Heart) Season 2",
      artist: "Atarayo",
      musicUrl: "/assets/music/song/i-am.mp3",
      coverUrl: "/assets/music/cover/boku-no-yabai-2.jpg",
    },
    {
      id: 16,
      name: "Cinderella",
      description: "Opening of Komi can’t communicate Season 1",
      artist: "Cidergirl",
      musicUrl: "/assets/music/song/cinderella.mp3",
      coverUrl: "/assets/music/cover/komi.jpg",
    },
    {
      id: 17,
      name: "Silhouette",
      description: "The holy anthem of anime world, from opening 16 of Naruto.",
      artist: "Kanaboon",
      musicUrl: "/assets/music/song/silhouette.mp3",
      coverUrl: "/assets/music/cover/naruto.jpg",
    },
    {
      id: 18,
      name: "Harenohini",
      description:
        "The ending theme for Kaoru Hana wa Rin to Saku (The Fragrant Flower Blooms with Dignity)",
      artist: "Reira Ushio",
      musicUrl: "/assets/music/song/harenohini.mp3",
      coverUrl: "/assets/music/cover/kaoru-hana.jpg",
    },
    {
      id: 19,
      name: "Your gaze, Crespucular",
      description:
        "Opening of Kaoru Hana wa Rin to Saku (The Fragrant Flower Blooms with Dignity)",
      artist: "Tatsuya Hikani",
      musicUrl: "/assets/music/song/your-gaze-crespucular.mp3",
      coverUrl: "/assets/music/cover/kaoru-hana.jpg",
    },
    {
      id: 20,
      name: "Blue Bird",
      description:
        "Another holy anthem of anime world, from opening 3 of Naruto.",
      artist: "Ikimonogakari",
      musicUrl: "/assets/music/song/blue-bird.mp3",
      coverUrl: "/assets/music/cover/naruto.jpg",
    },
    {
      id: 21,
      name: "Iris Out",
      description:
        "New generation of holy anthem, from opening of Chainsaw Man - The Movie: Reze Arc",
      artist: "Kenshi Yonezu",
      musicUrl: "/assets/music/song/iris-out.mp3",
      coverUrl: "/assets/music/cover/chainsaw-man.jpg",
    },
    {
      id: 22,
      name: "Love Dramatic",
      description:
        "Opening of Kaguya-sama: Love is War Season 1, crafted by the GOAT Masayuki Suzuki",
      artist: "Masayuki Suzuki",
      musicUrl: "/assets/music/song/love-dramatic.mp3",
      coverUrl: "/assets/music/cover/kaguya-sama.jpg",
    },
    {
      id: 23,
      name: "DADDY-DADDY-DO",
      description:
        "Opening of Kaguya-sama: Love is War Season 2, crafted by the GOAT Masayuki Suzuki",
      artist: "Masayuki Suzuki",
      musicUrl: "/assets/music/song/daddy-daddy-do.mp3",
      coverUrl: "/assets/music/cover/kaguya-sama.jpg",
    },
  ];
};
