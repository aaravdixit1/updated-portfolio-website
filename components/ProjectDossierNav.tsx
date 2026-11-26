"use client";

import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "architecture", num: "01", label: "Architecture" },
  { id: "problem-solution", num: "02", label: "Problem & Resolution" },
  { id: "deep-dives", num: "03", label: "Deep Dives" },
  { id: "impact", num: "04", label: "Impact" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

/**
 * Sticky desktop section index with a single GPU-translated active indicator
 * bar and click-lock damping so fast scrolling never flickers.
 */
export function ProjectDossierNav() {
  const [activeId, setActiveId] = useState<SectionId>("architecture");
  const activeIdRef = useRef<SectionId>("architecture");
  const clickLockUntilRef = useRef<number>(0);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    const computeActive = () => {
      if (Date.now() < clickLockUntilRef.current) return;

      let nextId: SectionId = "architecture";

      if (window.scrollY < 140) {
        nextId = "architecture";
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        nextId = "impact";
      } else {
        const threshold = window.innerHeight * 0.34;
        for (const section of SECTIONS) {
          const el = document.getElementById(section.id);
          if (el && el.getBoundingClientRect().top <= threshold) {
            nextId = section.id;
          }
        }
      }

      if (nextId !== activeIdRef.current) {
        activeIdRef.current = nextId;
        setActiveId(nextId);
      }
    };

    let rafPending = false;
    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(() => {
        rafPending = false;
        computeActive();
      });
    };

    const onScrollEnd = () => {
      clickLockUntilRef.current = 0;
      computeActive();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd, { passive: true });
    computeActive();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
    };
  }, []);

  const activeIndex = Math.max(
    0,
    SECTIONS.findIndex((section) => section.id === activeId)
  );

  return (
    <nav
      aria-label="Case study sections"
      className="hidden lg:flex flex-col gap-2 border-l border-border/70 relative"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[1.5px] top-0 h-8 w-[2px] rounded-full bg-amber-300 transition-transform duration-200 ease-out"
        style={{ transform: `translateY(${activeIndex * 40}px)` }}
      />
      {SECTIONS.map((section) => {
        const isActive = section.id === activeId;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            onClick={() => {
              clickLockUntilRef.current = Date.now() + 750;
              activeIdRef.current = section.id;
              setActiveId(section.id);
            }}
            aria-current={isActive ? "location" : undefined}
            className={`group relative h-8 pl-5 text-sm font-medium transition-colors flex items-center gap-3 ${
              isActive
                ? "text-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            <span
              className={`font-mono text-xs transition-colors ${
                isActive
                  ? "text-amber-300 font-semibold"
                  : "text-amber-300/40 group-hover:text-amber-300/70"
              }`}
            >
              {section.num}
            </span>
            <span>{section.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
