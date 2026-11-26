import { ArrowLeft, ArrowUpRight, CheckCircle2, Cpu, Database, Layers, Server } from "lucide-react";
import Link from "next/link";
import { Project } from "@/data/projects";

interface CaseStudyBodyProps {
  project: Project;
}

export function CaseStudyBody({ project }: CaseStudyBodyProps) {
  return (
    <div className="space-y-12">
      {/* System Architecture Overview */}
      <section id="architecture" className="py-10 border-b border-border/70 scroll-mt-20">
        <h2 className="text-2xl sm:text-3xl font-serif font-normal tracking-tight text-foreground mb-6 flex items-center gap-2">
          <Layers className="h-5 w-5 text-amber-300" />
          <span>System Architecture & Component Stack</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-border/70 bg-card/60 p-4 space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-muted">
              <Cpu className="h-3.5 w-3.5 text-amber-300" />
              <span>Client Layer</span>
            </div>
            <p className="text-xs font-medium text-foreground">{project.architecture.client}</p>
          </div>

          <div className="rounded-lg border border-border/70 bg-card/60 p-4 space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-muted">
              <Server className="h-3.5 w-3.5 text-amber-300" />
              <span>Backend & API</span>
            </div>
            <p className="text-xs font-medium text-foreground">{project.architecture.backend}</p>
          </div>

          <div className="rounded-lg border border-border/70 bg-card/60 p-4 space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-muted">
              <Database className="h-3.5 w-3.5 text-amber-300" />
              <span>Storage & Persistence</span>
            </div>
            <p className="text-xs font-medium text-foreground">{project.architecture.storage}</p>
          </div>

          <div className="rounded-lg border border-border/70 bg-card/60 p-4 space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-muted">
              <Layers className="h-3.5 w-3.5 text-amber-300" />
              <span>Core Mechanism</span>
            </div>
            <p className="text-xs font-medium text-foreground">{project.architecture.specialized}</p>
          </div>
        </div>

        {/* Tech tags */}
        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-border/70 bg-card px-2.5 py-1 text-xs font-mono text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Problem & Solution Breakdown */}
      <section className="py-10 border-b border-border/70 space-y-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-serif font-normal tracking-tight text-foreground mb-3">
            Overview
          </h2>
          <p className="text-sm sm:text-base text-muted max-w-[65ch] leading-relaxed">
            {project.overview}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg border border-red-950/40 bg-red-950/10 p-5 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-red-400 font-mono">
              The Engineering Problem
            </h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="rounded-lg border border-amber-950/40 bg-amber-950/10 p-5 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-300 font-mono">
              The Architecture Solution
            </h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>
      </section>

      {/* Technical Challenges & Implementation Decisions */}
      <section className="py-10 border-b border-border/70">
        <h2 className="text-2xl sm:text-3xl font-serif font-normal tracking-tight text-foreground mb-6">
          Key Technical Challenges Solved
        </h2>

        <div className="space-y-5">
          {project.technicalChallenges.map((challenge, index) => (
            <div
              key={index}
              className="rounded-lg border border-border/70 bg-card/40 p-5 space-y-2"
            >
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <span className="font-mono text-xs text-amber-300">0{index + 1}.</span>
                <span>{challenge.title}</span>
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed pl-6 max-w-[62ch]">
                {challenge.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Results & Metrics */}
      <section className="py-10">
        <h2 className="text-2xl sm:text-3xl font-serif font-normal tracking-tight text-foreground mb-6">
          Measured Outcomes & Verification
        </h2>

        <div className="space-y-3">
          {project.keyResults.map((result, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-lg border border-border/60 bg-card/30 p-4"
            >
              <CheckCircle2 className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-foreground font-medium">
                {result}
              </p>
            </div>
          ))}
        </div>

        {/* Navigation bottom */}
        <div className="mt-12 pt-8 border-t border-border/70 flex items-center justify-between">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Projects</span>
          </Link>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-muted hover:text-foreground transition-colors"
          >
            <span>GitHub Repository</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
