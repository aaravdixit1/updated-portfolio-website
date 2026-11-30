"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

type TechId =
  | "nextjs"
  | "react"
  | "ts"
  | "tailwind"
  | "python"
  | "fastapi"
  | "postgres"
  | "supabase"
  | "nodejs"
  | "playwright"
  | "ollama"
  | "gemini";

type ProjectId = "life-ops" | "finops" | "carbonsense" | "grayur";

interface ProjectNode {
  id: ProjectId;
  num: string;
  title: string;
  techs: TechId[];
  desc: string;
}

interface TechNode {
  id: TechId;
  tier: "top" | "bottom";
  shortLabel: string;
  fullLabel: string;
  role: string;
}

const PROJECT_NODES: ProjectNode[] = [
  {
    id: "life-ops",
    num: "01",
    title: "Life-Ops Assistant",
    techs: [
      "nextjs",
      "react",
      "ts",
      "tailwind",
      "python",
      "fastapi",
      "postgres",
      "playwright",
      "ollama",
      "gemini",
    ],
    desc: "Action Gatekeeper state machine + dual-model syllabus retrieval",
  },
  {
    id: "finops",
    num: "02",
    title: "Agentic FinOps Proxy",
    techs: ["nextjs", "react", "ts", "tailwind", "nodejs", "supabase", "gemini"],
    desc: "Multi-tenant token telemetry + <1ms SHA-256 loop guard",
  },
  {
    id: "carbonsense",
    num: "03",
    title: "CarbonSense AI",
    techs: ["nextjs", "ts", "tailwind", "python", "fastapi"],
    desc: "Versioned state cache + 3-factor ecological scoring API",
  },
  {
    id: "grayur",
    num: "04",
    title: "GrayUR Survey NLP",
    techs: ["nextjs", "react", "python", "fastapi"],
    desc: "Sentence-Transformer PDF parsing + 2D UMAP clustering",
  },
];

const TECH_NODES: TechNode[] = [
  { id: "nextjs", tier: "top", shortLabel: "Next.js", fullLabel: "Next.js 16", role: "App Router, RSC & SSR" },
  { id: "react", tier: "top", shortLabel: "React 19", fullLabel: "React 19", role: "Interactive UI & state hooks" },
  { id: "ts", tier: "top", shortLabel: "TypeScript", fullLabel: "TypeScript", role: "End-to-end strict type safety" },
  { id: "tailwind", tier: "top", shortLabel: "Tailwind", fullLabel: "Tailwind CSS", role: "Design tokens & responsive layout" },
  { id: "python", tier: "top", shortLabel: "Python", fullLabel: "Python", role: "Async workers, PDF & NLP pipelines" },
  { id: "fastapi", tier: "top", shortLabel: "FastAPI", fullLabel: "FastAPI", role: "Sub-second REST API & scoring engine" },
  { id: "postgres", tier: "bottom", shortLabel: "PostgreSQL", fullLabel: "PostgreSQL + pgvector", role: "Atomic state logs & vector search" },
  { id: "supabase", tier: "bottom", shortLabel: "Supabase", fullLabel: "Supabase", role: "Row-level security & live telemetry" },
  { id: "nodejs", tier: "bottom", shortLabel: "Node.js", fullLabel: "Node.js", role: "In-process SHA-256 loop circuit breaker" },
  { id: "playwright", tier: "bottom", shortLabel: "Playwright", fullLabel: "Playwright", role: "Headless university syllabus ingestion" },
  { id: "ollama", tier: "bottom", shortLabel: "Ollama", fullLabel: "Ollama", role: "Zero-cost local syllabus inference" },
  { id: "gemini", tier: "bottom", shortLabel: "Gemini", fullLabel: "Gemini Flash", role: "Complex reasoning & fallback routing" },
];

function TechIcon({ id }: { id: TechId }) {
  switch (id) {
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 6.32 17.75L9.47 8.3v7.2H8V7.2h1.76l7.54 9.7A10 10 0 0 0 12 2Zm2.5 5.2H16v6.2l-1.5-1.93V7.2Z" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-current fill-none" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" className="fill-current stroke-none" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "ts":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M3 3h18v18H3V3Zm10.7 9.7h2.1v1.4h-2.1v5.1h-1.6v-5.1H10v-1.4h3.7Zm3.5 1.3c-.6 0-1 .3-1 .7 0 .5.4.7 1.3 1 1.4.5 2.1 1.1 2.1 2.3 0 1.4-1.1 2.3-2.8 2.3-1 0-1.9-.3-2.5-.8l.7-1.3c.6.4 1.2.7 1.8.7.7 0 1.1-.3 1.1-.8 0-.4-.3-.7-1.2-1-1.4-.5-2.2-1.1-2.2-2.3 0-1.3 1-2.2 2.6-2.2.9 0 1.7.2 2.3.6l-.6 1.3c-.5-.3-1-.5-1.6-.5Z" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12Z" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M11.9 2C8.8 2 9 3.3 9 3.3V5h3v.7H7.2S5 5.4 5 8.6c0 3.2 1.9 3.1 1.9 3.1h1.1V10s-.1-1.9 1.9-1.9h3.3s1.8 0 1.8-1.7V3.6S15.3 2 11.9 2ZM9.8 3.2a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2Zm2.3 18.8c3.1 0 2.9-1.3 2.9-1.3V19h-3v-.7h4.8s2.2.3 2.2-2.9c0-3.2-1.9-3.1-1.9-3.1h-1.1V14s.1 1.9-1.9 1.9h-3.3s-1.8 0-1.8 1.7v2.8s-.3 1.6 3.1 1.6Zm2.1-1.2a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2Z" />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-.5 4.5h4.2l-2.6 4.5h3.2L10.2 18l1.6-5.2H8.8L11.5 6.5Z" />
        </svg>
      );
    case "postgres":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-current fill-none" strokeWidth="1.6" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M13.3 21.3c-.5.7-1.6.3-1.6-.6v-7.2H5.6c-.9 0-1.4-1-.8-1.7l5.9-8.1c.5-.7 1.6-.3 1.6.6v7.2h6.1c.9 0 1.4 1 .8 1.7l-5.9 8.1Z" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-current fill-none" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 2.5 20.5 7.4v9.2L12 21.5l-8.5-4.9V7.4L12 2.5Z" />
          <path d="M9.5 14.2c0 .9.8 1.5 2 1.5 1.3 0 2.1-.6 2.1-1.5 0-.8-.5-1.2-1.8-1.5-1.3-.3-2-.7-2-1.6 0-.9.8-1.6 2-1.6 1.1 0 1.8.5 2 1.3" />
        </svg>
      );
    case "playwright":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-current fill-none" strokeWidth="1.6" aria-hidden="true">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="m8 10 2.5 2L8 14m4 0h4" />
          <path d="M8 21h8" />
        </svg>
      );
    case "ollama":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-current fill-none" strokeWidth="1.6" aria-hidden="true">
          <path d="M7 9V5l2 2h6l2-2v4a5 5 0 0 1 2 4v4a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-4a5 5 0 0 1 2-4Z" />
          <circle cx="9.5" cy="13" r="0.8" className="fill-current stroke-none" />
          <circle cx="14.5" cy="13" r="0.8" className="fill-current stroke-none" />
        </svg>
      );
    case "gemini":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M12 2c.4 5.2 4.8 9.6 10 10-5.2.4-9.6 4.8-10 10-.4-5.2-4.8-9.6-10-10 5.2-.4 9.6-4.8 10-10Z" />
        </svg>
      );
  }
}

type Selection =
  | { type: "project"; id: ProjectId }
  | { type: "tech"; id: TechId }
  | null;

interface WireEdge {
  pId: ProjectId;
  tId: TechId;
  d: string;
}

export function EducationAndStackWeb() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const projectRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const techRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [hovered, setHovered] = useState<Selection>(null);
  const [locked, setLocked] = useState<Selection>(null);
  const [wires, setWires] = useState<WireEdge[]>([]);

  const activeSelection = locked ?? hovered;

  const computeWires = () => {
    const canvas = canvasRef.current;
    if (!canvas || window.innerWidth < 768) {
      setWires([]);
      return;
    }

    const canvasRect = canvas.getBoundingClientRect();
    const nextWires: WireEdge[] = [];

    for (const proj of PROJECT_NODES) {
      const pEl = projectRefs.current[proj.id];
      if (!pEl) continue;
      const pRect = pEl.getBoundingClientRect();
      const px = pRect.left + pRect.width / 2 - canvasRect.left;

      for (const tId of proj.techs) {
        const tNode = TECH_NODES.find((t) => t.id === tId);
        const tEl = techRefs.current[tId];
        if (!tNode || !tEl) continue;
        const tRect = tEl.getBoundingClientRect();
        const tx = tRect.left + tRect.width / 2 - canvasRect.left;

        const y1 =
          (tNode.tier === "top" ? pRect.top : pRect.bottom) - canvasRect.top;
        const y2 =
          (tNode.tier === "top" ? tRect.bottom : tRect.top) - canvasRect.top;
        const dy = (y2 - y1) * 0.55;

        nextWires.push({
          pId: proj.id,
          tId,
          d: `M ${px} ${y1} C ${px} ${y1 + dy}, ${tx} ${y2 - dy}, ${tx} ${y2}`,
        });
      }
    }

    setWires(nextWires);
  };

  useLayoutEffect(() => {
    const rafId = requestAnimationFrame(computeWires);
    const timerId = setTimeout(computeWires, 150);
    window.addEventListener("resize", computeWires);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      window.removeEventListener("resize", computeWires);
    };
  }, []);

  useEffect(() => {
    if (document.fonts?.ready) {
      document.fonts.ready.then(computeWires);
    }
  }, []);

  const topTechs = TECH_NODES.filter((t) => t.tier === "top");
  const bottomTechs = TECH_NODES.filter((t) => t.tier === "bottom");

  const isProjectActive = (id: ProjectId) => {
    if (!activeSelection) return "idle";
    if (activeSelection.type === "project") {
      return activeSelection.id === id ? "active" : "dim";
    }
    const proj = PROJECT_NODES.find((p) => p.id === id);
    return proj?.techs.includes(activeSelection.id) ? "active" : "dim";
  };

  const isTechActive = (id: TechId) => {
    if (!activeSelection) return "idle";
    if (activeSelection.type === "tech") {
      return activeSelection.id === id ? "active" : "dim";
    }
    const proj = PROJECT_NODES.find((p) => p.id === activeSelection.id);
    return proj?.techs.includes(id) ? "active" : "dim";
  };

  const getInspectorText = () => {
    if (!activeSelection) {
      return {
        title: "4 Projects · 12 Core Technologies",
        detail: "Hover or click a project or icon to inspect its connections.",
      };
    }
    if (activeSelection.type === "project") {
      const proj = PROJECT_NODES.find((p) => p.id === activeSelection.id)!;
      return {
        title: `${proj.title} (${proj.techs.length} tools)`,
        detail: proj.desc,
      };
    }
    const tech = TECH_NODES.find((t) => t.id === activeSelection.id)!;
    const matched = PROJECT_NODES.filter((p) => p.techs.includes(tech.id))
      .map((p) => p.title)
      .join(", ");
    return {
      title: `${tech.fullLabel} → ${matched}`,
      detail: tech.role,
    };
  };

  const inspector = getInspectorText();

  const renderTechButton = (tech: TechNode) => {
    const state = isTechActive(tech.id);
    return (
      <button
        key={tech.id}
        ref={(el) => {
          techRefs.current[tech.id] = el;
        }}
        type="button"
        onMouseEnter={() => {
          if (!locked) setHovered({ type: "tech", id: tech.id });
        }}
        onMouseLeave={() => {
          if (!locked) setHovered(null);
        }}
        onClick={() => {
          if (locked?.type === "tech" && locked.id === tech.id) {
            setLocked(null);
          } else {
            setLocked({ type: "tech", id: tech.id });
          }
        }}
        className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-3.5 transition-colors ${
          state === "active"
            ? "border-amber-300 bg-[#1b1810] text-amber-300"
            : state === "dim"
            ? "border-border/40 bg-[#0f0f10] text-muted/35"
            : "border-border bg-[#0f0f10] text-foreground hover:border-amber-400/60"
        }`}
      >
        <TechIcon id={tech.id} />
        <span
          className={`font-mono text-[10px] ${
            state === "active"
              ? "text-amber-200"
              : state === "dim"
              ? "text-muted/35"
              : "text-muted"
          }`}
        >
          {tech.shortLabel}
        </span>
      </button>
    );
  };

  return (
    <section className="py-20 sm:py-28 border-t border-border/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16">
        {/* 02 // Education & Experience Banner */}
        <div className="rounded-2xl border border-border bg-card/40 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-amber-300">
                02 // Education &amp; Experience
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-foreground leading-[1.02]">
                Virginia Tech <span className="italic text-amber-300">’28</span>
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed max-w-[44ch]">
                B.S. in Computer Science—combining core systems coursework with
                software engineering internship experience.
              </p>
              <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-muted">
                <span className="rounded border border-border bg-background/70 px-2.5 py-1">
                  Systems Programming
                </span>
                <span className="rounded border border-border bg-background/70 px-2.5 py-1">
                  Algorithms
                </span>
                <span className="rounded border border-border bg-background/70 px-2.5 py-1">
                  Database Internals
                </span>
                <span className="rounded border border-border bg-background/70 px-2.5 py-1">
                  Applied ML
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:border-l lg:border-border/80 lg:pl-8 divide-y divide-border/70 text-xs font-mono">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-muted uppercase tracking-wider">
                  Industry
                </span>
                <span className="text-foreground text-right font-medium">
                  SWE Intern @ InterSec, Inc.
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-muted uppercase tracking-wider">
                  Campus
                </span>
                <span className="text-foreground text-right font-medium">
                  CS Careers @ Virginia Tech
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-muted uppercase tracking-wider">
                  Availability
                </span>
                <span className="text-amber-300 text-right font-medium">
                  Summer 2027 SWE Internships
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 03 // Stack Topology: Interactive 3-Row Sandwich Dependency Web */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted mb-1.5">
                03 // Stack Topology
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
                What Runs Where
              </h3>
            </div>

            <div className="flex items-center gap-3 font-mono text-[11px] text-muted">
              <span>Hover or click any node to trace</span>
              {locked && (
                <button
                  type="button"
                  onClick={() => setLocked(null)}
                  className="px-2.5 py-1 rounded border border-border bg-card text-amber-300 hover:border-amber-400/60"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div ref={canvasRef} className="relative py-2">
            {/* Dynamic SVG Bezier Wires (Desktop/Tablet) */}
            <svg
              className="pointer-events-none absolute inset-0 w-full h-full z-0 hidden md:block"
              aria-hidden="true"
            >
              {wires.map((wire) => {
                const isMatch =
                  activeSelection &&
                  ((activeSelection.type === "project" &&
                    activeSelection.id === wire.pId) ||
                    (activeSelection.type === "tech" &&
                      activeSelection.id === wire.tId));
                return (
                  <path
                    key={`${wire.pId}-${wire.tId}`}
                    d={wire.d}
                    fill="none"
                    stroke={isMatch ? "#fcd34d" : "#2a2d34"}
                    strokeWidth={isMatch ? 1.8 : 1.1}
                    strokeOpacity={
                      !activeSelection ? 0.55 : isMatch ? 0.9 : 0.12
                    }
                    className="transition-all duration-150"
                  />
                );
              })}
            </svg>

            <div className="relative z-10 space-y-6 md:space-y-16">
              {/* Top Row: 6 Tech Icons */}
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
                {topTechs.map(renderTechButton)}
              </div>

              {/* Middle Row: 4 Project Hub Nodes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                {PROJECT_NODES.map((proj) => {
                  const state = isProjectActive(proj.id);
                  return (
                    <button
                      key={proj.id}
                      ref={(el) => {
                        projectRefs.current[proj.id] = el;
                      }}
                      type="button"
                      onMouseEnter={() => {
                        if (!locked) setHovered({ type: "project", id: proj.id });
                      }}
                      onMouseLeave={() => {
                        if (!locked) setHovered(null);
                      }}
                      onClick={() => {
                        if (
                          locked?.type === "project" &&
                          locked.id === proj.id
                        ) {
                          setLocked(null);
                        } else {
                          setLocked({ type: "project", id: proj.id });
                        }
                      }}
                      className={`text-left rounded-xl border px-4 py-3.5 transition-colors ${
                        state === "active"
                          ? "border-amber-300 bg-[#1b1810]"
                          : state === "dim"
                          ? "border-border/40 bg-[#0f0f10] opacity-40"
                          : "border-border bg-[#0f0f10] hover:border-amber-400/60"
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-xs mb-0.5">
                        <span className="text-foreground font-semibold">
                          {proj.title}
                        </span>
                        <span className="text-amber-300/80 text-[10px]">
                          {proj.num}
                        </span>
                      </div>
                      <p className="font-mono text-[10px] text-muted">
                        {proj.techs.length} connected tools
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Row: 6 Tech Icons */}
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
                {bottomTechs.map(renderTechButton)}
              </div>
            </div>

            {/* Live Inspector Readout Bar */}
            <div className="relative z-10 mt-8 pt-4 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs">
              <span className="text-amber-300 font-medium">
                {inspector.title}
              </span>
              <span className="text-muted">{inspector.detail}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
