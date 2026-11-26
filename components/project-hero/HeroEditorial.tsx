import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ArrowDown, ShieldCheck } from "lucide-react";
import { Project } from "@/data/projects";

interface HeroEditorialProps {
  project: Project;
}

export function HeroEditorial({ project }: HeroEditorialProps) {
  return (
    <header className="border-b border-border/70 pb-12 sm:pb-16 pt-4">
      {/* Top Meta & Nav Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Projects</span>
        </Link>

        <div className="flex items-center gap-2 text-xs font-mono text-muted">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-muted/80 tracking-wider">SYSTEM SPECIMEN // {project.year}</span>
        </div>
      </div>

      {/* Dashed Accent Category Line (Directly from reference image & homepage style) */}
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-mono mb-4">
        <div className="w-6 border-t border-dashed border-amber-500/50 shrink-0 hidden sm:block" />
        <span className="text-amber-300 font-semibold tracking-wider">
          {project.category}
        </span>
        <span className="text-border">·</span>
        <span className="text-muted">{project.year}</span>
        <span className="text-border">·</span>
        <span className="text-muted/80">{project.status}</span>
      </div>

      {/* Main Title: Monumental Editorial Serif */}
      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-normal tracking-tight text-foreground leading-[1.0] text-balance">
        {project.title}
      </h1>

      {/* Subtitle in Clean Balanced Sans */}
      <p className="mt-4 text-xl sm:text-2xl font-sans text-muted leading-relaxed max-w-[62ch]">
        {project.subtitle}
      </p>

      {/* Highlight Key Metric Line: Architectural Telemetry Strip */}
      <div className="mt-7 border-y border-border/80 py-3.5 bg-card/30 px-4 sm:px-5 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-mono text-amber-300 font-medium">
          <span className="text-amber-500/60 font-mono select-none shrink-0">&gt;</span>
          <span className="font-semibold text-amber-300 shrink-0">Key Metric:</span>
          <span className="text-amber-200/95 leading-relaxed">{project.metric}</span>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-muted/70 shrink-0">
          <ShieldCheck className="h-3.5 w-3.5 text-amber-300/70" />
          <span>Verified Invariant</span>
        </div>
      </div>

      {/* Actions and Tech Cluster */}
      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex flex-wrap items-center gap-3">
          {/* High-Contrast White Tactile Button (from reference comp) */}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-xs sm:text-sm font-semibold text-background hover:bg-white transition-all shadow-sm active:translate-y-px"
          >
            <span>View Source on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-xs sm:text-sm font-medium text-foreground hover:bg-card-hover hover:border-subtle transition-colors"
            >
              <span>Live Deployment</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
            </a>
          )}

          <a
            href="#architecture"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-muted hover:text-foreground transition-colors"
          >
            <span>Architecture Breakdown</span>
            <ArrowDown className="h-3 w-3" />
          </a>
        </div>

        {/* Core Stack Tags */}
        <div className="flex flex-wrap items-center gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded border border-border/70 bg-card/60 px-2.5 py-1 text-xs font-mono text-muted"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="text-xs font-mono text-muted/60 pl-1">
              +{project.tags.length - 4} more
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
