export interface StackItem {
  name: string;
  role: string;
}

export interface StackColumn {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: StackItem[];
}

export interface SkillDomain {
  code: string;
  title: string;
  focus: string;
  summary: string;
  practices: string[];
}

export type ProjectDomain =
  | "AI & VISION"
  | "AI & FULL-STACK"
  | "SYSTEMS"
  | "SECURITY";

export type ProjectCategory = "ALL" | ProjectDomain;

export interface PipelineStage {
  step: string;
  stage: string;
  detail: string;
}

export interface ProjectCase {
  id: string;
  slug: string;
  indexNumber: string;
  figureNumber: string;
  category: ProjectDomain;
  featuredOnHome: boolean;
  year: string;
  role: string;
  title: string;
  subtitle: string;
  stack: string[];
  summary: string;
  architecturePipeline: PipelineStage[];
  deliverables: string[];
  architectureNotes: {
    challenge: string;
    solution: string;
    tradeoff: string;
    repoUrl: string;
    liveUrl?: string;
  };
}

export interface EducationEntry {
  period: string;
  degree: string;
  institution: string;
  location: string;
  focus: string;
  notes: string;
}

export interface FoundationNote {
  code: string;
  title: string;
  detail: string;
}

export const PORTFOLIO_PROFILE = {
  mastheadBrand: "KERRIGAN",
  mastheadPublication: "AI SYSTEMS GAZETTE",
  editionStamp: "[ EDITION 2026 · NO. 04 · SAMPLE SPECIMEN ]",
  developerName: "Devon Kerrigan",
  roleTitle: "AI Full-Stack Developer",
  headline: "Full-Stack Architecture for Foundation Models.",
  thesisLead: "Devon Kerrigan",
  thesisBody: "designs and ships end-to-end LLM systems—spanning ",
  thesisHighlightOne: "PyTorch",
  thesisMid:
    " optimization, quantized vLLM inference clusters, hybrid retrieval pipelines, and low-latency ",
  thesisHighlightTwo: "Next.js",
  thesisTail: " streaming interfaces.",
  primaryActionLabel: "Initiate Contact",
  secondaryActionLabel: "Inspect Repositories",
  plateFigureCaption: "FIG. 01 — MODEL ROUTING & EVALUATION LOOP",
  stackFocusTitle: "STACK FOCUS",
  stackFocusLine: "Next.js 16 / TypeScript / Python / pgvector / vLLM",
  ledgerCells: [
    { label: "PRIMARY DOMAIN", value: "Agentic RAG & Evals" },
    { label: "INTERFACE LAYER", value: "Streaming RSC / SSE" },
    { label: "RUNTIME BASE", value: "TypeScript & Python" },
    { label: "AVAILABILITY", value: "Staff / Senior Roles" },
  ],
  sampleNotice:
    "Profile copy above is editable sample data; project archive showcases real repositories from github.com/sushil930.",
  projectsNotice:
    "Verified repositories from github.com/sushil930 · Managed in src/data/portfolio.ts.",
} as const;

export const NAV_SECTIONS = [
  { id: "hero", label: "HERO" },
  { id: "stack", label: "STACK" },
  { id: "skills", label: "SKILLS" },
  { id: "projects", label: "PROJECTS" },
  { id: "education", label: "EDUCATION" },
  { id: "contact", label: "CONTACT" },
] as const;

export const STACK_COLUMNS: StackColumn[] = [
  {
    id: "ai-inference",
    index: "01",
    title: "AI INFERENCE",
    summary: "Model serving, quantization, and deterministic agent state graphs.",
    items: [
      { name: "PyTorch & CUDA", role: "Tensor tuning & custom inference hooks" },
      { name: "vLLM Serving", role: "PagedAttention & continuous batching" },
      { name: "LoRA Fine-Tuning", role: "Domain adapters & preference tuning" },
      { name: "LangGraph & Tooling", role: "Stateful agent loops & schema guards" },
    ],
  },
  {
    id: "web-interface",
    index: "02",
    title: "WEB INTERFACE",
    summary: "Type-safe full-stack web products with progressive streaming UX.",
    items: [
      { name: "Next.js App Router", role: "Server Components, Actions & edge routes" },
      { name: "TypeScript (Strict)", role: "End-to-end typed contracts & RPC" },
      { name: "Streaming SSE UI", role: "Token-by-token render & citation rails" },
      { name: "React 19 & Tailwind", role: "Accessible design systems & zero bloat" },
    ],
  },
  {
    id: "vector-retrieval",
    index: "03",
    title: "VECTOR RETRIEVAL",
    summary: "Hybrid lexical-semantic indexing and multi-tenant state stores.",
    items: [
      { name: "pgvector HNSW", role: "Relational + vector filtering in Postgres" },
      { name: "Hybrid Search", role: "BM25 lexical + dense RRF fusion" },
      { name: "RAG Pipelines", role: "Chunk provenance & cross-encoder rerank" },
      { name: "Redis & DuckDB", role: "Semantic cache & local trace analytics" },
    ],
  },
  {
    id: "observability",
    index: "04",
    title: "OBSERVABILITY",
    summary: "CI quality gates, trace inspection, and reproducible containers.",
    items: [
      { name: "OpenTelemetry", role: "Span correlation from UI click to GPU" },
      { name: "LLM Eval Harnesses", role: "Golden sets & rubric regression checks" },
      { name: "Latency Profiling", role: "TTFT, inter-token jitter & queue tracking" },
      { name: "Docker & Kubernetes", role: "GPU worker autoscaling & rollout safety" },
    ],
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    code: "A",
    title: "Agentic & Retrieval Systems",
    focus: "Grounding, Tool Orchestration & Hybrid Indexing",
    summary:
      "Designing multi-stage retrieval and bounded tool-calling pipelines that remain inspectable under production load.",
    practices: [
      "Hybrid BM25 + dense vector retrieval fused via Reciprocal Rank Fusion and lightweight cross-encoder reranking.",
      "Explicit state-machine tool execution with strict JSON Schema validation, retry budgets, and human-in-the-loop checkpoints.",
      "Span-level citation alignment linking generated tokens directly back to verified source document offsets.",
    ],
  },
  {
    code: "B",
    title: "Full-Stack TypeScript & Streaming Interfaces",
    focus: "Next.js App Router, Server-Sent Events & Resilient UX",
    summary:
      "Building responsive web interfaces engineered specifically for non-deterministic model outputs and live streaming feedback.",
    practices: [
      "Incremental Server-Sent Events (SSE) and ReadableStream pipelines with clean abort handling and partial state hydration.",
      "End-to-end strict TypeScript validation across database queries, API routes, and optimistic React 19 UI updates.",
      "Keyboard-first editorial layouts meeting WCAG AA/AAA ink contrast and predictable focus management.",
    ],
  },
  {
    code: "C",
    title: "Evaluation, Routing & Model Operations",
    focus: "Regression Harnesses, Prompt Versioning & Cost/Latency Routing",
    summary:
      "Treating prompts, context assemblers, and model selections as versioned software artifacts governed by automated tests.",
    practices: [
      "Golden dataset regression harnesses pairing deterministic assertions with calibrated pairwise rubric scoring in CI.",
      "Confidence-gated model routing between fast frontier endpoints and quantized self-hosted vLLM workers.",
      "End-to-end trace telemetry capturing token attribution, retrieval recall diagnostics, and cold-start tails.",
    ],
  },
  {
    code: "D",
    title: "Distributed Data & Production Infrastructure",
    focus: "Multi-Tenant Postgres, Queues & Reproducible Deployments",
    summary:
      "Operating stateful AI workloads cleanly without fragile orchestration glue or runaway inference bills.",
    practices: [
      "Tenant-isolated PostgreSQL + pgvector indexing with row-level permissions and asynchronous ingestion queues.",
      "Idempotent background workers for document parsing, embedding refresh, and webhook delivery.",
      "Containerized GPU and Node services packaged with reproducible Dockerfiles and automated zero-downtime rollouts.",
    ],
  },
];

export const PROJECT_CASES: ProjectCase[] = [
  {
    id: "vision-attendance-system",
    slug: "vision-attendance-system",
    indexNumber: "01",
    figureNumber: "SPECIMEN 01",
    category: "AI & VISION",
    featuredOnHome: true,
    year: "2026",
    role: "AI & Full-Stack Developer",
    title: "Vision-Based Automated Attendance System",
    subtitle:
      "End-to-end group face recognition & automated CSV attendance pipeline",
    stack: [
      "Python",
      "FastAPI",
      "InsightFace (ArcFace)",
      "ONNX Runtime",
      "OpenCV",
      "Gradio",
    ],
    summary:
      "Single-shot classroom and group attendance system powered by InsightFace (buffalo_l SCRFD + 512-D ArcFace) over ONNX Runtime and OpenCV. Matches detected faces against a multi-sample gallery in one vectorized BLAS matrix pass with 3-tier confidence classification, browser review controls, and automatic profile enrichment.",
    architecturePipeline: [
      {
        step: "01",
        stage: "Decode & Preprocess",
        detail:
          "Decodes JPG, PNG, HEIC, and WEBP photos (pillow-heif), corrects EXIF orientation, and downscales to <= 1280px via cv2.INTER_AREA.",
      },
      {
        step: "02",
        stage: "SCRFD & 512-D ArcFace",
        detail:
          "Runs warmed-up InsightFace buffalo_l face detection and L2-normalized embedding extraction on ONNX Runtime.",
      },
      {
        step: "03",
        stage: "Vectorized Gallery Matmul",
        detail:
          "Computes cosine similarity across cached float32 embeddings in one BLAS pass (queries @ index.matrix.T) with np.maximum.reduceat.",
      },
      {
        step: "04",
        stage: "Margin Guard & Auto-Learn",
        detail:
          "Routes detections to MATCH (>= 0.55 & margin >= 0.05), REVIEW, or UNKNOWN; supports human confirm-and-teach (POST /api/learn) and CSV export.",
      },
    ],
    deliverables: [
      "Shared inference core (app.py) with model warmup, GalleryIndex caching, and per-stage latency telemetry",
      "Unified FastAPI web interface (webapp.py), standalone Gradio apps, and mobile REST API server (server.py)",
      "Atomic multi-sample gallery persistence with rolling backups and near-duplicate pruning (>= 0.999 similarity)",
    ],
    architectureNotes: {
      challenge:
        "Look-alike faces and varied classroom lighting triggered false positives under single-threshold matching while per-face Python loops slowed batch recognition.",
      solution:
        "Built a cached float32 GalleryIndex for single-pass BLAS matrix matching paired with a top-1/top-2 cosine separation margin guard (>= 0.05) and active browser learning.",
      tradeoff:
        "Standardized on CPU ONNX Runtime with <= 1280px downscaling and atomic file-backed registries so classrooms can deploy locally without GPU infrastructure.",
      repoUrl:
        "https://github.com/sushil930/Vision-Based-Automated-Attendance-System",
    },
  },
  {
    id: "docuguard-ai",
    slug: "docuguard-ai",
    indexNumber: "02",
    figureNumber: "SPECIMEN 02",
    category: "AI & FULL-STACK",
    featuredOnHome: true,
    year: "2026",
    role: "Full-Stack AI Engineer",
    title: "DocuGuard AI — Document Risk Classifier",
    subtitle:
      "Browser-local document triage with Django ML classification & Gemini/Groq Q&A",
    stack: [
      "Python",
      "Django REST",
      "React",
      "TypeScript",
      "scikit-learn",
      "IndexedDB",
    ],
    summary:
      "Document triage and review workbench accepting PDF, DOCX, and TXT uploads through Django (PyMuPDF, python-docx), scoring Low/Medium/High review priority with a local TF-IDF classifier, offering optional Gemini/Groq structured reviews and Ask AI Q&A, and persisting all documents and decisions locally in browser IndexedDB.",
    architecturePipeline: [
      {
        step: "01",
        stage: "In-Memory Extraction",
        detail:
          "Validates file type and size server-side, extracting PDF, DOCX, and TXT text via PyMuPDF and python-docx without server upload retention.",
      },
      {
        step: "02",
        stage: "TF-IDF Priority Classifier",
        detail:
          "Scores extracted text via a trained scikit-learn artifact, surfacing class probabilities, influential terms, and similar training examples.",
      },
      {
        step: "03",
        stage: "Optional Gemini / Groq LLM",
        detail:
          "Runs user-triggered structured reviews and Ask AI document Q&A through Google Gemini with Groq Cloud fallback while keeping API keys server-side.",
      },
      {
        step: "04",
        stage: "IndexedDB Browser Vault",
        detail:
          "Persists file copies, extracted text, manual review queues, and exportable JSON/PDF reports exclusively in the local browser profile.",
      },
    ],
    deliverables: [
      "Django REST API (apps/core) isolating deterministic TF-IDF classification from optional LLM endpoints",
      "React + TypeScript + TanStack Query workspace with Flagged Review queue and classifier metrics",
      "Multi-provider LLM integration (Google Gemini + Groq fallback) with zero server-side document history",
    ],
    architectureNotes: {
      challenge:
        "Reviewers needed rapid priority triage and optional LLM Q&A on sensitive PDF/DOCX documents without persisting uploaded files on shared servers.",
      solution:
        "Processed extraction and TF-IDF scoring strictly in request memory while storing document copies, reports, and review states client-side in IndexedDB.",
      tradeoff:
        "Kept storage scoped to each browser profile's IndexedDB rather than centralized cloud tables, trading cross-device sync for zero server retention.",
      repoUrl: "https://github.com/sushil930/AI_Document_Risk_Classifier",
      liveUrl: "https://ai-document-risk-classifier.vercel.app",
    },
  },
  {
    id: "ai-career-forge",
    slug: "ai-career-forge",
    indexNumber: "03",
    figureNumber: "SPECIMEN 03",
    category: "AI & FULL-STACK",
    featuredOnHome: true,
    year: "2025",
    role: "Full-Stack Developer",
    title: "AI Career Forge",
    subtitle:
      "AI-powered resume builder, analyzer & job-description matching platform",
    stack: [
      "TypeScript",
      "React",
      "Express.js",
      "Firebase",
      "Google Generative AI",
      "Tailwind CSS",
    ],
    summary:
      "Full-stack career workbench where authenticated users upload PDF or DOCX resumes, receive structured scoring and critique via Google Generative AI, build tailored resumes from scratch, match candidates against job descriptions, and generate cover letters backed by Express and Firebase Firestore.",
    architecturePipeline: [
      {
        step: "01",
        stage: "Firebase Token Auth",
        detail:
          "Authenticates users with Firebase Client SDK and verifies bearer ID tokens on Express routes via auth.middleware.ts.",
      },
      {
        step: "02",
        stage: "PDF / DOCX Ingestion",
        detail:
          "Handles multipart resume uploads via Multer and extracts clean text from PDF and Word documents using pdf-parse and mammoth.",
      },
      {
        step: "03",
        stage: "Generative Match & Scoring",
        detail:
          "Calls @google/generative-ai to analyze resume structure, benchmark against target job descriptions, and draft cover letters.",
      },
      {
        step: "04",
        stage: "Firestore Workspace Sync",
        detail:
          "Persists user resume metadata, parsed payloads, and match results in Firestore for management in the React + TanStack Query dashboard.",
      },
    ],
    deliverables: [
      "Express + TypeScript backend API with Firebase Admin auth verification and Multer parsers",
      "React + Vite + shadcn/ui dashboard with Zod-validated resume builder and job matcher",
      "Integrated PDF/DOCX extraction and Google Generative AI cover-letter generation",
    ],
    architectureNotes: {
      challenge:
        "Combining multi-format document parsing, user authentication, and guided AI resume refinement in one cohesive full-stack flow.",
      solution:
        "Built a typed Express API separating file parsing (pdf-parse, mammoth) and Firebase token verification from structured Gemini prompt endpoints.",
      tradeoff:
        "Adopted Firebase Auth + Firestore for unified identity and document persistence instead of provisioning separate relational auth and object stores.",
      repoUrl: "https://github.com/sushil930/AI-Career-Forge",
      liveUrl: "https://ai-career-forge.vercel.app",
    },
  },
  {
    id: "habitflow-rust",
    slug: "habitflow-rust",
    indexNumber: "04",
    figureNumber: "SPECIMEN 04",
    category: "SYSTEMS",
    featuredOnHome: true,
    year: "2026",
    role: "Systems & Desktop Developer",
    title: "Habit Flow — Rust Desktop App",
    subtitle:
      "Offline-first native desktop habit tracker in Rust, Iced v0.13 & SQLite",
    stack: ["Rust", "Iced v0.13", "SQLite (rusqlite)", "serde_json", "chrono"],
    summary:
      "Minimal, offline-first native desktop application built in Rust and the Iced GUI framework with bundled SQLite persistence. Provides Today checklists, Weekly completion grids, streak analytics across 11 habit categories, archived history, and portable JSON import/export with zero cloud dependencies.",
    architecturePipeline: [
      {
        step: "01",
        stage: "Iced Update / View Loop",
        detail:
          "Drives Today, Weekly, Statistics, Archived, and Settings screens through a clean Elm-style typed message loop (src/main.rs).",
      },
      {
        step: "02",
        stage: "Domain & Streak Engine",
        detail:
          "Models habits, daily logs, categories, and HabitWithStats streak metrics using chrono dates and uuid v4 identifiers.",
      },
      {
        step: "03",
        stage: "Bundled SQLite Storage",
        detail:
          "Executes local CRUD and historical completion queries via rusqlite (src/db.rs) inside native platform directories (dirs).",
      },
      {
        step: "04",
        stage: "Portable JSON Backup",
        detail:
          "Serializes complete habit logs and configurations via serde / serde_json (src/export.rs) with OS file pickers (rfd).",
      },
    ],
    deliverables: [
      "Native Rust desktop binary with bundled SQLite and console-free Windows release builds",
      "Multi-view Iced v0.13 interface featuring 11 categories and Lucide iconography",
      "Offline JSON backup and restore pipeline with zero telemetry or network requirements",
    ],
    architectureNotes: {
      challenge:
        "Desktop productivity tools frequently ship heavy web wrappers or require cloud accounts for basic daily habit tracking.",
      solution:
        "Built natively in Rust with Iced v0.13, custom theme modules, and bundled rusqlite for fast, self-contained local persistence.",
      tradeoff:
        "Prioritized complete offline privacy and native performance over multi-device cloud synchronization.",
      repoUrl: "https://github.com/sushil930/HabitFlow-RustProject",
    },
  },
  {
    id: "house-price-intelligence",
    slug: "house-price-intelligence",
    indexNumber: "05",
    figureNumber: "SPECIMEN 05",
    category: "AI & VISION",
    featuredOnHome: false,
    year: "2026",
    role: "ML & Data Pipeline Developer",
    title: "House Price Intelligence System",
    subtitle:
      "Five-phase Bengaluru housing data pipeline, inference suite & Streamlit app",
    stack: ["Python", "pandas", "NumPy", "scikit-learn", "SciPy", "Streamlit"],
    summary:
      "Reproducible five-phase data science and regression pipeline built on 13,320 Bengaluru housing records. Executes missing-value cleaning, IQR/Z-score outlier removal (to 12,028 rows), statistical hypothesis testing (t-test, ANOVA, KS, bootstrap CI), KMeans market segmentation, OLS regression, and a Streamlit dashboard.",
    architecturePipeline: [
      {
        step: "01",
        stage: "Cleaning & Outlier Filtering",
        detail:
          "Drops missing essentials (13,320 -> 13,303), derives price_per_sqft, applies IQR/Z-score filters (-> 12,028), and encodes categoricals.",
      },
      {
        step: "02",
        stage: "EDA & Statistical Inference",
        detail:
          "Computes skewness, kurtosis, CLT bootstrap confidence intervals, Gaussian KS checks, t-tests, and ANOVA across features.",
      },
      {
        step: "03",
        stage: "Diagnostic Visualization",
        detail:
          "Generates multi-panel Matplotlib, Seaborn, and Altair charts tracking correlations, residual plots, and segment distributions.",
      },
      {
        step: "04",
        stage: "Split Training & Streamlit UI",
        detail:
          "Splits 6953/2318/2318 (train/val/test), checks VIF multicollinearity, fits scikit-learn regressions into metrics.json, and serves app.py.",
      },
    ],
    deliverables: [
      "Deterministic 5-phase CLI pipeline (run_pipeline.py & src/house_price/) with pinned requirements and pytest suite",
      "VIF diagnostics, MSE/R-squared evaluation output (metrics.json), and KMeans market segmentation",
      "Interactive Streamlit dashboard reusing core preprocessing and regression modules",
    ],
    architectureNotes: {
      challenge:
        "Exploratory notebooks often entangle data cleaning, EDA, and model splits, making regression metrics hard to reproduce or audit.",
      solution:
        "Separated execution into five versioned phases writing explicit intermediate CSVs, fixed 6953/2318/2318 splits, and JSON evaluation logs.",
      tradeoff:
        "Focused on transparent linear regression with VIF checks and statistical tests rather than opaque tree ensembles to keep feature effects interpretable.",
      repoUrl:
        "https://github.com/sushil930/house-price-intelligence-system",
    },
  },
  {
    id: "cpu-scheduler-pro",
    slug: "cpu-scheduler-pro",
    indexNumber: "06",
    figureNumber: "SPECIMEN 06",
    category: "SYSTEMS",
    featuredOnHome: false,
    year: "2025",
    role: "Frontend Systems Engineer",
    title: "CPU Scheduler Pro",
    subtitle:
      "Real-time OS scheduling logic visualizer across 9 classic & real-time policies",
    stack: ["TypeScript", "React 19", "Vite", "Tailwind CSS", "Lucide"],
    summary:
      "Interactive operating-system process scheduling visualizer supporting 9 algorithms (FCFS, SJF, SRTF, Round Robin, Priority NP/P, HRRN, EDF, and RMS). Renders tick-by-tick Gantt charts, dynamic ready queues, live Turnaround/Waiting/Response Time analytics, and exportable HTML reports.",
    architecturePipeline: [
      {
        step: "01",
        stage: "Workload Configuration",
        detail:
          "Ingests custom arrival time, burst time, priority, deadline, and period parameters or randomized test workloads.",
      },
      {
        step: "02",
        stage: "Discrete-Tick Simulation",
        detail:
          "Steps processes through READY, RUNNING, WAITING, and COMPLETED states across batch, preemptive, and real-time policies.",
      },
      {
        step: "03",
        stage: "Interactive Gantt Playback",
        detail:
          "Provides play, pause, step-forward, reset, and adjustable speed controls synchronized with ready-queue progress indicators.",
      },
      {
        step: "04",
        stage: "Metrics & HTML Export",
        detail:
          "Calculates live Turnaround, Waiting, and Response Times per process and exports standalone HTML Gantt & formula reports.",
      },
    ],
    deliverables: [
      "TypeScript scheduling engine implementing 9 non-preemptive, preemptive, and real-time algorithms",
      "React 19 interactive Gantt visualizer with step-by-step playback and light/dark themes",
      "Self-contained HTML report exporter summarizing execution logs and scheduling formulas",
    ],
    architectureNotes: {
      challenge:
        "Static OS diagrams obscure preemption points, starvation mitigation (HRRN), and deadline scheduling behavior (EDF/RMS) when workloads vary.",
      solution:
        "Engineered a tick-accurate TypeScript scheduler powering real-time Gantt playback, live queue telemetry, and downloadable reports.",
      tradeoff:
        "Executed simulation entirely in client memory so students and engineers can step through edge cases instantly with zero backend latency.",
      repoUrl: "https://github.com/sushil930/cpu-scheduler-pro",
      liveUrl: "https://cpu-scheduler-pro.vercel.app",
    },
  },
  {
    id: "totp-vault",
    slug: "totp-vault",
    indexNumber: "07",
    figureNumber: "SPECIMEN 07",
    category: "SECURITY",
    featuredOnHome: false,
    year: "2025",
    role: "Security Extension Developer",
    title: "TOTP Vault — Chrome Extension",
    subtitle:
      "Local browser extension for encrypted 2FA TOTP secret storage & code generation",
    stack: [
      "JavaScript (ES6+)",
      "Web Crypto API",
      "otplib",
      "Chrome Storage API",
      "HTML5 / CSS3",
    ],
    summary:
      "Chrome Extension for managing Time-based One-Time Passwords (TOTP) directly in the browser. Encrypts 2FA secrets locally using the native Web Crypto API, stores payloads in Chrome local storage, renders live refresh progress bars via otplib, and supports one-click clipboard copy.",
    architecturePipeline: [
      {
        step: "01",
        stage: "Account Enrollment",
        detail:
          "Captures issuer label and base32 TOTP secret key through a compact extension popup form with deletion confirmation guards.",
      },
      {
        step: "02",
        stage: "Web Crypto Encryption",
        detail:
          "Encrypts TOTP secret keys client-side with native browser Web Crypto primitives before touching extension storage.",
      },
      {
        step: "03",
        stage: "Chrome Storage Vault",
        detail:
          "Persists encrypted account records strictly inside Chrome local storage without external network endpoints.",
      },
      {
        step: "04",
        stage: "Live TOTP Derivation",
        detail:
          "Generates 30-second rotating verification codes via otplib alongside visual refresh timers and one-click clipboard copy.",
      },
    ],
    deliverables: [
      "Manifest-compliant unpacked Chrome Extension (auth-ext) operating 100% locally",
      "Web Crypto API encryption wrapper around Chrome Storage persistence",
      "Popup UI with real-time refresh countdown bars and copy feedback",
    ],
    architectureNotes: {
      challenge:
        "Storing raw 2FA seeds in browser extension storage leaves secrets exposed while mobile-only authenticators interrupt desktop workflows.",
      solution:
        "Encrypted every secret using the browser's Web Crypto API prior to Chrome Storage writes and computed codes locally with otplib.",
      tradeoff:
        "Kept encrypted keys strictly on the local browser profile rather than adding remote sync servers, shrinking the external attack surface.",
      repoUrl: "https://github.com/sushil930/TOTP-Vault",
    },
  },
  {
    id: "passkey-forge",
    slug: "passkey-forge",
    indexNumber: "08",
    figureNumber: "SPECIMEN 08",
    category: "SECURITY",
    featuredOnHome: false,
    year: "2025",
    role: "Security Tooling Developer",
    title: "PassKeyForge — Password Security Toolkit",
    subtitle:
      "Client-side entropy analyzer, Web Crypto generator & k-anonymity breach checker",
    stack: [
      "JavaScript (ES6+)",
      "Web Crypto API",
      "zxcvbn",
      "HaveIBeenPwned API",
      "Tailwind CSS",
    ],
    summary:
      "100% client-side password security toolkit combining real-time zxcvbn strength and multi-scenario crack-time analysis with cryptographically secure Web Crypto password, passphrase, PIN, and memorable generators plus privacy-safe SHA-1 prefix (5-char k-anonymity) HaveIBeenPwned breach detection.",
    architecturePipeline: [
      {
        step: "01",
        stage: "zxcvbn Strength & Entropy",
        detail:
          "Evaluates password entropy in bits, pattern weaknesses, and 4 attack-rate crack-time estimates entirely in browser memory.",
      },
      {
        step: "02",
        stage: "CSPRNG Multi-Mode Generator",
        detail:
          "Generates 6–64 char random passwords, word passphrases, numeric PINs, and syllable-based memorable credentials via Web Crypto API.",
      },
      {
        step: "03",
        stage: "5-Char k-Anonymity Lookup",
        detail:
          "Computes SHA-1 locally and transmits only the first 5 hash characters to HaveIBeenPwned range endpoints for breach matching.",
      },
      {
        step: "04",
        stage: "XSS-Safe Clipboard Output",
        detail:
          "Sanitizes inputs, preserves WCAG AA keyboard navigation, and copies generated credentials via the Clipboard API.",
      },
    ],
    deliverables: [
      "Zero-server static security toolkit deployed at passkeyforge.netlify.app",
      "Four credential generators (Standard, Passphrase, PIN, Memorable) powered by Web Crypto",
      "Privacy-preserving HaveIBeenPwned k-anonymity range integration",
    ],
    architectureNotes: {
      challenge:
        "Online password testers and generators routinely transmit user inputs or leak full hashes to remote analytics endpoints.",
      solution:
        "Executed zxcvbn auditing, Web Crypto CSPRNG generation, and local SHA-1 prefixing in the browser, sending only 5-char k-anonymity prefixes for breach checks.",
      tradeoff:
        "Authored in zero-build vanilla JavaScript and Tailwind CSS to keep client-side security code compact, dependency-light, and straightforward to audit.",
      repoUrl: "https://github.com/sushil930/PassKeyForge",
      liveUrl: "https://passkeyforge.netlify.app",
    },
  },
];

export const EDUCATION_RECORDS: EducationEntry[] = [
  {
    period: "2018 — 2020",
    degree: "M.S. in Computer Science — Machine Learning & Systems",
    institution: "Pacific Institute of Technology (Sample University)",
    location: "San Francisco, CA",
    focus:
      "Graduate thesis on memory-efficient sparse retrieval indexing and low-latency transformer serving on commodity GPUs.",
    notes: "Graduate Systems Teaching Fellow · Distributed ML Seminar Lead",
  },
  {
    period: "2014 — 2018",
    degree: "B.S. in Software Engineering",
    institution: "State University of Engineering (Sample University)",
    location: "Seattle, WA",
    focus:
      "Core concentration in operating systems, relational database internals, compiler construction, and human-computer interaction.",
    notes: "Dean's Academic Record · Undergraduate Systems Lab Capstone",
  },
];

export const FOUNDATION_NOTES: FoundationNote[] = [
  {
    code: "REF-01",
    title: "Distributed Systems & Storage Internals",
    detail: "Raft consensus, LSM-trees, pgvector HNSW graph indexing, and streaming backpressure.",
  },
  {
    code: "REF-02",
    title: "Inference Serving & Quantization",
    detail: "KV-cache paging, speculative decoding, AWQ/FP8 tradeoffs, and batching schedulers.",
  },
  {
    code: "REF-03",
    title: "Web Architecture & Accessibility",
    detail: "Semantic HTML landmarks, RSC boundary design, keyboard navigation, and zero-CLS layouts.",
  },
];

export const CONTACT_CONFIG = {
  email: "devon@kerrigan.example",
  location: "San Francisco, CA · Remote Worldwide",
  availability: "Available for Staff / Senior AI Full-Stack Engineering roles",
  responseNote:
    "Client-side telegraph dispatch preview—submitting generates a local reference stamp and mailto handoff ready to connect to your API route.",
  links: [
    { label: "GitHub Repositories", href: "https://github.com/sushil930", handle: "@sushil930" },
    { label: "LinkedIn Dossier", href: "https://linkedin.com/in/devonkerrigan-sample", handle: "in/devonkerrigan-sample" },
    { label: "Technical Writing", href: "https://kerrigan.example/notes", handle: "kerrigan.example/notes" },
  ],
} as const;
