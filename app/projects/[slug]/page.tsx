import { notFound } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  Github,
  Layers,
  Lightbulb,
  Server,
  Workflow,
} from "lucide-react";
import { Fragment } from "react";
import { PROJECTS, PipelineTone } from "@/data/projects";
import { ProjectDossierNav } from "@/components/ProjectDossierNav";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const PIPELINE_TONE_CLASSES: Record<PipelineTone, string> = {
  blue: "text-blue-400",
  amber: "text-amber-300/80",
  purple: "text-purple-400",
  emerald: "text-emerald-400",
  red: "text-red-400",
};

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Case Study by Aarav Dixit`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 lg:py-20">
      {/* Hero Stage */}
      <header className="border-b border-border/70 pb-12">
        <div className="mb-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-normal tracking-tight text-foreground leading-[1.05]">
          {project.title}
        </h1>
        <p className="mt-6 text-xl sm:text-2xl font-medium text-muted max-w-3xl">
          {project.subtitle}
        </p>

        {/* Core Metadata Pills */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-border/70 bg-card px-3 py-1 text-xs font-mono text-foreground">
            {project.category}
          </span>
          <span className="rounded-full border border-border/70 bg-card px-3 py-1 text-xs font-mono text-muted">
            {project.year}
          </span>
          <span className="rounded-full border border-amber-500/30 bg-card px-3 py-1 text-xs font-mono text-amber-300">
            {project.status}
          </span>
        </div>

        {/* Primary CTA */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:bg-white transition-colors"
          >
            <Github className="h-4 w-4" />
            <span>View Source on GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:bg-card-hover hover:border-subtle transition-colors"
            >
              <span>Live Deployment</span>
              <ArrowUpRight className="h-4 w-4 text-muted" />
            </a>
          )}
        </div>
      </header>

      {/* Main 12-Col Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 mt-12 lg:mt-16">
        {/* Left Rail: Sticky Dossier (4 cols) */}
        <aside className="lg:col-span-4 space-y-12 lg:sticky lg:top-24 h-fit">
          {/* Numbered Section Index with Glitch-Free Scroll-Spy */}
          <ProjectDossierNav />

          {/* Tech Stack Pills */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-subtle mb-4">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => {
                const isPrimary = project.primaryTags.includes(tag);
                return (
                  <span
                    key={tag}
                    className={`rounded border bg-card px-2.5 py-1 text-xs font-mono ${
                      isPrimary
                        ? "border-amber-500/25 text-amber-200/90"
                        : "border-border/70 text-muted"
                    }`}
                  >
                    {tag}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Verified Spec Card */}
          <div className="rounded-xl border border-border/70 bg-card p-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-subtle mb-4 flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Verified Spec</span>
            </h3>
            <ul className="space-y-3.5 text-xs text-muted">
              {project.verifiedSpecs.map((spec, idx) => {
                const isLast = idx === project.verifiedSpecs.length - 1;
                return (
                  <li
                    key={spec.label}
                    className={`flex items-baseline justify-between gap-6 ${
                      isLast ? "pt-0.5" : "border-b border-border/50 pb-3"
                    }`}
                  >
                    <span className="text-muted shrink-0">{spec.label}</span>
                    <span className="font-mono text-foreground text-right whitespace-nowrap">
                      {spec.value}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Right Showcase Canvas (8 cols) */}
        <div className="lg:col-span-8 space-y-20">
          {/* 01 Architecture Matrix */}
          <section id="architecture" className="space-y-6 scroll-mt-28">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-amber-300">01</span>
              <h2 className="text-2xl font-serif font-normal tracking-tight text-foreground">
                Architecture Matrix
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Core Mechanism (Full Width Top) */}
              <div className="md:col-span-3 rounded-xl border border-amber-500/20 bg-card hover:bg-card-hover transition-colors p-6 overflow-hidden group">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
                    <Layers className="h-4 w-4" />
                    <span>Core Mechanism</span>
                  </div>
                  <Workflow className="h-6 w-6 text-amber-300/35 group-hover:text-amber-300/60 transition-colors shrink-0" />
                </div>
                <p className="text-sm font-medium text-foreground max-w-2xl mb-6 leading-relaxed">
                  {project.architectureFlow.coreMechanism}
                </p>

                {/* Scrollable Data-Flow & State Strip */}
                <div className="rounded-lg bg-background border border-border/70 py-3.5 pl-4 pr-0 font-mono text-xs overflow-x-auto whitespace-nowrap">
                  <div className="inline-flex items-center gap-3 text-muted pr-6 min-w-max">
                    {project.architectureFlow.pipelineSteps.map((step, index) => (
                      <Fragment key={step.label}>
                        {index > 0 && (
                          <ArrowRight className="h-3.5 w-3.5 text-subtle shrink-0" />
                        )}
                        <span className={PIPELINE_TONE_CLASSES[step.tone]}>
                          {step.label}
                        </span>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Client Layer */}
              <div className="rounded-xl border border-border/70 bg-card hover:bg-card-hover transition-colors p-5">
                <div className="flex items-center gap-2 text-xs font-mono text-muted mb-2">
                  <Cpu className="h-3.5 w-3.5 text-amber-300" />
                  <span>Client Layer</span>
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  {project.architectureFlow.client}
                </p>
              </div>

              {/* Backend & API */}
              <div className="rounded-xl border border-border/70 bg-card hover:bg-card-hover transition-colors p-5">
                <div className="flex items-center gap-2 text-xs font-mono text-muted mb-2">
                  <Server className="h-3.5 w-3.5 text-amber-300" />
                  <span>Backend &amp; API</span>
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  {project.architectureFlow.backend}
                </p>
              </div>

              {/* Storage Layer */}
              <div className="rounded-xl border border-border/70 bg-card hover:bg-card-hover transition-colors p-5">
                <div className="flex items-center gap-2 text-xs font-mono text-muted mb-2">
                  <Database className="h-3.5 w-3.5 text-amber-300" />
                  <span>Storage Layer</span>
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  {project.architectureFlow.storage}
                </p>
              </div>
            </div>
          </section>

          {/* 02 Problem & Resolution */}
          <section id="problem-solution" className="space-y-8 scroll-mt-28">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-amber-300">02</span>
              <h2 className="text-2xl font-serif font-normal tracking-tight text-foreground">
                Problem &amp; Resolution
              </h2>
            </div>

            <div className="rounded-xl border border-border/70 bg-card overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border/70">
                <div className="p-6 space-y-4 bg-red-950/5 relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-red-500/20" />
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-red-400 font-mono flex items-center gap-2">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>The Problem</span>
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-6 space-y-4 bg-amber-950/5 relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-amber-400/30" />
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-300 font-mono flex items-center gap-2">
                    <Lightbulb className="h-3.5 w-3.5" />
                    <span>The Resolution</span>
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 03 Engineering Deep Dives */}
          <section id="deep-dives" className="space-y-8 scroll-mt-28">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-amber-300">03</span>
              <h2 className="text-2xl font-serif font-normal tracking-tight text-foreground">
                Engineering Deep Dives
              </h2>
            </div>

            <div className="space-y-6">
              {project.technicalChallenges.map((challenge, index) => (
                <div
                  key={challenge.title}
                  className="rounded-xl border border-border/70 bg-card hover:bg-card-hover transition-colors p-6 sm:p-8 space-y-4"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="rounded-full bg-[#121316] border border-border px-2.5 py-1 text-xs font-mono text-amber-300">
                      Challenge 0{index + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {challenge.title}
                  </h3>
                  <p className="text-base text-muted leading-relaxed max-w-3xl">
                    {challenge.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 04 Measured Outcomes */}
          <section
            id="impact"
            className="space-y-6 pt-6 border-t border-border/70 scroll-mt-28"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-amber-300">04</span>
              <h2 className="text-2xl font-serif font-normal tracking-tight text-foreground">
                Measured Outcomes
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.outcomes.map((outcome) => (
                <div
                  key={outcome.value}
                  className="rounded-xl border border-border/70 bg-card p-5 space-y-2"
                >
                  <div className="font-mono text-2xl text-amber-300">
                    {outcome.value}
                  </div>
                  <p className="text-sm text-muted font-medium">
                    {outcome.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Navigator */}
          <nav className="mt-16 pt-8 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              <span>All Projects</span>
            </Link>

            <div className="flex items-center gap-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-amber-300 transition-colors"
              >
                <span>View Repository</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="h-4 w-px bg-border" />
              <Link
                href={`/projects/${nextProject.slug}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground transition-colors group"
              >
                <span>Next: {nextProject.title}</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
