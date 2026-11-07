"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { site } from "@/data/site";

const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ onResumeOpen }: { onResumeOpen: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="font-mono text-sm font-semibold text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
          aria-label="Home"
        >
          {site.name}
        </Link>

        {/* Desktop nav */}
        <ul className="hidden gap-6 md:flex" role="list">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <button
              onClick={onResumeOpen}
              className="text-sm text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors font-medium"
            >
              Resume
            </button>
          </li>
        </ul>

        {/* Right: theme toggle + mobile menu */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            className="rounded-md p-2 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[var(--border)] bg-[var(--background)] px-4 pb-4 md:hidden"
        >
          <ul className="flex flex-col gap-4 pt-4" role="list">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onResumeOpen();
                }}
                className="block text-sm text-[var(--accent)] font-medium"
              >
                Resume
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

