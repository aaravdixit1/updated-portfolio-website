import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck, Activity } from "lucide-react";
import { Project } from "@/data/projects";

interface HeroSplitBroadsideProps {
  project: Project;
}

export function HeroSplitBroadside({ project }: HeroSplitBroadsideProps) {
  return (
    <header className="border-b border-border/70 pb-12 sm:pb-16 pt-4">
      {/* Top Breadcrumb Rail */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-mono text-muted">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span className="text-subtle">/</span>
          <Link href="/projects" className="hover:text-foreground transition-colors">
            Projects
          </Link>
          <span className="text-subtle">/</span>
          <span className="text-foreground">{project.slug}</span>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>All Projects</span>
        </Link>
      </div>

      {/* 2-Column Asymmetric Broadside Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column (7 cols): Editorial Display & Actions */}
        <div className="lg:col-span-7 space-y-5">
          {/* Dashed Accent Category Line */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono">
            <div className="w-8 border-t border-dashed border-amber-500/50 shrink-0 hidden sm:block" />
            <span className="text-amber-300 font-semibold tracking-wider uppercase">
              {project.category}
            </span>
            <span className="text-border">·</span>
            <span className="text-muted">{project.year}</span>
          </div>

          {/* Editorial Display Serif Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal tracking-tight text-foreground leading-[1.04] text-balance">
            {project.title}
          </h1>

          {/* Narrative Subtitle */}
          <p className="text-base sm:text-lg lg:text-xl font-sans text-muted leading-relaxed max-w-[50ch]">
            {project.subtitle}
          </p>

          {/* Action Cluster */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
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

          {/* Stack Badges */}
          <div className="pt-3 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-border/70 bg-card/40 px-2.5 py-1 text-xs font-mono text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column (5 cols): Dedicated Telemetry & System Specimen Bay */}
        <div className="lg:col-span-5 lg:border-l lg:border-border/80 lg:pl-8 space-y-4">
          <div className="rounded-xl border border-amber-500/30 bg-[#141518] p-5 sm:p-6 relative shadow-sm">
            {/* Specimen Header */}
            <div className="flex items-center justify-between text-xs font-mono mb-4 pb-3 border-b border-border/80">
              <span className="text-amber-300 font-semibold tracking-wider uppercase flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-amber-400" />
                <span>System Telemetry</span>
              </span>
              <span className="text-emerald-400 text-[11px] flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                <span>{project.status}</span>
              </span>
            </div>

            {/* Metric Callout */}
            <div className="space-y-1 mb-5">
              <p className="text-[11px] font-mono uppercase tracking-wider text-muted">
                Primary Verified Invariant
              </p>
              <p className="text-base sm:text-lg font-mono font-medium text-amber-200/95 leading-snug">
                {project.metric}
              </p>
            </div>

            {/* Quick Architectural Specimen Rows */}
            <div className="space-y-2.5 pt-2 border-t border-border/60 text-xs font-mono">
              <div className="flex items-start justify-between gap-3">
                <span className="text-muted/80 shrink-0">Client Layer</span>
                <span className="text-foreground text-right truncate">
                  {project.architecture.client.split(",")[0]}
                </span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <span className="text-muted/80 shrink-0">Backend Engine</span>
                <span className="text-foreground text-right truncate">
                  {project.architecture.backend.split(",")[0]}
                </span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <span className="text-muted/80 shrink-0">Persistence</span>
                <span className="text-foreground text-right truncate">
                  {project.architecture.storage.split(",")[0]}
                </span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <span className="text-muted/80 shrink-0">Release Horizon</span>
                <span className="text-amber-300 text-right">{project.year} · Open Source</span>
              </div>
            </div>

            {/* Verified Stamp */}
            <div className="mt-4 pt-3 border-t border-border/40 flex items-center gap-1.5 text-[11px] font-mono text-muted/60">
              <ShieldCheck className="h-3 w-3 text-amber-400/80" />
              <span>Full-Stack Verification Logged</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
