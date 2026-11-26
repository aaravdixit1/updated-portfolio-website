# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + React + Tailwind CSS + TypeScript

## Users

Primary users are technical hiring managers, software engineering leads, and university recruiters evaluating candidates for **Summer 2027 Software Engineering Internships**. They evaluate candidates in time-constrained settings—quickly scanning for full-stack systems competence, measurable engineering impact, and clean code craft.

## Product Purpose

Serves as the multi-page professional portfolio and engineering showcase for Aarav Dixit (Computer Science at Virginia Tech, Expected May 2028). It highlights high-impact full-stack and systems projects, communicates professional work experience, and converts recruiter interest into Summer 2027 SWE internship interviews.

## Positioning

Focuses on high-signal full-stack systems engineering, backend latency and cost optimization, robust state machines, and practical AI/NLP integration. Rather than generic bullet points or single-page gimmick templates, the site provides a lean, grounded homepage that routes visitors directly into rigorous, dedicated technical case studies with concrete metrics and architectural breakdowns.

## Operating Context

Accessed globally across modern desktop and mobile browsers, primarily originating from resume links, LinkedIn profiles, GitHub repositories, and direct email outreach. Multi-page navigation structure:
- `/`: Lean homepage with grounded hero intro, availability status ("Open to Summer 2027 SWE Internships"), scannable project previews, and clean contact channels.
- `/projects`: Clean catalog of all engineering projects and technical artifacts.
- `/projects/[slug]`: In-depth case study routes featuring system architecture diagrams, state flow breakdowns, technical challenges, and live/repo links.
- `/about`: Detailed background, experience (InterSec, CS Careers @ VT, TheCoderSchool), Virginia Tech coursework, and technical skills breakdown.
- `/resume.pdf`: Direct view and download of verified resume.

## Capabilities and Constraints

- **Multi-page Architecture:** Clean Next.js App Router structure with dedicated routes (`/`, `/projects`, `/projects/[slug]`, `/about`).
- **Flagship Project Roster:**
  1. **Life-Ops Assistant:** Next.js 16, TypeScript, FastAPI, PostgreSQL, pgvector, Tailwind CSS. Features an Action Gatekeeper state machine with 1-click rollback state tracking and sub-second semantic retrieval across course syllabi via Playwright ingestion and dual-model LLM router (Ollama & Gemini Flash).
  2. **Agentic FinOps & Semantic Token-Circuit-Breaker Proxy:** Next.js 15, TypeScript, Tailwind CSS, Supabase, Node.js, Gemini API. Multi-tenant FinOps telemetry correlating Stripe billing with token spend; in-process circuit breaker SDK with <1ms overhead using SHA-256 argument fingerprinting cutting wasted tokens up to 80%.
  3. **CarbonSense AI:** Next.js (App Router), TypeScript, Tailwind CSS, Python, FastAPI, OpenAI GPT-4o. 8-question lifestyle assessment with versioned localStorage caching; ranked carbon-reduction recommendations scored across 3 impact factors (savings, feasibility, friction) via FastAPI calculation engine and GPT-4o RAG pipeline.
  4. **GrayUR Survey NLP Analytics:** React 19 / Next.js, Tailwind CSS, Python, FastAPI, Scikit-learn, UMAP, Sentence-Transformers. Interactive 2D UMAP scatterplots with Recharts; concurrent Sentence-Transformer clustering pipelines parsing 200+ open-ended SPOT student comments.
- **Status Indicator:** `"Open to Summer 2027 SWE Internships"`.
- **Authenticity Guardrail:** All metrics, technologies, and achievements are drawn directly from Aarav's verified resume and GitHub repositories (`aaravdixit1`). No synthetic metrics or fabricated corporate claims.

## Brand Commitments

- Name: Aarav Dixit
- University: Virginia Tech (B.S. Computer Science, Expected May 2028)
- Tone: Grounded, technically rigorous, clear, and unpretentious (no grandiose manifestos or hype).
- Verified Contact: `aaravd0316@gmail.com` | `571-201-9905` | Blacksburg, VA | GitHub: `aaravdixit1`

## Evidence on Hand

- Verified Resume PDF attached (`Aarav_Dixit_Resume.pdf`).
- Verified work experience:
  - **InterSec, Inc.** (Cybersecurity & AI Intern, Jun 2026 – Aug 2026): Docker-containerized dashboard, FastAPI REST endpoints with client-side caching & multi-file diffing, async Python agent proposal pipeline.
  - **CS Careers @ VT** (Software Engineering Intern, Jun 2026 – Aug 2026): 35% backend latency reduction via vector DB optimization & connection pooling, RAG resume tailoring across 50+ profiles.
  - **TheCoderSchool** (Code Coach, Jul 2022 – Sep 2023): Teaching algorithms, web development, and Git workflows to 10+ students.
- Verified GitHub repositories under `aaravdixit1`.

## Product Principles

1. **Grounded clarity over hype:** Lead with concrete problem definitions, architectural diagrams, and verified performance numbers rather than grandiose manifestos.
2. **Proper separation of surface density:** Keep the homepage lean and quickly scannable; reserve full architectural schematics and technical challenges for dedicated `/projects/[slug]` routes.
3. **Frictionless recruiter pathways:** Immediate, 1-click access to the verified Resume PDF, GitHub links, and contact channels from every page.
4. **Production craft & accessibility:** Semantic HTML, fast server rendering, zero layout shift, responsive layout across all device viewports, and WCAG 2.1 AA compliance.

## Accessibility & Inclusion

WCAG 2.1 AA compliance: semantic landmarks, accessible color contrast ratios (minimum 4.5:1), visible keyboard focus states, responsive typography, and mobile-friendly touch targets.
