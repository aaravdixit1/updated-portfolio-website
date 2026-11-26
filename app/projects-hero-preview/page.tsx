"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { HeroEditorial } from "@/components/project-hero/HeroEditorial";
import { HeroSplitBroadside } from "@/components/project-hero/HeroSplitBroadside";
import { HeroMonolithHud } from "@/components/project-hero/HeroMonolithHud";
import { CaseStudyBody } from "@/components/project-hero/CaseStudyBody";
import { Sparkles, Eye } from "lucide-react";

type HeroVariant = "editorial" | "split-broadside" | "monolith-hud" | "compare-all";

function ProjectsHeroPreviewContent() {
  const searchParams = useSearchParams();
  const initialVariant = (searchParams.get("variant") as HeroVariant) || "editorial";
  const initialSlug = searchParams.get("slug") || "life-ops-assistant";

  const [selectedVariant, setSelectedVariant] = useState<HeroVariant>(initialVariant);
  const [selectedSlug, setSelectedSlug] = useState<string>(initialSlug);
  const [showCaseStudyBody, setShowCaseStudyBody] = useState<boolean>(true);

  useEffect(() => {
    const v = searchParams.get("variant") as HeroVariant;
    if (v && ["editorial", "split-broadside", "monolith-hud", "compare-all"].includes(v)) {
      setSelectedVariant(v);
    }
    const s = searchParams.get("slug");
    if (s && PROJECTS.some((p) => p.slug === s)) {
      setSelectedSlug(s);
    }
  }, [searchParams]);

  const activeProject = PROJECTS.find((p) => p.slug === selectedSlug) || PROJECTS[0];

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      {/* Interactive Sticky Switcher Header */}
      <div className="sticky top-16 z-40 border-b border-border bg-card/95 backdrop-blur-md px-4 py-3 shadow-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          {/* Variant Selector */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono uppercase tracking-wider text-muted hidden sm:inline">
              Hero Layout:
            </span>
            <div className="flex items-center gap-1 bg-background p-1 rounded-md border border-border flex-wrap">
              <button
                onClick={() => setSelectedVariant("editorial")}
                className={`px-3 py-1 text-xs font-sans rounded transition-colors ${
                  selectedVariant === "editorial"
                    ? "bg-foreground text-background font-semibold"
                    : "text-muted hover:text-foreground"
                }`}
              >
                1. Editorial Precision
              </button>
              <button
                onClick={() => setSelectedVariant("split-broadside")}
                className={`px-3 py-1 text-xs font-sans rounded transition-colors ${
                  selectedVariant === "split-broadside"
                    ? "bg-foreground text-background font-semibold"
                    : "text-muted hover:text-foreground"
                }`}
              >
                2. Asymmetric Split Broadside
              </button>
              <button
                onClick={() => setSelectedVariant("monolith-hud")}
                className={`px-3 py-1 text-xs font-sans rounded transition-colors ${
                  selectedVariant === "monolith-hud"
                    ? "bg-foreground text-background font-semibold"
                    : "text-muted hover:text-foreground"
                }`}
              >
                3. Colossal Monolith & HUD
              </button>
              <button
                onClick={() => setSelectedVariant("compare-all")}
                className={`px-3 py-1 text-xs font-sans rounded transition-colors ${
                  selectedVariant === "compare-all"
                    ? "bg-amber-300 text-neutral-950 font-semibold"
                    : "text-amber-300/80 hover:text-amber-300"
                }`}
              >
                Compare All 3 Stacked
              </button>
            </div>
          </div>

          {/* Project & View Controls */}
          <div className="flex items-center gap-2 text-xs font-mono">
            {/* Project dropdown / selector */}
            <select
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="bg-background border border-border rounded px-2.5 py-1 text-xs text-foreground font-mono focus:outline-none focus:border-amber-400"
            >
              {PROJECTS.map((proj) => (
                <option key={proj.slug} value={proj.slug}>
                  {proj.title}
                </option>
              ))}
            </select>

            {/* Toggle full case study body */}
            <button
              onClick={() => setShowCaseStudyBody(!showCaseStudyBody)}
              className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded border transition-colors ${
                showCaseStudyBody
                  ? "border-amber-500/40 text-amber-300 bg-amber-500/10"
                  : "border-border text-muted hover:text-foreground"
              }`}
            >
              <Eye className="h-3 w-3" />
              <span>{showCaseStudyBody ? "Case Study Body On" : "Hero Only"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Page Area */}
      <main className="mx-auto max-w-5xl px-4 sm:px-6 pt-6">
        {/* Info Banner */}
        <div className="mb-8 rounded-lg border border-border/80 bg-card/40 p-4 sm:p-5 text-xs text-muted flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-foreground font-medium text-sm">
              <Sparkles className="h-4 w-4 text-amber-300" />
              <span>Project Hero Exploration — Inspired by Reference Comp</span>
            </div>
            <p className="max-w-[70ch] text-muted">
              3 distinctive architectural layouts testing sizing, spacing, and structural compositions. All 3 feature the colossal Instrument Serif title, monospace amber category/metric cues, and tactile GitHub button.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 font-mono text-[11px] text-amber-300">
            <span>Testing with: {activeProject.title}</span>
          </div>
        </div>

        {/* View: Compare All 3 Stacked */}
        {selectedVariant === "compare-all" ? (
          <div className="space-y-20">
            {/* Design 1 Section */}
            <section className="relative rounded-2xl border border-border/80 bg-card/10 p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-300/10 text-amber-300 border border-amber-500/30 font-semibold">
                    DESIGN 01
                  </span>
                  <h2 className="text-base font-semibold text-foreground">
                    Editorial Precision Ledger
                  </h2>
                </div>
                <span className="text-xs font-mono text-muted">
                  Focus: Vertical Cadence · Balanced Measure · Full-Width Telemetry Strip
                </span>
              </div>
              <HeroEditorial project={activeProject} />
            </section>

            {/* Design 2 Section */}
            <section className="relative rounded-2xl border border-border/80 bg-card/10 p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-300/10 text-amber-300 border border-amber-500/30 font-semibold">
                    DESIGN 02
                  </span>
                  <h2 className="text-base font-semibold text-foreground">
                    Asymmetric Split Broadside
                  </h2>
                </div>
                <span className="text-xs font-mono text-muted">
                  Focus: 7/5 Architectural Split · Dedicated Right Telemetry Bay Card · Spec Matrix
                </span>
              </div>
              <HeroSplitBroadside project={activeProject} />
            </section>

            {/* Design 3 Section */}
            <section className="relative rounded-2xl border border-border/80 bg-card/10 p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-300/10 text-amber-300 border border-amber-500/30 font-semibold">
                    DESIGN 03
                  </span>
                  <h2 className="text-base font-semibold text-foreground">
                    Colossal Monolith & Blueprint HUD
                  </h2>
                </div>
                <span className="text-xs font-mono text-muted">
                  Focus: Monumental Scale Serif · Amber Hairline Divider · Integrated Technical HUD
                </span>
              </div>
              <HeroMonolithHud project={activeProject} />
            </section>
          </div>
        ) : (
          /* Single Selected Design View */
          <div>
            {/* Design Rationale Badge */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted">
              <span className="text-amber-300 uppercase tracking-wider font-semibold">
                {selectedVariant === "editorial" && "Design 1: Editorial Precision Ledger"}
                {selectedVariant === "split-broadside" && "Design 2: Asymmetric Split Broadside"}
                {selectedVariant === "monolith-hud" && "Design 3: Colossal Monolith & Blueprint HUD"}
              </span>
              <span className="text-muted/60">
                {selectedVariant === "editorial" && "Balanced 62ch measure · Integrated telemetry band"}
                {selectedVariant === "split-broadside" && "7/5 Architectural split grid · Dedicated specimen bay"}
                {selectedVariant === "monolith-hud" && "Monumental 9xl headline · Spliced telemetry HUD"}
              </span>
            </div>

            {/* Render Active Hero */}
            {selectedVariant === "editorial" && <HeroEditorial project={activeProject} />}
            {selectedVariant === "split-broadside" && <HeroSplitBroadside project={activeProject} />}
            {selectedVariant === "monolith-hud" && <HeroMonolithHud project={activeProject} />}

            {/* Render Case Study Body (when enabled) */}
            {showCaseStudyBody && (
              <div className="mt-8">
                <CaseStudyBody project={activeProject} />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default function ProjectsHeroPreviewPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs font-mono text-muted">Loading preview...</div>}>
      <ProjectsHeroPreviewContent />
    </Suspense>
  );
}
