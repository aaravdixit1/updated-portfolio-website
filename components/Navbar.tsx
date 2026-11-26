"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
  ];

  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        {/* Brand: Swiss Minimalist Grotesk Wordmark with Kinetic Hairline Gauge */}
        <Link
          href="/"
          className="group relative inline-flex flex-col cursor-pointer py-1"
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`font-sans text-xs sm:text-sm font-bold tracking-[0.14em] uppercase transition-colors duration-200 ${
                isHome
                  ? "text-amber-300"
                  : "text-foreground group-hover:text-amber-300"
              }`}
            >
              AARAV DIXIT
            </span>
            <span
              className={`font-mono text-xs transition-colors duration-200 ${
                isHome
                  ? "text-amber-300/60"
                  : "text-muted/40 group-hover:text-amber-300/50"
              }`}
            >
              ·
            </span>
            <span
              className={`text-xs font-mono tracking-wider transition-colors duration-200 ${
                isHome
                  ? "text-foreground"
                  : "text-muted group-hover:text-foreground"
              }`}
            >
              VT &apos;28
            </span>
          </div>
          {/* Architectural 1.5px Hairline Gauge (Amber) - Stays active when on Home */}
          <span
            className={`absolute -bottom-0.5 left-0 h-[1.5px] w-full bg-amber-300 origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isHome ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
            }`}
          />
        </Link>

        {/* Desktop Nav with Matching Kinetic Hairline Animation */}
        <nav className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-6 text-sm font-sans">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative py-1 font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-amber-300"
                      : "text-muted hover:text-amber-300"
                  }`}
                >
                  <span>{link.label}</span>
                  {/* Matching 1.5px Hairline Underline (Smooth scaleX on Hover & Active) */}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[1.5px] w-full bg-amber-300 origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          <div className="h-4 w-px bg-border" />

          {/* Socials & Resume */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/aaravdixit1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-1.5 text-muted hover:text-foreground transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/aarav-dixit1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-1.5 text-muted hover:text-foreground transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="mailto:aaravd0316@gmail.com"
              aria-label="Email Aarav"
              className="p-1.5 text-muted hover:text-foreground transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs font-medium text-background hover:bg-white transition-colors shadow-sm font-sans"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded bg-foreground px-2.5 py-1 text-xs font-medium text-background"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-1.5 text-muted hover:text-foreground"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-border bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3 font-sans">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`group relative w-fit py-1 text-sm font-medium transition-colors duration-200 ${
                    isActive ? "text-amber-300" : "text-muted hover:text-amber-300"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[1.5px] w-full bg-amber-300 origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
            <div className="flex items-center gap-3 pt-2 border-t border-border">
              <a
                href="https://github.com/aaravdixit1"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 text-muted hover:text-foreground"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/aarav-dixit1"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 text-muted hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:aaravd0316@gmail.com"
                className="p-1.5 text-muted hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
