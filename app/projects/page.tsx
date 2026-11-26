import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export const metadata = {
  title: "Projects & Engineering Case Studies — Aarav Dixit",
  description:
    "Flagship full-stack systems, distributed state machines, developer tooling, and applied NLP engineering projects by Aarav Dixit.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16">
      {/* Header: Swiss Technical Grotesk */}
      <div className="border-b border-border/70 pb-10 mb-10">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-mono text-muted mb-6">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span className="text-subtle">/</span>
          <span className="text-foreground">Projects</span>
        </div>

        {/* Split Structural Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-bold tracking-tight uppercase text-foreground leading-[1.05]">
              Engineering<br />Case Studies
            </h1>
          </div>

          <div className="lg:col-span-4 lg:text-right lg:border-l lg:border-border/60 lg:pl-6">
            <p className="text-xs font-mono uppercase tracking-widest text-subtle mb-1">
              Core Ledger Focus
            </p>
            <p className="text-xs font-mono text-muted leading-relaxed">
              State Machine Invariants · Low-Latency Vector Pipelines · Full-Stack Systems
            </p>
          </div>
        </div>

        {/* Narrative Subtitle */}
        <p className="mt-6 text-sm sm:text-base text-muted max-w-[65ch] leading-relaxed font-sans">
          In-depth architectural breakdowns of systems I have engineered, highlighting state machine invariants, throughput/latency optimizations, and concrete quantitative outcomes.
        </p>
      </div>

      {/* Projects List (Boxed Architecture Specimen Cards) */}
      <div className="space-y-8">
        {PROJECTS.map((project) => (
          <article
            key={project.slug}
            className="group relative border border-border bg-[#121316] rounded-xl p-6 sm:p-8 hover:border-amber-500/30 transition-all shadow-sm"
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
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground group-hover:text-amber-300 transition-colors leading-[1.1]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:underline focus-visible:outline-none"
                  >
                    {project.title}
                  </Link>
                </h2>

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
    </div>
  );
}
