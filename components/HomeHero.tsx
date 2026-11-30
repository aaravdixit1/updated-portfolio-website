"use client";

import { useLayoutEffect, useRef } from "react";
import { Download, Mail } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HomeHero() {
  const wrapperRef = useRef<HTMLElement>(null);
  const revealedRef = useRef<HTMLDivElement>(null);
  const panelLeftRef = useRef<HTMLDivElement>(null);
  const panelRightRef = useRef<HTMLDivElement>(null);
  const splitWordmarkRef = useRef<HTMLHeadingElement>(null);
  const wordmarkLeftRef = useRef<HTMLSpanElement>(null);
  const wordmarkRightRef = useRef<HTMLSpanElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const revealLineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const revealed = revealedRef.current;
    const panelLeft = panelLeftRef.current;
    const panelRight = panelRightRef.current;
    const splitWordmark = splitWordmarkRef.current;
    const wordmarkLeft = wordmarkLeftRef.current;
    const wordmarkRight = wordmarkRightRef.current;
    const scrollCue = scrollCueRef.current;
    const revealLine = revealLineRef.current;

    if (
      !wrapper ||
      !revealed ||
      !panelLeft ||
      !panelRight ||
      !splitWordmark ||
      !wordmarkLeft ||
      !wordmarkRight
    ) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      gsap.set([panelLeft, panelRight, splitWordmark, scrollCue], {
        display: "none",
      });
      gsap.set(revealed, { opacity: 1, scale: 1, pointerEvents: "auto" });
      return;
    }

    let ctx: gsap.Context | null = null;
    let rafId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let isCancelled = false;

    const initPortal = () => {
      if (isCancelled || !wrapperRef.current) return;

      ctx = gsap.context(() => {
        const revealItems = revealed.querySelectorAll("[data-reveal-item]");
        const twChars = splitWordmark.querySelectorAll(".tw-char");

        // Measure full span widths with fonts settled before running intro reveal
        const cachedLeftWidth = wordmarkLeft.offsetWidth;
        const cachedRightWidth = wordmarkRight.offsetWidth;

        gsap.set(revealed, {
          scale: 1.06,
          opacity: 1,
          pointerEvents: "none",
        });
        gsap.set(revealItems, { y: 24, opacity: 0 });
        if (revealLine) gsap.set(revealLine, { scaleX: 0 });
        gsap.set(splitWordmark, {
          scale: 1,
          letterSpacing: "0.08em",
          opacity: 1,
        });

        // Page-load character reveal for AARAV (350ms pause, then 100ms stagger)
        let typewriterTl: gsap.core.Timeline | null = null;
        if (twChars.length && window.scrollY < 10) {
          gsap.set(twChars, { opacity: 0, clipPath: "inset(0 100% 0 0)" });
          typewriterTl = gsap.timeline({ delay: 0.35 });
          twChars.forEach((charEl, idx) => {
            typewriterTl!.to(
              charEl,
              {
                opacity: 1,
                clipPath: "inset(0 0% 0 0)",
                duration: 0.18,
                ease: "power2.out",
              },
              idx * 0.1
            );
          });
        } else {
          gsap.set(twChars, { opacity: 1, clipPath: "inset(0 0% 0 0)" });
        }

        const getSplitOffset = (cachedWidth: number) => {
          const isDesktop = window.innerWidth >= 1024;
          return isDesktop
            ? Math.max(cachedWidth * 0.55, window.innerWidth * 0.255)
            : Math.max(cachedWidth * 0.72, window.innerWidth * 0.34);
        };

        const portalTl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: "top 64px",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (
                self.progress > 0.005 &&
                typewriterTl &&
                typewriterTl.progress() < 1
              ) {
                typewriterTl.progress(1);
              }
              revealed.style.pointerEvents =
                self.progress > 0.78 ? "auto" : "none";
            },
          },
        });

        portalTl
          .to(
            splitWordmark,
            {
              scale: 1.28,
              letterSpacing: "-0.03em",
              ease: "none",
              duration: 0.78,
            },
            0
          )
          .to(
            wordmarkLeft,
            {
              x: () => -getSplitOffset(cachedLeftWidth),
              ease: "none",
              duration: 0.78,
            },
            0
          )
          .to(
            wordmarkRight,
            {
              x: () => getSplitOffset(cachedRightWidth),
              ease: "none",
              duration: 0.78,
            },
            0
          )
          .to(
            scrollCue,
            {
              opacity: 0,
              y: 8,
              ease: "none",
              duration: 0.15,
            },
            0
          )
          .to(
            panelLeft,
            {
              xPercent: -105,
              ease: "none",
              duration: 0.72,
            },
            0
          )
          .to(
            panelRight,
            {
              xPercent: 105,
              ease: "none",
              duration: 0.72,
            },
            0
          )
          .to(
            revealed,
            {
              scale: 1,
              ease: "none",
              duration: 0.95,
            },
            0
          )
          .to(
            revealItems,
            {
              y: 0,
              opacity: 1,
              stagger: 0.045,
              ease: "power2.out",
              duration: 0.24,
            },
            0.66
          );

        if (revealLine) {
          portalTl.to(
            revealLine,
            {
              scaleX: 1,
              ease: "power2.out",
              duration: 0.24,
            },
            0.7
          );
        }

        if (window.innerWidth < 768) {
          portalTl.to(
            splitWordmark,
            {
              opacity: 0.22,
              ease: "none",
              duration: 0.3,
            },
            0.55
          );
        }
      }, wrapperRef);

      ScrollTrigger.refresh();
    };

    rafId = requestAnimationFrame(() => {
      const waitForFonts = document.fonts?.ready ?? Promise.resolve();
      waitForFonts.then(() => {
        if (isCancelled) return;
        timeoutId = setTimeout(initPortal, 80);
      });
    });

    return () => {
      isCancelled = true;
      cancelAnimationFrame(rafId);
      if (timeoutId) clearTimeout(timeoutId);
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section
      ref={wrapperRef}
      id="hero-portal-wrapper"
      className="relative h-[240vh] w-full"
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#16171a]">
        {/* Revealed Site Hero Behind Portal Panels (Plain 1-Color Stage) */}
        <div
          ref={revealedRef}
          className="relative z-10 h-full w-full flex items-center justify-center bg-[#16171a] will-change-transform px-6"
        >
          <div className="relative z-10 max-w-md lg:max-w-xl w-full mx-auto text-center space-y-5 sm:space-y-6">
            <p
              data-reveal-item
              className="font-mono text-xs uppercase tracking-[0.22em] text-amber-300"
            >
              Full-Stack Systems &amp; Pragmatic AI
            </p>

            <h1
              data-reveal-item
              className="text-5xl sm:text-6xl lg:text-7xl font-serif font-normal text-foreground leading-[0.95] tracking-tight"
            >
              Aarav Dixit
            </h1>

            <div
              ref={revealLineRef}
              className="h-px w-24 mx-auto bg-amber-500/40 origin-center"
            />

            <p
              data-reveal-item
              className="text-base sm:text-lg text-foreground/90 leading-relaxed max-w-[46ch] mx-auto"
            >
              Computer Science student at Virginia Tech building high-throughput
              backend services, state machines with deterministic rollbacks, and
              measurable AI optimizations.
            </p>

            <div
              data-reveal-item
              className="flex flex-wrap items-center justify-center gap-4 pt-2"
            >
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-amber-300 px-5 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-amber-200 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
              <a
                href="mailto:aaravd0316@gmail.com"
                className="inline-flex items-center gap-2 rounded-md border border-amber-500/30 bg-card px-5 py-2.5 text-sm font-medium text-foreground hover:bg-card-hover hover:border-amber-400/60 transition-colors"
              >
                <Mail className="h-4 w-4 text-amber-300" />
                <span>Get in Touch</span>
              </a>
            </div>

            <p
              data-reveal-item
              className="text-xs font-mono text-muted tracking-wider pt-2"
            >
              Expected Graduation: May 2028 · Open to Summer 2027 SWE
            </p>
          </div>
        </div>

        {/* Two Opaque Portal Panels Meeting Seamlessly in the Middle */}
        <div
          ref={panelLeftRef}
          className="pointer-events-none absolute top-0 left-0 w-[calc(50%+1px)] h-full bg-[#0f0f10] z-20 will-change-transform"
        />
        <div
          ref={panelRightRef}
          className="pointer-events-none absolute top-0 right-0 w-[calc(50%+1px)] h-full bg-[#0f0f10] z-20 will-change-transform"
        />

        {/* Corner Metadata Anchors */}
        <div className="pointer-events-none absolute top-5 inset-x-4 sm:inset-x-10 z-30 flex items-center justify-between gap-3">
          <span className="font-mono text-[9px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.22em] text-muted/80 truncate">
            00 // Portfolio
          </span>
          <span className="font-mono text-[9px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.22em] text-amber-300/85 text-right truncate">
            Virginia Tech · Blacksburg, VA
          </span>
        </div>

        {/* Foreground Split Wordmark: "AARAV" */}
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
          <h2
            ref={splitWordmarkRef}
            className="relative font-serif font-normal text-foreground text-[5.5rem] sm:text-[9rem] md:text-[12rem] lg:text-[15.5rem] leading-none select-none inline-flex items-baseline justify-center whitespace-nowrap will-change-transform opacity-0"
            style={{ letterSpacing: "0.08em" }}
          >
            <span
              ref={wordmarkLeftRef}
              className="inline-block will-change-transform"
            >
              <span className="tw-char inline-block">A</span>
              <span className="tw-char inline-block">A</span>
            </span>
            <span
              ref={wordmarkRightRef}
              className="inline-block will-change-transform"
            >
              <span className="tw-char inline-block">R</span>
              <span className="tw-char inline-block">A</span>
              <span
                className="tw-char inline-block"
                style={{ letterSpacing: 0 }}
              >
                V
              </span>
            </span>
          </h2>
        </div>

        {/* Bottom-Left Scroll Cue & Bottom-Right Horizon */}
        <div
          ref={scrollCueRef}
          className="pointer-events-none absolute bottom-8 left-6 sm:left-10 z-30"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted/85">
            Scroll to open
          </span>
        </div>
        <div className="pointer-events-none absolute bottom-8 right-6 sm:right-10 z-30 text-right hidden sm:block">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted/75">
            Systems · State Machines · AI
          </span>
        </div>
      </div>
    </section>
  );
}
