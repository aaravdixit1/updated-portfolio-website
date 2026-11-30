"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

interface SelectedWorkGalleryProps {
  projects: Project[];
}

export function SelectedWorkGallery({ projects }: SelectedWorkGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let ctx: gsap.Context | null = null;
    let rafId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let isCancelled = false;

    const initHorizontalScroll = () => {
      if (isCancelled || !sectionRef.current || !trackRef.current) return;

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 768px)", () => {
          const getScrollDistance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth);
          const dist = getScrollDistance();
          if (dist <= 10) return;

          const stageHeight = window.innerHeight - 64;
          section.style.height = `${stageHeight + dist}px`;

          gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 64px",
              end: "bottom bottom",
              scrub: true,
              invalidateOnRefresh: true,
              onRefresh: () => {
                const updatedDist = getScrollDistance();
                section.style.height = `${window.innerHeight - 64 + updatedDist}px`;
              },
              onUpdate: (self) => {
                if (progressBarRef.current) {
                  progressBarRef.current.style.width = `${self.progress * 100}%`;
                }
                const idx = Math.min(
                  projects.length - 1,
                  Math.floor(self.progress * projects.length)
                );
                setActiveIndex(idx);
              },
            },
          });

          return () => {
            section.style.height = "";
          };
        });
      }, sectionRef);

      ScrollTrigger.refresh();
    };

    rafId = requestAnimationFrame(() => {
      const waitForFonts = document.fonts?.ready ?? Promise.resolve();
      waitForFonts.then(() => {
        if (isCancelled) return;
        timeoutId = setTimeout(initHorizontalScroll, 80);
      });
    });

    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });
    resizeObserver.observe(track);

    return () => {
      isCancelled = true;
      cancelAnimationFrame(rafId);
      if (timeoutId) clearTimeout(timeoutId);
      resizeObserver.disconnect();
      if (ctx) ctx.revert();
    };
  }, [projects.length]);

  const paddedIndex = String(activeIndex + 1).padStart(2, "0");
  const paddedTotal = String(projects.length).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      id="projects-scroll"
      aria-label="Selected Work Gallery"
      className="relative py-16 md:py-0"
    >
      <div className="md:sticky md:top-16 md:h-[calc(100vh-4rem)] md:overflow-hidden flex flex-col justify-between">
        {/* Gallery Header */}
        <div className="px-4 sm:px-6 pt-4 pb-8 md:px-12 md:pt-10 md:pb-4 shrink-0">
          <div className="max-w-6xl mx-auto flex items-end justify-between border-b border-border/50 pb-5">
            <div>
              <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.22em] text-amber-300/85 mb-2">
                01 // Selected Work
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-foreground">
                Engineered Systems
              </h2>
            </div>
            <div className="hidden md:flex flex-col items-end">
              <div className="font-mono text-base text-amber-300 tracking-tighter mb-2 tabular-nums">
                <span>{paddedIndex}</span> / {paddedTotal}
              </div>
              <div className="w-36 lg:w-48 h-1 bg-border rounded-full overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full bg-amber-300 w-0"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Track */}
        <div className="w-full overflow-visible md:flex-1 md:overflow-hidden md:flex md:items-center">
          <div
            ref={trackRef}
            className="flex flex-col md:flex-row md:flex-nowrap gap-6 md:gap-8 lg:gap-10 px-4 md:px-[8vw] lg:px-[10vw] will-change-transform"
          >
            {projects.map((project, index) => {
              const num = String(index + 1).padStart(2, "0");

              return (
                <article
                  key={project.slug}
                  className="w-full md:flex-[0_0_84vw] md:max-w-[900px] lg:flex-[0_0_66vw] lg:max-w-[980px] shrink-0"
                >
                  <div className="bg-card border border-border p-6 sm:p-8 lg:p-10 rounded-2xl flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 group hover:border-amber-500/30 transition-colors">
                    <div className="flex flex-col justify-between">
                      <div>
                        <span className="font-mono text-xs text-amber-300 uppercase tracking-wider">
                          {num} // {project.category}
                        </span>
                        <div className="h-px w-full border-t border-dashed border-amber-300/30 my-4 lg:my-6" />
                        <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal mb-4 lg:mb-5 text-foreground">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="hover:text-amber-300 transition-colors"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <p className="text-muted text-sm sm:text-base leading-relaxed">
                          {project.summary}
                        </p>
                      </div>
                      <div className="mt-6 lg:mt-8 flex gap-4">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-xs font-mono uppercase tracking-widest border border-border px-5 py-2.5 lg:px-6 lg:py-3 rounded-full hover:border-amber-300 hover:text-amber-300 transition-colors"
                        >
                          View Case Study
                        </Link>
                      </div>
                    </div>

                    <div className="bg-background/50 border border-border p-5 sm:p-6 lg:p-8 rounded-xl flex flex-col justify-between">
                      <div>
                        <p className="font-mono text-[10px] text-subtle uppercase tracking-wider mb-4 lg:mb-6">
                          Core Architecture
                        </p>
                        <div className="space-y-3 lg:space-y-4">
                          <div className="flex justify-between gap-2 text-xs font-mono border-b border-border/30 pb-2">
                            <span className="text-muted">Backend</span>
                            <span className="text-right text-foreground">
                              {project.architecture.backend.split(",")[0]}
                            </span>
                          </div>
                          <div className="flex justify-between gap-2 text-xs font-mono border-b border-border/30 pb-2">
                            <span className="text-muted">Client</span>
                            <span className="text-right text-foreground">
                              {project.architecture.client.split(",")[0]}
                            </span>
                          </div>
                          <div className="flex justify-between gap-2 text-xs font-mono border-b border-border/30 pb-2">
                            <span className="text-muted">Storage</span>
                            <span className="text-right text-foreground">
                              {project.architecture.storage.split(",")[0]}
                            </span>
                          </div>
                          <div className="flex justify-between gap-2 text-xs font-mono border-b border-border/30 pb-2">
                            <span className="text-muted">Status</span>
                            <span className="text-right text-foreground">
                              {project.status}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-6 bg-amber-500/5 p-3.5 border border-amber-500/20 rounded-md">
                        <p className="text-[11px] text-amber-300/90 font-mono">
                          {project.metric}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Gallery Footer Link */}
        <div className="pt-8 md:pt-0 pb-6 md:pb-8 px-6 flex justify-center shrink-0">
          <Link
            href="/projects"
            className="text-xs font-mono text-muted hover:text-amber-300 transition-colors flex items-center gap-2 group uppercase tracking-[0.2em]"
          >
            <span>Archive Index</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
