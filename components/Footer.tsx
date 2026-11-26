"use client";

import Link from "next/link";
import { Check, Copy, Github, Linkedin } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [copied, setCopied] = useState(false);
  const email = "aaravd0316@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="mt-20 border-t border-border/70 bg-background py-12 text-sm text-muted">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-serif text-base text-foreground">Aarav Dixit</p>
            <p className="text-xs text-muted mt-1">
              B.S. Computer Science @ Virginia Tech (Expected May 2028) · Blacksburg,&nbsp;VA
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded border border-border px-2.5 py-1 text-muted hover:text-foreground hover:border-subtle transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-amber-300" />
                  <span className="text-amber-300">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>{email}</span>
                </>
              )}
            </button>

            <a
              href="https://github.com/aaravdixit1"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors flex items-center gap-1"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/aarav-dixit1"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors flex items-center gap-1"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>

            <Link href="/about" className="hover:text-foreground transition-colors">
              About
            </Link>

            <Link href="/projects" className="hover:text-foreground transition-colors">
              Projects
            </Link>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Resume PDF
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-6 text-xs text-subtle flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© {new Date().getFullYear()} Aarav Dixit. Built with Next.js, React, and Tailwind CSS.</p>
          <p className="text-xs text-subtle">Clean editorial design · WCAG 2.1 AA accessible</p>
        </div>
      </div>
    </footer>
  );
}
