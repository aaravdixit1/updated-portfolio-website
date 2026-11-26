import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16">
      {/* Hero Section: The Architectural Broadsheet */}
      <section className="border-b border-border/70 pb-12 sm:pb-16">
        {/* Top Status Text Bar */}
        <div className="mb-5 flex items-center justify-end text-xs font-mono text-muted">
          <span className="text-amber-300/80 tracking-wider">
            VIRGINIA TECH · BLACKSBURG, VA
          </span>
        </div>

        {/* Colossal Edge-to-Edge Name */}
        <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-serif font-normal text-foreground leading-[0.9] tracking-tight mb-8">
          Aarav Dixit
        </h1>

        {/* Horizontal 1px Hairline Divider */}
        <div className="h-px w-full bg-amber-500/20 mb-8" />

        {/* Two-Beat Spliced Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xl sm:text-2xl lg:text-3xl font-medium text-foreground leading-snug tracking-tight">
              Computer Science student at Virginia Tech building full-stack systems, backend services, and pragmatic AI engineering.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-amber-300 px-5 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-amber-200 transition-colors shadow-sm"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <a
                href="mailto:aaravd0316@gmail.com"
                className="inline-flex items-center gap-2 rounded-md border border-amber-500/30 bg-card px-5 py-2.5 text-sm font-medium text-foreground hover:bg-card-hover hover:border-amber-400/60 transition-colors"
              >
                <Mail className="h-4 w-4 text-amber-300" />
                <span>Get in Touch</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-border/80 lg:pl-8 space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-amber-300 font-semibold">
              Systems Focus & Horizon
            </p>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Focused on high-throughput backend architecture, state machines with deterministic rollbacks, and measurable token/latency optimizations.
            </p>
            <p className="text-xs font-mono text-amber-300 pt-1">
              Expected graduation: May 2028
            </p>
          </div>
        </div>
      </section>

      {/* Flagship Projects: Architectural Open Showcase */}
      <section className="py-12 sm:py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Selected Work
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-1">
              Flagship full-stack systems, developer tooling, and applied NLP engineering
            </p>
          </div>
          <Link
            href="/projects"
            className="text-xs sm:text-sm font-medium text-muted hover:text-amber-300 transition-colors inline-flex items-center gap-1 group"
          >
            <span>View all work</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Open Architecture Ledger Rows */}
        <div className="space-y-14">
          {PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="group relative border-b border-border/70 last:border-b-0 pb-14 pt-2 transition-colors"
            >
              {/* 2-Column Split Architecture Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left Column (7 cols): Narrative Story & Actions */}
                <div className="lg:col-span-7 space-y-4">
                  {/* Dashed Line Category Header: Pure dashes, NO DOT */}
                  <div className="flex items-center gap-2.5 text-xs font-mono">
                    <div className="w-6 border-t border-dashed border-amber-500/40 shrink-0" />
                    <span className="text-amber-300 font-semibold uppercase tracking-wider shrink-0">
                      {project.category}
                    </span>
                    <div className="flex-1 border-t border-dashed border-amber-500/40 min-w-8" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground group-hover:text-amber-300 transition-colors leading-[1.1]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:underline focus-visible:outline-none"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  {/* Subtitle */}
                  <p className="text-xs sm:text-sm text-muted font-medium leading-relaxed">
                    {project.subtitle}
                  </p>

                  {/* Narrative Summary */}
                  <p className="text-sm text-foreground/90 leading-relaxed max-w-[55ch] pt-1">
                    {project.summary}
                  </p>

                  {/* Integrated Action Cluster */}
                  <div className="pt-4 flex items-center gap-5 text-xs font-medium">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-xs font-medium text-background hover:bg-amber-300 hover:text-neutral-950 transition-colors shadow-sm"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-amber-300 transition-colors inline-flex items-center gap-1 font-mono text-xs"
                    >
                      <span>Source Code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Right Column (5 cols): Core Architecture Panel */}
                <div className="lg:col-span-5 lg:border-l lg:border-border/70 lg:pl-8 space-y-5">
                  {/* Panel Header: `CORE ARCHITECTURE` on left, `2026` strictly on far right */}
                  <div className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold flex items-center justify-between border-b border-border/70 pb-2">
                    <span>Core Architecture</span>
                    <span className="text-amber-300/80 font-mono font-normal">{project.year}</span>
                  </div>

                  {/* Key-Value Specifications */}
                  <div className="space-y-4 text-xs font-mono">
                    {/* Benchmark with amber text */}
                    <div>
                      <span className="text-amber-300/80 uppercase tracking-wider text-xs block mb-1 font-medium">
                        Benchmark
                      </span>
                      <span className="text-amber-300 font-medium text-xs block leading-relaxed">
                        {project.metric}
                      </span>
                    </div>

                    {/* Reliability Mechanism */}
                    <div>
                      <span className="text-muted uppercase tracking-wider text-xs block mb-1">
                        Reliability Mechanism
                      </span>
                      <span className="text-foreground text-xs block leading-relaxed">
                        {project.architecture.specialized.split(",")[0]}
                      </span>
                    </div>

                    {/* Data & Storage */}
                    <div>
                      <span className="text-muted uppercase tracking-wider text-xs block mb-1">
                        Data & Storage
                      </span>
                      <span className="text-foreground text-xs block leading-relaxed">
                        {project.architecture.storage.split(",")[0]}
                      </span>
                    </div>
                  </div>

                  {/* Technology Badges */}
                  <div className="pt-3 border-t border-border/60">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 6).map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-amber-500/20 bg-card px-2 py-0.5 text-xs font-mono text-amber-200/80 hover:border-amber-400/40 hover:text-amber-100 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience & Background Hairline Row */}
      <section className="border-t border-border/70 pt-8 sm:pt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4">
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-foreground">
              Technical Experience & Education
            </h3>
            <p className="text-xs sm:text-sm text-muted max-w-[60ch]">
              Software engineering internships at InterSec, Inc. and CS Careers @ VT. Computer Science at Virginia Tech.
            </p>
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-amber-300 transition-colors shrink-0 group"
          >
            <span>View Background & Coursework</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
