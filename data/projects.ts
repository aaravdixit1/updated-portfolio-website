export type PipelineTone = "blue" | "amber" | "purple" | "emerald" | "red";

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: string;
  summary: string;
  metric: string;
  tags: string[];
  primaryTags: string[];
  githubUrl: string;
  liveUrl?: string;
  verifiedSpecs: {
    label: string;
    value: string;
  }[];
  architecture: {
    client: string;
    backend: string;
    storage: string;
    specialized: string;
  };
  architectureFlow: {
    coreMechanism: string;
    pipelineSteps: {
      label: string;
      tone: PipelineTone;
    }[];
    client: string;
    backend: string;
    storage: string;
  };
  overview: string;
  problem: string;
  solution: string;
  technicalChallenges: {
    title: string;
    description: string;
  }[];
  keyResults: string[];
  outcomes: {
    value: string;
    description: string;
  }[];
}

export const PROJECTS: Project[] = [
  {
    slug: "life-ops-assistant",
    title: "Life-Ops Assistant",
    subtitle: "Autonomous, Local-First Personal Chief-of-Staff & Daily Operations Engine",
    category: "Full-Stack Systems & AI",
    year: "2026",
    status: "MIT Open Source",
    summary:
      "Autonomous, local-first personal operations engine featuring an Action Gatekeeper to scope calendar mutations with 1-click Undo, two-layer Canvas ingestion, and a dual-model LLM router at $0/mo.",
    metric: "0% unconfirmed fixed-event mutations · $0/mo · 6 operational surfaces",
    tags: [
      "Next.js 16",
      "TypeScript",
      "FastAPI",
      "PostgreSQL 16",
      "pgvector",
      "APScheduler",
      "Playwright",
      "Ollama",
      "Gemini Flash",
      "Docker",
      "Tailwind v4",
    ],
    primaryTags: ["Next.js 16", "FastAPI", "PostgreSQL 16"],
    githubUrl: "https://github.com/aaravdixit1/life-ops-assistant",
    verifiedSpecs: [
      { label: "Autonomy Scope", value: "Scoped Study Blocks" },
      { label: "Model Routing", value: "Local + Exam Mode" },
      { label: "Network Binding", value: "127.0.0.1 (Local)" },
    ],
    architecture: {
      client: "Next.js 16 App Router, TypeScript, Tailwind CSS v4, Coolors OKLCH Theme Engine",
      backend: "FastAPI REST API, Python APScheduler background ingestion workers",
      storage: "PostgreSQL 16 with pgvector 768-dim embeddings and autopilot_logs rollback payloads",
      specialized:
        "Action Gatekeeper scoped autonomy, dual-model LLM router (Ollama + Gemini Flash + Exam Mode), two-layer Canvas ingestion",
    },
    architectureFlow: {
      coreMechanism:
        "The Action Gatekeeper enforces scoped autonomy between AI proposals and live calendar state. Flexible study blocks auto-adjust with full rollback snapshots logged for 1-click Undo, while any edit touching fixed lectures, exams, or external commitments is intercepted into a structured diff queue awaiting explicit user confirmation.",
      pipelineSteps: [
        { label: "[Untrusted Feed / Chat]", tone: "blue" },
        { label: "[Action Gatekeeper]", tone: "amber" },
        { label: "[Study Block: Auto + Rollback Log | Fixed Event: Pending Diff]", tone: "purple" },
        { label: "[1-Click Undo]", tone: "red" },
      ],
      client:
        "Six unified operational surfaces (/brief, /schedule, /academics, /health, /assistant, /career) plus /setup onboarding. Renders overlap-aware calendars, diff-approval cards, and a live Coolors.co OKLCH theme engine without direct database writes.",
      backend:
        "Runs standalone background feed polling every 30 minutes, classifies query complexity across local vs. cloud inference (with Exam Mode & Local-Only overrides), and enforces Gatekeeper invariants plus 10 RPM rate-limited assignment analysis.",
      storage:
        "Localhost-bound relational and vector store persisting calendar events, append-only autopilot_logs rollback payloads, pending_actions diff queues, cross-session assistant chat logs, and 768-dim document embeddings.",
    },
    overview:
      "Life-Ops Assistant is an open-source, self-hosted personal operations platform unifying Canvas deadlines, multi-provider calendars, syllabi, nutrition tracking, and career pipelines under strict Action Gatekeeper safety guardrails.",
    problem:
      "Semester logistics scatter across Canvas deadlines, multi-provider calendars, syllabi, and nutrition tracking—while granting an LLM unrestricted calendar write access risks prompt-injection deletions of exams or fixed lectures, and pure cloud AI stacks incur recurring costs and privacy leaks.",
    solution:
      "Engineered a self-hosted, localhost-bound operations engine with scoped Action Gatekeeper guardrails, a two-layer Canvas ingestion pipeline (unattended .ics polling + SSO deep fetch), and a dual-model router that keeps private personal data local while maintaining $0/mo operation.",
    technicalChallenges: [
      {
        title: "Scoped Action Gatekeeper & Blast-Radius Defense",
        description:
          "Untrusted Canvas descriptions and external feeds are isolated from destructive writes. Only source=\"life_ops_study_block\" events permit autonomous shifts—writing full JSON rollback_payload snapshots into autopilot_logs for 1-click Undo—while any mutation touching fixed lectures, exams, or external appointments halts in pending_actions with a structured current-vs-proposed diff preview.",
      },
      {
        title: "Two-Layer Canvas Ingestion with Graceful Degradation",
        description:
          "Because university Canvas instances typically block student Personal Access Tokens, a background job polls private .ics feeds every 30 minutes for unattended due-date shifts, while a headless browser session (storageState.json) deep-fetches rubrics and syllabi—degrading gracefully to .ics-only mode whenever SSO cookies expire.",
      },
      {
        title: "Dual-Model Router, Exam Mode & Privacy Residency",
        description:
          "Classifies query complexity so routine lookups stay on local inference while complex rescheduling and structured assignment analysis escalate to the cloud free tier (guarded by a 10 RPM sliding window and SHA-256 cache). Supports EXAM_MODE=true to keep laptop CPU/GPU cool and CLOUD_LLM_ENABLED=false for strict 100% local data residency.",
      },
    ],
    keyResults: [
      "0% unconfirmed mutations to fixed lectures, exams, or external commitments via Gatekeeper diff-gating.",
      "$0/mo recurring cloud spend using local vector storage, local inference, free-tier cloud fallback, and keyless public APIs.",
      "6 unified operational surfaces (/brief, /schedule, /academics, /health, /assistant, /career) backed by 768-dim local RAG & 1-click Undo.",
    ],
    outcomes: [
      {
        value: "0%",
        description:
          "Unconfirmed mutations to fixed lectures, exams, or external commitments via Gatekeeper diff-gating.",
      },
      {
        value: "$0/mo",
        description:
          "Recurring cloud spend using local vector storage, local inference, free-tier cloud fallback, and keyless public APIs.",
      },
      {
        value: "6 Surfaces",
        description:
          "Unified operations hub (/brief, /schedule, /academics, /health, /assistant, /career) backed by 768-dim local RAG & 1-click Undo.",
      },
    ],
  },
  {
    slug: "agentic-finops",
    title: "Agentic FinOps & Semantic Token-Circuit-Breaker Proxy",
    subtitle: "Real-Time Multi-Tenant Telemetry & In-Process Loop Prevention SDK",
    category: "Developer Tooling & Infrastructure",
    year: "2026",
    status: "Active Open Source",
    summary:
      "Enterprise FinOps platform correlating Stripe billing with real-time LLM token consumption across multi-tenant accounts, accompanied by a deterministic SHA-256 circuit breaker that halts runaway agent loops in <1ms.",
    metric: "<1ms overhead · Up to 80% token waste reduction",
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "Supabase", "Node.js", "Gemini API", "Stripe API"],
    primaryTags: ["Next.js 15", "Node.js", "Supabase"],
    githubUrl: "https://github.com/aaravdixit1",
    verifiedSpecs: [
      { label: "Circuit Guard", value: "SHA-256 Ring Buffer" },
      { label: "Billing Sync", value: "Stripe Webhooks + RLS" },
      { label: "Delivery Surface", value: "SDK + Standalone CLI" },
    ],
    architecture: {
      client: "Next.js 15, React 19, Tailwind CSS, Recharts analytics dashboard",
      backend: "Node.js CLI daemon, Supabase real-time telemetry subscriptions",
      storage: "Supabase PostgreSQL with Row Level Security, Stripe billing webhooks",
      specialized: "In-process SHA-256 argument fingerprinting ring buffer, sliding-window frequency detector",
    },
    architectureFlow: {
      coreMechanism:
        "An in-process argument-fingerprinting ring buffer intercepts agent tool invocations before outbound LLM calls fire. Canonicalized arguments are hashed across a sliding memory window to detect cyclic repetition and semantic drift, halting runaway loops locally while streaming cost telemetry to the multi-tenant margin pipeline.",
      pipelineSteps: [
        { label: "[Agent Tool Call]", tone: "blue" },
        { label: "[SHA-256 Ring Buffer]", tone: "amber" },
        { label: "[Repeat / Drift Check]", tone: "purple" },
        { label: "[Loop Halt & Telemetry Emit]", tone: "red" },
      ],
      client:
        "Renders real-time per-tenant token burn charts, margin-alert flags, and loop-interruption traces from live subscription streams without polling overhead.",
      backend:
        "Executes middleware and CLI circuit-breaker checks in-process, enforces configurable repeat/back-off thresholds, and reconciles invoice webhooks against token usage logs.",
      storage:
        "Isolates multi-tenant telemetry behind row-level security policies while correlating recurring subscription revenue with stream-level compute spend.",
    },
    overview:
      "In autonomous agent workflows, cyclic tool invocation and non-converging prompt loops can burn hundreds of dollars in API credits within minutes. This project introduces a full-stack telemetry dashboard paired with an ultralight in-process circuit breaker SDK and CLI.",
    problem:
      "Engineering teams lack visibility into per-customer token cost margins, frequently discovering negative-margin enterprise tiers weeks late. Concurrently, runaway autonomous agents repeatedly execute identical expensive API queries.",
    solution:
      "Built a Next.js 15 FinOps dashboard correlating customer subscription tiers in Stripe with granular LLM token telemetry in Supabase. Developed an in-process Node.js circuit breaker SDK that hashes invocation signatures using SHA-256 fingerprinting across a sliding memory window, automatically halting agent loops before wasted credits accumulate.",
    technicalChallenges: [
      {
        title: "Sub-Millisecond Fingerprinting Overhead",
        description:
          "Implemented deterministic SHA-256 hashing across canonicalized tool arguments inside an in-memory cyclic ring buffer, ensuring loop checks take under 0.8ms without slowing agent throughput.",
      },
      {
        title: "Multi-Tenant Margin Correlation",
        description:
          "Synthesized Stripe recurring invoice webhooks with stream-level token logs in Supabase to flag accounts whose compute costs exceed customer revenue in real time.",
      },
      {
        title: "Configurable Loop Back-Off Thresholds",
        description:
          "Provided developers with fine-grained thresholds (repeat detection, semantic drift tolerance, exponential back-off interrupts) accessible via both SDK middleware and a standalone CLI tool.",
      },
    ],
    keyResults: [
      "Cut wasted token expenditure by up to 80% across benchmark agent loop simulations.",
      "Identified and flagged negative-margin customer tiers in real time before monthly billing closures.",
      "Maintained <1ms latency penalty per LLM tool invocation.",
    ],
    outcomes: [
      {
        value: "Up to 80%",
        description: "Reduction in wasted token expenditure across benchmark autonomous agent loop simulations.",
      },
      {
        value: "<1ms",
        description: "In-process fingerprinting latency penalty per LLM tool invocation via cyclic ring buffer.",
      },
      {
        value: "Real-Time",
        description: "Negative-margin customer tier detection flagged before monthly billing cycles close.",
      },
    ],
  },
  {
    slug: "carbonsense-ai",
    title: "CarbonSense AI",
    subtitle: "Full-Stack Ecological Assessment Engine with 3-Factor RAG Recommendations",
    category: "Full-Stack Web & Applied AI",
    year: "2026",
    status: "Production Demo",
    summary:
      "Interactive ecological assessment platform featuring versioned localStorage state caching, a FastAPI calculation engine, and a two-prompt GPT-4o RAG pipeline scoring reduction strategies across savings, feasibility, and friction.",
    metric: "Zero state loss · 3-factor quantitative impact scoring",
    tags: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "OpenAI GPT-4o", "Pydantic"],
    primaryTags: ["Next.js (App Router)", "FastAPI", "OpenAI GPT-4o"],
    githubUrl: "https://github.com/aaravdixit1/CarbonSenseApp",
    verifiedSpecs: [
      { label: "State Durability", value: "Versioned Cache" },
      { label: "AI Validation", value: "Strict Schemas" },
      { label: "Ranking Engine", value: "3-Factor RAG" },
    ],
    architecture: {
      client: "Next.js App Router, TypeScript, Tailwind CSS, Versioned LocalStorage State Cache",
      backend: "Python FastAPI calculation engine, Pydantic data schemas",
      storage: "Client-side versioned cache + backend session store",
      specialized: "3-factor quantitative scoring formula, two-prompt GPT-4o RAG pipeline",
    },
    architectureFlow: {
      coreMechanism:
        "A two-stage retrieval and scoring pipeline separates deterministic emissions math from language synthesis. Validated lifestyle inputs compute category footprints first, then score candidate habits via (Emissions_Reduction * Feasibility_Score) / Friction_Index under strict schema validation.",
      pipelineSteps: [
        { label: "[8-Step Assessment]", tone: "blue" },
        { label: "[Versioned Hydration]", tone: "amber" },
        { label: "[Emissions + 3-Factor Scorer]", tone: "purple" },
        { label: "[Validated Roadmap]", tone: "emerald" },
      ],
      client:
        "Drives the 8-question responsive survey, hydrates in-progress answers across schema migrations to eliminate drop-off, and renders categorized emissions breakdowns.",
      backend:
        "Executes deterministic emissions modeling, runs the two-prompt RAG recommendation pipeline, and rejects malformed units or ungrounded metrics before returning results.",
      storage:
        "Pairs version-tagged browser persistence for zero-loss mobile sessions with backend session state for repeatable roadmap scoring.",
    },
    overview:
      "Carbon footprint tools typically output generic, demotivating estimates without actionable guidance. CarbonSense AI pairs rigorous mathematical emissions modeling with a personalized recommendation engine tailored to user feasibility and daily constraints.",
    problem:
      "Long multi-step lifestyle surveys suffer from high abandonment rates when browser reloads wipe state. Furthermore, standard AI advice generates unranked, generic suggestions rather than mathematically prioritized lifestyle changes.",
    solution:
      "Constructed an 8-question responsive assessment in Next.js with versioned localStorage schema hydration to prevent data loss. Built a Python FastAPI calculation backend that feeds validated emissions data into a two-stage GPT-4o RAG pipeline, ranking actions across savings, feasibility, and behavioral friction.",
    technicalChallenges: [
      {
        title: "Resilient Assessment State Hydration",
        description:
          "Engineered a versioned client-side caching layer in Next.js that validates stored progress against schema migrations, ensuring 0% questionnaire drop-off due to accidental refresh.",
      },
      {
        title: "Multi-Factor Recommendation Algorithm",
        description:
          "Created a composite scoring formula: (Emissions_Reduction * Feasibility_Score) / Friction_Index to rank tailored habits from highest immediate impact to lowest resistance.",
      },
      {
        title: "Deterministic Structured AI Output",
        description:
          "Enforced strict Pydantic model validation on OpenAI GPT-4o responses to guarantee mathematical consistency and eliminate hallucinated units or metrics.",
      },
    ],
    keyResults: [
      "100% state preservation across unexpected mobile browser tabs and reloads.",
      "Ranked and customized reduction roadmaps delivered in under 2 seconds.",
      "Transparent emissions breakdown categorized by transport, diet, housing, and consumption.",
    ],
    outcomes: [
      {
        value: "100%",
        description: "Questionnaire state preservation across unexpected mobile browser reloads and schema updates.",
      },
      {
        value: "<2s",
        description: "End-to-end delivery of ranked, schema-validated carbon reduction roadmaps.",
      },
      {
        value: "3-Factor",
        description: "Quantitative impact scoring balancing emissions savings, feasibility, and behavioral friction.",
      },
    ],
  },
  {
    slug: "grayur-nlp",
    title: "GrayUR Survey NLP Analytics",
    subtitle: "High-Throughput Qualitative Feedback Clustering & Interactive 2D UMAP Visualizer",
    category: "Data Systems & NLP",
    year: "2026",
    status: "Deployed Internal Tool",
    summary:
      "Interactive analytics dashboard that parses multi-page student feedback PDF reports, runs Sentence-Transformer clustering pipelines, and renders 2D UMAP scatterplots with Recharts to compare course feedback across multiple sections.",
    metric: "200+ comments parsed & clustered across 5 sections",
    tags: ["React 19", "Next.js", "Tailwind CSS", "Python", "FastAPI", "Scikit-learn", "UMAP", "Sentence-Transformers", "Recharts"],
    primaryTags: ["React 19", "FastAPI", "UMAP"],
    githubUrl: "https://github.com/aaravdixit1",
    verifiedSpecs: [
      { label: "Embedding Model", value: "all-MiniLM-L6-v2" },
      { label: "Projection", value: "384D -> 2D UMAP" },
      { label: "Clustering", value: "DBSCAN Themes" },
    ],
    architecture: {
      client: "React 19, Next.js, Tailwind CSS, Recharts 2D scatterplots and custom hover tooltips",
      backend: "FastAPI REST endpoints, concurrent Python async workers",
      storage: "Cached vectorized comment corpora, structured JSON thematic cards",
      specialized: "Sentence-Transformers (all-MiniLM-L6-v2), UMAP dimensionality reduction, DBSCAN/K-Means clustering",
    },
    architectureFlow: {
      coreMechanism:
        "Layout-aware PDF extraction strips tabular grade noise from SPOT evaluation packets before concurrent workers embed comments into 384-dimensional semantic space, project coordinates into 2D for interactive inspection, and synthesize density-clustered theme summaries.",
      pipelineSteps: [
        { label: "[SPOT Eval PDFs]", tone: "blue" },
        { label: "[Layout Parser]", tone: "amber" },
        { label: "[384D Embeddings -> 2D UMAP]", tone: "purple" },
        { label: "[Interactive Theme Clusters]", tone: "emerald" },
      ],
      client:
        "Renders interactive 2D scatterplots with zoom controls, section filters, custom hover tooltips, and synthesized positive/negative thematic cards.",
      backend:
        "Executes layout-aware PDF parsing, batches concurrent embedding generation, and computes dimensionality reduction plus density-based topic clustering.",
      storage:
        "Caches vectorized comment corpora alongside pre-computed thematic summary cards so multi-section comparisons load without recomputation.",
    },
    overview:
      "Academic departments face hundreds of pages of unstandardized SPOT student evaluation PDFs every semester. GrayUR transforms dense unstructured qualitative feedback into an interactive, visual exploration canvas.",
    problem:
      "Legacy Streamlit scripts were slow, fragile, and unable to support responsive multi-course comparisons across concurrent users, leaving hundreds of written student insights unread and unaddressed.",
    solution:
      "Rebuilt the system into a modern React 19 dashboard backed by high-throughput FastAPI REST endpoints. Implemented concurrent Sentence-Transformer embedding pipelines that cluster 200+ comments into actionable thematic cards displayed on an interactive 2D UMAP coordinate space with Recharts.",
    technicalChallenges: [
      {
        title: "Robust Multi-Page SPOT PDF Parsing",
        description:
          "Developed regex and layout-aware PDF parsers that accurately extract unstructured student commentary while filtering out tabular grade distributions and header noise.",
      },
      {
        title: "Dimensionality Reduction & Interactive Plotting",
        description:
          "Projected 384-dimensional Sentence-Transformer vectors into 2D space using UMAP, rendering clusters in Recharts with custom tooltips, zoom levels, and course section filters.",
      },
      {
        title: "Sub-Second Thematic Summarization",
        description:
          "Clustered semantic embeddings with DBSCAN and auto-generated synthesized theme summaries and positive/negative sentiment breakdown per section.",
      },
    ],
    keyResults: [
      "Reduced report evaluation time from several hours of manual reading to a 5-minute interactive scan.",
      "Successfully processed and grouped 200+ student comments across 5 university course sections.",
      "Delivered 60fps responsive dashboard interactions replacing lagging Streamlit scripts.",
    ],
    outcomes: [
      {
        value: "200+",
        description: "Open-ended student evaluation comments parsed, embedded, and clustered across 5 course sections.",
      },
      {
        value: "5 min",
        description: "Interactive visual scan replacing several hours of manual multi-page PDF review.",
      },
      {
        value: "60fps",
        description: "Responsive scatterplot zooming and section filtering replacing lagging legacy scripts.",
      },
    ],
  },
];
