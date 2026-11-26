import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Terminal, CheckCircle2 } from "lucide-react";
import { Project } from "@/data/projects";

interface HeroMonolithHudProps {
  project: Project;
}

export function HeroMonolithHud({ project }: HeroMonolithHudProps) {
  return (
    <header className="border-b border-border/70 pb-12 sm:pb-16 pt-4">
      {/* Top Utility HUD Rail */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/60 text-xs font-mono">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-muted hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>PROJECTS // {project.slug}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-amber-300 font-semibold uppercase tracking-wider">
            {project.category}
          </span>
          <span className="text-border">·</span>
          <span className="text-muted">{project.year}</span>
          <span className="text-border">·</span>
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{project.status}</span>
          </span>
        </div>
      </div>

      {/* Monumental Colossal Display Title */}
      <div className="py-6 sm:py-8">
        <h1 className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-serif font-normal tracking-tight text-foreground leading-[0.92] text-balance">
          {project.title}
        </h1>
      </div>

      {/* Full-Width 1px Hairline Accent Divider */}
      <div className="h-px w-full bg-gradient-to-r from-amber-500/50 via-border to-border/30 mb-8" />

      {/* Spliced Lower Deck: Narrative Column + Blueprint HUD */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Side (6 cols): Subtitle & High-Contrast Action Button */}
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xl sm:text-2xl font-sans text-zinc-300 font-normal leading-relaxed">
            {project.subtitle}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            {/* Tactile High-Contrast White Button */}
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
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
              </a>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-border/70 bg-card/60 px-2.5 py-1 text-xs font-mono text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Side (6 cols): Blueprint Telemetry HUD Box */}
        <div className="lg:col-span-6">
          <div className="rounded-xl border border-border bg-[#121316] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-muted pb-3 border-b border-border/70">
              <span className="text-amber-300 font-semibold tracking-wider flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-amber-400" />
                <span>KEY PERFORMANCE METRIC</span>
              </span>
              <span className="text-muted/70">HUD TELEMETRY</span>
            </div>

            {/* Metric Display */}
            <div className="rounded-lg bg-card/80 border border-amber-500/20 p-4">
              <p className="text-xs font-mono uppercase tracking-wider text-muted mb-1">
                Verified Benchmark
              </p>
              <p className="font-mono text-sm sm:text-base text-amber-300 font-medium leading-snug">
                {project.metric}
              </p>
            </div>

            {/* Architectural Invariants Matrix */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="rounded border border-border/70 bg-background/50 p-2.5 space-y-1">
                <span className="text-[10px] uppercase text-muted tracking-wider block">
                  State Invariant
                </span>
                <span className="text-foreground font-medium block">
                  Deterministic Rollback
                </span>
              </div>
              <div className="rounded border border-border/70 bg-background/50 p-2.5 space-y-1">
                <span className="text-[10px] uppercase text-muted tracking-wider block">
                  Mutation Risk
                </span>
                <span className="text-emerald-400 font-medium block">
                  0% Leaked Changes
                </span>
              </div>
            </div>

            {/* Footer Invariant Note */}
            <p className="text-[11px] font-mono text-muted/70 flex items-center gap-1.5 pt-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span>Full-stack state machine telemetry verified on live test suite.</span>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
