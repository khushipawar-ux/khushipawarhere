import Link from "next/link";
import { ArrowDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { site } from "@/data/site";
import { stats } from "@/data/stats";
import { StatCard } from "@/components/StatCard";
import { TypingText } from "@/components/TypingText";

interface HeroProps {
  onResumeOpen: () => void;
}

export function Hero({ onResumeOpen }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex flex-col justify-center px-4 py-20 sm:px-6"
      aria-label="Introduction"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Kicker */}
        <p className="font-mono text-sm text-[var(--accent)] mb-4 tracking-tight">
          {site.kicker}
        </p>

        {/* Name */}
        <h1 className="text-5xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-6xl md:text-7xl mb-4">
          {site.name}
        </h1>

        {/* Typing role line */}
        <div className="mb-5 h-9">
          <TypingText
            items={site.roles}
            className="text-2xl font-semibold text-[var(--muted)] sm:text-3xl"
          />
        </div>

        {/* Subtext */}
        <p className="max-w-xl text-base text-[var(--muted)] sm:text-lg mb-8">
          {site.subtext}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-3 mb-8">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            View Projects
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            onClick={onResumeOpen}
            className="inline-flex items-center rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--muted-bg)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            Resume
          </button>
        </div>

        {/* Quick links */}
        <div className="flex gap-4 mb-14">
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>

        {/* Stats strip */}
        <div
          className="grid grid-cols-2 gap-3 sm:grid-cols-4"
          aria-label="Quick stats"
        >
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        {/* Status line */}
        <p className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--muted)]">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-green-500 animate-pulse"
          />
          {site.status}
        </p>
      </div>
    </section>
  );
}
