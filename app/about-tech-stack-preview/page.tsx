"use client";

import { useState } from "react";
import Link from "next/link";

type TypographyVariant = "sans-bold-spaced" | "caps-spaced-bold" | "serif-medium-wide" | "compare";

export default function AboutTechStackPreviewPage() {
  const [selected, setSelected] = useState<TypographyVariant>("caps-spaced-bold");

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Switcher Bar */}
      <div className="sticky top-16 z-40 border-b border-border bg-card/95 backdrop-blur-md px-4 py-3">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-muted">
              2B Typography Variants:
            </span>
            <div className="flex items-center gap-1.5 bg-background p-1 rounded-md border border-border flex-wrap">
              <button
                onClick={() => setSelected("sans-bold-spaced")}
                className={`px-3 py-1 text-xs font-sans rounded transition-colors ${
                  selected === "sans-bold-spaced"
                    ? "bg-foreground text-background font-medium"
                    : "text-muted hover:text-foreground"
                }`}
              >
                1. Sans Bold + Wide Tracking
              </button>
              <button
                onClick={() => setSelected("caps-spaced-bold")}
                className={`px-3 py-1 text-xs font-sans rounded transition-colors ${
                  selected === "caps-spaced-bold"
                    ? "bg-foreground text-background font-medium"
                    : "text-muted hover:text-foreground"
                }`}
              >
                2. Spaced Uppercase Bold
              </button>
              <button
                onClick={() => setSelected("serif-medium-wide")}
                className={`px-3 py-1 text-xs font-sans rounded transition-colors ${
                  selected === "serif-medium-wide"
                    ? "bg-foreground text-background font-medium"
                    : "text-muted hover:text-foreground"
                }`}
              >
                3. Serif Medium + Wide Lettering
              </button>
              <button
                onClick={() => setSelected("compare")}
                className={`px-3 py-1 text-xs font-sans rounded transition-colors ${
                  selected === "compare"
                    ? "bg-foreground text-background font-medium"
                    : "text-muted hover:text-foreground"
                }`}
              >
                Compare Side-by-Side
              </button>
            </div>
          </div>
          <span className="text-xs font-mono text-amber-300 font-medium">
            2B Layout Locked · Typography Refinements
          </span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Pure Architectural Vertical Spine */}
            <aside className="lg:col-span-2 hidden lg:flex items-center justify-center sticky top-28 h-[75vh] border-r border-border/80 pr-8 select-none" aria-hidden="true">
              <div className="[writing-mode:vertical-rl] rotate-180">
                <span className="font-serif text-8xl xl:text-9xl font-normal tracking-tight text-foreground/90 leading-none">
                  ABOUT
                </span>
              </div>
            </aside>

            {/* Mobile Header */}
            <div className="lg:hidden border-b border-border/80 pb-6 mb-4">
              <div className="flex items-center gap-2 text-xs font-mono text-muted mb-3">
                <Link href="/" className="hover:text-foreground transition-colors">
                  Home
                </Link>
                <span className="text-subtle">/</span>
                <span className="text-foreground">About Layout Exploration</span>
              </div>
              <h1 className="text-5xl font-serif font-normal tracking-tight text-foreground">
                Tech Stack Typography
              </h1>
            </div>

            {/* Right Column: Dynamic Field */}
            <div className="lg:col-span-10 space-y-12">
              {/* Context Summary Header */}
              <section className="space-y-3 border-b border-border/70 pb-6">
                <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-muted">
                  <Link href="/" className="hover:text-foreground transition-colors">
                    Home
                  </Link>
                  <span className="text-subtle">/</span>
                  <span className="text-foreground">About</span>
                </div>
                <h2 className="text-2xl font-serif text-foreground font-normal">
                  Design 2B: Typography &amp; Letter Spacing Iterations
                </h2>
                <p className="text-sm text-muted max-w-[65ch]">
                  Layout is 100% frozen (no elements moved). Exploring bolder weights and wider letter spacing across &ldquo;Tech Stack&rdquo; and category titles for effortless readability.
                </p>
              </section>

              {/* Shipped Academic & Experience Sections */}
              <AcademicSectionApproved />
              <ExperienceLedgerSection />

              {/* Dynamic Tech Stack Section Switcher */}
              {selected === "compare" ? (
                <div className="space-y-16 pt-8 border-t border-border/80">
                  {/* Variant 1 */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border/60 pb-2">
                      <span className="text-xs font-mono uppercase tracking-widest text-amber-300 font-semibold">
                        Variant 1: Sans Bold + Wide Tracking (Recommended)
                      </span>
                      <span className="text-xs font-mono text-muted">
                        font-sans font-bold tracking-wide on Tech Stack · font-semibold tracking-wide on categories
                      </span>
                    </div>
                    <TechStackVariant1 />
                  </div>

                  {/* Variant 2 */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border/60 pb-2">
                      <span className="text-xs font-mono uppercase tracking-widest text-amber-300 font-semibold">
                        Variant 2: Spaced Uppercase Bold (Architectural Caps)
                      </span>
                      <span className="text-xs font-mono text-muted">
                        Serif headline · Uppercase bold categories with wide letter-spacing
                      </span>
                    </div>
                    <TechStackVariant2 />
                  </div>

                  {/* Variant 3 */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border/60 pb-2">
                      <span className="text-xs font-mono uppercase tracking-widest text-amber-300 font-semibold">
                        Variant 3: Serif Medium + Wide Lettering (Classical Weight)
                      </span>
                      <span className="text-xs font-mono text-muted">
                        font-serif font-medium with tracking-wide · Boosted weight and letter spacing
                      </span>
                    </div>
                    <TechStackVariant3 />
                  </div>
                </div>
              ) : (
                <div className="space-y-6 pt-6 border-t border-border/80">
                  {selected === "sans-bold-spaced" && <TechStackVariant1 />}
                  {selected === "caps-spaced-bold" && <TechStackVariant2 />}
                  {selected === "serif-medium-wide" && <TechStackVariant3 />}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   VARIANT 1: Sans Bold + Wide Tracking (Recommended)
   - Tech Stack: font-sans font-bold tracking-wide (high punch, effortless reading)
   - Categories: font-sans font-semibold tracking-wide
   - Exact same positions, zero element movement
   ========================================================================= */
function TechStackVariant1() {
  return (
    <section className="space-y-8">
      {/* Header with Bolder Sans & Wide Tracking */}
      <div className="pb-4 border-b border-border/70">
        <h2 className="text-2xl sm:text-3xl font-sans font-bold text-foreground tracking-wide">
          Tech Stack
        </h2>
        <p className="text-xs font-mono text-muted mt-1.5 tracking-normal">
          Production toolchains &amp; core technical competencies
        </p>
      </div>

      {/* 4 Floating Bays (Position 100% Identical) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
        {skillGroups.map((group) => (
          <div key={group.category} className="space-y-3.5">
            {/* Title with Clean Underline Rule */}
            <div className="pb-2.5 border-b border-border/80 flex items-baseline justify-between">
              <h3 className="text-lg sm:text-xl font-sans font-semibold text-foreground tracking-wide">
                {group.category}
              </h3>
              <span className="text-xs font-mono text-subtle">
                {group.skills.length} tools
              </span>
            </div>

            {/* 2-Column Numbered Skills */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-1">
              {group.skills.map((skill, sIdx) => (
                <div key={skill} className="flex items-baseline gap-2">
                  <span className="text-xs font-mono text-muted select-none">
                    {String(sIdx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-mono text-foreground/85 hover:text-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   VARIANT 2: Spaced Uppercase Bold (Architectural Caps)
   - Tech Stack: Serif with wide tracking
   - Categories: Uppercase bold with wide tracking (LANGUAGES, DEVELOPER TOOLS)
   - Exact same positions, zero element movement
   ========================================================================= */
function TechStackVariant2() {
  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="pb-4 border-b border-border/70">
        <h2 className="text-2xl sm:text-3xl font-serif font-normal text-foreground tracking-wide">
          Tech Stack
        </h2>
        <p className="text-xs font-mono text-muted mt-1.5">
          Production toolchains &amp; core technical competencies
        </p>
      </div>

      {/* 4 Floating Bays */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
        {skillGroups.map((group) => (
          <div key={group.category} className="space-y-3.5">
            {/* Title with Clean Underline Rule */}
            <div className="pb-2.5 border-b border-border/80 flex items-baseline justify-between">
              <h3 className="text-sm sm:text-base font-mono uppercase font-bold text-foreground tracking-[0.14em]">
                {group.category}
              </h3>
              <span className="text-xs font-mono text-subtle">
                {group.skills.length} tools
              </span>
            </div>

            {/* 2-Column Numbered Skills */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-1">
              {group.skills.map((skill, sIdx) => (
                <div key={skill} className="flex items-baseline gap-2">
                  <span className="text-xs font-mono text-muted select-none">
                    {String(sIdx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-mono text-foreground/85 hover:text-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   VARIANT 3: Serif Medium + Wide Lettering (Classical Weight)
   - Tech Stack: font-serif font-medium tracking-wide
   - Categories: font-serif font-medium text-xl sm:text-2xl tracking-wide
   - Exact same positions, zero element movement
   ========================================================================= */
function TechStackVariant3() {
  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="pb-4 border-b border-border/70">
        <h2 className="text-2xl sm:text-3xl font-serif font-medium text-foreground tracking-wide">
          Tech Stack
        </h2>
        <p className="text-xs font-mono text-muted mt-1.5">
          Production toolchains &amp; core technical competencies
        </p>
      </div>

      {/* 4 Floating Bays */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
        {skillGroups.map((group) => (
          <div key={group.category} className="space-y-3.5">
            {/* Title with Clean Underline Rule */}
            <div className="pb-2.5 border-b border-border/80 flex items-baseline justify-between">
              <h3 className="text-xl sm:text-2xl font-serif font-medium text-foreground tracking-wide">
                {group.category}
              </h3>
              <span className="text-xs font-mono text-subtle">
                {group.skills.length} tools
              </span>
            </div>

            {/* 2-Column Numbered Skills */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-1">
              {group.skills.map((skill, sIdx) => (
                <div key={skill} className="flex items-baseline gap-2">
                  <span className="text-xs font-mono text-muted select-none">
                    {String(sIdx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-mono text-foreground/85 hover:text-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   EXISTING APPROVED ACADEMIC SECTION (OPTION 5)
   ========================================================================= */
function AcademicSectionApproved() {
  return (
    <section className="border-t border-b border-border/80 py-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
      {/* Left 5 cols: Mathematical Diagonal Datum Bay */}
      <div className="md:col-span-5 md:border-r md:border-border/70 md:pr-8 select-none">
        <div className="relative w-full min-h-[190px] sm:min-h-[220px] flex flex-col justify-between py-1 select-none">
          {/* Top-Left: MAY in Amber-300 */}
          <div className="self-start relative z-10">
            <span className="italic font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-amber-300 tracking-tight leading-none block">
              MAY
            </span>
          </div>

          {/* Steeper Slope Forward Slash Line (Bottom-Left to Top-Right) */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none text-border/90"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line
              x1="18"
              y1="90"
              x2="82"
              y2="10"
              stroke="currentColor"
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Bottom-Right: 2028 in Subtle Ghosted Serif */}
          <div className="self-end text-right relative z-10">
            <span className="text-5xl sm:text-6xl lg:text-7xl font-serif font-normal text-foreground/25 tracking-tight leading-none block">
              2028
            </span>
          </div>
        </div>
      </div>

      {/* Right 7 cols: University & Dual Spec Micro-Grid */}
      <div className="md:col-span-7 space-y-4">
        <div>
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-foreground tracking-tight">
            Virginia Tech
          </h2>
          <p className="text-base font-sans text-foreground/90 font-medium mt-1">
            Bachelor of Science in Computer Science
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-border/60 pt-3 text-xs font-mono">
          <div>
            <span className="block text-xs uppercase tracking-wider text-subtle">Faculty / School</span>
            <span className="text-xs text-foreground/80 font-medium">College of Engineering</span>
          </div>
          <div>
            <span className="block text-xs uppercase tracking-wider text-subtle">Location</span>
            <span className="text-xs text-foreground/80 font-medium">Blacksburg, Virginia</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   EXPERIENCE LEDGER SECTION (APPROVED)
   ========================================================================= */
function ExperienceLedgerSection() {
  return (
    <section className="space-y-8">
      <div className="pb-4 border-b border-border/70">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl sm:text-3xl font-serif font-normal text-foreground tracking-wide">
            Experience
          </h2>
          <span className="text-xs font-mono text-subtle">
            3 Tenures · 2022–2026
          </span>
        </div>
        <p className="text-xs font-mono text-muted mt-1.5">
          Software engineering tenures &amp; technical contributions
        </p>
      </div>

      <div className="divide-y divide-border/60">
        {experiences.map((exp, index) => (
          <article key={index} className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Organization, Role & Dates */}
            <div className="lg:col-span-4 space-y-1.5">
              <span className="text-xs font-mono text-amber-300 font-medium">
                {exp.period}
              </span>
              <h3 className="text-lg font-bold text-foreground leading-tight">
                {exp.company}
              </h3>
              <p className="text-xs text-muted font-mono">{exp.role}</p>
              <p className="text-xs text-subtle font-mono">{exp.location}</p>
            </div>

            {/* Right Column: Bullets & Tags */}
            <div className="lg:col-span-8 space-y-3">
              <ul className="space-y-2.5 text-xs sm:text-sm text-muted leading-relaxed list-disc list-inside">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="text-foreground/90">
                    <span className="text-muted">{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs font-mono bg-card border border-border/80 text-muted rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   DATA
   ========================================================================= */
const experiences = [
  {
    company: "InterSec, Inc.",
    role: "Cybersecurity & AI Intern",
    period: "Jun 2026 – Aug 2026",
    location: "Herndon, VA / Remote",
    tags: ["React", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "Docker"],
    bullets: [
      "Enabled a 6-person proposal team to independently inspect generated drafts and edit RFP sections in real time by building a responsive Docker-containerized dashboard using React, TypeScript, and Tailwind CSS.",
      "Cut document upload and configuration latency by ~40% across 100+ page packages by developing high-throughput FastAPI REST endpoints with client-side state caching and multi-file diffing.",
      "Automated technical proposal drafting to ~80% completion across incoming cybersecurity RFPs by building an asynchronous Python agent pipeline that streamed multi-agent task progress to the frontend.",
    ],
  },
  {
    company: "CS Careers @ VT",
    role: "Software Engineering Intern",
    period: "Jun 2026 – Aug 2026",
    location: "Blacksburg, VA",
    tags: ["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Vector Databases"],
    bullets: [
      "Reduced backend query latency by ~35% under concurrent user traffic by profiling vector database bottlenecks, adding connection pooling, and optimizing Express.js API handlers.",
      "Delivered contextual semantic tailoring for AI-generated resume sections across 50+ student profiles by integrating an end-to-end RAG pipeline using vector database embeddings and Express.js endpoints.",
      "Accelerated resume drafting for student job-seekers across a 4-person Agile team by developing reusable React form components, dynamic live previews, and Node.js REST endpoints.",
    ],
  },
  {
    company: "TheCoderSchool",
    role: "Code Coach",
    period: "Jul 2022 – Sep 2023",
    location: "Ashburn, VA",
    tags: ["Python", "Java", "JavaScript", "HTML5/CSS3", "Git"],
    bullets: [
      "Guided 10+ K-12 students to complete full-stack web and software projects by teaching foundational programming concepts in Python, Java, and JavaScript through tailored mentorship sessions.",
      "Improved student project milestone delivery and code quality by coaching students on computational thinking, browser DevTools debugging techniques, and Git version control workflows.",
    ],
  },
];

const skillGroups = [
  {
    category: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "Java", "C", "SQL", "HTML5/CSS3", "Bash"],
  },
  {
    category: "Frameworks & Backend",
    skills: ["React", "Next.js 16", "Node.js", "Express.js", "FastAPI", "Tailwind CSS"],
  },
  {
    category: "Databases & AI",
    skills: ["PostgreSQL", "Vector Databases", "pgvector", "LangChain", "OpenAI API", "RAG Pipelines"],
  },
  {
    category: "Developer Tools",
    skills: ["Docker", "Git", "GitHub Actions", "REST APIs", "Linux / Unix", "DevTools"],
  },
];
