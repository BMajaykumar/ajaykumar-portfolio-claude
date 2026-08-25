/**
 * Single source of truth for every fact on the site.
 * All content here is transcribed from B M Ajaykumar's resume — edit freely,
 * the components render whatever lives in this file.
 */

export const identity = {
  name: "B M Ajaykumar",
  /** Rendered by the particle field in the hero. */
  heroWord: "AJAYKUMAR",
  title: "GenAI Developer · Full Stack Developer · AI Agent Developer",
  roles: ["GenAI Developer", "Full Stack Developer", "AI Agent Developer"],
  location: "Tamil Nadu, India",
  tagline:
    "I build AI systems that ship — multi-agent workflows, RAG pipelines, and the full-stack products around them.",
} as const;

export const contact = {
  email: "bmajaykumar3@gmail.com",
  github: "https://github.com/BMajaykumar",
  githubLabel: "github.com/BMajaykumar",
  linkedin: "https://www.linkedin.com/in/bm-ajaykumar",
  linkedinLabel: "linkedin.com/in/bm-ajaykumar",
  /**
   * Anti-scrape: never render this joined string into HTML at build time.
   * PhoneReveal assembles it client-side, only after an explicit click.
   */
  phoneParts: ["+91", "63854", "34291"],
  resumeHref: "/BM_Ajaykumar_Resume.pdf",
  resumeFilename: "BM_Ajaykumar_Resume.pdf",
} as const;

export const about = {
  /** First-person rewrite of the resume summary — same facts, human voice. */
  paragraphs: [
    "I'm a GenAI and full-stack developer with 1.5+ years of experience building AI-powered applications, enterprise web platforms, and intelligent automation systems. My work lives where models meet products: multi-agent workflows, RAG pipelines, and the React/Next.js/Node.js systems that make them usable.",
    "I work hands-on with Gemini, Claude, and LangChain, with a strong foundation in REST API design, prompt engineering, semantic search, and cloud-ready deployment. Early career, honestly stated — but everything below shipped, and the work is the argument.",
  ],
  strengths: [
    "AI Agent Development",
    "Full Stack Development",
    "Problem Solving",
    "System Design",
    "Team Collaboration",
    "Product Development",
    "Prompt Engineering",
    "Agile Development",
  ],
} as const;

export const experience = {
  role: "Junior Software Associate",
  company: "SNS Square",
  period: "2025 — Present",
  bullets: [
    "Design and develop AI-powered enterprise applications end-to-end using modern full-stack technologies.",
    "Build scalable, responsive frontend interfaces with React.js and Next.js.",
    "Develop backend services and REST APIs with Node.js and Express.js, backed by MongoDB and PostgreSQL.",
    "Implement AI-driven workflows and multi-agent automation using Gemini, Claude, and LangChain.",
    "Own features across the full software development lifecycle, from planning through deployment, in Git-based collaborative workflows.",
  ],
} as const;

export interface Project {
  index: string;
  title: string;
  subtitle: string;
  year: string;
  featured?: boolean;
  problem: string;
  built: string[];
  /** Rendered as the mono "pipeline strip" — the system, as a system. */
  pipeline: string[];
  stack: string[];
}

export const projects: Project[] = [
  {
    index: "001",
    title: "AI Resume Builder — Dragon Suite",
    subtitle: "Enterprise AI resume intelligence platform",
    year: "2026",
    featured: true,
    problem:
      "Helps users build ATS-optimized resumes, analyze job descriptions, and tailor resumes with AI — while preventing hallucinated content.",
    built: [
      "Dynamic resume editor supporting multiple professional templates.",
      "ATS scoring engine combining rule-based analysis with semantic similarity matching.",
      "AI tailoring workflows using Gemini with structured JSON outputs.",
      "Redis-based AI response caching — cutting token usage and response times.",
      "Deterministic PDF generation with Playwright and Puppeteer, plus resume versioning for safe edits.",
    ],
    pipeline: ["edit", "ats-score", "tailor:gemini", "cache:redis", "pdf"],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "Gemini API",
      "Tailwind CSS",
      "Playwright",
      "Puppeteer",
    ],
  },
  {
    index: "002",
    title: "Personalized AI Chatbot",
    subtitle: "RAG pipeline with LangChain, FAISS & Gemini",
    year: "2025",
    problem:
      "Ingests user-uploaded PDFs and answers questions grounded in that content — with cited sources for every answer.",
    built: [
      "Unified RAG pipeline handling ingestion, chunking, embedding, retrieval, and prompt construction.",
      "Semantic search over document embeddings using Sentence Transformers and a FAISS vector index.",
      "FastAPI endpoints for uploading, querying, and resetting indexed data, backed by a shared cached pipeline.",
      "React chat interface with real-time source attribution and optional retrieved-context display.",
    ],
    pipeline: ["ingest", "chunk", "embed", "retrieve:faiss", "cite"],
    stack: [
      "FastAPI",
      "LangChain",
      "Gemini API",
      "FAISS",
      "Sentence Transformers",
      "React",
    ],
  },
  {
    index: "003",
    title: "Course Marketplace & Application Portal",
    subtitle: "Full-stack course enrollment platform",
    year: "2025",
    problem:
      "Connects students with course providers — discovery, applications, document uploads, and fee payment — with Google Sheets running as a live, lightweight headless CMS.",
    built: [
      "Real-time Google Sheets integration acting as a headless CMS: live seat availability synced to the frontend, applications appended straight to admin spreadsheets.",
      "Performant React 19 + Vite frontend using TanStack Router and React Query for fast navigation and smart data caching.",
      "Secure document uploads (ID proofs, mark sheets) to AWS S3; Razorpay integrated for end-to-end fee payments.",
      "Application data synced across Google Sheets and MongoDB; confirmation emails automated via Nodemailer.",
    ],
    pipeline: ["browse", "apply", "upload:s3", "pay:razorpay", "sync:sheets"],
    stack: [
      "React 19",
      "Vite",
      "TanStack Query/Router",
      "Tailwind CSS",
      "Radix UI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Google Sheets API",
      "AWS S3",
      "Razorpay",
      "Nodemailer",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "JavaScript", "TypeScript"] },
  {
    group: "AI / GenAI",
    items: [
      "LangChain",
      "Agentic AI Systems",
      "Gemini",
      "Claude",
      "Prompt Engineering",
      "RAG",
    ],
  },
  {
    group: "Frontend",
    items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { group: "Databases", items: ["MongoDB", "PostgreSQL", "Redis"] },
  {
    group: "Tools",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Playwright",
      "Puppeteer",
      "Claude Code",
    ],
  },
];

export interface Certification {
  title: string;
  issuer: string;
  period?: string;
  featured?: boolean;
}

export const certifications: Certification[] = [
  {
    title: "Databricks Certified Generative AI Engineer Associate",
    issuer: "Databricks",
    period: "Jan 2026 – Jan 2028",
    featured: true,
  },
  { title: "Building with the Claude API", issuer: "Anthropic" },
  { title: "Introduction to Subagents", issuer: "Anthropic" },
  { title: "Introduction to Agent Skills", issuer: "Anthropic" },
  {
    title: "Introduction to Model Context Protocol (and Advanced Topics)",
    issuer: "Anthropic",
  },
  { title: "Fundamentals of Building AI Agents", issuer: "IBM" },
  {
    title: "AI Agents and Agentic AI with Python & Generative AI",
    issuer: "Vanderbilt University",
  },
  { title: "Introduction to Front-End Development", issuer: "Meta" },
];

export const education = {
  degree: "Bachelor of Science, Computer Science",
  school: "Dr. SNS Rajalakshmi College of Arts and Science",
  period: "2022 — 2025",
  gpa: "CGPA 8.5",
} as const;

/**
 * Concept vectors surfaced by the hero's retrieval interaction.
 * Every term is a real skill from the resume.
 */
export const fieldConcepts = [
  "RAG",
  "LangChain",
  "Agents",
  "Gemini",
  "Claude",
  "FAISS",
  "Redis",
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "MongoDB",
  "PostgreSQL",
  "FastAPI",
] as const;

export const siteMeta = {
  title: "B M Ajaykumar — GenAI & Full-Stack Developer",
  description:
    "GenAI developer building AI agents, RAG pipelines, and the full-stack products around them. React, Next.js, Node.js, Python — Gemini, Claude, LangChain.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
